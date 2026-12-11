// AR efekt testi: sahte kamera (yüz videosu) + sahte Firebase; her efekt için ekran görüntüsü
const { chromium } = require('playwright'); const fs = require('fs');
const [BASE, VID, OUT] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-video-capture=' + VID, '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, permissions: ['camera', 'microphone'] });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 300))); pg.on('console', m => { if (/KARE|error/i.test(m.text())) errs.push('CON ' + m.text().slice(0, 300)) });
  await pg.addInitScript({ path: __dirname + '/mock.js' });
  await pg.goto(BASE); await pg.waitForTimeout(800);
  const c = s => pg.locator(s).first().click({ timeout: 5000 });
  await c('[data-go-auth=signup]'); await pg.fill('#ue', 'test1@gmail.com'); await pg.fill('#up', '123456'); if (await pg.locator('#utos').count()) await pg.check('#utos');
  await c('#fUp button:not([type=button])'); await pg.waitForTimeout(300); await c('[data-act=verified]'); await pg.waitForTimeout(300);
  await pg.fill('#ph', 'deneme.ar'); await pg.fill('#pn', 'Deneme'); await c('#fPr button:not([type=button])'); await pg.waitForTimeout(1500);
  await c('[data-act=create]'); await pg.waitForTimeout(2500);
  await c('#cmt [data-m=story]'); await pg.waitForTimeout(800);
  fs.mkdirSync(OUT, { recursive: true });
  const keys = (process.env.KEYS || 'glasses,crown,dog,cat,hearts,halo,devil,neon,makeup,beauty').split(',');
  for (const k of keys) {
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); await pg.locator('[data-t=arfx]').first().click({ timeout: 8000, force: true }); await pg.waitForTimeout(600);
    await pg.locator(`[data-ar-pick="${k}"]`).click(); 
    for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); const ok = await pg.evaluate(() => { const c = document.querySelector('#carfx'); if (!c) return false; const x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < x.length; i += 400) if (x[i] > 0) return true; return false }); if (ok) break }
    await pg.waitForTimeout(1200);
    await pg.locator('#cview').screenshot({ path: `${OUT}/${k}.jpg`, type: 'jpeg', quality: 80 });
    console.log('efekt', k, JSON.stringify(errs.splice(0)));
  }
  // fotoğraf çek: efekt fotoğrafa da işlenmeli
  await pg.locator('#cshut').click(); await pg.waitForTimeout(3500); await pg.screenshot({ path: `${OUT}/cekim.jpg`, type: 'jpeg', quality: 70 });
  console.log('HATALAR', JSON.stringify(errs.slice(0, 12)));
  await b.close();
})().catch(e => { console.error('FAIL', e.message.split('\n')[0]); process.exit(1) });
