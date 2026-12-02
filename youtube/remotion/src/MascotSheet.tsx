import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT, H, W } from "./theme";
import { Expression, Pose, You } from "./You";

const items: { e: Expression; p: Pose; label: string }[] = [
  { e: "neutral", p: "stand", label: "neutral" },
  { e: "confident", p: "wave", label: "confident" },
  { e: "smirk", p: "push", label: "smirk / push" },
  { e: "holdLaugh", p: "stand", label: "hold laugh" },
  { e: "shocked", p: "stand", label: "shocked" },
  { e: "skeptical", p: "pointCamera", label: "skeptical / point" },
  { e: "sad", p: "stand", label: "sad" },
  { e: "confident", p: "armsCrossed", label: "arms crossed" },
];

/** Bảng thiết kế nhân vật (model sheet) */
export const MascotSheet: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.cream }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <text x={60} y={90} fontFamily={FONT} fontWeight={900} fontSize={64} fill={C.ink}>
        "YOU" — model sheet
      </text>
      <text x={60} y={140} fontFamily={FONT} fontWeight={500} fontSize={30} fill="#555">
        The Hot Seat · linh vật cà vạt đỏ · vẽ 100% bằng code (SVG)
      </text>
      {items.map((it, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 260 + col * 460;
        const y = 560 + row * 470;
        return (
          <g key={i}>
            <g transform={`translate(${x} ${y})`}>
              <You expression={it.e} pose={it.p} scale={0.72} />
            </g>
            <text x={x} y={y + 40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.ink}>
              {it.label}
            </text>
          </g>
        );
      })}
      {/* bảng màu */}
      {[C.red, C.navy, C.skin, C.ink].map((c, i) => (
        <rect key={c} x={1500 + i * 90} y={60} width={70} height={70} rx={12} fill={c} stroke={C.ink} strokeWidth={4} />
      ))}
    </svg>
  </AbsoluteFill>
);
