"""
Xuất lời dẫn (voice-over) theo chương để thu giọng bằng công cụ TTS bên ngoài.

Nguồn: mảng LINES (phụ đề) trong từng file chương — đúng câu chữ đang hiện trên video.
Các dòng phụ đề bị ngắt giữa câu được nối lại; mỗi câu/cụm câu = 1 đoạn (dòng trống giữa các đoạn
→ công cụ TTS tự ngắt hơi, và đó cũng là mốc để khớp giọng với hình sau này).

Chạy:  python3 tools/export_vo.py      → ghi vào youtube/voiceover/*.txt (+ oneline/*.txt: cả chương trên 1 dòng, cho công cụ chỉ đọc đoạn đầu như demo Kokoro)
"""
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..")
SRC = os.path.join(ROOT, "src")
OUT = os.path.join(ROOT, "..", "voiceover")

CHAPTERS = [
    ("00-hook", "HookV2", "HOOK"),
    ("01-the-empire", "Ch1Empire", "CHAPTER 1 · THE EMPIRE"),
    ("02-the-meeting", "Ch2Meeting", "CHAPTER 2 · THE MEETING"),
    ("03-the-comeback", "Ch3Comeback", "CHAPTER 3 · THE COMEBACK NOBODY REMEMBERS"),
    ("04-the-real-mistake", "Ch4Mistake", "CHAPTER 4 · THE REAL MISTAKE"),
    ("05-the-fall", "Ch5Fall", "CHAPTER 5 · THE FALL"),
    ("06-the-lesson", "Ch6Lesson", "CHAPTER 6 · THE LESSON"),
]

ROW = re.compile(r"^\s*\[(\d+),\s*(\d+),\s*(?:\"((?:[^\"\\]|\\.)*)\"|'((?:[^'\\]|\\.)*)')", re.M)
END = re.compile(r"[.?!…:]\"?$")


def lines_of(comp):
    s = open(os.path.join(SRC, comp + ".tsx"), encoding="utf-8").read()
    i = s.index("LINES")
    block = s[i : s.index("];", i)]
    return [(int(a), int(b), (d or q).replace("\\'", "'").replace('\\"', '"')) for a, b, d, q in ROW.findall(block)]


def paragraphs(rows):
    out, cur = [], []
    for _, _, t in rows:
        cur.append(t.strip())
        if END.search(t.strip()):
            out.append(" ".join(cur))
            cur = []
    if cur:
        out.append(" ".join(cur))
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    summary = []
    for stem, comp, title in CHAPTERS:
        rows = lines_of(comp)
        paras = paragraphs(rows)
        with open(os.path.join(OUT, stem + ".txt"), "w", encoding="utf-8") as f:
            f.write("\n\n".join(paras) + "\n")
        os.makedirs(os.path.join(OUT, "oneline"), exist_ok=True)
        with open(os.path.join(OUT, "oneline", stem + ".txt"), "w", encoding="utf-8") as f:
            f.write(" ".join(paras) + "\n")
        words = sum(len(p.split()) for p in paras)
        summary.append((stem, title, len(paras), words))
        print(f"✓ {stem}.txt  {len(paras)} đoạn · {words} từ")
    total = sum(w for *_, w in summary)
    print(f"Tổng: {total} từ ≈ {total / 150:.1f} phút ở 150 từ/phút")


if __name__ == "__main__":
    main()
