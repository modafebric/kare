// Kare tanıtım kaydı (Node + Playwright): akış, beğeni, hikâye, takip, mesaj, klipler, keşfet
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const X = process.env.DISPLAY; // Xvfb varsa ekranı gerçek çözünürlükte (3x) kaydet
const [BASE = 'http://localhost:8770/', OUT = 'rec', MOCK = 'demomock.js'] = process.argv.slice(2);
const W = 360, H = 640;
const TAP = `(()=>{const st=document.createElement('style');st.textContent='.__tap{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(0,0,0,.25);pointer-events:none;z-index:2147483647;animation:__tp .45s ease-out forwards}@keyframes __tp{from{transform:scale(.4);opacity:1}to{transform:scale(1.25);opacity:0}}';
addEventListener('DOMContentLoaded',()=>document.head.appendChild(st));
addEventListener('pointerdown',e=>{const d=document.createElement('div');d.className='__tap';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.documentElement.appendChild(d);setTimeout(()=>d.remove(),500)},true)})();`;
(async () => {
  let b, ctx, pg;
  if (X) { // Chromium'u kendimiz uygulama penceresi olarak açıp bağlanıyoruz: adres/çeviri çubuğu yok, pencere tam 360x640 (3x = 1080x1920)
    const prof = '/tmp/kare-prof-' + Date.now(); fs.mkdirSync(prof + '/Default', { recursive: true });
    fs.writeFileSync(prof + '/Default/Preferences', JSON.stringify({ translate: { enabled: false }, translate_blocked_languages: ['tr', 'en'], intl: { accept_languages: 'tr-TR,tr' }, browser: { has_seen_welcome_page: true } }));
    const cp = spawn(chromium.executablePath(), ['--user-data-dir=' + prof, '--disable-translate', '--remote-debugging-port=9333', '--app=' + BASE + 'kosullar.html', '--force-device-scale-factor=3', '--window-position=0,0', '--window-size=360,640', '--no-first-run', '--no-default-browser-check', '--disable-features=Translate,TranslateUI', '--lang=tr', '--hide-scrollbars', '--disable-infobars', '--autoplay-policy=no-user-gesture-required', '--password-store=basic'], { stdio: 'ignore', env: { ...process.env, LANG: 'tr_TR.UTF-8', LANGUAGE: 'tr' } });
    let br = null; for (let i = 0; i < 40 && !br; i++) { await new Promise(r => setTimeout(r, 250)); br = await chromium.connectOverCDP('http://127.0.0.1:9333').catch(() => null); }
    ctx = br.contexts()[0]; pg = ctx.pages()[0] || await ctx.newPage(); b = { close: async () => { await br.close().catch(() => {}); cp.kill(); } };
  } else {
    b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
    ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 3, locale: 'tr-TR', recordVideo: { dir: OUT, size: { width: 1080, height: 1920 } } }); pg = await ctx.newPage();
  } const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript({ path: MOCK }); await pg.addInitScript(TAP);
  const marks = [], t0 = Date.now(), mark = n => marks.push([n, (Date.now() - t0) / 1000]); const wait = ms => pg.waitForTimeout(ms);
  const tap = async (sel, w = 900) => { console.log('tap', sel); const el = pg.locator(sel).first(); await el.waitFor({ state: 'visible', timeout: 5000 }); await el.scrollIntoViewIfNeeded(); const bb = await el.boundingBox(); const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2; await pg.mouse.move(x, y, { steps: 8 }); await pg.mouse.click(x, y); await wait(w); };
  const smooth = (dy, ms) => pg.evaluate(([dy, ms]) => new Promise(r => { const s = scrollY, t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, s + dy * e); k < 1 ? requestAnimationFrame(f) : r() }; requestAnimationFrame(f) }), [dy, ms]);
  let ff = null; fs.mkdirSync(OUT, { recursive: true });
  await pg.goto(BASE); await wait(1500);
  let TOP = 0;
  if (X) { // üstteki bilgi çubuğu kadar pencereyi uzat, kaydı çubuğun altından al
    const cdp = await ctx.newCDPSession(pg); const { windowId } = await cdp.send('Browser.getWindowForTarget');
    for (let k = 0; k < 3; k++) { const [iw, ih, oh] = await pg.evaluate(() => [innerWidth, innerHeight, outerHeight]); TOP = oh - ih; if (iw === W && ih === H) break; await cdp.send('Browser.setWindowBounds', { windowId, bounds: { left: 0, top: 0, width: W, height: H + TOP } }); await wait(600); }
  }
  if (X) { console.log('iç boyut', JSON.stringify(await pg.evaluate(() => [innerWidth, innerHeight, outerHeight, devicePixelRatio])), 'üst', TOP); ff = spawn('ffmpeg', ['-v', 'error', '-y', '-thread_queue_size', '1024', '-f', 'x11grab', '-draw_mouse', '0', '-video_size', '1080x1920', '-framerate', '30', '-i', X + '.0+0,' + (TOP * 3), '-c:v', 'libx264', '-preset', 'ultrafast', '-tune', 'zerolatency', '-crf', '12', '-pix_fmt', 'yuv420p', path.join(OUT, 'ekran.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] }); await wait(700); }
  await wait(700); mark('akış'); await wait(800);
  await smooth(1500, 3200); await wait(500); await smooth(-1500, 1600); await wait(500);
  mark('beğeni'); const m = pg.locator('.post[data-id=p1] .media').first(); await m.scrollIntoViewIfNeeded(); let bb = await m.boundingBox();
  const x = bb.x + bb.width / 2, y = bb.y + Math.min(bb.height, H - bb.y - 60) / 2; await pg.mouse.move(x, y, { steps: 8 }); await pg.mouse.dblclick(x, y); await wait(1600);
  await pg.evaluate(() => scrollTo({ top: 0, behavior: 'smooth' })); await wait(700);
  mark('hikâye'); await tap('[data-story=elif]', 3200); await pg.mouse.click(W * .85, H * .5); await wait(2600); await pg.keyboard.press('Escape'); await wait(900);
  mark('takip'); await smooth(900, 1200); await wait(300);
  await tap('.post[data-id=p3] .ph [data-go=user]', 1600); await tap('[data-follow=zeynep]', 1800);
  mark('mesaj'); await tap('[data-go=chat][data-a=me_zeynep]', 1300); await tap('#cin', 300);
  await pg.keyboard.type('Merhaba! Şehir fotoğrafın çok güzel 😍', { delay: 55 }); await wait(400); await pg.keyboard.press('Enter'); await wait(1500);
  await pg.evaluate(() => window.__demoReply('me_zeynep', 'Teşekkürler! 🧡 Bir dahaki sefere birlikte çekelim 📸', 'zeynep')); await wait(2800);
  for (let i = 0; i < 3 && !(await pg.locator('[data-tab=reels]').first().isVisible()); i++) await tap('[data-back]:visible', 700);
  mark('klipler'); await tap('[data-tab=reels]', 5000); await pg.mouse.move(W / 2, H * .6); await pg.mouse.wheel(0, 700); await wait(4200);
  mark('keşfet'); await tap('[data-tab=explore]', 2600); mark('son');
  if (ff) { ff.stdin.write('q'); await new Promise(r => ff.on('close', r)); }
  await ctx.close().catch(() => {}); await b.close();
  console.log('MARKS', JSON.stringify(marks)); console.log('ERRS', JSON.stringify(errs)); console.log('VIDEO', fs.readdirSync(OUT).map(f => path.join(OUT, f)).join(','));
})().catch(e => { console.error('FAIL', e.message.split('\n')[0]); process.exit(1); });
