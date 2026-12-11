"""Kare reklamı: sahne sahne kare çizip ffmpeg'e verir, sonra birleştirip müziği ekler.
Kullanım: python3 render.py stills 3.2 8.0 ...   |   python3 render.py full"""
import sys, os, json, subprocess, threading, http.server, functools
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
CLIPS = json.load(open('clips.json'))  # {"c1": {"id": "c1", "frames": 150, "offset": 0}, ...}
def C(k): return CLIPS[k]
T = [  # a, b, kind, clip, caption
    dict(kind='intro'),
    dict(kind='clip', clip='cafe', d=4.0, cap=dict(kick='PAYLAŞ', big='Anlarını\narkadaşlarınla paylaş')),
    dict(kind='clip', clip='swipe', d=3.6, cap=dict(kick='KLİPLER', big='Kaydır.\nKeşfet.\nGül.', side=True)),
    dict(kind='clip', clip='roof', d=4.0, cap=dict(kick='HİKÂYELER · CANLI', big='Anı anına\nyaşa', sub='Hikâye paylaş, canlı yayın aç, mesajlaş.')),
    dict(kind='clip', clip='capsule', d=5.0, cap=dict(kick='YENİ · ZAMAN KAPSÜLÜ', gold=True, big='Anılarınızı\nkilitleyin', countdown=3, flashAt=4.0)),
    dict(kind='clip', clip='sofa', d=4.0, cap=dict(big='Gün gelince\nbirlikte açın', sub='Açılana kadar kimse göremez — sen bile.')),
    dict(kind='clip', clip='sea', d=4.0, cap=dict(kick='KALİTE', big='Fotoğrafların\n4K kalitesinde', sub='Sıkıştırma yok. Ne çektiysen o.')),
    dict(kind='outro', d=4.6),
]
T[0]['d'] = 2.6
t = 0.0
for s in T:
    s['a'] = round(t, 4); t += s['d']; s['b'] = round(t, 4)
    if s.get('clip'): s['clip'] = C(s['clip'])
TOTAL = t

def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory='.')
    h.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8799), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()

def page(pw):
    b = pw.chromium.launch()
    p = b.new_page(viewport={'width': 1080, 'height': 1920})
    p.add_init_script(f'window.SCENES={json.dumps(T)}')
    p.goto('http://127.0.0.1:8799/ad.html'); p.wait_for_timeout(500)
    p.evaluate('document.fonts.ready')
    return b, p

def shot(p, tt):
    p.evaluate(f'render({tt})')
    return p.screenshot(type='jpeg', quality=92)

if __name__ == '__main__':
    serve()
    with sync_playwright() as pw:
        b, p = page(pw)
        if sys.argv[1] == 'stills':
            for x in sys.argv[2:]:
                open(f'still_{x}.jpg', 'wb').write(shot(p, float(x)))
            print('stills ok, total', TOTAL)
        else:
            os.makedirs('parts', exist_ok=True); lst = []
            for i, s in enumerate(T):
                f0, f1 = round(s['a'] * FPS), round(s['b'] * FPS)
                tmp, fin = f'parts/s{i}.tmp.mp4', f'parts/s{i}.mp4'
                ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
                for fr in range(f0, f1):
                    ff.stdin.write(shot(p, fr / FPS))
                ff.stdin.close()
                if ff.wait() == 0: os.replace(tmp, fin)
                lst.append(f"file 's{i}.mp4'"); print('scene', i, 'done', flush=True)
            open('parts/list.txt', 'w').write('\n'.join(lst))
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'parts/list.txt', '-c', 'copy', 'parts/video.mp4'], check=True)
            subprocess.run(['python3', 'music.py', str(TOTAL)], check=True)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'parts/video.mp4', '-i', 'music.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                            '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'Kare reklam.mp4'], check=True)
            print('final ok', TOTAL)
        b.close()
