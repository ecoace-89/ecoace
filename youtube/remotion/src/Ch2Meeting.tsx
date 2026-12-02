/**
 * CHƯƠNG 2 · THE MEETING (kịch bản cảnh 21–33) — 16 cảnh quay, 1845 frame (~61s @30fps)
 * Nhịp: Dallas 2000 → 3 vị khách (thẻ tên) → lời chào hàng (ghép puzzle) → giá $50M
 *       → nhịn cười → 🪑 HOT SEAT #1 → hồ sơ: kiến vs voi, xô thủng, bong bóng .com, dial-up
 *       → PASS (ai cũng vậy) → "WHAT NEXT?"
 * Nhân vật người thật chỉ là hình chibi chung chung + thẻ tên. Không logo thật.
 */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, EASE, Layer, useShake } from "./camera";
import { Extra, useBlink, YearTag } from "./kit";
import { C, FONT } from "./theme";
import { Cloud, FilmLook, HQTower, OfficeInterior, rnd, Skyline, Storefront } from "./world";
import { Board } from "./character/Cast";
import { Hand } from "./character/parts";
import { HotSeat } from "./HotSeat";
import { ChapterCard, Coin, GOLD, MONO, Pill, Rays } from "./overlays";
import { CH2_SFX } from "./Sfx";
import { chapterFrames, ChapterTrack, clamp, Line, Me, overlay, Seat, Slam, Svg } from "./stage";

/* ======================= NHÂN VẬT & ĐẠO CỤ ======================= */

const GUESTS = [
  { name: "REED HASTINGS", role: "CEO", shirt: "#F4A261", hair: false, glasses: false },
  { name: "MARC RANDOLPH", role: "CO-FOUNDER", shirt: "#90BE6D", hair: true, glasses: true },
  { name: "BARRY McCARTHY", role: "CFO", shirt: "#A8DADC", hair: false, glasses: false },
];
const Guest: React.FC<{ i: number; x: number; y: number; s?: number; walk?: number; bob?: number; mood?: "calm" | "happy" | "angry" | "panic" }> = ({ i, x, y, s = 1, walk = 0, bob = 0, mood = "calm" }) => {
  const g = GUESTS[i];
  return <Extra x={x} y={y} s={s} shirt={g.shirt} hair={g.hair} glasses={g.glasses} hairColor="#3A2E2A" walk={walk} bob={bob} mood={mood} />;
};

/** Thẻ tên kiểu game đối kháng đặt trên đầu nhân vật (nằm trong thế giới, đi theo máy quay; tránh vùng phụ đề) */
const FootPlate: React.FC<{ x: number; y: number; name: string; role: string; t: number }> = ({ x, y, name, role, t }) => {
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

/** Mảnh ghép puzzle 300×300 — `tab`: mấu lồi bên phải · `slot`: hốc lõm bên trái */
const PIECE_TAB = "M0,0 L300,0 L300,110 C340,90 380,110 380,150 C380,190 340,210 300,190 L300,300 L0,300 Z";
const PIECE_SLOT = "M0,0 L300,0 L300,300 L0,300 L0,190 C40,210 80,190 80,150 C80,110 40,90 0,110 Z";
const Piece: React.FC<{ kind: "tab" | "slot"; fill: string; label: string; icon: React.ReactNode }> = ({ kind, fill, label, icon }) => (
  <g>
    <path d={kind === "tab" ? PIECE_TAB : PIECE_SLOT} fill="#000" opacity={0.2} transform="translate(10 14)" />
    <path d={kind === "tab" ? PIECE_TAB : PIECE_SLOT} fill={fill} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
    <g transform="translate(150 120)">{icon}</g>
    <text x={150} y={262} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#fff" stroke={C.ink} strokeWidth={8} paintOrder="stroke">
      {label}
    </text>
  </g>
);
const GlobeIcon = () => (
  <g>
    <circle r={70} fill="#7EC8E8" stroke={C.ink} strokeWidth={7} />
    <path d="M-40,-40 Q-10,-20 10,-50 Q50,-20 30,10 Q0,30 -20,10 Q-50,0 -40,-40 Z" fill={C.green} stroke={C.ink} strokeWidth={5} />
    <ellipse rx={70} ry={26} fill="none" stroke={C.ink} strokeWidth={4} opacity={0.5} />
  </g>
);
const StoreIcon = () => (
  <g transform="translate(-80 -96) scale(0.4) translate(0 -260)">
    <Storefront x={0} lit i={2} />
  </g>
);

/** Chú voi (= bạn, đeo cà vạt đỏ) — quay mặt sang trái */
const Elephant: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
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
const Ant: React.FC<{ x: number; y: number; s?: number; f: number; look?: number; sweat?: boolean }> = ({ x, y, s = 1, f, look = -1, sweat }) => {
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

const Bubble: React.FC<{ x: number; y: number; text: string; t: number; w?: number; size?: number; tail?: "left" | "right" | "down" }> = ({ x, y, text, t, w = 300, size = 44, tail = "down" }) => {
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

const Source = overlay(({ text, at = 10 }: { text: string; at?: number }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 50, top: 50, opacity: interpolate(f, [at, at + 8], [0, 1], clamp), fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#fff", background: "rgba(20,18,28,0.78)", padding: "6px 16px", borderRadius: 8 }}>
      {text}
    </div>
  );
});

/* ======================= 16 CẢNH ======================= */

// D01 · EST: nắng chói Dallas, tilt từ mặt trời xuống toà tháp kính
const D01 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 200, z: 1.15 }], [75, { x: 960, y: 560, z: 1.05 }, EASE.smooth]]}>
        <Layer depth={0.15}>
          <defs>
            <linearGradient id="d01sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5FB6E0" />
              <stop offset="1" stopColor="#FCE7B8" />
            </linearGradient>
            <radialGradient id="d01sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFBE6" />
              <stop offset="40%" stopColor="#FFE58A" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#FFE58A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={-1500} y={-1500} width={5000} height={3600} fill="url(#d01sky)" />
          <circle cx={1300} cy={-60} r={360} fill="url(#d01sun)" />
          <circle cx={1300} cy={-60} r={90} fill="#FFFBE6" stroke={C.ink} strokeWidth={6} />
        </Layer>
        <Layer depth={0.3}>
          <Rays cx={1300} cy={-60} n={16} len={1600} op={0.16} rot={f * 0.2} color="#FFF6C8" />
          <Cloud x={200 + f * 1.5} y={160} s={1.1} />
          <Cloud x={900 + f} y={330} s={0.8} />
        </Layer>
        <Layer depth={0.55}>
          <Skyline x0={-600} x1={2600} base={1000} seed={3} scale={1.1} />
        </Layer>
        <Layer>
          <HQTower x={960} base={1180} />
          <Skyline x0={-400} x1={560} base={1180} seed={9} scale={1.3} />
          <Skyline x0={1360} x1={2400} base={1180} seed={10} scale={1.3} />
          {/* loé sáng trên kính */}
          <polygon points={`${820 + ((f * 9) % 400)},120 ${880 + ((f * 9) % 400)},120 ${780 + ((f * 9) % 400)},700 ${720 + ((f * 9) % 400)},700`} fill="#fff" opacity={0.25} />
        </Layer>
      </Camera>
      <ChapterCard num={2} title="THE MEETING" at={12} out={64} />
      <YearTag year="2000" />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D02 · Truck ngang qua 3 vị khách, thẻ tên trượt vào dưới chân từng người
const D02 = () => {
  const f = useCurrentFrame();
  const xs = [520, 1040, 1560];
  const at = [30, 75, 125];
  return (
    <Svg>
      <Camera keys={[[0, { x: 520, y: 700, z: 1.35 }], [45, { x: 560, y: 700, z: 1.35 }], [90, { x: 1040, y: 700, z: 1.35 }], [140, { x: 1540, y: 700, z: 1.35 }], [195, { x: 1560, y: 690, z: 1.4 }]]}>
        <Layer depth={0.8}>
          <rect x={-800} y={-400} width={3600} height={1400} fill="#EADFCB" />
          <rect x={-800} y={720} width={3600} height={300} fill="#D4C3A4" />
          <line x1={-800} y1={720} x2={2800} y2={720} stroke={C.ink} strokeWidth={6} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={-300 + i * 520} y={180} width={300} height={380} rx={8} fill="#BFE3F2" stroke={C.ink} strokeWidth={8} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={`p${i}`} transform={`translate(${-60 + i * 520} 720)`}>
              <rect x={-36} y={-90} width={72} height={90} rx={8} fill="#C0714F" stroke={C.ink} strokeWidth={6} />
              <ellipse cx={0} cy={-130} rx={60} ry={50} fill={C.green} stroke={C.ink} strokeWidth={6} />
            </g>
          ))}
        </Layer>
        <Layer>
          <rect x={-800} y={1000} width={3600} height={300} fill="#A88F6E" />
          {xs.map((x, i) => (
            <Guest key={i} i={i} x={x} y={980} s={1.3} bob={Math.sin(f * 0.15 + i) * 3} mood={i === 0 ? "happy" : "calm"} />
          ))}
          {/* đạo cụ trên tay */}
          <g transform="translate(600 820) rotate(-8)">
            <rect x={-50} y={-34} width={100} height={64} rx={6} fill="#555" stroke={C.ink} strokeWidth={5} />
            <rect x={-42} y={-28} width={84} height={48} fill="#9FD3E8" />
          </g>
          <g transform="translate(1130 820) rotate(10)">
            <rect x={-14} y={-70} width={28} height={140} rx={10} fill="#fff" stroke={C.ink} strokeWidth={5} />
          </g>
          <g transform="translate(1650 840)">
            <rect x={-56} y={-40} width={112} height={80} rx={8} fill="#6B4A2E" stroke={C.ink} strokeWidth={6} />
            <rect x={-20} y={-56} width={40} height={18} rx={6} fill="none" stroke={C.ink} strokeWidth={6} />
          </g>
          {xs.map((x, i) => (
            <FootPlate key={`n${i}`} x={x} y={430} name={GUESTS[i].name} role={GUESTS[i].role} t={f - at[i]} />
          ))}
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D03 · Hai cảnh: Hastings trình bày trên bảng lật, YOU ngồi nghe nghi ngờ
const D03 = () => {
  const f = useCurrentFrame();
  const show = (at: number) => interpolate(f, [at, at + 8], [0, 1], clamp);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [90, { x: 880, y: 540, z: 1.1 }, EASE.smooth]]}>
        <Layer>
          <OfficeInterior frame={f + 300} />
          {/* bảng lật */}
          <g transform="translate(700 260)">
            <path d="M40,520 L-40,820 M480,520 L560,820 M260,520 L260,820" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
            <rect x={0} y={0} width={520} height={520} rx={10} fill="#fff" stroke={C.ink} strokeWidth={9} />
            <text x={260} y={70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill={C.ink}>
              THE PITCH
            </text>
            <g opacity={show(8)} transform="translate(130 230) scale(0.9)">
              <GlobeIcon />
            </g>
            <g opacity={show(22)} transform="translate(390 230) scale(0.9)">
              <StoreIcon />
            </g>
            <text x={130} y={370} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#2F5DA8" opacity={show(8)}>
              ONLINE
            </text>
            <text x={130} y={410} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#666" opacity={show(8)}>
              THEY RUN IT
            </text>
            <text x={390} y={370} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={C.red} opacity={show(22)}>
              STORES
            </text>
            <text x={390} y={410} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#666" opacity={show(22)}>
              YOU RUN IT
            </text>
            <path d="M200,220 L320,220 M300,205 L320,220 L300,235 M320,250 L200,250 M220,235 L200,250 L220,265" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={show(36)} />
          </g>
          <Guest i={0} x={470} y={1000} s={1.15} bob={Math.sin(f * 0.2) * 4} mood="happy" />
          <Seat x={1580} face={{ brow: "skeptical", eyes: "squint", mouth: "flat", look: -1 }} pose="seatForward" blink={useBlink(8)} />
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D04 · ECU hai bàn tay ghép 2 mảnh puzzle ONLINE + STORES → "THE FUTURE"
const D04 = () => {
  const f = useCurrentFrame();
  const snap = 32;
  const t = interpolate(f, [0, snap], [0, 1], { ...clamp, easing: EASE.in });
  const off = (1 - t) * 420;
  const glow = interpolate(f, [snap, snap + 6, snap + 30], [0, 1, 0.35], clamp);
  const shake = useShake(snap, 10, 8);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [90, { x: 960, y: 540, z: 1.1 }, EASE.smooth]]} shake={shake}>
        <Layer depth={0.4}>
          <defs>
            <radialGradient id="d04" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#FFE9B0" />
              <stop offset="100%" stopColor="#E59A55" />
            </radialGradient>
          </defs>
          <rect x={-800} y={-600} width={3600} height={2400} fill="url(#d04)" />
          <Rays cx={960} cy={540} op={0.25 * glow} rot={f * 0.4} color="#FFFBE6" />
        </Layer>
        <Layer>
          <circle cx={960} cy={540} r={420} fill="#FFFBE6" opacity={0.5 * glow} />
          <g transform={`translate(${660 - off} 390)`}>
            {/* tay khách (áo cam) */}
            <path d="M-560,420 Q-260,330 -50,150" stroke={C.ink} strokeWidth={92} fill="none" strokeLinecap="round" />
            <path d="M-560,420 Q-260,330 -50,150" stroke="#F4A261" strokeWidth={76} fill="none" strokeLinecap="round" />
            <Piece kind="tab" fill="#2F5DA8" label="ONLINE" icon={<GlobeIcon />} />
            <Hand x={-20} y={130} angle={-0.2} style="open" s={2.6} />
          </g>
          <g transform={`translate(${960 + off} 390)`}>
            {/* tay YOU (vest navy) */}
            <path d="M860,420 Q560,330 350,150" stroke={C.ink} strokeWidth={92} fill="none" strokeLinecap="round" />
            <path d="M860,420 Q560,330 350,150" stroke={C.navy} strokeWidth={76} fill="none" strokeLinecap="round" />
            <Piece kind="slot" fill="#F6C445" label="STORES" icon={<StoreIcon />} />
            <Hand x={320} y={130} angle={Math.PI + 0.2} style="open" s={2.6} />
          </g>
        </Layer>
      </Camera>
      <Pill text="TOGETHER = THE FUTURE" x={960} y={150} at={snap + 4} bg={GOLD} color={C.ink} size={64} rot={-2} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D05 · Thẻ giá rơi xuống, đung đưa trên mảnh ghép: $50M
const D05 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: f - 6, fps, config: { damping: 10 } });
  const sw = 26 * Math.exp(-0.04 * Math.max(0, f - 12)) * Math.cos(Math.max(0, f - 12) * 0.22);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [90, { x: 960, y: 520, z: 1.16 }, EASE.smooth]]}>
        <Layer depth={0.4}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#E8B07A" />
        </Layer>
        <Layer>
          <g transform="translate(660 470) scale(0.85)">
            <Piece kind="tab" fill="#2F5DA8" label="ONLINE" icon={<GlobeIcon />} />
            <g transform="translate(300 0)">
              <Piece kind="slot" fill="#F6C445" label="STORES" icon={<StoreIcon />} />
            </g>
          </g>
          <g transform={`translate(1130 ${-420 + drop * 720}) rotate(${sw})`}>
            <line x1={0} y1={-800} x2={0} y2={0} stroke={C.ink} strokeWidth={5} />
            <g transform="rotate(-8)">
              <path d="M-40,0 L40,0 L170,40 L170,200 L-170,200 L-170,40 Z" fill="#FFF7E6" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
              <circle cx={0} cy={28} r={14} fill="#E8B07A" stroke={C.ink} strokeWidth={5} />
              <text x={0} y={160} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill={C.green} stroke={C.ink} strokeWidth={6} paintOrder="stroke">
                $50M
              </text>
            </g>
          </g>
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D06 · Toàn cảnh bàn họp: phe bạn rung người nhịn cười
const D06 = () => {
  const f = useCurrentFrame();
  const jit = (k: number) => Math.sin(f * 1.6 + k) * 3;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [60, { x: 1040, y: 540, z: 1.06 }, EASE.smooth]]}>
        <Layer>
          <OfficeInterior frame={f + 500} />
          {[0, 1, 2].map((i) => (
            <Guest key={i} i={i} x={260 + i * 170} y={1000} s={1.0} />
          ))}
          <g transform={`translate(${1070 + jit(1)} 1000) scale(0.82)`}>
            <Board prop="glasses" shade="#8D93A0" />
          </g>
          <g transform={`translate(${1660 + jit(2)} 1000) scale(0.82)`}>
            <Board prop="clipboard" shade="#7C828E" />
          </g>
          <Seat x={1360 + jit(3) * 0.6} face={{ brow: "worried", eyes: "happy", mouth: "puff", symbols: ["tears"] }} pose="seatForward" />
          <rect x={880} y={790} width={1100} height={40} rx={10} fill="#7A4E2D" stroke={C.ink} strokeWidth={8} />
          <rect x={900} y={826} width={1060} height={300} fill="#8C5A3C" stroke={C.ink} strokeWidth={8} />
          <Bubble x={1030} y={430} text="pfft…" t={f - 10} w={200} size={40} />
          <Bubble x={1700} y={430} text="*snort*" t={f - 24} w={230} size={40} />
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D07 · CU YOU: mím môi, má phồng, mắt rưng rưng nước (rung nhẹ)
const D07 = () => {
  const f = useCurrentFrame();
  const sh = Math.sin(f * 1.8) * 2;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960 + sh, y: 480, z: 2.9 }], [90, { x: 960 + sh, y: 470, z: 3.2 }, EASE.smooth]]}>
        <Layer depth={0.6}>
          <g filter="url(#dof)">
            <OfficeInterior frame={f + 560} />
          </g>
        </Layer>
        <Layer>
          <Seat x={960} face={{ brow: "worried", eyes: "happy", mouth: "puff", symbols: ["tears", "sweat"] }} pose="seatForward" tilt={Math.sin(f * 0.9) * 2} />
        </Layer>
      </Camera>
      <Source text={'Source: Marc Randolph, "That Will Never Work" (2019)'} at={8} />
      <FilmLook tone="warm" vignette={0.5} />
    </Svg>
  );
};

// D08 · 🪑 HOT SEAT #1: BUY hay PASS?
const D08 = () => (
  <HotSeat
    question="SO, CEO… WHAT DO YOU DO?"
    options={[
      { label: "BUY", sub: "$50 MILLION", color: C.green },
      { label: "PASS", sub: "SAY NO", color: C.red },
    ]}
    dur={150}
  />
);

// D09 · Top shot: tập hồ sơ "DUE DILIGENCE" mở ra, 4 mục cần biết
const D09 = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [14, 34], [0, 1], { ...clamp, easing: EASE.smooth });
  const sx = Math.cos(Math.PI * t);
  const items = ["THEIR SIZE", "THEIR MONEY", "THE MARKET", "THE TECH"];
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.05 }], [90, { x: 1040, y: 540, z: 1.15 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#8C5A3C" />
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d={`M-800,${i * 90 - 100} Q600,${i * 90 - 60} 2800,${i * 90 - 110}`} stroke="#7A4C31" strokeWidth={6} fill="none" />
          ))}
          {/* trang trong */}
          <rect x={780} y={170} width={620} height={760} rx={10} fill="#E9C98E" stroke={C.ink} strokeWidth={8} />
          <rect x={810} y={200} width={560} height={700} fill="#FFFDF6" stroke={C.ink} strokeWidth={5} />
          <text x={1090} y={290} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={C.ink}>
            WHAT YOU KNOW
          </text>
          <text x={1090} y={336} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={28} fill="#888">
            DALLAS · 2000
          </text>
          {items.map((it, i) => {
            const o = interpolate(f, [36 + i * 10, 44 + i * 10], [0, 1], clamp);
            return (
              <g key={it} opacity={o} transform={`translate(860 ${420 + i * 110})`}>
                <rect x={0} y={-44} width={56} height={56} rx={8} fill="#fff" stroke={C.ink} strokeWidth={6} />
                <text x={86} y={0} fontFamily={FONT} fontWeight={900} fontSize={48} fill={C.ink}>
                  {it}
                </text>
              </g>
            );
          })}
          {/* bìa hồ sơ lật sang trái quanh gáy */}
          <g transform={`translate(780 0) scale(${sx} 1) translate(-780 0)`}>
            <rect x={780} y={170} width={620} height={760} rx={10} fill={sx > 0 ? "#E2B868" : "#C99A4A"} stroke={C.ink} strokeWidth={8} />
            {sx > 0 && (
              <g transform="translate(1090 540) rotate(-10)">
                <rect x={-250} y={-60} width={500} height={120} rx={12} fill="none" stroke={C.red} strokeWidth={10} />
                <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill={C.red}>
                  DUE DILIGENCE
                </text>
              </g>
            )}
          </g>
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D10 · Macro chú kiến → kéo máy ra: một con voi khổng lồ
const D10 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 560, y: 850, z: 4.2 }], [20, { x: 560, y: 850, z: 4.0 }], [70, { x: 960, y: 540, z: 1.0 }, EASE.smooth], [150, { x: 960, y: 540, z: 1.05 }]]}>
        <Layer depth={0.4}>
          <rect x={-800} y={-600} width={3600} height={1500} fill="#BFE3F2" />
          <Cloud x={400} y={160} s={1} />
          <Cloud x={1500} y={240} s={0.8} />
        </Layer>
        <Layer>
          <rect x={-800} y={880} width={3600} height={600} fill="#A8C686" />
          <line x1={-800} y1={880} x2={2800} y2={880} stroke={C.ink} strokeWidth={6} />
          <Ant x={520} y={884} s={0.5} f={f} look={1} sweat={f > 60} />
          <Elephant x={1330} y={884} s={1.0} f={f} />
        </Layer>
      </Camera>
      <Pill text="A FEW HUNDRED THOUSAND SUBSCRIBERS" x={560} y={760} at={74} bg="#FFF7E6" color={C.ink} size={36} rot={-3} />
      <Pill text="MILLIONS OF CUSTOMERS" x={1300} y={120} at={88} bg={GOLD} color={C.ink} size={56} rot={2} />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// D11 · Chú kiến xách xô thủng — tiền chảy ra không ngừng
const D11 = () => {
  const f = useCurrentFrame();
  const holes: [number, number][] = [
    [1150, 690],
    [1230, 720],
    [1300, 680],
  ];
  return (
    <Svg>
      <Camera keys={[[0, { x: 1000, y: 600, z: 1.05 }], [135, { x: 1060, y: 600, z: 1.15 }, EASE.smooth]]}>
        <Layer depth={0.5}>
          <rect x={-800} y={-600} width={3600} height={1500} fill="#F2D9C2" />
          <Rays cx={1200} cy={700} op={0.08} rot={f * 0.2} color="#E63946" />
        </Layer>
        <Layer>
          <rect x={-800} y={880} width={3600} height={600} fill="#C9A982" />
          <line x1={-800} y1={880} x2={2800} y2={880} stroke={C.ink} strokeWidth={6} />
          <Ant x={820} y={884} s={2.4} f={f} look={1} sweat />
          {/* xô */}
          <path d="M1000,560 Q1220,420 1440,560" stroke={C.ink} strokeWidth={8} fill="none" />
          <path d="M1060,560 L1380,560 L1340,800 L1100,800 Z" fill="#9AA0AC" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
          <ellipse cx={1220} cy={560} rx={160} ry={30} fill="#7C828E" stroke={C.ink} strokeWidth={7} />
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={1110 + i * 34} y={530 - (i % 2) * 14} width={60} height={30} rx={4} fill="#7BC47F" stroke={C.ink} strokeWidth={4} transform={`rotate(${-20 + i * 9} ${1140 + i * 34} 545)`} />
          ))}
          {holes.map(([hx, hy], k) => (
            <g key={k}>
              <circle cx={hx} cy={hy} r={10} fill={C.ink} />
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (f * 1.4 + i * 10 + k * 7) % 80;
                return (
                  <g key={i} transform={`translate(${hx + Math.sin(a * 0.15 + i) * 16 + k * 4} ${hy + a * 2.4}) rotate(${a * 5 + i * 30})`} opacity={a < 70 ? 1 : 0}>
                    <rect x={-24} y={-12} width={48} height={24} rx={3} fill="#7BC47F" stroke={C.ink} strokeWidth={3} />
                  </g>
                );
              })}
            </g>
          ))}
          {/* vũng tiền dưới đất */}
          <ellipse cx={1240} cy={884} rx={170} ry={24} fill="#7BC47F" stroke={C.ink} strokeWidth={5} opacity={0.9} />
          {[0, 1, 2].map((i) => (
            <Coin key={i} x={1150 + i * 70} y={874} r={18} spin={0.5} />
          ))}
        </Layer>
      </Camera>
      <Pill text="− TENS OF MILLIONS $ / YEAR" x={760} y={170} at={20} bg={C.red} size={56} rot={-2} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D12 · Bong bóng ".com" vỡ tung → lá ".com" rụng như mùa thu, biểu đồ lao dốc
const D12 = () => {
  const f = useCurrentFrame();
  const pop = 24;
  const chart = interpolate(f, [30, 120], [0, 1], clamp);
  const pts = [
    [200, 600],
    [420, 420],
    [620, 260],
    [760, 200],
    [900, 380],
    [1080, 560],
    [1300, 700],
    [1520, 800],
  ];
  const n = Math.max(2, Math.ceil(chart * pts.length));
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.12 }], [150, { x: 960, y: 560, z: 1.0 }, EASE.smooth]]}>
        <Layer depth={0.5}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#F4E3C3" />
          {[200, 400, 600, 800].map((y) => (
            <line key={y} x1={100} y1={y} x2={1800} y2={y} stroke="#E2CDA6" strokeWidth={3} />
          ))}
          <polyline points={pts.slice(0, n).map((p) => p.join(",")).join(" ")} fill="none" stroke={C.red} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" opacity={0.75} />
          <text x={140} y={170} fontFamily={MONO} fontWeight={800} fontSize={34} fill="#B08A5A">
            DOT-COM STOCKS · 2000
          </text>
        </Layer>
        <Layer>
          <rect x={-800} y={900} width={3600} height={600} fill="#B98B5C" />
          {/* cây */}
          <path d="M960,900 L940,560 Q900,480 800,440 M940,600 Q1000,500 1110,470 M950,520 Q960,440 930,380" stroke="#6B4A2E" strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d="M970,900 L950,560" stroke="#6B4A2E" strokeWidth={60} strokeLinecap="round" />
          {/* lá .com: còn trên cây → rụng dần */}
          {Array.from({ length: 34 }).map((_, i) => {
            const fall = 40 + i * 3;
            const a = f - fall;
            const bx = 760 + rnd(i, 2) * 420;
            const by = 340 + rnd(i, 3) * 200;
            const y = a < 0 ? by : Math.min(890, by + a * 6);
            const x = bx + (a < 0 ? 0 : Math.sin(a * 0.15 + i) * 40 + a * 1.2);
            const r = a < 0 ? (rnd(i, 4) - 0.5) * 30 : Math.sin(a * 0.2 + i) * 40;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${y >= 890 ? 80 + i * 7 : r})`}>
                <rect x={-46} y={-20} width={92} height={40} rx={20} fill={["#F4A261", "#E76F51", "#E9C46A", "#90BE6D"][i % 4]} stroke={C.ink} strokeWidth={4} />
                <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={C.ink}>
                  .com
                </text>
              </g>
            );
          })}
          {/* bong bóng */}
          {f < pop ? (
            <g transform={`translate(1450 ${400 - f * 2}) scale(${1 + f * 0.012})`}>
              <circle r={170} fill="#BFE3F2" opacity={0.45} stroke={C.ink} strokeWidth={6} />
              <path d="M-100,-80 Q-60,-130 0,-140" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />
              <text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill={C.ink}>
                .com
              </text>
            </g>
          ) : (
            f < pop + 16 &&
            Array.from({ length: 12 }).map((_, i) => {
              const a = ((i / 12) * Math.PI * 2);
              const d = (f - pop) * 18;
              return <circle key={i} cx={1450 + Math.cos(a) * d} cy={352 + Math.sin(a) * d} r={10 * (1 - (f - pop) / 16)} fill="#BFE3F2" stroke={C.ink} strokeWidth={3} />;
            })
          )}
        </Layer>
      </Camera>
      <Slam text="POP!" at={pop} size={150} y={-260} color="#BFE3F2" rot={8} />
      <YearTag year="2000" />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D13 · Máy tính dial-up: tải 1 bộ phim… 0.01%, còn 27 giờ → "SCIENCE FICTION."
const D13 = () => {
  const f = useCurrentFrame();
  const pct = interpolate(f, [10, 150], [0, 0.01], clamp);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [110, { x: 900, y: 470, z: 1.35 }, EASE.smooth], [165, { x: 900, y: 470, z: 1.4 }]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#D9CDB6" />
          <rect x={-800} y={820} width={3600} height={600} fill="#8C5A3C" stroke={C.ink} strokeWidth={8} />
          {/* màn hình CRT */}
          <rect x={460} y={180} width={880} height={640} rx={40} fill="#E8DFC8" stroke={C.ink} strokeWidth={10} />
          <rect x={520} y={230} width={760} height={500} rx={24} fill="#1E3A5F" stroke={C.ink} strokeWidth={8} />
          <rect x={560} y={270} width={680} height={420} fill="#C9CED8" stroke={C.ink} strokeWidth={5} />
          <rect x={560} y={270} width={680} height={52} fill="#2F5DA8" />
          <text x={580} y={306} fontFamily={MONO} fontWeight={800} fontSize={28} fill="#fff">
            Downloading: MOVIE.avi
          </text>
          <text x={600} y={400} fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.ink}>
            {pct.toFixed(2)}% complete
          </text>
          <rect x={600} y={430} width={600} height={50} fill="#fff" stroke={C.ink} strokeWidth={5} />
          <rect x={604} y={434} width={Math.max(3, 592 * pct * 40)} height={42} fill="#2F5DA8" />
          <text x={600} y={550} fontFamily={MONO} fontWeight={800} fontSize={32} fill={C.red}>
            Time left: ~27 hours
          </text>
          <text x={600} y={610} fontFamily={MONO} fontWeight={700} fontSize={28} fill="#555">
            56K modem · 1 phone line
          </text>
          <path d="M760,820 L740,880 L1060,880 L1040,820 Z" fill="#E8DFC8" stroke={C.ink} strokeWidth={8} />
          {/* modem + đèn nháy */}
          <rect x={1400} y={760} width={300} height={70} rx={12} fill="#E8DFC8" stroke={C.ink} strokeWidth={7} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={1450 + i * 60} cy={795} r={10} fill={(f + i * 5) % 12 < 6 ? "#5CFF7A" : "#2A5A32"} stroke={C.ink} strokeWidth={3} />
          ))}
          <path d="M1700,800 Q1800,800 1820,900" stroke={C.ink} strokeWidth={8} fill="none" />
          <path d="M520,930 L1300,930 L1360,1010 L460,1010 Z" fill="#E8DFC8" stroke={C.ink} strokeWidth={8} />
          {/* mạng nhện cho vui */}
          <g opacity={interpolate(f, [80, 110], [0, 0.8], clamp)} stroke="#fff" strokeWidth={3} fill="none">
            <path d="M1340,180 L1220,300 M1340,180 L1240,190 M1340,180 L1330,290 M1260,200 Q1290,240 1335,230 M1240,250 Q1290,280 1334,262" />
          </g>
        </Layer>
      </Camera>
      <Slam text="SCIENCE FICTION." at={128} size={150} y={-60} color="#7DF9FF" rot={-3} />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// D14 · YOU lắc đầu lịch sự, khách ra về
const D14 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [75, { x: 1000, y: 560, z: 1.06 }, EASE.smooth]]}>
        <Layer>
          <OfficeInterior frame={f + 700} />
          <rect x={60} y={250} width={280} height={570} fill="#FFF3C4" stroke={C.ink} strokeWidth={8} />
          {[0, 1, 2].map((i) => (
            <Guest key={i} i={i} x={interpolate(f, [8, 75], [760 - i * 150, 300 - i * 150], clamp)} y={1000} s={0.95} walk={f * 0.45 + i} />
          ))}
          <Me x={1380} y={1000} s={0.9} face={{ brow: "neutral", eyes: "happy", mouth: "smile" }} tilt={Math.sin(f * 0.35) * 8} pose="stand" />
          <Bubble x={1500} y={300} text="Thanks… but no." t={f - 6} w={430} size={44} tail="left" />
        </Layer>
      </Camera>
      <YearTag year="2000" />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// D15 · Hàng CEO đồng loạt gật gù: "PASS."
const D15 = () => {
  const f = useCurrentFrame();
  const says = ["PASS.", "NOPE.", "NO WAY.", "PASS.", "HARD PASS."];
  const shades = ["#8D93A0", "#7C828E", "#9AA0AC", "#6E7480", "#8D93A0"];
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 580, z: 1.08 }], [75, { x: 960, y: 560, z: 1.0 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#E3E7EE" />
          <rect x={-800} y={900} width={3600} height={600} fill="#B8BFCC" />
          {says.map((t, i) => (
            <g key={i}>
              <g transform={`translate(${260 + i * 350} ${960 + Math.abs(Math.sin(f * 0.3 + i)) * -10}) scale(0.72)`}>
                <Board shade={shades[i]} prop={i % 2 ? "glasses" : "none"} />
              </g>
              <Bubble x={260 + i * 350} y={470} text={t} t={f - 6 - i * 8} w={t.length > 6 ? 280 : 210} size={42} />
            </g>
          ))}
        </Layer>
      </Camera>
      <Pill text="MOST CEOs IN 2000" x={960} y={110} at={4} bg={C.ink} size={56} rot={-1} />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// D16 · "WHY NO?" bị gạch → "WHAT NEXT?" — phong bì đỏ bay ngang nền (báo trước Chương 3)
const BigWords = overlay(({ cross, next }: { cross: number; next: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame: f - 6, fps, config: { damping: 13 } });
  const c = interpolate(f, [cross, cross + 10], [0, 1], clamp);
  const p2 = spring({ frame: f - next, fps, config: { damping: 9 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 110 }}>
      <div style={{ position: "relative", display: "inline-block", alignSelf: "flex-start", transform: `scale(${p1}) rotate(-2deg)`, transformOrigin: "left center" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 130, color: "#fff", WebkitTextStroke: `8px ${C.ink}`, paintOrder: "stroke fill", opacity: 1 - c * 0.45 }}>WHY NO?</div>
        <svg width={620} height={160} style={{ position: "absolute", left: 0, top: 10 }}>
          <path d="M10,110 Q300,40 600,60" stroke={C.red} strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray={640} strokeDashoffset={640 * (1 - c)} />
        </svg>
      </div>
      <div style={{ alignSelf: "flex-start", marginTop: 10, transform: `scale(${p2}) rotate(-4deg)`, transformOrigin: "left center", fontFamily: FONT, fontWeight: 900, fontSize: 170, color: GOLD, WebkitTextStroke: `10px ${C.ink}`, paintOrder: "stroke fill" }}>WHAT NEXT?</div>
    </AbsoluteFill>
  );
});
const D16 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [165, { x: 1060, y: 520, z: 1.14 }, EASE.smooth]]}>
        <Layer depth={0.4}>
          <defs>
            <radialGradient id="d16" cx="65%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#5A2230" />
              <stop offset="100%" stopColor="#140A10" />
            </radialGradient>
          </defs>
          <rect x={-800} y={-600} width={3600} height={2400} fill="url(#d16)" />
          {Array.from({ length: 14 }).map((_, i) => {
            const x = ((f * (3 + rnd(i, 2) * 4) + rnd(i, 3) * 2600) % 2800) - 400;
            const y = 80 + rnd(i, 4) * 900;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f * 0.05 + i) * 20}) scale(${0.5 + rnd(i, 5) * 0.6})`} opacity={0.55}>
                <rect x={-90} y={-55} width={180} height={110} rx={10} fill={C.envelope} stroke={C.ink} strokeWidth={6} />
                <path d="M-90,-50 L0,15 L90,-50" stroke={C.ink} strokeWidth={6} fill="none" />
              </g>
            );
          })}
        </Layer>
        <Layer>
          <ellipse cx={1400} cy={1010} rx={260} ry={40} fill="#000" opacity={0.3} />
          <Me x={1400} y={1010} s={0.95} face={{ brow: "skeptical", eyes: "normal", mouth: "flat", look: 0, pupil: 1.1 }} pose="stand" blink={useBlink(30)} />
        </Layer>
      </Camera>
      <BigWords cross={62} next={95} />
      <FilmLook tone="night" vignette={0.55} />
    </Svg>
  );
};

/* ======================= DÒNG THỜI GIAN ======================= */

const SHOTS: [React.FC, number][] = [
  [D01, 75],
  [D02, 195],
  [D03, 90],
  [D04, 90],
  [D05, 90],
  [D06, 60],
  [D07, 90],
  [D08, 150],
  [D09, 90],
  [D10, 150],
  [D11, 135],
  [D12, 150],
  [D13, 165],
  [D14, 75],
  [D15, 75],
  [D16, 165],
];

const LINES: Line[] = [
  [0, 75, "Dallas. The year 2000.", "2000"],
  [75, 170, "The three visitors are Reed Hastings, Marc Randolph,"],
  [170, 270, "and their finance chief, Barry McCarthy."],
  [270, 360, "Their pitch: Netflix runs your website. You run the stores.", "You run the stores."],
  [360, 450, "Together, you own the future.", "own the future"],
  [450, 540, "Price tag? Fifty million dollars.", "Fifty million dollars."],
  [540, 690, "According to Randolph, your side of the table struggled not to laugh.", "struggled not to laugh"],
  [690, 840, "So, CEO… what do you do?", "what do you do?"],
  [840, 930, "Before you answer, look at what you know.", "what you know"],
  [930, 1080, "Netflix has only a few hundred thousand subscribers. You have millions of customers.", "millions of customers"],
  [1080, 1215, "Netflix is bleeding money. Tens of millions of dollars a year.", "bleeding money"],
  [1215, 1365, "And the dot-com bubble is bursting. Internet companies are dropping like flies.", "bursting"],
  [1365, 1530, "Oh, and most homes are still on dial-up. Streaming a movie? Science fiction.", "Science fiction."],
  [1530, 1680, "So you pass. And honestly? Most CEOs would have done the same.", "Most CEOs"],
  [1680, 1845, "The real question isn't why you said no. It's what you did next.", "what you did next"],
];

export const CH2_FRAMES = chapterFrames(SHOTS);
export const Ch2Meeting: React.FC = () => <ChapterTrack shots={SHOTS} lines={LINES} sfx={CH2_SFX} />;
