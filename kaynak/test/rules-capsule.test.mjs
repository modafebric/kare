// Zaman kapsülü güvenlik kuralları — Firebase Emulator testi (kurallar yayınlanmadan önce çalışır)
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, writeBatch, collection, increment } from 'firebase/firestore';

const env = await initializeTestEnvironment({ projectId: 'kare-rules-test', firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 } });
const H = (c) => createHash('sha256').update('kare-kapsul:' + c).digest('hex');
const db = (u) => env.authenticatedContext(u, { email_verified: true }).firestore();
const A = db('ali'), B = db('burak'), C = db('can');
const now = () => Date.now();
let pass = 0, fail = 0;
async function t(name, fn) { try { await fn(); pass++; console.log('✓', name); } catch (e) { fail++; console.log('✗', name, '\n   ', e.message); } }

async function create(dbx, me, id, openAt) {
  const b = writeBatch(dbx);
  b.set(doc(dbx, 'capsules', id), { owner: me, title: 'Test', desc: '', openAt, t: now(), n: 0, m: 1 });
  b.set(doc(dbx, 'capsules', id, 'members', me), { uid: me, t: now(), role: 'owner' });
  b.set(doc(dbx, 'users', me, 'caps', id), { t: now() });
  return b.commit();
}
const item = (dbx, me, cid, extra = {}) => { const b = writeBatch(dbx); b.set(doc(collection(dbx, 'capsules', cid, 'items')), { type: 'note', cap: 'merhaba', nm: me, by: me, t: now(), ...extra }); b.update(doc(dbx, 'capsules', cid), { n: increment(1) }); return b.commit(); };
const join = (dbx, me, cid, hash) => { const b = writeBatch(dbx); b.set(doc(dbx, 'capsules', cid, 'members', me), { uid: me, t: now(), inv: hash }); b.update(doc(dbx, 'capsules', cid), { m: increment(1) }); b.set(doc(dbx, 'users', me, 'caps', cid), { t: now() }); return b.commit(); };

await t('kapsül oluşturulur (24 saat sonrası)', () => assertSucceeds(create(A, 'ali', 'K1', now() + 2 * 86400e3)));
await t('24 saatten yakın tarih reddedilir', () => assertFails(create(A, 'ali', 'K0', now() + 3600e3)));
await t('başkası adına kapsül kurulamaz', () => assertFails(create(B, 'ali', 'K9', now() + 2 * 86400e3)));
await t('sahibi kapsülü görür', () => assertSucceeds(getDoc(doc(A, 'capsules', 'K1'))));
await t('üye olmayan kapsülü göremez', () => assertFails(getDoc(doc(B, 'capsules', 'K1'))));
await t('kilitliyken anı eklenebilir', () => assertSucceeds(item(A, 'ali', 'K1')));
await t('sayaç artmadan anı eklenemez', () => assertFails(setDoc(doc(A, 'capsules', 'K1', 'items', 'x'), { type: 'note', cap: 'a', by: 'ali', t: now() })));
await t('kilitliyken SAHİBİ bile anıları okuyamaz', () => assertFails(getDocs(collection(A, 'capsules', 'K1', 'items'))));
await t('açılış tarihi değiştirilemez', () => assertFails(updateDoc(doc(A, 'capsules', 'K1'), { openAt: now() - 1000 })));
await t('sayaç elle oynanamaz (+5)', () => assertFails(updateDoc(doc(A, 'capsules', 'K1'), { n: 99 })));
await t('davetsiz katılma reddedilir', () => assertFails(join(B, 'burak', 'K1', H('YANLISKOD1234'))));
await t('davet kodu oluşturulur', () => assertSucceeds(setDoc(doc(A, 'capsInv', H('ABCDEFGHJKLM')), { c: 'K1', by: 'ali', exp: now() + 7 * 86400e3, t: now() })));
await t('üye olmayan davet kodu üretemez', () => assertFails(setDoc(doc(C, 'capsInv', H('ZZZZZZZZZZZZ')), { c: 'K1', by: 'can', exp: now() + 86400e3, t: now() })));
await t('geçerli kodla katılır', () => assertSucceeds(join(B, 'burak', 'K1', H('ABCDEFGHJKLM'))));
await t('katılan kapsülü görür', () => assertSucceeds(getDoc(doc(B, 'capsules', 'K1'))));
await t('katılan da anı ekleyebilir', () => assertSucceeds(item(B, 'burak', 'K1')));
await t('katılan kilitli anıları okuyamaz', () => assertFails(getDocs(collection(B, 'capsules', 'K1', 'items'))));
await t('başka kapsülün koduyla katılınamaz', async () => { await create(C, 'can', 'K2', now() + 2 * 86400e3); await assertFails(join(A, 'ali', 'K2', H('ABCDEFGHJKLM'))); });
await t('süresi dolmuş kod reddedilir', async () => {
  await env.withSecurityRulesDisabled((c) => setDoc(doc(c.firestore(), 'capsInv', H('ESKIKOD12345')), { c: 'K2', by: 'can', exp: now() - 1000, t: now() }));
  await assertFails(join(A, 'ali', 'K2', H('ESKIKOD12345')));
});
await t('üye ayrılabilir', async () => { const b = writeBatch(B); b.delete(doc(B, 'capsules', 'K1', 'members', 'burak')); b.update(doc(B, 'capsules', 'K1'), { m: increment(-1) }); b.delete(doc(B, 'users', 'burak', 'caps', 'K1')); await assertSucceeds(b.commit()); });
await t('ayrılan artık göremez', () => assertFails(getDoc(doc(B, 'capsules', 'K1'))));
await t('sahibi ayrılamaz', async () => { const b = writeBatch(A); b.delete(doc(A, 'capsules', 'K1', 'members', 'ali')); b.update(doc(A, 'capsules', 'K1'), { m: increment(-1) }); await assertFails(b.commit()); });
await t('açılınca üyeler anıları okur', async () => {
  await env.withSecurityRulesDisabled((c) => updateDoc(doc(c.firestore(), 'capsules', 'K1'), { openAt: now() - 1000 }));
  await assertSucceeds(getDocs(collection(A, 'capsules', 'K1', 'items')));
});
await t('üye olmayan açık kapsülü de okuyamaz', () => assertFails(getDocs(collection(C, 'capsules', 'K1', 'items'))));
await t('başkası kapsülü silemez', () => assertFails(deleteDoc(doc(C, 'capsules', 'K1'))));
await t('sahibi kapsülü silebilir', () => assertSucceeds(deleteDoc(doc(A, 'capsules', 'K1'))));
await t('silinen kapsülün anıları okunamaz', () => assertFails(getDocs(collection(A, 'capsules', 'K1', 'items'))));
await t('başkasının kapsül listesine yazılamaz', () => assertFails(setDoc(doc(C, 'users', 'ali', 'caps', 'K2'), { t: now() })));

await env.cleanup();
console.log(`\n${pass} geçti, ${fail} kaldı`);
process.exit(fail ? 1 : 0);
