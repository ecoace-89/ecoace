/**
 * TRACK HIỆU ỨNG ÂM THANH cho Hook (frame @30fps). File âm: public/sfx/*.wav (tạo bằng tools/sfx.py).
 * Mức âm lượng chừa chỗ cho giọng đọc + nhạc nền sẽ thêm sau (SFX ≈ -12 dB dưới giọng).
 */
import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export type Cue = [frame: number, name: string, volume: number, note?: string];

export const HOOK_SFX: Cue[] = [
  [0, "hit_low", 0.85, "mở màn: YOU trên ghế"],
  [45, "whoosh", 0.5, "cắt sang bản đồ"],
  [92, "pop", 0.4, "cửa hàng hiện lên"],
  [100, "pop_hi", 0.35],
  [108, "pop", 0.35],
  [116, "pop_hi", 0.3],
  [126, "street", 0.35, "phố xếp hàng thuê băng"],
  [178, "door_slam", 0.55, "Friday 8:14 PM"],
  [212, "steps", 0.45],
  [255, "whip", 0.6, "Netflix xuất hiện"],
  [262, "paper", 0.45],
  [300, "wahwah", 0.22, "đề nghị bị cười nhạo"],
  [330, "impact", 0.6],
  [345, "slide", 0.5, "đẩy phong bì qua bàn"],
  [381, "ding", 0.55, "$50M"],
  [420, "riser", 0.55, "căng thẳng trước quyết định"],
  [464, "stamp", 0.9, "NO. đập xuống"],
  ...Array.from({ length: 10 }, (_, i): Cue => [488 + i * 6, "click", 0.45 - i * 0.02]),
  [505, "whoosh", 0.25, "ghế nóng lên"],
  [530, "crackle", 0.5, "ghế bốc cháy"],
  [555, "boom", 0.85, "sụp đổ"],
  [560, "whoosh_long", 0.45],
  [630, "whoosh", 0.5, "báo quay vào"],
  [666, "impact", 0.55, "tờ báo #1"],
  [679, "impact", 0.6, "tờ báo #2"],
  [692, "impact", 0.65, "tờ báo #3"],
  [705, "scratch", 0.55, "smash cut"],
  [735, "whoosh", 0.55, "crash zoom"],
  [745, "hit_low", 0.9, "WRONG."],
  [780, "clunk", 0.7, "đèn sân khấu"],
  [784, "drone", 0.5, "câu hỏi treo"],
  [798, "riser", 0.4],
];

/** Chương 1 · THE EMPIRE (frame tính từ đầu chương) */
const C6_TEARS = (() => {
  const t: number[] = [];
  let at = 10;
  let iv = 16;
  while (at < 125) {
    t.push(at);
    at += iv;
    iv = Math.max(3, iv * 0.84);
  }
  return t;
})();
export const CH1_SFX: Cue[] = [
  [0, "whoosh_long", 0.4, "tilt lên ngai vàng"],
  [14, "sparkle", 0.35],
  [22, "hit_low", 0.55, "CHAPTER 1"],
  [120, "rewind", 0.55, "tua ngược về 1985"],
  [150, "pop", 0.6, "ghim rơi Dallas"],
  [152, "hit_low", 0.35],
  [195, "street", 0.3, "khai trương"],
  [196, "sparkle", 0.25],
  [255, "whip", 0.55, "thẻ tên THE BUILDER"],
  [263, "impact", 0.45],
  [345, "whoosh", 0.35, "tua nhanh"],
  ...Array.from({ length: 16 }, (_, i): Cue => [355 + i * 6, i % 2 ? "pop_hi" : "pop", 0.22]),
  [413, "impact", 0.6, "BUILD. FAST."],
  [465, "ticktock", 0.3, "lịch xé"],
  ...C6_TEARS.map((t, i): Cue => [465 + t, "paper_tear", Math.min(0.45, 0.25 + i * 0.01)]),
  [600, "whoosh_long", 0.45, "kéo ra toàn cầu"],
  ...Array.from({ length: 12 }, (_, i): Cue => [612 + i * 10, "tick", 0.3]),
  [730, "ding", 0.45, "~9.000"],
  [775, "vault", 0.6, "mở két"],
  [811, "sparkle", 0.45, "mắt đô la"],
  [885, "ticktock", 0.45, "đồng hồ hạn trả"],
  [897, "whip", 0.35, "gạch giá thuê"],
  [960, "run", 0.5, "chạy trả băng"],
  [1008, "stamp", 0.85, "LATE"],
  [1050, "coins", 0.55, "mưa xu"],
  [1058, "impact", 0.55, "LATE FEES"],
  [1090, "pop", 0.3, "thẻ số liệu"],
  [1150, "coins", 0.4],
  [1215, "whip", 0.45, "chia đôi màn hình"],
  [1225, "whip", 0.35],
  [1270, "ding", 0.4, "kế toán ting ting"],
  [1355, "tap", 0.7, "gõ đồng xu"],
  [1369, "tap", 0.7],
  [1383, "tap", 0.7],
  [1397, "tap", 0.7],
  [1443, "freeze", 0.7, "ĐÓNG BĂNG"],
  [1451, "marker", 0.6, "bút đỏ khoanh"],
  [1465, "hit_low", 0.35],
];

/** Chương 2 · THE MEETING (frame tính từ đầu chương) */
export const CH2_SFX: Cue[] = [
  [0, "whoosh_long", 0.35, "tilt từ mặt trời"],
  [8, "sparkle", 0.3],
  [14, "hit_low", 0.5, "CHAPTER 2"],
  [75, "steps", 0.35, "3 vị khách"],
  [105, "whip", 0.5, "thẻ tên #1"],
  [150, "whip", 0.5, "thẻ tên #2"],
  [200, "whip", 0.5, "thẻ tên #3"],
  [270, "paper", 0.35, "bảng lật"],
  [278, "pop", 0.3],
  [292, "pop_hi", 0.3],
  [360, "whoosh", 0.4, "2 tay đưa mảnh ghép"],
  [392, "snap", 0.8, "khớp!"],
  [394, "sparkle", 0.45],
  [455, "whip", 0.4, "thẻ giá rơi"],
  [466, "ding", 0.6, "$50M"],
  [550, "pfft", 0.55, "nhịn cười"],
  [566, "pfft", 0.45],
  [610, "pfft", 0.5],
  [690, "clunk", 0.7, "HOT SEAT"],
  [694, "drone", 0.45],
  [710, "ticktock", 0.45],
  [736, "pop", 0.4, "BUY"],
  [742, "pop_hi", 0.4, "PASS"],
  [772, "ticktock", 0.5],
  [800, "riser", 0.4],
  [850, "slide", 0.4, "lật hồ sơ"],
  [876, "tick", 0.4],
  [886, "tick", 0.4],
  [896, "tick", 0.4],
  [906, "tick", 0.4],
  [960, "whoosh_long", 0.4, "kéo máy ra"],
  [1000, "trumpet", 0.5, "con voi"],
  [1080, "paper", 0.3, "tiền rò rỉ"],
  [1110, "paper", 0.3],
  [1140, "paper", 0.3],
  [1100, "wahwah", 0.18],
  [1239, "pop", 0.8, "bong bóng vỡ"],
  [1240, "impact", 0.45],
  [1255, "whoosh_long", 0.3, "lá rụng"],
  [1280, "paper", 0.25],
  [1320, "paper", 0.25],
  [1372, "modem", 0.45, "dial-up"],
  [1493, "sparkle", 0.4, "SCIENCE FICTION"],
  [1494, "impact", 0.45],
  [1540, "steps", 0.3, "khách ra về"],
  [1590, "door_slam", 0.35],
  [1611, "pop", 0.3, "PASS."],
  [1619, "pop_hi", 0.3],
  [1627, "pop", 0.3],
  [1635, "pop_hi", 0.3],
  [1643, "pop", 0.3],
  [1680, "whoosh", 0.4, "WHY NO?"],
  [1742, "marker", 0.6, "gạch"],
  [1775, "impact", 0.7, "WHAT NEXT?"],
  [1790, "riser", 0.35, "sang Chương 3"],
];

export const SfxTrack: React.FC<{ cues: Cue[] }> = ({ cues }) => (
  <>
    {cues.map(([from, name, vol], i) => (
      <Sequence key={i} from={from} layout="none">
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </>
);
