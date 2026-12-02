import React, { useId } from "react";
import { C } from "./theme";

export type Expression =
  | "neutral"
  | "confident"
  | "smirk"
  | "holdLaugh"
  | "shocked"
  | "skeptical"
  | "sad";

export type Pose = "stand" | "push" | "pointCamera" | "armsCrossed" | "wave" | "holdPaper";

type Props = {
  expression?: Expression;
  pose?: Pose;
  /** 0..1 — chớp mắt */
  blink?: number;
  /** góc nghiêng đầu (độ) */
  headTilt?: number;
  /** nhịp thở / nhún (px) */
  bob?: number;
  /** hướng nhìn: -1 trái, 0 giữa, 1 phải */
  look?: number;
  seated?: boolean;
  scale?: number;
  /** vẽ bóng dưới chân */
  shadow?: boolean;
};

const INK = C.ink;
const SKIN = "#FFE6CC";
const SKIN_SH = "#F3C6A2";
const SUIT = "#2B3A67";
const SUIT_SH = "#1F2A4D";
const SUIT_HI = "#3B4F88";
const HAIR = "#2A2238";
const HAIR_HI = "#51467A";
const TIE = "#E63946";
const TIE_SH = "#B8232F";

/**
 * Linh vật "YOU" v2 — tỉ lệ chibi (đầu ≈ 1/2 chiều cao).
 * Dấu hiệu riêng: tóc vuốt keo dựng ngược, CÀ VẠT ĐỎ SIÊU DÀI (chạm gối), lông mày tự tin.
 * Gốc toạ độ (0,0) = điểm giữa hai bàn chân. Giữ nguyên API của bản cũ.
 */
export const You: React.FC<Props> = ({
  expression = "neutral",
  pose = "stand",
  blink = 0,
  headTilt = 0,
  bob = 0,
  look = 0,
  seated = false,
  scale = 1,
  shadow = true,
}) => {
  const uid = useId().replace(/:/g, "");
  const hipY = seated ? -120 : -95;
  const shoulderY = hipY - 125;
  const headCY = shoulderY - 92 + bob * 0.6;

  // ---------- tay (vai → khuỷu → bàn tay) ----------
  const sL: [number, number] = [-52, shoulderY + 26];
  const sR: [number, number] = [52, shoulderY + 26];
  const arms: Record<Pose, { l: [number, number][]; r: [number, number][] }> = {
    stand: { l: [sL, [-78, shoulderY + 70], [-70, shoulderY + 112]], r: [sR, [78, shoulderY + 70], [70, shoulderY + 112]] },
    push: { l: [sL, [-78, shoulderY + 70], [-70, shoulderY + 112]], r: [sR, [120, shoulderY + 50], [178, shoulderY + 44]] },
    pointCamera: { l: [sL, [-78, shoulderY + 70], [-70, shoulderY + 112]], r: [sR, [100, shoulderY + 64], [64, shoulderY + 30]] },
    armsCrossed: { l: [sL, [-40, shoulderY + 86], [40, shoulderY + 76]], r: [sR, [40, shoulderY + 96], [-38, shoulderY + 88]] },
    wave: { l: [sL, [-78, shoulderY + 70], [-70, shoulderY + 112]], r: [sR, [110, shoulderY - 6], [118, shoulderY - 70]] },
    holdPaper: { l: [sL, [-70, shoulderY + 50], [-42, shoulderY + 20]], r: [sR, [70, shoulderY + 50], [42, shoulderY + 20]] },
  };
  const a = arms[pose];
  const armPath = (p: [number, number][]) => `M${p[0][0]},${p[0][1]} Q${p[1][0]},${p[1][1]} ${p[2][0]},${p[2][1]}`;

  // ---------- mặt ----------
  const eyeY = headCY + 6;
  const ex = look * 9;
  const open = 1 - blink;
  const brow: [number, number] = {
    neutral: [0, 0],
    confident: [-8, -8],
    smirk: [6, -10],
    holdLaugh: [4, 4],
    shocked: [-18, -18],
    skeptical: [10, -18],
    sad: [12, 12],
  }[expression] as [number, number];

  const eye = (cx: number) => {
    if (expression === "holdLaugh") {
      const d = cx < 0 ? 1 : -1;
      return (
        <path
          d={`M${cx - 14 * d},${eyeY + 8} L${cx + 4 * d},${eyeY - 2} L${cx - 14 * d},${eyeY - 12}`}
          stroke={INK}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    }
    if (expression === "confident" || expression === "smirk") {
      // mắt "nửa vầng" tự mãn
      return (
        <g>
          <ellipse cx={cx + ex} cy={eyeY + 2} rx={12} ry={17 * open + 1} fill={INK} />
          <circle cx={cx + ex + 4} cy={eyeY + 2} r={3.5} fill="#fff" />
          <path d={`M${cx - 18},${eyeY - 12} L${cx + 18},${eyeY - 12}`} stroke={SKIN} strokeWidth={9} />
          <path d={`M${cx - 17},${eyeY - 8} L${cx + 17},${eyeY - 8}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    }
    const big = expression === "shocked";
    return (
      <g>
        <ellipse cx={cx + ex} cy={eyeY} rx={big ? 16 : 12} ry={(big ? 22 : 16) * open + 1} fill={INK} />
        {open > 0.5 && <circle cx={cx + ex + 4} cy={eyeY - 6} r={big ? 5 : 4} fill="#fff" />}
      </g>
    );
  };

  const mouth = (() => {
    const y = headCY + 48;
    switch (expression) {
      case "confident":
        return <path d={`M-20,${y - 4} Q0,${y + 16} 22,${y - 6}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
      case "smirk":
        return <path d={`M-10,${y + 4} Q12,${y + 8} 26,${y - 10}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
      case "holdLaugh":
        return <path d={`M-18,${y} Q-9,${y + 9} 0,${y} Q9,${y + 9} 18,${y}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
      case "shocked":
        return <ellipse cx={0} cy={y + 6} rx={14} ry={19} fill="#7A2230" stroke={INK} strokeWidth={5} />;
      case "skeptical":
        return <path d={`M-16,${y + 6} L18,${y}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "sad":
        return <path d={`M-18,${y + 10} Q0,${y - 6} 18,${y + 10}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
      default:
        return <path d={`M-14,${y + 2} L14,${y + 2}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    }
  })();

  const blush = expression === "holdLaugh" || expression === "confident";

  return (
    <g transform={`scale(${scale}) translate(0, ${bob})`}>
      <defs>
        <clipPath id={`head${uid}`}>
          <ellipse cx={0} cy={headCY} rx={110} ry={102} />
        </clipPath>
        <clipPath id={`body${uid}`}>
          <path d={`M-58,${shoulderY + 6} Q-70,${hipY - 30} -48,${hipY + 8} L48,${hipY + 8} Q70,${hipY - 30} 58,${shoulderY + 6} Q0,${shoulderY - 14} -58,${shoulderY + 6} Z`} />
        </clipPath>
      </defs>

      {shadow && <ellipse cx={seated ? -40 : 0} cy={4} rx={110} ry={16} fill="#000" opacity={0.18} />}

      {/* ---- chân ---- */}
      {seated ? (
        <g>
          <path d={`M-26,${hipY} Q-30,${hipY + 16} -86,${hipY + 18} L-86,-6`} stroke={SUIT} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M24,${hipY} Q28,${hipY + 16} -24,${hipY + 18} L-24,-6`} stroke={SUIT_SH} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          <path d={`M-24,${hipY} L-30,-10`} stroke={SUIT} strokeWidth={28} strokeLinecap="round" />
          <path d={`M24,${hipY} L30,-10`} stroke={SUIT_SH} strokeWidth={28} strokeLinecap="round" />
        </g>
      )}
      {/* giày bóng */}
      {(seated ? [-98, -36] : [-38, 38]).map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={-4} rx={30} ry={13} fill={INK} />
          <ellipse cx={x - 8} cy={-9} rx={10} ry={4} fill="#5B5670" />
        </g>
      ))}

      {/* ---- thân: vest + đổ bóng ---- */}
      <path
        d={`M-58,${shoulderY + 6} Q-70,${hipY - 30} -48,${hipY + 8} L48,${hipY + 8} Q70,${hipY - 30} 58,${shoulderY + 6} Q0,${shoulderY - 14} -58,${shoulderY + 6} Z`}
        fill={SUIT}
      />
      <g clipPath={`url(#body${uid})`}>
        <rect x={18} y={shoulderY - 20} width={80} height={200} fill={SUIT_SH} />
        <rect x={-50} y={shoulderY} width={14} height={120} rx={7} fill={SUIT_HI} opacity={0.8} />
      </g>
      <path
        d={`M-58,${shoulderY + 6} Q-70,${hipY - 30} -48,${hipY + 8} L48,${hipY + 8} Q70,${hipY - 30} 58,${shoulderY + 6} Q0,${shoulderY - 14} -58,${shoulderY + 6} Z`}
        fill="none"
        stroke={INK}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      {/* ve áo + sơ mi */}
      <path d={`M-30,${shoulderY - 2} L0,${shoulderY + 70} L30,${shoulderY - 2} Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M-30,${shoulderY - 2} L-6,${shoulderY + 64} L-36,${shoulderY + 30} Z`} fill={SUIT_HI} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M30,${shoulderY - 2} L6,${shoulderY + 64} L36,${shoulderY + 30} Z`} fill={SUIT_SH} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* nút áo */}
      <circle cx={0} cy={hipY - 28} r={5} fill={INK} />

      {/* ---- CÀ VẠT ĐỎ SIÊU DÀI (dấu hiệu nhận diện) ---- */}
      <path d={`M-11,${shoulderY + 2} L11,${shoulderY + 2} L7,${shoulderY + 18} L-7,${shoulderY + 18} Z`} fill={TIE} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path
        d={`M-7,${shoulderY + 17} L7,${shoulderY + 17} L16,${hipY + 40} L0,${hipY + 62} L-16,${hipY + 40} Z`}
        fill={TIE}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <path d={`M3,${shoulderY + 20} L11,${hipY + 38} L2,${hipY + 50} Z`} fill={TIE_SH} />
      <path d={`M-4,${shoulderY + 28} L-9,${hipY + 30}`} stroke="#FF7B86" strokeWidth={4} strokeLinecap="round" />

      {/* ---- tay ---- */}
      {[a.l, a.r].map((p, i) => (
        <g key={i}>
          <path d={armPath(p)} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d={armPath(p)} stroke={i === 0 ? SUIT : SUIT_SH} strokeWidth={20} fill="none" strokeLinecap="round" />
          <circle cx={p[2][0]} cy={p[2][1]} r={17} fill={SKIN} stroke={INK} strokeWidth={6} />
          <path d={`M${p[2][0] - 12},${p[2][1] - 12} q-4,6 2,10`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} />
        </g>
      ))}

      {/* ---- đầu ---- */}
      <g transform={`rotate(${headTilt}, 0, ${headCY + 80})`}>
        {/* tai */}
        <ellipse cx={-108} cy={headCY + 14} rx={18} ry={24} fill={SKIN} stroke={INK} strokeWidth={6} />
        <ellipse cx={108} cy={headCY + 14} rx={18} ry={24} fill={SKIN_SH} stroke={INK} strokeWidth={6} />
        {/* khuôn mặt + đổ bóng cel */}
        <ellipse cx={0} cy={headCY} rx={110} ry={102} fill={SKIN} />
        <g clipPath={`url(#head${uid})`}>
          <ellipse cx={46} cy={headCY + 40} rx={110} ry={102} fill={SKIN_SH} opacity={0.55} />
          <ellipse cx={-6} cy={headCY + 12} rx={100} ry={92} fill={SKIN} />
        </g>
        <ellipse cx={0} cy={headCY} rx={110} ry={102} fill="none" stroke={INK} strokeWidth={8} />
        {/* tóc vuốt keo dựng ngược */}
        <path
          d={`M-104,${headCY - 20}
              Q-112,${headCY - 92} -40,${headCY - 104}
              Q-10,${headCY - 170} 70,${headCY - 150}
              Q40,${headCY - 132} 52,${headCY - 112}
              Q104,${headCY - 92} 106,${headCY - 26}
              Q86,${headCY - 62} 40,${headCY - 66}
              Q-20,${headCY - 76} -60,${headCY - 54}
              Q-92,${headCY - 44} -104,${headCY - 20} Z`}
          fill={HAIR}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <path d={`M-30,${headCY - 104} Q10,${headCY - 150} 56,${headCY - 146}`} stroke={HAIR_HI} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M-70,${headCY - 70} Q-40,${headCY - 90} 0,${headCY - 92}`} stroke={HAIR_HI} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* ánh sáng trên trán */}
        <path d={`M-78,${headCY - 20} Q-80,${headCY - 44} -62,${headCY - 54}`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75} />

        {/* lông mày dày */}
        <path d={`M-62,${eyeY - 34 + brow[0]} Q-42,${eyeY - 44 + brow[0] * 0.6} -18,${eyeY - 38 + brow[0] * 0.3}`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d={`M18,${eyeY - 38 + brow[1] * 0.3} Q42,${eyeY - 44 + brow[1] * 0.6} 62,${eyeY - 34 + brow[1]}`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
        {eye(-38)}
        {eye(38)}
        {/* mũi */}
        <path d={`M-4,${headCY + 24} Q6,${headCY + 30} -2,${headCY + 34}`} stroke={SKIN_SH} strokeWidth={5} fill="none" strokeLinecap="round" />
        {blush && (
          <g opacity={0.75}>
            <ellipse cx={-62} cy={headCY + 38} rx={18} ry={11} fill={C.blush} />
            <ellipse cx={62} cy={headCY + 38} rx={18} ry={11} fill={C.blush} />
          </g>
        )}
        {mouth}
      </g>
    </g>
  );
};
