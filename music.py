"""Telifsiz, sıfırdan üretilen reklam müziği: 112 BPM, Am-F-C-G, pad + arp + davul."""
import numpy as np, wave, sys
SR = 44100
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 32.0
BPM = 112
beat = 60 / BPM
N = int(SR * DUR)
t = np.arange(N) / SR
out = np.zeros((N, 2))
rng = np.random.default_rng(7)

def note(f):
    return 440 * 2 ** ((f - 69) / 12)

def add(sig, start, pan=0.0, gain=1.0):
    i = int(start * SR)
    if i >= N: return
    sig = sig[: N - i] * gain
    out[i:i + len(sig), 0] += sig * (1 - pan) * 0.5 * 2 ** 0.5
    out[i:i + len(sig), 1] += sig * (1 + pan) * 0.5 * 2 ** 0.5

def env(n, a, d, s, r, sus):
    e = np.zeros(n); A, D, R = int(a * SR), int(d * SR), int(r * SR)
    S = max(0, int(sus * SR) - A - D)
    seg = np.concatenate([np.linspace(0, 1, A, False), np.linspace(1, s, D, False), np.full(S, s), np.linspace(s, 0, R)])
    e[:min(n, len(seg))] = seg[:n]
    return e

chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
bar = 4 * beat
nbars = int(DUR / bar) + 1
for b in range(nbars):
    ch = chords[b % 4]; st = b * bar
    # pad: detuned saws, soft
    n = int(bar * SR * 1.1); tt = np.arange(n) / SR
    pad = sum(sum(np.sin(2 * np.pi * note(m) * k * (1 + d) * tt) / k for k in range(1, 6)) for m in ch for d in (-0.003, 0.003))
    add(pad * env(n, 0.4, 0.3, 0.7, 0.5, bar) * 0.018, st)
    # bass
    n = int(bar * SR); tt = np.arange(n) / SR
    for k in range(8):
        f = note(ch[0] - 24); seg = int(beat / 2 * SR)
        s = np.sign(np.sin(2 * np.pi * f * tt[:seg])) * 0.5 + np.sin(2 * np.pi * f * tt[:seg])
        add(s * env(seg, 0.005, 0.1, 0.5, 0.08, beat / 2 - 0.08) * (0.10 if b >= 2 else 0.0), st + k * beat / 2)
    # arp (starts bar 1)
    if b >= 1:
        seq = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 24]
        for k in range(16):
            m = seq[k % 4]; seg = int(0.25 * SR); tt = np.arange(seg) / SR
            s = np.sin(2 * np.pi * note(m) * tt) + 0.3 * np.sin(4 * np.pi * note(m) * tt)
            add(s * np.exp(-tt * 14) * 0.05, st + k * beat / 4, pan=0.35 if k % 2 else -0.35)
# drums from bar 2
def kick():
    n = int(0.35 * SR); tt = np.arange(n) / SR
    f = 120 * np.exp(-tt * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
def clap():
    n = int(0.2 * SR); tt = np.arange(n) / SR
    return rng.standard_normal(n) * np.exp(-tt * 25)
def hat():
    n = int(0.06 * SR); tt = np.arange(n) / SR
    x = rng.standard_normal(n); x = np.diff(np.concatenate([[0], x]))
    return x * np.exp(-tt * 60)
nbeats = int(DUR / beat)
for i in range(nbeats):
    tb = i * beat
    if tb < 2 * bar - 0.01: continue
    if tb > DUR - 2.2: continue
    add(kick(), tb, gain=0.55)
    if i % 2 == 1: add(clap(), tb, gain=0.10)
    add(hat(), tb + beat / 2, pan=0.2, gain=0.06)
# riser into the drop (bar 2)
rs = 2 * bar - 1.6; n = int(1.6 * SR); tt = np.arange(n) / SR
noise = rng.standard_normal(n) * (tt / 1.6) ** 2 * 0.06
add(noise, rs)
# master: fade in/out, soft clip
fade = np.ones(N); fi = int(0.3 * SR); fo = int(2.5 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
out *= fade[:, None]
out = np.tanh(out * 1.6) * 0.8
pcm = (out * 32767).astype('<i2')
with wave.open('/home/claude/ad/music.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', DUR)
