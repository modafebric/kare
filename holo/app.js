// KARE Hologram AI — DUAL REALITY prototipi.
// Ortak katman: KareAI (çekirdek) + Voice (sesli komut) + KareCharacter (model). Modlar yalnızca görüntülemeyi değiştirir.
import * as THREE from 'three';
import { KareAI } from './core/kare-ai.js';
import { Voice, voiceCaps } from './core/voice.js';
import { KareCharacter } from './core/character.js';
import { HologramMode, detectHardware } from './modes/hologram.js';
import { ARMode, arSupport } from './modes/ar.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const params = new URLSearchParams(location.search);

const renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
const fit = () => { renderer.setSize(innerWidth, innerHeight, false); mode?.resize?.(innerWidth, innerHeight); };

const ai = new KareAI({ remoteUrl: params.get('ai') || '' }); // uzak model yalnızca açıkça verilirse
const voice = new Voice('tr-TR');
const character = new KareCharacter();
let mode = null, modeName = 'holo', hw = [];

// ---------- dürüstlük şeridi: her an hangi gerçeklikte olduğumuzu yazar ----------
function truth(kind, text) { const t = $('#truth'); t.className = 'truth ' + kind; t.textContent = text; }
function holoTruth(view) {
  const any = hw.find(h => h.ok);
  if (view === 'sim') truth('sim', 'SİMÜLASYON — gerçek hologram donanımı bağlı değil. Gördüğün, ekranda çizilen bir taklit.');
  else if (view === 'pyramid') truth('py', 'PİRAMİT ÇIKIŞI — plastik piramitle havada süzülen görüntü verir. Bu bir yansıma illüzyonudur, gerçek hologram değildir.');
  else truth(any ? 'ok' : 'sim', any ? `DONANIM: ${any.name} algılandı. Çıktı bu cihaza gönderilebilir (prototipte önizleme).` : 'DONANIM YOK — hiçbir hologram donanımı algılanmadı; ekranda simülasyon gösteriliyor.');
}

// ---------- mod geçişi ----------
async function setMode(name) {
  if (mode) { await mode.stop(); mode = null; }
  modeName = name; document.body.className = ''; document.documentElement.classList.remove('camera');
  $$('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === name));
  $('#holoBar').hidden = name !== 'holo'; $('#arBar').hidden = name !== 'ar';
  $('#devPanel').hidden = true; $('#pyHelp').hidden = true;
  if (name === 'holo') {
    mode = new HologramMode({ renderer, character, status: s => truth('warn', s) });
    mode.start(); setHoloView($('[data-hv].on')?.dataset.hv || 'sim');
  } else {
    const xr = await arSupport();
    truth(xr ? 'ok' : 'warn', xr
      ? 'TAM AR hazır: bu cihaz WebXR ile zemin algılıyor. "AR\'ı başlat"a dokun.'
      : 'Bu cihazda tam AR yok (iPhone Safari WebXR AR desteklemiyor). "AR\'ı başlat" kamera görünümünü açar: karakter kameranın önünde görünür ama odaya sabitlenmez.');
    renderer.setClearColor(0x000000, 1);
    renderer.setAnimationLoop(null); renderer.clear();
  }
  fit();
}

function setHoloView(v) {
  $$('[data-hv]').forEach(b => b.classList.toggle('on', b.dataset.hv === v));
  mode.setView(v === 'device' ? 'sim' : v);
  document.body.classList.toggle('pyramid', v === 'pyramid');
  $('#pyHelp').hidden = v !== 'pyramid';
  $('#devPanel').hidden = v !== 'device';
  if (v === 'device') renderDevices();
  holoTruth(v);
}

async function renderDevices() {
  const p = $('#devPanel'); p.innerHTML = '<h3>Gerçek hologram donanımı</h3>Algılanıyor…';
  hw = await detectHardware();
  p.innerHTML = '<h3>Gerçek hologram donanımı</h3><ul>' + hw.map(h => `<li><b>${h.ok ? '✓' : '✕'}</b><div>${h.name}<small>${h.why}</small></div></li>`).join('') + '</ul>' +
    '<p style="margin-top:10px;color:#a59da6;font-size:12.5px">Telefon ekranı tek başına havada görüntü oluşturamaz. Gerçek ortamda görüntü için yukarıdaki donanımlardan biri gerekir; ayrıntılar docs/HOLOGRAM.md belgesinde.</p>';
  holoTruth('device');
}

// ---------- AR başlatma (dokunuşla: kamera/jiroskop izinleri dokunuş ister) ----------
async function startAR() {
  if (mode) await mode.stop();
  try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission().catch(() => {}); } catch (e) {}
  mode = new ARMode({ renderer, character, overlay: $('#ui'), status: s => truth(mode?.kind === 'webxr' ? 'ok' : 'warn', s) });
  mode.size = +($('[data-size].on')?.dataset.size || 0.5);
  mode.onEnd = () => setMode('ar');
  try {
    const k = await mode.start();
    document.body.classList.toggle('camera', k === 'camera'); document.documentElement.classList.toggle('camera', k === 'camera');
    $('#arGo').textContent = 'Yeniden başlat';
  } catch (e) { truth('warn', 'AR başlatılamadı: ' + (e.message || e)); }
  fit();
}

// ---------- konuşma döngüsü: aynı çekirdek, aynı ses, aynı karakter ----------
async function ask(text) {
  if (!text) return;
  const r = await ai.reply(text, { mode: modeName, hardware: !!hw.find(h => h.ok) });
  const say = $('#say'); say.hidden = false;
  say.innerHTML = ''; say.append(r.text); const sm = document.createElement('small'); sm.textContent = r.source === 'uzak' ? 'uzak yapay zekâ' : 'yerel çekirdek (çevrimdışı)'; say.append(sm);
  if (r.action && r.action !== 'talk') character.play(r.action);
  if (r.emotion) character.setExpression(r.emotion, 1);
  await voice.speak(r.text, { onTalk: on => character.setTalking(on) });
  if (r.emotion) setTimeout(() => character.setExpression(null), 800);
}

$('#f').addEventListener('submit', e => { e.preventDefault(); const q = $('#q'); const t = q.value.trim(); q.value = ''; q.blur(); ask(t); });
const vc = voiceCaps();
if (!vc.listen) { $('#mic').disabled = true; $('#mic').title = vc.note; }
$('#mic').addEventListener('click', async () => {
  if (!vc.listen) { truth('warn', vc.note); return; }
  const m = $('#mic'); if (m.classList.contains('on')) { voice.stop(); return; }
  m.classList.add('on'); $('#q').placeholder = 'Dinliyorum…';
  try { const t = await voice.listenOnce({ onInterim: s => { $('#q').value = s; } }); $('#q').value = ''; await ask(t); }
  catch (e) { truth('warn', e.message === 'not-allowed' ? 'Mikrofon izni verilmedi.' : 'Ses anlaşılamadı, tekrar dene ya da yaz.'); }
  finally { m.classList.remove('on'); $('#q').placeholder = 'Kare\'ye bir şey söyle…'; }
});

// ---------- arayüz ----------
$$('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
$$('[data-hv]').forEach(b => b.addEventListener('click', () => setHoloView(b.dataset.hv)));
$$('[data-size]').forEach(b => b.addEventListener('click', () => { $$('[data-size]').forEach(x => x.classList.toggle('on', x === b)); if (mode instanceof ARMode) mode.setSize(+b.dataset.size); }));
$('#arGo').addEventListener('click', startAR);
$('#pyFlip').addEventListener('click', () => { if (mode instanceof HologramMode) mode.flip = !mode.flip; });
$('#pyFull').addEventListener('click', () => { document.body.classList.add('full'); document.documentElement.requestFullscreen?.().catch(() => {}); });
$('#gl').addEventListener('click', () => { if (document.body.classList.contains('full')) { document.body.classList.remove('full'); document.exitFullscreen?.().catch(() => {}); } });
$('#capsBtn').addEventListener('click', async () => {
  const p = $('#caps'); if (!p.hidden) { p.hidden = true; return; }
  const xr = await arSupport(), cam = !!navigator.mediaDevices?.getUserMedia, gyro = 'DeviceOrientationEvent' in window;
  const row = (ok, name, note) => `<li><b>${ok ? '✓' : '✕'}</b><div>${name}${note ? `<small>${note}</small>` : ''}</div></li>`;
  p.innerHTML = '<h3>Bu cihazda neler çalışır?</h3><ul>' +
    row(xr, 'Tam AR (zemin algılama, WebXR)', xr ? '' : 'iPhone\'da yalnızca yerel uygulamayla (ARKit) mümkün.') +
    row(cam, 'Kamera görünümü (basit AR)', 'Konum takibi yok.') +
    row(vc.listen, 'Sesli komut', vc.note) +
    row(vc.speak, 'Sesli yanıt', voice.trVoice ? 'Türkçe ses: ' + voice.trVoice.name : 'Türkçe ses bulunamazsa varsayılan ses kullanılır.') +
    row(gyro, 'Jiroskop', '') +
    row(false, 'Gerçek hologram donanımı', 'Algılanmadı. Hologram modunda "Donanım" sekmesine bak.') +
    `</ul><p style="margin-top:8px;color:#a59da6;font-size:12px">Yapay zekâ: ${ai.mode === 'uzak' ? 'uzak model bağlı' : 'yerel kural tabanlı çekirdek (prototip)'}.</p>`;
  p.hidden = false;
});
addEventListener('resize', fit);

// ---------- başlat ----------
(async () => {
  try {
    await character.load(new URL('assets/kare-robot.glb', import.meta.url).href);
    $('#load').hidden = true;
    hw = await detectHardware();
    await setMode(params.get('mode') === 'ar' ? 'ar' : 'holo');
    if (params.get('hv')) setHoloView(params.get('hv'));
    window.__holo = { ai, character, voice, get mode() { return mode; }, setMode, setHoloView, ask };
  } catch (e) { $('#load').textContent = 'Karakter yüklenemedi: ' + (e.message || e); console.error(e); }
})();
