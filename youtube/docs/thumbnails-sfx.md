# Thumbnail A/B + Hiệu ứng âm thanh — Pilot 01 (Blockbuster)

## Thumbnail (`remotion/src/Thumbs.tsx`, 1280×720)
| ID | Ý tưởng | Chữ | Đòn tâm lý |
|---|---|---|---|
| A1 Split | 2000 tự mãn ↔ 2010 ghế cháy | $50M? NO. | Tương phản trước/sau, thấy ngay hậu quả |
| A2 Burn | Cận ghế cháy, ôm đầu, phong bì $50M | WRONG CALL? | Câu hỏi mở + cảm xúc hoảng |
| B1 Dare | YOU góc ¾ quát chỉ vào phong bì | WOULD YOU? | Mời người xem đóng vai CEO (đúng concept kênh) |
| B2 Walk | Ghế cháy to, YOU nghiêng bỏ đi | $50M MISTAKE | Tối giản, ghế = thương hiệu |

Quy tắc: ≤ 3 từ · 1 cảm xúc rõ · né góc dưới-phải (thời lượng video) · không logo thật.
Kiểm tra mobile: `out/thumbs/mobile-test.png` (360px feed / 168px sidebar).

**Cách test:** YouTube Studio → "Test & Compare" tải 3 bản (gợi ý A1 · A2 · B1). Để chạy đủ ~2 tuần hoặc tới khi Studio báo người thắng (tính theo watch-time share, không chỉ CTR). B2 để dành cho Shorts/cộng đồng.

## Hiệu ứng âm thanh (`remotion/tools/sfx.py` → `public/sfx/*.wav`)
- 23 âm tự tổng hợp bằng numpy → **không bản quyền**, chỉnh được bằng code.
- Cue list: `remotion/src/Sfx.tsx` (frame @30fps + âm lượng + ghi chú). Đã gắn vào HookV2.
- Âm lượng đang chừa chỗ cho giọng đọc. Khi có VO + nhạc: hạ nhạc nền (ducking) dưới giọng ~-18 dB, SFX ~-12 dB.
- Thêm âm mới: viết hàm trong `sfx.py`, thêm vào `LIB`, chạy `python3 tools/sfx.py`.
