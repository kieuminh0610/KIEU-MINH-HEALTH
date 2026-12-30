"""Tạo nhạc gốc từ bai-hat.json. Dùng: python3 nhac.py <thư mục video>
Ba kiểu, chọn theo từng đoạn: phim (dàn dây, trống lớn), san (nhạc sàn), moc (đàn mộc).
Xuất vào <thư mục>/xuat/: nhac-nen.wav, nhac-co-giai-dieu.wav, loi.json, loi.srt"""
import json, sys, os, wave
import numpy as np
D = sys.argv[1]; J = json.load(open(f'{D}/bai-hat.json')); OUT = f'{D}/xuat'; os.makedirs(OUT, exist_ok=True)
sr = 44100; BT = 60 / J['bpm']; BAR = 4 * BT; P = J['hop_am']; NB = len(P); DUR = NB * BAR; N = int(sr * (DUR + 4))
rng = np.random.default_rng(J.get('hat_giong', 7)); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
CH = {'C': (36, [60, 64, 67]), 'Cm': (36, [60, 63, 67]), 'D': (38, [57, 62, 66]), 'Dm': (38, [57, 62, 65]), 'E': (40, [56, 59, 64]), 'Em': (40, [59, 64, 67]),
      'F': (41, [57, 60, 65]), 'Fm': (41, [56, 60, 65]), 'G': (43, [59, 62, 67]), 'Gm': (43, [58, 62, 67]), 'A': (45, [57, 61, 64]), 'Am': (45, [57, 60, 64]), 'Bb': (46, [58, 62, 65]), 'Bm': (47, [59, 62, 66])}
KIEU = [None] * NB
for s in J['cau_truc']:
    for b in range(s['tu'], s['den'] + 1): KIEU[b] = (s['kieu'], s['muc'], s.get('don', False))
assert all(KIEU), 'cau_truc chưa phủ hết các ô nhịp'
bus = {k: np.zeros((N, 2)) for k in ('trong', 'hoa', 'tram', 'dan', 'gd')}
GAIN = 1.0  # cân âm lượng giữa các kiểu: cao trào phải to hơn đoạn dồn
def add(b, t, y, g, p=.5):
    g = g * GAIN
    i = int(t * sr); j = min(N, i + len(y))
    if i < N: bus[b][i:j, 0] += y[:j - i] * g * (1 - p); bus[b][i:j, 1] += y[:j - i] * g * p
def T(d): return np.arange(int(sr * d)) / sr
def ar(t, a, r): return np.minimum(1, t / a) * np.minimum(1, (t[-1] - t) / r)
def saw(f, t, sang=8, ph=0):  # răng cưa giới hạn dải, sang = độ sáng
    return sum(np.sin(2 * np.pi * f * k * t + ph * k) / k * np.exp(-k / sang) for k in range(1, 22) if f * k < 14000)
def piano(m, d):
    t = T(d); f = hz(m); return sum(np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * t) * np.exp(-t * (1.1 + .9 * k)) / k ** 1.5 for k in range(1, 8)) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .05)
def dan_moc(m, d):
    n = int(round(sr / hz(m))); x = rng.uniform(-1, 1, n)
    for _ in range(4): x = (x + np.roll(x, 1)) / 2
    M = int(sr * d); y = np.zeros(M); y[:n] = x[:M]
    for i in range(n, M, n):
        p = y[i - n:i]; q = np.concatenate([[y[i - n - 1] if i > n else 0], p[:-1]]); m2 = min(n, M - i); y[i:i + m2] = (.498 * (p + q))[:m2]
    return y / abs(y).max() * np.minimum(1, np.linspace(d * 6, 0, M))
def day(m, d, sang):  # dàn dây
    t = T(d); e = ar(t, min(.5, d / 4), min(.6, d / 4)); return sum(saw(hz(m) * k, t, sang, i * 1.7) for i, k in enumerate((.9965, 1, 1.0035))) / 3 * e
def sieu_saw(m, d, sang=9): t = T(d); return sum(saw(hz(m) * k, t, sang, i * 2.1) for i, k in enumerate((.991, .996, 1, 1.004, 1.009))) / 5 * ar(t, .005, .05)
def kick(): t = T(.42); return np.sin(2 * np.pi * (47 * t + 105 / 28 * (1 - np.exp(-28 * t)))) * np.exp(-t * 7) + .25 * rng.normal(size=len(t)) * np.exp(-t * 300)
def trong_lon(): t = T(1.6); return np.sin(2 * np.pi * (52 * t + 50 / 14 * (1 - np.exp(-14 * t)))) * np.exp(-t * 3.2) + .18 * np.convolve(rng.normal(size=len(t)), np.ones(40) / 6, 'same') * np.exp(-t * 16)
def hp(x): return np.diff(np.diff(x, prepend=0), prepend=0) / 2.5
def vo_tay(): t = T(.24); x = rng.normal(size=len(t)); x = x - np.convolve(x, np.ones(30) / 30, 'same'); return x * (np.exp(-t * 22) + .6 * np.exp(-((t - .012) / .004) ** 2))
def hat(d): t = T(d); return hp(rng.normal(size=len(t))) * np.exp(-t * (4.5 / d))
def dang_len(d): t = T(d); u = t / d; x = rng.normal(size=len(t)); lo = np.convolve(x, np.ones(24) / 10, 'same'); return ((1 - u) * lo + u * hp(x)) * u ** 2.2
def va(): t = T(3); x = np.convolve(rng.normal(size=len(t)), np.ones(14) / 7, 'same'); return x * np.exp(-t * 2.4) + 1.3 * np.sin(2 * np.pi * 40 * t) * np.exp(-t * 2)
duck = np.ones(N)
def ha(t):
    i = int(t * sr); L = int(.3 * sr); j = min(N, i + L); duck[i:j] = np.minimum(duck[i:j], (.22 + .78 * (np.arange(L) / L) ** .8)[:j - i])
for b, c in enumerate(P):
    r, n = CH[c]; t = b * BAR; k, m, don = KIEU[b]; last = b == NB - 1; vao = b == 0 or KIEU[b - 1][0] != k
    GAIN = {'san': 1.5, 'phim': [1, 1, .72][m - 1], 'moc': 1.0}[k]
    if last:
        add('trong', t, trong_lon(), .6)
        for i, x in enumerate([r + 12] + n + [n[0] + 12]): add('dan', t + .05 * i, (dan_moc if k == 'moc' else piano)(x, 3.4), .3, .3 + .1 * i)
        for x in n: add('hoa', t, day(x, BAR + 1, 4), .10, .5)
        continue
    if k == 'moc':
        add('dan', t, dan_moc(r + 12, 3), .5, .45); add('dan', t + 2 * BT, dan_moc(r + 19 if r < 41 else r + 12, 2), .28, .45)
        for i, x in enumerate([0, 1, 2, 1, 2, 1, 0]): add('dan', t + (i + 1) * BT / 2 + abs(rng.normal(0, .004)), dan_moc(n[x], 2.2), .24, .35 + .12 * x)
        for x in n: add('hoa', t, day(x, BAR + .5, 2.5), .03 * m, .5)
    if k == 'phim':
        for i, x in enumerate([0, 1, 2, 1] * (2 if m > 1 else 1)):
            step = BT / 2 if m > 1 else BT; add('dan', t + i * step, piano(n[x] + (12 if i % 4 == 2 else 0), 2.2), .30, .3 + .13 * x)
        add('dan', t, piano(r + 12, 3), .34)
        for i, x in enumerate(n + [r + 12] + ([n[1] + 12, n[2] + 12] if m > 1 else [])): add('hoa', t, day(x, BAR + .5, 2.5 + m), [.05, .085, .12][m - 1], [.3, .7, .5, .5, .2, .8][i])
        if m > 1: add('trong', t, trong_lon(), .30 * m); add('trong', t + 2.5 * BT, trong_lon(), .17 * m)
        if m > 2:
            for i in range(8): add('tram', t + i * BT / 2, saw(hz(r + 12), T(BT * .42), 4) * ar(T(BT * .42), .005, .06), .22)
            add('trong', t + 3 * BT, trong_lon(), .35); add('trong', t + 3.5 * BT, trong_lon(), .42)
    if k == 'san':
        for i in range(4):
            add('trong', t + i * BT, kick(), .92); ha(t + i * BT); add('trong', t + (i + .5) * BT, hat(.13), .20, .6)
            if i % 2: add('trong', t + i * BT, vo_tay(), .26)
            if m > 1:
                for z in (.25, .75): add('trong', t + (i + z) * BT, hat(.045), .09, .35)
            for z in ((.5,) if m < 2 else (.25, .5, .75)): add('tram', t + (i + z) * BT, saw(hz(r + (12 if r < 41 else 0)), T(BT * .24), 5) * ar(T(BT * .24), .004, .03), .42)
        for q in (0, .75, 1.5, 2.5, 3.25): 
            for i, x in enumerate(n + [n[0] + 12]): add('hoa', t + q * BT, sieu_saw(x, BT * .55, 5 + 2 * m), .10 + .025 * m, [.2, .8, .35, .65][i])
        for x in n: add('hoa', t, day(x + 12, BAR + .2, 4), .05)
        if vao: add('trong', t, va(), .34)
    if don:  # ô nhịp dồn trước cao trào
        dau = b == 0 or not KIEU[b - 1][2]; cuoi = b + 1 == NB or not KIEU[b + 1][2]
        if dau:
            L = 1
            while b + L < NB and KIEU[b + L][2]: L += 1
            add('trong', t, dang_len(L * BAR - .04), .22)
        so = 16 if cuoi else 8
        for i in range(so): add('trong', t + i * BAR / so, vo_tay(), (.10 + .16 * i / so) * (1 if cuoi else .6))
def giai_dieu(m, d, k):
    t = T(d + .14); f = hz(m)
    if k == 'san': return saw(f, t, 5) * np.exp(-t * 1.6) * ar(t, .006, .1) * .9
    v = f * .004 * np.minimum(1, t / .5) * np.sin(2 * np.pi * 5.2 * t); ph = 2 * np.pi * f * t + v
    return (np.sin(ph) + .28 * np.sin(2 * ph) + .1 * np.sin(3 * ph)) * ar(t, .05, .12)
subs = []; GAIN = 1.0
for l in J['loi']:
    k = KIEU[l['o']][0]; t0 = l['o'] * BAR
    for x, d, m, _ in l['not']: add('gd', t0 + x * BT, giai_dieu(m, d * BT, k), .26 if k == 'san' else .22)
    subs.append({'a': round(t0 + l['not'][0][0] * BT, 3), 'b': round(t0 + (l['not'][-1][0] + l['not'][-1][1]) * BT - .03, 3), 'w': [[round(t0 + q[0] * BT, 3), q[3]] for q in l['not']]})
for l in J.get('giai_dieu', []):  # giai điệu không lời, không hiện phụ đề: [phách, độ dài, nốt]
    for x, d, m in l['not']: add('gd', l['o'] * BAR + x * BT, giai_dieu(m, d * BT, KIEU[l['o']][0]), .2)
for a, b in zip(subs, subs[1:]): a['b'] = min(a['b'], b['a'] - .02)
json.dump({'thoi_luong': DUR, 'bpm': J['bpm'], 'o_nhip': BAR, 'kieu': [[k, m] for k, m, _ in KIEU], 'loi': subs}, open(f'{OUT}/loi.json', 'w'), ensure_ascii=False)
ts = lambda t: (lambda ms: f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}")(round(t * 1000))
open(f'{OUT}/loi.srt', 'w').write('\n'.join(f"{i+1}\n{ts(s['a'])} --> {ts(s['b'])}\n{' '.join(w for _, w in s['w'])}\n" for i, s in enumerate(subs)))
L = int(2.2 * sr); ir = rng.normal(size=(L, 2)) * np.exp(-np.arange(L) / sr * 3.2)[:, None]; ir = (ir + np.roll(ir, 1, 0) + np.roll(ir, 2, 0)) / 3; ir /= np.sqrt((ir ** 2).sum(0))
def vang(x, g):
    F = 2 ** int(np.ceil(np.log2(N + L))); y = np.fft.irfft(np.fft.rfft(x, F, 0) * np.fft.rfft(ir, F, 0), F, 0)[:N]; return x + g * y
for k in ('hoa', 'tram'): bus[k] *= duck[:, None]
nen = vang(bus['hoa'], .32) + bus['tram'] + vang(bus['dan'], .28) + vang(bus['trong'], .07); gd = vang(bus['gd'], .3)
def xong(w):
    w = w[:int(sr * DUR)].copy(); f = int(min(1.5, BAR) * sr); w[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.3; return np.tanh(w * .85)
for ten, w in (('nhac-nen', xong(nen)), ('nhac-co-giai-dieu', xong(nen + gd))):
    w = w / abs(w).max() * .89
    with wave.open(f'{OUT}/{ten}.wav', 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(sr); f.writeframes((w * 32767).astype('<i2').tobytes())
    e = [20 * np.log10(np.sqrt((w[int(b * BAR * sr):int((b + 1) * BAR * sr)] ** 2).mean()) + 1e-9) for b in range(NB)]
    print(ten, f'{DUR:.1f}s', 'dB từng ô:', ' '.join(f'{x:.0f}' for x in e))
