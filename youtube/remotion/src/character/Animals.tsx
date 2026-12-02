/** Ẩn dụ động vật dùng xuyên suốt: VOI đeo cà vạt đỏ = bạn (gã khổng lồ) · KIẾN đeo ba lô phong bì đỏ = startup */
import React from "react";
import { C } from "../theme";

/** Chú voi (= bạn, đeo cà vạt đỏ) — quay mặt sang trái */
export const Elephant: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
  const sway = Math.sin(f * 0.08) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={340} ry={26} fill="#000" opacity={0.18} />
      {[[-200, "#8D9AB8"], [130, "#8D9AB8"]].map(([lx, c]) => (
        <rect key={lx as number} x={lx as number} y={-230} width={86} height={230} rx={26} fill={c as string} stroke={C.ink} strokeWidth={8} />
      ))}
      <path d="M300,-380 Q350,-360 340,-300" stroke={C.ink} strokeWidth={10} fill="none" strokeLinecap="round" />
      <ellipse cx={20} cy={-360} rx={320} ry={220} fill="#A7B4D0" stroke={C.ink} strokeWidth={9} />
      <path d="M100,-560 Q300,-520 320,-360 Q300,-200 140,-160" fill="#93A1C2" opacity={0.5} />
      {[[-110, "#A7B4D0"], [220, "#A7B4D0"]].map(([lx, c]) => (
        <rect key={lx as number} x={lx as number} y={-210} width={92} height={210} rx={26} fill={c as string} stroke={C.ink} strokeWidth={8} />
      ))}
      {/* tai */}
      <path d="M-170,-560 Q-40,-600 -40,-420 Q-40,-260 -170,-280 Q-230,-300 -220,-420 Z" fill="#C3CCE0" stroke={C.ink} strokeWidth={8} />
      {/* đầu + vòi */}
      <circle cx={-280} cy={-450} r={150} fill="#A7B4D0" stroke={C.ink} strokeWidth={9} />
      <path d={`M-390,-400 Q-470,-300 ${-450 + sway},-170 Q${-440 + sway},-120 ${-490 + sway},-120`} stroke={C.ink} strokeWidth={72} fill="none" strokeLinecap="round" />
      <path d={`M-390,-400 Q-470,-300 ${-450 + sway},-170 Q${-440 + sway},-120 ${-490 + sway},-120`} stroke="#A7B4D0" strokeWidth={56} fill="none" strokeLinecap="round" />
      <path d="M-360,-370 Q-400,-330 -420,-350" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" />
      <ellipse cx={-320} cy={-480} rx={14} ry={18} fill={C.ink} />
      <path d="M-350,-520 L-290,-506" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      <path d="M-260,-400 Q-230,-380 -200,-400" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* cà vạt đỏ thương hiệu */}
      <path d="M-170,-330 L-130,-330 L-120,-200 L-150,-170 L-180,-200 Z" fill={C.red} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** Chú kiến (= startup phong bì đỏ) — quay mặt sang phải */
export const Ant: React.FC<{ x: number; y: number; s?: number; f: number; look?: number; sweat?: boolean }> = ({ x, y, s = 1, f, look = -1, sweat }) => {
  const leg = Math.sin(f * 0.6) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={90} ry={10} fill="#000" opacity={0.18} />
      {[-30, -2, 26].map((lx, i) => (
        <g key={i} stroke={C.ink} strokeWidth={6} strokeLinecap="round" fill="none">
          <path d={`M${lx},-52 L${lx - 16 + (i % 2 ? leg : -leg)},-22 L${lx - 26},0`} />
          <path d={`M${lx + 6},-52 L${lx + 22 - (i % 2 ? leg : -leg)},-22 L${lx + 30},0`} />
        </g>
      ))}
      <ellipse cx={-62} cy={-56} rx={48} ry={36} fill="#4A3434" stroke={C.ink} strokeWidth={6} />
      {/* ba lô phong bì đỏ */}
      <g transform="translate(-72 -98) rotate(-14)">
        <rect x={-30} y={-20} width={60} height={40} rx={4} fill={C.envelope} stroke={C.ink} strokeWidth={5} />
        <path d="M-30,-18 L0,4 L30,-18" stroke={C.ink} strokeWidth={4} fill="none" />
      </g>
      <ellipse cx={0} cy={-58} rx={28} ry={22} fill="#5A3E3E" stroke={C.ink} strokeWidth={6} />
      <circle cx={52} cy={-80} r={36} fill="#5A3E3E" stroke={C.ink} strokeWidth={6} />
      <path d="M58,-112 Q60,-150 86,-160 M70,-110 Q84,-140 112,-142" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
      <circle cx={62} cy={-86} r={14} fill="#fff" stroke={C.ink} strokeWidth={4} />
      <circle cx={64 + look * -3} cy={-90} r={6} fill={C.ink} />
      <path d="M58,-62 Q68,-56 78,-64" stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
      {sweat && <path d={`M96,${-110 + ((f * 2) % 20)} q-8,12 0,17 q8,-5 0,-17 Z`} fill="#8FD3FF" stroke={C.ink} strokeWidth={3} />}
    </g>
  );
};

