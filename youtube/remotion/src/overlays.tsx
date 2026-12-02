/** Lớp chữ (HTML) + đạo cụ dùng chung cho mọi chương */
import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE } from "./camera";
import { YearTag } from "./kit";
import { C, FONT } from "./theme";
import { rnd, Storefront } from "./world";
import { clamp, overlay } from "./stage";

export const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
export const GOLD = "#F6C445";
export const GOLD_D = "#C98E1C";
/** Xanh "dịch vụ online của bạn" (phong bì xanh, Total Access) */
export const BLUE = "#2F6FD6";
export const PAL = ["#2F5DA8", "#E63946", "#3BA55C", "#F4A261", "#6C4AB6", "#2A9D8F", "#E9C46A"];

/* ======================= ĐẠO CỤ ======================= */

/** Hộp băng video nằm ngang (gáy hộp) — màu chung chung */
export const VhsBox: React.FC<{ x: number; y: number; w?: number; h?: number; c: string; i: number }> = ({ x, y, w = 120, h = 64, c, i }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} rx={5} fill={c} stroke={C.ink} strokeWidth={5} />
    <rect x={w * 0.12} y={h * 0.22} width={w * 0.56} height={h * 0.56} rx={4} fill="#FFF7E6" stroke={C.ink} strokeWidth={3} />
    <rect x={w * 0.18} y={h * 0.36} width={w * (0.2 + rnd(i, 9) * 0.25)} height={6} fill={C.ink} opacity={0.6} />
    <rect x={w * 0.18} y={h * 0.54} width={w * 0.3} height={5} fill={C.ink} opacity={0.35} />
    <rect x={w * 0.76} y={0} width={w * 0.1} height={h} fill="#000" opacity={0.15} />
  </g>
);

export const Coin: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 26, spin = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(0.12, Math.abs(spin))} 1)`}>
    <circle r={r} fill={GOLD} stroke={C.ink} strokeWidth={r * 0.18} />
    <circle r={r * 0.68} fill="none" stroke={GOLD_D} strokeWidth={r * 0.12} />
    <text y={r * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r} fill={GOLD_D}>
      $
    </text>
  </g>
);

/** Tia sáng vàng xoay chậm sau lưng chủ thể */
export const Rays: React.FC<{ cx: number; cy: number; n?: number; len?: number; op?: number; rot?: number; color?: string }> = ({ cx, cy, n = 14, len = 1400, op = 0.18, rot = 0, color = "#FFE29A" }) => (
  <g transform={`translate(${cx} ${cy}) rotate(${rot})`} opacity={op}>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2;
      const b = a + Math.PI / n / 1.4;
      return <polygon key={i} points={`0,0 ${Math.cos(a) * len},${Math.sin(a) * len} ${Math.cos(b) * len},${Math.sin(b) * len}`} fill={color} />;
    })}
  </g>
);

/* ======================= LỚP CHỮ (HTML) ======================= */

export const ChapterCard = overlay(({ num, title, at = 10, out = 100 }: { num: number; title: string; at?: number; out?: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 13 } });
  const o = interpolate(f, [out, out + 10], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 90, opacity: o }}>
      <div style={{ transform: `translateX(${(1 - p) * -700}px) rotate(-3deg)` }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.ink, background: GOLD, display: "inline-block", padding: "4px 18px", border: `5px solid ${C.ink}`, borderRadius: 10 }}>
          CHAPTER {num}
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 1, color: "#fff", WebkitTextStroke: `10px ${C.ink}`, paintOrder: "stroke fill", marginTop: 10 }}>{title}</div>
      </div>
    </AbsoluteFill>
  );
});

/** Thẻ tên kiểu game đối kháng */
export const NameTag = overlay(({ name, sub, at = 6 }: { name: string; sub: string; at?: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", paddingLeft: 70, paddingBottom: 190 }}>
      <div style={{ transform: `translateX(${(1 - p) * -900}px) skewX(-10deg)` }}>
        <div style={{ background: C.ink, padding: "10px 36px 14px", border: `6px solid ${GOLD}`, display: "inline-block" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 92, color: GOLD, lineHeight: 1 }}>{name}</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: "#fff", marginTop: 6 }}>{sub}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
});

/** Ô số liệu góc trái trên */
export const Counter = overlay(({ value, label, sub, at = 0 }: { value: string; label: string; sub?: string; at?: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ alignItems: "flex-start", padding: "44px 60px" }}>
      <div style={{ transform: `scale(${p}) rotate(-2deg)`, transformOrigin: "left top", background: "#FFF7E6", border: `7px solid ${C.ink}`, borderRadius: 22, padding: "2px 30px 8px" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 96, color: C.ink, lineHeight: 1.05 }}>
          {value} <span style={{ fontSize: 46 }}>{label}</span>
        </div>
        {sub && <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: "#8A6A3A" }}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
});

/** Năm xuất hiện trễ (YearTag chỉ animate khi mount) */
export const LateYear = overlay(({ year, at }: { year: string; at: number }) => (
  <Sequence from={at}>
    <YearTag year={year} />
  </Sequence>
));

/** Hiệu ứng tua ngược băng VHS: nhiễu ngang + OSD + năm cuộn ngược */
export const Rewind = overlay(({ from, to, dur }: { from: number; to: number; dur: number }) => {
  const f = useCurrentFrame();
  if (f > dur) return null;
  const year = Math.round(interpolate(f, [2, dur - 4], [from, to], clamp));
  const fade = interpolate(f, [dur - 4, dur], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <AbsoluteFill style={{ background: "rgba(20,18,40,0.55)" }} />
      {Array.from({ length: 9 }).map((_, i) => {
        const y = (rnd(i + f * 3, 2) * 1080) | 0;
        return <div key={i} style={{ position: "absolute", left: 0, top: y, width: "100%", height: 3 + rnd(i, f) * 14, background: "rgba(255,255,255,0.55)", transform: `translateX(${(rnd(i, f + 1) - 0.5) * 80}px)` }} />;
      })}
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 5px)" }} />
      <div style={{ position: "absolute", left: 70, top: 56, fontFamily: MONO, fontWeight: 800, fontSize: 64, color: "#fff", textShadow: "4px 0 #E63946, -4px 0 #3BA5FF" }}>◀◀ REWIND</div>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 260, color: "#fff", textShadow: "8px 0 #E63946, -8px 0 #3BA5FF", transform: `translateX(${Math.sin(f * 3) * 8}px)` }}>{year}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
});

/** Dấu mộc cao su đập xuống */
export const Stamp = overlay(({ text, at, color = C.red, rot = -12, size = 230 }: { text: string; at: number; color?: string; rot?: number; size?: number }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const s = interpolate(f, [0, 4], [3, 1], { ...clamp, easing: EASE.in });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          transform: `scale(${s}) rotate(${rot}deg)`,
          opacity: interpolate(f, [0, 2], [0, 0.92], clamp),
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: size,
          color,
          border: `18px solid ${color}`,
          borderRadius: 30,
          padding: "0 50px",
          letterSpacing: 10,
          background: "rgba(255,247,230,0.92)",
          boxShadow: "0 10px 0 rgba(0,0,0,0.35)",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
});

export const Pill = overlay(({ text, x, y, at = 0, bg = C.ink, color = "#fff", size = 46, rot = 0 }: { text: string; x: number; y: number; at?: number; bg?: string; color?: string; size?: number; rot?: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 13 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${p}) rotate(${rot}deg)`, fontFamily: FONT, fontWeight: 900, fontSize: size, color, background: bg, border: `6px solid ${C.ink}`, borderRadius: 999, padding: "4px 30px", whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
});


/** Thẻ tên kiểu game đối kháng đặt trên đầu nhân vật (nằm trong thế giới, đi theo máy quay; tránh vùng phụ đề) */
export const FootPlate: React.FC<{ x: number; y: number; name: string; role: string; t: number }> = ({ x, y, name, role, t }) => {
  if (t < 0) return null;
  const p = Math.min(1, t / 8);
  return (
    <g transform={`translate(${x - (1 - p) * 300} ${y})`} opacity={p}>
      <path d="M-230,0 L240,0 L210,96 L-260,96 Z" fill={C.ink} stroke={GOLD} strokeWidth={6} strokeLinejoin="round" />
      <text x={-10} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill={GOLD}>
        {name}
      </text>
      <text x={-20} y={84} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill="#fff">
        {role}
      </text>
    </g>
  );
};


/** Bóng thoại SVG (nằm trong thế giới) */
export const Bubble: React.FC<{ x: number; y: number; text: string; t: number; w?: number; size?: number; tail?: "left" | "right" | "down" }> = ({ x, y, text, t, w = 300, size = 44, tail = "down" }) => {
  if (t < 0) return null;
  const p = Math.min(1, t / 6) * (t < 6 ? 1.15 - (t / 6) * 0.15 : 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-60} width={w} height={96} rx={44} fill="#fff" stroke={C.ink} strokeWidth={6} />
      <polygon points={tail === "down" ? "-20,32 20,32 0,70" : tail === "left" ? `${-w / 2 + 30},30 ${-w / 2 + 70},30 ${-w / 2 - 10},70` : `${w / 2 - 70},30 ${w / 2 - 30},30 ${w / 2 + 10},70`} fill="#fff" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-w / 2 + 6} y={20} width={w - 12} height={12} fill="#fff" />
      <text x={0} y={2} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={C.ink}>
        {text}
      </text>
    </g>
  );
};


/** Ghi nguồn trích dẫn (sách, báo) — góc trái trên */
export const Source = overlay(({ text, at = 10 }: { text: string; at?: number }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 50, top: 50, opacity: interpolate(f, [at, at + 8], [0, 1], clamp), fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#fff", background: "rgba(20,18,28,0.78)", padding: "6px 16px", borderRadius: 8 }}>
      {text}
    </div>
  );
});


/** Biểu tượng: quả địa cầu (= online) và cửa hàng (= stores) */
export const GlobeIcon = () => (
  <g>
    <circle r={70} fill="#7EC8E8" stroke={C.ink} strokeWidth={7} />
    <path d="M-40,-40 Q-10,-20 10,-50 Q50,-20 30,10 Q0,30 -20,10 Q-50,0 -40,-40 Z" fill={C.green} stroke={C.ink} strokeWidth={5} />
    <ellipse rx={70} ry={26} fill="none" stroke={C.ink} strokeWidth={4} opacity={0.5} />
  </g>
);
export const StoreIcon = () => (
  <g transform="translate(-80 -96) scale(0.4) translate(0 -260)">
    <Storefront x={0} lit i={2} />
  </g>
);


/* ---------- Đạo cụ dùng chung (chuyển từ Chương 3) ---------- */
/** Vương miện = đang thắng */
export const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90,0 L-100,-90 L-50,-40 L0,-110 L50,-40 L100,-90 L90,0 Z" fill={GOLD} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-92} y={-14} width={184} height={26} rx={6} fill="#E0A82E" stroke={C.ink} strokeWidth={6} />
    {[-50, 0, 50].map((cx, i) => (
      <circle key={i} cx={cx} cy={-2} r={8} fill={[C.red, BLUE, C.green][i]} stroke={C.ink} strokeWidth={3} />
    ))}
  </g>
);

/** Hộp DVD chung chung (không bìa phim thật) */
export const DvdBox: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = "#6C4AB6", r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-84} width={120} height={168} rx={8} fill={c} stroke={C.ink} strokeWidth={6} />
    <rect x={-46} y={-70} width={92} height={80} rx={4} fill="#F4A261" stroke={C.ink} strokeWidth={4} />
    <circle cx={10} cy={-40} r={16} fill="#FFE29A" stroke={C.ink} strokeWidth={3} />
    <rect x={-46} y={24} width={92} height={14} fill="#fff" opacity={0.7} />
    <rect x={-46} y={46} width={60} height={10} fill="#fff" opacity={0.5} />
  </g>
);

/** Laptop = kinh doanh online */
export const Laptop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-120} width={180} height={120} rx={10} fill="#555" stroke={C.ink} strokeWidth={6} />
    <rect x={-78} y={-108} width={156} height={96} fill="#9FD3E8" />
    <rect x={-60} y={-90} width={60} height={14} fill={BLUE} />
    <rect x={-60} y={-66} width={110} height={10} fill="#fff" />
    <path d="M-120,0 L120,0 L100,18 L-100,18 Z" fill="#777" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/**
 * Bút đỏ khoanh vòng + mũi tên + chữ viết tay (đi kèm khung hình đóng băng — "REMEMBER THIS", "THE REAL MISTAKE"…).
 * Toạ độ màn hình 1920×1080. (cx, cy, rx, ry) = vòng khoanh · (tx, ty) = góc trái-trên của chữ.
 */
export const MarkerNote = overlay(({ at, cx, cy, rx, ry, text, tx, ty, from, to }: { at: number; cx: number; cy: number; rx: number; ry: number; text: string[]; tx: number; ty: number; from?: [number, number]; to?: [number, number] }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const p = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: EASE.out });
  const t = interpolate(f, [12, 20], [0, 1], clamp);
  const L = 2 * Math.PI * Math.max(rx, ry) * 1.25;
  // vòng tay vẽ: hơi lệch, nét cuối vượt quá điểm đầu
  const d = `M${cx + rx * 0.9},${cy - ry * 0.55} C${cx + rx * 1.1},${cy + ry * 0.9} ${cx - rx * 1.1},${cy + ry * 1.05} ${cx - rx},${cy} C${cx - rx * 0.95},${cy - ry * 1.1} ${cx + rx * 0.7},${cy - ry * 1.2} ${cx + rx * 1.05},${cy - ry * 0.2}`;
  // mũi tên: mặc định từ góc dưới-trái chữ tới mép trên-phải vòng khoanh
  const [ax, ay] = from ?? [tx + 60, ty + 150];
  const [ex, ey] = to ?? [cx + rx * 0.75, cy - ry * 0.85];
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <path d={d} fill="none" stroke={C.red} strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
        <path d={`M${ax},${ay} Q${(ax + ex) / 2 + 40},${(ay + ey) / 2 - 30} ${ex},${ey}`} stroke={C.red} strokeWidth={12} fill="none" strokeLinecap="round" opacity={t} />
      </svg>
      <div style={{ position: "absolute", left: tx, top: ty, fontFamily: "'Comic Sans MS', 'Marker Felt', " + FONT, fontWeight: 900, fontSize: 84, lineHeight: 1.0, color: C.red, transform: `rotate(-6deg) scale(${t})`, transformOrigin: "left bottom", textShadow: "3px 3px 0 #fff", whiteSpace: "nowrap" }}>
        {text.map((s, i) => (
          <div key={i}>{s}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
});
