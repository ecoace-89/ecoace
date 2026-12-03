"""
Cân mức SFX theo giọng đọc → sinh src/sfxLevels.ts (hệ số nhân cho từng file public/sfx/*.wav).

Vì sao: các file SFX được tạo với mức to nhỏ rất khác nhau (boom/stamp gần 0 dBFS, tiếng lách cách
nhỏ hơn 10 dB). Script đo độ to cảm nhận của từng file (lọc gần đúng K-weighting như chuẩn đo LUFS,
lấy cửa sổ 100 ms to nhất) và độ to điển hình của giọng đọc, rồi tính hệ số để:

    cue âm lượng 0.8 (nhấn mạnh)  ≈ giọng − 8 dB   (lúc không có lời)
    cue âm lượng 0.4 (thường)     ≈ giọng − 14 dB
    khi đang có lời: SfxTrack hạ thêm DUCK (−4,4 dB)  → SFX luôn nhỏ hơn hẳn giọng.

Chạy:  python3 tools/sfx_levels.py     (sau khi thêm SFX mới hoặc đổi giọng đọc)
"""
import glob
import os
import subprocess

import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), "..")
SR = 16000
WIN, HOP = 0.1, 0.025
KW = "highpass=f=60:poles=2,highshelf=f=1500:g=4"  # xấp xỉ K-weighting (BS.1770)
EMPH_VOL, EMPH_DB = 0.8, -8.0   # cue 0.8 ≈ giọng − 8 dB
PEAK_ROOM = 6.0                 # đỉnh SFX (ở âm lượng 1) thấp hơn đỉnh giọng ít nhất 6 dB


def load(path, weighted=True):
    af = ["-af", KW] if weighted else []
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, *af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def windows_db(x):
    w, h = int(SR * WIN), int(SR * HOP)
    if len(x) < w:
        x = np.pad(x, (0, w - len(x)))
    n = 1 + (len(x) - w) // h
    idx = np.arange(w)[None, :] + h * np.arange(n)[:, None]
    return 10 * np.log10((x[idx] ** 2).mean(1) + 1e-12)


def peak_db(x):
    return 20 * np.log10(np.abs(x).max() + 1e-9)


def main():
    vo = sorted(glob.glob(os.path.join(ROOT, "public", "vo", "*.mp3")))
    if not vo:
        raise SystemExit("Chưa có giọng đọc trong public/vo/")
    w = np.concatenate([windows_db(load(p)) for p in vo])
    voiced = w[w > w.max() - 40]
    vo_ref = float(np.percentile(voiced, 75))
    vo_peak = max(peak_db(load(p, weighted=False)) for p in vo)
    target = vo_ref + EMPH_DB - 20 * np.log10(EMPH_VOL)  # mức của cue âm lượng 1.0
    rows = []
    for p in sorted(glob.glob(os.path.join(ROOT, "public", "sfx", "*.wav"))):
        name = os.path.splitext(os.path.basename(p))[0]
        loud = float(windows_db(load(p)).max())
        pk = peak_db(load(p, weighted=False))
        g = min(target - loud, (vo_peak - PEAK_ROOM) - pk, 0.0)  # không khuếch đại (>1) để Player cũng phát đúng
        rows.append((name, 10 ** (g / 20), loud, g))
    out = [
        "// TỰ SINH bởi tools/sfx_levels.py — đừng sửa tay.",
        f"// Giọng đọc: mức điển hình {vo_ref:.1f} dB (100 ms, K-weighted), đỉnh {vo_peak:.1f} dBFS.",
        f"// Cue âm lượng {EMPH_VOL} ≈ giọng {EMPH_DB:+.0f} dB khi không có lời; đang có lời thì SfxTrack hạ thêm DUCK.",
        "export const SFX_GAIN: Record<string, number> = {",
    ]
    out += [f"  {n}: {g:.4f}, // {l:.1f} dB → {d:+.1f} dB" for n, g, l, d in rows]
    out.append("};")
    open(os.path.join(ROOT, "src", "sfxLevels.ts"), "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"Giọng: {vo_ref:.1f} dB · đỉnh {vo_peak:.1f} dBFS · {len(rows)} SFX → src/sfxLevels.ts")
    for n, g, l, d in sorted(rows, key=lambda r: r[3])[:6]:
        print(f"  {n:14s} {l:6.1f} dB → hạ {d:+.1f} dB")


if __name__ == "__main__":
    main()
