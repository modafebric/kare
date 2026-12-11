// Kare reklamı — sahne sahne kare çizer (Chromium), ffmpeg ile kodlar, birleştirir, müziği ekler.
// Kullanım: node render.js scenes.json [stills t1 t2 ...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http'), { spawn, execFileSync } = require('child_process');
process.chdir(__dirname);
const FPS = 30;
const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const CLIPS = JSON.parse(fs.readFileSync('clips.json', 'utf8'));
let t = 0;
const T = cfg.map(s => { const o = { ...s }; o.a = +t.toFixed(4); t += s.d; o.b = +t.toFixed(4); if (o.clip) o.clip = CLIPS[o.clip]; return o; });
const TOTAL = t;
const types = { '.html': 'text/html', '.jpg': 'image/jpeg', '.png': 'image/png', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const f = path.join(__dirname, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8799);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.addInitScript(`window.SCENES=${JSON.stringify(T)}`);
  await p.goto('http://127.0.0.1:8799/ad.html'); await p.waitForTimeout(400); await p.evaluate('document.fonts.ready');
  const shot = async tt => { await p.evaluate(`render(${tt})`); return p.screenshot({ type: 'jpeg', quality: 92 }); };
  if (process.argv[3] === 'stills') {
    for (const x of process.argv.slice(4)) fs.writeFileSync(`still_${x}.jpg`, await shot(+x));
    console.log('stills ok', TOTAL);
  } else {
    fs.mkdirSync('parts', { recursive: true }); const lst = [];
    for (let i = 0; i < T.length; i++) {
      const s = T[i], f0 = Math.round(s.a * FPS), f1 = Math.round(s.b * FPS), tmp = `parts/s${i}.tmp.mp4`, fin = `parts/s${i}.mp4`;
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '' + FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '' + FPS, tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let fr = f0; fr < f1; fr++) { const buf = await shot(fr / FPS); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end(); const code = await new Promise(r => ff.on('close', r));
      if (code === 0) fs.renameSync(tmp, fin); else throw new Error('ffmpeg ' + i);
      lst.push(`file 's${i}.mp4'`); console.log('scene', i, 'done');
    }
    fs.writeFileSync('parts/list.txt', lst.join('\n'));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'parts/list.txt', '-c', 'copy', 'parts/video.mp4']);
    execFileSync('python3', ['music.py', '' + TOTAL]);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'parts/video.mp4', '-i', 'music.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'kare-reklam.mp4']);
    console.log('final ok', TOTAL);
  }
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
