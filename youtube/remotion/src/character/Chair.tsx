/**
 * THE HOT SEAT — chiếc ghế da đỏ, "nhân vật thứ hai" của kênh.
 * heat: 0 bình thường · 1 ấm (hơi bốc) · 2 nóng (khói, đỏ cam) · 3 cháy (lửa + nứt)
 * Gốc toạ độ = điểm giữa chân đế trên sàn (trùng gốc của YOU khi ngồi).
 */
import React from "react";
import { C } from "../theme";
import { INK } from "./parts";

const HEAT = [
  { base: "#C8323C", dark: "#8E1F28", hi: "#E8616A" },
  { base: "#D23A35", dark: "#981F22", hi: "#F07465" },
  { base: "#E2502C", dark: "#A42A18", hi: "#FF8A55" },
  { base: "#2E2626", dark: "#191414", hi: "#4A3B3B" },
];

const Flame: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => {
  const w = Math.sin(t * 0.5 + x) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0,0 Q-34,-40 ${-6 + w},-110 Q8,-70 20,-90 Q42,-40 0,0 Z`} fill="#FF7A1A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M2,-6 Q-14,-30 ${2 + w * 0.6},-66 Q16,-40 2,-6 Z`} fill="#FFD84A" />
    </g>
  );
};

export const RedChair: React.FC<{ heat?: 0 | 1 | 2 | 3; frame?: number; s?: number }> = ({ heat = 0, frame = 0, s = 1 }) => {
  const c = HEAT[heat];
  return (
    <g transform={`scale(${s})`}>
      {/* chân đế xoay 5 cánh */}
      <path d="M-150,-14 L150,-14" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d="M-90,-6 L-40,-40 M90,-6 L40,-40" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      {[-150, -60, 60, 150].map((x) => (
        <circle key={x} cx={x} cy={-6} r={10} fill="#444" stroke={INK} strokeWidth={4} />
      ))}
      <rect x={-12} y={-150} width={24} height={112} fill="#555" stroke={INK} strokeWidth={5} />

      {/* lưng ghế cao */}
      <path d="M-150,-200 Q-170,-520 -110,-560 Q0,-600 110,-560 Q170,-520 150,-200 Z" fill={c.base} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M40,-570 Q150,-540 145,-210 L95,-210 Q110,-500 30,-560 Z" fill={c.dark} opacity={0.55} />
      <path d="M-120,-500 Q-125,-420 -118,-300" stroke={c.hi} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* nút bọc da (chesterfield) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = -84 + col * 56 + (row % 2) * 28 - 14;
        const y = -490 + row * 90;
        return (
          <g key={i}>
            <path d={`M${x},${y} l-24,40 M${x},${y} l24,40`} stroke={c.dark} strokeWidth={3} opacity={0.6} />
            <circle cx={x} cy={y} r={6} fill={c.dark} stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}

      {/* đệm ngồi */}
      <path d="M-185,-240 Q-190,-150 -165,-140 L165,-140 Q190,-150 185,-240 Q0,-262 -185,-240 Z" fill={c.base} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-170,-160 L170,-160" stroke={c.dark} strokeWidth={6} opacity={0.6} />
      {/* tay vịn */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <rect x={d === -1 ? -215 : 165} y={-330} width={50} height={190} rx={22} fill={c.base} stroke={INK} strokeWidth={8} />
          <rect x={d === -1 ? -205 : 175} y={-322} width={30} height={14} rx={7} fill={c.hi} opacity={0.8} />
          {/* đinh tán vàng */}
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} cx={d === -1 ? -190 : 190} cy={-290 + k * 38} r={4} fill="#F6C445" stroke={INK} strokeWidth={2} />
          ))}
        </g>
      ))}

      {/* nhiệt: hơi, khói, lửa, vết nứt */}
      {heat >= 1 &&
        [-80, 0, 80].map((x, i) => {
          const t = (frame * 1.5 + i * 25) % 70;
          return (
            <path
              key={i}
              d={`M${x},${-590 - t} q16,-20 0,-40 q-16,-20 0,-40`}
              stroke={heat >= 2 ? "#777" : "#ddd"}
              strokeWidth={heat >= 2 ? 16 : 9}
              fill="none"
              strokeLinecap="round"
              opacity={0.85 * (1 - t / 70)}
            />
          );
        })}
      {heat >= 2 && <ellipse cx={0} cy={-380} rx={240} ry={260} fill="#FF6A2A" opacity={0.12} />}
      {heat === 3 && (
        <g>
          <path d="M-40,-560 L-10,-470 L-50,-400 L-20,-320" stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" />
          <path d="M60,-540 L80,-470 L50,-430" stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round" />
          {[-140, -70, 0, 70, 140].map((x, i) => (
            <Flame key={x} x={x} y={-560 + Math.abs(x) * 0.25} s={0.9 + (i % 2) * 0.3} t={frame + i * 7} />
          ))}
          <Flame x={-200} y={-320} s={0.7} t={frame + 3} />
          <Flame x={200} y={-320} s={0.7} t={frame + 11} />
        </g>
      )}
    </g>
  );
};

export const CHAIR_SEAT_Y = -245; // độ cao mặt đệm (để đặt hông nhân vật)
export const chairColors = HEAT;
export const HEAT_LABEL = ["0 · Bình tĩnh", "1 · Áp lực", "2 · Nóng", "3 · Bốc cháy"];
export const CHAIR_RED = C.red;
