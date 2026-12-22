// Canlı yayın güvenlik kuralları — Firebase Emulator testi (kurallar yayınlanmadan önce çalışır)
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { readFileSync } from 'node:fs';
import { doc, getDocs, setDoc, addDoc, updateDoc, collection } from 'firebase/firestore';

const env = await initializeTestEnvironment({ projectId: 'kare-rules-live', firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 } });
const db = (u) => env.authenticatedContext(u, { email_verified: true }).firestore();
const A = db('ali'), B = db('burak'), C = db('can');
const now = () => Date.now();
let pass = 0, fail = 0;
async function t(name, fn) { try { await fn(); pass++; console.log('✓', name); } catch (e) { fail++; console.log('✗', name, '\n   ', e.message); } }
await env.withSecurityRulesDisabled(async (c) => {
  for (const u of ['ali', 'burak', 'can']) await setDoc(doc(c.firestore(), 'users', u), { h: u, n: u, priv: false, ok: [], blk: [] });
});
const R = (d, ...p) => doc(d, 'liveRooms', 'L1', ...p);
const join = (d, u, x = {}) => setDoc(R(d, 'viewers', u), { uid: u, state: 'joined', joinedAt: now(), lastSeen: now(), ...x });
const comment = (d, u, at, id) => setDoc(R(d, 'comments', id || u + '_' + Math.floor(at / 2000)), { x: 'selam', from: u, t: at });

await t('yayın başlatılır', () => assertSucceeds(setDoc(R(A), { owner: 'ali', title: 'Test', state: 'live', visibility: 'public', createdAt: now(), hb: now() })));
await t('yayıncı nabzı yazılır', () => assertSucceeds(updateDoc(R(A), { hb: now() })));
await t('izleyici katılır', () => assertSucceeds(join(B, 'burak')));
await t('izleyici nabzı kabul edilir', () => assertSucceeds(setDoc(R(B, 'viewers', 'burak'), { lastSeen: now() }, { merge: true })));
await t('ileri tarihli nabız reddedilir', () => assertFails(setDoc(R(B, 'viewers', 'burak'), { lastSeen: now() + 86400e3 }, { merge: true })));
await t('geçmiş tarihli katılımla öne geçilemez', () => assertFails(join(C, 'can', { joinedAt: 1 })));
await t('başkası adına katılınamaz', () => assertFails(join(C, 'burak')));
await t('ikinci izleyici katılır', () => assertSucceeds(join(C, 'can')));
await t('izleyici başkasının bağlantı verisini okuyamaz', () => assertFails(getDocs(collection(C, 'liveRooms', 'L1', 'viewers', 'burak', 'hostIce'))));
await t('izleyici kendi bağlantı verisini okur', () => assertSucceeds(getDocs(collection(B, 'liveRooms', 'L1', 'viewers', 'burak', 'hostIce'))));
await t('izleyici listesini yalnızca yayıncı görür', () => assertFails(getDocs(collection(B, 'liveRooms', 'L1', 'viewers'))));
await t('yayıncı izleyici listesini görür', () => assertSucceeds(getDocs(collection(A, 'liveRooms', 'L1', 'viewers'))));
const T = now();
await t('yorum yazılır', () => assertSucceeds(comment(B, 'burak', T)));
await t('aynı 2 saniyede ikinci yorum reddedilir', () => assertFails(comment(B, 'burak', T)));
await t('rastgele kimlikle (sınırsız) yorum reddedilir', () => assertFails(addDoc(collection(B, 'liveRooms', 'L1', 'comments'), { x: 'spam', from: 'burak', t: now() })));
await t('2 saniye sonraki yorum kabul edilir', () => assertSucceeds(comment(B, 'burak', T + 2000)));
await t('yayıncı da yorum yazar', () => assertSucceeds(comment(A, 'ali', now())));
await t('izleyici ayrılır', () => assertSucceeds(setDoc(R(B, 'viewers', 'burak'), { uid: 'burak', state: 'left', lastSeen: now() }, { merge: true })));
await t('izleyici yeniden katılır', () => assertSucceeds(join(B, 'burak')));
await t('yayın bitirilir', () => assertSucceeds(updateDoc(R(A), { state: 'ended', endedAt: now() })));
await t('biten yayına yorum yazılamaz', () => assertFails(comment(B, 'burak', now() + 4000)));

await env.cleanup();
console.log(`\n${pass} geçti, ${fail} kaldı`);
process.exit(fail ? 1 : 0);
