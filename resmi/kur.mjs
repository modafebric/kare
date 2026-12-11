// Resmi Kare hesabını kurar / günceller (tekrar çalıştırmak güvenli):
//  - Firebase Auth'ta 'kare' kullanıcısı, users/kare profili (vf: resmi rozet), handles/<kullanıcı adı>
//  - profil fotoğrafı ve tanıtım gönderilerini Cloudinary'ye yükler, posts/kare-p1..p5 olarak yazar
//  - mevcut kullanıcıları bir kez karşılar (worker yenileri her 10 dakikada bir karşılar)
import admin from 'firebase-admin';
import fs from 'node:fs';

const sa = JSON.parse(fs.readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8'));
admin.initializeApp({ credential: admin.credential.cert(sa) });
const db = admin.firestore(), FV = admin.firestore.FieldValue, KARE = 'kare';
const CLOUD = 'mxq13etu', PRESET = 'ml_default';

async function upload(file, id) {
  const fd = new FormData();
  fd.append('file', new Blob([fs.readFileSync(file)], { type: file.endsWith('.png') ? 'image/png' : 'image/jpeg' }), file.split('/').pop());
  fd.append('upload_preset', PRESET); fd.append('public_id', id);
  const r = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`, { method: 'POST', body: fd });
  const j = await r.json(); if (!r.ok || !j.secure_url) throw new Error('cloudinary ' + r.status + ' ' + JSON.stringify(j).slice(0, 200));
  return j.secure_url;
}

// 1) Auth hesabı (şifresiz; giriş yapılamaz, içerik sunucudan yönetilir)
try { await admin.auth().getUser(KARE); } catch { await admin.auth().createUser({ uid: KARE, displayName: 'Kare' }); console.log('auth: oluşturuldu'); }

// 2) kullanıcı adı: 'kare' boşsa o, değilse 'kare.resmi'
const me = (await db.doc(`users/${KARE}`).get()).data() || {};
let h = me.h;
if (!h) {
  for (const c of ['kare', 'kare.resmi', 'kare.official']) {
    const hd = await db.doc(`handles/${c}`).get();
    if (!hd.exists || hd.data().uid === KARE) { h = c; break; }
  }
}
await db.doc(`handles/${h}`).set({ uid: KARE });
const avUrl = me.av?.includes('kare-resmi') ? me.av : await upload('resmi/avatar.png', 'kare-resmi/avatar');
await db.doc(`users/${KARE}`).set({
  h, n: 'Kare', bio: "Kare'nin resmi hesabı ✨ Yenilikler, ipuçları ve duyurular", av: avUrl,
  fol: [], ok: [], rej: [], blk: [], mut: [], hw: [], priv: false, as: true, t: me.t || Date.now(), vf: true, wk: 1,
}, { merge: true });
console.log('profil:', h);

// 3) tanıtım gönderileri (en yenisi hoş geldin)
const posts = [
  ['p1', "Kare'ye hoş geldin! 👋 Arkadaşlarınla fotoğraf, video ve anlarını paylaş. Profilini tamamla, arkadaşlarını davet et, ilk anını paylaş 📸 #kare"],
  ['p2', 'Fotoğrafların olduğu gibi ✨ Kare fotoğraflarını 4K netliğinde saklar; her detay, her renk çektiğin gibi. #4K'],
  ['p3', 'Klipler 🎬 Klip çek, müzik ekle, arkadaşının klibini remixle. Aşağı kaydır, izlemeye başla! #klipler'],
  ['p4', "Zaman kapsülü ⌛ Arkadaşlarınla ortak bir kapsül oluştur, anılarını içine koy; seçtiğiniz gün hep birlikte açılsın. Keşfet'ten başla. #zamankapsulu"],
  ['p5', "Çevremi getir 📍 Keşfet'teki “Çevremi getir” ile yakınında paylaşılanları gör, yeni insanlarla tanış. #kesfet"],
];
const now = Date.now();
for (let i = 0; i < posts.length; i++) {
  const [k, cap] = posts[i], ref = db.doc(`posts/kare-${k}`), ex = await ref.get();
  if (ex.exists) continue;
  const url = await upload(`resmi/${k}.jpg`, `kare-resmi/${k}`), t = now - i * 3600e3;
  await ref.set({ kind: 'post', media: [{ url, type: 'image' }], f: '', cap, loc: '', t, pt: t, rt: 0, pub: true, tags: (cap.match(/#[\wçğıöşüÇĞİÖŞÜ]+/g) || []).map((x) => x.slice(1).toLowerCase()), u: KARE, likes: [], cc: 0 });
  console.log('gönderi:', k);
}

// 3b) resmi hesap kimseyi takip etmez: eski "Kare seni takip etti" bildirimlerini temizle
let sil = 0;
for (const d of (await db.collection('users').select().get()).docs) { const r = db.doc(`users/${d.id}/notifs/kare-takip`); if ((await r.get()).exists) { await r.delete(); sil++; } }
console.log('silinen takip bildirimi:', sil);

// 3c) ilk 100 rozeti: kayıt sırasına göre numara (Kare hariç); sayaç meta/sayac.e100
{
  const all = (await db.collection('users').get()).docs.filter((d) => d.id !== KARE && d.data().h).sort((a, b) => (+a.data().t || 0) - (+b.data().t || 0));
  let n = 0;
  for (const d of all) { n++; if (n > 100) break; if (+d.data().e100 !== n) await d.ref.update({ e100: n }); }
  await db.doc('meta/sayac').set({ e100: Math.min(n, 100) }, { merge: true });
  console.log('ilk 100 rozeti:', Math.min(n, 100));
}

// 4) mevcut kullanıcıları karşıla (worker ile aynı içerik)
const us = await db.collection('users').get();
let n = 0;
for (const d of us.docs) {
  const u = d.id, x0 = d.data();
  if (u === KARE || x0.wk || !x0.h) continue;
  const ad = String(x0.n || x0.h || '').split(' ')[0].slice(0, 30), t = Date.now(), cid = [KARE, u].sort().join('_');
  const x = `Merhaba ${ad}! 👋 Kare'ye hoş geldin.\n\nBaşlamak için: profil fotoğrafını ekle, arkadaşlarını davet et ve ilk anını paylaş 📸\n\nİpucu: Keşfet'teki "Çevremi getir" ile yakınındaki paylaşımları görebilirsin. Keyifli paylaşımlar!`;
  const b = db.batch();
  b.update(d.ref, { wk: t, fol: FV.arrayUnion(KARE) }, { lastUpdateTime: d.updateTime });
  b.set(db.doc(`chats/${cid}`), { m: [KARE, u].sort(), by: KARE, t, last: { x: x.slice(0, 120), k: 't', from: KARE, t }, seen: { [KARE]: t }, acc: { [KARE]: true, [u]: true } }, { merge: true });
  b.set(db.doc(`chats/${cid}/msgs/hosgeldin`), { k: 't', x, from: KARE, t });
  try { await b.commit(); n++; } catch (e) { console.log('atlandı', u, e.message); }
}
console.log('karşılanan mevcut kullanıcı:', n, '/', us.size - 1);
