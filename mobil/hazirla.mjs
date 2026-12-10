// Web uygulamasını derleyip mobil/www klasörüne koyar (iOS/Android paketinin içine girer).
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname, www = new URL('./www', import.meta.url).pathname;
rmSync(www, { recursive: true, force: true }); mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'gizlilik.html', 'kosullar.html'])
  if (existsSync(root + f)) cpSync(root + f, www + '/' + f);
execSync(`python3 build.py ${JSON.stringify(www)}`, { cwd: root + 'kaynak', stdio: 'inherit' });
console.log('www hazır:', www);
