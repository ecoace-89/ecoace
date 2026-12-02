"""
Tổng hợp hiệu ứng âm thanh (SFX) bằng numpy — không cần thư viện âm thanh, không bản quyền.
Chạy:  python3 tools/sfx.py   → ghi public/sfx/*.wav (44.1 kHz, mono, 16-bit)
Mỗi hàm trả về mảng float [-1, 1]. Muốn đổi chất âm: chỉnh tham số trong từng hàm.
"""
import os
import wave

import numpy as np

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
rng = np.random.default_rng(7)


def t(d):
    return np.arange(int(SR * d)) / SR


def env(n, a=0.005, r=None, curve=4.0):
    """attack tuyến tính + decay mũ"""
    x = np.arange(n) / SR
    e = np.exp(-curve * x / (r or (n / SR)))
    at = int(SR * a)
    if at > 0:
        e[:at] *= np.linspace(0, 1, at)
    return e


def lowpass(x, fc):
    """one-pole lowpass; fc có thể là số hoặc mảng (cắt tần biến thiên)"""
    fc = np.broadcast_to(np.asarray(fc, dtype=float), x.shape)
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a[i]) * x[i] + a[i] * acc
        y[i] = acc
    return y


def highpass(x, fc):
    return x - lowpass(x, fc)


def bandpass(x, lo, hi):
    return lowpass(highpass(x, lo), hi)


def noise(d):
    return rng.uniform(-1, 1, int(SR * d))


def sweep(f0, f1, d, shape="exp"):
    tt = t(d)
    f = f0 * (f1 / f0) ** (tt / d) if shape == "exp" else np.linspace(f0, f1, len(tt))
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def norm(x, peak=0.9):
    m = np.max(np.abs(x)) or 1
    return x / m * peak


def pad(x, d):
    n = int(SR * d)
    return np.pad(x, (0, max(0, n - len(x))))[:n] if len(x) < n else x


def mix(*parts):
    n = max(len(p) for p in parts)
    return sum(np.pad(p, (0, n - len(p))) for p in parts)


def at(x, sec, total):
    out = np.zeros(int(SR * total))
    i = int(SR * sec)
    seg = x[: len(out) - i]
    out[i : i + len(seg)] += seg
    return out


# ---------------- thư viện âm ----------------
def hit_low():
    d = 1.4
    body = sweep(110, 38, d) * env(int(SR * d), 0.002, 0.5)
    click = lowpass(noise(0.03), 2500) * env(int(SR * 0.03), 0.0005, 0.02)
    return norm(mix(body, click * 0.6))


def boom():
    d = 2.6
    body = sweep(90, 28, d) * env(int(SR * d), 0.003, 1.0)
    rumble = lowpass(noise(d), 160) * env(int(SR * d), 0.01, 1.2) * 4
    crack = bandpass(noise(0.12), 300, 4000) * env(int(SR * 0.12), 0.001, 0.05)
    return norm(mix(body, rumble, crack * 0.7))


def whoosh(d=0.6, f0=300, f1=4000, rev=False):
    n = int(SR * d)
    x = np.linspace(0, 1, n)
    bell = np.sin(np.pi * x) ** 2
    fc = f0 + (f1 - f0) * np.sin(np.pi * x)
    y = lowpass(noise(d), fc) * bell
    y = highpass(y, 120)
    return norm(y[::-1] if rev else y, 0.8)


def whip():
    d = 0.22
    n = int(SR * d)
    y = highpass(noise(d), 1500) * env(n, 0.03, 0.06)
    return norm(mix(y, whoosh(0.18, 800, 6000) * 0.5), 0.85)


def pop(f=700):
    d = 0.09
    return norm(sweep(f, f * 0.45, d) * env(int(SR * d), 0.001, 0.04), 0.8)


def tick():
    d = 0.03
    return norm(bandpass(noise(d), 1500, 6000) * env(int(SR * d), 0.0003, 0.008), 0.7)


def click():
    """công tắc đèn: 2 tiếng tách"""
    a = bandpass(noise(0.02), 2000, 8000) * env(int(SR * 0.02), 0.0002, 0.004)
    b = lowpass(noise(0.04), 900) * env(int(SR * 0.04), 0.0005, 0.01)
    return norm(mix(a, at(b, 0.012, 0.06)), 0.8)


def street(d=2.2):
    """ồn phố: nhiễu nâu + rì rầm + xe lướt qua"""
    base = lowpass(noise(d), 300) * 3
    murmur = bandpass(noise(d), 250, 1200) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t(d)))
    car = whoosh(1.4, 120, 900) * 0.8
    return norm(mix(base, murmur * 0.6, at(car, 0.5, d)), 0.6)


def door_slam():
    thud = sweep(140, 60, 0.35) * env(int(SR * 0.35), 0.001, 0.12)
    rattle = bandpass(noise(0.25), 500, 3000) * env(int(SR * 0.25), 0.002, 0.08)
    creak = np.sin(2 * np.pi * np.cumsum(420 + 80 * np.sin(2 * np.pi * 9 * t(0.5))) / SR) * env(int(SR * 0.5), 0.15, 0.4) * 0.25
    return norm(mix(creak, at(mix(thud, rattle * 0.5), 0.45, 1.0)))


def steps(n=4, gap=0.28):
    one = lowpass(noise(0.08), 600) * env(int(SR * 0.08), 0.001, 0.02) + sweep(120, 70, 0.08) * env(int(SR * 0.08), 0.001, 0.03) * 0.6
    total = gap * n + 0.2
    return norm(sum(at(one * (0.8 + 0.2 * (i % 2)), i * gap, total) for i in range(n)), 0.7)


def paper(d=0.5, grains=26):
    out = np.zeros(int(SR * d))
    for _ in range(grains):
        g = highpass(noise(0.015), 2500) * env(int(SR * 0.015), 0.0005, 0.005) * rng.uniform(0.3, 1)
        i = rng.integers(0, len(out) - len(g))
        out[i : i + len(g)] += g
    return norm(mix(out, whoosh(d, 1500, 5000) * 0.25), 0.7)


def slide():
    d = 0.5
    return norm(bandpass(noise(d), 600, 3000) * np.sin(np.pi * np.linspace(0, 1, int(SR * d))) ** 0.5, 0.6)


def wahwah():
    """kèn trombone hụt hơi: 4 nốt đi xuống, nốt cuối rung"""
    notes = [(311, 0.32), (293, 0.32), (277, 0.32), (262, 1.0)]
    out = []
    for i, (f, d) in enumerate(notes):
        tt = t(d)
        vib = 1 + (0.025 * np.sin(2 * np.pi * 6 * tt) if i == 3 else 0)
        ph = 2 * np.pi * np.cumsum(f * vib * (1 - 0.04 * tt / d)) / SR
        saw = sum(np.sin(k * ph) / k for k in range(1, 9))
        e = np.minimum(1, tt / 0.04) * (np.exp(-1.2 * tt) if i == 3 else np.ones_like(tt))
        out.append(lowpass(saw * e, 1400 + 600 * np.sin(np.pi * tt / d)))
    return norm(np.concatenate(out), 0.75)


def ding():
    """máy tính tiền: 'cha-ching'"""
    cha = bandpass(noise(0.08), 2000, 9000) * env(int(SR * 0.08), 0.001, 0.03)
    d = 1.2
    bell = (np.sin(2 * np.pi * 2093 * t(d)) + 0.6 * np.sin(2 * np.pi * 2637 * t(d)) + 0.3 * np.sin(2 * np.pi * 4186 * t(d))) * env(int(SR * d), 0.002, 0.35)
    return norm(mix(cha, at(bell, 0.07, d + 0.1)), 0.7)


def riser(d=1.6):
    n = int(SR * d)
    x = np.linspace(0, 1, n)
    tone = sweep(180, 900, d) * x**2
    hiss = lowpass(noise(d), 500 + 6000 * x**2) * x**2.5
    return norm(mix(tone * 0.5, hiss), 0.75)


def stamp():
    thud = sweep(100, 45, 0.6) * env(int(SR * 0.6), 0.001, 0.18)
    smack = bandpass(noise(0.05), 400, 5000) * env(int(SR * 0.05), 0.0005, 0.015)
    rumble = lowpass(noise(1.5), 120) * env(int(SR * 1.5), 0.02, 0.6) * 3
    return norm(mix(thud, smack * 0.8, rumble))


def crackle(d=3.0):
    base = lowpass(noise(d), 700) * 0.6
    out = np.zeros(int(SR * d))
    for _ in range(int(d * 40)):
        g = highpass(noise(0.006), 1500) * rng.uniform(0.2, 1)
        i = rng.integers(0, len(out) - len(g))
        out[i : i + len(g)] += g
    roar = lowpass(noise(d), 200) * 2
    e = np.minimum(1, t(d) / 0.4)
    return norm((base + out + roar) * e, 0.6)


def scratch():
    """xước đĩa: tần số dao động nhanh"""
    d = 0.45
    tt = t(d)
    f = 300 + 900 * np.abs(np.sin(2 * np.pi * 7 * tt))
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sign(np.sin(ph)) * 0.3
    hiss = bandpass(noise(d), 800, 5000)
    return norm(lowpass((tone + hiss) * env(int(SR * d), 0.005, 0.35, 2), 4000), 0.75)


def impact():
    return norm(mix(hit_low() * 0.8, at(bandpass(noise(0.2), 200, 6000) * env(int(SR * 0.2), 0.001, 0.06), 0, 0.3)))


def clunk():
    """đèn sân khấu bật"""
    d = 1.0
    thud = sweep(90, 50, 0.3) * env(int(SR * 0.3), 0.001, 0.1)
    ring = (np.sin(2 * np.pi * 520 * t(d)) + 0.5 * np.sin(2 * np.pi * 1310 * t(d))) * env(int(SR * d), 0.001, 0.4) * 0.3
    hum = np.sin(2 * np.pi * 60 * t(d)) * 0.15 * np.minimum(1, t(d) / 0.2)
    return norm(mix(thud, ring, hum))


def drone(d=4.0):
    tt = t(d)
    x = tt / d
    y = (np.sin(2 * np.pi * 55 * tt) + 0.6 * np.sin(2 * np.pi * 82.5 * tt) + 0.3 * np.sin(2 * np.pi * 110 * tt * (1 + 0.003 * np.sin(2 * np.pi * 0.5 * tt))))
    y = y * (0.3 + 0.7 * x) + lowpass(noise(d), 300 + 3000 * x**3) * x**3 * 1.5
    return norm(y * np.minimum(1, tt / 0.3), 0.7)


LIB = {
    "hit_low": hit_low,
    "boom": boom,
    "whoosh": lambda: whoosh(0.6),
    "whoosh_long": lambda: whoosh(1.1, 200, 3500),
    "whip": whip,
    "pop": pop,
    "pop_hi": lambda: pop(1000),
    "tick": tick,
    "click": click,
    "street": street,
    "door_slam": door_slam,
    "steps": steps,
    "paper": paper,
    "slide": slide,
    "wahwah": wahwah,
    "ding": ding,
    "riser": riser,
    "stamp": stamp,
    "crackle": crackle,
    "scratch": scratch,
    "impact": impact,
    "clunk": clunk,
    "drone": drone,
}


# ---------------- bổ sung cho Chương 1 ----------------
def rewind(d=1.0):
    """tua băng VHS: mô-tơ rít cao + nhiễu băng, cao độ tăng dần"""
    tt = t(d)
    f = 900 + 1800 * (tt / d) ** 0.7 + 40 * np.sin(2 * np.pi * 23 * tt)
    whine = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.35
    hiss = bandpass(noise(d), 1500, 7000) * 0.6
    flutter = 0.7 + 0.3 * np.sin(2 * np.pi * 11 * tt)
    e = np.minimum(1, tt / 0.05) * np.minimum(1, (d - tt) / 0.08)
    return norm((whine + hiss) * flutter * e, 0.6)


def vault():
    """cửa két nặng: tiếng chốt kim loại + rít bản lề dài"""
    clank = mix(sweep(160, 70, 0.4) * env(int(SR * 0.4), 0.001, 0.15), (np.sin(2 * np.pi * 740 * t(0.6)) + 0.6 * np.sin(2 * np.pi * 1180 * t(0.6))) * env(int(SR * 0.6), 0.001, 0.25) * 0.35)
    d = 1.4
    tt = t(d)
    creak = np.sign(np.sin(2 * np.pi * np.cumsum(70 + 25 * np.sin(2 * np.pi * 1.3 * tt)) / SR)) * 0.2
    creak = bandpass(creak, 200, 1600) * np.sin(np.pi * tt / d)
    return norm(mix(clank, at(creak, 0.25, 1.7)), 0.8)


def sparkle():
    """lấp lánh: chuỗi chuông cao đi lên"""
    out = np.zeros(int(SR * 1.3))
    for k, f in enumerate([1568, 1976, 2349, 2637, 3136, 3951]):
        d = 0.7
        b = (np.sin(2 * np.pi * f * t(d)) + 0.3 * np.sin(2 * np.pi * f * 2.01 * t(d))) * env(int(SR * d), 0.002, 0.25)
        out += at(b * (0.9 - k * 0.08), k * 0.07, 1.3)
    return norm(out, 0.6)


def ticktock(n=6, gap=0.42):
    tk = bandpass(noise(0.02), 2500, 7000) * env(int(SR * 0.02), 0.0003, 0.006)
    tc = bandpass(noise(0.025), 900, 3000) * env(int(SR * 0.025), 0.0003, 0.008)
    total = n * gap + 0.1
    return norm(sum(at(tk if i % 2 == 0 else tc, i * gap, total) for i in range(n)), 0.7)


def coins(d=2.4, n=70):
    out = np.zeros(int(SR * d))
    for i in range(n):
        f = rng.uniform(3000, 6500)
        dd = 0.18
        c = (np.sin(2 * np.pi * f * t(dd)) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t(dd))) * env(int(SR * dd), 0.0005, 0.05)
        c = c + highpass(noise(dd), 3000) * env(int(SR * dd), 0.0003, 0.01) * 0.5
        st = (i / n) ** 0.8 * (d - 0.2)
        out += at(c * rng.uniform(0.3, 1), st, d)
    return norm(out, 0.6)


def tap():
    """gõ ngón tay lên mặt bàn gỗ"""
    d = 0.12
    knock = sweep(420, 260, d) * env(int(SR * d), 0.0005, 0.03)
    tick_ = bandpass(noise(0.01), 2000, 6000) * env(int(SR * 0.01), 0.0002, 0.003)
    return norm(mix(knock, tick_ * 0.5), 0.8)


def freeze():
    """đóng băng khung hình: tiếng màn trập + băng dừng tụt cao độ"""
    shut = mix(bandpass(noise(0.03), 1500, 8000) * env(int(SR * 0.03), 0.0003, 0.006), at(bandpass(noise(0.03), 800, 5000) * env(int(SR * 0.03), 0.0003, 0.008), 0.06, 0.1))
    d = 0.7
    tt = t(d)
    f = 520 * (1 - tt / d) ** 2 + 30
    stop = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 * (1 - tt / d)
    return norm(mix(shut, at(lowpass(stop, 2000), 0.05, 0.8)), 0.8)


def marker():
    """bút dạ cọ giấy"""
    d = 0.55
    tt = t(d)
    sq = np.sin(2 * np.pi * np.cumsum(1700 + 500 * np.sin(2 * np.pi * 5 * tt)) / SR) * 0.15
    scr = bandpass(noise(d), 2000, 7000) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * tt))
    return norm((sq + scr) * np.sin(np.pi * tt / d) ** 0.5, 0.55)


LIB.update(
    {
        "rewind": rewind,
        "vault": vault,
        "sparkle": sparkle,
        "ticktock": ticktock,
        "run": lambda: steps(8, 0.13),
        "coins": coins,
        "tap": tap,
        "freeze": freeze,
        "marker": marker,
        "paper_tear": lambda: paper(0.25, 18),
    }
)


# ---------------- bổ sung cho Chương 2 ----------------
def snap():
    """2 mảnh ghép khớp: tách gọn + ngân nhẹ"""
    c = bandpass(noise(0.02), 1500, 7000) * env(int(SR * 0.02), 0.0002, 0.004)
    body = sweep(600, 380, 0.12) * env(int(SR * 0.12), 0.0005, 0.04)
    ring = np.sin(2 * np.pi * 1320 * t(0.5)) * env(int(SR * 0.5), 0.001, 0.15) * 0.3
    return norm(mix(c, body * 0.7, at(ring, 0.01, 0.55)), 0.8)


def pfft():
    """nhịn cười: 3 tiếng xì hơi qua môi"""
    def one(d=0.09):
        n = int(SR * d)
        return bandpass(noise(d), 250, 2200) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.6
    return norm(mix(at(one(0.12), 0, 0.7), at(one(0.08), 0.22, 0.7) * 0.8, at(one(0.16), 0.4, 0.7) * 0.9), 0.6)


def trumpet():
    """voi rống: kèn răng cưa uốn cao độ"""
    d = 1.1
    tt = t(d)
    f = 300 + 500 * np.sin(np.pi * np.minimum(1, tt / 0.6)) ** 0.5 + 15 * np.sin(2 * np.pi * 7 * tt)
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 12))
    e = np.minimum(1, tt / 0.05) * np.exp(-1.5 * np.maximum(0, tt - 0.6))
    return norm(bandpass(saw * e, 300, 3500), 0.7)


def modem(d=2.6):
    """modem dial-up (phỏng theo, không lấy mẫu thật): quay số DTMF → rít bắt tay → nhiễu dữ liệu"""
    out = np.zeros(int(SR * d))
    pairs = [(697, 1209), (770, 1336), (852, 1477), (697, 1336), (941, 1336)]
    for i, (a, b) in enumerate(pairs):
        tone = (np.sin(2 * np.pi * a * t(0.09)) + np.sin(2 * np.pi * b * t(0.09))) * 0.4
        out += at(tone, i * 0.12, d)
    hs = np.sin(2 * np.pi * 2100 * t(0.35)) * 0.4
    out += at(hs, 0.7, d)
    sq = np.sign(np.sin(2 * np.pi * np.cumsum(1200 + 900 * np.sign(np.sin(2 * np.pi * 9 * t(0.6)))) / SR)) * 0.25
    out += at(sq, 1.08, d)
    data = bandpass(noise(0.9), 600, 4000) * (0.6 + 0.4 * np.sin(2 * np.pi * 31 * t(0.9)))
    out += at(data * 0.7, 1.7, d)
    return norm(lowpass(out, 5000), 0.55)


LIB.update({"snap": snap, "pfft": pfft, "trumpet": trumpet, "modem": modem})


# ---------------- bổ sung cho Chương 3 ----------------
def scream(d=1.3):
    """kế toán gào thét kiểu hoạt hình: 3 giọng răng cưa rung, formant 'aaa'"""
    tt = t(d)
    out = np.zeros(len(tt))
    for k, (f0, lag) in enumerate([(520, 0.0), (610, 0.06), (440, 0.12)]):
        f = f0 * (1 + 0.25 * np.minimum(1, tt / 0.25)) + 30 * np.sin(2 * np.pi * (6 + k) * tt)
        ph = 2 * np.pi * np.cumsum(f) / SR
        saw = sum(np.sin(h * ph) / h for h in range(1, 14))
        e = np.minimum(1, np.maximum(0, tt - lag) / 0.04) * np.exp(-1.2 * np.maximum(0, tt - 0.8))
        out += saw * e
    voc = bandpass(out, 700, 1300) * 1.0 + bandpass(out, 2200, 3200) * 0.5
    return norm(voc, 0.7)


def crickets(d=2.4):
    """dế kêu giữa sa mạc: chuỗi chirp 4,6 kHz"""
    out = np.zeros(int(SR * d))
    for i, s0 in enumerate(np.arange(0.05, d - 0.3, 0.55)):
        for j in range(3):
            n = int(SR * 0.035)
            c = np.sin(2 * np.pi * 4600 * t(0.035)) * np.sin(np.pi * np.linspace(0, 1, n))
            out += at(c * (0.8 if i % 2 else 1.0), s0 + j * 0.05, d)
    return norm(out, 0.45)


def cheer(d=2.6):
    """đám đông reo hò: nhiễu băng giọng nói, phồng lên rồi lặng dần"""
    tt = t(d)
    x = bandpass(noise(d), 400, 3000)
    am = 0.75 + 0.25 * np.sin(2 * np.pi * 5.3 * tt) * np.sin(2 * np.pi * 1.7 * tt)
    e = np.minimum(1, tt / 0.35) * np.exp(-0.9 * np.maximum(0, tt - 0.9))
    whoo = sweep(500, 900, 0.6, "lin") * np.sin(np.pi * np.linspace(0, 1, int(SR * 0.6))) * 0.15
    return norm(mix(x * am * e, at(whoo, 0.3, d)), 0.7)


def fanfare():
    """kèn chiến thắng: Đô–Mi–Son–Đô cao"""
    notes = [(523, 0.0, 0.16), (659, 0.16, 0.16), (784, 0.32, 0.16), (1047, 0.48, 0.7)]
    out = np.zeros(int(SR * 1.3))
    for f, s0, d in notes:
        tt = t(d)
        ph = 2 * np.pi * f * tt + 0.4 * np.sin(2 * np.pi * 5 * tt)
        saw = sum(np.sin(h * ph) / h for h in range(1, 10))
        e = np.minimum(1, tt / 0.02) * np.exp(-1.0 * tt / d)
        out += at(saw * e, s0, 1.3)
    return norm(bandpass(out, 250, 5000), 0.7)


def thunder(d=3.0):
    """sấm: tiếng nứt gắt rồi rền dài"""
    crack = highpass(noise(0.25), 800) * env(int(SR * 0.25), 0.001, 0.08)
    rumble = lowpass(noise(d), np.linspace(400, 90, int(SR * d))) * env(int(SR * d), 0.05, 1.6) * 5
    return norm(mix(crack * 0.8, at(rumble, 0.05, d)), 0.85)


def smash():
    """búa tạ đập két sắt: va kim loại + mảnh vỡ"""
    d = 1.2
    body = sweep(180, 60, d) * env(int(SR * d), 0.001, 0.35)
    clang = sum(np.sin(2 * np.pi * f * t(d)) for f in (612, 1490, 2730)) * env(int(SR * d), 0.0005, 0.25) * 0.35
    debris = bandpass(noise(0.6), 1500, 7000) * env(int(SR * 0.6), 0.002, 0.25)
    return norm(mix(body, clang, at(debris * 0.5, 0.04, d)), 0.9)


def flip():
    """lật lá bài: phạch nhanh"""
    d = 0.14
    y = bandpass(noise(d), 900, 5000) * np.sin(np.pi * np.linspace(0, 1, int(SR * d))) ** 3
    return norm(y, 0.7)


LIB.update({"scream": scream, "crickets": crickets, "cheer": cheer, "fanfare": fanfare,
            "thunder": thunder, "smash": smash, "flip": flip})


# ---------------- bổ sung cho Chương 4 ----------------
def printer(d=1.0):
    """máy in hoá đơn: rè rè theo nhịp + tiếng xé giấy cuối"""
    tt = t(d)
    buzz = bandpass(noise(d), 1200, 4000) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 22 * tt)))
    e = np.minimum(1, tt / 0.02) * np.where(tt < 0.8, 1.0, np.exp(-30 * (tt - 0.8)))
    return norm(mix(buzz * e * 0.7, at(paper(0.18, 12), 0.82, d)), 0.6)


def vortex(d=2.6):
    """hố đen xoáy: gió trầm quay vòng"""
    tt = t(d)
    fc = 300 + 250 * np.sin(2 * np.pi * 1.4 * tt)
    y = lowpass(noise(d), fc) * (0.7 + 0.3 * np.sin(2 * np.pi * 2.8 * tt))
    hum = np.sin(2 * np.pi * 55 * tt) * 0.25
    e = np.minimum(1, tt / 0.4) * np.minimum(1, (d - tt) / 0.6)
    return norm(mix(y * 3, hum) * e, 0.7)


def deflate(d=1.4):
    """bóng bay xì hơi: rít cao độ dao động, nhỏ dần"""
    tt = t(d)
    f = 520 + 260 * np.sin(2 * np.pi * 9 * tt) * (1 - tt / d) + 300 * (1 - tt / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sign(np.sin(ph)) * 0.3 + np.sin(ph) * 0.5
    air = bandpass(noise(d), 800, 5000) * 0.35
    e = np.minimum(1, tt / 0.02) * (1 - tt / d) ** 0.7
    return norm(bandpass(mix(tone, air) * e, 300, 6000), 0.6)


def grumble(d=1.8):
    """đám đông càu nhàu: nhiều giọng trầm rung, không thành chữ"""
    tt = t(d)
    out = np.zeros(len(tt))
    for k in range(6):
        f0 = 110 + 25 * k
        f = f0 + 12 * np.sin(2 * np.pi * (3 + k * 0.7) * tt + k)
        ph = 2 * np.pi * np.cumsum(f) / SR
        saw = sum(np.sin(h * ph) / h for h in range(1, 10))
        am = 0.5 + 0.5 * np.sin(2 * np.pi * (4.3 + k * 0.9) * tt + k * 2) ** 2
        out += saw * am
    e = np.minimum(1, tt / 0.15) * np.minimum(1, (d - tt) / 0.4)
    return norm(bandpass(out * e, 200, 1400), 0.6)


def spin(d=0.9):
    """ghế xoay tít: tiếng vù vù tăng tốc"""
    tt = t(d)
    rate = 6 + 20 * tt / d
    am = 0.5 + 0.5 * np.sin(2 * np.pi * np.cumsum(rate) / SR)
    y = bandpass(noise(d), 400, 3000) * am
    e = np.minimum(1, tt / 0.05)
    return norm(y * e, 0.6)


def boing():
    """lò xo bật: cao độ vọt lên rung rinh"""
    d = 0.8
    tt = t(d)
    f = 180 + 520 * np.minimum(1, tt / 0.08) + 60 * np.sin(2 * np.pi * 14 * tt) * np.exp(-4 * tt)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return norm(np.sin(ph) * np.exp(-4.5 * tt) + 0.3 * np.sin(2 * ph) * np.exp(-6 * tt), 0.75)


def flash():
    """đèn flash máy ảnh: tách + rít sạc pin"""
    c = bandpass(noise(0.03), 2000, 8000) * env(int(SR * 0.03), 0.0003, 0.006)
    whine = sweep(2500, 6000, 0.35, "lin") * np.linspace(0.25, 0, int(SR * 0.35))
    return norm(mix(c, at(whine, 0.03, 0.4)), 0.6)


def radar():
    """sonar radar: ping trong veo + vọng"""
    d = 1.2
    tt = t(d)
    p = np.sin(2 * np.pi * 1180 * tt) * np.exp(-5 * tt)
    return norm(mix(p, at(p * 0.35, 0.25, d)), 0.6)


def stomp():
    """bước chân khủng long: dộng trầm + rung đất"""
    d = 1.3
    body = sweep(70, 30, d) * env(int(SR * d), 0.004, 0.5)
    rum = lowpass(noise(d), 120) * env(int(SR * d), 0.01, 0.6) * 4
    thud = lowpass(noise(0.06), 600) * env(int(SR * 0.06), 0.001, 0.03)
    return norm(mix(body, rum, thud * 0.8), 0.9)


def screech(d=0.9):
    """lốp xe rít khi quay đầu"""
    tt = t(d)
    f = 1700 + 300 * np.sin(2 * np.pi * 5 * tt)
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sin(ph) * 0.5 + np.sin(2.01 * ph) * 0.3
    hiss = bandpass(noise(d), 1500, 6000) * 0.5
    e = np.minimum(1, tt / 0.04) * np.minimum(1, (d - tt) / 0.25)
    return norm(mix(tone, hiss) * e, 0.6)


LIB.update({"printer": printer, "vortex": vortex, "deflate": deflate, "grumble": grumble, "spin": spin,
            "boing": boing, "flash": flash, "radar": radar, "stomp": stomp, "screech": screech})


# ---------------- bổ sung cho Chương 5 ----------------
def carpass(d=1.1):
    """xe vụt qua: tiếng động cơ + gió, cao độ hạ (Doppler)"""
    tt = t(d)
    f = 180 * (0.62 + 0.38 * (1 - np.tanh((tt - d * 0.45) * 7)))
    eng = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.5 + np.sin(2 * np.pi * np.cumsum(f * 2.02) / SR) * 0.25
    wind = bandpass(noise(d), 300, 3500)
    bell = np.exp(-((tt - d * 0.45) / (d * 0.2)) ** 2)
    return norm(mix(eng, wind * 0.8) * bell, 0.75)


def backup(n=4, gap=0.5):
    """còi lùi xe: bíp bíp đều"""
    beep = np.sin(2 * np.pi * 1150 * t(0.22)) * env(int(SR * 0.22), 0.005, 0.5, 1.0)
    out = np.zeros(int(SR * gap * n))
    for i in range(n):
        out += at(beep, i * gap, gap * n)
    return norm(out, 0.5)


def zap():
    """tia sáng phóng: quét cao độ lên + lấp lánh"""
    d = 0.35
    z = sweep(400, 3200, d) * env(int(SR * d), 0.01, 0.3)
    fizz = highpass(noise(d), 3000) * env(int(SR * d), 0.005, 0.12) * 0.4
    return norm(mix(z, fizz), 0.6)


def tvon():
    """TV bật: tách + vo ve CRT"""
    d = 0.8
    clk = bandpass(noise(0.03), 1500, 7000) * env(int(SR * 0.03), 0.0003, 0.01)
    hum = (np.sin(2 * np.pi * 15000 * t(d)) * 0.15 + sweep(60, 120, d) * 0.4) * env(int(SR * d), 0.02, 0.6)
    return norm(mix(clk * 1.4, hum), 0.7)


def crack():
    """kính / bảng nứt toác"""
    d = 0.6
    a = bandpass(noise(d), 1800, 9000) * env(int(SR * d), 0.0005, 0.12)
    grains = np.zeros(int(SR * d))
    for _ in range(18):
        g = bandpass(noise(0.02), 2500, 8000) * env(int(SR * 0.02), 0.0002, 0.006)
        grains += at(g, rng.uniform(0.02, 0.45), d) * rng.uniform(0.3, 0.8)
    return norm(mix(a, grains), 0.85)


def gavel():
    """búa toà: gõ gỗ đanh + vang phòng"""
    d = 0.9
    knock = bandpass(noise(0.05), 400, 2500) * env(int(SR * 0.05), 0.0003, 0.02)
    body = (np.sin(2 * np.pi * 220 * t(d)) + 0.5 * np.sin(2 * np.pi * 530 * t(d))) * env(int(SR * d), 0.001, 0.12)
    room = lowpass(noise(d), 700) * env(int(SR * d), 0.01, 0.5) * 0.3
    return norm(mix(knock * 2, body, room), 0.9)


def powerdown(d=1.2):
    """cúp điện: tiếng ù hạ cao độ rồi tắt"""
    tt = t(d)
    f = 240 * (1 - tt / d) ** 1.5 + 30
    hum = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.6 + np.sin(2 * np.pi * np.cumsum(f * 3) / SR) * 0.2
    return norm(hum * np.minimum(1, (d - tt) / 0.3) * env(len(tt), 0.005, d, 1.5), 0.6)


def shutter():
    """màn trập máy ảnh: tách–tách"""
    a = bandpass(noise(0.015), 2500, 9000) * env(int(SR * 0.015), 0.0002, 0.004)
    b = bandpass(noise(0.025), 1200, 6000) * env(int(SR * 0.025), 0.0002, 0.006)
    return norm(mix(a, at(b, 0.06, 0.1)), 0.75)


LIB.update({"carpass": carpass, "backup": backup, "zap": zap, "tvon": tvon, "crack": crack,
            "gavel": gavel, "powerdown": powerdown, "shutter": shutter})


# ---------------- bổ sung cho Chương 6 ----------------
def creak(d=0.9):
    """cửa gỗ kẽo kẹt: chuỗi xung ma sát cao độ trượt"""
    tt = t(d)
    rate = 38 + 26 * np.sin(2 * np.pi * 1.3 * tt) + 14 * tt / d
    ph = np.cumsum(rate) / SR
    pulses = (np.sin(2 * np.pi * ph) > 0.97).astype(float)
    body = bandpass(pulses + noise(d) * 0.04, 500, 2600)
    e = np.minimum(1, tt / 0.05) * np.minimum(1, (d - tt) / 0.15)
    return norm(body * e, 0.6)


def typing(n=12, gap=0.085):
    """gõ phím: các tiếng tách nhỏ không đều"""
    d = n * gap + 0.2
    out = np.zeros(int(SR * d))
    for i in range(n):
        k = bandpass(noise(0.03), 1200, 6000) * env(int(SR * 0.03), 0.0003, 0.008)
        out += at(k * rng.uniform(0.5, 1.0), i * gap + rng.uniform(0, 0.03), d)
    return norm(out, 0.6)


def dominoes(n=16, d=1.4):
    """hộp đổ dây chuyền: tiếng lách cách dày dần rồi thưa"""
    out = np.zeros(int(SR * d))
    for i in range(n):
        tt_ = (i / n) ** 0.8 * (d - 0.15)
        k = bandpass(noise(0.05), 300 + rng.uniform(0, 400), 3500) * env(int(SR * 0.05), 0.0005, 0.02)
        out += at(k * rng.uniform(0.5, 1.0), tt_, d)
    thud = lowpass(noise(0.3), 300) * env(int(SR * 0.3), 0.002, 0.1)
    return norm(mix(out, at(thud, d - 0.32, d) * 1.5), 0.8)


LIB.update({"creak": creak, "typing": typing, "dominoes": dominoes})


def write(name, x):
    x = np.clip(x, -1, 1)
    # fade-out 10ms chống tiếng bụp
    f = min(len(x), int(SR * 0.01))
    x[-f:] *= np.linspace(1, 0, f)
    with wave.open(os.path.join(OUT, f"{name}.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for k, fn in LIB.items():
        write(k, fn())
        print("✓", k)
