/**
 * THUMBNAIL A/B — 1280×720. Nguyên tắc:
 *  - 1 cảm xúc mạnh trên mặt YOU + chiếc ghế đỏ (thương hiệu kênh) + ≤ 3 từ chữ to.
 *  - Né góc dưới-phải (YouTube che bằng thời lượng video).
 *  - Không dùng logo/thương hiệu thật — chỉ con số và màu sắc.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { RedChair } from "./character/Chair";
import { Face, YouV2 } from "./character/YouV2";
import { C, FONT } from "./theme";

const TW = 1280;
const TH = 720;

const Big: React.FC<{ x: number; y: number; size: number; fill?: string; rot?: number; anchor?: "start" | "middle" | "end"; children: React.ReactNode }> = ({
  x,
  y,
  size,
  fill = "#fff",
  rot = 0,
  anchor = "start",
  children,
}) => (
  <text
    x={x}
    y={y}
    transform={`rotate(${rot} ${x} ${y})`}
    textAnchor={anchor}
    fontFamily={FONT}
    fontWeight={900}
    fontSize={size}
    letterSpacing={-size * 0.02}
    fill={fill}
    stroke={C.ink}
    strokeWidth={size * 0.16}
    strokeLinejoin="round"
    paintOrder="stroke"
  >
    {children}
  </text>
);

const Glow: React.FC<{ id: string; c1: string; c2: string; cx?: string; cy?: string }> = ({ id, c1, c2, cx = "50%", cy = "50%" }) => (
  <defs>
    <radialGradient id={id} cx={cx} cy={cy} r="75%">
      <stop offset="0%" stopColor={c1} />
      <stop offset="100%" stopColor={c2} />
    </radialGradient>
  </defs>
);

/** Phong bì tiền đề nghị — không logo */
const Offer: React.FC<{ x: number; y: number; s?: number; r?: number; label?: string }> = ({ x, y, s = 1, r = 0, label = "$50M" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-76} width={240} height={152} rx={12} fill={C.envelope} stroke={C.ink} strokeWidth={8} />
    <path d="M-120,-70 L0,14 L120,-70" stroke={C.ink} strokeWidth={7} fill="none" strokeLinejoin="round" />
    <rect x={-92} y={18} width={184} height={50} rx={8} fill="#2E7D32" stroke={C.ink} strokeWidth={5} />
    <text x={0} y={56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">
      {label}
    </text>
  </g>
);

const Grade: React.FC<{ v?: number }> = ({ v = 0.45 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,${v}) 100%)`, pointerEvents: "none" }} />
);

const Frame: React.FC<{ children: React.ReactNode; v?: number }> = ({ children, v }) => (
  <AbsoluteFill style={{ backgroundColor: "#111" }}>
    <svg width={TW} height={TH} viewBox={`0 0 ${TW} ${TH}`}>
      {children}
    </svg>
    <Grade v={v} />
  </AbsoluteFill>
);

const smug: Face = { brow: "smug", eyes: "halfLid", mouth: "smirk", symbols: ["sparkle"] };
const panic: Face = { brow: "worried", eyes: "wide", mouth: "o", symbols: ["fear", "sweat"], pupil: 0.5 };
const facepalm: Face = { brow: "worried", eyes: "wide", mouth: "wavy", symbols: ["sweat"], look: -1, pupil: 0.7 };
const shout: Face = { brow: "angry", eyes: "normal", mouth: "shout", symbols: ["vein"], pupil: 1.2 };

/* T1 · CHIA ĐÔI TRƯỚC/SAU: tự mãn năm 2000 ↔ ghế cháy năm 2010 */
export const ThumbSplit: React.FC = () => (
  <Frame v={0.35}>
    <Glow id="t1a" c1="#FFE29A" c2="#F29E4C" cx="30%" cy="40%" />
    <Glow id="t1b" c1="#B8321E" c2="#2A0C0E" cx="70%" cy="55%" />
    <rect width={TW} height={TH} fill="url(#t1a)" />
    <path d={`M700,0 L${TW},0 L${TW},${TH} L540,${TH} Z`} fill="url(#t1b)" />
    {/* trái: 2000 */}
    <g transform="translate(300 1110) scale(1.32)">
      <RedChair heat={0} />
      <YouV2 face={smug} pose="seatLeanBack" frame={6} />
    </g>
    {/* phải: 2010 */}
    <g transform="translate(960 1110) scale(1.32)">
      <RedChair heat={3} frame={14} />
      <YouV2 face={panic} pose="seatSlump" frame={6} />
    </g>
    {/* đường chia */}
    <path d={`M700,0 L540,${TH}`} stroke="#fff" strokeWidth={22} />
    <path d={`M700,0 L540,${TH}`} stroke={C.ink} strokeWidth={8} />
    <Big x={40} y={680} size={72} fill="#fff">
      2000
    </Big>
    <Big x={640} y={680} size={72} fill="#FFB199">
      2010
    </Big>
    <Big x={640} y={150} size={136} anchor="middle" fill="#FFD84A" rot={-4}>
      $50M? NO.
    </Big>
  </Frame>
);

/* T2 · CẬN GHẾ CHÁY + ÔM ĐẦU + câu hỏi */
export const ThumbBurn: React.FC = () => (
  <Frame v={0.5}>
    <Glow id="t2" c1="#FF7A2A" c2="#1A0A0A" cx="66%" cy="45%" />
    <rect width={TW} height={TH} fill="url(#t2)" />
    {/* tàn lửa */}
    {Array.from({ length: 26 }).map((_, i) => (
      <circle key={i} cx={560 + ((i * 137) % 700)} cy={40 + ((i * 89) % 520)} r={3 + (i % 3) * 2} fill={i % 2 ? "#FFD84A" : "#FF8A3A"} opacity={0.8} />
    ))}
    <g transform="translate(860 1120) scale(1.62)">
      <RedChair heat={3} frame={20} />
      <YouV2 face={facepalm} pose="seatHeadHands" frame={6} />
    </g>
    <Offer x={190} y={590} s={0.95} r={-12} />
    <Big x={44} y={190} size={150} fill="#fff">
      WRONG
    </Big>
    <Big x={44} y={350} size={150} fill={C.red}>
      CALL?
    </Big>
  </Frame>
);

/* T3 · GÓC ¾ QUÁT VÀO LỜI ĐỀ NGHỊ — mời người xem quyết định */
export const ThumbDare: React.FC = () => (
  <Frame v={0.4}>
    <Glow id="t3" c1="#3B4F88" c2="#0F1426" cx="35%" cy="40%" />
    <rect width={TW} height={TH} fill="url(#t3)" />
    {/* ghế cháy ở hậu cảnh, mờ */}
    <g transform="translate(250 760) scale(0.95)" opacity={0.85} filter="url(#blur3)">
      <RedChair heat={3} frame={8} />
    </g>
    <defs>
      <filter id="blur3">
        <feGaussianBlur stdDeviation={5} />
      </filter>
      <radialGradient id="spot3" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE29A" stopOpacity={0.55} />
        <stop offset="100%" stopColor="#FFE29A" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={1010} cy={330} rx={300} ry={260} fill="url(#spot3)" />
    <g transform="translate(470 1130) scale(1.55)">
      <YouV2 face={shout} pose="point" view="threeQuarter" frame={6} />
    </g>
    <Offer x={1010} y={330} s={1.35} r={8} />
    <Big x={40} y={130} size={120} fill="#fff">
      WOULD
    </Big>
    <Big x={40} y={258} size={120} fill="#FFD84A">
      YOU?
    </Big>
  </Frame>
);

/* T4 · TỐI GIẢN: ghế cháy to giữa khung, YOU nghiêng bỏ đi */
export const ThumbWalk: React.FC = () => (
  <Frame v={0.55}>
    <Glow id="t4" c1="#D4471F" c2="#120707" cx="36%" cy="50%" />
    <rect width={TW} height={TH} fill="url(#t4)" />
    <ellipse cx={460} cy={700} rx={420} ry={60} fill="#FF6A2A" opacity={0.18} />
    <g transform="translate(440 790) scale(1.2)">
      <RedChair heat={3} frame={30} />
    </g>
    <g transform="translate(1010 1080) scale(1.3)">
      <YouV2 face={{ brow: "worried", eyes: "normal", mouth: "wavy", symbols: ["sweat"], pupil: 0.9 }} pose="stand" view="profile" frame={6} />
    </g>
    <Big x={1240} y={130} size={118} anchor="end" fill="#FFD84A">
      $50M
    </Big>
    <Big x={1240} y={250} size={100} anchor="end" fill="#fff">
      MISTAKE
    </Big>
  </Frame>
);

export const THUMB_W = TW;
export const THUMB_H = TH;
