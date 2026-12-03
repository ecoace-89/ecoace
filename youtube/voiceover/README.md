# Lời dẫn (voice-over) — Tập pilot "You're Blockbuster's CEO"

Mỗi file `.txt` là lời dẫn của **một chương**, đúng từng chữ với phụ đề trên video. Chỉ cần dán nguyên file vào công cụ chuyển văn bản thành giọng nói (TTS), xuất ra **một file âm thanh cho mỗi chương** rồi gửi lại.

| File lời dẫn | Chương | Số đoạn | Số từ | Đọc tự nhiên (ước tính) | Video hiện tại | File âm thanh gửi lại |
|---|---|---|---|---|---|---|
| `00-hook.txt` | Hook | 10 | 111 | ~50 s | 30 s | `00-hook.mp3` |
| `01-the-empire.txt` | 1 · The Empire | 12 | 116 | ~54 s | 51 s | `01-the-empire.mp3` |
| `02-the-meeting.txt` | 2 · The Meeting | 14 | 138 | ~64 s | 61,5 s | `02-the-meeting.mp3` |
| `03-the-comeback.txt` | 3 · The Comeback | 14 | 123 | ~58 s | 57,5 s | `03-the-comeback.mp3` |
| `04-the-real-mistake.txt` | 4 · The Real Mistake | 17 | 145 | ~68 s | 64 s | `04-the-real-mistake.mp3` |
| `05-the-fall.txt` | 5 · The Fall | 8 | 66 | ~31 s | 32 s | `05-the-fall.mp3` |
| `06-the-lesson.txt` | 6 · The Lesson | 13 | 80 | ~40 s | 43 s | `06-the-lesson.mp3` |

Tổng khoảng **779 từ ≈ 6 phút**. Không cần cố đọc cho khớp cột "Video hiện tại": khi nhận file âm thanh, tôi sẽ co giãn cảnh và phụ đề theo giọng. Riêng Hook đang dựng nhanh (30 s), đọc tự nhiên sẽ dài hơn và video sẽ giãn ra theo.

## Cách thu
1. **Ngôn ngữ:** tiếng Anh. Dùng **cùng một giọng và cùng thiết lập cho cả 7 file**, để giọng không đổi giữa các chương.
2. **Giọng chuẩn của kênh:** Kokoro TTS, giọng **Fenrir (`am_fenrir`)**, tốc độ **0.95**. Dán file trong `oneline/` (cả chương trên một dòng). Mọi tập đều dùng đúng giọng này.
3. **Tốc độ:** khoảng 150 từ/phút (đúng với Fenrir ở 0.95).
4. **Ngắt hơi:** mỗi dòng trống giữa các đoạn nên là khoảng lặng **0,5–1 giây**. Đây là mốc tôi dùng để khớp câu với cảnh, nên đừng nối liền các đoạn.
5. **Đừng sửa câu chữ:** phụ đề trên video phải khớp lời đọc. Nếu muốn đổi câu nào, báo tôi để sửa cả phụ đề.

### Chỗ nên ngưng lâu hơn (~1–1,5 s sau câu) — tuỳ chọn
- Hook: "You say no." · "Everyone says that "no" killed you."
- Ch1: "Remember that."
- Ch2: "So, CEO… what do you do?" (màn HOT SEAT #1)
- Ch4: "Antioco is out." · "Which do you pick?" (HOT SEAT #2) · "That's the real mistake."
- Ch6: "No." · "And then you flinched." · "Or cashed out?" (HOT SEAT #3)

Nếu dùng ElevenLabs, có thể chèn `<break time="1.2s" />` ngay sau các câu trên.

### Phát âm tên riêng
| Viết | Đọc gần đúng |
|---|---|
| Huizenga | HY-zing-guh |
| Antioco | an-tee-OH-koh |
| Icahn | EYE-kahn |
| Keyes | KEEZ |
| Marc Randolph | MARK RAN-dolf |
| Barry McCarthy | mick-KAR-thee |
| Bend, Oregon | BEND, OR-ih-gun |
| Kodak | KOH-dak |

Nếu công cụ đọc sai, chỉ sửa tên trong bản dán vào công cụ thành cách viết phiên âm, ví dụ `Hy-zing-guh`. File gốc và phụ đề giữ nguyên.

## File âm thanh gửi lại
- **Mỗi chương một file**, đặt tên như cột cuối của bảng. Có thể dùng `.mp3` (≥128 kbps) hoặc `.wav`, 44,1 hoặc 48 kHz.
- **Chỉ có giọng**: không nhạc, không hiệu ứng. Nhạc nền và SFX đã có sẵn trong video.
- Cắt bớt khoảng lặng ở đầu và cuối file, chỉ để ≤ 0,3 s.
- Gửi bằng cách đính kèm vào chat. Nếu công cụ chỉ xuất được từng câu, gửi cả thư mục kèm số thứ tự cũng được.

## Sau khi nhận file (tự động)
1. Đổi sang mp3 48 kHz, đặt vào `remotion/public/vo/`.
2. `python3 tools/align_vo.py`: đo khoảng lặng, co giãn từng cảnh + phụ đề + SFX theo giọng, sinh `src/vo/timing.ts`.
3. Sinh luôn `pilot.srt` (phụ đề CC tải lên YouTube cho bản không in chữ).
4. Render `Pilot` ra video hoàn chỉnh khi được yêu cầu. Không cần ghép tay.

Xuất lại các file `.txt` khi kịch bản thay đổi: `cd youtube/remotion && python3 tools/export_vo.py`.
