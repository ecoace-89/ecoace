"""
Khớp giọng đọc (public/vo/NN-*.mp3) với hình: sinh src/vo/timing.ts.

Mỗi chương:
 1. Giải mã mp3 → đo RMS 10 ms → tìm các khoảng lặng.
 2. Gán mỗi ranh giới giữa 2 dòng phụ đề (LINES) vào một khoảng lặng bằng quy hoạch động:
    gần vị trí dự kiến (tỉ lệ theo số âm tiết) + ưu tiên khoảng lặng dài, nhất là sau dấu câu mạnh.
 3. Dựng timeline mới: mỗi dòng giữ nhịp của giọng; nếu cảnh cũ dài hơn nhiều thì chèn thêm im lặng
    (giữ ≥ HOLD × độ dài cũ để hình không bị dồn) — HOT SEAT, câu đinh vẫn có chỗ thở.
 4. Xuất: neo (frame cũ → frame mới) để co giãn cảnh, các đoạn audio, thời gian phụ đề mới.

Chạy:  python3 tools/align_vo.py         (cần ffmpeg)
       python3 tools/align_vo.py --debug  (in chi tiết ranh giới từng dòng)
"""
import os
import re
import subprocess
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from export_vo import CHAPTERS, lines_of  # noqa: E402

ROOT = os.path.join(os.path.dirname(__file__), "..")
VO_DIR = os.path.join(ROOT, "public", "vo")
OUT = os.path.join(ROOT, "src", "vo", "timing.ts")
FPS = 30
SR = 16000
HOP = 0.01
HOLD = 0.8          # dòng mới ≥ 80 % độ dài cũ (từ đầu dòng này đến đầu dòng sau)
MIN_PAUSE = 0.09    # khoảng lặng ngắn nhất được tính (s)
LEAD = 0.06         # cắt audio sớm hơn tiếng nói một chút (s)
TAIL_MIN = 15       # frame tối thiểu sau câu cuối
KEYS = ["hook", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6"]
STRONG = re.compile(r"[.?!…:]\"?$")


def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def rms_db(x):
    n = int(SR * HOP)
    m = len(x) // n
    r = np.sqrt(np.mean(x[: m * n].reshape(m, n) ** 2, axis=1) + 1e-12)
    return 20 * np.log10(r)


def pauses(db):
    thr = max(db.max() - 42, np.percentile(db, 8) + 6)
    voiced = db > thr
    idx = np.flatnonzero(voiced)
    first, last = idx[0] * HOP, (idx[-1] + 1) * HOP
    out, i = [], idx[0]
    while i < idx[-1]:
        if not voiced[i]:
            j = i
            while not voiced[j]:
                j += 1
            if (j - i) * HOP >= MIN_PAUSE:
                out.append((i * HOP, j * HOP))
            i = j
        else:
            i += 1
    return first, last, out


def syllables(text):
    n = 0
    for w in re.findall(r"[A-Za-z']+|\d+", text):
        if w.isdigit():
            n += 2 * len(w)
            continue
        n += max(1, len(re.findall(r"[aeiouy]+", w.lower())) - (1 if w.lower().endswith("e") and len(w) > 3 else 0))
    return max(n, 1)


def assign(rows, first, last, ps):
    """Khớp các chỗ ngắt trong chữ (dấu câu + ranh giới dòng) với các khoảng lặng trong audio.

    Quy hoạch động kiểu căn chuỗi: mỗi đoạn giữa hai điểm khớp phải có thời lượng gần với
    số âm tiết × tốc độ đọc; bỏ qua một khoảng lặng dài hoặc một dấu chấm thì bị phạt.
    Trả về [(start, end)] audio của từng dòng.
    """
    # 1. các chỗ ngắt trong chữ: (âm tiết tích luỹ, loại, dòng kết thúc hay -1)
    slots, acc = [], 0
    for k, (*_, text) in enumerate(rows):
        words = text.split()
        for wi, w in enumerate(words):
            acc += syllables(w)
            last_word = wi == len(words) - 1
            kind = "strong" if STRONG.search(w) else "comma" if re.search(r"[,;\u2014]\"?$", w) else "none"
            if last_word or kind != "none":
                slots.append((acc, kind, k if last_word else -1))
    total_syl = acc
    # điểm đầu (ảo) và điểm cuối
    P = [(first, first)] + list(ps) + [(last, last)]
    S = [(0, "start", -1)] + slots  # slots[-1] = cuối dòng cuối ↔ P[-1]
    speech = (last - first) - sum(min(b - a, 0.9) for a, b in ps) * 0.85
    rate = speech / total_syl
    skip_slot = {"strong": 3.0, "comma": 0.5, "none": 0.15}
    match_slot = {"strong": 0.0, "comma": 0.1, "none": 0.35, "start": 0.0}
    nS, nP = len(S), len(P)
    INF = 1e18
    D = np.full((nS, nP), INF)
    B = {}
    D[0, 0] = 0.0
    skipP = [0.0] + [min(b - a, 1.2) * 7.0 for a, b in ps] + [0.0]
    cumSkipP = np.cumsum(skipP)
    for s in range(1, nS):
        for p in range(1, nP):
            if (s == nS - 1) != (p == nP - 1):
                continue
            best, arg = INF, None
            pen_slots = 0.0
            for s2 in range(s - 1, -1, -1):
                if s2 < s - 1:
                    pen_slots += skip_slot[S[s2 + 1][1]]
                if pen_slots > 12:
                    break
                syl = S[s][0] - S[s2][0]
                exp_t = syl * rate
                for p2 in range(p - 1, -1, -1):
                    if D[s2, p2] >= INF:
                        continue
                    t = P[p][0] - P[p2][1]
                    if t <= 0.05:
                        continue
                    pen_p = cumSkipP[p - 1] - cumSkipP[p2]
                    if pen_p > 12:
                        break
                    w = 4.0 * min(1.0, syl / 5)
                    c = D[s2, p2] + pen_slots + pen_p + w * abs(np.log(t / exp_t)) + match_slot[S[s][1]]
                    if c < best:
                        best, arg = c, (s2, p2)
            D[s, p] = best
            B[(s, p)] = arg
    # 2. truy vết
    path, cur = [], (nS - 1, nP - 1)
    while cur is not None and cur != (0, 0):
        path.append(cur)
        cur = B.get(cur)
    path.reverse()
    matched = {s: p for s, p in path}
    # 3. thời điểm cho từng chỗ ngắt: khớp → khoảng lặng; không khớp → nội suy theo âm tiết
    keys = [0] + [s for s, _ in path]
    times = {0: (first, first)}
    for s, p in path:
        times[s] = P[p]
    for i in range(len(keys) - 1):
        s0, s1 = keys[i], keys[i + 1]
        t0, t1 = times[s0][1], times[s1][0]
        for s in range(s0 + 1, s1):
            r = (S[s][0] - S[s0][0]) / max(S[s1][0] - S[s0][0], 1)
            t = t0 + r * (t1 - t0)
            times[s] = (t, t)
    ends = {S[s][2]: times[s] for s in range(1, nS) if S[s][2] >= 0}
    spans, start = [], first
    for k in range(len(rows)):
        a, b = ends[k]
        spans.append((start, max(a, start + 0.2)))
        start = max(b, a)
    return spans, matched, None


LONG = 0.55  # Kokoro chèn ~0,8 s giữa các đoạn văn, chỉ ~0,1–0,3 s giữa các câu trong đoạn


def align(rows, first, last, ps):
    """Cắt theo khoảng lặng dài (= ranh giới đoạn văn) nếu khớp số đoạn, rồi khớp chi tiết trong từng đoạn."""
    groups, cur = [], []
    for k, r in enumerate(rows):
        cur.append(k)
        if STRONG.search(r[2].strip()):
            groups.append(cur)
            cur = []
    if cur:
        groups.append(cur)
    long_ps = [q for q in ps if q[1] - q[0] >= LONG]
    if len(long_ps) != len(groups) - 1:
        print(f"  ! {len(long_ps)} khoảng lặng dài / {len(groups) - 1} ranh giới đoạn → khớp toàn chương")
        return assign(rows, first, last, ps)[0]
    spans, bounds = [], [(first, first)] + long_ps + [(last, last)]
    for g, idx in enumerate(groups):
        s, e = bounds[g][1], bounds[g + 1][0]
        inner = [q for q in ps if q[0] > s and q[1] < e]
        spans += assign([rows[k] for k in idx], s, e, inner)[0] if len(idx) > 1 else [(s, e)]
    return spans


def build(rows, total_old, spans, dur):
    n = len(rows)
    f = [r[0] for r in rows]
    starts, clips, lines = [], [], []
    cur = float(f[0])
    for i in range(n):
        a = spans[i][0] - LEAD
        b = (spans[i + 1][0] - LEAD) if i < n - 1 else min(spans[i][1] + 0.35, dur)
        audio = (b - a) * FPS
        old = (f[i + 1] - f[i]) if i < n - 1 else (rows[i][1] - f[i])
        slot = max(audio, HOLD * old)
        starts.append(cur)
        clips.append([cur, a * FPS, audio])
        speech = (spans[i][1] - spans[i][0]) * FPS
        lines.append([cur + LEAD * FPS, cur + LEAD * FPS + speech + 8])
        cur += slot
    tail = max(total_old - rows[-1][1], TAIL_MIN)
    frames = int(round(cur + tail))
    for i in range(n - 1):
        lines[i][1] = min(lines[i][1], starts[i + 1] + LEAD * FPS)
    lines[-1][1] = min(lines[-1][1], frames)
    # gộp các clip liền nhau
    merged = []
    for at, tb, d in clips:
        if merged and abs(merged[-1][0] + merged[-1][2] - at) < 0.5 and abs(merged[-1][1] + merged[-1][2] - tb) < 0.5:
            merged[-1][2] += d
        else:
            merged.append([at, tb, d])
    anchors = [(0, 0)] + [(f[i], starts[i]) for i in range(n)] + [(total_old, frames)]
    if anchors[1][0] == 0:
        anchors.pop(0)
    return frames, anchors, merged, lines


def shots_total(comp):
    s = open(os.path.join(ROOT, "src", comp + ".tsx"), encoding="utf-8").read()
    i = s.index("SHOTS")
    block = s[i : s.index("];", i)]
    return sum(int(x) for x in re.findall(r",\s*(\d+)\s*\]", block))


SRT = os.path.join(ROOT, "..", "voiceover", "pilot.srt")


def write_srt(rows):
    """Phụ đề CC cho YouTube (video chính không in chữ lên hình) — khớp bản Pilot ghép đủ 7 phần."""
    def ts(fr):
        ms = int(round(fr / FPS * 1000))
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    with open(SRT, "w", encoding="utf-8") as f:
        for i, (a, b, t) in enumerate(rows, 1):
            f.write(f"{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n")
    print(f"→ voiceover/pilot.srt ({len(rows)} câu)")


def main():
    debug = "--debug" in sys.argv
    out = ["// TỰ SINH bởi tools/align_vo.py — đừng sửa tay. Chạy lại khi đổi giọng đọc hoặc LINES.",
           'import { Vo } from "../stage";', "", "export const VO: Record<string, Vo> = {"]
    srt_rows, offset, complete = [], 0, True
    for key, (stem, comp, title) in zip(KEYS, CHAPTERS):
        path = os.path.join(VO_DIR, stem + ".mp3")
        if not os.path.exists(path):
            print(f"– {stem}: chưa có giọng đọc")
            complete = False
            continue
        x = decode(path)
        dur = len(x) / SR
        first, last, ps = pauses(rms_db(x))
        rows = lines_of(comp)
        total_old = shots_total(comp)
        spans = align(rows, first, last, ps)
        frames, anchors, clips, lines = build(rows, total_old, spans, dur)
        if debug:
            for i, ((s, e), r) in enumerate(zip(spans, rows)):
                print(f"  {i:2d} {s:6.2f}-{e:6.2f}  [{r[0]}-{r[1]}] → [{lines[i][0]:.0f}-{lines[i][1]:.0f}] {r[2][:60]}")
        print(f"✓ {stem}: {len(rows)} dòng · {len(ps)} khoảng lặng · {total_old} → {frames} frame ({frames / FPS:.1f} s)")
        srt_rows += [(offset + a, offset + b, r[2]) for (a, b), r in zip(lines, rows)]
        offset += frames
        r1 = lambda v: round(float(v), 1)  # noqa: E731
        out.append(f"  {key}: {{")
        out.append(f'    audio: "vo/{stem}.mp3",')
        out.append(f"    frames: {frames},")
        out.append("    anchors: [" + ", ".join(f"[{r1(a)}, {r1(b)}]" for a, b in anchors) + "],")
        out.append("    clips: [" + ", ".join(f"[{r1(a)}, {r1(b)}, {r1(c)}]" for a, b, c in clips) + "],")
        out.append("    lines: [" + ", ".join(f"[{round(a)}, {round(b)}]" for a, b in lines) + "],")
        out.append("  },")
    out.append("};")
    if complete:
        write_srt(srt_rows)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print("→ src/vo/timing.ts")


if __name__ == "__main__":
    main()
