/**
 * YOU V2 — semi-chibi (~3,4 đầu).
 *
 * CỐ ĐỊNH (không bao giờ đổi): dáng tóc vuốt keo, hình mặt, CÀ VẠT ĐỎ, độ dày nét, màu da.
 * THAY ĐỔI theo tập: era (trang phục thời đại), kính, đồng hồ, tóc mai.
 *
 * Cấu trúc lớp (tách riêng để dựng chuyển động):
 *   chân → thân (vest/áo/cà vạt) → tay sau → đầu (tóc, mặt, mày, mắt, miệng, ký hiệu) → tay trước → đồ cầm
 * Gốc (0,0) = giữa hai bàn chân trên sàn.
 */
import React, { useId } from "react";
import { C } from "../theme";
import { Brow, Brows, EyePair, Eyes, Hand, HandStyle, INK, LINE, Mouth, MouthShape, SKIN, SKIN_SH, Symbol, Symbols, talkMouth } from "./parts";

export type Era = "1975" | "1990" | "2000" | "2007";
export type BodyPose =
  | "stand"
  | "point"
  | "shrug"
  | "fistPump"
  | "seatLeanBack" // ngả lưng, tay sau gáy, chân bắt chéo
  | "seatForward" // nhoài người, tay chống cằm
  | "seatHeadHands" // ôm đầu
  | "seatRub" // xoa tay ranh mãnh
  | "seatSlump" // sụp xuống, úp tay lên mặt
  | "armsCrossed"
  | "holdPaper";

/** Góc nhìn: front = chính diện · threeQuarter = nghiêng ¾ (quay sang phải) · profile = nghiêng hẳn (quay sang phải). Lật trái bằng scale(-1,1). */
export type View = "front" | "threeQuarter" | "profile";

export type Face = { brow: Brow; eyes: Eyes; mouth: Mouth; symbols?: Symbol[]; look?: number; lookY?: number; pupil?: number };

type Props = {
  face: Face;
  pose?: BodyPose;
  era?: Era;
  blink?: number;
  headTilt?: number;
  frame?: number;
  scale?: number;
  shadow?: boolean;
  view?: View;
  /** đang nói: miệng mấp máy theo nhịp âm tiết */
  talk?: boolean;
  /** cử chỉ: trộn tay giữa `pose` và `pose2` theo `mix` 0..1 (cùng kiểu đứng/ngồi) */
  pose2?: BodyPose;
  mix?: number;
};

/* --------- trang phục theo thời đại (phần THAY ĐỔI) --------- */
const ERA = {
  "1975": { suit: "#8A5A32", suitSh: "#6B4224", suitHi: "#A9744A", shirt: "#FFF1C9", shoulder: 80, lapel: "wide", tieW: 1.6, sideburns: true, glasses: false, watch: false, pants: "#6B4224" },
  "1990": { suit: "#3C4A5E", suitSh: "#2A3546", suitHi: "#52627A", shirt: "#FFFFFF", shoulder: 96, lapel: "normal", tieW: 1.2, sideburns: false, glasses: false, watch: false, pants: "#2A3546" },
  "2000": { suit: "#2B3A67", suitSh: "#1F2A4D", suitHi: "#3B4F88", shirt: "#FFFFFF", shoulder: 88, lapel: "normal", tieW: 1.0, sideburns: false, glasses: false, watch: true, pants: "#1F2A4D" },
  "2007": { suit: "#33363F", suitSh: "#22242B", suitHi: "#474B57", shirt: "#E9F1FF", shoulder: 78, lapel: "slim", tieW: 0.7, sideburns: false, glasses: true, watch: true, pants: "#22242B" },
} as const;

const TIE = "#E63946";
const TIE_SH = "#B8232F";
const HAIR = "#2A2238";
const HAIR_HI = "#51467A";

type Pt = [number, number];
type Arm = { e: Pt; h: Pt; hand?: HandStyle; front?: boolean };

const isSeated = (p: BodyPose) => p.startsWith("seat");

export const YouV2: React.FC<Props> = ({ face, pose = "stand", era = "2000", blink = 0, headTilt = 0, frame = 0, scale = 1, shadow = true, view = "front", talk = false, pose2, mix = 0 }) => {
  const tq = view === "threeQuarter";
  const pf = view === "profile";
  const uid = useId().replace(/:/g, "");
  const E = ERA[era];
  const seated = isSeated(pose);

  // ---- khung xương ----
  const hipY = seated ? -250 : -215;
  const torso = 168;
  let shoulderY = hipY - torso;
  let headDrop = 0;
  let lean = 0; // xoay thân quanh hông (độ)
  if (pose === "seatForward") headDrop = 26;
  if (pose === "seatSlump") {
    headDrop = 46;
    lean = -4;
  }
  if (pose === "seatLeanBack") lean = 3;
  shoulderY += headDrop * 0.5;
  const headCY = shoulderY - 76 + headDrop * 0.5;
  // góc nghiêng: thân hẹp lại (vai xa bị che), chi tiết phía trước dồn sang phải
  const sw = E.shoulder * (pf ? 0.62 : tq ? 0.86 : 1);
  const sL: Pt = pf ? [-4, shoulderY + 24] : [-sw + (tq ? 22 : 10), shoulderY + 22];
  const sR: Pt = pf ? [8, shoulderY + 22] : [sw - 10, shoulderY + 22];
  const s = shoulderY;

  // ---- tay theo tư thế ----
  const A: Record<BodyPose, [Arm, Arm]> = {
    stand: [{ e: [-sw - 14, s + 100], h: [-sw - 6, s + 182] }, { e: [sw + 14, s + 100], h: [sw + 6, s + 182] }],
    point: [{ e: [-sw - 14, s + 100], h: [-sw - 6, s + 182] }, { e: [sw + 70, s + 40], h: [sw + 150, s + 6], hand: "point" }],
    shrug: [{ e: [-sw - 50, s + 70], h: [-sw - 96, s + 14], hand: "palmUp" }, { e: [sw + 50, s + 70], h: [sw + 96, s + 14], hand: "palmUp" }],
    fistPump: [{ e: [-sw - 40, s + 80], h: [-sw + 20, s + 150], hand: "fist" }, { e: [sw + 46, s - 10], h: [sw + 40, s - 110], hand: "fist" }],
    seatLeanBack: [{ e: [-sw - 70, s - 50], h: [-60, s - 120] }, { e: [sw + 70, s - 50], h: [60, s - 120] }],
    seatForward: [{ e: [-sw - 20, s + 100], h: [-sw + 10, s + 175] }, { e: [sw + 6, s + 130], h: [34, s - 4], hand: "fist", front: true }],
    seatHeadHands: [{ e: [-sw - 60, s - 10], h: [-92, s - 112], front: true }, { e: [sw + 60, s - 10], h: [92, s - 112], front: true }],
    seatRub: [{ e: [-sw - 6, s + 110], h: [-14, s + 92] }, { e: [sw + 6, s + 110], h: [14, s + 92] }],
    seatSlump: [{ e: [-sw + 10, s + 70], h: [-26, s - 44], front: true }, { e: [sw + 20, s + 120], h: [sw + 36, s + 200] }],
    armsCrossed: [{ e: [-sw + 4, s + 110], h: [46, s + 92], hand: "fist", front: true }, { e: [sw - 4, s + 100], h: [-44, s + 84], hand: "fist", front: true }],
    holdPaper: [{ e: [-sw - 20, s + 90], h: [-70, s + 60], hand: "fist", front: true }, { e: [sw + 20, s + 90], h: [70, s + 60], hand: "fist", front: true }],
  };
  if (pf) {
    // nghiêng hẳn: hai tay gần như chồng lên nhau, tay xa bị thân che
    A.stand = [{ e: [-6, s + 100], h: [8, s + 180] }, { e: [14, s + 104], h: [30, s + 182] }];
    A.point = [{ e: [-6, s + 100], h: [8, s + 180] }, { e: [80, s + 40], h: [160, s + 6], hand: "point" }];
    A.fistPump = [{ e: [-10, s + 96], h: [40, s + 150], hand: "fist" }, { e: [40, s - 10], h: [50, s - 110], hand: "fist" }];
    A.shrug = [{ e: [-40, s + 70], h: [-70, s + 14], hand: "palmUp" }, { e: [50, s + 70], h: [96, s + 14], hand: "palmUp" }];
  }
  const lerpArm = (a: Arm, b: Arm, m: number): Arm => ({
    e: [a.e[0] + (b.e[0] - a.e[0]) * m, a.e[1] + (b.e[1] - a.e[1]) * m],
    h: [a.h[0] + (b.h[0] - a.h[0]) * m, a.h[1] + (b.h[1] - a.h[1]) * m],
    hand: m < 0.5 ? a.hand : b.hand,
    front: m < 0.5 ? a.front : b.front,
  });
  const m = Math.max(0, Math.min(1, mix));
  const [aL, aR] = pose2 && m > 0 ? ([lerpArm(A[pose][0], A[pose2][0], m), lerpArm(A[pose][1], A[pose2][1], m)] as [Arm, Arm]) : A[pose];
  const mouth = talk ? talkMouth(face.mouth, frame) : face.mouth;
  // tay xa luôn nằm sau thân ở góc nghiêng hẳn
  if (pf) aL.front = false;

  const drawArm = (sh: Pt, a: Arm, sideShade: boolean, key: string) => {
    const ang = Math.atan2(a.h[1] - a.e[1], a.h[0] - a.e[0]);
    const d = `M${sh[0]},${sh[1]} Q${a.e[0]},${a.e[1]} ${a.h[0]},${a.h[1]}`;
    return (
      <g key={key}>
        <path d={d} stroke={INK} strokeWidth={32} fill="none" strokeLinecap="round" />
        <path d={d} stroke={sideShade ? E.suitSh : E.suit} strokeWidth={21} fill="none" strokeLinecap="round" />
        {E.watch && key === "L" && <circle cx={a.h[0] - Math.cos(ang) * 18} cy={a.h[1] - Math.sin(ang) * 18} r={9} fill="#D9D9D9" stroke={INK} strokeWidth={4} />}
        <Hand x={a.h[0]} y={a.h[1]} angle={ang} style={a.hand ?? "open"} />
      </g>
    );
  };

  // ---- chân ----
  const legs = (() => {
    if (pf && !seated) {
      return (
        <g>
          {[[-8, E.suitSh], [10, E.pants]].map(([x, fill]) => (
            <g key={x as number}>
              <path d={`M${x},${hipY} L${(x as number) + 2},-14`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
              <path d={`M${x},${hipY} L${(x as number) + 2},-14`} stroke={fill as string} strokeWidth={25} strokeLinecap="round" />
              <ellipse cx={(x as number) + 18} cy={-6} rx={36} ry={14} fill={INK} />
            </g>
          ))}
        </g>
      );
    }
    if (pf && seated) {
      // ngồi nghiêng: đùi nằm ngang về phía trước, cẳng chân thả xuống
      return (
        <g>
          {[[-6, E.suitSh, 0], [8, E.pants, 10]].map(([dx, fill, k]) => (
            <g key={k as number}>
              <path d={`M${dx},${hipY + 6} L${96 + (k as number)},${hipY + 14} L${100 + (k as number)},-16`} stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M${dx},${hipY + 6} L${96 + (k as number)},${hipY + 14} L${100 + (k as number)},-16`} stroke={fill as string} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx={118 + (k as number)} cy={-6} rx={36} ry={14} fill={INK} />
            </g>
          ))}
        </g>
      );
    }
    if (!seated) {
      return (
        <g>
          <path d={`M-30,${hipY} L-36,-14`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
          <path d={`M-30,${hipY} L-36,-14`} stroke={E.pants} strokeWidth={25} strokeLinecap="round" />
          <path d={`M30,${hipY} L36,-14`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
          <path d={`M30,${hipY} L36,-14`} stroke={E.suitSh} strokeWidth={25} strokeLinecap="round" />
          {[-44, 44].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={-6} rx={34} ry={14} fill={INK} />
              <ellipse cx={x - 10} cy={-11} rx={11} ry={4} fill="#5B5670" />
            </g>
          ))}
        </g>
      );
    }
    // Ngồi nhìn chính diện: đùi hướng về camera nên bị "rút ngắn" (foreshortening),
    // đầu gối to và nhô lên trước mép đệm, cẳng chân thả thẳng xuống sàn.
    const thigh = (d: number, fill: string) => (
      <g>
        <path d={`M${d * 30},${hipY - 6} L${d * 50},${hipY + 34}`} stroke={INK} strokeWidth={52} strokeLinecap="round" />
        <path d={`M${d * 30},${hipY - 6} L${d * 50},${hipY + 34}`} stroke={fill} strokeWidth={40} strokeLinecap="round" />
        <ellipse cx={d * 52} cy={hipY + 40} rx={27} ry={22} fill={fill} stroke={INK} strokeWidth={5} />
        <path d={`M${d * 52 - 12},${hipY + 30} q10,-6 20,0`} stroke={E.suitHi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
      </g>
    );
    const shin = (d: number, fill: string, footX: number) => (
      <g>
        <path d={`M${d * 52},${hipY + 50} L${footX},-16`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
        <path d={`M${d * 52},${hipY + 50} L${footX},-16`} stroke={fill} strokeWidth={25} strokeLinecap="round" />
        <ellipse cx={footX + d * 4} cy={-6} rx={36} ry={15} fill={INK} />
        <ellipse cx={footX + d * 4 - 10} cy={-11} rx={11} ry={4} fill="#5B5670" />
      </g>
    );
    if (pose === "seatLeanBack") {
      // bắt chéo: chân phải gác lên gối trái, cẳng chân phải thả chéo ra ngoài
      return (
        <g>
          {shin(-1, E.pants, -60)}
          {thigh(-1, E.pants)}
          <path d={`M30,${hipY - 4} Q10,${hipY + 18} -40,${hipY + 22}`} stroke={INK} strokeWidth={52} fill="none" strokeLinecap="round" />
          <path d={`M30,${hipY - 4} Q10,${hipY + 18} -40,${hipY + 22}`} stroke={E.suitSh} strokeWidth={40} fill="none" strokeLinecap="round" />
          <ellipse cx={-46} cy={hipY + 22} rx={28} ry={23} fill={E.suitSh} stroke={INK} strokeWidth={5} />
          <path d={`M-58,${hipY + 36} L-118,${hipY + 128}`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
          <path d={`M-58,${hipY + 36} L-118,${hipY + 128}`} stroke={E.suitSh} strokeWidth={25} strokeLinecap="round" />
          <ellipse cx={-132} cy={hipY + 138} rx={34} ry={14} fill={INK} transform={`rotate(-30 -132 ${hipY + 138})`} />
        </g>
      );
    }
    const spread = pose === "seatSlump" ? 1.25 : 1;
    return (
      <g>
        {shin(-1, E.pants, -56 * spread)}
        {shin(1, E.suitSh, 56 * spread)}
        {thigh(-1, E.pants)}
        {thigh(1, E.suitSh)}
      </g>
    );
  })();

  // ---- thân ----
  const torsoPath = `M${-sw},${s + 10} Q${-sw - 6},${s + 2} ${-sw + 14},${s - 4} Q0,${s - 16} ${sw - 14},${s - 4} Q${sw + 6},${s + 2} ${sw},${s + 10} L${sw - 26},${hipY + 10} L${-sw + 26},${hipY + 10} Z`;
  const lapelW = E.lapel === "wide" ? 54 : E.lapel === "slim" ? 26 : 38;
  const tw = E.tieW;

  const head = (
    <g transform={`rotate(${headTilt}, 0, ${headCY + 70})`}>
      <defs>
        <clipPath id={`h${uid}`}>
          <ellipse cx={0} cy={headCY} rx={86} ry={80} />
        </clipPath>
      </defs>
      {/* cổ */}
      <rect x={-18} y={headCY + 60} width={36} height={30} fill={SKIN_SH} stroke={INK} strokeWidth={5} />
      {/* tai */}
      {view === "front" && <ellipse cx={-85} cy={headCY + 8} rx={14} ry={19} fill={SKIN} stroke={INK} strokeWidth={LINE} />}
      {view === "front" && <ellipse cx={85} cy={headCY + 8} rx={14} ry={19} fill={SKIN_SH} stroke={INK} strokeWidth={LINE} />}
      {/* tai gần (¾): lấp ló sau mép trái của đầu */}
      {tq && <ellipse cx={-80} cy={headCY + 8} rx={14} ry={19} fill={SKIN} stroke={INK} strokeWidth={LINE} />}
      {/* mặt + đổ bóng cel */}
      <ellipse cx={0} cy={headCY} rx={86} ry={80} fill={SKIN} />
      <g clipPath={`url(#h${uid})`}>
        <ellipse cx={36} cy={headCY + 34} rx={86} ry={80} fill={SKIN_SH} opacity={0.5} />
        <ellipse cx={-6} cy={headCY + 10} rx={78} ry={72} fill={SKIN} />
      </g>
      <ellipse cx={0} cy={headCY} rx={86} ry={80} fill="none" stroke={INK} strokeWidth={LINE + 1} />
      {/* mũi nhô ra khỏi đường viền (vẽ đè lên viền, chỉ tô nét phía ngoài) */}
      {(tq || pf) && (
        <g>
          <path d={pf ? `M70,${headCY - 12} L84,${headCY - 10} Q114,${headCY + 14} 84,${headCY + 28} L70,${headCY + 28} Z` : `M68,${headCY} L82,${headCY} Q102,${headCY + 16} 80,${headCY + 28} L68,${headCY + 26} Z`} fill={SKIN} />
          <path d={pf ? `M84,${headCY - 10} Q114,${headCY + 14} 84,${headCY + 28}` : `M82,${headCY} Q102,${headCY + 16} 80,${headCY + 28}`} fill="none" stroke={INK} strokeWidth={LINE + 1} strokeLinecap="round" />
        </g>
      )}
      {/* tai ở góc nghiêng hẳn: nằm giữa đầu, tô sẫm + xoắn trong để không nhầm với mắt */}
      {pf && (
        <g>
          <path d={`M-22,${headCY - 6} Q-50,${headCY - 10} -48,${headCY + 14} Q-46,${headCY + 38} -22,${headCY + 32}`} fill={SKIN_SH} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d={`M-28,${headCY + 4} Q-40,${headCY + 6} -36,${headCY + 18}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      )}
      {/* tóc gáy (sau đầu) ở góc nghiêng */}
      {(tq || pf) && (
        <path
          d={pf
            ? `M-84,${headCY + 26} Q-100,${headCY - 60} -24,${headCY - 86} L16,${headCY - 66} Q-30,${headCY - 54} -40,${headCY - 10} Q-44,${headCY + 30} -84,${headCY + 26} Z`
            : `M-86,${headCY + 10} Q-96,${headCY - 60} -40,${headCY - 82} L-10,${headCY - 62} Q-56,${headCY - 46} -66,${headCY - 6} Q-72,${headCY + 18} -86,${headCY + 10} Z`}
          fill={HAIR}
          stroke={INK}
          strokeWidth={LINE}
          strokeLinejoin="round"
        />
      )}
      {/* tóc mai thập niên 70 */}
      {E.sideburns && (
        <g fill={HAIR} stroke={INK} strokeWidth={4}>
          <path d={`M-84,${headCY - 20} L-70,${headCY - 22} L-66,${headCY + 34} L-80,${headCY + 30} Z`} />
          <path d={`M84,${headCY - 20} L70,${headCY - 22} L66,${headCY + 34} L80,${headCY + 30} Z`} />
        </g>
      )}
      {/* TÓC VUỐT KEO — cố định (dời về phía trước ở góc nghiêng) */}
      <g transform={`translate(${pf ? 18 : tq ? 10 : 0} 0)`}>
      <path
        d={`M-82,${headCY - 14}
            Q-90,${headCY - 74} -32,${headCY - 84}
            Q-8,${headCY - 136} 58,${headCY - 120}
            Q32,${headCY - 106} 42,${headCY - 90}
            Q84,${headCY - 74} 84,${headCY - 20}
            Q68,${headCY - 50} 32,${headCY - 54}
            Q-16,${headCY - 62} -48,${headCY - 44}
            Q-74,${headCY - 36} -82,${headCY - 14} Z`}
        fill={HAIR}
        stroke={INK}
        strokeWidth={LINE}
        strokeLinejoin="round"
      />
      <path d={`M-24,${headCY - 84} Q8,${headCY - 120} 46,${headCY - 117}`} stroke={HAIR_HI} strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      <path d={`M-62,${headCY - 30} Q-64,${headCY - 46} -50,${headCY - 54}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={pf ? 0 : 0.7} />
      {/* các bộ phận ghép — ¾: dồn về phía trước + nén ngang; nghiêng hẳn: chỉ còn 1 mắt, 1 mày, nửa miệng */}
      <defs>
        <clipPath id={`pf${uid}`}>
          <rect x={6} y={-120} width={120} height={240} />
        </clipPath>
      </defs>
      <g transform={`translate(0 ${headCY})`}>
        <g transform={pf ? "translate(36 0)" : tq ? "translate(24 0) scale(0.8 1)" : undefined} clipPath={pf ? `url(#pf${uid})` : undefined}>
          <Symbols list={(face.symbols ?? []).filter((x) => x === "fear" || x === "blush")} frame={frame} />
          <EyePair type={face.eyes} look={face.look} lookY={face.lookY} pupil={face.pupil} blink={blink} />
          <Brows type={face.brow} />
          {!pf && <path d="M-3,18 Q6,24 -1,28" stroke={SKIN_SH} strokeWidth={5} fill="none" strokeLinecap="round" />}
          {!pf && <MouthShape type={mouth} />}
        </g>
        {pf && (
          <g transform="translate(58 0) scale(0.55 1)">
            <MouthShape type={mouth} />
          </g>
        )}
        {E.glasses && pf && (
          <g fill="none" stroke={INK} strokeWidth={5}>
            <rect x={44} y={-22} width={34} height={36} rx={8} />
            <line x1={44} y1={-8} x2={-6} y2={-2} />
          </g>
        )}
        {E.glasses && !pf && (
          <g fill="none" stroke={INK} strokeWidth={5} transform={tq ? "translate(24 0) scale(0.8 1)" : undefined}>
            <rect x={-58} y={-22} width={46} height={36} rx={8} />
            <rect x={12} y={-22} width={46} height={36} rx={8} />
            <line x1={-12} y1={-8} x2={12} y2={-8} />
            <rect x={-54} y={-18} width={14} height={6} rx={3} fill="#fff" stroke="none" opacity={0.6} />
          </g>
        )}
        <Symbols list={(face.symbols ?? []).filter((x) => x !== "fear" && x !== "blush")} frame={frame} />
      </g>
    </g>
  );

  return (
    <g transform={`scale(${scale})`}>
      {shadow && <ellipse cx={0} cy={2} rx={seated ? 0 : 110} ry={14} fill="#000" opacity={0.18} />}
      {legs}
      <g transform={`rotate(${lean}, 0, ${hipY})`}>
        {/* tay sau (vẽ trước thân) */}
        {!aL.front && pose === "seatLeanBack" && drawArm(sL, aL, false, "L")}
        {!aR.front && pose === "seatLeanBack" && drawArm(sR, aR, true, "R")}
        {/* thân vest */}
        <path d={torsoPath} fill={E.suit} stroke={INK} strokeWidth={LINE + 1} strokeLinejoin="round" />
        <path d={`M${sw * 0.25},${s - 8} Q${sw},${s} ${sw - 26},${hipY + 10} L${sw * 0.2},${hipY + 10} Z`} fill={E.suitSh} opacity={0.8} />
        <rect x={-sw + 18} y={s + 20} width={12} height={torso - 50} rx={6} fill={E.suitHi} opacity={0.7} />
        {/* sơ mi + ve áo (dời sang phải + nén ngang ở góc nghiêng) */}
        <g transform={pf ? `translate(${sw - 14} 0) scale(0.42 1)` : tq ? `translate(${sw * 0.28} 0) scale(0.84 1)` : undefined}>
        <path d={`M-30,${s - 8} L0,${s + 90} L30,${s - 8} Z`} fill={E.shirt} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M-30,${s - 8} L-4,${s + 86} L${-30 - lapelW},${s + 46} Z`} fill={E.suitHi} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={`M30,${s - 8} L4,${s + 86} L${30 + lapelW},${s + 46} Z`} fill={E.suitSh} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <circle cx={0} cy={hipY - 30} r={5} fill={INK} />
        {/* CÀ VẠT ĐỎ SIÊU DÀI — cố định, chỉ đổi bản rộng theo thời đại */}
        <path d={`M${-11 * tw},${s - 4} L${11 * tw},${s - 4} L${7 * tw},${s + 14} L${-7 * tw},${s + 14} Z`} fill={TIE} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path
          d={`M${-7 * tw},${s + 13} L${7 * tw},${s + 13} L${16 * tw},${hipY + 34} L0,${hipY + 58} L${-16 * tw},${hipY + 34} Z`}
          fill={TIE}
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path d={`M${3 * tw},${s + 16} L${11 * tw},${hipY + 32} L${2 * tw},${hipY + 46} Z`} fill={TIE_SH} />
        </g>
        {/* tay sau thường */}
        {!aL.front && pose !== "seatLeanBack" && drawArm(sL, aL, false, "L")}
        {!aR.front && pose !== "seatLeanBack" && drawArm(sR, aR, true, "R")}
        {head}
        {/* tay trước mặt */}
        {aL.front && drawArm(sL, aL, false, "L")}
        {aR.front && drawArm(sR, aR, true, "R")}
      </g>
    </g>
  );
};

/** 8 biểu cảm theo VÒNG CẢM XÚC của mỗi tập */
export type Beat = { id: string; label: string; pose: BodyPose; face: Face; heat: 0 | 1 | 2 | 3; seated: boolean };
export const BEATS: Beat[] = [
  { id: "hook", label: "1 · Hook: Bạn là CEO", pose: "seatLeanBack", face: { brow: "smug", eyes: "halfLid", mouth: "smirk" }, heat: 0, seated: true },
  { id: "info", label: "2 · Thông tin mới", pose: "seatForward", face: { brow: "skeptical", eyes: "squint", mouth: "flat" }, heat: 0, seated: true },
  { id: "decide", label: "3 · Quyết định ⭐", pose: "seatHeadHands", face: { brow: "worried", eyes: "wide", mouth: "wavy", symbols: ["sweat"], look: -1, pupil: 0.8 }, heat: 2, seated: true },
  { id: "tempt", label: "4 · Cám dỗ", pose: "seatRub", face: { brow: "smug", eyes: "dollar", mouth: "grin", symbols: ["sparkle"] }, heat: 1, seated: true },
  { id: "fallout", label: "5 · Hậu quả", pose: "seatSlump", face: { brow: "worried", eyes: "wide", mouth: "o", symbols: ["fear", "sweat"], pupil: 0.5 }, heat: 3, seated: true },
  { id: "twist", label: "6 · Plot twist", pose: "point", face: { brow: "angry", eyes: "normal", mouth: "shout", symbols: ["vein"], pupil: 1.2 }, heat: 0, seated: false },
  { id: "cta", label: "7 · Kêu gọi comment", pose: "shrug", face: { brow: "skeptical", eyes: "normal", mouth: "smirk", look: 1, pupil: 1.1 }, heat: 0, seated: false },
  { id: "win", label: "8 · Đắc thắng", pose: "fistPump", face: { brow: "smug", eyes: "happy", mouth: "grin", symbols: ["blush", "sparkle"] }, heat: 0, seated: false },
];

export const ERA_LABEL: Record<Era, string> = { "1975": "1975 · ve to, tóc mai", "1990": "1990 · vai độn", "2000": "2000 · chuẩn", "2007": "2007 · slim, kính, đồng hồ" };
export const TIE_RED = C.red;
