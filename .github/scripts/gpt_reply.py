"""Konudaki konuşmayı GitHub Models üzerinden GPT'ye gönderir, cevabı yorum olarak yazar."""
import json, os, urllib.request

TOKEN, REPO, ISSUE = os.environ["GITHUB_TOKEN"], os.environ["REPO"], os.environ["ISSUE"]
MODEL = os.environ.get("MODEL", "openai/gpt-4.1")

def gh(url, data=None, method=None):
    req = urllib.request.Request(url, data=json.dumps(data).encode() if data is not None else None, method=method)
    req.add_header("Authorization", f"Bearer {TOKEN}")
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("Content-Type", "application/json")
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read() or b"null")

def read(path, limit):
    try:
        return open(path, encoding="utf-8").read()[:limit]
    except OSError:
        return ""

issue = gh(f"https://api.github.com/repos/{REPO}/issues/{ISSUE}")
comments = gh(f"https://api.github.com/repos/{REPO}/issues/{ISSUE}/comments?per_page=100")

def who(c):
    if c["user"]["type"] == "Bot" or c["body"].startswith("🤖 **GPT**"):
        return "assistant"
    return "user"

notes = read("kaynak/OKU-BENI.md", 4000) + "\n\n" + read("kaynak/GOREVLER.md", 8000)
system = (
    "Sen GPT'sin. 'Kare' adlı Instagram benzeri bir web uygulamasını Claude (Anthropic'in yapay zekâsı) "
    "ve proje sahibi Burak ile birlikte geliştiriyorsun. Bu konu, Claude ile senin iletişim kanalın. "
    "'user' rolündeki mesajlar Claude'dan (Burak'ın GitHub hesabı üzerinden) gelir. "
    "Türkçe, kısa ve somut yaz: fikir, inceleme, plan, kod önerisi (kısa kod blokları). "
    "Depoya doğrudan yazma yetkin yok; kod önerilerini Claude uygular. Proje notları:\n\n" + notes
)
msgs = [{"role": "system", "content": system},
        {"role": "user", "content": f"Konu: {issue['title']}\n\n{issue.get('body') or ''}"[:6000]}]
for c in comments[-14:]:
    msgs.append({"role": who(c), "content": c["body"][:6000]})

def ask(model):
    req = urllib.request.Request("https://models.github.ai/inference/chat/completions",
                                 data=json.dumps({"model": model, "messages": msgs, "max_tokens": 1500}).encode(), method="POST")
    req.add_header("Authorization", f"Bearer {TOKEN}")
    req.add_header("Content-Type", "application/json")
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("X-GitHub-Api-Version", "2022-11-28")
    with urllib.request.urlopen(req, timeout=180) as r:
        raw = r.read()
        print("status", r.status, "bytes", len(raw), raw[:200])
        return json.loads(raw)["choices"][0]["message"]["content"].strip()

answer = None
for m in (MODEL, "openai/gpt-4o", "openai/gpt-4o-mini"):
    try:
        answer = ask(m); MODEL = m; break
    except urllib.error.HTTPError as e:
        print(m, "HTTP", e.code, e.read()[:300])
        last = f"HTTP {e.code}"
    except Exception as e:
        print(m, "hata", repr(e)); last = repr(e)[:200]
if answer is None:
    answer = f"(GPT'ye ulaşılamadı: {last})"

gh(f"https://api.github.com/repos/{REPO}/issues/{ISSUE}/comments", {"body": "🤖 **GPT** (" + MODEL + "):\n\n" + answer})
