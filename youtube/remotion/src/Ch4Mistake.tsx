import { VO } from "./vo/timing";
import { Box, Cam3, Cutout, Plane, Space, viewFor } from "./space";
/**
 * CHƯƠNG 4 · THE REAL MISTAKE (kịch bản cảnh 47–57) — 20 cảnh, 1920 frame (~64s @30fps)
 * Nhịp: hoá đơn dài chạm đất → 2 hố đen hút tiền → núi vàng cạn → bóng bay lợi nhuận xì hơi
 *       → cổ đông giận đỏ mặt → nhà đầu tư Carl Icahn + mây giông → đối đầu vì tiền → bảng trắng "ONLINE = đốt tiền"
 *       → cãi nhau 2007 → ghế xoay, YOU bị bật khỏi ghế → HOT SEAT #2 (PROFIT NOW / FUTURE LATER)
 *       → CEO mới Jim Keyes ôm két → phong bì xanh khựng lại rồi rơi → đèn rọi quay về cửa hàng
 *       → họp báo 2008 → radar trống, khủng long phong bì đỏ tiến tới → bản đồ: không phải chữ "NO" năm 2000,
 *       mà là cú QUAY ĐẦU năm 2007 (đóng băng + bút đỏ khoanh).
 * Người thật = Extra chibi chung chung + thẻ tên. Số liệu chỉ theo kịch bản ("reportedly" kèm chú thích).
 */
import React from "react";
import { AbsoluteFill, Freeze, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, CamKey, EASE, Layer, useShake } from "./camera";
import { Envelope, Extra, useBlink, YearTag } from "./kit";
import { C, FONT } from "./theme";
import { CeoDesk, Cloud, FilmLook, OfficeInterior, rnd, Sky, Skyline, Storefront } from "./world";
import { Board } from "./character/Cast";
import { RedChair } from "./character/Chair";
import { Hand } from "./character/parts";
import { HotSeat } from "./HotSeat";
import { BLUE, Bubble, ChapterCard, Coin, Counter, Crown, FootPlate, GOLD, Laptop, MarkerNote, MONO, Pill, Source, Stamp, StoreIcon } from "./overlays";
import { CH4_SFX } from "./Sfx";
import { chapterFrames, ChapterTrack, clamp, K, Line, Me, overlay, Seat, Svg } from "./stage";

const HAND_FONT = "'Comic Sans MS', 'Marker Felt', " + FONT;
const ICAHN = { shirt: "#3D405B", hair: true, hairColor: "#BFC3CC", glasses: true };
const KEYES = { shirt: "#1D3557", hair: true, hairColor: "#6B4F3A" };

/* ======================= ĐẠO CỤ ======================= */

/** Tờ tiền xanh (không in hình thật) */
const Bill: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-30} width={120} height={60} rx={6} fill="#7BC47F" stroke={C.ink} strokeWidth={5} />
    <circle r={16} fill="#A8DDA9" stroke={C.ink} strokeWidth={3} />
    <text y={9} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={C.ink}>
      $
    </text>
  </g>
);

/** Ngọn lửa hoạt hình */
const Flame: React.FC<{ x: number; y: number; s?: number; f: number; i?: number }> = ({ x, y, s = 1, f, i = 0 }) => {
  const k = 1 + Math.sin(f * 0.6 + i * 1.7) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * k})`}>
      <path d="M0,0 C-46,-10 -40,-70 -8,-110 C-6,-80 14,-74 18,-96 C44,-60 46,-8 0,0 Z" fill="#F77F00" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M0,-6 C-20,-12 -18,-44 -2,-62 C2,-44 14,-46 14,-56 C26,-36 22,-10 0,-6 Z" fill="#FCBF49" />
    </g>
  );
};

/** Ba tờ tiền đang cháy (vẽ trên bảng trắng) */
const BurningCash: React.FC<{ x: number; y: number; s?: number; f: number; p?: number }> = ({ x, y, s = 1, f, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * p})`} opacity={p}>
    <Bill x={-110} y={0} r={-8} />
    <Bill x={0} y={-10} r={4} />
    <Bill x={110} y={0} r={10} />
    <Flame x={-110} y={-24} f={f} s={0.9} i={0} />
    <Flame x={0} y={-36} f={f} s={1.1} i={1} />
    <Flame x={110} y={-24} f={f} s={0.9} i={2} />
  </g>
);

/** Két sắt nhỏ có dấu $ */
const Safe: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 200, h = 120 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={12} fill="#8D93A0" stroke={C.ink} strokeWidth={7} />
    <rect x={-w / 2 + 14} y={-h + 14} width={w - 28} height={h - 28} rx={8} fill="#A9AFBB" stroke={C.ink} strokeWidth={4} />
    <circle cx={w / 2 - 44} cy={-h / 2} r={18} fill="#C9CED8" stroke={C.ink} strokeWidth={5} />
    <text x={-20} y={-h / 2 + 18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill={GOLD} stroke={C.ink} strokeWidth={3} paintOrder="stroke">
      $
    </text>
  </g>
);

/** Túi tiền */
const MoneyBag: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30,-150 Q0,-130 30,-150 L20,-118 Q110,-80 100,10 Q90,70 0,70 Q-90,70 -100,10 Q-110,-80 -20,-118 Z" fill="#D9B26F" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-26,-120 Q0,-108 26,-120" stroke={C.ink} strokeWidth={6} fill="none" />
    <text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill={C.green} stroke={C.ink} strokeWidth={5} paintOrder="stroke">
      $
    </text>
  </g>
);

/** Mây giông trên đầu */
const StormCloud: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y + Math.sin(f * 0.1) * 6}) scale(${s})`}>
    {Array.from({ length: 14 }).map((_, i) => (
      <line key={i} x1={-120 + i * 18} y1={60 + ((f * 9 + i * 37) % 120)} x2={-126 + i * 18} y2={84 + ((f * 9 + i * 37) % 120)} stroke="#8FB3D9" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    ))}
    <path d="M-170,40 Q-200,-20 -140,-40 Q-130,-110 -50,-100 Q0,-160 70,-110 Q150,-120 150,-40 Q210,-20 180,40 Z" fill="#4A4E5E" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-120,10 Q-40,30 60,8 Q120,0 160,20" stroke="#3A3D4A" strokeWidth={8} fill="none" />
  </g>
);

const Bolt: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <polygon transform={`translate(${x} ${y}) scale(${s})`} points="0,0 -40,90 -6,90 -34,190 50,62 14,62 40,0" fill="#FFE066" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
);

/** Khủng long làm từ phong bì đỏ (quay trái), gốc = chân */
const EnvelopeRex: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
  const jaw = Math.max(0, Math.sin(f * 0.25)) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* đuôi */}
      <path d="M180,-330 Q380,-330 520,-250 Q380,-270 200,-250 Z" fill={C.envelope} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      {/* chân */}
      <path d="M60,-220 L40,-40 L100,-40 L130,-220 Z" fill="#B81F33" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-40,-220 L-70,0 L-10,0 L30,-220 Z" fill={C.envelope} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-90,0 L10,0" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      {/* thân */}
      <ellipse cx={40} cy={-300} rx={200} ry={140} fill={C.envelope} stroke={C.ink} strokeWidth={8} />
      {/* cổ + đầu */}
      <path d="M-120,-360 Q-160,-460 -150,-520 L-60,-500 Q-40,-420 -20,-380 Z" fill={C.envelope} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M-330,-500 Q-340,-590 -230,-600 L-90,-590 Q-50,-560 -60,-500 Z`} fill={C.envelope} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M-320,${-498 + jaw} L-70,${-500 + jaw} Q-70,${-450 + jaw} -130,${-445 + jaw} L-300,${-455 + jaw} Z`} fill="#B81F33" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon key={i} points={`${-305 + i * 44},-500 ${-285 + i * 44},-500 ${-295 + i * 44},-478`} fill="#fff" stroke={C.ink} strokeWidth={3} />
      ))}
      <circle cx={-200} cy={-555} r={20} fill="#fff" stroke={C.ink} strokeWidth={5} />
      <circle cx={-206} cy={-553} r={9} fill={C.ink} />
      <path d="M-236,-588 L-170,-574" stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
      {/* tay ngắn */}
      <path d="M-120,-280 L-170,-250 L-160,-230" stroke={C.ink} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* vân phong bì */}
      <g stroke="#fff" strokeWidth={6} fill="none" strokeLinejoin="round" opacity={0.9}>
        {[
          [-60, -360],
          [40, -390],
          [140, -350],
          [-10, -280],
          [90, -270],
          [-260, -570],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <rect x={cx - 40} y={cy - 26} width={80} height={52} rx={4} />
            <path d={`M${cx - 40},${cy - 26} L${cx},${cy + 4} L${cx + 40},${cy - 26}`} />
          </g>
        ))}
      </g>
    </g>
  );
};

/* ======================= 20 CẢNH ======================= */

// F01 · "Winning is expensive." — YOU (vẫn đội vương miện) cầm hoá đơn dài chạm đất rồi lăn dài trên sàn
const F01 = () => {
  const f = useCurrentFrame();
  const hx = 1730;
  const hy = 655;
  const floor = 900;
  const drop = interpolate(f, [6, 26], [0, floor - hy], { ...clamp, easing: EASE.in });
  const run = interpolate(f, [26, 70], [0, 1300], { ...clamp, easing: EASE.out });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [90, { x: 1080, y: 560, z: 1.06 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#F3DFC1" />
          {Array.from({ length: 30 }).map((_, i) => (
            <rect key={i} x={-400 + i * 110} y={-600} width={40} height={1500} fill="#EBD3B0" />
          ))}
        </Layer>
        <Layer>
          <rect x={-800} y={floor} width={3600} height={700} fill="#B98E66" />
          <line x1={-800} y1={floor} x2={2800} y2={floor} stroke={C.ink} strokeWidth={6} />
          <Me x={hx} y={floor} s={0.85} pose="holdPaper" face={{ brow: "raised", eyes: "wide", mouth: "o", symbols: ["sweat"], pupil: 0.8 }} />
          <g transform={`rotate(-10 ${hx + 6} 390)`}>
            <Crown x={hx + 6} y={392} s={0.7} />
          </g>
          {/* phần hoá đơn rủ xuống */}
          <rect x={hx - 62} y={hy - 20} width={124} height={drop + 20} fill="#FFFDF6" stroke={C.ink} strokeWidth={5} />
          {Array.from({ length: 7 }).map((_, i) => {
            const y = hy + 16 + i * 34;
            if (y > hy + drop - 10) return null;
            return (
              <g key={i}>
                <rect x={hx - 48} y={y - 8} width={58} height={8} fill="#C7C2B8" />
                <text x={hx + 50} y={y} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={18} fill={C.red}>
                  $$$
                </text>
              </g>
            );
          })}
          {/* phần trải trên sàn + cuộn giấy */}
          {run > 0 && (
            <g>
              <path d={`M${hx + 62},${floor - 6} L${hx - 62 - run},${floor - 6} L${hx - 80 - run},${floor + 22} L${hx + 50},${floor + 22} Z`} fill="#FFFDF6" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
              {Array.from({ length: Math.floor(run / 70) }).map((_, i) => (
                <rect key={i} x={hx - 110 - i * 70} y={floor + 4} width={36} height={6} fill="#C7C2B8" />
              ))}
              <g transform={`translate(${hx - 80 - run} ${floor - 8}) rotate(${-run * 0.8})`}>
                <circle r={30} fill="#FFFDF6" stroke={C.ink} strokeWidth={5} />
                <path d="M0,-30 A30,30 0 0 1 22,20" stroke="#C7C2B8" strokeWidth={4} fill="none" />
                <circle r={8} fill="#C7C2B8" />
              </g>
            </g>
          )}
        </Layer>
      </Camera>
      <ChapterCard num={4} title="THE REAL MISTAKE" at={10} out={80} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// F02 · Hai hố đen xoáy hút tiền: "NO LATE FEES" và "ONLINE"
const Vortex: React.FC<{ cx: number; cy: number; f: number; color: string; label: string; seed: number }> = ({ cx, cy, f, color, label, seed }) => {
  const arms = [0, 1, 2, 3].map((k) => {
    const pts: string[] = [];
    for (let t = 0; t <= 1; t += 0.05) {
      const r = 270 * (1 - t) + 40;
      const a = t * Math.PI * 2.6 + k * (Math.PI / 2) + f * 0.09;
      pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r * 0.62}`);
    }
    return pts.join(" ");
  });
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={300} ry={190} fill={color} opacity={0.15} />
      {arms.map((p, k) => (
        <polyline key={k} points={p} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" opacity={0.75} />
      ))}
      <ellipse cx={cx} cy={cy} rx={70} ry={46} fill="#05050C" stroke={color} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => {
        const ph = (f * 0.014 + i / 12 + seed * 0.05) % 1;
        const r = 300 * (1 - ph) + 20;
        const a = ph * Math.PI * 3.4 + i * 1.3 + seed;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r * 0.62;
        const s = 1 - ph * 0.85;
        return i % 2 ? <Coin key={i} x={x} y={y} r={26 * s} spin={Math.cos(f * 0.3 + i)} /> : <Bill key={i} x={x} y={y} r={a * 40} s={0.8 * s} />;
      })}
      <g transform={`translate(${cx} ${cy + 290})`}>
        <rect x={-190} y={-44} width={380} height={80} rx={16} fill="#FFF7E6" stroke={C.ink} strokeWidth={6} />
        <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={color === BLUE ? BLUE : C.red}>
          {label}
        </text>
      </g>
    </g>
  );
};
const F02 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0, r: 0 }], [90, { x: 960, y: 540, z: 1.08, r: -3 }, EASE.smooth]]}>
        <Layer depth={0.3}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#141428" />
          {Array.from({ length: 70 }).map((_, i) => (
            <circle key={i} cx={-300 + rnd(i, 1) * 2600} cy={-200 + rnd(i, 2) * 1500} r={1.5 + rnd(i, 3) * 2.5} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f * 0.2 + i)} />
          ))}
        </Layer>
        <Layer>
          <Vortex cx={600} cy={470} f={f} color={C.red} label="NO LATE FEES" seed={1} />
          <Vortex cx={1320} cy={470} f={f + 20} color={BLUE} label="ONLINE" seed={4} />
        </Layer>
      </Camera>
      <FilmLook tone="night" vignette={0.55} />
    </Svg>
  );
};

// F03 · Núi tiền vàng của bạn sụt dần, xu lăn xuống khe — "hundreds of millions" (*reportedly)
const F03 = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [0, 100], [1, 0.42], { ...clamp, easing: EASE.smooth });
  const top = (x: number) => 880 - 380 * h * (1 - ((x - 960) / 440) ** 2);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.04 }], [105, { x: 1000, y: 580, z: 1.12 }, EASE.smooth]]}>
        <Layer depth={0.6}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#3E3550" />
          <rect x={-800} y={-600} width={3600} height={2400} fill="url(#none)" />
        </Layer>
        <Layer>
          <rect x={-800} y={880} width={3600} height={700} fill="#2B2438" />
          <line x1={-800} y1={880} x2={2800} y2={880} stroke={C.ink} strokeWidth={6} />
          {/* khe nứt hai bên */}
          <ellipse cx={440} cy={896} rx={90} ry={16} fill="#05050C" />
          <ellipse cx={1480} cy={896} rx={90} ry={16} fill="#05050C" />
          <path d={`M520,880 Q960,${880 - 760 * h} 1400,880 Z`} fill={GOLD} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
          {Array.from({ length: 34 }).map((_, i) => {
            const x = 580 + rnd(i, 1) * 760;
            const t = top(x);
            const y = t + 20 + rnd(i, 2) * Math.max(0, 860 - t - 30);
            return <ellipse key={i} cx={x} cy={y} rx={22} ry={9} fill="#E0A82E" stroke={C.ink} strokeWidth={3} />;
          })}
          {Array.from({ length: 16 }).map((_, i) => {
            const side = i % 2 ? 1 : -1;
            const a = (f * 1.6 + i * 13) % 50;
            const sx = 960 + side * (120 + a * 7.6);
            const y = a < 44 ? top(Math.min(1390, Math.max(530, sx))) - 18 : 880 + (a - 44) * 10;
            return <Coin key={i} x={sx} y={y} r={20} spin={Math.cos(a * 0.4 + i)} />;
          })}
          <Me x={1680} y={1000} s={0.8} view="threeQuarter" flip face={{ brow: "worried", eyes: "wide", mouth: "wavy", symbols: ["sweat"], pupil: 0.8 }} />
        </Layer>
      </Camera>
      <Counter value="HUNDREDS OF MILLIONS" label="OF DOLLARS" sub="*AS REPORTED" at={18} />
      <FilmLook tone="night" vignette={0.5} />
    </Svg>
  );
};

// F04 · Bóng bay "PROFIT" xì hơi, bay loạn xạ rồi teo lại
const F04 = () => {
  const f = useCurrentFrame();
  const t = Math.max(0, f - 8);
  const s = interpolate(f, [8, 56], [1.25, 0.32], { ...clamp, easing: EASE.out });
  const k = Math.min(1, t / 40);
  const x = 960 + Math.sin(t * 0.32) * 360 * k;
  const y = 470 + Math.cos(t * 0.45) * 160 * k - t * 1.4;
  const r = Math.sin(t * 0.7) * 35 * k;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [60, { x: 960, y: 540, z: 1.06 }, EASE.smooth]]}>
        <Layer depth={0.6}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#E8F0FB" />
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={i} x1={-400 + i * 120} y1={-200} x2={-400 + i * 120} y2={1300} stroke="#D3DFF0" strokeWidth={3} />
          ))}
        </Layer>
        <Layer>
          <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            {/* luồng hơi xì ra */}
            {f > 8 &&
              [0, 1, 2].map((i) => (
                <path key={i} d={`M${-20 + i * 20},300 q${-10 + i * 10},${40 + ((f * 6 + i * 13) % 30)} ${-20 + i * 20},90`} stroke="#9FB8D8" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
              ))}
            <path d="M0,250 Q-14,300 6,330 Q30,380 -10,420" stroke={C.ink} strokeWidth={4} fill="none" />
            <ellipse cx={0} cy={0} rx={220} ry={250} fill={GOLD} stroke={C.ink} strokeWidth={8} />
            <ellipse cx={-90} cy={-110} rx={40} ry={70} fill="#fff" opacity={0.45} transform="rotate(25 -90 -110)" />
            <path d="M-22,246 L22,246 L12,270 L-12,270 Z" fill="#E0A82E" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
            <text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill={C.ink}>
              PROFIT
            </text>
          </g>
        </Layer>
      </Camera>
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// F05 · Phòng họp: dàn cổ đông quyền lực mặt đỏ, bốc hơi
const F05 = () => {
  const f = useCurrentFrame();
  const shake = useShake(16, 8, 14);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [75, { x: 960, y: 540, z: 1.12 }, EASE.smooth]]} shake={shake}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#5A3E36" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={-200 + i * 360} y={-200} width={300} height={1100} fill="#644539" stroke="#4A3029" strokeWidth={6} />
          ))}
        </Layer>
        <Layer>
          {[400, 680, 960, 1240, 1520].map((x, i) => (
            <g key={i} transform={`translate(${x} ${980 + Math.sin(f * 0.5 + i) * 3})`}>
              <Board s={0.9} angry talk={i === 2 && f > 20 && f < 44} shade={["#7C828E", "#8D93A0", "#6E7480", "#9AA0AC", "#7C828E"][i]} prop={i === 1 ? "glasses" : "none"} />
            </g>
          ))}
          <rect x={160} y={760} width={1600} height={50} rx={12} fill="#7A4E2D" stroke={C.ink} strokeWidth={8} />
          <rect x={200} y={806} width={1520} height={400} fill="#6A4126" stroke={C.ink} strokeWidth={8} />
          <Bubble x={960} y={380} text="PROFITS?!" t={f - 20} w={320} size={52} />
        </Layer>
      </Camera>
      <FilmLook tone="punch" vignette={0.45} />
    </Svg>
  );
};

// F06 · Nhà đầu tư tỷ phú Carl Icahn: khoanh tay, mây giông trên đầu (góc thấp)
const F06 = () => {
  const f = useCurrentFrame();
  const bolt = (f >= 30 && f < 34) || (f >= 64 && f < 67);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 600, z: 1.0, r: -3 }], [90, { x: 960, y: 560, z: 1.12, r: -3 }, EASE.smooth]]}>
        <Layer depth={0.6}>
          <rect x={-800} y={-600} width={3600} height={2400} fill={bolt ? "#4A4F6B" : "#2F3245"} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={-100 + i * 560} y={120} width={360} height={560} fill="#262839" stroke="#1E2030" strokeWidth={8} />
          ))}
        </Layer>
        <Layer>
          <Extra x={960} y={1080} s={1.7} shirt={ICAHN.shirt} hair={ICAHN.hair} hairColor={ICAHN.hairColor} glasses={ICAHN.glasses} mood="angry" cross />
          {bolt && <Bolt x={1000} y={300} s={1.2} />}
          <StormCloud x={960} y={260} s={1.1} f={f} />
          <FootPlate x={980} y={430} name="CARL ICAHN" role="BILLIONAIRE INVESTOR" t={f - 10} />
        </Layer>
      </Camera>
      {bolt && <AbsoluteFill style={{ backgroundColor: "#fff", opacity: 0.25 }} />}
      <FilmLook tone="night" vignette={0.5} />
    </Svg>
  );
};

// F07 · Đối đầu: YOU (Antioco) vs Icahn, túi tiền bị giằng qua lại
const F07 = () => {
  // 3D: Orbit 140° quanh hai người + hạ dần xuống Low Angle. Sàn chia đôi màu hai phe.
  // Ba Cutout (YOU, túi tiền, Icahn) không chồng nhau theo bề ngang để không cắt nhau khi gần đồng phẳng.
  const f = useCurrentFrame();
  const dur = 90;
  const k = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: EASE.smooth });
  const a = ((-70 + 140 * k) * Math.PI) / 180;
  const r = 2300 - 350 * k;
  const cam: Cam3 = { pos: [Math.sin(a) * r, -700 + 330 * k, Math.cos(a) * r], look: [0, -440, 0], fov: 40 };
  const bx = Math.sin(f * 0.16) * 60;
  const G = 6000;
  const g = (v: number) => v + G / 2;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(90deg, #6E3B4A 0%, #2A2440 50%, #2E2752 100%)" }}>
      <Space cam={cam} bg="transparent">
        <Plane at={[0, 0, 0]} w={G} h={G} anchor={[0.5, 0.5]} rx={90} fill="#2A2438">
          <rect x={0} y={0} width={G / 2} height={G} fill="#B8786E" />
          <rect x={G / 2} y={0} width={G / 2} height={G} fill="#4A4278" />
          <circle cx={g(0)} cy={g(0)} r={900} fill="none" stroke="#FFE066" strokeWidth={14} opacity={0.7} />
          <line x1={g(0)} y1={g(-900)} x2={g(0)} y2={g(900)} stroke="#FFE066" strokeWidth={10} strokeDasharray="40 30" />
          <ellipse cx={g(-420)} cy={g(0)} rx={150} ry={60} fill="#000" opacity={0.25} />
          <ellipse cx={g(420)} cy={g(0)} rx={170} ry={66} fill="#000" opacity={0.25} />
        </Plane>
        {Array.from({ length: 10 }, (_, i) => {
          const ang = (18 + 36 * i) * (Math.PI / 180);
          const x = Math.sin(ang) * 3000;
          return <Box key={i} at={[x, 0, Math.cos(ang) * 3000]} ry={18 + 36 * i} w={160} h={1500} d={160} color={x < 0 ? "#7A4550" : "#3B3466"} top="#2A2438" />;
        })}
        <Cutout at={[-420, 0, 0]} facing={90} w={420} h={900} maxTilt={12}>
          {(rel) => {
            const v = viewFor(rel);
            return (
              <g>
                <Me x={0} y={0} s={0.8} view={v.view === "back" ? "profile" : v.view} flip={v.flip} pose="point" pose2="stand" mix={f < 44 ? Math.max(0, Math.sin(f * 0.45)) * 0.3 : 0.15} talk={f > 4 && f < 44} face={{ brow: "angry", eyes: "normal", mouth: f < 44 ? "frown" : "shout", symbols: ["vein"] }} />
                <FootPlate x={0} y={-760} name="JOHN ANTIOCO" role="CEO" t={f - 8} />
              </g>
            );
          }}
        </Cutout>
        <Cutout at={[bx, -380, 0]} w={260} h={260} maxTilt={12}>
          {() => <MoneyBag x={0} y={-90} s={0.9} r={Math.sin(f * 0.16) * 14} />}
        </Cutout>
        <Cutout at={[420, 0, 0]} facing={-90} w={420} h={900} maxTilt={12}>
          {(rel) => (
            <g>
              <g transform={rel > 0 ? "scale(-1 1)" : undefined}>
                <Extra x={0} y={0} s={1.15} shirt={ICAHN.shirt} hair={ICAHN.hair} hairColor={ICAHN.hairColor} glasses={ICAHN.glasses} mood="angry" cross talk={f > 46 && f < 84} />
              </g>
              <FootPlate x={0} y={-760} name="CARL ICAHN" role="INVESTOR" t={f - 14} />
            </g>
          )}
        </Cutout>
      </Space>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 40, opacity: interpolate(f, [40, 52], [1, 0], clamp) }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 140, color: GOLD, WebkitTextStroke: `10px ${C.ink}`, paintOrder: "stroke fill", transform: `rotate(-6deg) scale(${1 + Math.max(0, 6 - f) * 0.1})` }}>VS</div>
      </AbsoluteFill>
      <FilmLook tone="punch" />
    </AbsoluteFill>
  );
};

// F08 · Cận bảng trắng: tay cầm bút viết "ONLINE =" rồi vẽ tiền đang cháy
const WB_TEXT = "ONLINE =";
const F08 = () => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [6, 44], [0, WB_TEXT.length], clamp));
  const draw = interpolate(f, [50, 64], [0, 1], { ...clamp, easing: EASE.out });
  const hx = f < 46 ? 330 + n * 74 : interpolate(f, [46, 64], [920, 1400], clamp);
  const hy = f < 46 ? 470 : 440 + Math.sin(f * 0.8) * 20;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [120, { x: 1000, y: 520, z: 1.08 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#C9CED8" />
          <rect x={160} y={110} width={1600} height={780} rx={16} fill="#FDFDFB" stroke="#9AA0AC" strokeWidth={22} />
          <text x={300} y={250} fontFamily={HAND_FONT} fontWeight={900} fontSize={54} fill="#6B6F7A">
            THE ARGUMENT:
          </text>
          <text x={300} y={500} fontFamily={HAND_FONT} fontWeight={900} fontSize={130} fill={C.red}>
            {WB_TEXT.slice(0, n)}
          </text>
          {draw > 0 && <BurningCash x={1230} y={500} s={1.25} f={f} p={draw} />}
          {f > 66 && (
            <text x={960} y={760} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={900} fontSize={70} fill={C.ink} opacity={interpolate(f, [66, 74], [0, 1], clamp)}>
              STOP BURNING CASH!
            </text>
          )}
          {/* tay + bút dạ */}
          {f < 66 && (
            <g transform={`translate(${hx} ${hy})`}>
              <g transform="rotate(30)">
                <rect x={-12} y={-10} width={24} height={110} rx={8} fill={C.red} stroke={C.ink} strokeWidth={5} />
                <rect x={-8} y={-26} width={16} height={18} fill="#333" />
              </g>
              <Hand x={-20} y={70} angle={-2.2} style="fist" s={2.6} />
            </g>
          )}
        </Layer>
      </Camera>
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// F09 · Máy lùi ra: dòng 2 "STORES = $$$"; Icahn khoanh tay bên trái, hội đồng gật gù bên phải
const L2 = "STORES =";
const F09 = () => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [8, 34], [0, L2.length], clamp));
  const cash = interpolate(f, [36, 46], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 400, z: 1.55 }], [36, { x: 960, y: 540, z: 1.0 }, EASE.smooth], [75, { x: 960, y: 540, z: 1.0 }]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#C9CED8" />
          <rect x={-800} y={900} width={3600} height={600} fill="#9AA0AC" />
        </Layer>
        <Layer>
          <rect x={480} y={120} width={960} height={560} rx={14} fill="#FDFDFB" stroke="#9AA0AC" strokeWidth={18} />
          <text x={560} y={300} fontFamily={HAND_FONT} fontWeight={900} fontSize={84} fill={C.red}>
            ONLINE =
          </text>
          <BurningCash x={1150} y={290} s={0.7} f={f} />
          <text x={560} y={520} fontFamily={HAND_FONT} fontWeight={900} fontSize={84} fill={C.green}>
            {L2.slice(0, n)}
          </text>
          {cash > 0 && (
            <g transform={`translate(1170 490) scale(${cash})`}>
              <text x={60} y={30} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={900} fontSize={96} fill={C.green}>
                $$$
              </text>
              <g transform="translate(-80 0) scale(0.55)">
                <StoreIcon />
              </g>
            </g>
          )}
          <Extra x={290} y={1010} s={1.25} shirt={ICAHN.shirt} hair={ICAHN.hair} hairColor={ICAHN.hairColor} glasses={ICAHN.glasses} mood="calm" cross />
          {[1460, 1620, 1780].map((x, i) => (
            <g key={i} transform={`translate(${x} ${1010 + Math.max(0, Math.sin(f * 0.35 + i)) * 10})`}>
              <Board s={0.72} grin shade={["#8D93A0", "#7C828E", "#9AA0AC"][i]} />
            </g>
          ))}
        </Layer>
      </Camera>
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// F10 · 2007: cuộc cãi vã gay gắt về lương thưởng và chi tiêu — ghế bốc cháy
const F10 = () => {
  const f = useCurrentFrame();
  const shake = useShake(10, 10, 20);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 580, z: 1.0, r: 2 }], [105, { x: 960, y: 560, z: 1.14, r: -2 }, EASE.smooth]]} shake={shake}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#7A4A3A" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={-200 + i * 360} y={-200} width={300} height={1100} fill="#83513F" stroke="#6A3E30" strokeWidth={6} />
          ))}
        </Layer>
        <Layer>
          <g transform={`translate(380 ${1000 + Math.sin(f * 0.9) * 4})`}>
            <Board s={0.85} angry prop="glasses" talk={f > 6 && f < 30} />
          </g>
          <g transform={`translate(1540 ${1000 + Math.sin(f * 0.9 + 2) * 4})`}>
            <Board s={0.85} angry shade="#7C828E" prop="clipboard" talk={f > 16 && f < 46} />
          </g>
          <Seat x={960} y={870} heat={3} pose="seatHeadHands" face={{ brow: "worried", eyes: "wide", mouth: "wavy", symbols: ["sweat"], pupil: 0.8 }} />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (f * 3 + i * 23) % 100;
            return (
              <g key={i} transform={`translate(${200 + rnd(i, 7) * 1500 + Math.sin(a * 0.1) * 40} ${-60 + a * 11}) rotate(${a * 5 + i * 40})`}>
                <rect x={-28} y={-38} width={56} height={76} fill="#fff" stroke={C.ink} strokeWidth={4} />
                <line x1={-16} y1={-18} x2={16} y2={-18} stroke="#bbb" strokeWidth={4} />
              </g>
            );
          })}
          <Bubble x={420} y={390} text="PAY!" t={f - 6} w={220} size={56} />
          <Bubble x={1500} y={390} text="SPENDING!" t={f - 16} w={330} size={52} />
        </Layer>
      </Camera>
      <YearTag year="2007" />
      <FilmLook tone="punch" vignette={0.45} />
    </Svg>
  );
};

// F11 · Ghế CEO xoay tít → lò xo bật YOU văng khỏi ghế → mộc "OUT."
const EJECT = 18;
const F11 = () => {
  const f = useCurrentFrame();
  const ph = f < EJECT ? f * 0.6 : EJECT * 0.6 + (f - EJECT) * 0.22;
  const c = Math.cos(ph);
  const sx = Math.sign(c || 1) * Math.max(0.15, Math.abs(c));
  const t = f - EJECT;
  const spring_ = interpolate(t, [0, 4, 30], [0, 220, 170], clamp);
  const shake = useShake(EJECT, 16, 12);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 600, z: 1.1 }], [EJECT, { x: 960, y: 600, z: 1.15 }], [75, { x: 960, y: 520, z: 1.0 }, EASE.out]]} shake={shake}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#7A4A3A" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={-200 + i * 360} y={-200} width={300} height={1100} fill="#83513F" stroke="#6A3E30" strokeWidth={6} />
          ))}
        </Layer>
        <Layer>
          <rect x={-800} y={870} width={3600} height={600} fill="#5A3A2E" />
          <g transform={`translate(960 0) scale(${sx} 1) translate(-960 0)`}>
            {f < EJECT ? (
              <Seat x={960} y={870} heat={3} pose="seatSlump" face={{ brow: "worried", eyes: "wide", mouth: "o", symbols: ["fear", "sweat"] }} />
            ) : (
              <g transform={`translate(960 870) scale(${K})`}>
                <RedChair heat={t < 20 ? 2 : 0} frame={f} />
              </g>
            )}
          </g>
          {f >= EJECT && (
            <g>
              {/* lò xo bật lên từ đệm ghế */}
              <polyline
                points={Array.from({ length: 9 })
                  .map((_, i) => `${960 + (i % 2 ? 30 : -30)},${686 - (i / 8) * spring_}`)
                  .join(" ")}
                fill="none"
                stroke="#9AA0AC"
                strokeWidth={10}
                strokeLinejoin="round"
              />
              {t < 30 && (
                <g transform={`translate(${960 + t * 16} ${700 - t * 34}) rotate(${t * 22})`}>
                  <Me x={0} y={0} s={K} pose="shrug" face={{ brow: "worried", eyes: "wide", mouth: "o", symbols: ["fear"] }} />
                </g>
              )}
            </g>
          )}
        </Layer>
      </Camera>
      <Stamp text="OUT." at={EJECT + 16} rot={-10} size={200} />
      <YearTag year="2007" />
      <FilmLook tone="punch" vignette={0.45} />
    </Svg>
  );
};

// F12 · "Now YOU're the new CEO": bên trái hội đồng giơ biển "PROFITS THIS YEAR!", bên phải mầm cây "THE FUTURE"
const F12 = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [30, 130], [0.75, 1], clamp);
  const sign = (x: number, w: number, lines: [string, string][]) => (
    <g>
      <rect x={x - w / 2} y={330} width={w} height={150} rx={14} fill="#FFF7E6" stroke={C.ink} strokeWidth={7} />
      {lines.map(([t, c], i) => (
        <text key={i} x={x} y={lines.length === 1 ? 425 : 392 + i * 58} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={lines.length === 1 ? 58 : 46} fill={c}>
          {t}
        </text>
      ))}
    </g>
  );
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 620, z: 1.55 }], [50, { x: 960, y: 560, z: 1.0 }, EASE.smooth], [135, { x: 960, y: 550, z: 1.03 }]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#E9DCC4" />
          <rect x={-800} y={1000} width={3600} height={600} fill="#C9A27A" />
        </Layer>
        <Layer>
          {/* trái: hội đồng đòi lợi nhuận năm nay */}
          <line x1={250} y1={480} x2={250} y2={700} stroke="#6B4A2E" strokeWidth={14} />
          <line x1={650} y1={480} x2={650} y2={700} stroke="#6B4A2E" strokeWidth={14} />
          {[250, 450, 650].map((x, i) => (
            <g key={i} transform={`translate(${x} ${1000 + Math.sin(f * 0.4 + i) * 4})`}>
              <Board s={0.72} shade={["#8D93A0", "#7C828E", "#9AA0AC"][i]} prop={i === 1 ? "clipboard" : "none"} />
            </g>
          ))}
          {sign(450, 640, [["PROFITS THIS YEAR!", C.red]])}
          {/* giữa: YOU trên ghế */}
          <Seat x={960} y={880} heat={1} pose="seatForward" face={f < 80 ? { brow: "skeptical", eyes: "squint", mouth: "flat", look: -1 } : { brow: "worried", eyes: "wide", mouth: "wavy", look: 1, symbols: ["sweat"] }} blink={useBlink(22)} />
          {/* phải: tương lai cần tiền nhiều năm */}
          <g transform={`translate(1560 1000)`}>
            <g transform={`scale(${grow})`}>
              <path d="M0,-120 Q-10,-260 10,-380" stroke="#3B7D3F" strokeWidth={14} fill="none" strokeLinecap="round" />
              <path d="M2,-240 Q-90,-280 -110,-220 Q-60,-200 2,-240 Z" fill={C.green} stroke={C.ink} strokeWidth={5} />
              <path d="M6,-320 Q100,-370 120,-300 Q60,-280 6,-320 Z" fill={C.green} stroke={C.ink} strokeWidth={5} />
              <g transform="translate(14 -400) rotate(-12)">
                <Envelope x={0} y={0} s={0.5} color={BLUE} />
              </g>
            </g>
            <path d="M-100,-130 L100,-130 L80,0 L-80,0 Z" fill="#C46A3A" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
            <rect x={-112} y={-150} width={224} height={30} rx={8} fill="#D9824F" stroke={C.ink} strokeWidth={6} />
          </g>
          {Array.from({ length: 4 }).map((_, i) => {
            const a = (f * 2.4 + i * 30) % 120;
            return a < 100 ? <Coin key={i} x={1560 + Math.sin(i * 2) * 30} y={380 + a * 5} r={18} spin={Math.cos(a * 0.3)} /> : null;
          })}
          {sign(1560, 560, [["THE FUTURE:", BLUE], ["CASH FOR YEARS", C.ink]])}
        </Layer>
      </Camera>
      <Pill text="NOW YOU'RE THE NEW CEO" x={960} y={120} at={6} bg={GOLD} color={C.ink} size={56} rot={-2} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// F13 · 🪑 HOT SEAT #2: PROFIT NOW hay FUTURE LATER?
const F13 = () => (
  <HotSeat
    question="NEW CEO… WHICH DO YOU PICK?"
    options={[
      { label: "PROFIT NOW", sub: "BOARD HAPPY THIS YEAR", color: C.green },
      { label: "FUTURE LATER", sub: "CASH FOR YEARS", color: BLUE },
    ]}
    dur={165}
    heat={[1, 3]}
  />
);

// F14 · CEO mới Jim Keyes ngồi vào ghế đỏ, ôm chặt két tiền — chọn lợi nhuận
const F14 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 600, z: 1.0 }], [90, { x: 960, y: 660, z: 1.12 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <g filter="url(#dofSoft)">
            <OfficeInterior frame={f + 400} />
          </g>
        </Layer>
        <Layer>
          <g transform={`translate(960 880) scale(${K})`}>
            <RedChair heat={0} frame={f} />
          </g>
          <Extra x={960} y={1000} s={1.35} shirt={KEYES.shirt} hair={KEYES.hair} hairColor={KEYES.hairColor} mood="happy" />
          <CeoDesk y={900} />
          <Safe x={960} y={900} w={210} h={112} />
          <Hand x={846} y={846} angle={0} style="open" s={2.4} />
          <Hand x={1074} y={846} angle={Math.PI} style="open" s={2.4} />
          {f > 40 &&
            Array.from({ length: 8 }).map((_, i) => (
              <path
                key={i}
                transform={`translate(${960 + Math.cos(i * 0.8) * (90 + (f - 40) * 2.4)} ${830 + Math.sin(i * 0.8) * (60 + (f - 40) * 1.6)}) scale(0.7)`}
                d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z"
                fill={GOLD}
                stroke={C.ink}
                strokeWidth={2}
                opacity={Math.max(0, 1 - (f - 40) / 40)}
              />
            ))}
          <FootPlate x={980} y={460} name="JIM KEYES" role="NEW CEO · 2007" t={f - 8} />
        </Layer>
      </Camera>
      <Pill text="PICKS: PROFIT NOW" x={960} y={170} at={40} bg={C.green} size={58} rot={-2} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// F15 · Đàn phong bì xanh khựng lại giữa trời… rồi rơi xuống
const STOP = 22;
const DROP = 34;
const PauseIcon = overlay(({ at, out }: { at: number; out: number }) => {
  const f = useCurrentFrame();
  if (f < at || f >= out) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 40, opacity: 0.85 }}>
        <div style={{ width: 70, height: 220, background: "#fff", border: `8px solid ${C.ink}`, borderRadius: 14 }} />
        <div style={{ width: 70, height: 220, background: "#fff", border: `8px solid ${C.ink}`, borderRadius: 14 }} />
      </div>
    </AbsoluteFill>
  );
});
const F15 = () => {
  const f = useCurrentFrame();
  const mv = Math.min(f, STOP);
  const t = Math.max(0, f - DROP);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [75, { x: 960, y: 560, z: 1.06 }, EASE.smooth]]}>
        <Layer depth={0.2}>
          <Sky x={-1500} y={-1500} w={5000} h={3200} id="f15" />
          <Cloud x={260 + mv * 2} y={200} s={1.1} />
          <Cloud x={1400 + mv * 1.4} y={330} s={0.9} />
        </Layer>
        <Layer>
          {Array.from({ length: 10 }).map((_, i) => {
            const x0 = 120 + (i % 5) * 360 + (i > 4 ? 160 : 0);
            const y0 = 300 + (i > 4 ? 200 : 0) + rnd(i, 3) * 60;
            const x = x0 + mv * 9;
            const jitter = f >= STOP && f < DROP ? Math.sin(f * 3 + i) * 2 : 0;
            const y = y0 + jitter + 0.9 * t * t + (f < STOP ? Math.sin(f * 0.15 + i) * 12 : 0);
            if (y > 1300) return null;
            return <Envelope key={i} x={x} y={y} r={f < DROP ? Math.sin(i) * 8 : t * (i % 2 ? 9 : -9)} s={0.6} color={BLUE} />;
          })}
        </Layer>
      </Camera>
      <PauseIcon at={STOP} out={DROP} />
      <Pill text="ONLINE SPENDING: PULLED BACK" x={960} y={150} at={STOP + 2} bg={C.red} size={56} rot={-2} />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// F16 · Đèn rọi khổng lồ quay từ laptop (online) về dãy cửa hàng
const F16 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame: f - 14, fps, config: { damping: 9 } });
  const a = -31 + 65 * sp;
  const scene = (
    <g>
      <rect x={-800} y={-600} width={3600} height={1500} fill="#E9DCC4" />
      <rect x={-800} y={900} width={3600} height={700} fill="#B98E66" />
      {[110, 420, 730].map((x, i) => (
        <g key={i} transform={`translate(${x} 900) scale(0.62) translate(0 -740)`}>
          <Storefront x={0} lit i={i + 1} />
        </g>
      ))}
      <rect x={1340} y={780} width={220} height={120} fill="#8D93A0" stroke={C.ink} strokeWidth={7} />
      <Laptop x={1450} y={780} s={1.6} />
      {[0, 1, 2].map((i) => (
        <Envelope key={i} x={1330 + i * 120} y={560 + Math.sin(f * 0.15 + i) * 16} r={Math.sin(f * 0.1 + i) * 10} s={0.45} color={BLUE} />
      ))}
    </g>
  );
  const cone = `${960 - 70},170 ${960 + 70},170 ${960 + 360},1000 ${960 - 360},1000`;
  return (
    <Svg>
      <Camera keys={[[0, { x: 1100, y: 560, z: 1.02 }], [60, { x: 820, y: 560, z: 1.06 }, EASE.smooth], [90, { x: 800, y: 560, z: 1.08 }]]}>
        <Layer>
          <defs>
            <clipPath id="f16cone">
              <polygon points={cone} transform={`rotate(${a} 960 40)`} />
            </clipPath>
          </defs>
          {scene}
          <rect x={-800} y={-600} width={3600} height={2400} fill="#0E0C18" opacity={0.6} />
          <g clipPath="url(#f16cone)">{scene}</g>
          <polygon points={cone} transform={`rotate(${a} 960 40)`} fill="#FFF3B0" opacity={0.16} />
          {/* đèn rọi */}
          <rect x={-800} y={-600} width={3600} height={560} fill="#2A2235" />
          <rect x={940} y={-200} width={40} height={250} fill="#555" stroke={C.ink} strokeWidth={5} />
          <g transform={`rotate(${a} 960 40)`}>
            <circle cx={960} cy={40} r={18} fill="#777" stroke={C.ink} strokeWidth={5} />
            <path d="M900,60 L1020,60 L1050,170 L870,170 Z" fill="#3A3D4A" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
            <ellipse cx={960} cy={170} rx={92} ry={18} fill="#FFF3B0" stroke={C.ink} strokeWidth={5} />
          </g>
        </Layer>
      </Camera>
      <Pill text="FOCUS: BACK TO THE STORES" x={500} y={400} at={48} bg={GOLD} color={C.ink} size={52} rot={-2} />
      <FilmLook tone="night" vignette={0.4} />
    </Svg>
  );
};

// F17 · Họp báo 2008: Keyes trước rừng micro, đèn flash nháy liên tục
const F17 = () => {
  const f = useCurrentFrame();
  const flashes = Array.from({ length: 4 }).map((_, k) => {
    const slot = Math.floor((f + k * 7) / 9);
    const life = (f + k * 7) % 9;
    return { x: 120 + rnd(slot, k + 3) * 1680, y: 560 + rnd(slot, k + 9) * 340, life };
  });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [90, { x: 960, y: 560, z: 1.1 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#2B4C7E" />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 10 }).map((_, c) => (
              <text key={`${r}-${c}`} x={-200 + c * 260 + (r % 2) * 130} y={40 + r * 170} fontFamily={FONT} fontWeight={900} fontSize={44} fill="#35588F">
                PRESS
              </text>
            )),
          )}
        </Layer>
        <Layer>
          <Extra x={960} y={980} s={1.3} shirt={KEYES.shirt} hair={KEYES.hair} hairColor={KEYES.hairColor} mood="happy" talk={f > 10 && f < 86} gesture="explain" />
          {/* micro hội tụ */}
          {[-3, -2, -1, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={960 + k * 120} y1={1080} x2={960 + k * 22} y2={820} stroke={C.ink} strokeWidth={8} />
              <rect x={960 + k * 22 - 16} y={784} width={32} height={46} rx={14} fill={["#E63946", "#2F5DA8", "#3BA55C", "#F4A261", "#6C4AB6", "#333"][k + 3 - (k > 0 ? 1 : 0)]} stroke={C.ink} strokeWidth={5} />
            </g>
          ))}
          <path d="M760,860 L1160,860 L1130,1100 L790,1100 Z" fill="#5A6170" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
          <rect x={860} y={900} width={200} height={40} rx={8} fill="#454B58" />
          {/* máy ảnh phóng viên hai bên */}
          {[
            [170, 760, 1],
            [1750, 740, -1],
          ].map(([x, y, d], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${d} 1)`}>
              <rect x={-90} y={-60} width={180} height={120} rx={14} fill="#2A2235" stroke={C.ink} strokeWidth={6} />
              <circle cx={60} cy={0} r={44} fill="#454B58" stroke={C.ink} strokeWidth={6} />
              <circle cx={60} cy={0} r={22} fill="#7EC8E8" />
            </g>
          ))}
          {flashes.map((p, i) =>
            p.life < 3 ? (
              <path key={i} transform={`translate(${p.x} ${p.y}) scale(${1.4 - p.life * 0.3})`} d="M0,-60 L14,-14 L60,0 L14,14 L0,60 L-14,14 L-60,0 L-14,-14 Z" fill="#fff" opacity={0.95} />
            ) : null,
          )}
          <FootPlate x={980} y={440} name="JIM KEYES" role="CEO · 2008" t={f - 6} />
        </Layer>
      </Camera>
      <Source text="Reported remark · 2008 interview" at={10} />
      <YearTag year="2008" />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// F18 · Radar "đối thủ" trống trơn… sau cửa kính, khủng long phong bì đỏ đang tiến tới
const STEP = 26;
const F18 = () => {
  const f = useCurrentFrame();
  const step = Math.floor((f - 10) / STEP);
  const k = (f - 10) % STEP;
  const s = 0.5 + 0.14 * Math.max(0, step) + (k >= 0 && step >= 0 ? Math.min(1, k / 8) * 0.14 : 0);
  const thump = f >= 10 && k < 8 ? (8 - k) * 1.6 : 0;
  const sweep = f * 0.11;
  const blink = Math.floor(f / 10) % 2 === 0;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [105, { x: 940, y: 560, z: 1.1 }, EASE.smooth]]}>
        <Layer depth={0.4}>
          <Sky x={-1500} y={-1500} w={5000} h={3200} id="f18" />
          <Skyline x0={-400} x1={3000} base={860} seed={21} scale={0.7} />
        </Layer>
        <Layer>
          <g transform={`translate(${Math.sin(f * 3) * thump} ${Math.cos(f * 4) * thump})`}>
            <EnvelopeRex x={1520} y={860 - (k < 8 && f >= 10 ? 0 : 0)} s={s} f={f} />
          </g>
          {/* tường + khung cửa kính */}
          <rect x={-800} y={-600} width={1920} height={2400} fill="#D8CBB2" />
          <rect x={1120} y={-600} width={1700} height={720} fill="#D8CBB2" />
          <rect x={1880} y={-600} width={900} height={2400} fill="#D8CBB2" />
          <rect x={1120} y={820} width={800} height={60} fill="#C2B395" stroke={C.ink} strokeWidth={6} />
          <rect x={1120} y={120} width={760} height={700} fill="none" stroke={C.ink} strokeWidth={10} />
          <line x1={1500} y1={120} x2={1500} y2={820} stroke="#6B5E48" strokeWidth={12} />
          {/* bàn + máy radar */}
          <rect x={-800} y={860} width={3600} height={700} fill="#7A4E2D" stroke={C.ink} strokeWidth={8} />
          <rect x={430} y={290} width={660} height={600} rx={28} fill="#3A3D4A" stroke={C.ink} strokeWidth={9} />
          <text x={760} y={350} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill="#7CFFB0">
            COMPETITION RADAR
          </text>
          <circle cx={760} cy={590} r={225} fill="#0E2A1A" stroke={C.ink} strokeWidth={8} />
          {[75, 150, 220].map((r) => (
            <circle key={r} cx={760} cy={590} r={r} fill="none" stroke="#2F8F5B" strokeWidth={3} />
          ))}
          <line x1={540} y1={590} x2={980} y2={590} stroke="#2F8F5B" strokeWidth={3} />
          <line x1={760} y1={370} x2={760} y2={810} stroke="#2F8F5B" strokeWidth={3} />
          {[0, 1, 2].map((i) => {
            const a0 = sweep - i * 0.16;
            const a1 = a0 - 0.16;
            return <path key={i} d={`M760,590 L${760 + Math.cos(a0) * 220},${590 + Math.sin(a0) * 220} A220,220 0 0 0 ${760 + Math.cos(a1) * 220},${590 + Math.sin(a1) * 220} Z`} fill="#7CFFB0" opacity={0.45 - i * 0.14} />;
          })}
          <text x={760} y={860} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill="#7CFFB0" opacity={blink ? 1 : 0.35}>
            NO THREATS DETECTED
          </text>
        </Layer>
      </Camera>
      <FilmLook tone="warm" vignette={0.5} />
    </Svg>
  );
};

/* ---- F19–F20 · Bản đồ con đường: qua biển "2000 · NO" vẫn đi tiếp… rồi QUAY ĐẦU năm 2007 ---- */
const P: [number, number][] = [
  [180, 820],
  [640, 700],
  [1240, 560],
  [1760, 380],
];
const D12: [number, number] = (() => {
  const dx = P[2][0] - P[1][0];
  const dy = P[2][1] - P[1][1];
  const l = Math.hypot(dx, dy);
  return [dx / l, dy / l];
})();
const N12: [number, number] = [-D12[1], D12[0]];
const LOOP_R = 56;
const LC: [number, number] = [P[2][0] + N12[0] * LOOP_R, P[2][1] + N12[1] * LOOP_R];
const PHI0 = Math.atan2(-N12[1], -N12[0]);
const lerp2 = (a: [number, number], b: [number, number], u: number): [number, number] => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
/** vị trí mũi tên theo "thời gian bản đồ" T (F19: T = f · F20: T = 105 + f) */
const routePos = (T: number): [number, number] => {
  if (T <= 40) return lerp2(P[0], P[1], EASE.smooth(Math.max(0, T) / 40));
  if (T <= 72) return P[1];
  if (T <= 118) return lerp2(P[1], P[2], (T - 72) / 46);
  if (T <= 140) {
    const a = PHI0 + Math.PI * ((T - 118) / 22);
    return [LC[0] + Math.cos(a) * LOOP_R, LC[1] + Math.sin(a) * LOOP_R];
  }
  const b: [number, number] = [P[2][0] + N12[0] * 2 * LOOP_R, P[2][1] + N12[1] * 2 * LOOP_R];
  return [b[0] - D12[0] * (T - 140) * 9, b[1] - D12[1] * (T - 140) * 9];
};
const MapScene: React.FC<{ t0: number; keys: CamKey[] }> = ({ t0, keys }) => {
  const f = useCurrentFrame();
  const T = t0 + f;
  const pos = routePos(T);
  const a0 = routePos(T - 0.6);
  const a1 = routePos(T + 0.6);
  const moving = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) > 0.01;
  const ang = moving ? Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) : Math.atan2(P[1][1] - P[0][1], P[1][0] - P[0][0]);
  const trail: string[] = [];
  for (let k = 0; k <= T; k += 1.5) trail.push(routePos(k).join(","));
  trail.push(pos.join(","));
  const xp = interpolate(f + t0, [52, 62], [0, 1], { ...clamp, easing: EASE.out });
  const road = P.map((p) => p.join(",")).join(" ");
  return (
    <Camera keys={keys}>
      <Layer>
        <rect x={-800} y={-600} width={3600} height={2400} fill="#EFE6CF" />
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={`v${i}`} x1={-400 + i * 100} y1={-300} x2={-400 + i * 100} y2={1400} stroke="#E4D8BC" strokeWidth={3} />
        ))}
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={`h${i}`} x1={-400} y1={-300 + i * 100} x2={2600} y2={-300 + i * 100} stroke="#E4D8BC" strokeWidth={3} />
        ))}
        <path d="M-200,240 Q300,160 520,330 Q760,500 1100,300 Q1400,120 2200,180" stroke="#9FD3E8" strokeWidth={46} fill="none" strokeLinecap="round" />
        {[
          [300, 520, 120],
          [980, 820, 150],
          [1500, 760, 110],
          [1000, 200, 90],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#BFDDA6" stroke="#9CC383" strokeWidth={4} />
        ))}
        {/* con đường */}
        <polyline points={road} fill="none" stroke={C.ink} strokeWidth={96} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={road} fill="none" stroke="#8D8BA0" strokeWidth={80} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={road} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="26 22" strokeLinejoin="round" />
        {/* điểm đầu: cửa hàng */}
        <g transform={`translate(${P[0][0]} ${P[0][1] - 150}) scale(0.9)`}>
          <StoreIcon />
        </g>
        <text x={P[0][0]} y={P[0][1] - 270} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill={C.ink}>
          STORES
        </text>
        {/* điểm cuối: tương lai */}
        <circle cx={P[3][0]} cy={P[3][1] - 110} r={130 + Math.sin(f * 0.2) * 8} fill={BLUE} opacity={0.18} />
        <Laptop x={P[3][0]} y={P[3][1] - 70} s={0.9} />
        <Envelope x={P[3][0] - 110} y={P[3][1] - 170} s={0.35} color={BLUE} r={-12} />
        <Envelope x={P[3][0] + 110} y={P[3][1] - 190} s={0.35} color={BLUE} r={10} />
        <text x={P[3][0]} y={P[3][1] - 250} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={BLUE}>
          THE FUTURE
        </text>
        {/* biển 2000 */}
        <line x1={P[1][0]} y1={P[1][1] - 40} x2={P[1][0]} y2={P[1][1] - 150} stroke="#6B4A2E" strokeWidth={10} />
        <rect x={P[1][0] - 90} y={P[1][1] - 240} width={180} height={96} rx={10} fill="#FFF7E6" stroke={C.ink} strokeWidth={6} />
        <text x={P[1][0]} y={P[1][1] - 198} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={38} fill={C.ink}>
          2000
        </text>
        <text x={P[1][0]} y={P[1][1] - 160} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={C.red}>
          SAID NO
        </text>
        {xp > 0 && (
          <g stroke="#6B6F7A" strokeWidth={16} strokeLinecap="round" opacity={0.85}>
            <line x1={P[1][0] - 100} y1={P[1][1] - 250} x2={P[1][0] - 100 + 200 * xp} y2={P[1][1] - 250 + 116 * xp} />
            <line x1={P[1][0] + 100} y1={P[1][1] - 250} x2={P[1][0] + 100 - 200 * Math.max(0, xp * 2 - 1)} y2={P[1][1] - 250 + 116 * Math.max(0, xp * 2 - 1)} />
          </g>
        )}
        {/* biển 2007 */}
        <line x1={P[2][0]} y1={P[2][1] - 40} x2={P[2][0]} y2={P[2][1] - 140} stroke="#6B4A2E" strokeWidth={10} />
        <rect x={P[2][0] - 80} y={P[2][1] - 210} width={160} height={74} rx={10} fill={BLUE} stroke={C.ink} strokeWidth={6} />
        <text x={P[2][0]} y={P[2][1] - 158} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={40} fill="#fff">
          2007
        </text>
        {/* vệt đường đi + mũi tên */}
        <polyline points={trail.join(" ")} fill="none" stroke={C.red} strokeWidth={10} strokeDasharray="18 12" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
        <g transform={`translate(${pos[0]} ${pos[1]}) rotate(${(ang * 180) / Math.PI})`}>
          <path d="M-36,-18 L8,-18 L8,-36 L46,0 L8,36 L8,18 L-36,18 Z" fill={C.red} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
        </g>
      </Layer>
    </Camera>
  );
};
const F19 = () => (
  <Svg>
    <MapScene
      t0={0}
      keys={[
        [0, { x: 960, y: 560, z: 1.0 }],
        [34, { x: 940, y: 570, z: 1.02 }],
        [56, { x: 650, y: 600, z: 1.45 }, EASE.smooth],
        [78, { x: 650, y: 600, z: 1.45 }],
        [105, { x: 900, y: 600, z: 1.35 }, EASE.smooth],
      ]}
    />
    <FilmLook tone="warm" />
  </Svg>
);
const FREEZE4 = 43;
const F20 = () => {
  const f = useCurrentFrame();
  const frozen = f >= FREEZE4;
  const flash = interpolate(f, [FREEZE4, FREEZE4 + 6], [0.85, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: frozen ? "grayscale(0.75) sepia(0.35) contrast(1.08)" : undefined }}>
        <Svg>
          <Freeze frame={FREEZE4} active={frozen}>
            <MapScene
              t0={105}
              keys={[
                [0, { x: 900, y: 600, z: 1.35 }],
                [36, { x: 1240, y: 590, z: 1.4 }, EASE.smooth],
              ]}
            />
          </Freeze>
          <FilmLook tone="warm" vignette={frozen ? 0.6 : 0.35} />
        </Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: frozen ? flash : 0 }} />
      <MarkerNote at={FREEZE4 + 4} cx={978} cy={574} rx={160} ry={135} text={["THE REAL", "MISTAKE."]} tx={1210} ty={680} from={[1196, 716]} to={[1120, 650]} />
    </AbsoluteFill>
  );
};

/* ======================= DÒNG THỜI GIAN ======================= */

const SHOTS: [React.FC, number][] = [
  [F01, 90],
  [F02, 90],
  [F03, 105],
  [F04, 60],
  [F05, 75],
  [F06, 90],
  [F07, 90],
  [F08, 120],
  [F09, 75],
  [F10, 105],
  [F11, 75],
  [F12, 135],
  [F13, 165],
  [F14, 90],
  [F15, 75],
  [F16, 90],
  [F17, 90],
  [F18, 105],
  [F19, 105],
  [F20, 90],
];

const LINES: Line[] = [
  [0, 90, "Winning is expensive.", "expensive"],
  [90, 186, "Killing late fees and building the online business", "online business"],
  [186, 285, "reportedly cost you hundreds of millions of dollars.", "hundreds of millions"],
  [285, 325, "Your profits shrink.", "shrink"],
  [325, 420, "And some very powerful shareholders are not happy.", "not happy"],
  [420, 510, "Leading them is billionaire investor Carl Icahn,", "Carl Icahn"],
  [510, 600, "who's been fighting with Antioco over the money.", "over the money"],
  [600, 722, "Their argument is simple: stop burning cash on the internet.", "stop burning cash"],
  [722, 795, "The stores are what make money.", "make money"],
  [795, 905, "In 2007, after a bitter fight over pay and spending,", "bitter fight"],
  [905, 975, "Antioco is out.", "out"],
  [975, 1107, "Now you're the new CEO. Your board wants profits this year.", "the new CEO"],
  [1110, 1230, "Your future needs cash for years. Which do you pick?", "Which do you pick?"],
  [1275, 1365, "The new boss, Jim Keyes, picks profit.", "picks profit"],
  [1365, 1440, "Spending on online is pulled back.", "pulled back"],
  [1440, 1530, "The focus swings back to the stores.", "the stores"],
  [1530, 1638, "And in 2008, he tells a reporter that Netflix", "2008"],
  [1638, 1725, 'isn\'t even "on the radar screen" as competition.', "on the radar screen"],
  [1725, 1775, "That's the real mistake.", "the real mistake"],
  [1775, 1835, 'Not the "no" in 2000.', "Not"],
  [1835, 1890, "The U-turn in 2007.", "The U-turn"],
];

export const CH4_FRAMES = chapterFrames(SHOTS, VO.ch4);
export const Ch4Mistake: React.FC = () => <ChapterTrack shots={SHOTS} lines={LINES} sfx={CH4_SFX} vo={VO.ch4} />;
