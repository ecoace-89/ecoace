---
name: hot-seat-video
description: Use when building, extending, fixing or rendering any video, chapter, scene, shot, thumbnail, sound effect or character for the faceless animated YouTube channel "The Hot Seat" ("You're the CEO" series) in youtube/remotion, or when starting a new episode script for it.
---

# The Hot Seat — dựng video hoạt hình bằng Remotion

## Overview
Kênh hoạt hình không lộ mặt, ngôi thứ hai ("You're Blockbuster's CEO…"). Toàn bộ hình + âm thanh là **code** (Remotion 4 · React/SVG · numpy SFX) trong `youtube/remotion/`. Nhất quán = dùng lại đúng nhân vật, thiết bị kể chuyện và quy trình dưới đây. Chi tiết API và thông số nhân vật: [reference.md](reference.md).

**Quy trình cả tập từ A→Z (14 bước, cổng duyệt, checklist):** `youtube/PLAYBOOK.md` + mẫu `youtube/publish/_episode-checklist.md`. Mỗi tập mới đặt code ở `remotion/src/epNN/`.

## Quy trình mỗi chương (làm đúng thứ tự)
1. **Đọc kịch bản** `youtube/scripts/<tập>.md`, lấy các cảnh của chương. Tính thời lượng: 150 từ/phút → **12 frame/từ** @30fps.
2. **Lập shot list**: 1 câu thoại = 1–2 shot, mỗi shot **60–165 frame (2–5,5 s)**, không giữ khung quá 5–6 s. Mỗi shot ghi: cỡ cảnh, chuyển động máy, thiết bị kể chuyện. Lưu `youtube/docs/chN-shotlist.md`.
3. **Viết `src/ChN<Tên>.tsx`**: mỗi shot là một component `() => <Svg>…</Svg>`, dùng `Camera` + `Layer`, kết thúc bằng `<FilmLook tone=… />`. Cuối file: `SHOTS: [Comp, frames][]`, `LINES: Line[]` (phụ đề, `highlight` = cụm từ khoá), `export const CHN_FRAMES = chapterFrames(SHOTS)`, `export const ChN = () => <ChapterTrack shots lines sfx />`.
4. **SFX**: thêm `CHN_SFX: Cue[]` vào `src/Sfx.tsx` (frame tính từ đầu chương = frame bắt đầu shot + frame cục bộ). Âm mới: viết hàm trong `tools/sfx.py`, thêm vào `LIB`, chạy `python3 tools/sfx.py` rồi `python3 tools/sfx_levels.py` (cân mức theo giọng). **SFX luôn nhỏ hơn hẳn giọng đọc** — không chỉnh âm lượng tuyệt đối bằng tay.
5. **Đăng ký** trong `src/Root.tsx`: thêm `<Composition id="ChN…">` và nối thêm `Series.Sequence` vào `Pilot`.
6. **Kiểm tra**: `npx tsc -p .` → render nháp `--scale=0.5` vào scratchpad → trích ~24 frame ghép contact sheet → soát lỗi chồng chữ / che mặt → sửa → chụp lại frame đã sửa.
7. **Giọng đọc** (sau khi đủ các chương): `python3 tools/export_vo.py` → người dùng thu bằng giọng chuẩn bên dưới, gửi mỗi chương một file → đổi sang `public/vo/NN-ten.mp3` → `python3 tools/align_vo.py` → nối `vo={VO.chN}` + `chapterFrames(SHOTS, VO.chN)`. Chi tiết: reference.md mục "Giọng đọc".
8. **Lưu**: commit **chỉ code** (+ `public/sfx/*.wav`, `public/vo/*.mp3`, docs). `out/` đã được git bỏ qua. Chỉ render bản đầy đủ khi người dùng yêu cầu.

## Nhân vật (không được đổi)
- **YOU V2**: semi-chibi ~3,4 đầu, **tóc vuốt keo, CÀ VẠT ĐỎ SIÊU DÀI**, hình khối tròn, nét `LINE=6`. Ngồi: `<Seat>` (đã kèm ghế đỏ, **không vẽ thêm RedChair**). Đứng: `<Me>`. Tỉ lệ chuẩn `K=0.75`. Có 3 góc `view`: front / threeQuarter / profile (lật trái bằng `flip`).
- **Biểu cảm** chỉ ghép từ thư viện: mày × mắt × miệng + ký hiệu manga. Cảm xúc theo 8 nhịp (`BEATS`): hook, info, decide, tempt, fallout, twist, cta, win.
- **Diễn xuất khi nói**: nhân vật trên hình đang nói → bật `talk` (miệng mấp máy) + cử chỉ tay (`pose2`/`mix` cho YOU, `gesture` cho Extra). Lời dẫn ngoài khung thì YOU không mấp máy. Chi tiết: reference.md.
- **Ghế đỏ = nhân vật thứ hai**, `heat` 0–3 = mức áp lực (bình tĩnh → bốc cháy).
- **Dàn phụ theo hình khối**: đối thủ `Rival` (nhọn, tím/xanh lá) · hội đồng/kế toán/CEO khác `Board` (vuông, xám) · người thật = `Extra` chibi chung chung + **thẻ tên** (`FootPlate` đặt trên đầu, `NameTag`) · ẩn dụ động vật được phép (voi đeo cà vạt đỏ = bạn, kiến đeo ba lô phong bì đỏ = startup).
- Trang phục theo thời đại: `era` 1975 / 1990 / 2000 / 2007.
- **Người dẫn chuyện (giọng cố định cho MỌI tập)**: Kokoro TTS giọng **`am_fenrir` (Fenrir, nam Mỹ)**, tốc độ **0.95**, tiếng Anh, ấm và hơi kịch tính. Không đổi giọng giữa các chương hay các tập; nếu buộc phải đổi (Kokoro ngừng hoạt động…) thì đổi cho cả tập và ghi lại ở reference.md.

## Thiết bị kể chuyện lặp lại
| Khi nào | Dùng |
|---|---|
| Mở mỗi chương | `ChapterCard` (CHAPTER N + tên) trên cảnh toàn |
| Năm thay đổi | `YearTag` góc phải trên (xuất hiện trễ: `LateYear`) |
| Quay về quá khứ | `Rewind` (tua băng VHS, năm cuộn ngược) |
| Người xem phải quyết định | `HotSeat` (BUY/PASS…), mỗi tập 2–3 lần |
| Từ đinh / cú đấm | `Slam` (chữ đập) · `Stamp` (mộc cao su) + `useShake` |
| Số liệu | `Counter` (góc trái trên) · `Pill` · chú thích "*as reported" |
| Trích sách / nguồn | `Source` (mono, góc trái trên) |
| Cài chi tiết / chốt sai lầm | Đóng băng `Freeze` + khử màu + `MarkerNote` bút đỏ khoanh ("REMEMBER THIS." Ch1, "THE REAL MISTAKE." Ch4) |
| Cuối chương | Câu hỏi / chữ to mồi chương sau (vd "WHAT NEXT?") |

## Intro kênh + chiếc ghế = tâm điểm thương hiệu
- **Thứ tự mỗi tập:** Hook (giữ chân, kết bằng câu hỏi treo) → **intro 3 s** `public/brand/hotseat-intro.mp4` (đèn rọi ghế + "THE HOT SEAT") → Chương 1… **Không bao giờ đặt intro ở giây đầu.** Hook không tự hiện tên kênh (tránh trùng intro). Intro nằm trong `Pilot` (`Root.tsx`, `INTRO_FRAMES = 90`).
- **Tín hiệu ghế:** mỗi lần người xem phải chọn, `HotSeat` tự cắt về cảnh đèn bật trên ghế trong intro khoảng 1 s (`STING = 27` frame, lấy từ 0,3 s đến 1,2 s của intro, chưa có chữ), kèm âm `chair_sting` (cắt từ âm intro), rồi mới vào sân khấu 3D + lựa chọn. Cue SFX ở frame bắt đầu HOT SEAT: `[f, "chair_sting", 0.8]`. Người xem học được: ghế sáng đèn là đến lượt mình.
- Ghế đỏ phải xuất hiện xuyên suốt: hook, intro, mọi HOT SEAT, cảnh kết.

## Phong cách hình
Bảng màu `C` (`theme.ts`) · chữ Inter 900 viền mực đậm · **máy quay luôn chuyển động** (push, pull, truck, tilt, crash zoom) với parallax `Layer depth` · mỗi shot có `FilmLook` (warm mặc định, night cho cảnh tối/căng thẳng, neutral cho đồ hoạ, punch cho cao trào) · DOF blur `#dof` / `#dofSoft` cho hậu cảnh.

## Cảnh 3D (2.5D) — khi nào dùng
- **Gia vị, không phải món chính:** 10–15% thời lượng, mỗi chương 1–2 shot 3D, cách nhau tối đa khoảng 70 s. Dùng làm "pattern interrupt" khi mở chương, đổi bối cảnh, cao trào, HOT SEAT. Kế hoạch tập Pilot: `youtube/docs/camera-3d-plan.md`.
- **Chỉ dùng khi có không gian để khoe:** người đi lại, quy mô, sự cô độc, đối đầu. Bản đồ, biểu đồ, bảng chữ, mộc, Slam **giữ 2D**.
- **Một shot 3D = 1 ý, 2–4 chuyển động máy nối liền, dài 3–6 s**, kết ở một khung đẹp để cắt sang 2D. Render khoảng 3 s/khung, nên báo trước chi phí.
- **Cách dựng:** viết cảnh bằng `space.tsx` (`Space`/`Plane`/`Box`/`Cutout` + `cam3At`), người đi bằng `Walker` + `walkPath`. Tách phần hình thành component nhận `t` để ghép vào chương (`<Scene t={f * k} />` khi cần tua cho vừa giọng), giống `OfficeWalkIn` trong Hook Sh05. Công thức 12 góc máy, API và luật xem [reference.md](reference.md) mục "3D".
- **LUẬT VÀNG (lỗi Chromium):** không mặt phẳng nào được cắt xuyên mặt khác; không chồng lớp mỏng sát nhau (thảm, bóng, vệt sáng, nẹp **vẽ thẳng vào SVG** của sàn/tường); `Cutout` cạnh tường phải đặt `maxTilt={0}`. Vi phạm sẽ làm tường biến mất hoặc nhân vật bị cắt ngang.

## Luật cứng
- **Không logo hay kiểu chữ thương hiệu thật**, không vẽ giống người thật, không chép thiết kế nhân vật của kênh khác.
- **Chỉ hiện con số có trong kịch bản** hoặc đã kiểm chứng; con số "reportedly" phải kèm chú thích.
- **Không emoji trong chữ render** (Chromium headless không có font emoji).
- API key (ElevenLabs…) chỉ nhập qua form bảo mật, không dán vào chat.

## Lỗi hay gặp → cách tránh
| Lỗi | Tránh |
|---|---|
| Chữ HTML biến mất | HTML không được nằm trong `<svg>`. `Svg` tự tách overlay; component HTML tự viết phải bọc `overlay(...)` |
| Chữ / thẻ tên bị phụ đề che | Chừa ~140 px đáy cho phụ đề; thẻ tên đặt trên đầu nhân vật |
| Tiêu đề chồng lên vật thể rối mắt | Dời chủ thể sang một bên hoặc cho tiêu đề xuất hiện muộn |
| Mộc/chữ không đọc được trên nền tối | Không dùng `mix-blend-mode: multiply`; thêm nền sáng |
| Tay / đạo cụ che chữ quan trọng | Đặt tay ở mép vật thể, kiểm tra trên contact sheet |
| Cảnh 3D: tường biến mất / nhân vật bị cắt ngang | Xem LUẬT VÀNG ở trên; ẩn từng nhóm mặt phẳng rồi render lại 1 khung để khoanh vùng |
| Lệch giờ SFX | Cue = frame bắt đầu shot + frame cục bộ của sự kiện |
| `clipPath` lỗi | id chỉ dùng ký tự an toàn (không ngoặc, không khoảng trắng) |
