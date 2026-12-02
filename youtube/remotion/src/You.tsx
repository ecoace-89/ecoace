import React from "react";
import { C } from "./theme";

export type Expression =
  | "neutral"
  | "confident"
  | "smirk"
  | "holdLaugh"
  | "shocked"
  | "skeptical"
  | "sad";

export type Pose = "stand" | "push" | "pointCamera" | "armsCrossed" | "wave";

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
};

const INK = C.ink;
const LIMB = 14;

/**
 * Linh vật "YOU": đầu tròn kem, thân người que,
 * sơ mi trắng + vest navy + CÀ VẠT ĐỎ (dấu nhận diện của kênh).
 * Gốc toạ độ (0,0) = điểm giữa hai bàn chân.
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
}) => {
  const hipY = seated ? -140 : -170;
  const shoulderY = hipY - 135;
  const neckY = shoulderY - 6;
  const headCY = neckY - 96 + bob * 0.5;

  // ----- tay -----
  const arms: Record<Pose, { l: [number, number][]; r: [number, number][] }> = {
    stand: { l: [[-46, shoulderY + 14], [-70, shoulderY + 85], [-62, shoulderY + 150]], r: [[46, shoulderY + 14], [70, shoulderY + 85], [62, shoulderY + 150]] },
    push: { l: [[-46, shoulderY + 14], [-70, shoulderY + 85], [-62, shoulderY + 150]], r: [[46, shoulderY + 14], [120, shoulderY + 60], [200, shoulderY + 62]] },
    pointCamera: { l: [[-46, shoulderY + 14], [-70, shoulderY + 85], [-62, shoulderY + 150]], r: [[46, shoulderY + 14], [96, shoulderY + 70], [70, shoulderY + 10]] },
    armsCrossed: { l: [[-46, shoulderY + 14], [-40, shoulderY + 80], [40, shoulderY + 70]], r: [[46, shoulderY + 14], [40, shoulderY + 90], [-40, shoulderY + 84]] },
    wave: { l: [[-46, shoulderY + 14], [-70, shoulderY + 85], [-62, shoulderY + 150]], r: [[46, shoulderY + 14], [110, shoulderY - 20], [120, shoulderY - 100]] },
  };
  const a = arms[pose];
  const path = (p: [number, number][]) => `M${p[0][0]},${p[0][1]} Q${p[1][0]},${p[1][1]} ${p[2][0]},${p[2][1]}`;

  // ----- chân -----
  const legs = seated
    ? { l: `M-24,${hipY} Q-30,${hipY + 10} -90,${hipY + 10} L-90,0`, r: `M24,${hipY} Q30,${hipY + 10} -10,${hipY + 10} L-10,0` }
    : { l: `M-22,${hipY} L-40,0`, r: `M22,${hipY} L40,0` };

  // ----- mặt -----
  const eyeY = headCY - 6;
  const ex = look * 8;
  const eyeH = 18 * (1 - blink) + 2;
  const brow = {
    neutral: [0, 0],
    confident: [-6, -6],
    smirk: [-4, 6],
    holdLaugh: [4, 4],
    shocked: [-14, -14],
    skeptical: [8, -16],
    sad: [10, 10],
  }[expression];

  const mouth = (() => {
    const y = headCY + 34;
    switch (expression) {
      case "confident":
        return <path d={`M-22,${y - 4} Q0,${y + 16} 22,${y - 4}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
      case "smirk":
        return <path d={`M-16,${y + 2} Q8,${y + 8} 24,${y - 8}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
      case "holdLaugh":
        return (
          <g>
            <circle cx={-48} cy={y - 10} r={18} fill={C.blush} opacity={0.8} />
            <circle cx={48} cy={y - 10} r={18} fill={C.blush} opacity={0.8} />
            <path d={`M-16,${y - 2} Q-8,${y + 6} 0,${y - 2} Q8,${y + 6} 16,${y - 2}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      case "shocked":
        return <ellipse cx={0} cy={y + 4} rx={13} ry={17} fill={INK} />;
      case "skeptical":
        return <path d={`M-18,${y + 4} L18,${y}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "sad":
        return <path d={`M-18,${y + 8} Q0,${y - 8} 18,${y + 8}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
      default:
        return <path d={`M-16,${y} L16,${y}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    }
  })();

  return (
    <g transform={`scale(${scale}) translate(0, ${bob})`}>
      {/* chân */}
      <path d={legs.l} stroke={INK} strokeWidth={LIMB} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={legs.r} stroke={INK} strokeWidth={LIMB} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* giày */}
      <ellipse cx={seated ? -100 : -50} cy={0} rx={22} ry={9} fill={INK} />
      <ellipse cx={seated ? -20 : 50} cy={0} rx={22} ry={9} fill={INK} />

      {/* thân: vest navy */}
      <path
        d={`M-50,${shoulderY} Q-58,${hipY - 40} -40,${hipY + 6} L40,${hipY + 6} Q58,${hipY - 40} 50,${shoulderY} Z`}
        fill={C.navy}
        stroke={INK}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* sơ mi trắng */}
      <path d={`M-20,${shoulderY} L0,${hipY - 20} L20,${shoulderY} Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* cà vạt đỏ */}
      <path d={`M-8,${shoulderY + 4} L8,${shoulderY + 4} L5,${shoulderY + 16} Z`} fill={C.red} stroke={INK} strokeWidth={3} />
      <path
        d={`M-6,${shoulderY + 15} L6,${shoulderY + 15} L13,${hipY - 40} L0,${hipY - 24} L-13,${hipY - 40} Z`}
        fill={C.red}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />

      {/* tay */}
      <path d={path(a.l)} stroke={INK} strokeWidth={LIMB} fill="none" strokeLinecap="round" />
      <path d={path(a.r)} stroke={INK} strokeWidth={LIMB} fill="none" strokeLinecap="round" />
      <circle cx={a.l[2][0]} cy={a.l[2][1]} r={11} fill={C.skin} stroke={INK} strokeWidth={5} />
      <circle cx={a.r[2][0]} cy={a.r[2][1]} r={11} fill={C.skin} stroke={INK} strokeWidth={5} />

      {/* đầu */}
      <g transform={`rotate(${headTilt}, 0, ${headCY + 60})`}>
        <circle cx={0} cy={headCY} r={94} fill={C.skin} stroke={INK} strokeWidth={7} />
        {/* tóc chải */}
        <path d={`M-76,${headCY - 52} Q-24,${headCY - 124} 70,${headCY - 62} Q12,${headCY - 84} -76,${headCY - 52} Z`} fill={INK} />
        {/* mắt */}
        {expression === "holdLaugh" ? (
          <g>
            <path d={`M-38,${eyeY + 4} L-24,${eyeY - 6} L-38,${eyeY - 14}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M38,${eyeY + 4} L24,${eyeY - 6} L38,${eyeY - 14}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : (<>
        <ellipse cx={-26 + ex} cy={eyeY} rx={expression === "shocked" ? 11 : 8} ry={expression === "shocked" ? eyeH * 0.75 + 6 : eyeH / 2} fill={INK} />
        <ellipse cx={26 + ex} cy={eyeY} rx={expression === "shocked" ? 11 : 8} ry={expression === "shocked" ? eyeH * 0.75 + 6 : eyeH / 2} fill={INK} />
        </>)}
        {/* lông mày */}
        <path d={`M-42,${eyeY - 26 + brow[0]} L-12,${eyeY - 30 + brow[0] * 0.4}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d={`M12,${eyeY - 30 + brow[1] * 0.4} L42,${eyeY - 26 + brow[1]}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {mouth}
      </g>
    </g>
  );
};
