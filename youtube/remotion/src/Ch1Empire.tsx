/**
 * CHƯƠNG 1 · THE EMPIRE (kịch bản cảnh 11–20) — 13 cảnh quay, 1530 frame (~51s @30fps)
 * Nhịp: ngai vàng → tua ngược 1985 → người xây đế chế → mọc cửa hàng → khắp thế giới
 *       → két vàng → phí trễ hạn (cài "khẩu súng Chekhov") → đóng băng khung hình.
 * Không dùng logo / thương hiệu thật. Con số chỉ dùng khi đã có trong kịch bản (~9.000).
 */
import React from "react";
import { AbsoluteFill, Freeze, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, EASE, Layer, useShake } from "./camera";
import { Extra, Subtitle, useBlink, YearTag } from "./kit";
import { C, FONT } from "./theme";
import { CeoDesk, Cloud, FilmLook, OfficeInterior, rnd, Sky, Skyline, Storefront, Street } from "./world";
import { Board } from "./character/Cast";
import { Hand } from "./character/parts";
import { CH1_SFX, SfxTrack } from "./Sfx";
import { clamp, Me, overlay, Seat, Slam, Svg } from "./stage";

const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
const GOLD = "#F6C445";
const GOLD_D = "#C98E1C";
const PAL = ["#2F5DA8", "#E63946", "#3BA55C", "#F4A261", "#6C4AB6", "#2A9D8F", "#E9C46A"];

/* ======================= ĐẠO CỤ ======================= */

/** Hộp băng video nằm ngang (gáy hộp) — màu chung chung */
const VhsBox: React.FC<{ x: number; y: number; w?: number; h?: number; c: string; i: number }> = ({ x, y, w = 120, h = 64, c, i }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} rx={5} fill={c} stroke={C.ink} strokeWidth={5} />
    <rect x={w * 0.12} y={h * 0.22} width={w * 0.56} height={h * 0.56} rx={4} fill="#FFF7E6" stroke={C.ink} strokeWidth={3} />
    <rect x={w * 0.18} y={h * 0.36} width={w * (0.2 + rnd(i, 9) * 0.25)} height={6} fill={C.ink} opacity={0.6} />
    <rect x={w * 0.18} y={h * 0.54} width={w * 0.3} height={5} fill={C.ink} opacity={0.35} />
    <rect x={w * 0.76} y={0} width={w * 0.1} height={h} fill="#000" opacity={0.15} />
  </g>
);

const Coin: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 26, spin = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(0.12, Math.abs(spin))} 1)`}>
    <circle r={r} fill={GOLD} stroke={C.ink} strokeWidth={r * 0.18} />
    <circle r={r * 0.68} fill="none" stroke={GOLD_D} strokeWidth={r * 0.12} />
    <text y={r * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r} fill={GOLD_D}>
      $
    </text>
  </g>
);

/** Tia sáng vàng xoay chậm sau lưng chủ thể */
const Rays: React.FC<{ cx: number; cy: number; n?: number; len?: number; op?: number; rot?: number; color?: string }> = ({ cx, cy, n = 14, len = 1400, op = 0.18, rot = 0, color = "#FFE29A" }) => (
  <g transform={`translate(${cx} ${cy}) rotate(${rot})`} opacity={op}>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2;
      const b = a + Math.PI / n / 1.4;
      return <polygon key={i} points={`0,0 ${Math.cos(a) * len},${Math.sin(a) * len} ${Math.cos(b) * len},${Math.sin(b) * len}`} fill={color} />;
    })}
  </g>
);

/* ======================= LỚP CHỮ (HTML) ======================= */

const ChapterCard = overlay(({ num, title, at = 10, out = 100 }: { num: number; title: string; at?: number; out?: number }) => {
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
const NameTag = overlay(({ name, sub, at = 6 }: { name: string; sub: string; at?: number }) => {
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
const Counter = overlay(({ value, label, sub, at = 0 }: { value: string; label: string; sub?: string; at?: number }) => {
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
const LateYear = overlay(({ year, at }: { year: string; at: number }) => (
  <Sequence from={at}>
    <YearTag year={year} />
  </Sequence>
));

/** Hiệu ứng tua ngược băng VHS: nhiễu ngang + OSD + năm cuộn ngược */
const Rewind = overlay(({ from, to, dur }: { from: number; to: number; dur: number }) => {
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
const Stamp = overlay(({ text, at, color = C.red, rot = -12, size = 230 }: { text: string; at: number; color?: string; rot?: number; size?: number }) => {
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

const Pill = overlay(({ text, x, y, at = 0, bg = C.ink, color = "#fff", size = 46, rot = 0 }: { text: string; x: number; y: number; at?: number; bg?: string; color?: string; size?: number; rot?: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 13 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${p}) rotate(${rot}deg)`, fontFamily: FONT, fontWeight: 900, fontSize: size, color, background: bg, border: `6px solid ${C.ink}`, borderRadius: 999, padding: "4px 30px", whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
});

/* ======================= BẢN ĐỒ ======================= */

// Texas: (kinh độ, vĩ độ) đơn giản hoá
const TX: [number, number][] = [
  [-103.04, 36.5], [-100.0, 36.5], [-100.0, 34.56], [-98.5, 34.1], [-97.0, 33.8], [-95.5, 33.9], [-94.04, 33.55], [-94.04, 31.0], [-93.6, 30.0],
  [-93.84, 29.7], [-94.8, 29.3], [-95.9, 28.6], [-96.8, 28.1], [-97.2, 27.6], [-97.4, 26.8], [-97.15, 25.96], [-97.7, 26.0], [-99.1, 26.5],
  [-99.5, 27.5], [-100.3, 28.3], [-101.0, 29.4], [-102.4, 29.8], [-103.1, 29.0], [-104.0, 29.4], [-104.7, 30.2], [-106.5, 31.8], [-106.6, 32.0], [-103.06, 32.0],
];
const txP = (lon: number, lat: number): [number, number] => [(lon + 107) * 0.857 * 72 + 531, (37 - lat) * 72 + 119];
const DALLAS = txP(-96.8, 32.78);

// Thế giới (phác hoạ hoạt hình)
const WORLD: [number, number][][] = [
  [[-165, 64], [-150, 70], [-125, 70], [-95, 72], [-80, 68], [-62, 60], [-55, 50], [-66, 45], [-75, 38], [-80, 31], [-81, 25], [-90, 29], [-97, 26], [-97, 20], [-90, 16], [-83, 9], [-78, 8], [-86, 13], [-95, 16], [-105, 20], [-110, 24], [-115, 30], [-118, 34], [-124, 40], [-124, 48], [-135, 58], [-150, 60], [-165, 60]],
  [[-55, 60], [-45, 60], [-20, 70], [-20, 80], [-60, 82], [-70, 77], [-55, 70]],
  [[-78, 8], [-60, 10], [-50, 0], [-35, -6], [-40, -22], [-48, -28], [-58, -38], [-65, -42], [-68, -55], [-75, -50], [-73, -35], [-71, -18], [-81, -5], [-80, 2]],
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [0, 50], [5, 53], [8, 57], [5, 62], [15, 69], [28, 71], [40, 67], [40, 60], [30, 56], [30, 46], [27, 41], [20, 40], [15, 38], [12, 44], [8, 44], [3, 42], [-5, 36]],
  [[-5, 50], [1, 51], [0, 53], [-3, 56], [-5, 58], [-6, 55]],
  [[-17, 21], [-10, 30], [-5, 35], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 12], [40, -5], [40, -15], [35, -24], [28, -33], [20, -35], [15, -28], [12, -15], [9, -1], [9, 4], [-8, 4], [-15, 10]],
  [[28, 41], [40, 40], [36, 36], [35, 32], [43, 13], [55, 20], [58, 25], [66, 25], [72, 20], [77, 8], [80, 15], [88, 22], [98, 16], [100, 8], [104, 1], [106, 10], [108, 18], [117, 23], [122, 30], [122, 40], [128, 35], [130, 42], [140, 46], [143, 53], [155, 60], [165, 62], [178, 66], [180, 70], [140, 73], [110, 77], [80, 73], [68, 70], [60, 68], [55, 60], [50, 47], [40, 47], [30, 46]],
  [[130, 31], [136, 34], [141, 38], [142, 43], [139, 41], [135, 35]],
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [151, -34], [145, -38], [138, -35], [131, -31], [117, -35], [114, -26]],
];
const wP = (lon: number, lat: number): [number, number] => [960 + lon * 4.8, 470 - lat * 4.8];
const smoothPath = (pts: [number, number][]) => {
  // đường cong khép kín qua trung điểm (bo tròn kiểu hoạt hình)
  const m = pts.map((p, i) => {
    const q = pts[(i + 1) % pts.length];
    return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  });
  let d = `M${m[m.length - 1][0].toFixed(1)},${m[m.length - 1][1].toFixed(1)}`;
  pts.forEach((p, i) => (d += ` Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[i][0].toFixed(1)},${m[i][1].toFixed(1)}`));
  return d + " Z";
};
// cụm cửa hàng: [kinh độ, vĩ độ, độ toả ngang, độ toả dọc, số chấm]
const CLUSTERS: [number, number, number, number, number][] = [
  [-97, 38, 20, 7, 70], [-80, 37, 5, 5, 18], [-119, 37, 3, 5, 10], [-100, 51, 18, 3, 10], [-101, 22, 5, 3, 8],
  [-2, 53, 2, 2, 8], [8, 48, 7, 4, 14], [-4, 40, 3, 2, 4], [-48, -14, 7, 8, 8], [-62, -33, 3, 3, 3],
  [140, -30, 9, 5, 8], [138, 36, 2, 2, 5], [110, 14, 5, 5, 5], [35, 31, 2, 1, 2],
];
const DOTS = CLUSTERS.flatMap(([lo, la, sx, sy, n], c) => Array.from({ length: n }, (_, i) => wP(lo + (rnd(i, c * 3 + 1) - 0.5) * 2 * sx, la + (rnd(i, c * 3 + 2) - 0.5) * 2 * sy)));

/* ======================= 13 CẢNH ======================= */

// C01 · Tilt-up từ chân "ngai vàng" bằng hộp băng lên tới YOU — mở chương
const C01 = () => {
  const f = useCurrentFrame();
  const top = 1050 - 8 * 64;
  return (
    <Svg>
      <Camera keys={[[0, { x: 1250, y: 860, z: 1.6 }], [100, { x: 1150, y: 420, z: 1.12 }, EASE.smooth]]}>
        <Layer depth={0.2}>
          <defs>
            <radialGradient id="c01bg" cx="50%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#FFE29A" />
              <stop offset="100%" stopColor="#B4602A" />
            </radialGradient>
          </defs>
          <rect x={-1500} y={-1500} width={5000} height={4000} fill="url(#c01bg)" />
        </Layer>
        <Layer depth={0.5}>
          <Rays cx={1350} cy={300} rot={f * 0.25} op={0.22} />
        </Layer>
        <Layer>
          {Array.from({ length: 8 }).map((_, r) => {
            const n = 10 - r;
            return Array.from({ length: n }).map((_, k) => (
              <VhsBox key={`${r}-${k}`} x={1350 - (n * 120) / 2 + k * 120 + (rnd(r * 10 + k, 3) - 0.5) * 14} y={1050 - (r + 1) * 64} c={PAL[(r * 3 + k) % PAL.length]} i={r * 10 + k} />
            ));
          })}
          <Seat x={1350} y={top + 8} s={0.62} face={{ brow: "smug", eyes: "halfLid", mouth: "smirk" }} pose="seatLeanBack" blink={useBlink(20)} />
          {Array.from({ length: 16 }).map((_, i) => (
            <path
              key={i}
              transform={`translate(${1050 + rnd(i, 4) * 600} ${200 + rnd(i, 5) * 700}) scale(${0.5 + 0.5 * Math.abs(Math.sin(f * 0.12 + i))})`}
              d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z"
              fill="#FFF7D0"
            />
          ))}
        </Layer>
      </Camera>
      <ChapterCard num={1} title="THE EMPIRE" at={40} out={104} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// C02 · Tua ngược VHS 2000 → 1985, ghim đỏ rơi xuống Dallas
const C02 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: f - 32, fps, config: { damping: 9 } });
  const [dx, dy] = DALLAS;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [75, { x: dx - 60, y: dy + 60, z: 1.35 }, EASE.smooth]]}>
        <Layer depth={0.6}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#E7D7BC" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={i} x1={-800} y1={i * 120 - 300} x2={2800} y2={i * 120 - 300} stroke="#D8C4A0" strokeWidth={3} />
          ))}
        </Layer>
        <Layer>
          <path d={`M${TX.map(([lo, la]) => txP(lo, la).join(",")).join(" L")} Z`} fill="#000" opacity={0.12} transform="translate(14 16)" />
          <path d={`M${TX.map(([lo, la]) => txP(lo, la).join(",")).join(" L")} Z`} fill="#E9CF8F" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
          <text x={txP(-100, 31)[0]} y={txP(-100, 31)[1]} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={90} fill="#C9A35A" opacity={0.7}>
            TEXAS
          </text>
          {f > 34 &&
            [0, 1].map((k) => {
              const a = (f - 38 - k * 8) / 30;
              if (a < 0 || a > 1) return null;
              return <circle key={k} cx={dx} cy={dy} r={20 + a * 140} fill="none" stroke={C.red} strokeWidth={8 * (1 - a)} />;
            })}
          <g transform={`translate(${dx} ${dy - (1 - drop) * 700})`} opacity={f > 30 ? 1 : 0}>
            <ellipse cx={0} cy={4} rx={22 * drop} ry={8 * drop} fill="#000" opacity={0.25} />
            <line x1={0} y1={0} x2={0} y2={-70} stroke={C.ink} strokeWidth={8} />
            <circle cx={0} cy={-90} r={30} fill={C.red} stroke={C.ink} strokeWidth={7} />
            <circle cx={-9} cy={-99} r={8} fill="#fff" opacity={0.8} />
          </g>
          <g opacity={interpolate(f, [44, 52], [0, 1], clamp)} transform={`translate(${dx + 50} ${dy - 150})`}>
            <rect x={0} y={-40} width={250} height={64} rx={32} fill={C.ink} />
            <text x={125} y={4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#fff">
              DALLAS
            </text>
          </g>
        </Layer>
      </Camera>
      <LateYear year="1985" at={30} />
      <FilmLook tone="warm" />
      <Rewind from={2000} to={1985} dur={28} />
    </Svg>
  );
};

// C03 · Cửa hàng đầu tiên lúc chạng vạng: băng rôn khai trương + đèn pha quét trời
const C03 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 520, z: 1.0 }], [60, { x: 960, y: 540, z: 1.12 }, EASE.smooth]]}>
        <Layer depth={0.1}>
          <Sky x={-1200} y={-1200} w={4400} h={2400} id="s03" />
        </Layer>
        <Layer depth={0.3}>
          {[-1, 1].map((d) => (
            <polygon key={d} points={`${960 + d * 260},760 ${960 + d * 260 + Math.sin(f * 0.06 + d) * 500 - 50},-400 ${960 + d * 260 + Math.sin(f * 0.06 + d) * 500 + 50},-400`} fill="#FFF6C8" opacity={0.25} />
          ))}
          <Skyline x0={-800} x1={2800} base={600} seed={8} scale={0.8} />
        </Layer>
        <Layer>
          <rect x={-800} y={600} width={3600} height={200} fill="#C9B48E" />
          <g transform="translate(760 0)">
            <Storefront x={0} lit i={1} />
          </g>
          {/* băng rôn khai trương */}
          <g transform="translate(960 165) rotate(-2)">
            <rect x={-260} y={-44} width={520} height={88} rx={10} fill={C.red} stroke={C.ink} strokeWidth={7} />
            <text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#fff">
              GRAND OPENING
            </text>
          </g>
          {/* cờ đuôi nheo */}
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 560 + i * 52;
            const y = 228 - Math.sin((i / 15) * Math.PI) * 14;
            return <polygon key={i} points={`${x},${y} ${x + 46},${y + 2} ${x + 22},${y + 50 + Math.sin(f * 0.3 + i) * 6}`} fill={PAL[i % PAL.length]} stroke={C.ink} strokeWidth={3} />;
          })}
          <rect x={-800} y={740} width={3600} height={90} fill="#8D8BA0" stroke={C.ink} strokeWidth={6} />
          <rect x={-800} y={830} width={3600} height={400} fill="#3A3850" />
          {/* xe hộp thập niên 80 */}
          <g transform="translate(1500 900)">
            <rect x={-170} y={-70} width={340} height={80} rx={8} fill="#7FB3D5" stroke={C.ink} strokeWidth={6} />
            <path d="M-110,-70 L-80,-130 L90,-130 L120,-70 Z" fill="#DDEFF7" stroke={C.ink} strokeWidth={6} />
            <rect x={-160} y={-40} width={320} height={10} fill="#fff" opacity={0.6} />
            <circle cx={-100} cy={14} r={28} fill={C.ink} />
            <circle cx={100} cy={14} r={28} fill={C.ink} />
          </g>
          {[0, 1, 2, 3].map((i) => (
            <Extra key={i} x={560 - i * 120} y={790} s={0.62} shirt={["#F4A261", "#90BE6D", "#A8DADC", "#CDB4DB"][i]} bob={Math.sin(f * 0.3 + i) * 3} hair={i % 2 === 0} mood={i === 0 ? "happy" : "calm"} />
          ))}
        </Layer>
      </Camera>
      <YearTag year="1985" />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// C04 · Giới thiệu "người xây đế chế" — nền sọc công trường, thẻ tên kiểu game
const C04 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [90, { x: 1040, y: 520, z: 1.12 }, EASE.smooth]]}>
        <Layer depth={0.3}>
          <rect x={-1000} y={-1000} width={4000} height={3000} fill={GOLD} />
          <g transform={`rotate(-30 960 540) translate(${(f * 4) % 160} 0)`}>
            {Array.from({ length: 40 }).map((_, i) => (
              <rect key={i} x={-1600 + i * 160} y={-1200} width={80} height={3400} fill={C.ink} opacity={0.9} />
            ))}
          </g>
        </Layer>
        <Layer depth={0.6}>
          <rect x={-1000} y={150} width={4000} height={760} fill="#F3E2BF" stroke={C.ink} strokeWidth={10} />
          {/* cần cẩu */}
          <g transform="translate(560 900)" opacity={0.35}>
            <rect x={-20} y={-700} width={40} height={700} fill={C.ink} />
            <g transform={`rotate(${Math.sin(f * 0.05) * 6} 0 -700)`}>
              <rect x={-120} y={-720} width={620} height={30} fill={C.ink} />
              <line x1={420} y1={-690} x2={420} y2={-420 + Math.sin(f * 0.1) * 30} stroke={C.ink} strokeWidth={6} />
              <rect x={380} y={-420 + Math.sin(f * 0.1) * 30} width={80} height={60} fill={C.ink} />
            </g>
          </g>
        </Layer>
        <Layer>
          <g transform={`translate(1290 ${1080 + Math.abs(Math.sin(f * 0.15)) * -8}) scale(1.15)`}>
            <Board prop="hardhat" grin shade="#7C828E" />
          </g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${1560 + i * 110} 1050)`}>
              <polygon points="-30,0 30,0 8,-90 -8,-90" fill="#F28C28" stroke={C.ink} strokeWidth={5} />
              <rect x={-20} y={-56} width={40} height={14} fill="#fff" />
            </g>
          ))}
        </Layer>
      </Camera>
      <NameTag name="THE BUILDER" sub="Wayne Huizenga · buys in, 1987" />
      <YearTag year="1987" />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// C05 · Tua nhanh ngày-đêm: cửa hàng mọc lên như nấm khắp chân trời
const C05 = () => {
  const f = useCurrentFrame();
  const day = (Math.cos((f / 40) * Math.PI * 2) + 1) / 2; // 1 = trưa, 0 = đêm
  const sky = (a: string, b: string) => {
    const pa = a.match(/\w\w/g)!.map((h) => parseInt(h, 16));
    const pb = b.match(/\w\w/g)!.map((h) => parseInt(h, 16));
    return `rgb(${pa.map((v, i) => Math.round(v * day + pb[i] * (1 - day))).join(",")})`;
  };
  const rows: { y: number; s: number; n: number; gap: number; off: number }[] = [
    { y: 640, s: 0.2, n: 18, gap: 120, off: -200 },
    { y: 760, s: 0.3, n: 12, gap: 190, off: -260 },
    { y: 920, s: 0.42, n: 9, gap: 270, off: -320 },
  ];
  let idx = 0;
  return (
    <Svg>
      <Camera keys={[[0, { x: 900, y: 540, z: 1.08 }], [120, { x: 1100, y: 540, z: 1.0 }, EASE.linear]]}>
        <Layer depth={0.1}>
          <rect x={-1000} y={-1000} width={4000} height={1700} fill={sky("9FD3E8", "1B1838")} />
          <circle cx={960 + Math.sin((f / 40) * Math.PI * 2) * 700} cy={520 - day * 380} r={70} fill={day > 0.5 ? "#FFE29A" : "#FFF6D5"} stroke={C.ink} strokeWidth={5} />
        </Layer>
        <Layer depth={0.3}>
          {[0, 1, 2, 3].map((i) => (
            <Cloud key={i} x={((i * 700 + f * 22) % 3200) - 600} y={120 + i * 60} s={0.9} night={day < 0.4} />
          ))}
        </Layer>
        <Layer>
          <rect x={-1000} y={600} width={4000} height={800} fill={sky("CFE3A6", "3B4A3A")} />
          {rows.map((r, ri) =>
            Array.from({ length: r.n }).map((_, k) => {
              const i = idx++;
              const start = 6 + ((i * 37) % 47) * 2.1;
              const a = f - start;
              if (a < 0) return null;
              const pop = a < 4 ? a / 4 * 1.2 : a < 8 ? 1.2 - ((a - 4) / 4) * 0.2 : 1;
              const x = r.off + k * r.gap + rnd(i, 7) * 40;
              return (
                <g key={`${ri}-${k}`}>
                  <g transform={`translate(${x} ${r.y}) scale(${r.s} ${r.s * pop}) translate(0 -740)`}>
                    <Storefront x={0} lit={day < 0.6 || true} i={i} />
                  </g>
                  {a < 22 && (
                    <text x={x + 200 * r.s} y={r.y - 520 * r.s - a * 3} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60 * r.s + 18} fill={C.green} stroke={C.ink} strokeWidth={5} paintOrder="stroke" opacity={1 - a / 22}>
                      +1
                    </text>
                  )}
                </g>
              );
            }),
          )}
        </Layer>
      </Camera>
      <Slam text="BUILD. FAST." at={68} size={190} y={-300} color={GOLD} />
      <YearTag year="1989" />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// C06 · Lịch xé ngày: mỗi tờ = 1 cửa hàng mới, tốc độ xé tăng dần
const TEARS = (() => {
  const t: number[] = [];
  let at = 10;
  let iv = 16;
  while (at < 125) {
    t.push(at);
    at += iv;
    iv = Math.max(3, iv * 0.84);
  }
  return t;
})();
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const dayLabel = (n: number) => {
  const len = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let m = 0;
  let d = n;
  while (d > len[m % 12]) d -= len[m++ % 12];
  return { m: MONTHS[m % 12], d };
};
const CalPage: React.FC<{ n: number }> = ({ n }) => {
  const { m, d } = dayLabel(n * 9 + 1);
  return (
    <g>
      <rect x={-250} y={-170} width={500} height={480} fill="#FFFDF6" stroke={C.ink} strokeWidth={7} />
      <text x={0} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill={C.red}>
        {m}
      </text>
      <text x={0} y={130} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230} fill={C.ink}>
        {d}
      </text>
      <g transform="translate(-130 190) scale(0.16)">
        <Storefront x={0} lit i={n} />
      </g>
      <text x={60} y={278} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={C.green}>
        +1 STORE
      </text>
    </g>
  );
};
const C06 = () => {
  const f = useCurrentFrame();
  const done = TEARS.filter((t) => t <= f).length;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [135, { x: 960, y: 520, z: 1.12 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#E7D7BC" />
          <rect x={-800} y={900} width={3600} height={400} fill="#8C5A3C" />
          {/* đồng hồ quay vùn vụt */}
          <g transform="translate(360 330)">
            <circle r={120} fill="#fff" stroke={C.ink} strokeWidth={10} />
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1={0} y1={-100} x2={0} y2={-86} stroke={C.ink} strokeWidth={6} transform={`rotate(${i * 30})`} />
            ))}
            <line x1={0} y1={0} x2={0} y2={-60} stroke={C.ink} strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 12})`} />
            <line x1={0} y1={0} x2={0} y2={-92} stroke={C.red} strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 90})`} />
          </g>
        </Layer>
        <Layer>
          <g transform="translate(960 470)">
            <rect x={-270} y={-260} width={540} height={110} rx={12} fill={C.red} stroke={C.ink} strokeWidth={8} />
            {[-160, -60, 60, 160].map((x) => (
              <rect key={x} x={x - 10} y={-290} width={20} height={70} rx={10} fill="#999" stroke={C.ink} strokeWidth={5} />
            ))}
            <rect x={-250} y={-150} width={500} height={480} fill="#D8CBB2" stroke={C.ink} strokeWidth={7} transform="translate(10 12)" />
            <CalPage n={done} />
            {TEARS.map((t, k) => {
              const a = f - t;
              if (a < 0 || a > 26) return null;
              const dir = k % 2 ? 1 : -1;
              return (
                <g key={k} transform={`translate(${dir * a * 34} ${-a * 14 + a * a * 2.2}) rotate(${dir * a * 9} 0 -170)`} opacity={1 - a / 26}>
                  <CalPage n={k} />
                </g>
              );
            })}
          </g>
        </Layer>
      </Camera>
      <Pill text="≈ 1 NEW STORE EVERY DAY" x={960} y={872} at={20} bg={GOLD} color={C.ink} size={56} rot={-2} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// C07 · Kéo máy từ nước Mỹ ra toàn thế giới, chấm cửa hàng phủ kín
const C07 = () => {
  const f = useCurrentFrame();
  const shown = Math.floor(interpolate(f, [8, 130], [0, DOTS.length], clamp));
  const n = Math.round(interpolate(f, [8, 130], [0, 9000], clamp) / 100) * 100;
  return (
    <Svg>
      <Camera keys={[[0, { x: 494, y: 300, z: 2.4 }], [130, { x: 960, y: 450, z: 1.0 }, EASE.smooth], [165, { x: 960, y: 450, z: 1.04 }]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#7EC8E8" />
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v${i}`} x1={96 + i * 144} y1={-200} x2={96 + i * 144} y2={1200} stroke="#fff" strokeWidth={2} opacity={0.35} />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`h${i}`} x1={-200} y1={30 + i * 120} x2={2200} y2={30 + i * 120} stroke="#fff" strokeWidth={2} opacity={0.35} />
          ))}
          {WORLD.map((poly, i) => (
            <path key={i} d={smoothPath(poly.map(([lo, la]) => wP(lo, la)))} fill="#EAD9A8" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
          ))}
          {DOTS.slice(0, shown).map(([x, y], i) => {
            const a = Math.min(1, (shown - i) / 6);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${a})`}>
                <circle r={9} fill={C.store} stroke={C.ink} strokeWidth={3} />
                <circle r={3.5} fill={C.storeYellow} />
              </g>
            );
          })}
        </Layer>
      </Camera>
      <Counter value={`~${n.toLocaleString("en-US")}`} label="STORES" sub="WORLDWIDE · EARLY 2000s" at={6} />
      <YearTag year="2004" />
      <FilmLook tone="neutral" vignette={0.4} />
    </Svg>
  );
};

// C08 · Cánh cửa két sắt mở ra, ánh vàng hắt lên mặt YOU (góc ¾)
const C08 = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [10, 42], [0, 1], { ...clamp, easing: EASE.out });
  const greed = f > 46;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [120, { x: 900, y: 520, z: 1.14 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#5C6270" />
          <rect x={-800} y={860} width={3600} height={600} fill="#3E434F" />
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={-200 + i * 300} y={-200} width={14} height={1060} fill="#4C515D" />
          ))}
          {/* lòng két */}
          <circle cx={1350} cy={480} r={300} fill="#2A1C08" stroke={C.ink} strokeWidth={12} />
          <g opacity={open}>
            <circle cx={1350} cy={480} r={290} fill="#FFB43A" opacity={0.5} />
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 5 - r }).map((_, k) => (
                <g key={`${r}${k}`} transform={`translate(${1350 - (5 - r) * 50 + k * 100} ${640 - r * 56})`}>
                  <polygon points="-44,0 44,0 34,-50 -34,-50" fill={GOLD} stroke={C.ink} strokeWidth={5} />
                  <rect x={-26} y={-42} width={20} height={8} fill="#FFF3B0" />
                </g>
              )),
            )}
          </g>
          <polygon points={`1350,480 ${-200},${100 - open * 200} ${-200},${1100 + open * 200}`} fill="#FFD36A" opacity={0.28 * open} />
          {/* cánh cửa xoay quanh bản lề trái */}
          <g transform={`translate(1050 480) scale(${1 - open * 0.82} 1) translate(-1050 -480)`}>
            <circle cx={1350} cy={480} r={300} fill="#9AA0AC" stroke={C.ink} strokeWidth={12} />
            <circle cx={1350} cy={480} r={230} fill="none" stroke="#7C828E" strokeWidth={14} />
            <g transform={`rotate(${open * 200} 1350 480)`}>
              {[0, 60, 120].map((a) => (
                <rect key={a} x={1340} y={330} width={20} height={300} rx={10} fill="#5C616D" stroke={C.ink} strokeWidth={5} transform={`rotate(${a} 1350 480)`} />
              ))}
              <circle cx={1350} cy={480} r={46} fill="#C9CED8" stroke={C.ink} strokeWidth={7} />
            </g>
          </g>
          <Me x={640} y={1010} s={0.95} view="threeQuarter" face={greed ? { brow: "smug", eyes: "dollar", mouth: "grin", symbols: ["sparkle"] } : { brow: "neutral", eyes: "wide", mouth: "o", pupil: 0.9 }} blink={useBlink(5)} />
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx={1000 - rnd(i, 3) * 700} cy={300 + rnd(i, 4) * 500 + Math.sin(f * 0.1 + i) * 20} r={3 + rnd(i, 5) * 4} fill="#FFF3B0" opacity={open * 0.8} />
          ))}
        </Layer>
      </Camera>
      <FilmLook tone="warm" vignette={0.5} />
    </Svg>
  );
};

// C09 · ECU hộp băng: giá thuê bị gạch, đồng hồ hạn trả đếm ngược, hộp đỏ dần
const C09 = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [12, 20], [0, 1], clamp);
  const red = interpolate(f, [34, 75], [0, 1], clamp);
  const ring = f > 34 ? Math.sin(f * 2.2) * 6 * red : 0;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [75, { x: 980, y: 520, z: 1.18 }, EASE.smooth]]}>
        <Layer depth={0.5}>
          <rect x={-800} y={-600} width={3600} height={2400} fill={`rgb(${Math.round(40 + 120 * red)},${Math.round(38 - 10 * red)},${Math.round(60 - 20 * red)})`} />
        </Layer>
        <Layer>
          <g transform="translate(960 540) rotate(-4)">
            <rect x={-250} y={-370} width={500} height={740} rx={14} fill="#203A6E" stroke={C.ink} strokeWidth={10} />
            <rect x={-210} y={-330} width={420} height={420} rx={8} fill="#F4A261" stroke={C.ink} strokeWidth={6} />
            <polygon points="-210,90 -90,-60 0,40 90,-90 210,90" fill="#6C4AB6" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
            <circle cx={120} cy={-220} r={50} fill="#FFE29A" stroke={C.ink} strokeWidth={6} />
            <rect x={-210} y={130} width={420} height={70} fill="#FFF7E6" stroke={C.ink} strokeWidth={5} />
            <text x={0} y={180} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill={C.ink}>
              MOVIE NIGHT
            </text>
            <rect x={-210} y={230} width={420} height={18} fill="#fff" opacity={0.5} />
            <rect x={-210} y={270} width={280} height={18} fill="#fff" opacity={0.5} />
            <rect x={-250} y={-370} width={500} height={740} rx={14} fill={C.red} opacity={0.45 * red} />
            {/* giá thuê */}
            <g transform="translate(200 -330) rotate(12)">
              <circle r={90} fill={GOLD} stroke={C.ink} strokeWidth={7} />
              <text y={-10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={C.ink}>
                RENTAL
              </text>
              <text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={C.ink}>
                $
              </text>
              <line x1={-80} y1={20} x2={-80 + 160 * strike} y2={20 - 70 * strike} stroke={C.red} strokeWidth={16} strokeLinecap="round" />
            </g>
          </g>
          {/* đồng hồ báo thức */}
          <g transform={`translate(${1340 + ring} 760) rotate(${ring * 2}) scale(${interpolate(f, [26, 34], [0, 1], { ...clamp, easing: EASE.out })})`}>
            <circle cx={-80} cy={-130} r={36} fill={C.red} stroke={C.ink} strokeWidth={7} />
            <circle cx={80} cy={-130} r={36} fill={C.red} stroke={C.ink} strokeWidth={7} />
            <circle r={150} fill="#fff" stroke={C.ink} strokeWidth={12} />
            <path d={`M0,0 L0,-150 A150,150 0 ${red > 0.5 ? 1 : 0},1 ${Math.sin(red * Math.PI * 2) * 150},${-Math.cos(red * Math.PI * 2) * 150} Z`} fill={C.red} opacity={0.35} />
            <line x1={0} y1={0} x2={0} y2={-110} stroke={C.ink} strokeWidth={12} strokeLinecap="round" transform={`rotate(${red * 360})`} />
            <circle r={14} fill={C.ink} />
            <text y={90} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={36} fill={C.ink}>
              DUE
            </text>
          </g>
        </Layer>
      </Camera>
      <FilmLook tone="neutral" vignette={0.5} />
    </Svg>
  );
};

// C10 · Khách hớt hải chạy trả băng lúc nửa đêm — cửa đã đóng → mộc "LATE"
const C10 = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 46], [150, 1250], { ...clamp, easing: EASE.linear });
  const shake = useShake(48, 20, 12);
  return (
    <Svg>
      <Camera keys={[[0, { x: 600, y: 560, z: 1.15 }], [46, { x: 1180, y: 560, z: 1.2 }, EASE.linear], [90, { x: 1200, y: 560, z: 1.24 }]]} shake={shake}>
        <Layer depth={0.1}>
          <Sky night x={-1000} y={-1200} w={5000} h={2400} id="s10" />
        </Layer>
        <Layer>
          <Street frame={f + 400} litFrac={0} count={8} />
          <g transform={`translate(${x} 0)`}>
            <Extra x={0} y={790} s={0.95} shirt="#90BE6D" walk={f * 0.9} mood="panic" hair />
            <rect x={44} y={600 + Math.sin(f * 0.9) * 10} width={46} height={64} rx={4} fill="#203A6E" stroke={C.ink} strokeWidth={5} />
            {[0, 1, 2].map((k) => (
              <line key={k} x1={-90 - k * 30} y1={560 + k * 50} x2={-160 - k * 30} y2={560 + k * 50} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
            ))}
          </g>
        </Layer>
      </Camera>
      <AbsoluteFill style={{ alignItems: "flex-start", padding: 48 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 72, color: "#FF4D4D", background: "#111", border: `5px solid ${C.ink}`, padding: "2px 22px", borderRadius: 10, textShadow: "0 0 18px #FF4D4D" }}>
          12:0{Math.min(9, 1 + Math.floor(f / 30))} AM
        </div>
      </AbsoluteFill>
      <Stamp text="LATE" at={48} />
      <FilmLook tone="night" vignette={0.5} />
    </Svg>
  );
};

// C11 · Mưa tiền xu rơi vào núi vàng — "LATE FEES"
const C11 = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [0, 150], [40, 300], clamp);
  const cx = 1180;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [165, { x: 1000, y: 540, z: 1.12 }, EASE.smooth]]}>
        <Layer depth={0.6}>
          <defs>
            <radialGradient id="c11" cx="60%" cy="60%" r="70%">
              <stop offset="0%" stopColor="#8A5A1A" />
              <stop offset="100%" stopColor="#2A1A0C" />
            </radialGradient>
          </defs>
          <rect x={-800} y={-600} width={3600} height={2400} fill="url(#c11)" />
          <Rays cx={cx} cy={1000} rot={f * 0.2} op={0.12} />
        </Layer>
        <Layer>
          <path d={`M${cx - 520},1010 Q${cx},${1010 - h * 2} ${cx + 520},1010 Z`} fill={GOLD} stroke={C.ink} strokeWidth={8} />
          {Array.from({ length: 26 }).map((_, i) => {
            const t = rnd(i, 3) * 2 - 1;
            const px = cx + t * 430;
            const py = 1010 - h * (1 - t * t) * 1.0 + 10;
            return <Coin key={i} x={px} y={py} r={22} spin={0.9} />;
          })}
          {Array.from({ length: 70 }).map((_, i) => {
            const spawn = i * 2;
            const a = f - spawn;
            if (a < 0) return null;
            const x = cx + (rnd(i, 8) - 0.5) * 900;
            const y = -80 + a * 26;
            const t = (x - cx) / 520;
            const floor = 1010 - h * 2 * (1 - t * t) * 0.5;
            if (y > floor) return null;
            return <Coin key={i} x={x} y={y} r={24} spin={Math.cos((f + i * 7) * 0.45)} />;
          })}
          <Me x={420} y={1010} s={0.85} pose="fistPump" face={{ brow: "smug", eyes: "dollar", mouth: "grin", symbols: ["sparkle", "blush"] }} />
        </Layer>
      </Camera>
      <Slam text="LATE FEES" at={8} size={200} y={-320} color={GOLD} />
      <Pill text="HUNDREDS OF MILLIONS $ / YEAR*" x={1380} y={500} at={40} bg="#FFF7E6" color={C.ink} size={44} rot={3} />
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-end", padding: "0 40px 130px 0" }}>
        <div style={{ fontFamily: MONO, fontSize: 24, color: "#FFE9B0", opacity: 0.85 }}>*as reported</div>
      </AbsoluteFill>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// C12 · Chia đôi: khách hàng tức giận ↔ kế toán nhảy múa
const C12 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inL = spring({ frame: f, fps, config: { damping: 14 } });
  const inR = spring({ frame: f - 10, fps, config: { damping: 14 } });
  return (
    <Svg>
      <g transform={`translate(${(1 - inL) * -1000} 0)`}>
        <rect x={0} y={0} width={1010} height={1080} fill="#F2C9B8" />
        <rect x={0} y={760} width={1010} height={320} fill="#C88A6A" stroke={C.ink} strokeWidth={8} />
        <Extra x={470} y={1000} s={1.35} shirt="#A8DADC" mood="angry" hair hairColor="#4A3426" />
        {/* hoá đơn phí trễ hạn dài thượt */}
        <g transform="translate(700 560) rotate(8)">
          <rect x={0} y={0} width={170} height={interpolate(f, [10, 60], [80, 420], clamp)} fill="#fff" stroke={C.ink} strokeWidth={5} />
          <text x={85} y={50} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={C.red}>
            LATE FEE
          </text>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={20} y={80 + i * 40} width={130} height={10} fill="#bbb" opacity={f > 10 + i * 6 ? 1 : 0} />
          ))}
        </g>
      </g>
      <g transform={`translate(${(1 - inR) * 1000} 0)`}>
        <rect x={910} y={0} width={1010} height={1080} fill="#CFE8C4" />
        <polygon points="910,0 1010,0 910,1080" fill="#F2C9B8" />
        <g transform={`translate(1450 ${1010 - Math.abs(Math.sin(f * 0.25)) * 40}) rotate(${Math.sin(f * 0.25) * 9}) scale(1.15)`}>
          <Board prop="glasses" grin shade="#8D93A0" />
        </g>
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (f * 3 + i * 23) % 120;
          return (
            <g key={i} transform={`translate(${1060 + rnd(i, 2) * 800} ${-40 + a * 9}) rotate(${a * 6 + i * 20})`}>
              <rect x={-44} y={-22} width={88} height={44} rx={4} fill="#7BC47F" stroke={C.ink} strokeWidth={4} />
              <circle r={12} fill="#CFE8C4" stroke={C.ink} strokeWidth={3} />
            </g>
          );
        })}
      </g>
      <path d="M1010,0 L910,1080" stroke="#fff" strokeWidth={20} />
      <path d="M1010,0 L910,1080" stroke={C.ink} strokeWidth={7} />
      <Pill text="CUSTOMERS" x={420} y={110} at={6} bg={C.red} size={52} rot={-3} />
      <Pill text="ACCOUNTANTS" x={1500} y={110} at={16} bg={C.green} size={52} rot={3} />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// C13 · YOU gõ ngón tay lên đồng xu → ĐÓNG BĂNG khung hình + bút đỏ khoanh "REMEMBER THIS"
const FREEZE_AT = 108;
const C13Scene: React.FC = () => {
  const f = useCurrentFrame();
  const taps = [20, 34, 48, 62];
  const lift = taps.reduce((m, t) => {
    const a = f - t;
    return a >= 0 && a < 14 ? Math.min(m, a < 4 ? (a / 4) * 0 : -Math.sin(((a - 4) / 10) * Math.PI) * 60) : m;
  }, 0);
  // đầu ngón tay chạm đỉnh đồng xu (1160, 848) khi gõ
  const ang = Math.PI * 0.66;
  const ox = 1206;
  const oy = 764 + (f < 20 ? -60 : lift);
  return (
    <Camera keys={[[0, { x: 960, y: 680, z: 1.25 }], [FREEZE_AT, { x: 980, y: 700, z: 1.35 }, EASE.smooth]]}>
      <Layer depth={0.7}>
        <g filter="url(#dofSoft)">
          <OfficeInterior frame={f} />
        </g>
      </Layer>
      <Layer>
        <Seat x={960} face={{ brow: "skeptical", eyes: "normal", mouth: "smirk", look: 0, pupil: 1.1 }} pose="seatForward" blink={useBlink(40)} />
      </Layer>
      <Layer depth={1.15}>
        <CeoDesk y={900} />
        <ellipse cx={1150} cy={892} rx={46} ry={14} fill="#000" opacity={0.25} />
        <Coin x={1150} y={880} r={40} spin={1} />
        {/* tay "của bạn" từ mép phải khung hình gõ lên đồng xu (góc nhìn ngôi thứ hai) */}
        <path d={`M2050,640 Q1620,${oy - 110} ${ox + 34},${oy - 24}`} stroke={C.ink} strokeWidth={84} fill="none" strokeLinecap="round" />
        <path d={`M2050,640 Q1620,${oy - 110} ${ox + 34},${oy - 24}`} stroke={C.navy} strokeWidth={68} fill="none" strokeLinecap="round" />
        <circle cx={ox + 30} cy={oy - 22} r={30} fill="#fff" stroke={C.ink} strokeWidth={6} />
        <Hand x={ox} y={oy} angle={ang} style="point" s={2.4} />
      </Layer>
    </Camera>
  );
};
const MarkerCircle = overlay(({ at }: { at: number }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const p = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: EASE.out });
  const t = interpolate(f, [12, 20], [0, 1], clamp);
  const L = 1100;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <path d="M1318,752 C1280,690 1100,686 1072,748 C1048,806 1200,840 1290,812 C1350,792 1336,722 1230,700" fill="none" stroke={C.red} strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
        <path d="M1470,560 Q1420,640 1340,700" stroke={C.red} strokeWidth={12} fill="none" strokeLinecap="round" opacity={t} />
        <path d="M1322,676 L1340,702 L1370,690" stroke={C.red} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={t} />
      </svg>
      <div style={{ position: "absolute", left: 1380, top: 340, fontFamily: "'Comic Sans MS', 'Marker Felt', " + FONT, fontWeight: 900, fontSize: 84, color: C.red, transform: `rotate(-8deg) scale(${t})`, transformOrigin: "left bottom", textShadow: "3px 3px 0 #fff" }}>
        REMEMBER
        <br />
        THIS.
      </div>
    </AbsoluteFill>
  );
});
const C13 = () => {
  const f = useCurrentFrame();
  const frozen = f >= FREEZE_AT;
  const flash = interpolate(f, [FREEZE_AT, FREEZE_AT + 6], [0.85, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: frozen ? "grayscale(0.75) sepia(0.35) contrast(1.08)" : undefined }}>
        <Svg>
          <Freeze frame={FREEZE_AT} active={frozen}>
            <C13Scene />
          </Freeze>
          <FilmLook tone="warm" vignette={frozen ? 0.6 : 0.35} />
        </Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: f >= FREEZE_AT ? flash : 0 }} />
      <MarkerCircle at={FREEZE_AT + 8} />
    </AbsoluteFill>
  );
};

/* ======================= DÒNG THỜI GIAN ======================= */

const SHOTS: [React.FC, number][] = [
  [C01, 120],
  [C02, 75],
  [C03, 60],
  [C04, 90],
  [C05, 120],
  [C06, 135],
  [C07, 165],
  [C08, 120],
  [C09, 75],
  [C10, 90],
  [C11, 165],
  [C12, 120],
  [C13, 195],
];

const LINES: [number, number, string, string?][] = [
  [0, 120, "To understand the fall, you need to understand the throne.", "the throne"],
  [120, 255, "Your company opened its first store in Dallas in 1985.", "1985"],
  [255, 375, "A businessman named Wayne Huizenga bought in two years later"],
  [375, 465, "and did one thing: build. Fast.", "build. Fast."],
  [465, 600, "At one point, a new store was opening roughly every day.", "every day"],
  [600, 765, "By the early 2000s, you're everywhere. Around nine thousand stores, worldwide.", "nine thousand stores"],
  [765, 885, "And you've found the most beautiful business model in retail.", "most beautiful"],
  [885, 960, "It's not the rentals."],
  [960, 1050, "It's what happens when people bring them back late.", "late"],
  [1050, 1215, "Late fees. Reports put them at hundreds of millions of dollars a year.", "hundreds of millions"],
  [1215, 1335, "Your customers hate them. Your accountants love them.", "love them"],
  [1335, 1443, "Remember that.", "Remember that."],
  [1443, 1530, "Because that money is going to matter more than Netflix ever did.", "more than Netflix"],
];

export const CH1_FRAMES = SHOTS.reduce((a, [, d]) => a + d, 0);

export const Ch1Empire: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {SHOTS.map(([Shot, d], i) => {
        const from = at;
        at += d;
        return (
          <Sequence key={i} from={from} durationInFrames={d}>
            <Shot />
          </Sequence>
        );
      })}
      {LINES.map(([from, to, text, hl], i) => (
        <Sequence key={`l${i}`} from={from} durationInFrames={to - from}>
          <Subtitle text={text} highlight={hl} />
        </Sequence>
      ))}
      <SfxTrack cues={CH1_SFX} />
    </AbsoluteFill>
  );
};
