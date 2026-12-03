/** Thành phần dựng cảnh dùng chung cho mọi chương (Hook, Ch1, ...) */
import React from "react";
import { AbsoluteFill, Audio, Freeze, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { EASE } from "./camera";
import { Subtitle, YearTag } from "./kit";
import { Cue, SfxTrack } from "./Sfx";
import { C, FONT, H, W } from "./theme";
import { FilmLook } from "./world";
import { RedChair } from "./character/Chair";
import { BodyPose, Face, View, YouV2 } from "./character/YouV2";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Thành phần HTML (chữ, lớp phủ) phải nằm ngoài <svg> */
export const overlay = <T extends object>(c: T) => Object.assign(c, { overlay: true });
const isOverlay = (c: React.ReactNode) =>
  React.isValidElement(c) && ([AbsoluteFill, YearTag, FilmLook, Slam].includes(c.type as never) || (c.type as { overlay?: boolean }).overlay === true);

export const Svg: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = "#000" }) => {
  const all = React.Children.toArray(children);
  return (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <filter id="dof" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="dofSoft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {all.filter((c) => !isOverlay(c))}
    </svg>
    {all.filter(isOverlay)}
  </AbsoluteFill>
  );
};


/* ---------- YOU V2 trong hook: tỉ lệ 0.75 để khớp bối cảnh ---------- */
export const K = 0.75;
/** YOU ngồi trên THE HOT SEAT (ghế + nhân vật cùng gốc toạ độ) */
export const Seat: React.FC<{ x: number; y?: number; heat?: 0 | 1 | 2 | 3; face: Face; pose?: BodyPose; tilt?: number; blink?: number; s?: number; talk?: boolean; pose2?: BodyPose; mix?: number }> = ({
  x,
  y = 830,
  heat = 0,
  face,
  pose = "seatForward",
  tilt = 0,
  blink = 0,
  s = K,
  talk,
  pose2,
  mix,
}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <RedChair heat={heat} frame={f} />
      <YouV2 face={face} pose={pose} headTilt={tilt} blink={blink} frame={f} talk={talk} pose2={pose2} mix={mix} />
    </g>
  );
};
/** YOU đứng */
export const Me: React.FC<{ x: number; y: number; face: Face; pose?: BodyPose; s?: number; flip?: boolean; blink?: number; tilt?: number; view?: View; era?: "1975" | "1990" | "2000" | "2007"; talk?: boolean; pose2?: BodyPose; mix?: number }> = ({
  x,
  y,
  face,
  pose = "stand",
  s = K,
  flip,
  blink = 0,
  tilt = 0,
  view = "front",
  era = "2000",
  talk,
  pose2,
  mix,
}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <YouV2 face={face} pose={pose} blink={blink} headTilt={tilt} frame={f} view={view} era={era} talk={talk} pose2={pose2} mix={mix} />
    </g>
  );
};

/** Chữ lớn đập xuống màn hình */
export const Slam: React.FC<{ text: string; at: number; color?: string; size?: number; y?: number; rot?: number }> = ({ text, at, color = C.red, size = 170, y = 0, rot = -4 }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const s = interpolate(f, [0, 5], [2.4, 1], { ...clamp, easing: EASE.out });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `translateY(${y}px)` }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: size,
          color,
          transform: `scale(${s}) rotate(${rot}deg)`,
          WebkitTextStroke: `8px ${C.ink}`,
          paintOrder: "stroke fill",
          opacity: interpolate(f, [0, 2], [0, 1], clamp),
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};


/* ---------- Công tắc phụ đề in trên hình ----------
 * Mặc định TẮT (video YouTube chính dùng file CC .srt). Bật cho Shorts/TikTok:
 *   npx remotion render src/index.ts Pilot out/x.mp4 --props='{"subs":true}'
 */
export const SubsContext = React.createContext(false);
export const useSubs = () => React.useContext(SubsContext);
/** Xuất riêng từng lớp âm để kiểm tra mix: --props='{"stem":"vo"}' (chỉ giọng) / '{"stem":"sfx"}' (chỉ SFX). */
export type Stem = "all" | "vo" | "sfx";
export const StemContext = React.createContext<Stem>("all");
export const withSubs = (Comp: React.FC) => {
  const Wrapped: React.FC<{ subs: boolean; stem?: Stem }> = ({ subs, stem }) => (
    <SubsContext.Provider value={subs}>
      <StemContext.Provider value={stem ?? "all"}>
        <Comp />
      </StemContext.Provider>
    </SubsContext.Provider>
  );
  return Wrapped;
};

/* ---------- Lắp ráp một chương: chuỗi cảnh + phụ đề + track SFX (+ giọng đọc) ---------- */
export type Line = [from: number, to: number, text: string, highlight?: string];

/** Thời gian giọng đọc của một chương — sinh tự động bởi tools/align_vo.py vào src/vo/timing.ts. */
export type Vo = {
  audio: string;                       // file trong public/
  frames: number;                      // độ dài chương sau khi khớp giọng
  anchors: [old: number, now: number][]; // frame cũ → frame mới (tuyến tính từng khúc)
  clips: [at: number, trim: number, dur: number][]; // đoạn audio: đặt tại `at`, bắt đầu từ `trim` trong file
  lines: [from: number, to: number][]; // thời gian phụ đề mới, cùng thứ tự LINES
};
const lerpMap = (pts: [number, number][], x: number, inv = false) => {
  const P = inv ? pts.map(([a, b]) => [b, a] as [number, number]) : pts;
  if (x <= P[0][0]) return P[0][1] + (x - P[0][0]) * ((P[1][1] - P[0][1]) / (P[1][0] - P[0][0]));
  for (let i = 1; i < P.length; i++) {
    if (x <= P[i][0]) return P[i - 1][1] + ((x - P[i - 1][0]) * (P[i][1] - P[i - 1][1])) / (P[i][0] - P[i - 1][0]);
  }
  const n = P.length - 1;
  return P[n][1] + (x - P[n][0]);
};
/** Cảnh được co giãn theo giọng: frame mới → frame cũ của shot (cho phép số lẻ → chuyển động mượt). */
const Remapped: React.FC<{ Shot: React.FC; start: number; oldStart: number; d: number; vo: Vo }> = ({ Shot, start, oldStart, d, vo }) => {
  const f = useCurrentFrame();
  const old = Math.min(Math.max(lerpMap(vo.anchors, start + f, true) - oldStart, 0), d - 1);
  return (
    <Freeze frame={old}>
      <Shot />
    </Freeze>
  );
};
export const VO_VOLUME = 1;

export const chapterFrames = (shots: [React.FC, number][], vo?: Vo) => vo?.frames ?? shots.reduce((a, [, d]) => a + d, 0);
export const ChapterTrack: React.FC<{ shots: [React.FC, number][]; lines: Line[]; sfx: Cue[]; vo?: Vo }> = ({ shots, lines, sfx, vo }) => {
  const subs = useSubs();
  const stem = React.useContext(StemContext);
  const map = (x: number) => (vo ? lerpMap(vo.anchors, x) : x);
  let at = 0;
  const shown: Line[] = vo ? lines.map(([, , t, h], i) => [vo.lines[i][0], vo.lines[i][1], t, h]) : lines;
  const cues: Cue[] = vo ? sfx.map(([f, n, v, note]) => [Math.round(map(f)), n, v, note] as Cue) : sfx;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {shots.map(([Shot, d], i) => {
        const oldStart = at;
        at += d;
        if (!vo) {
          return (
            <Sequence key={i} from={oldStart} durationInFrames={d}>
              <Shot />
            </Sequence>
          );
        }
        const start = Math.round(map(oldStart));
        const end = i === shots.length - 1 ? vo.frames : Math.round(map(at));
        if (end <= start) return null;
        return (
          <Sequence key={i} from={start} durationInFrames={end - start}>
            <Remapped Shot={Shot} start={start} oldStart={oldStart} d={d} vo={vo} />
          </Sequence>
        );
      })}
      {subs && shown.map(([from, to, text, hl], i) => (
        <Sequence key={`l${i}`} from={from} durationInFrames={Math.max(to - from, 1)}>
          <Subtitle text={text} highlight={hl} />
        </Sequence>
      ))}
      {stem !== "vo" && <SfxTrack cues={cues} speech={vo?.lines} />}
      {vo && stem !== "sfx" && vo.clips.map(([from, trim, dur], i) => (
        <Sequence key={`v${i}`} from={Math.round(from)} durationInFrames={Math.max(Math.round(dur), 1)} layout="none">
          <Audio src={staticFile(vo.audio)} trimBefore={Math.round(trim)} volume={VO_VOLUME} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
