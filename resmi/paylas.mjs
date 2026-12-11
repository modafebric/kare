// Resmi Kare hesabından gönderi/klip paylaşır. Ortam: URL (res.cloudinary.com), TUR (post|reel), ACIKLAMA, KIMLIK (belge kimliği, tekrar çalışınca kopya olmaz)
import admin from 'firebase-admin';
import fs from 'node:fs';
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(fs.readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8'))) });
const db = admin.firestore();
const { URL: url, TUR = 'post', ACIKLAMA = '', KIMLIK } = process.env;
if (!/^https:\/\/res\.cloudinary\.com\//.test(url || '')) throw new Error('URL res.cloudinary.com olmalı');
const video = /\/video\/upload\//.test(url), kind = TUR === 'reel' ? 'reel' : 'post', t = Date.now();
const id = 'kare-' + (KIMLIK || t).toString().replace(/[^a-z0-9-]/gi, '').slice(0, 40);
const ref = db.doc(`posts/${id}`);
if ((await ref.get()).exists) { console.log('zaten var:', id); process.exit(0); }
const cap = ACIKLAMA.slice(0, 2200);
await ref.set({ kind, media: [{ url, type: video ? 'video' : 'image' }], f: '', cap, loc: '', t, pt: t, rt: kind === 'reel' ? t : 0, pub: true,
  tags: (cap.match(/#[\wçğıöşüÇĞİÖŞÜ]+/g) || []).map((x) => x.slice(1).toLowerCase()), u: 'kare', likes: [], cc: 0 });
console.log('paylaşıldı:', id, kind);
