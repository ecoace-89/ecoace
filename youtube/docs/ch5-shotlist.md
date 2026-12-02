# Chương 5 · THE FALL — shot list

Kịch bản cảnh 58–64 · 10 shot · 965 frame (~32 s @30fps) · code: `remotion/src/Ch5Fall.tsx` · SFX: `CH5_SFX` trong `src/Sfx.tsx`

Mạch cảm xúc: bạn quay đầu, thế giới tăng tốc → đối thủ mới mọc khắp nơi → cú sốc 2008 → tối thứ Sáu tắt đèn → BANKRUPT → bản đồ tắt dần → còn đúng một cửa hàng → thành điểm du lịch (buồn, lặng).
Callback: biển "THE FUTURE" và cú quay đầu (Ch4 F20), phong bì đỏ (startup), phố cửa hàng + hàng người (Ch1), ghế đỏ bốc cháy.

| Shot | Frame | Thoại | Cỡ cảnh / máy | Nội dung | Thiết bị |
|---|---|---|---|---|---|
| G01 | 0–120 | L58a | Toàn, truck trái theo xe | Cao tốc: YOU (profile, ngoái lại, đổ mồ hôi) lái xe mui trần **đi lùi**, đèn lùi nhấp nháy; xe khác (dán phong bì đỏ / nút play) vụt qua về phía biển "THE FUTURE →" | ChapterCard 5 "THE FALL" |
| G02 | 120–225 | L58b | Trung, push nhẹ | Phòng khách: phong bì đỏ bay qua cửa sổ, hoá tia sáng đỏ trắng chui vào TV → TV sáng nút play; 2 khán giả trên sofa cười, một người chỉ tay + nói | Pill "STREAMING" |
| G03 | 225–315 | L59a | Toàn, push | Siêu thị chung chung "SUPERMARKET": 6 kiosk đỏ "DVD" bật lên như nấm (spring + bụi) | — |
| G04 | 315–415 | L59b | Cận kiosk | Khách thả xu vào khe → hộp DVD trượt ra, khách cười, nói | Pill "~$1 A NIGHT" |
| G05 | 415–505 | L60 | Trung, push + rung | Bảng "STOCK MARKET": đường xanh leo dốc → lao dốc đỏ → bảng nứt zigzag gãy đôi rơi xuống, nền đỏ nhấp nháy | Pill "2008 FINANCIAL CRISIS" · YearTag 2008 |
| G06 | 505–610 | L61a | Toàn, truck phải | Hồi tưởng **sepia**: phố cửa hàng sáng đèn, hàng người, neon "FRIDAY NIGHT" → neon tắt, cửa hàng lần lượt tắt, hàng người biến mất | filter sepia |
| G07 | 610–685 | L61b | Trung, push → strike | Phòng xử án: búa toà gõ xuống (vạch va chạm), YOU sụp trên ghế đỏ bốc cháy (heat 3, seatSlump) | Counter "2010 · FILES FOR BANKRUPTCY" · Stamp "BANKRUPT" · shake |
| G08 | 685–760 | L62 | Bản đồ đêm, push vào tây bắc | Bắc Mỹ (geo.ts) + biên giới US nét đứt; ~160 chấm cửa hàng (phân bố minh hoạ) tắt dần ngẫu nhiên; chấm Bend, Oregon còn sáng, phát vòng radar | FilmLook night |
| G09 | 760–860 | L63 | Phố đêm, push-in mạnh | Dãy cửa hàng tối "CLOSED", chỉ cửa hàng thứ 5 còn sáng, ghim bản đồ đỏ trên mái | FootPlate (lower-third) "BEND, OREGON / THE LAST ONE" · YearTag TODAY |
| G10 | 860–965 | L64 | Toàn → chèn ảnh | Ban ngày: 4 du khách giơ điện thoại chụp (flash), lần lượt nói; f72 chớp trắng → tấm polaroid rơi xuống bàn gỗ, chữ tay "THE LAST ONE." | Pill "NOW: A TOURIST ATTRACTION" |

## Số liệu trên màn hình
Chỉ dùng số trong kịch bản: 2008, 2010, "~$1 a night". Không ghi số cửa hàng; chấm trên bản đồ chỉ để minh hoạ (không phải số liệu thật). Kiosk, siêu thị, dịch vụ streaming đều là hình chung chung, **không logo**.

## Diễn xuất
Nhân vật trên hình nói thì dùng `talk` (miệng mấp máy) + `gesture` (tay): khán giả G02, khách G04, du khách G10. YOU không mấp máy theo lời dẫn (người dẫn chuyện ở ngoài khung hình).

## SFX mới (tools/sfx.py)
`carpass` (xe vụt qua, Doppler) · `backup` (còi lùi xe) · `zap` (tia sáng) · `tvon` (TV bật) · `crack` (bảng nứt) · `gavel` (búa toà) · `powerdown` (cúp điện) · `shutter` (màn trập máy ảnh).
