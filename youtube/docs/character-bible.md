# Character Bible — YOU V2 (The Hot Seat)

Code: `youtube/remotion/src/character/` · Bảng thiết kế: `youtube/remotion/out/v2/`

## Cố định (không bao giờ đổi)
- Tóc vuốt keo dựng ngược · hình mặt ellipse 86×80 · **cà vạt đỏ #E63946 siêu dài** · nét 6px · da #FFE6CC
- Tỉ lệ semi-chibi ~3,4 đầu · vai rộng · má hồng **chỉ** khi xấu hổ / đắc thắng

## Thay đổi theo tập (`era`)
| era | Trang phục |
|---|---|
| 1975 | Vest nâu, ve áo bản to, tóc mai, cà vạt bản rộng |
| 1990 | Vest xám xanh, vai độn |
| 2000 | Vest navy chuẩn, đồng hồ |
| 2007 | Vest than slim, cà vạt mảnh, kính, đồng hồ |

## Thư viện ghép biểu cảm (`parts.tsx`)
- Mày (6): neutral · raised · angry · worried · skeptical · smug
- Mắt (6): normal · wide · squint · happy · halfLid · dollar — đồng tử co giãn (`pupil`), hướng nhìn (`look`)
- Miệng (8): flat · smile · grin · smirk · o · frown · wavy · shout
- Ký hiệu: sweat · vein · fear · sparkle · blush · steam
- **Kiểm tra 120px** (`V2ThumbTest`): không đoán được cảm xúc trong 1 giây → làm lại.

## Vòng cảm xúc mỗi tập (`BEATS`)
| Nhịp | Tư thế | Mặt | Ghế |
|---|---|---|---|
| Hook | ngả lưng, tay sau gáy, bắt chéo chân | smug · halfLid · smirk | 0 |
| Thông tin mới | nhoài người, chống cằm | skeptical · squint · flat | 0 |
| Quyết định ⭐ | ôm đầu | worried · wide · wavy + mồ hôi | 2 |
| Cám dỗ | xoa tay | smug · dollar · grin + lấp lánh | 1 |
| Hậu quả | sụp ghế, úp tay lên mặt | worried · wide · o + vệt xanh | 3 |
| Plot twist | đứng, chỉ tay | angry · normal · shout + gân | — |
| Kêu gọi comment | nhún vai | skeptical · smirk, nhìn camera | — |
| Đắc thắng | giơ nắm đấm | smug · happy · grin + má hồng | — |

## The Hot Seat (`Chair.tsx`)
heat 0 bình tĩnh → 1 áp lực (hơi) → 2 nóng (khói, đỏ cam) → 3 bốc cháy (lửa + nứt). Xuất hiện trong **mọi thumbnail**.

## Dàn phụ (`Cast.tsx`) — ngôn ngữ hình khối
- YOU: tròn · Đối thủ/kẻ cám dỗ (`Rival`): nhọn, tím + xanh lá · Hội đồng/cố vấn (`Board`): vuông, xám, chung 1 khuôn mặt
- Không vẽ giống người thật; chỉ gợi ý qua trang phục + chú thích.

## Góc nhìn (`view` prop) — xem `out/v2/6-turnaround.png`
| view | Quy tắc |
|---|---|
| `front` | 2 tai, mặt cân giữa |
| `threeQuarter` | mặt dồn +24px & nén ngang 0.8 · mũi nhô khỏi viền phải · chỉ còn tai trái · thân hẹp 86%, ve áo + cà vạt dời phải |
| `profile` | 1 mắt + 1 mày (cắt nửa sau) · nửa miệng ở mép · mũi nhô rõ · tai sẫm giữa đầu · tóc gáy phủ sau · thân 62%, tay xa nằm sau thân |
- Quay sang trái: bọc `scale(-1,1)`. Cố định ở mọi góc: tóc vuốt keo, cà vạt đỏ, độ dày nét.
- Ghế đỏ hiện chỉ có góc chính diện → cảnh ngồi dùng `front`/`threeQuarter`.

## Chưa làm (bước sau)
- Ghế đỏ góc nghiêng; nội suy mượt giữa các tư thế; cảnh OTS sau lưng bằng V2
