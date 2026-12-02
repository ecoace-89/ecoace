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

export const SfxTrack: React.FC<{ cues: Cue[] }> = ({ cues }) => (
  <>
    {cues.map(([from, name, vol], i) => (
      <Sequence key={i} from={from} layout="none">
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </>
);
