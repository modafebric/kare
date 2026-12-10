// Web uygulamasını derleyip mobil/www klasörüne koyar (iOS/Android paketinin içine girer).
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, existsSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname, www = new URL('./www', import.meta.url).pathname;
rmSync(www, { recursive: true, force: true }); mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'gizlilik.html', 'kosullar.html'])
  if (existsSync(root + f)) cpSync(root + f, www + '/' + f);
execSync(`python3 build.py ${JSON.stringify(www)}`, { cwd: root + 'kaynak', stdio: 'inherit' });
// Uygulama açılışta canlı siteyi (modafebric.github.io/kare) yükler: her güncelleme APK'yı yeniden kurmadan gelir.
// İnternet yoksa bu sayfa görünür.
writeFileSync(www + '/cevrimdisi.html', `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Kare</title><style>body{margin:0;height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#0f0f10;color:#fff;text-align:center}b{font-size:22px;display:block;margin-bottom:8px}button{margin-top:18px;padding:12px 26px;border:0;border-radius:12px;background:#8b3dff;color:#fff;font-size:16px;font-weight:600}</style></head><body><div><b>İnternet bağlantısı yok</b>Bağlanınca tekrar dene.<br><button onclick="location.href='https://modafebric.github.io/kare/'">Tekrar dene</button></div></body></html>`);
console.log('www hazır:', www);
