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
| 2 | Ch1 C07 | Đế chế 9.000 cửa hàng | **Aerial Reveal / Dolly Out**: từ một cửa hàng lùi và bay lên thành cả cánh đồng cửa hàng | Lưới `Box` cửa hàng chung chung | Kế tiếp |
| 3 | Ch2 D01 | Mở chương: Dallas 2000 | **Dive / Fly Down** từ trời xuống tháp, rồi **Seamless Fly** qua ô kính vào phòng họp | Tháp `Box` + phòng họp | Kế tiếp |
| 4 | HOT SEAT ×3 (D08, F13, H08) | Người xem phải quyết định | **Orbit** chậm quanh ghế đỏ dưới đèn rọi + Dolly In | Sân khấu tối + ghế (`Scenes3D.HotSeatStage`, tự áp qua `HotSeat`) | ĐÃ LÀM |
| 5 | Ch3 E01 | Phong bì đỏ ùa vào khu phố | **Aerial Reveal** + Tracking trên mái nhà | Dãy nhà `Box` + phong bì `Cutout` | Kế tiếp |
| 6 | Ch4 F07 | Đối đầu YOU vs nhà đầu tư | **Orbit** 180° quanh hai người + Low Angle | Phòng họp | Kế tiếp |
| 7 | Ch5 G09 | Chỉ còn một cửa hàng sáng đèn | **Tracking** dọc dãy cửa hàng tối → **Dolly In** cửa hàng cuối | Phố đêm (`Scenes3D.LastStoreStreet`) | ĐÃ LÀM |
| 8 | Ch6 H01 / H12 | Văn phòng trống / kết thúc | **Dolly Out + Crane Up** để lại YOU một mình | Dùng lại `OfficeWalkIn` (bỏ khách) | Kế tiếp |

Không dùng 3D cho: bản đồ, biểu đồ, bảng trắng, bìa sách, khung bình luận, mộc/Slam. 2D làm những thứ này rõ hơn.

## Nhịp toàn tập (khoảng 6 phút)
Hook 3D (0:10) → C07 (≈1:00) → D01 (≈1:25) → D08 HOT SEAT (≈2:05) → E01 (≈2:30) → F07 (≈3:40) → F13 HOT SEAT (≈4:10) → G09 (≈4:55) → H08 HOT SEAT (≈5:30) → H12 (cuối).
Khoảng cách giữa hai shot 3D tối đa khoảng 70 s.
