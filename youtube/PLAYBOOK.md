# The Hot Seat: quy trình sản xuất 1 tập, từ A đến Z

Đây là tài liệu gốc của kênh. Mỗi tập mới: chép `publish/_episode-checklist.md` thành `publish/epNN-checklist.md` rồi tick dần từng ô.

**Ký hiệu**
- **[BẠN]**: việc bạn tự làm.
- **[CLAUDE]**: giao cho Claude, kèm câu lệnh mẫu.
- **Skill**: skill Claude phải dùng ở bước đó.
- **Cổng duyệt**: bước dừng lại chờ bạn duyệt rồi mới làm tiếp. Sửa ở cổng sớm thì rẻ, sửa sau khi đã dựng thì đắt.

## Bản đồ tổng quan

| Giai đoạn | Bước | Ai | Skill | File đầu ra | Cổng duyệt |
|---|---|---|---|---|---|
| **A. Tiền kỳ** | 1. Chọn đề tài | Bạn + Claude | `product-management:brainstorm` | `docs/topics.md` | ✅ Chọn đề tài |
| | 2. Nghiên cứu, kiểm chứng | Claude | `anthropic-skills:deep-research` | `scripts/epNN-research.md` | |
| | 3. Kịch bản | Claude | `hot-seat-video` | `scripts/epNN-<tên>.md` | ✅ Duyệt kịch bản |
| | 4. Tiêu đề + ý tưởng thumbnail | Claude | `hot-seat-video`, `marketing:content-creation` | trong kịch bản | ✅ Duyệt "bao bì" |
| **B. Thiết kế** | 5. Shot list + kế hoạch 3D | Claude | `hot-seat-video` | `docs/epNN-chN-shotlist.md`, `docs/epNN-camera-3d.md` | ✅ Duyệt shot list |
| **C. Sản xuất** | 6. Dựng hình từng chương | Claude | `hot-seat-video` | `remotion/src/epNN/*.tsx` | ✅ Duyệt từng chương (ảnh tĩnh / bản nháp) |
| | 7. Giọng đọc | Bạn thu, Claude khớp | `hot-seat-video` | `public/vo/*.mp3`, `vo/timing.ts`, `.srt` | |
| | 8. SFX + mix âm | Claude | `hot-seat-video` | `Sfx.tsx`, `sfxLevels.ts` | |
| **D. Hậu kỳ** | 9. Ráp tập + intro + soát lỗi | Claude | `hot-seat-video` | composition `EpNN` | ✅ Xem bản nháp |
| | 10. Render bản cuối + chuẩn âm lượng | Claude | `hot-seat-video` | `out/epNN.mp4` (không lưu git) | ✅ Xem bản cuối |
| | 11. Render thumbnail | Claude | `hot-seat-video` | `out/thumbs/*.png` | ✅ Chọn 3 bản |
| **E. Phát hành** | 12. Bộ đăng tải | Claude | `marketing:content-creation`, `humanizer:humanizer` | `publish/epNN.md` | ✅ Duyệt mô tả |
| | 13. Đăng lên YouTube | Bạn | (không) | theo `publish/upload-guide.md` | |
| | 14. Đo lường + rút kinh nghiệm | Bạn + Claude | `product-management:metrics-review` | ghi vào `publish/epNN.md`, cập nhật skill | |

---

## A. TIỀN KỲ

### Bước 1. Chọn đề tài [BẠN + CLAUDE]
**Skill:** `product-management:brainstorm`
**Lệnh mẫu:** "Đề xuất 10 đề tài cho The Hot Seat, chấm điểm theo tiêu chí trong PLAYBOOK bước 1."

Một đề tài đạt khi có đủ 5 tiêu chí:
- [ ] **Có một khoảnh khắc quyết định thật**: CEO đứng trước 2 lựa chọn, ở một năm cụ thể. Đây là chỗ đặt HOT SEAT.
- [ ] **Có góc nhìn đảo ngược**: "Ai cũng nghĩ X. Sai, thật ra là Y." Thiếu góc này thì kênh thành người đọc lại Wikipedia, dễ bị YouTube xếp vào nhóm "inauthentic content".
- [ ] **Tên công ty được tìm kiếm nhiều** và khán giả Mỹ/Anh biết đến.
- [ ] **Có nguồn sơ cấp đáng tin**: sách hồi ký, phỏng vấn, báo cáo tài chính, HBR.
- [ ] **Có 2–3 chỗ cho người xem tự quyết** (HOT SEAT).

**Xong khi:** đề tài được chốt và ghi vào `docs/topics.md` cùng 1 câu nêu góc nhìn đảo ngược.

### Bước 2. Nghiên cứu và kiểm chứng [CLAUDE]
**Skill:** `anthropic-skills:deep-research`
**Lệnh mẫu:** "Nghiên cứu đề tài <X> cho tập NN. Lập dòng thời gian, các con số kèm nguồn, các câu trích có nguồn gốc."

- [ ] Dòng thời gian: năm, sự kiện, nguồn.
- [ ] Mỗi con số có ít nhất 1 nguồn. Con số ước tính đánh dấu **reportedly**.
- [ ] Câu trích chỉ lấy từ người thật **đã nói có ghi nhận**. Không bịa câu nói.
- [ ] Danh sách nguồn có tên, năm, nơi đăng. Danh sách này sẽ dùng lại cho mô tả video.
- [ ] Ghi rõ những chỗ còn tranh cãi.

**Xong khi:** có `scripts/epNN-research.md` và mọi số liệu dự định dùng đều có nguồn.

### Bước 3. Kịch bản [CLAUDE] ✅ Cổng duyệt
**Skill:** `hot-seat-video`
**Lệnh mẫu:** "Viết kịch bản tập NN theo cấu trúc chuẩn trong PLAYBOOK bước 3, dựa trên epNN-research.md."

**Cấu trúc chuẩn (khoảng 5–7 phút, 150 từ/phút)**

| Phần | Độ dài | Nhiệm vụ |
|---|---|---|
| **Hook** | 10–15 giây (tối đa 30 giây) | Đặt "YOU" vào ghế → hé lộ kết cục → "Everyone says… They're wrong." |
| **Intro ghế** | 3 giây | File `public/brand/hotseat-intro.mp4`. **Không bao giờ đặt ở giây 0** |
| Chương 1 | khoảng 50 giây | Đế chế lúc đỉnh cao. Cài chi tiết sẽ trả lại sau ("Remember that.") |
| Chương 2 | khoảng 60 giây | Khoảnh khắc quyết định → **HOT SEAT #1** |
| Chương 3–4 | khoảng 60 giây mỗi chương | Diễn biến, cú đảo → **HOT SEAT #2** |
| Chương 5 | khoảng 30 giây | Hậu quả |
| Chương 6 | khoảng 40 giây | Bài học + **HOT SEAT #3** (câu hỏi kéo bình luận) + gợi mở tập sau |

**Kỹ thuật bắt buộc:**
- Ngôi thứ hai "You" xuyên suốt.
- Mỗi chương kết bằng một câu hỏi hoặc cú móc.
- Có ít nhất 1 chi tiết cài trước để trả về ở cao trào.
- Có 1 phép so sánh hình tượng (ví dụ: kiến và voi).

**Checklist:**
- [ ] Bảng kịch bản có các cột: # · Voice-over · Hình ảnh · SFX.
- [ ] Hook nói được kết cục trong 15 giây đầu.
- [ ] Đủ 3 HOT SEAT, mỗi cái có 2–3 lựa chọn.
- [ ] Mỗi con số trong lời thoại đều nằm trong file nghiên cứu.
- [ ] Có mục "Checklist kiểm chứng" ở cuối kịch bản.
- [ ] **Bạn đọc to một lượt.** Câu nào vấp thì sửa.

**Xong khi:** bạn duyệt. Từ đây lời thoại bị **khoá**, vì phụ đề, giọng đọc và hình đều bám theo nó.

### Bước 4. Tiêu đề + ý tưởng thumbnail ("bao bì") [CLAUDE] ✅ Cổng duyệt
**Skill:** `hot-seat-video`, `marketing:content-creation`
Làm **trước** khi dựng. Video phải trả được lời hứa mà tiêu đề và thumbnail đưa ra.
- [ ] 3 tiêu đề, mỗi cái ≤ 70 ký tự. Ưu tiên dạng "You're <X>'s CEO. <cám dỗ / con số>."
- [ ] 3–4 ý tưởng thumbnail theo quy tắc:
  - Chữ ≤ 3 từ, chỉ 1 cảm xúc.
  - Có ghế đỏ.
  - Không logo thật, không tên công ty trên ảnh.
  - Né góc dưới bên phải (chỗ YouTube hiện thời lượng).
- [ ] Kiểm tra: tiêu đề, thumbnail và hook nói cùng một lời hứa.

---

## B. THIẾT KẾ

### Bước 5. Shot list + kế hoạch 3D [CLAUDE] ✅ Cổng duyệt
**Skill:** `hot-seat-video`
**Lệnh mẫu:** "Lập shot list và kế hoạch 3D cho tập NN."

- [ ] Mỗi câu thoại tương ứng 1–2 shot. Mỗi shot 2–5,5 giây, không giữ một khung quá 6 giây.
- [ ] Mỗi shot ghi: cỡ cảnh, chuyển động máy, thiết bị kể chuyện (ChapterCard, YearTag, Slam, Stamp, Counter, Source, Freeze "REMEMBER THIS.").
- [ ] **Kế hoạch 3D** (`docs/epNN-camera-3d.md`):
  - 3D chiếm khoảng 10–15% thời lượng, mỗi chương 1–2 shot.
  - Hai shot 3D cách nhau tối đa khoảng 70 giây.
  - 3D chỉ dùng cho: nhân vật đi lại, quy mô, sự cô độc, đối đầu, mở chương.
  - Bản đồ, biểu đồ, bảng chữ, mộc giữ ở dạng 2D.
- [ ] HOT SEAT nào cũng dùng component `HotSeat`: bắt đầu bằng khoảng 1 giây cảnh ghế dưới đèn rọi, rồi mới hiện lựa chọn.
- [ ] Nhân vật mới (nếu có) được thiết kế theo `docs/character-bible.md`. Người thật thì dùng `Extra` kèm thẻ tên, không vẽ giống người thật.

---

## C. SẢN XUẤT

### Bước 6. Dựng hình từng chương [CLAUDE] ✅ Cổng duyệt mỗi chương
**Skill:** `hot-seat-video` (quy trình 7 bước trong `SKILL.md`, tra API ở `reference.md`)
**Lệnh mẫu:** "Dựng chương N của tập NN theo shot list. Gửi contact sheet cho tôi duyệt."

- [ ] Mỗi tập có thư mục riêng: `remotion/src/epNN/`. Phần dùng chung (nhân vật, `space.tsx`, `HotSeat`, `Scenes3D`) giữ nguyên ở `src/`.
- [ ] `npx tsc -p .` không lỗi.
- [ ] Contact sheet khoảng 24 khung, soát:
  - Không chồng chữ, không che mặt.
  - Đáy màn hình chừa khoảng 140 px cho phụ đề.
- [ ] Shot 3D đúng "luật vàng": không mặt phẳng cắt nhau, không lớp mỏng chồng lên mặt phẳng, máy quay không xuyên qua vật thể.
- [ ] Chữ hiện trên hình: không emoji, không logo, chỉ dùng số đã kiểm chứng.
- [ ] Bạn xem ảnh hoặc bản nháp `--scale=0.5` rồi duyệt.
- [ ] Commit code. Không commit file trong `out/`.

### Bước 7. Giọng đọc [BẠN thu, CLAUDE khớp]
**Skill:** `hot-seat-video`
1. [CLAUDE] `python3 tools/export_vo.py` để xuất `voiceover/*.txt` và `voiceover/oneline/*.txt`.
2. [BẠN] Thu bằng **Kokoro TTS, giọng Fenrir (`am_fenrir`), tốc độ 0.95**:
   - Mỗi chương xuất 1 file, đặt tên như `00-hook.mp3`.
   - Chỉ có giọng, không nhạc.
   - Mọi tập dùng **đúng giọng và đúng thiết lập này**.
3. [BẠN] Gửi các file vào chat.
4. [CLAUDE] Chuyển sang mp3 48 kHz, đặt vào `public/vo/`, rồi chạy `python3 tools/align_vo.py`. Lệnh này sinh `vo/timing.ts` (co giãn cảnh theo giọng) và file phụ đề `.srt`.

- [ ] Tên riêng đọc đúng. Nếu sai, phiên âm lại trong bản dán vào TTS.
- [ ] Giữa các đoạn có khoảng lặng 0,5–1 giây.
- [ ] `align_vo.py --debug`: độ dài từng dòng hợp lý.

### Bước 8. SFX + mix âm [CLAUDE]
**Skill:** `hot-seat-video`
- [ ] Cue SFX khai báo trong `Sfx.tsx`. Frame của cue = frame bắt đầu shot + frame cục bộ.
- [ ] Mỗi HOT SEAT có cue `chair_sting` 0.8.
- [ ] Có âm mới thì viết thêm trong `tools/sfx.py` rồi chạy `python3 tools/sfx_levels.py`.
- [ ] Lúc có lời, SFX thấp hơn giọng ít nhất 10 dB.

---

## D. HẬU KỲ

### Bước 9. Ráp tập + soát lỗi [CLAUDE] ✅ Cổng duyệt
- [ ] Composition `EpNN` theo thứ tự: **Hook → Intro ghế (90 frame) → Chương 1…6**.
- [ ] Render nháp cả tập `--scale=0.5`, bật phụ đề.
- [ ] **Bạn xem hết một lượt**, ghi lại các mốc thời gian cần sửa.
- [ ] Đảm bảo phụ đề khớp với cảnh, không có cảnh đứng hình, và cả 3 HOT SEAT đều chạy đúng.

### Bước 10. Render bản cuối + chuẩn âm lượng [CLAUDE] ✅ Cổng duyệt
- [ ] `npx remotion render src/index.ts EpNN out/epNN.mp4`
- [ ] Chuẩn âm lượng: **−14 LUFS, đỉnh ≤ −1,5 dBTP** (lệnh ở `reference.md`):
  - Đo độ to.
  - Áp `volume=<chênh lệch>dB` rồi `alimiter`.
  - Đo lại để xác nhận.
- [ ] Kiểm tra: 1080p30, có tiếng, thời lượng đúng.
- [ ] Gửi file cho bạn xem bản cuối.

### Bước 11. Render thumbnail [CLAUDE] ✅ Cổng duyệt
- [ ] Viết component trong `Thumbs.tsx`, kích thước 1280×720, mỗi ảnh < 2 MB.
- [ ] Ảnh thử trên điện thoại (360 px và 168 px): chữ vẫn đọc được.
- [ ] Bạn chọn 3 bản để dùng Test & compare.

---

## E. PHÁT HÀNH

### Bước 12. Bộ đăng tải [CLAUDE] ✅ Cổng duyệt
**Skill:** `marketing:content-creation` (viết), `humanizer:humanizer` (cho bớt giọng máy)
Mẫu: `publish/pilot-01.md`. Bộ đăng tải gồm:
- [ ] Tiêu đề chính và 2 tiêu đề dự phòng.
- [ ] Mô tả:
  - 2 câu mở đầu có từ khoá.
  - Mốc chương lấy từ composition, bắt đầu `0:00`.
  - Danh sách nguồn.
  - Câu khẳng định kênh độc lập.
  - 3 hashtag.
- [ ] Danh sách tag (≤ 500 ký tự). Bình luận ghim hỏi câu HOT SEAT.
- [ ] Đối chiếu nguồn trong mô tả với checklist kiểm chứng của kịch bản.

### Bước 13. Đăng lên YouTube [BẠN]
Làm theo `publish/upload-guide.md`:
- Phần cài đặt 1 lần cho kênh.
- 7 bước trong Studio.
- Mục chính sách.

### Bước 14. Đo lường + rút kinh nghiệm [BẠN + CLAUDE]
**Skill:** `product-management:metrics-review`
- [ ] Sau 48 giờ, ghi lại:
  - CTR từng thumbnail.
  - Tỉ lệ người xem còn lại ở giây 30.
  - Chỗ người xem bỏ đi nhiều nhất.
- [ ] Sau 7 ngày, ghi lại:
  - Lượt xem, thời gian xem trung bình, lượng đăng ký mới.
  - Bình luận nổi bật.
- [ ] Ghi vào `publish/epNN.md` trong mục "Kết quả".
- [ ] **Cập nhật skill:** bài học mới (lỗi hay gặp, mẹo, mẫu cảnh đẹp) đưa vào `SKILL.md` / `reference.md`. Nhờ vậy tập sau nhanh hơn và ít lỗi hơn.

---

## Luật cứng (áp cho mọi bước)
- Không logo, font hay màu thương hiệu thật. Không vẽ giống người thật. Không bịa lời người thật.
- Chỉ dùng số liệu có nguồn. Số ước tính ghi "reportedly".
- Không emoji trong chữ hiện trên hình.
- Chỉ commit code, giọng đọc, SFX, thương hiệu và tài liệu. **Không commit video.** Chỉ render khi bạn yêu cầu.
- API key chỉ nhập qua form bảo mật, không dán vào chat.

## Bản đồ skill
| Skill | Dùng ở bước | Vai trò |
|---|---|---|
| `hot-seat-video` | 3–11 | Skill chính của kênh: nhân vật, thiết bị kể chuyện, 3D, giọng, SFX, render |
| `product-management:brainstorm` | 1 | Tìm và chấm điểm đề tài |
| `anthropic-skills:deep-research` | 2 | Nghiên cứu nhiều nguồn, kèm trích dẫn |
| `marketing:content-creation` | 4, 12 | Tiêu đề, mô tả, bình luận ghim |
| `humanizer:humanizer` | 12 | Bớt giọng văn máy trong mô tả |
| `product-management:metrics-review` | 14 | Đọc số liệu sau khi đăng |
| `superpowers:writing-skills` | 14 | Khi sửa hoặc bổ sung skill `hot-seat-video` |

## Thời gian ước tính (mỗi tập, sau khi quy trình đã chạy quen)
| Giai đoạn | Thời gian | Phần việc của bạn |
|---|---|---|
| A. Tiền kỳ | ½ ngày | Chọn đề tài, đọc duyệt kịch bản |
| B + C. Thiết kế + dựng | 1 ngày | Duyệt shot list, xem contact sheet, thu giọng khoảng 15 phút |
| D. Hậu kỳ | ½ ngày (render khoảng 1–2 giờ) | Xem bản nháp và bản cuối |
| E. Phát hành | khoảng 1 giờ | Đăng bài, trả lời bình luận |
