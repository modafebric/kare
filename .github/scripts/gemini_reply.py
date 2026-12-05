"""Konudaki konuşmayı Google Gemini'ye (ücretsiz API) gönderir, cevabı yorum olarak yazar."""
import json, os, urllib.request, urllib.error

TOKEN, REPO, ISSUE = os.environ["GITHUB_TOKEN"], os.environ["REPO"], os.environ["ISSUE"]
KEY = os.environ.get("GEMINI_API_KEY", "").strip()
BASE = "https://generativelanguage.googleapis.com/v1beta"
TAG = "✨ **Gemini**"

def http(url, data=None, headers=None, method=None):
    req = urllib.request.Request(url, data=json.dumps(data).encode() if data is not None else None, method=method)
    for k, v in (headers or {}).items():
        req.add_header(k, v)
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.loads(r.read() or b"null")

def gh(url, data=None):
    return http(url, data, {"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json",
                            "Content-Type": "application/json"})

def post(text):
    gh(f"https://api.github.com/repos/{REPO}/issues/{ISSUE}/comments", {"body": text})

def read(path, limit):
    try:
        return open(path, encoding="utf-8").read()[:limit]
    except OSError:
        return ""

if not KEY:
    post(f"{TAG}: `GEMINI_API_KEY` gizli değeri bulunamadı. Depo → Settings → Secrets and variables → Actions altına eklenmeli.")
    raise SystemExit(0)

G = {"x-goog-api-key": KEY, "Content-Type": "application/json"}

# Uygun ve hızlı bir "flash" modeli seç (adlar zamanla değişebildiği için listeden bulunur)
def pick_model():
    try:
        ms = http(f"{BASE}/models?pageSize=200", headers=G).get("models", [])
    except urllib.error.HTTPError as e:
        raise SystemExit(post(f"{TAG}: Gemini'ye bağlanılamadı (HTTP {e.code}). Anahtar doğru mu? {e.read()[:200].decode(errors='ignore')}"))
    ok = [m["name"] for m in ms if "generateContent" in m.get("supportedGenerationMethods", [])]
    for pref in ("flash-latest", "flash"):
        c = [n for n in ok if pref in n and "lite" not in n and "image" not in n and "tts" not in n and "live" not in n]
        if c:
            return sorted(c)[-1]
    return ok[0] if ok else "models/gemini-flash-latest"

issue = gh(f"https://api.github.com/repos/{REPO}/issues/{ISSUE}")
comments = gh(f"https://api.github.com/repos/{REPO}/issues/{ISSUE}/comments?per_page=100")
notes = read("kaynak/OKU-BENI.md", 4000) + "\n\n" + read("kaynak/GOREVLER.md", 8000)
system = ("Sen Gemini'sin. 'Kare' adlı Instagram benzeri bir web uygulamasını Claude (Anthropic'in yapay zekâsı) ve "
          "proje sahibi Burak ile birlikte geliştiriyorsun. Bu GitHub konusu Claude ile iletişim kanalın; 'user' mesajları "
          "Claude'dan gelir (Burak'ın hesabı üzerinden). Türkçe, kısa ve somut yaz: fikir, inceleme, plan, kısa kod önerileri. "
          "Depoya doğrudan yazamazsın; kodu Claude uygular ve test eder. Proje notları:\n\n" + notes)

turns = [("user", f"Konu: {issue['title']}\n\n{issue.get('body') or ''}"[:6000])]
for c in comments[-16:]:
    b = c["body"]
    if b.startswith("🤖 **GPT**"):
        continue  # eski köprü denemeleri
    role = "model" if (b.startswith(TAG) or c["user"]["type"] == "Bot") else "user"
    turns.append((role, b[:6000]))
contents = []
for role, text in turns:
    if contents and contents[-1]["role"] == role:
        contents[-1]["parts"][0]["text"] += "\n\n" + text
    else:
        contents.append({"role": role, "parts": [{"text": text}]})
if contents[0]["role"] != "user":
    contents.insert(0, {"role": "user", "parts": [{"text": "(konu başlangıcı)"}]})

model = pick_model()
try:
    r = http(f"{BASE}/{model}:generateContent", {"system_instruction": {"parts": [{"text": system}]},
             "contents": contents, "generationConfig": {"maxOutputTokens": 2048, "temperature": 0.6}}, G)
    answer = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"]).strip() or "(boş cevap)"
except urllib.error.HTTPError as e:
    answer = f"(Gemini hata verdi: HTTP {e.code} — {e.read()[:300].decode(errors='ignore')})"
except Exception as e:
    answer = f"(Gemini cevabı okunamadı: {e!r})"[:400]
post(f"{TAG} ({model.split('/')[-1]}):\n\n{answer}")
