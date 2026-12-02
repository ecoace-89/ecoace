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

