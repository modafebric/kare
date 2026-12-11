// Bildirim tanılama (yalnızca okuma + FCM "validate_only" deneme; kimseye bildirim GÖNDERMEZ).
// GitHub Actions'ta FIREBASE_SA ile çalışır. Depo herkese açık olduğu için kullanıcı adları maskelenir, belirteçler yazılmaz.
const sa = JSON.parse(process.env.FIREBASE_SA);
const PROJECT = sa.project_id;
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const b64u = (b) => Buffer.from(b).toString('base64url');
async function token() {
  const now = Math.floor(Date.now() / 1000);
  const claims = { iss: sa.client_email, scope: 'https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 };
  const unsigned = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64u(JSON.stringify(claims));
  const { createSign } = await import('node:crypto');
  const sig = createSign('RSA-SHA256').update(unsigned).sign(sa.private_key);
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${unsigned}.${b64u(sig)}` });
  const j = await r.json();
  if (!j.access_token) throw new Error('erişim anahtarı yok');
  return j.access_token;
}
const val = (v) => v == null ? null : 'stringValue' in v ? v.stringValue : 'integerValue' in v ? +v.integerValue : 'doubleValue' in v ? v.doubleValue : 'booleanValue' in v ? v.booleanValue : 'arrayValue' in v ? (v.arrayValue.values || []).map(val) : 'mapValue' in v ? obj(v.mapValue.fields) : null;
const obj = (f) => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, val(v)]));
const mask = (h) => { h = String(h || '?'); return h.length <= 2 ? h[0] + '*' : h.slice(0, 2) + '*'.repeat(Math.min(5, h.length - 2)); };
const ago = (t) => { if (!t) return '-'; const m = Math.round((Date.now() - t) / 60000); return m < 60 ? m + ' dk' : m < 2880 ? Math.round(m / 60) + ' sa' : Math.round(m / 1440) + ' gün'; };

const at = await token();
const H = { authorization: 'Bearer ' + at };
let users = [], page = '';
do {
  const r = await fetch(`${FS}/users?pageSize=300&mask.fieldPaths=h&mask.fieldPaths=seen&mask.fieldPaths=ls${page ? '&pageToken=' + page : ''}`, { headers: H });
  const j = await r.json();
  users.push(...(j.documents || []).map((d) => ({ id: d.name.split('/').pop(), ...obj(d.fields) })));
  page = j.nextPageToken || '';
} while (page);
console.log(`Toplam kullanıcı: ${users.length}`);
let withTok = 0, okTok = 0, badTok = 0, rows = [];
for (const u of users) {
  const r = await fetch(`${FS}/users/${u.id}/priv/push`, { headers: H });
  if (r.status === 404) { rows.push(`${mask(u.h)}: belirteç YOK (bildirimleri hiç açmamış ya da kayıt başarısız)`); continue; }
  const p = obj((await r.json()).fields);
  const toks = (p.tokens || []).slice(-10);const subs=(p.subs||[]).length;
  if (!toks.length) { rows.push(`${mask(u.h)}: FCM belirteci yok · doğrudan web push aboneliği: ${subs}`); if(subs) withTok++; continue; }
  withTok++;
  const res = [];
  for (const t of toks) {
    const m = { validate_only: true, message: { token: t, notification: { title: 'tanı', body: 'tanı' }, data: { c: 'x' }, android: { priority: 'high', ttl: '86400s', notification: { sound: 'default' } }, apns: { headers: { 'apns-priority': '10' }, payload: { aps: { sound: 'default' } } }, webpush: { headers: { Urgency: 'high', TTL: '86400' }, notification: { icon: 'https://modafebric.github.io/kare/icon-192.png' }, fcm_options: { link: 'https://modafebric.github.io/kare/' } } } };
    const x = await fetch(`https://fcm.googleapis.com/v1/projects/${PROJECT}/messages:send`, { method: 'POST', headers: { ...H, 'content-type': 'application/json' }, body: JSON.stringify(m) });
    if (x.ok) { okTok++; res.push('geçerli'); } else { badTok++; const e = await x.json().catch(() => ({})); res.push('HATA ' + (e?.error?.status || x.status) + ' ' + String(e?.error?.message || '').slice(0, 60)); }
  }
  rows.push(`${mask(u.h)}: ${toks.length} FCM + ${subs} web push · son kayıt ${ago(p.t)} önce · tür ${p.plat || '?'}${p.in ? ' · sohbette görünüyor (' + ago(p.in.t) + ')' : ''} → ${res.join(' | ')}`);
}
console.log(`Belirteci olan kullanıcı: ${withTok} · geçerli belirteç: ${okTok} · geçersiz: ${badTok}`);
rows.forEach((x) => console.log(' - ' + x));
