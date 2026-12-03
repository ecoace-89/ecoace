# The Hot Seat — tra cứu nhanh (Remotion 4.0.548, `youtube/remotion/src`)

## Lệnh
```bash
cd youtube/remotion
npx tsc -p .                                                    # kiểm tra kiểu
npx remotion still src/index.ts ChN<Tên> <file>.png --frame=120 --scale=0.5
npx remotion render src/index.ts ChN<Tên> <scratchpad>/chN.mp4 --scale=0.5   # bản nháp
npx remotion render src/index.ts Pilot out/pilot.mp4            # ghép đầy đủ (khi được yêu cầu)
npx remotion render src/index.ts Pilot out/pilot-subs.mp4 --props='{"subs":true}'   # bản CÓ phụ đề in hình (Shorts/TikTok)
python3 tools/sfx.py                                            # tạo lại public/sfx/*.wav
python3 tools/sfx_levels.py                                     # cân mức từng SFX theo giọng → src/sfxLevels.ts
npx remotion render src/index.ts Pilot <scratchpad>/vo.wav --codec=wav --props='{"subs":false,"stem":"vo"}'   # xuất riêng lớp giọng (hoặc "sfx") để đo mix
python3 tools/export_vo.py                                      # xuất lời dẫn theo chương → youtube/voiceover/*.txt (cho TTS)
python3 tools/align_vo.py [--debug]                             # khớp giọng ↔ hình → src/vo/timing.ts + youtube/voiceover/pilot.srt
```

## Giọng đọc (người dẫn chuyện)
**Chuẩn giọng — giữ nguyên cho mọi tập:**
| Thông số | Giá trị |
|---|---|
| Công cụ | Kokoro TTS (miễn phí, bản demo web hoặc tab Stream) |
| Giọng | `am_fenrir` — Fenrir, nam Mỹ (F0 ~142 Hz, biên độ cao độ ~11 nửa cung, nghỉ câu đều 0,75–0,9 s) |
| Tốc độ | 0.95 |
| Đầu vào | `youtube/voiceover/oneline/NN-ten.txt` (cả chương trên 1 dòng; bản demo chỉ đọc tới dấu xuống dòng đầu tiên) |
| Sửa phát âm | chỉ sửa trong bản dán vào Kokoro: `[Icahn](/ˈaɪkɑːn/)`, `[Huizenga](/ˈhaɪzɪŋɡə/)`, `[Antioco](/æntiˈoʊkoʊ/)`. File gốc + phụ đề giữ nguyên |
| Không dùng | Michael (đều đều, nghỉ thất thường), giọng trả phí khác cho riêng một chương |

**Quy trình:**
1. `export_vo.py` → người dùng thu từng chương, gửi `NN-ten.wav`.
2. Đổi sang mp3: `ffmpeg -i NN-ten.wav -ar 48000 -ac 1 -c:a libmp3lame -b:a 160k public/vo/NN-ten.mp3` (commit các mp3 này).
3. `align_vo.py`: tìm khoảng lặng (RMS 10 ms). Kokoro nghỉ ~0,8 s giữa các **đoạn** (= các câu nối đến dấu câu mạnh, như trong file txt) và chỉ ~0,1–0,3 s trong đoạn → cắt theo khoảng lặng dài trước, rồi khớp chi tiết bằng DP (âm tiết × tốc độ). Nếu in `! … khớp toàn chương` → kiểm tra bằng `--debug`.
4. Timeline mới: giữ nhịp giọng; dòng nào cảnh cũ dài hơn thì giữ ≥ 80 % (`HOLD`) bằng cách chèn im lặng (HOT SEAT, câu đinh có chỗ thở). Cảnh co giãn bằng `Freeze` theo neo (frame cũ → mới, cho phép số lẻ nên mượt), SFX dời theo và nhỏ đi `SFX_UNDER_VO` = 0,75.
5. Mỗi chương: `export const CHN_FRAMES = chapterFrames(SHOTS, VO.chN)` · `<ChapterTrack … vo={VO.chN} />`. Bỏ `vo` → về timeline gốc (khi đang dựng chương mới chưa có giọng).
6. Kiểm tra: `--debug` (độ dài từng dòng hợp lý) · render nháp `--props='{"subs":true}'` xem phụ đề trùng cảnh · tương quan audio render với mp3 (lệch ≤ 20 ms).
7. **Xuất bản**: mỗi chương 1 file là đủ, không cần ghép tay — `Pilot` tự nối 7 phần. Video chính không in phụ đề → tải `youtube/voiceover/pilot.srt` lên YouTube làm CC. Âm lượng bản ghép ~−19 LUFS: chuẩn hoá khi xuất `ffmpeg -i out/pilot.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5 out/pilot-yt.mp4`.
Chromium đã cấu hình trong `remotion.config.ts`. Kiểm tra âm: `ffprobe` (có stream aac) và đo RMS từng giây bằng `ffmpeg -f f32le`.

## File
| File | Nội dung |
|---|---|
| `theme.ts` | `C` (ink #1F1D2B, red #E63946, navy, store #2F5DA8, storeYellow #F6C445, envelope, green), `FONT`, W 1920, H 1080, FPS 30 |
| `camera.tsx` | `Camera keys={[[f,{x,y,z,r?},EASE.*],…]} shake` · `Layer depth` (<1 xa, >1 tiền cảnh) · `EASE` smooth/out/in/crash/linear · `useShake(at,power,dur)` |
| `stage.tsx` | `Svg bg` (tự tách overlay HTML) · `overlay(Comp)` · `Seat x y heat face pose tilt blink s talk pose2 mix` · `Me x y face pose s flip view era tilt blink talk pose2 mix` · `Slam text at size y color rot` · `clamp` · `Line` · `ChapterTrack` · `chapterFrames` |
| `overlays.tsx` | `ChapterCard num title at out` · `FootPlate x y name role t` (SVG) · `Bubble x y text t w size tail` (SVG) · `Source text at` · `NameTag name sub` · `Counter value label sub` · `LateYear year at` · `Rewind from to dur` · `Stamp text at` · `Pill text x y at bg color size rot` · `Coin` · `Rays` · `VhsBox` · `GlobeIcon` · `StoreIcon` · `Crown x y s` · `Laptop x y s` · `DvdBox x y s c r` · `MarkerNote at cx cy rx ry text[] tx ty from? to?` (bút đỏ khoanh, dùng với khung đóng băng) · `GOLD`, `BLUE`, `MONO`, `PAL` |
| `HotSeat.tsx` | `HotSeat question options=[{label,sub,color},…] dur face heat=[a,b]` |
| `kit.tsx` | `Subtitle` · `YearTag` · `Extra x y s shirt hair glasses hairColor walk bob mood(calm/angry/happy/panic) cross talk gesture(explain/wave/point)` (`cross` = khoanh tay; `point` = tay phải giơ ra trước ~(150,−200)·0,8s, cầm điện thoại/đưa xu) · `Envelope x y r s color` (đỏ = startup, xanh `#2F6FD6` = dịch vụ của bạn) · `useBlink` |
| `world.tsx` | `Sky night` · `Cloud` · `Skyline` · `HQTower` · `OfficeInterior frame night` · `CeoDesk y` · `Storefront x lit i` (gốc 0..400, đáy y=740) · `Street frame litFrac queue count` · `FilmLook tone vignette` · `rnd(i,seed)` |
| `character/YouV2.tsx` | `YouV2 face pose era view headTilt blink frame` · `BEATS` · `Face = {brow, eyes, mouth, symbols?, look?, lookY?, pupil?}` |
| `character/parts.tsx` | `talkOpen(frame)` / `talkMouth(base, frame)` (chu kỳ mấp máy miệng) · Brow: neutral raised angry worried skeptical smug · Eyes: normal wide squint happy halfLid dollar · Mouth: flat smile grin smirk o frown wavy shout puff · Symbol: sweat vein fear sparkle blush steam tears · `Hand x y angle(rad) style(open/fist/point/palmUp) s` |
| `character/Chair.tsx` | `RedChair heat frame s` (gốc = sàn, lưng ghế cao ~560) |
| `character/Cast.tsx` | `Rival` · `Board shade prop(clipboard/glasses/hardhat/none) grin scream angry talk` (cao ~540; `scream` = mắt tròn trợn + miệng O; `angry` = mặt đỏ, mày chau, bốc hơi) |
| `character/Animals.tsx` | `Elephant x y s f` (voi đeo cà vạt đỏ = bạn, quay trái; lật bằng `scale(-1 1)`) · `Ant x y s f look sweat` (kiến đeo ba lô phong bì đỏ = startup, quay phải) |
| `space.tsx` | Engine 2.5D (CSS 3D): `Space cam bg` · `Plane at w h anchor rx ry rz fill blur opacity` · `Box at w h d color top side back ry front backArt topArt` · `Cutout at w h facing maxTilt blur children(rel)` · `Shadow` · `cam3At(keys,f,ease)` · `orbitKeys(center,r,y,a0,a1,f0,f1,fov,steps)` · `walkPath(pts,speed,start,f,settle)` · `viewFor(rel)` · `tween` · `shade` |
| `character/Walker.tsx` | Người đi bộ có khớp, xoay 360°: `Walker rel walk stride s shirt pants hair(short/long/curly) hairColor glasses mood headTurn` · `walkPhase(dist, s)` (cao ≈ 360·s) |
| `Proto3D.tsx` | Mẫu cảnh 3D hoàn chỉnh: `OfficeWalkIn t` (văn phòng + hành lang + cửa bản lề + 3 Walker + YOU sau bàn) · composition `Proto3D` 150 frame |
| `Scenes3D.tsx` | Bối cảnh 3D dùng lại: `HotSeatStage t dur face heat` (đã gắn sẵn trong `HotSeat`: Crane Down + Orbit 80° + Dolly In) · `LastStoreStreet t dur lit` (dãy `Storefront` trên `Box`, Tracking → Dolly In) · `TowerDive t dur` (Dive từ mây xuống tháp, lao vào ô cửa sáng + chớp sáng = Seamless Fly) · `StoreField t dur` (cửa hàng bật lên + ngày/đêm, Crane Up + Aerial Pullback). `Proto3D.tsx` có thêm `OfficeAlone t dur` (văn phòng hoàng hôn, YOU một mình, Dolly Out + Crane Up) |
| `geo.ts` | `WORLD` (đa giác lục địa phác hoạ, [kinh, vĩ]; `WORLD[0]` = Bắc Mỹ) · `smoothPath(pts)` (đường cong khép kín) |
| `Sfx.tsx` | `Cue = [frame, tên, volume, ghi chú]` · `HOOK_SFX`, `CH1_SFX`…`CH6_SFX` |
| `Ch1Empire.tsx` … `Ch6Lesson.tsx` | Mẫu chương hoàn chỉnh để sao chép cấu trúc. Ch3: House, Mailbox, `Step` overlay. Ch4: Bill, Flame, Safe, MoneyBag, StormCloud, EnvelopeRex; đèn rọi bằng `clipPath` (F16); bản đồ + mũi tên quay đầu + `Freeze`/`MarkerNote` (F19–F20). Ch5: `Car` (xe nhìn ngang, `open` = mui trần, `spin` âm = đi lùi), `Kiosk` đỏ, bảng gãy đôi bằng 2 `clipPath` (G05), bản đồ chấm tắt dần + vòng radar (G08), polaroid (G10). Ch6: `Door` (cửa phối cảnh, `open` 0..1, bản lề trái/phải), `ProtoCam` (máy ảnh số nguyên mẫu), `Shelf`+`FilmBox` (kệ hộp phim đổ domino qua `topple`), `ChannelTitle` (tên kênh HTML cho cảnh kết), montage callback 4 nhịp × 54 frame (H03–H06) |

## Tư thế YOU (`BodyPose`)
stand · point · shrug · fistPump · armsCrossed · holdPaper · seatLeanBack (ngả lưng, tay sau gáy) · seatForward (nhoài, chống cằm) · seatHeadHands (ôm đầu) · seatRub (xoa tay) · seatSlump (sụp, che mặt).

## 8 nhịp cảm xúc (`BEATS`)
| Nhịp | Tư thế | Mặt | Ghế |
|---|---|---|---|
| hook | seatLeanBack | smug / halfLid / smirk | 0 |
| info | seatForward | skeptical / squint / flat | 0 |
| decide | seatHeadHands | worried / wide / wavy + sweat | 2 |
| tempt | seatRub | smug / dollar / grin + sparkle | 1 |
| fallout | seatSlump | worried / wide / o + fear, sweat | 3 |
| twist | point | angry / normal / shout + vein | 0 |
| cta | shrug | skeptical / normal / smirk | 0 |
| win | fistPump | smug / happy / grin + blush, sparkle | 0 |

## Diễn xuất khi nói (tay chân + miệng)
- Nhân vật **trên hình** đang nói (trong khung bóng thoại hoặc khi lời dẫn là lời của họ): bật `talk` đúng khoảng frame nói, vd `talk={f > 6 && f < 40}`. YOU/Board/Extra đều có.
- Tay: YOU dùng `pose` → `pose2` với `mix` 0..1 (nội suy khuỷu + bàn tay), vd chỉ tay nhịp nhàng `pose="point" pose2="stand" mix={Math.max(0, Math.sin(f*0.45))*0.3}`; Extra dùng `gesture` (explain = hai tay đưa lên xuống, wave, point).
- Lời dẫn chuyện ở ngoài khung → YOU **không** mấp máy theo lời dẫn. Nhân vật trên hình nói thì vẫn dùng `talk` (giọng chỉ có người dẫn chuyện).
- Tránh để tay/micro che miệng đang nói; người nhỏ hơn ~0,6 thì miệng gần như không thấy, thêm cử chỉ tay thay vào.

## Bố cục màn hình (1920×1080)
- Phụ đề in hình mặc định TẮT (`subs: false`, video YouTube dùng file CC .srt); chỉ bật cho Shorts/TikTok. Vẫn tránh đặt chữ quan trọng ở đáy ~140 px để bản có phụ đề không bị đè.
- Góc phải trên: `YearTag` · góc trái trên: `Counter` / `Source` / đồng hồ.
- Thẻ tên người thật: trên đầu nhân vật, đi theo máy quay. Thẻ địa danh khi máy push-in mạnh: đặt `FootPlate` **ngoài** `Camera` (lower-third, y≈800) để không trôi khỏi khung.
- Ngồi chuẩn: `Seat x={960} y={830}`; bàn `CeoDesk y={900}`.
- `ChapterCard` nằm giữa-trái (y≈460–680): cảnh mở chương phải để vùng đó là nền trống (vd mở máy trên bầu trời rồi tilt xuống).
- Camera `y` = điểm thế giới nằm giữa màn hình: toạ độ màn hình = (y_thế_giới − cam.y)·z + 540.
- Lớp nền trời ở `Layer depth<1` phải đủ cao để không hở khe đen dưới đường chân trời khi parallax.
- SVG `rotate(a)` dương = quay **theo chiều kim đồng hồ** (trục y hướng xuống): vật chỉ xuống dưới, quay +a sẽ lệch sang **trái**.
- Người thật phát biểu: không tự đặt câu trích trong bóng thoại; để nguyên văn kịch bản ở phụ đề, trên hình chỉ ghi `Source`.
- Cảnh kết tập: ghế đỏ + `ChannelTitle` ở trên, ~165 frame, giữ trống hai góc dưới cho end screen YouTube.
- Montage dồn nhịp ("You saw… You built… You were winning…"): mỗi nhịp 1 shot 50–55 frame, mở bằng `whip`, mỗi shot là một callback hình ảnh đã có ở chương trước.
- Khung đóng băng cuối chương: chừa ≥ 20 frame sau khi `MarkerNote` hiện đủ chữ (chữ đầy đủ ở `at + 20`).

## Âm thanh có sẵn (`public/sfx`)
hit_low · boom · impact · whoosh · whoosh_long · whip · pop · pop_hi · tick · click · ticktock · street · door_slam · steps · run · paper · paper_tear · slide · wahwah · ding · riser · stamp · crackle · scratch · clunk · drone · rewind · vault · sparkle · coins · tap · freeze · marker · snap · pfft · trumpet · modem · scream · crickets · cheer · fanfare · thunder · smash · flip · printer · vortex · deflate · grumble · spin · boing · flash · radar · stomp · screech · carpass · backup · zap · tvon · crack · gavel · powerdown · shutter · creak · typing · dominoes.
**Mix (giọng là chính):** âm lượng trong `Cue` là mức tương đối: 0,8 nhấn mạnh · 0,4 thường · 0,2 nền. Mức thật = `vol × SFX_GAIN[tên]` (`sfx_levels.py` đo độ to cảm nhận từng file, K-weighted 100 ms) × `DUCK` 0,6 khi đang có lời (`SfxTrack speech={vo.lines}`, chuyển mượt 6 frame).
Chuẩn đã kiểm (Pilot): lúc có lời SFX thấp hơn giọng điển hình ≥ 10 dB (trung vị ~21 dB); lúc lặng, cú nhấn tối đa ≈ giọng − 7,5 dB. Kiểm lại sau khi đổi SFX: xuất 2 stem `vo`/`sfx`, so cửa sổ 100 ms.
Xuất bản: chuẩn **−14 LUFS, đỉnh ≤ −1,5 dBTP**. KHÔNG dùng `loudnorm` (cả 1 lượt lẫn 2 lượt `linear` đều lệch: ra −12,5 LUFS / +0,2 dBTP). Cách đã kiểm chứng: (1) đo `ffmpeg -i in.mp4 -af ebur128=peak=true -f null -` → lấy I; (2) G = −14 − I; (3) `ffmpeg -i in.mp4 -c:v copy -af "volume=GdB,alimiter=limit=0.75:level=false" out.mp4` (limit 0,72–0,79); (4) đo lại, chỉnh limit nếu đỉnh > −1,5. Nếu chỉ đổi âm thanh: render `--codec=wav` rồi ghép vào video cũ (`-map 0:v -map 1:a -c:v copy`), khỏi render lại hình.

## Mẫu một shot
```tsx
// C08 · Két sắt mở, ánh vàng hắt lên mặt YOU (góc ¾)
const C08 = () => {
  const f = useCurrentFrame();                       // frame cục bộ của shot
  const open = interpolate(f, [10, 42], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [120, { x: 900, y: 520, z: 1.14 }, EASE.smooth]]}>
        <Layer>
          {/* bối cảnh + đạo cụ (SVG) */}
          <Me x={640} y={1010} s={0.95} view="threeQuarter" face={f > 46 ? { brow: "smug", eyes: "dollar", mouth: "grin" } : { brow: "neutral", eyes: "wide", mouth: "o" }} />
        </Layer>
      </Camera>
      <Pill text="…" x={1380} y={500} at={40} />   {/* overlay HTML: để ngoài Camera */}
      <FilmLook tone="warm" vignette={0.5} />
    </Svg>
  );
};
```

## 3D (2.5D) — `space.tsx`
**Trục thế giới:** x sang phải, **y hướng XUỐNG** (sàn y = 0, vật cao có y âm), z hướng về người xem. Máy quay `Cam3 = {pos, look, fov?, roll?}`, nội suy Catmull-Rom qua `cam3At(CAM, f, EASE.linear)`.
- `Plane`: không xoay thì là tường sau (mặt hướng +z). `rx=90` là sàn/trần (mép trên SVG = phía xa); `ry=90` là tường trái, `ry=-90` là tường phải, `ry=180` là tường trước nhìn từ trong phòng. Nội dung là SVG `0..w × 0..h`; toạ độ SVG của sàn: `u = x − xTrái`, `v = z − zXa`.
- `Cutout`: nhân vật/đạo cụ phẳng luôn quay về máy. `facing` là hướng nhân vật trong thế giới (0 = về +z, 180 = đi vào sâu). Children nhận `rel` để chọn góc (`Walker rel` hoặc `viewFor(rel)` cho YOU). Vẽ quanh gốc = điểm chân.
- YOU ngồi trong 3D: `<Cutout maxTilt={0}><Seat x={0} y={0} s≈0.72 …/></Cutout>` (gốc `Seat` = sàn), đặt sau bàn `Box` cao khoảng 230.

**LUẬT VÀNG** (Chromium sắp xếp mặt phẳng sai thì cả mảng hình biến mất):
1. Không mặt phẳng nào cắt xuyên mặt khác. Giữ cách tường ≥ 2 px; cửa xoay quanh mép tiếp xúc; `Cutout` nghiêng ra sau `h·sin(maxTilt)` nên cạnh tường đặt `maxTilt={0}` hoặc ≤ 6.
2. Không chồng lớp phẳng song song sát nhau (thảm trên sàn, bóng, vệt nắng, nẹp cửa trên tường). Vẽ chúng **trong SVG của mặt phẳng nền** (xem `FloorShadows` trong `Proto3D.tsx`; bóng di động truyền toạ độ `[x, z, r]` vào sàn).
3. Đường bay của máy không được xuyên qua vật (toà nhà, cột). Chừa hành lang trống dọc quỹ đạo, soát khung giữa shot.
4. Vật "bật lên": bọc `Box` trong div `transform: translate3d(x,0,z) scale3d(1, pop, 1)` (`preserve-3d`), gốc ở chân. Không đẩy vật từ dưới sàn lên vì sẽ xuyên mặt sàn. Chữ nổi phía trên (+1) phải cao hơn mái lúc vật nảy lố (×1,15).
5. Nhiều `Cutout` đứng cạnh nhau (2 người + đạo cụ giữa): bề ngang các khung **không được chồng nhau**, vì nhìn chính diện chúng gần đồng phẳng và sẽ cắt nhau. Vòng cột trang trí phải nằm **ngoài** bán kính quỹ đạo máy.
6. Mái nhà hai dốc: 2 `Plane` neo ở nóc (`anchor [0.5,0]`, `rx = ±atan2(sâu/2, cao mái)`), mép dưới trùng mép tường; tam giác hồi nhà là `Plane` riêng đặt sát trên mặt tường (xem `House3D` trong `Ch3Comeback.tsx`).
7. SVG luôn `overflow: hidden` (có sẵn); `Cutout` tự nâng 3 px khỏi sàn.
- **Khoanh vùng lỗi:** cho component nhận `hide` tạm thời, ẩn từng nhóm, render 1 khung `--scale=0.3`, so sánh.

**12 công thức máy** (`pos` → `look`; đơn vị px thế giới; người cao khoảng 430, cửa 560):
| Góc máy | Công thức | Dùng khi |
|---|---|---|
| Dolly In | giữ `look`, đưa `pos` lại gần 30–40% + giảm fov 4–10° | nhấn mạnh mặt / quyết định |
| Dolly Out | ngược Dolly In, kết bằng khung rộng có khoảng trống | cô độc, kết chương |
| Tracking / Truck | `pos` song song đường đi, lệch 3/4 sau lưng (x ±300), `look` đi trước nhân vật ~600 | người đi, xe chạy |
| Orbit | `orbitKeys(tâm, r 800–1200, y −500, a0, a1)`, quay 60–180° trong 3–5 s | HOT SEAT, đối đầu, khoe vật |
| Crane Up | tăng `-y` của `pos` 300–500, `look` giữ chủ thể | lộ toàn cảnh |
| Crane Down | ngược lại, hạ về ngang mắt hoặc thấp hơn | vào cảnh thân mật |
| Top-down | `pos` cao y −2500, `look` ngay bên dưới (lệch z vài px để tránh suy biến) | bản đồ phòng, đội hình |
| Low Angle | `pos.y` −250…−330 (dưới tầm mắt), nhìn lên mặt | quyền lực, choáng ngợp |
| Fly Through | đi xuyên khung cửa/cửa sổ, `pos.y` thấp hơn đỉnh khung ≥ 90, giữ cách người đi trước ≥ 250 | chuyển không gian liền mạch (nên dùng) |
| Aerial Reveal | bắt đầu cao và xa (y −1500, z +3000), bay hạ dần về chủ thể | mở chương, quy mô |
| Dive / Fly Down | rơi gần thẳng đứng từ y −3000 về −600 với `EASE.in`, kết bằng Dolly In | kịch tính, vào trụ sở |
| Seamless Fly Transition | kết shot A bằng việc lao vào một vật (cửa, logo chung chung, ô cửa sổ) đến khi kín khung, shot B mở từ vật cùng màu | nối hai cảnh không cắt |

**Khoảng cách máy cho khung đẹp:** chủ thể cao H muốn lọt trọn khung thì đặt máy cách khoảng `H / (2·tan(fov/2)) × 1,4`. Ví dụ dãy cửa hàng cao 560 với fov 40 thì đứng cách khoảng 1.100–2.000; ghế + YOU với fov 40 thì cách khoảng 1.200–1.400. Đứng gần hơn sẽ cắt chân hoặc cắt chữ.

Ví dụ chuỗi đã duyệt (Hook Sh05, 150 frame): Tracking 3/4 (0–30) → Fly Through cửa (30–74) → Crane Up + Orbit (74–98) → Crane Down/Low Angle (98–120) → Dolly In (120–150). Keyframe nằm ở `CAM` trong `Proto3D.tsx`.
