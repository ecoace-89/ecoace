# Kế hoạch góc máy 3D (2.5D) cho Pilot "You're Blockbuster's CEO"

## Nguyên tắc giữ chân người xem
- **3D là gia vị, không phải món chính.** Khoảng 10–15% thời lượng, mỗi chương 1–2 shot 3D. 2D vẫn kể phần thông tin, số liệu và gag (nhanh, rõ, rẻ).
- **Dùng 3D làm "pattern interrupt"** cứ khoảng 45–90 giây một lần: mở chương, đổi bối cảnh, cao trào cảm xúc. Người xem thấy nhịp "thở" khác hẳn nên không bị đều đều như slide.
- **3D chỉ đặt ở những chỗ có không gian để khoe:** người đi lại, quy mô (hàng nghìn cửa hàng), sự cô độc (phòng trống), đối đầu (xoay quanh 2 người). Đồ hoạ, bảng chữ, biểu đồ thì giữ 2D.
- **Mỗi shot 3D chỉ có một ý chính và 2–4 chuyển động máy nối liền nhau**, dài 3–6 s. Kết thúc shot ở một khung đẹp để cắt sang 2D.
- **Chi phí render:** khoảng 3 s/khung full HD (2D khoảng 0,3 s), nên phải tính trước.

## Bản đồ áp dụng
| # | Chỗ đặt | Câu thoại / nhịp | Góc máy | Bối cảnh 3D | Trạng thái |
|---|---|---|---|---|---|
| 1 | Hook Sh05 | "Then three guys from California walk in." | Tracking → **Fly Through** cửa → Crane Up + Orbit → Low Angle | Văn phòng CEO + hành lang (`OfficeWalkIn`) | ĐÃ LÀM |
| 2 | Ch1 C05 | "a new store was opening roughly every day" (C07 là bản đồ nên giữ 2D) | **Crane Up + Aerial Pullback**: cửa hàng bật lên lan dần, ngày/đêm luân phiên | `Scenes3D.StoreField` | ĐÃ LÀM |
| 3 | Ch2 D01 | Mở chương: Dallas 2000 | **Dive / Fly Down** từ trời xuống tháp, rồi **Seamless Fly** qua ô kính vào phòng họp | `Scenes3D.TowerDive` (chớp sáng nối sang D02) | ĐÃ LÀM |
| 4 | HOT SEAT ×3 (D08, F13, H08) | Người xem phải quyết định | **Orbit** chậm quanh ghế đỏ dưới đèn rọi + Dolly In | Sân khấu tối + ghế (`Scenes3D.HotSeatStage`, tự áp qua `HotSeat`) | ĐÃ LÀM |
| 5 | Ch3 E01 | Phong bì đỏ ùa vào khu phố | **Aerial Reveal** + Tracking trên mái nhà | `House3D` (mái hai dốc) + phong bì `Cutout` bay vào hộp thư, trong `Ch3Comeback.tsx` | ĐÃ LÀM |
| 6 | Ch4 F07 | Đối đầu YOU vs nhà đầu tư | **Orbit** 140° quanh hai người + hạ xuống Low Angle | Sàn chia đôi màu hai phe + vòng cột, trong `Ch4Mistake.tsx` | ĐÃ LÀM |
| 7 | Ch5 G09 | Chỉ còn một cửa hàng sáng đèn | **Tracking** dọc dãy cửa hàng tối → **Dolly In** cửa hàng cuối | Phố đêm (`Scenes3D.LastStoreStreet`) | ĐÃ LÀM |
| 8 | Ch6 H01 / H12 | Văn phòng trống / kết thúc | **Dolly Out + Crane Up** để lại YOU một mình | `Proto3D.OfficeAlone` (H01 làm 3D, H12 giữ 2D: cảnh kết có tên kênh) | ĐÃ LÀM (H01) |

Không dùng 3D cho: bản đồ, biểu đồ, bảng trắng, bìa sách, khung bình luận, mộc/Slam. 2D làm những thứ này rõ hơn.

## Nhịp toàn tập (khoảng 6 phút)
Hook 3D (0:10) → C05 (≈0:55) → D01 (≈1:25) → D08 HOT SEAT (≈2:05) → E01 (≈2:30) → F07 (≈3:40) → F13 HOT SEAT (≈4:10) → G09 (≈4:55) → H08 HOT SEAT (≈5:30) → H12 (cuối).
Khoảng cách giữa hai shot 3D tối đa khoảng 70 s.
