/* Kare bildirim sunucusu (Cloudflare Workers, ücretsiz plan).
   Uygulama bir bildirim / mesaj / arama belgesi yazdıktan sonra buraya haber verir:
     POST /n  { t:'notif', to, id }   |  { t:'msg', c, m }   |  { t:'call', id }
     Authorization: Bearer <Firebase kimlik belirteci>
   Sunucu belirteci doğrular, belgeyi Firestore'dan kendisi okur (istemciye güvenmez),
   göndereni kontrol eder, engel/sessize alma kurallarına uyar ve Firebase Cloud Messaging ile gönderir.
   Gizli değer: FIREBASE_SA (Firebase hizmet hesabı JSON'u). */

const PROJECT = 'kare-burak-34e3b';
const ALLOWED_ORIGINS = ['https://kare-sosyal.web.app', 'https://kare-sosyal.firebaseapp.com', 'https://modafebric.github.io','capacitor://localhost', 'https://localhost', 'http://localhost'];
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const NOTIF = {
  like: 'gönderini beğendi', comment: 'gönderine yorum yaptı', reply: 'yorumuna yanıt verdi',
  mention: 'senden bahsetti', clike: 'yorumunu beğendi', collab: 'seni ortak gönderiye davet etti',
  coacc: 'ortak gönderi davetini kabul etti', tag: 'seni bir gönderide etiketledi',
  follow: 'seni takip etmeye başladı', req: 'seni takip etmek istiyor', acc: 'takip isteğini kabul etti',
  repost: 'gönderini yeniden paylaştı', slike: 'hikâyeni beğendi', smention: 'hikâyesinde senden bahsetti',
  ans: 'hikâyene yanıt verdi', wave: 'sana el salladı 👋', remix: 'klibini remixledi 🎬', join: 'davetinle Kare\'ye katıldı 🎉',
};
const MSG = { img: '📷 Fotoğraf', video: '🎥 Video', voice: '🎤 Sesli mesaj', post: 'Bir gönderi paylaştı',
  reel: 'Bir reels paylaştı', story: 'Bir hikâyeye yanıt verdi', poll: '📊 Anket', call: '📞 Arama', gif: 'GIF', sticker: 'Çıkartma' };
const APP = 'https://kare-sosyal.web.app/';

/* ---------- yardımcılar ---------- */
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64uStr = (s) => b64u(new TextEncoder().encode(s));
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
const json = (o, status = 200, origin = '') => new Response(JSON.stringify(o), { status, headers: cors(origin, { 'content-type': 'application/json' }) });
function cors(origin, h = {}) {
  if (ALLOWED_ORIGINS.includes(origin)) Object.assign(h, { 'access-control-allow-origin': origin, 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS', vary: 'origin' });
  return h;
}

/* Firestore REST değerlerini düz JS'e çevir */
function val(v) {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return Date.parse(v.timestampValue);
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(val);
  if ('mapValue' in v) return fields(v.mapValue.fields || {});
  return null;
}
const fields = (f) => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, val(v)]));
const arr = (o, k) => (Array.isArray(o?.[k]) ? o[k] : []);

/* ---------- Firebase kimlik belirteci doğrulama ---------- */
let JWKS = null, JWKS_T = 0;
async function verifyIdToken(tok) {
  const [h, p, s] = String(tok || '').split('.');
  if (!s) throw new Error('belirteç yok');
  const head = JSON.parse(new TextDecoder().decode(unb64u(h)));
  const pay = JSON.parse(new TextDecoder().decode(unb64u(p)));
  const now = Date.now() / 1000;
  if (pay.aud !== PROJECT || pay.iss !== `https://securetoken.google.com/${PROJECT}` || pay.exp < now || pay.iat > now + 300 || !pay.sub) throw new Error('geçersiz belirteç');
  if (!JWKS || Date.now() - JWKS_T > 3600e3) {
    JWKS = (await (await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')).json()).keys;
    JWKS_T = Date.now();
  }
  const jwk = JWKS.find((k) => k.kid === head.kid);
  if (!jwk) throw new Error('anahtar yok');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb64u(s), new TextEncoder().encode(h + '.' + p));
  if (!ok) throw new Error('imza geçersiz');
  return pay.sub;
}

/* ---------- hizmet hesabı erişim anahtarı ---------- */
let AT = null, AT_T = 0;
async function accessToken(env) {
  if (AT && Date.now() < AT_T) return AT;
  const sa = JSON.parse(env.FIREBASE_SA);
  const now = Math.floor(Date.now() / 1000);
  const claims = { iss: sa.client_email, scope: 'https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 };
  const unsigned = b64uStr(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64uStr(JSON.stringify(claims));
  const pem = sa.private_key.replace(/-----[^-]+-----|\s/g, '');
  const key = await crypto.subtle.importKey('pkcs8', unb64u(pem.replace(/\+/g, '-').replace(/\//g, '_')), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(unsigned));
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${unsigned}.${b64u(sig)}` });
  const j = await r.json();
  if (!j.access_token) throw new Error('erişim anahtarı alınamadı');
  AT = j.access_token; AT_T = Date.now() + (j.expires_in - 120) * 1000;
  return AT;
}

async function getDoc(env, path) {
  const r = await fetch(`${FS}/${path}`, { headers: { authorization: 'Bearer ' + (await accessToken(env)) } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('firestore ' + r.status);
  return fields((await r.json()).fields);
}
const userCache = new Map();
async function user(env, uid) {
  const c = userCache.get(uid);
  if (c && Date.now() - c.t < 60e3) return c.u;
  const u = await getDoc(env, `users/${uid}`);
  userCache.set(uid, { u, t: Date.now() });
  return u;
}

/* alıcı göndereni ya da gönderen alıcıyı engellediyse, alıcı göndereni sessize aldıysa gönderme */
async function allowed(env, to, from) {
  const [ut, uf, pl] = await Promise.all([user(env, to), user(env, from), getDoc(env, `users/${to}/priv/lists`)]);
  if (!ut) return false;
  if (arr(ut, 'blk').includes(from) || arr(uf, 'blk').includes(to)) return false;
  if (arr(pl, 'mut').includes(from) || arr(ut, 'mut').includes(from)) return false;
  return true;
}

let LAST_ERR = '', LAST_N = 0, LAST_SKIP = '';
const foregroundActive = (push, now = Date.now()) => typeof push?.fg?.t === 'number' && push.fg.active === true && Math.abs(now - push.fg.t) < 70e3;\nasync function send(env, to, title, body, data, link, chat, from) {
  /* alıcı hesabı: aynı telefonda birden çok hesap varken bildirime dokununca doğru hesaba geçilsin */
  data = { ...(data || {}), rcp: to };
  const push = await getDoc(env, `users/${to}/priv/push`);
  /* Uygulama görünür ve aktifse uygulama içi bildirim yeterli; işletim sistemi push'ı gönderme. */
  if (foregroundActive(push)) { LAST_SKIP = 'acik'; return 0; }
  /* alıcı şu an bu sohbetin içindeyse bildirim gönderme */
  if (chat && push?.in?.c === chat && Date.now() - (push.in.t || 0) < 90e3) { LAST_SKIP = 'sohbette'; return 0; }
  /* alıcı uygulamayı açık tutuyor ve gelen mesajları sesli okuma açık: uygulama içi kart yeterli, telefon bildirimi gönderme */
  const fg = push?.fg;
  if (chat && from && fg && Date.now() - (fg.t || 0) < 70e3 && (fg.all || arr(fg, 'sel').includes(from) || arr(fg, 'sel').includes('g:' + chat))) { LAST_SKIP = 'acik'; return 0; }
  const tokens = arr(push, 'tokens').slice(-10);
  const subs = arr(push, 'subs').slice(-10);
  LAST_N = tokens.length + subs.length;
  if (!LAST_N) return 0;
  const at = await accessToken(env);
  const d = Object.fromEntries(Object.entries(data || {}).filter(([, v]) => v != null).map(([k, v]) => [k, String(v)]));
  const bad = [];
  let sent = 0;
  /* doğrudan web push (Firebase'siz): iPhone'da Apple'a, Chrome'da Google'a, Firefox'ta Mozilla'ya */
  if (subs.length) {
    const badSubs = [];
    const payload = { notification: { title: String(title).slice(0, 80), body: String(body).slice(0, 180), icon: APP + 'icon-192.png' }, data: { ...d, link: APP + (link || '') } };
    await Promise.all(subs.map(async (raw) => {
      try {
        const st = await wpSend(env, JSON.parse(raw), payload);
        if (st >= 200 && st < 300) { sent++; return; }
        LAST_ERR = 'webpush ' + st;
        if (st === 404 || st === 410) badSubs.push(raw);
      } catch (e) { LAST_ERR = 'webpush ' + String(e.message || e).slice(0, 120); if (/geçersiz abonelik/.test(e.message || '')) badSubs.push(raw); }
    }));
    if (badSubs.length) await fsRemove(env, `users/${to}/priv/push`, 'subs', badSubs);
  }
  await Promise.all(tokens.map(async (token) => {
    const message = {
      token,
      notification: { title: String(title).slice(0, 80), body: String(body).slice(0, 180) },
      data: d,
      android: { priority: 'high', ttl: '86400s', notification: { sound: 'default' } },
      apns: { headers: { 'apns-priority': '10' }, payload: { aps: { sound: 'default' } } },
      /* Urgency high: telefon uykudayken / uygulama kapalıyken de hemen iletilsin (varsayılan "normal" bekletilebiliyor) */
      webpush: { headers: { Urgency: 'high', TTL: '86400' }, notification: { icon: APP + 'icon-192.png', badge: APP + 'icon-192.png' }, fcm_options: { link: APP + (link || '') } },
    };
    const r = await fetch(`https://fcm.googleapis.com/v1/projects/${PROJECT}/messages:send`, { method: 'POST', headers: { authorization: 'Bearer ' + at, 'content-type': 'application/json' }, body: JSON.stringify({ message }) });
    if (r.ok) { sent++; return; }
    const e = await r.json().catch(() => ({}));
    const st = e?.error?.status || '';
    LAST_ERR = `${r.status} ${st} ${String(e?.error?.message || '').slice(0, 160)}`;
    /* yalnızca belirtecin kesin geçersiz olduğu durumda sil */
    const det = JSON.stringify(e?.error?.details || '');
    if (st === 'NOT_FOUND' || st === 'UNREGISTERED' || /UNREGISTERED/.test(det) || (st === 'INVALID_ARGUMENT' && /registration token/i.test(e?.error?.message || ''))) bad.push(token);
  }));
  if (bad.length) {
    await fsRemove(env, `users/${to}/priv/push`, 'tokens', bad);
  }
  return sent;
}

async function fsRemove(env, path, field, values) {
  const at = await accessToken(env);
  await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents:commit`, {
    method: 'POST', headers: { authorization: 'Bearer ' + at, 'content-type': 'application/json' },
    body: JSON.stringify({ writes: [{ transform: { document: `projects/${PROJECT}/databases/(default)/documents/${path}`, fieldTransforms: [{ fieldPath: field, removeAllFromArray: { values: values.map((x) => ({ stringValue: x })) } }] } }] }),
  }).catch(() => {});
}

/* ---------- Doğrudan Web Push (RFC 8030 / 8291 aes128gcm / 8292 VAPID) ----------
   VAPID anahtar çifti ilk ihtiyaçta üretilir ve Firestore'da sys/vapid belgesinde saklanır
   (istemci kuralları bu yola izin vermez; yalnızca bu sunucu hizmet hesabıyla okur). */
const te = (x) => new TextEncoder().encode(x);
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const PUSH_HOSTS = /(^|\.)push\.apple\.com$|^fcm\.googleapis\.com$|(^|\.)push\.services\.mozilla\.com$|(^|\.)notify\.windows\.com$/;
let VAPID = null;
async function vapid(env) {
  if (VAPID) return VAPID;
  let d = await getDoc(env, 'sys/vapid');
  if (!d?.priv || !d?.pub) {
    const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const priv = JSON.stringify(await crypto.subtle.exportKey('jwk', kp.privateKey));
    const pub = b64u(await crypto.subtle.exportKey('raw', kp.publicKey));
    const at = await accessToken(env);
    await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents:commit`, {
      method: 'POST', headers: { authorization: 'Bearer ' + at, 'content-type': 'application/json' },
      body: JSON.stringify({ writes: [{ update: { name: `projects/${PROJECT}/databases/(default)/documents/sys/vapid`, fields: { priv: { stringValue: priv }, pub: { stringValue: pub }, t: { integerValue: String(Date.now()) } } }, currentDocument: { exists: false } }] }),
    });
    d = await getDoc(env, 'sys/vapid'); // aynı anda iki örnek üretmiş olabilir: kaydedileni kullan
    if (!d?.priv) throw new Error('vapid anahtarı kaydedilemedi');
  }
  const key = await crypto.subtle.importKey('jwk', JSON.parse(d.priv), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  VAPID = { key, pub: d.pub, jwt: new Map() };
  return VAPID;
}
async function vapidJwt(V, aud) {
  const c = V.jwt.get(aud);
  if (c && c.exp - Date.now() / 1000 > 3600) return c.t;
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const unsigned = b64uStr(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' + b64uStr(JSON.stringify({ aud, exp, sub: APP }));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, V.key, te(unsigned));
  const t = unsigned + '.' + b64u(sig);
  V.jwt.set(aud, { t, exp });
  return t;
}
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}
async function wpEncrypt(sub, text) {
  const uaPub = unb64u(sub.keys.p256dh), auth = unb64u(sub.keys.auth);
  if (uaPub.length !== 65 || auth.length < 16) throw new Error('geçersiz abonelik anahtarı');
  const kp = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, kp.privateKey, 256));
  const ikm = await hkdf(auth, shared, cat(te('WebPush: info\0'), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, te('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, cat(te(text), new Uint8Array([2]))));
  const head = new Uint8Array(86);
  head.set(salt, 0); new DataView(head.buffer).setUint32(16, 4096); head[20] = 65; head.set(asPub, 21);
  return cat(head, ct);
}
async function wpSend(env, sub, payload) {
  if (!sub || typeof sub.endpoint !== 'string' || !sub.keys) throw new Error('geçersiz abonelik');
  const u = new URL(sub.endpoint);
  if (u.protocol !== 'https:' || !PUSH_HOSTS.test(u.hostname)) throw new Error('geçersiz abonelik adresi');
  const V = await vapid(env);
  const jwt = await vapidJwt(V, u.origin);
  const body = await wpEncrypt(sub, JSON.stringify(payload));
  const r = await fetch(sub.endpoint, { method: 'POST', headers: { authorization: `vapid t=${jwt}, k=${V.pub}`, 'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', ttl: '86400', urgency: 'high' }, body });
  return r.status;
}

/* aynı belge için tekrar tekrar bildirim gönderilmesin (bu sunucu örneği içinde) */
const seen = new Map();
function once(key) {
  const n = Date.now();
  for (const [k, t] of seen) if (n - t > 600e3) seen.delete(k);
  if (seen.has(key)) return false;
  seen.set(key, n); return true;
}
const fresh = (t) => typeof t === 'number' && Math.abs(Date.now() - t) < 600e3;
const okId = (s) => typeof s === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(s);

const R = (n, why) => ({ gonderilen: n, cihaz: LAST_N, neden: n ? 'ok' : why || (LAST_N ? 'fcm' : 'cihaz-yok'), hata: n ? '' : LAST_ERR });
async function handle(env, uid, b, ctx) {
  LAST_ERR = ''; LAST_N = 0; LAST_SKIP = '';
  if (b.t === 'test') {
    if (!once('t/' + uid + '/' + Math.floor(Date.now() / 20e3))) return { gonderilen: 0, neden: 'bekle' };
    const push = await getDoc(env, `users/${uid}/priv/push`);
    const n = arr(push, 'tokens').length + arr(push, 'subs').length;
    if (!n) return { gonderilen: 0, cihaz: 0, neden: 'cihaz-yok' };
    /* gecikmeli deneme: kullanıcı uygulamayı kapatsın, 12 sn sonra gelsin (kapalıyken de geliyor mu?) */
    if (b.d && ctx?.waitUntil) { ctx.waitUntil(new Promise((r) => setTimeout(r, 12000)).then(() => send(env, uid, 'Kare', 'Uygulama kapalıyken de bildirim geliyor ✅', {}, '')).catch(() => {})); return { gonderilen: n, cihaz: n, neden: 'gecikmeli' }; }
    const sent = await send(env, uid, 'Kare', 'Bildirimler çalışıyor 🎉', {}, '');
    return { gonderilen: sent, cihaz: n, neden: sent ? 'ok' : 'fcm', hata: sent ? '' : LAST_ERR };
  }
  if (b.t === 'notif') {
    if (!okId(b.to) || !okId(b.id)) return R(0, 'istek');
    if (!once('n/' + b.to + '/' + b.id)) return R(0, 'tekrar');
    const n = await getDoc(env, `users/${b.to}/notifs/${b.id}`);
    if (!n) return R(0, 'belge-yok');
    if (n.from !== uid || !NOTIF[n.k] || n.from === b.to) return R(0, 'tur');
    if (!fresh(n.t)) return R(0, 'saat');
    if (!(await allowed(env, b.to, uid))) return R(0, 'engel');
    const f = await user(env, uid);
    const h = f?.h ? '@' + f.h : 'Biri';
    const x = n.x && ['comment', 'reply', 'mention', 'ans'].includes(n.k) ? `: ${String(n.x).slice(0, 100)}` : '';
    const prof = ['follow', 'req', 'acc', 'join', 'wave'].includes(n.k);
    return R(await send(env, b.to, 'Kare', `${h} ${NOTIF[n.k]}${x}`, { p: n.p, u: prof ? uid : null }, n.p ? `#p-${n.p}` : prof && f?.h ? `#u-${f.h}` : ''));
  }
  if (b.t === 'msg') {
    if (!okId(b.c) || !okId(b.m)) return R(0, 'istek');
    if (!once('m/' + b.c + '/' + b.m)) return R(0, 'tekrar');
    const [m, c] = await Promise.all([getDoc(env, `chats/${b.c}/msgs/${b.m}`), getDoc(env, `chats/${b.c}`)]);
    if (!m || !c) return R(0, 'belge-yok');
    if (m.from !== uid || !arr(c, 'm').includes(uid)) return R(0, 'tur');
    if (!fresh(m.t)) return R(0, 'saat');
    const f = await user(env, uid);
    const h = f?.h ? '@' + f.h : 'Biri';
    const members = arr(c, 'm');
    const group = members.length > 2;
    const secret = m.vo || m.vm; // tek seferlik / kaybolan mesaj içeriği gösterilmez
    const body = secret ? 'Yeni mesaj' : !m.k || m.k === 't' ? String(m.x || '').slice(0, 150) || 'Yeni mesaj' : MSG[m.k] || 'Yeni mesaj';
    let n = 0, why = '', tot = 0;
    for (const to of members.filter((u) => u !== uid).slice(0, 32)) {
      if (c.mu?.[to]) { why = 'sessiz'; continue; } // sohbeti sessize almış
      if (!(await allowed(env, to, uid))) { why = 'engel'; continue; }
      const req = !group && c.acc && c.acc[to] !== true;
      const title = req ? 'Mesaj isteği' : group ? c.gn || 'Grup' : h;
      n += await send(env, to, title, group || req ? `${h}: ${body}` : body, { c: b.c }, '', b.c, uid);
      if (LAST_SKIP) why = LAST_SKIP;
      tot += LAST_N;
    }
    LAST_N = tot;
    return R(n, why);
  }
  if (b.t === 'react') {
    if (!okId(b.c) || !okId(b.m)) return R(0, 'istek');
    const [m, c] = await Promise.all([getDoc(env, `chats/${b.c}/msgs/${b.m}`), getDoc(env, `chats/${b.c}`)]);
    if (!m || !c) return R(0, 'belge-yok');
    const em = m.re?.[uid];
    if (!em || !arr(c, 'm').includes(uid) || !m.from || m.from === uid) return R(0, 'tur');
    if (!once('r/' + b.c + '/' + b.m + '/' + uid + '/' + em)) return R(0, 'tekrar');
    if (c.mu?.[m.from]) return R(0, 'sessiz');
    if (!(await allowed(env, m.from, uid))) return R(0, 'engel');
    const f = await user(env, uid);
    const h = f?.h ? '@' + f.h : 'Biri';
    const prev = m.vo || m.vm ? '' : !m.k || m.k === 't' ? `: "${String(m.x || '').slice(0, 60)}"` : '';
    const n = await send(env, m.from, arr(c, 'm').length > 2 ? c.gn || 'Grup' : h, `${h} mesajına ${String(em).slice(0, 8)} bıraktı${prev}`, { c: b.c }, '', b.c);
    return R(n, LAST_SKIP);
  }
  if (b.t === 'call') {
    if (!okId(b.id)) return R(0, 'istek');
    if (!once('c/' + b.id)) return R(0, 'tekrar');
    const k = await getDoc(env, `calls/${b.id}`);
    if (!k) return R(0, 'belge-yok');
    if (k.from !== uid || k.st !== 'ring' || !okId(k.to) || k.auto) return R(0, 'tur');
    if (!fresh(k.t)) return R(0, 'saat');
    if (!(await allowed(env, k.to, uid))) return R(0, 'engel');
    const f = await user(env, uid);
    return R(await send(env, k.to, f?.h ? '@' + f.h : 'Kare', k.type === 'video' ? '📹 Görüntülü arıyor…' : '📞 Sesli arıyor…', { u: uid }, ''));
  }
  return R(0, 'tur');
}

/* ---------- Zaman kapsülü açıldı: 10 dakikada bir, yeni açılan kapsüllerin üyelerine haber ver ---------- */
async function capsuleOpenings(env) {
  const at = await accessToken(env), now = Date.now();
  const r = await fetch(`${FS.replace(/\/documents$/, '')}/documents:runQuery`, { method: 'POST', headers: { authorization: 'Bearer ' + at, 'content-type': 'application/json' },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'capsules' }], where: { compositeFilter: { op: 'AND', filters: [
      { fieldFilter: { field: { fieldPath: 'openAt' }, op: 'LESS_THAN_OR_EQUAL', value: { integerValue: String(now) } } },
      { fieldFilter: { field: { fieldPath: 'openAt' }, op: 'GREATER_THAN', value: { integerValue: String(now - 3 * 86400e3) } } }] } }, limit: 50 } }) });
  if (!r.ok) throw new Error('capsule query ' + r.status);
  let n = 0;
  for (const row of await r.json()) {
    if (!row.document) continue;
    const id = row.document.name.split('/').pop(), c = fields(row.document.fields);
    if (c.ny) continue;
    /* önce işaretle: aynı kapsül için iki kez bildirim gitmesin */
    const pr = await fetch(`${FS}/capsules/${id}?updateMask.fieldPaths=ny&currentDocument.exists=true`, { method: 'PATCH', headers: { authorization: 'Bearer ' + at, 'content-type': 'application/json' }, body: JSON.stringify({ fields: { ny: { booleanValue: true } } }) });
    if (!pr.ok) continue;
    const ml = await fetch(`${FS}/capsules/${id}/members?pageSize=60`, { headers: { authorization: 'Bearer ' + at } });
    const uids = ml.ok ? ((await ml.json()).documents || []).map((d) => d.name.split('/').pop()) : [];
    const title = String(c.title || 'Zaman kapsülü').slice(0, 50);
    await Promise.all(uids.map((u) => send(env, u, '⌛ Zaman kapsülü açıldı!', `"${title}" artık açık. İçinde ${c.n || 0} anı seni bekliyor.`, { kc: id, k: 'capsule' }, '#kc-' + id).then((x) => { n += x || 0; }).catch(() => {})));
  }
  console.log(JSON.stringify({ tur: 'kapsul', gonderilen: n }));
  return n;
}

/* ---------- Resmi Kare hesabı: yeni gelenleri karşılar ----------
   Son 3 günde kaydolup henüz karşılanmamış (wk yok) her kullanıcı için tek işlemde:
   Kare hesabını takip eder (kendi takip listesine 'kare' eklenir, istediğinde çıkarabilir; resmi hesap kimseyi takip etmez),
   hoş geldin mesajı yazılır, wk işaretlenir. Sonra bildirim gönderilir. */
const KARE = 'kare';
const fv = (v) => typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : Number.isInteger(v) ? { integerValue: String(v) }
  : Array.isArray(v) ? { arrayValue: { values: v.map(fv) } } : v && typeof v === 'object' ? { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fv(x)])) } } : { nullValue: null };
const fdoc = (o) => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, fv(x)]));
async function welcomeNew(env) {
  const at = await accessToken(env), now = Date.now(), H = { authorization: 'Bearer ' + at, 'content-type': 'application/json' };
  const base = FS.replace(/\/documents$/, ''), doc = (p) => FS.replace(/^https:\/\/firestore\.googleapis\.com\/v1\//, '') + '/' + p;
  const r = await fetch(`${base}/documents:runQuery`, { method: 'POST', headers: H, body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'users' }],
    where: { fieldFilter: { field: { fieldPath: 't' }, op: 'GREATER_THAN_OR_EQUAL', value: { integerValue: String(now - 3 * 86400e3) } } }, limit: 200 } }) });
  if (!r.ok) throw new Error('users query ' + r.status);
  let n = 0;
  for (const row of await r.json()) {
    if (!row.document) continue;
    const u = row.document.name.split('/').pop(), d = fields(row.document.fields);
    if (u === KARE || d.wk || !d.h) continue;
    const ad = String(d.n || d.h || '').split(' ')[0].slice(0, 30), t = Date.now();
    const cid = [KARE, u].sort().join('_'), mid = 'hosgeldin';
    const x = `Merhaba ${ad}! 👋 Kare'ye hoş geldin.\n\nBaşlamak için: profil fotoğrafını ekle, arkadaşlarını davet et ve ilk anını paylaş 📸\n\nİpucu: Keşfet'teki "Çevremi getir" ile yakınındaki paylaşımları görebilirsin. Keyifli paylaşımlar!`;
    const writes = [
      /* wk yoksa yaz: iki çalışma çakışırsa ikincisi başarısız olur, kimse iki kez karşılanmaz */
      { update: { name: doc(`users/${u}`), fields: fdoc({ wk: t }) }, updateMask: { fieldPaths: ['wk'] }, currentDocument: { updateTime: row.document.updateTime },
        updateTransforms: [{ fieldPath: 'fol', appendMissingElements: { values: [fv(KARE)] } }] },
      { update: { name: doc(`chats/${cid}`), fields: fdoc({ m: [KARE, u].sort(), by: KARE, t, last: { x: x.slice(0, 120), k: 't', from: KARE, t }, seen: { [KARE]: t }, acc: { [KARE]: true, [u]: true } }) } },
      { update: { name: doc(`chats/${cid}/msgs/${mid}`), fields: fdoc({ k: 't', x, from: KARE, t }) } },
    ];
    /* ilk 100 rozeti: sayaç belgesi aynı işlemde, updateTime koşuluyla artar (çakışmada işlem iptal, sonraki turda tekrar) */
    if (!d.e100) {
      const sr = await fetch(`${FS}/meta/sayac`, { headers: H }), sd = sr.ok ? await sr.json() : null, sn = sd ? +(fields(sd.fields).e100 || 0) : 0;
      if (sn < 100) {
        writes[0].update.fields.e100 = fv(sn + 1); writes[0].updateMask.fieldPaths.push('e100');
        writes.push(sd ? { update: { name: doc('meta/sayac'), fields: fdoc({ e100: sn + 1 }) }, updateMask: { fieldPaths: ['e100'] }, currentDocument: { updateTime: sd.updateTime } }
          : { update: { name: doc('meta/sayac'), fields: fdoc({ e100: sn + 1 }) }, currentDocument: { exists: false } });
      }
    }
    const c = await fetch(`${base}/documents:commit`, { method: 'POST', headers: H, body: JSON.stringify({ writes }) });
    if (!c.ok) { console.log(JSON.stringify({ tur: 'karsilama', u, hata: c.status, m: (await c.text()).slice(0, 200) })); continue; }
    n++;
    await send(env, u, 'Kare', `Hoş geldin ${ad}! 👋 Kare sana bir mesaj gönderdi.`, { c: cid }, '', cid).catch(() => 0);
  }
  console.log(JSON.stringify({ tur: 'karsilama', yeni: n }));
  return n;
}

/* ---------- Kare sesli asistan: konuşmayı yazıya çevirir (Cloudflare Workers AI, Whisper) ----------
   iPhone'da ana ekrana eklenmiş uygulamada tarayıcının ses tanıması yok; uygulama sesi kaydedip buraya yollar.
   Yalnızca giriş yapmış kullanıcılar; komut için saatte 60, "Hey Kare" dinlemesi için saatte 400 kısa parça. Ses saklanmaz. */
const STT_RL = new Map();
async function stt(req, env, origin) {
  let uid;
  try { uid = await verifyIdToken((req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')); } catch (e) { return json({ hata: 'yetki' }, 401, origin); }
  if (!env.AI) return json({ hata: 'kapali' }, 503, origin);
  /* w=1: "Hey Kare" dinlemesi — kısa parçalar, ayrı ve daha geniş kota */
  const wake = new URL(req.url).searchParams.get('w') === '1', key = (wake ? 'w:' : 'c:') + uid, lim = wake ? 400 : 60;
  const now = Date.now(), w = (STT_RL.get(key) || []).filter((t) => now - t < 36e5);
  if (w.length >= lim) return json({ hata: 'sinir' }, 429, origin);
  w.push(now); STT_RL.set(key, w);
  const buf = new Uint8Array(await req.arrayBuffer());
  if (!buf.length || buf.length > (wake ? 300_000 : 1_500_000)) return json({ hata: 'boyut' }, 413, origin);
  let b64 = ''; for (let i = 0; i < buf.length; i += 0x8000) b64 += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  b64 = btoa(b64);
  try {
    const r = await env.AI.run('@cf/openai/whisper-large-v3-turbo', { audio: b64, language: 'tr', task: 'transcribe' });
    return json({ metin: String(r?.text || '').trim().slice(0, 500) }, 200, origin);
  } catch (e) { console.log(JSON.stringify({ tur: 'stt', hata: String(e.message || e).slice(0, 120) })); return json({ hata: 'cozulemedi' }, 502, origin); }
}

export default {
  async scheduled(ev, env, ctx) {
    ctx.waitUntil(capsuleOpenings(env).catch((e) => console.log(JSON.stringify({ tur: 'kapsul', hata: String(e.message || e) }))));
    ctx.waitUntil(welcomeNew(env).catch((e) => console.log(JSON.stringify({ tur: 'karsilama', hata: String(e.message || e) }))));
  },
  async fetch(req, env, ctx) {
    const origin = req.headers.get('origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    const url = new URL(req.url);
    if (req.method === 'GET' && url.pathname === '/') return json({ ok: true, ad: 'Kare bildirim sunucusu' }, 200, origin);
    /* servis çalışanı aboneliği yeniledi: cihaz anahtarıyla (rk) doğrulanır, Firebase oturumu gerekmez */
    if (req.method === 'POST' && url.pathname === '/resub') {
      try {
        const b = await req.json();
        if (!/^[A-Za-z0-9]{1,64}$/.test(b.uid || '') || typeof b.rk !== 'string' || b.rk.length < 20 || b.rk.length > 64 || typeof b.sub !== 'string' || b.sub.length > 1000) return json({ hata: 'geçersiz' }, 400, origin);
        const ns = JSON.parse(b.sub); const u = new URL(ns.endpoint);
        if (u.protocol !== 'https:' || !PUSH_HOSTS.test(u.hostname) || !ns.keys?.p256dh || !ns.keys?.auth) return json({ hata: 'geçersiz abonelik' }, 400, origin);
        const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', te(b.rk)))].map((x) => x.toString(16).padStart(2, '0')).join('');
        const push = await getDoc(env, `users/${b.uid}/priv/push`);
        if (!arr(push, 'rks').includes(h)) return json({ hata: 'yetkisiz' }, 403, origin);
        const at = await accessToken(env);
        const tr = [{ fieldPath: 'subs', appendMissingElements: { values: [{ stringValue: b.sub }] } }];
        if (typeof b.old === 'string' && b.old && b.old !== b.sub) tr.unshift({ fieldPath: 'subs', removeAllFromArray: { values: [{ stringValue: b.old }] } });
        await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents:commit`, { method: 'POST', headers: { authorization: 'Bearer ' + at, 'content-type': 'application/json' },
          body: JSON.stringify({ writes: tr.map((t) => ({ transform: { document: `projects/${PROJECT}/databases/(default)/documents/users/${b.uid}/priv/push`, fieldTransforms: [t] } })) }) });
        console.log(JSON.stringify({ tur: 'resub', ok: true }));
        return json({ ok: true }, 200, origin);
      } catch (e) { return json({ hata: 'resub' }, 500, origin); }
    }
    if (req.method === 'GET' && url.pathname === '/vapid') { try { return json({ pub: (await vapid(env)).pub }, 200, origin); } catch (e) { return json({ hata: 'vapid' }, 500, origin); } }
    if (req.method === 'POST' && url.pathname === '/stt') return stt(req, env, origin);
    if (req.method !== 'POST' || url.pathname !== '/n') return json({ hata: 'yok' }, 404, origin);
    let uid;
    try { uid = await verifyIdToken((req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')); } catch (e) { return json({ hata: 'yetki' }, 401, origin); }
    let b;
    try { b = await req.json(); } catch (e) { return json({ hata: 'istek' }, 400, origin); }
    try { const r = await handle(env, uid, b, ctx); try { console.log(JSON.stringify({ tur: b && b.t, gonderilen: r && r.gonderilen, cihaz: r && r.cihaz, neden: r && r.neden, hata: r && r.hata ? String(r.hata).slice(0, 120) : '' })); } catch (_) {} return json(typeof r === 'object' ? { ok: true, ...r } : { ok: true, gonderilen: r }, 200, origin); } catch (e) { console.error('kare-push hata', b && b.t, String(e && e.message || e)); return json({ hata: String(e.message || e) }, 500, origin); }
  },
};
