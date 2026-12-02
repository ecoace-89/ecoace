/**
 * THƯ VIỆN GHÉP BỘ PHẬN KHUÔN MẶT — YOU V2
 * 6 lông mày × 6 mắt × 8 miệng × ký hiệu manga → hàng trăm biểu cảm, cùng một "khuôn".
 * Mọi toạ độ tính từ TÂM ĐẦU (0,0). Đầu: rx 86, ry 80.
 */
import React from "react";
import { C } from "../theme";

export const INK = C.ink;
export const LINE = 6; // độ dày nét chuẩn — KHÔNG đổi giữa các tập
export const SKIN = "#FFE6CC";
export const SKIN_SH = "#F3C6A2";

export type Brow = "neutral" | "raised" | "angry" | "worried" | "skeptical" | "smug";
export type Eyes = "normal" | "wide" | "squint" | "happy" | "halfLid" | "dollar";
export type Mouth = "flat" | "smile" | "grin" | "smirk" | "o" | "frown" | "wavy" | "shout" | "puff";
export type Symbol = "sweat" | "vein" | "fear" | "sparkle" | "blush" | "steam" | "tears";

export const BROWS: Brow[] = ["neutral", "raised", "angry", "worried", "skeptical", "smug"];
export const EYES: Eyes[] = ["normal", "wide", "squint", "happy", "halfLid", "dollar"];
export const MOUTHS: Mouth[] = ["flat", "smile", "grin", "smirk", "o", "frown", "wavy", "shout"];

/* ---------------- LÔNG MÀY (mang ~70% cảm xúc) ---------------- */
// [y đầu trong, y đầu ngoài, độ cong] cho mày TRÁI; mày phải đối xứng (trừ skeptical/smug)
const BROW_SHAPE: Record<Brow, { l: [number, number, number]; r: [number, number, number] }> = {
  neutral: { l: [-44, -46, -4], r: [-44, -46, -4] },
  raised: { l: [-62, -58, -12], r: [-62, -58, -12] },
  angry: { l: [-28, -56, 2], r: [-28, -56, 2] },
  worried: { l: [-60, -34, -4], r: [-60, -34, -4] },
  skeptical: { l: [-34, -36, 0], r: [-64, -58, -12] },
  smug: { l: [-36, -44, -2], r: [-40, -50, -6] },
};

export const Brows: React.FC<{ type: Brow; lift?: number }> = ({ type, lift = 0 }) => {
  const s = BROW_SHAPE[type];
  const one = (side: -1 | 1, [yi, yo, c]: [number, number, number]) => {
    const xi = 14 * side;
    const xo = 58 * side;
    return (
      <path
        d={`M${xi},${yi - lift} Q${(xi + xo) / 2},${(yi + yo) / 2 + c - lift} ${xo},${yo - lift}`}
        stroke={INK}
        strokeWidth={13}
        fill="none"
        strokeLinecap="round"
      />
    );
  };
  return (
    <g>
      {one(-1, s.l)}
      {one(1, s.r)}
    </g>
  );
};

/* ---------------- MẮT (đồng tử co giãn được) ---------------- */
export const EyePair: React.FC<{ type: Eyes; look?: number; lookY?: number; pupil?: number; blink?: number }> = ({
  type,
  look = 0,
  lookY = 0,
  pupil = 1,
  blink = 0,
}) => {
  const one = (cx: number) => {
    const px = cx + look * 6;
    const py = -2 + lookY * 5;
    if (blink > 0.6 || type === "squint") {
      return <path d={`M${cx - 16},${-2} Q${cx},${type === "squint" ? -8 : 4} ${cx + 16},${-2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    }
    if (type === "happy") {
      return <path d={`M${cx - 16},${2} Q${cx},${-18} ${cx + 16},${2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    }
    const big = type === "wide";
    const rx = big ? 19 : 15;
    const ry = big ? 23 : 18;
    return (
      <g>
        <ellipse cx={cx} cy={-2} rx={rx} ry={ry} fill="#fff" stroke={INK} strokeWidth={5} />
        {type === "dollar" ? (
          <text x={cx} y={9} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={30} fill={C.green} stroke={INK} strokeWidth={1.5}>
            $
          </text>
        ) : (
          <g>
            <circle cx={px} cy={py} r={(big ? 5 : 9) * pupil} fill={INK} />
            <circle cx={px + 3} cy={py - 4} r={big ? 2 : 3} fill="#fff" />
          </g>
        )}
        {type === "halfLid" && (
          <g>
            <path d={`M${cx - rx - 3},${-2} L${cx - rx - 3},${-ry - 6} L${cx + rx + 3},${-ry - 6} L${cx + rx + 3},${-2} Z`} fill={SKIN} />
            <line x1={cx - rx} y1={-2} x2={cx + rx} y2={-2} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </g>
        )}
      </g>
    );
  };
  return (
    <g>
      {one(-34)}
      {one(34)}
    </g>
  );
};

/* ---------------- KHẨU HÌNH KHI NÓI ---------------- */
/** Độ mở miệng 0..1 khi nhân vật đang nói — đổi mỗi 3 frame (≈ nhịp âm tiết ở 150 từ/phút), chuỗi không đều cho tự nhiên */
export const talkOpen = (frame: number) => [0, 1, 0.6, 0.1, 0.9, 0.4, 0, 0.8][Math.floor(Math.max(0, frame) / 3) % 8];
/** Miệng YOU khi nói: luân phiên miệng gốc ↔ "o" ↔ "shout" theo talkOpen */
export const talkMouth = (base: Mouth, frame: number): Mouth => {
  const o = talkOpen(frame);
  return o > 0.7 ? "shout" : o > 0.3 ? "o" : base;
};

/* ---------------- MIỆNG ---------------- */
export const MouthShape: React.FC<{ type: Mouth }> = ({ type }) => {
  const y = 42;
  const st = { stroke: INK, strokeWidth: LINE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (type) {
    case "smile":
      return <path d={`M-22,${y - 6} Q0,${y + 14} 22,${y - 6}`} fill="none" {...st} />;
    case "grin":
      return (
        <g>
          <path d={`M-30,${y - 8} L30,${y - 8} Q26,${y + 26} 0,${y + 26} Q-26,${y + 26} -30,${y - 8} Z`} fill="#7A2230" {...st} />
          <path d={`M-27,${y - 7} L27,${y - 7} L25,${y + 3} L-25,${y + 3} Z`} fill="#fff" />
        </g>
      );
    case "smirk":
      return <path d={`M-14,${y + 4} Q10,${y + 8} 28,${y - 12}`} fill="none" {...st} />;
    case "o":
      return <ellipse cx={0} cy={y + 6} rx={15} ry={20} fill="#7A2230" {...st} />;
    case "frown":
      return <path d={`M-20,${y + 10} Q0,${y - 8} 20,${y + 10}`} fill="none" {...st} />;
    case "wavy":
      return <path d={`M-24,${y + 2} q6,-8 12,0 t12,0 t12,0 t12,0`} fill="none" {...st} />;
    case "shout":
      return (
        <g>
          <path d={`M-30,${y - 10} L30,${y - 10} L20,${y + 34} L-20,${y + 34} Z`} fill="#7A2230" {...st} />
          <ellipse cx={0} cy={y + 24} rx={13} ry={8} fill="#E5707E" />
        </g>
      );
    case "puff":
      // mím môi nhịn cười: miệng mím chặt + hai má phồng
      return (
        <g>
          <path d={`M-58,${y - 22} Q-74,${y} -54,${y + 18}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d={`M58,${y - 22} Q74,${y} 54,${y + 18}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <ellipse cx={-48} cy={y - 2} rx={18} ry={12} fill={C.blush} opacity={0.85} />
          <ellipse cx={48} cy={y - 2} rx={18} ry={12} fill={C.blush} opacity={0.85} />
          <path d={`M-14,${y} q4,-6 7,0 t7,0 t7,0 t7,0`} fill="none" {...st} />
        </g>
      );
    default:
      return <path d={`M-16,${y + 2} L16,${y + 2}`} fill="none" {...st} />;
  }
};

/* ---------------- KÝ HIỆU MANGA ---------------- */
export const Symbols: React.FC<{ list: Symbol[]; frame?: number }> = ({ list, frame = 0 }) => (
  <g>
    {list.includes("fear") && (
      <g opacity={0.85}>
        {[-50, -30, -10, 10, 30, 50].map((x, i) => (
          <line key={i} x1={x} y1={-74 + (i % 2) * 6} x2={x} y2={-30 + (i % 2) * 8} stroke="#5B7BD5" strokeWidth={6} strokeLinecap="round" />
        ))}
      </g>
    )}
    {list.includes("blush") && (
      <g opacity={0.8}>
        <ellipse cx={-56} cy={26} rx={17} ry={10} fill={C.blush} />
        <ellipse cx={56} cy={26} rx={17} ry={10} fill={C.blush} />
      </g>
    )}
    {list.includes("sweat") &&
      [0, 1, 2].map((i) => {
        const dy = ((frame * 2 + i * 14) % 40) * (frame ? 1 : 0);
        return (
          <path
            key={i}
            d={`M${92 + i * 16},${-40 + i * 22 + dy} q-10,16 0,22 q10,-6 0,-22 Z`}
            fill="#8FD3FF"
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        );
      })}
    {list.includes("tears") && (
      <g>
        {/* nước mắt rưng rưng: viền long lanh + giọt lăn */}
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 16},14 Q${d * 34},22 ${d * 52},14`} stroke="#8FD3FF" strokeWidth={6} fill="none" strokeLinecap="round" />
            <path
              d={`M${d * 54},${16 + ((frame * 1.5) % 30)} q-7,12 0,17 q7,-5 0,-17 Z`}
              fill="#8FD3FF"
              stroke={INK}
              strokeWidth={3}
              opacity={frame ? 1 - ((frame * 1.5) % 30) / 30 : 1}
            />
          </g>
        ))}
      </g>
    )}
    {list.includes("vein") && (
      <g transform="translate(52 -60)" stroke={C.red} strokeWidth={6} strokeLinecap="round" fill="none">
        <path d="M-14,-4 Q-4,-4 -4,-14" />
        <path d="M14,-4 Q4,-4 4,-14" />
        <path d="M-14,4 Q-4,4 -4,14" />
        <path d="M14,4 Q4,4 4,14" />
      </g>
    )}
    {list.includes("sparkle") && (
      <g fill="#FFD84A" stroke={INK} strokeWidth={3}>
        <path d="M-104,-50 l6,-16 l6,16 l16,6 l-16,6 l-6,16 l-6,-16 l-16,-6 Z" />
        <path d="M108,-70 l4,-10 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 Z" />
      </g>
    )}
    {list.includes("steam") &&
      [-1, 1].map((d) => (
        <path key={d} d={`M${d * 80},${-90} q${d * 14},-18 0,-34 q${-d * 14},-16 0,-32`} stroke="#ccc" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9} />
      ))}
  </g>
);

/* ---------------- BÀN TAY 3–4 NGÓN ---------------- */
export type HandStyle = "open" | "fist" | "point" | "palmUp";
export const Hand: React.FC<{ x: number; y: number; angle: number; style?: HandStyle; s?: number }> = ({ x, y, angle, style = "open", s = 1 }) => {
  const deg = (angle * 180) / Math.PI;
  const finger = (rot: number, len: number, key: number) => (
    <g key={key} transform={`rotate(${rot})`}>
      <rect x={6} y={-6} width={len} height={12} rx={6} fill={SKIN} stroke={INK} strokeWidth={4.5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg}) scale(${s})`}>
      {style === "open" && [finger(-34, 20, 1), finger(-8, 24, 2), finger(18, 22, 3)]}
      {style === "palmUp" && [finger(-50, 20, 1), finger(-75, 22, 2), finger(-100, 20, 3)]}
      {style === "point" && finger(-4, 34, 1)}
      {/* ngón cái */}
      {style !== "fist" && (
        <g transform="rotate(-80)">
          <rect x={4} y={-6} width={16} height={12} rx={6} fill={SKIN} stroke={INK} strokeWidth={4.5} />
        </g>
      )}
      <circle r={17} fill={SKIN} stroke={INK} strokeWidth={5} />
      {style === "fist" && <path d="M2,-12 L2,12 M10,-10 L10,10" stroke={SKIN_SH} strokeWidth={4} />}
    </g>
  );
};
