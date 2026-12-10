/* Kare anlık bildirimleri.
   Yeni bildirim (beğeni, yorum, takip…), yeni mesaj ve gelen arama olunca alıcının telefonlarına
   Firebase Cloud Messaging ile bildirim gönderir. Cihaz belirteçleri users/{uid}/priv/push.tokens içinde.
   Geçersiz belirteçler kendiliğinden silinir. Engel ve sessize alma kurallarına uyar. */
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { setGlobalOptions, logger } = require('firebase-functions/v2');
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();
setGlobalOptions({ region: process.env.REGION || 'us-central1', maxInstances: 20, memory: '256MiB' });

const NOTIF = {
  like: 'gönderini beğendi', comment: 'gönderine yorum yaptı', reply: 'yorumuna yanıt verdi',
  mention: 'senden bahsetti', clike: 'yorumunu beğendi', collab: 'seni ortak gönderiye davet etti',
  coacc: 'ortak gönderi davetini kabul etti', tag: 'seni bir gönderide etiketledi',
  follow: 'seni takip etmeye başladı', req: 'seni takip etmek istiyor', acc: 'takip isteğini kabul etti',
  repost: 'gönderini yeniden paylaştı', slike: 'hikâyeni beğendi', smention: 'hikâyesinde senden bahsetti',
  ans: 'hikâyene yanıt verdi',
};
const MSG = { img: '📷 Fotoğraf', video: '🎥 Video', voice: '🎤 Sesli mesaj', post: 'Bir gönderi paylaştı',
  reel: 'Bir reels paylaştı', story: 'Bir hikâyeye yanıt verdi', poll: '📊 Anket', call: '📞 Arama', gif: 'GIF', sticker: 'Çıkartma' };

const userCache = new Map();
async function user(uid) {
  if (!uid) return null;
  const c = userCache.get(uid);
  if (c && Date.now() - c.t < 60000) return c.u;
  const s = await db.doc(`users/${uid}`).get();
  const u = s.exists ? s.data() : null;
  userCache.set(uid, { u, t: Date.now() });
  return u;
}
async function privLists(uid) {
  const s = await db.doc(`users/${uid}/priv/lists`).get();
  return s.exists ? s.data() : {};
}
const arr = (o, k) => (Array.isArray(o?.[k]) ? o[k] : []);

/* alıcı göndereni engellediyse / gönderen alıcıyı engellediyse / alıcı göndereni sessize aldıysa gönderme */
async function allowed(to, from) {
  const [ut, uf, pl] = await Promise.all([user(to), user(from), privLists(to)]);
  if (!ut) return false;
  if (arr(ut, 'blk').includes(from) || arr(uf, 'blk').includes(to)) return false;
  if (arr(pl, 'mut').includes(from) || arr(ut, 'mut').includes(from)) return false;
  return true;
}

async function send(to, title, body, data) {
  const ps = await db.doc(`users/${to}/priv/push`).get();
  const tokens = arr(ps.exists ? ps.data() : {}, 'tokens').slice(-10);
  if (!tokens.length) return;
  const res = await admin.messaging().sendEachForMulticast({
    tokens,
    notification: { title: String(title).slice(0, 80), body: String(body).slice(0, 180) },
    data: Object.fromEntries(Object.entries(data || {}).filter(([, v]) => v != null).map(([k, v]) => [k, String(v)])),
    android: { priority: 'high', notification: { channelId: 'default', sound: 'default' } },
    apns: { payload: { aps: { sound: 'default', 'mutable-content': 1 } } },
  });
  const bad = [];
  res.responses.forEach((r, i) => {
    const code = r.error?.code || '';
    if (code.includes('registration-token-not-registered') || code.includes('invalid-registration-token') || code.includes('invalid-argument')) bad.push(tokens[i]);
  });
  if (bad.length) await db.doc(`users/${to}/priv/push`).update({ tokens: admin.firestore.FieldValue.arrayRemove(...bad) }).catch(() => {});
}

/* beğeni, yorum, takip vb. */
exports.bildirim = onDocumentCreated('users/{uid}/notifs/{nid}', async (ev) => {
  const n = ev.data?.data(); const to = ev.params.uid;
  if (!n || !NOTIF[n.k] || n.from === to) return;
  if (!(await allowed(to, n.from))) return;
  const f = await user(n.from);
  const h = f?.h ? '@' + f.h : 'Biri';
  const x = n.x && ['comment', 'reply', 'mention', 'ans'].includes(n.k) ? `: ${String(n.x).slice(0, 100)}` : '';
  await send(to, 'Kare', `${h} ${NOTIF[n.k]}${x}`, { p: n.p, u: ['follow', 'req', 'acc'].includes(n.k) ? n.from : null }).catch((e) => logger.warn('bildirim', e));
});

/* yeni mesaj */
exports.mesaj = onDocumentCreated('chats/{cid}/msgs/{mid}', async (ev) => {
  const m = ev.data?.data(); const cid = ev.params.cid;
  if (!m || !m.from) return;
  const cs = await db.doc(`chats/${cid}`).get();
  const c = cs.exists ? cs.data() : null;
  if (!c) return;
  const f = await user(m.from);
  const h = f?.h ? '@' + f.h : 'Biri';
  const group = arr(c, 'm').length > 2;
  const secret = m.vo || m.vm; // tek seferlik / kaybolan mesaj: içerik gösterilmez
  const body = secret ? 'Yeni mesaj' : m.k === 't' || !m.k ? String(m.x || '').slice(0, 150) || 'Yeni mesaj' : MSG[m.k] || 'Yeni mesaj';
  await Promise.all(arr(c, 'm').filter((u) => u !== m.from).map(async (to) => {
    if (c.mu?.[to]) return; // sohbeti sessize almış
    if (!(await allowed(to, m.from))) return;
    const req = c.acc && c.acc[to] !== true && !group;
    const title = req ? 'Mesaj isteği' : group ? (c.gn || 'Grup') : h;
    await send(to, title, group || req ? `${h}: ${body}` : body, { c: cid }).catch((e) => logger.warn('mesaj', e));
  }));
});

/* gelen arama */
exports.arama = onDocumentCreated('calls/{id}', async (ev) => {
  const k = ev.data?.data();
  if (!k || k.st !== 'ring' || !k.to || k.auto) return;
  if (!(await allowed(k.to, k.from))) return;
  const f = await user(k.from);
  await send(k.to, f?.h ? '@' + f.h : 'Kare', k.type === 'video' ? '📹 Görüntülü arıyor…' : '📞 Sesli arıyor…', { u: k.from }).catch((e) => logger.warn('arama', e));
});
