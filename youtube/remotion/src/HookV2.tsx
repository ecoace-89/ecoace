import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Camera, EASE, Layer, useShake } from "./camera";
import { Envelope, Extra, Subtitle, useBlink, useBob, YearTag } from "./kit";
import { C, FONT, H, W } from "./theme";
import { CeoChair, CeoDesk, Cloud, FilmLook, HQTower, OfficeInterior, rnd, Sky, Skyline, Street } from "./world";
import { RedChair } from "./character/Chair";
import { BodyPose, Face, YouV2 } from "./character/YouV2";
import { HOOK_SFX, SfxTrack } from "./Sfx";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Thành phần HTML (chữ, lớp phủ) phải nằm ngoài <svg> */
const isOverlay = (c: React.ReactNode) =>
  React.isValidElement(c) && [AbsoluteFill, YearTag, FilmLook, Slam].includes(c.type as never);

const Svg: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = "#000" }) => {
  const all = React.Children.toArray(children);
  return (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <filter id="dof" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="dofSoft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {all.filter((c) => !isOverlay(c))}
    </svg>
    {all.filter(isOverlay)}
  </AbsoluteFill>
  );
};


/* ---------- YOU V2 trong hook: tỉ lệ 0.75 để khớp bối cảnh ---------- */
const K = 0.75;
/** YOU ngồi trên THE HOT SEAT (ghế + nhân vật cùng gốc toạ độ) */
const Seat: React.FC<{ x: number; y?: number; heat?: 0 | 1 | 2 | 3; face: Face; pose?: BodyPose; tilt?: number; blink?: number; s?: number }> = ({
  x,
  y = 830,
  heat = 0,
  face,
  pose = "seatForward",
  tilt = 0,
  blink = 0,
  s = K,
}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <RedChair heat={heat} frame={f} />
      <YouV2 face={face} pose={pose} headTilt={tilt} blink={blink} frame={f} />
    </g>
  );
};
/** YOU đứng */
const Me: React.FC<{ x: number; y: number; face: Face; pose?: BodyPose; s?: number; flip?: boolean; blink?: number; tilt?: number }> = ({ x, y, face, pose = "stand", s = K, flip, blink = 0, tilt = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <YouV2 face={face} pose={pose} blink={blink} headTilt={tilt} frame={f} />
    </g>
  );
};

/** Chữ lớn đập xuống màn hình */
const Slam: React.FC<{ text: string; at: number; color?: string; size?: number; y?: number; rot?: number }> = ({ text, at, color = C.red, size = 170, y = 0, rot = -4 }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const s = interpolate(f, [0, 5], [2.4, 1], { ...clamp, easing: EASE.out });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `translateY(${y}px)` }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: size,
          color,
          transform: `scale(${s}) rotate(${rot}deg)`,
          WebkitTextStroke: `8px ${C.ink}`,
          paintOrder: "stroke fill",
          opacity: interpolate(f, [0, 2], [0, 1], clamp),
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

/** Gáy YOU nhìn từ sau (dùng cho cảnh qua vai) */
const YouBack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170,260 Q-160,60 0,50 Q160,60 170,260 Z" fill={C.navy} stroke={C.ink} strokeWidth={8} />
    <rect x={-30} y={20} width={60} height={50} fill={C.skin} stroke={C.ink} strokeWidth={6} />
    <circle cx={0} cy={-70} r={110} fill={C.skin} stroke={C.ink} strokeWidth={8} />
    <path d="M-108,-90 Q-100,-190 0,-182 Q100,-190 108,-90 Q100,-20 60,0 Q0,-30 -60,0 Q-100,-20 -108,-90 Z" fill={C.ink} />
  </g>
);

/* ======================= 20 CẢNH QUAY ======================= */

// 1 · MCU góc thấp: nhân vật + quyền lực ngay khung hình đầu tiên (hook thị giác)
const Sh01 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 2.0, r: 2 }], [45, { x: 960, y: 540, z: 2.25, r: 2 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <g filter="url(#dofSoft)">
            <OfficeInterior frame={f} />
          </g>
        </Layer>
        <Layer>
          <Seat x={960} face={{ brow: "smug", eyes: "halfLid", mouth: "smirk" }} pose="seatLeanBack" blink={useBlink(30)} tilt={-3} />
        </Layer>
        <Layer depth={1.3}>
          <CeoDesk y={900} />
          <Envelope x={1330} y={880} s={0.5} r={-12} />
        </Layer>
      </Camera>
      <YearTag year="2000" />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// 2 · EST góc thấp: toà tháp trụ sở lúc hoàng hôn, tilt lên + push
const Sh02 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 820, z: 1.05 }], [45, { x: 960, y: 420, z: 1.18 }, EASE.smooth]]}>
        <Layer depth={0.15}>
          <Sky x={-1000} y={-1600} w={4000} h={3200} id="s1" />
        </Layer>
        <Layer depth={0.3}>
          <Cloud x={300 + f * 2} y={120} s={1.2} />
          <Cloud x={1400 + f * 1.4} y={260} s={0.9} />
        </Layer>
        <Layer depth={0.55}>
          <Skyline x0={-600} x1={2600} base={1000} seed={2} scale={1.1} />
        </Layer>
        <Layer depth={1}>
          <HQTower x={960} base={1160} />
          <Skyline x0={-400} x1={520} base={1160} seed={5} scale={1.3} />
          <Skyline x0={1400} x1={2400} base={1160} seed={6} scale={1.3} />
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// 3 · MS: YOU đứng cạnh bản đồ treo tường, cửa hàng mọc lên (nhân vật luôn trong khung)
const Sh03 = () => {
  const f = useCurrentFrame();
  const shown = Math.floor(interpolate(f, [0, 30], [0, 70], clamp));
  const n = Math.round(interpolate(f, [0, 30], [0, 9000], clamp));
  return (
    <Svg>
      <Camera keys={[[0, { x: 900, y: 520, z: 1.25 }], [36, { x: 960, y: 540, z: 1.05 }, EASE.out]]}>
        <Layer>
          <rect x={-400} y={-300} width={2800} height={1700} fill="#E7D7BC" />
          <rect x={-400} y={820} width={2800} height={400} fill="#8C5A3C" />
          <line x1={-400} y1={820} x2={2400} y2={820} stroke={C.ink} strokeWidth={8} />
          <rect x={180} y={90} width={1180} height={680} rx={12} fill="#F3E2BF" stroke={C.ink} strokeWidth={10} />
          <rect x={200} y={110} width={1140} height={640} fill="none" stroke="#C9A66B" strokeWidth={4} strokeDasharray="14 10" />
          <g transform="translate(-40 -60) scale(0.95)">
            <path
              d="M300,420 Q380,240 640,260 Q820,180 1060,230 Q1320,200 1520,280 Q1600,360 1540,520 Q1500,700 1300,760 Q1100,800 880,760 Q600,780 440,680 Q280,580 300,420 Z"
              fill="#D9C58F"
              stroke={C.ink}
              strokeWidth={7}
            />
            {Array.from({ length: shown }).map((_, i) => {
              const x = 420 + rnd(i, 1) * 1060;
              const y = 320 + rnd(i, 2) * 400;
              return (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <circle r={13} fill={C.store} stroke={C.ink} strokeWidth={4} />
                  <circle r={5} fill={C.storeYellow} />
                </g>
              );
            })}
          </g>
          <Me x={1580} y={830} flip face={{ brow: "smug", eyes: "normal", mouth: "grin", look: 1 }} pose="point" blink={useBlink(12)} />
        </Layer>
      </Camera>
      <AbsoluteFill style={{ alignItems: "flex-start", padding: "40px 60px" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 104, color: C.ink, background: "#FFF7E6", border: `7px solid ${C.ink}`, borderRadius: 22, padding: "0 34px", transform: "rotate(-3deg)" }}>
          {n.toLocaleString("en-US")} <span style={{ fontSize: 50 }}>STORES</span>
        </div>
      </AbsoluteFill>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// 4 · Phố đêm thứ Sáu, tracking ngang theo dòng người
const Sh04 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 700, y: 560, z: 1.0 }], [54, { x: 1500, y: 560, z: 1.05 }, EASE.linear]]}>
        <Layer depth={0.1}>
          <Sky night x={-1000} y={-1200} w={5000} h={2400} id="s4" />
          <circle cx={1500} cy={150} r={70} fill="#FFF6D5" stroke={C.ink} strokeWidth={5} />
        </Layer>
        <Layer depth={1}>
          <Street frame={f + 20} queue />
        </Layer>
        {/* tiền cảnh mờ lướt qua sát ống kính */}
        <Layer depth={1.6}>
          <g filter="url(#dof)">
            <rect x={1400} y={500} width={60} height={800} fill={C.ink} />
            <ellipse cx={2300} cy={1100} rx={220} ry={160} fill="#2C2A3D" />
          </g>
        </Layer>
      </Camera>
      <AbsoluteFill style={{ alignItems: "flex-start", padding: 48 }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 40, color: "#FFE58A", background: "rgba(20,18,28,0.85)", padding: "6px 18px", borderRadius: 10 }}>FRIDAY · 8:14 PM</div>
      </AbsoluteFill>
      <FilmLook tone="night" vignette={0.5} />
    </Svg>
  );
};

// 5 · CU góc thấp: cánh cửa bật mở, ngược sáng
const Sh05 = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [4, 14], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <Svg bg="#2A1F17">
      <Camera keys={[[0, { x: 960, y: 560, z: 1.25, r: -4 }], [30, { x: 960, y: 520, z: 1.4, r: -4 }]]}>
        <Layer>
          <rect x={-400} y={-400} width={2800} height={1900} fill="#D9C6A5" />
          <rect x={660} y={60} width={600} height={1100} fill="#FFF3C4" />
          {/* bóng 3 người ngược sáng */}
          {[0, 1, 2].map((i) => (
            <g key={i} opacity={open} transform={`translate(${800 + i * 160} ${interpolate(f, [8, 30], [1200, 1120], clamp)})`}>
              <circle cx={0} cy={-560} r={70} fill="#2A2235" />
              <rect x={-60} y={-480} width={120} height={300} rx={40} fill="#2A2235" />
            </g>
          ))}
          {/* cánh cửa xoay */}
          <path d={`M660,60 L${660 + 600 * (1 - open)},${60 + 60 * open} L${660 + 600 * (1 - open)},${1160 - 60 * open} L660,1160 Z`} fill="#8B5A35" stroke={C.ink} strokeWidth={10} />
          <circle cx={660 + 540 * (1 - open)} cy={620} r={22} fill={C.storeYellow} stroke={C.ink} strokeWidth={6} />
          <polygon points={`${660 + 600 * (1 - open)},1160 1260,1160 1700,1500 400,1500`} fill="#FFF3C4" opacity={0.35 * open} />
        </Layer>
      </Camera>
      <FilmLook tone="warm" vignette={0.6} />
    </Svg>
  );
};

// 6 · LS văn phòng, pan theo 3 vị khách → YOU (quy tắc 180°: YOU bên phải)
const Sh06 = () => {
  const f = useCurrentFrame();
  const walk = interpolate(f, [0, 40], [0, 420], clamp);
  return (
    <Svg>
      <Camera keys={[[0, { x: 620, y: 520, z: 1.1 }], [45, { x: 1180, y: 540, z: 1.0 }, EASE.smooth]]}>
        <Layer>
          <OfficeInterior frame={f + 120} />
          <rect x={-330} y={250} width={300} height={570} fill="#FFF3C4" stroke={C.ink} strokeWidth={8} />
          {[0, 1, 2].map((i) => (
            <Extra key={i} x={-120 + walk - i * 140} y={880} s={1.05} shirt={["#F4A261", "#90BE6D", "#A8DADC"][i]} walk={f * 0.5 + i} hair={i === 1} glasses={i === 1} />
          ))}
          <Seat x={1500} face={{ brow: "skeptical", eyes: "squint", mouth: "flat", look: -1 }} pose="seatForward" />
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// 7 · LS văn phòng: phong bì đỏ bay ùa vào qua cửa sổ, YOU giật mình (whip-pan vào cảnh)
const Sh07 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 500, y: 520, z: 1.15 }], [8, { x: 960, y: 520, z: 1.15 }, EASE.out], [45, { x: 1000, y: 540, z: 1.25 }]]}>
        <Layer>
          <OfficeInterior frame={f + 200} />
          <Seat x={1250} y={830 + Math.sin(f * 0.8) * 4} heat={1} face={{ brow: "worried", eyes: "wide", mouth: "o", symbols: ["sweat"], look: -1, pupil: 0.7 }} pose="seatHeadHands" tilt={interpolate(f, [6, 14], [0, 8], clamp)} />
          {Array.from({ length: 10 }).map((_, i) => {
            const t = f - i * 3;
            if (t < 0 || t > 30) return null;
            const x = interpolate(t, [0, 30], [700 + rnd(i) * 300, 2100], clamp);
            const y = interpolate(t, [0, 30], [260 + rnd(i, 2) * 200, 200 + rnd(i, 3) * 700], clamp);
            return <Envelope key={i} x={x} y={y} r={t * 14} s={0.55 + rnd(i, 4) * 0.4} />;
          })}
        </Layer>
        <Layer depth={1.7}>
          {f < 16 && (
            <g filter="url(#dof)">
              <Envelope x={interpolate(f, [0, 16], [-200, 2400])} y={480} s={3} r={-15} />
            </g>
          )}
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// 8 · Dutch + shot/reverse: vị khách cầm biểu đồ lao dốc, YOU khoanh tay nghi ngờ (nhân vật + thông tin cùng khung)
const Sh08 = () => {
  const f = useCurrentFrame();
  const d = interpolate(f, [4, 34], [0, 1], { ...clamp, easing: EASE.in });
  const pts = [
    [60, 120],
    [220, 140],
    [380, 170 + 90 * d],
    [540, 190 + 190 * d],
    [700, 200 + 260 * d],
  ];
  return (
    <Svg>
      <Camera keys={[[0, { x: 900, y: 540, z: 1.15, r: 0 }], [45, { x: 960, y: 560, z: 1.32, r: -6 }, EASE.smooth]]}>
        <Layer depth={0.8}>
          <g filter="url(#dofSoft)">
            <OfficeInterior frame={f} />
          </g>
        </Layer>
        <Layer>
          <Extra x={420} y={1000} s={1.25} shirt="#90BE6D" hair hairColor="#3A2E2A" glasses />
          <g transform="translate(160 160) rotate(-3)">
            <rect x={0} y={0} width={780} height={560} rx={18} fill="#fff" stroke={C.ink} strokeWidth={9} />
            {[160, 270, 380, 490].map((y) => (
              <line key={y} x1={40} y1={y} x2={740} y2={y} stroke="#EEE" strokeWidth={4} />
            ))}
            <text x={40} y={74} fontFamily={FONT} fontWeight={900} fontSize={46} fill={C.ink}>
              PROFIT
            </text>
            <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.red} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={pts[4][0]} cy={pts[4][1]} r={18} fill={C.red} stroke={C.ink} strokeWidth={5} />
          </g>
          <Me x={1450} y={1060} s={0.94} face={{ brow: "skeptical", eyes: "normal", mouth: "flat", look: -1 }} pose="armsCrossed" blink={useBlink(8)} />
        </Layer>
      </Camera>
      <Slam text="-$$$" at={30} size={140} y={-330} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// 9 · OTS qua vai YOU: khách trượt tờ giấy về phía "bạn"
const Sh09 = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [6, 30], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [36, { x: 980, y: 560, z: 1.08 }]]}>
        <Layer depth={0.8}>
          <g filter="url(#dofSoft)">
            <OfficeInterior frame={f} />
          </g>
        </Layer>
        <Layer>
          {[0, 1, 2].map((i) => (
            <Extra key={i} x={700 + i * 250} y={900} s={1.15} shirt={["#F4A261", "#90BE6D", "#A8DADC"][i]} hair={i === 1} glasses={i === 1} />
          ))}
          {/* mặt bàn nhìn chéo */}
          <path d="M100,760 L1820,760 L2100,1200 L-180,1200 Z" fill="#7A4E2D" stroke={C.ink} strokeWidth={8} />
          <g transform={`translate(${interpolate(slide, [0, 1], [950, 1050])} ${interpolate(slide, [0, 1], [800, 960])}) scale(${interpolate(slide, [0, 1], [0.6, 1.25])})`}>
            <path d="M-170,-60 L170,-60 L210,60 L-210,60 Z" fill="#fff" stroke={C.ink} strokeWidth={6} />
            <text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill={C.green}>
              $50M
            </text>
          </g>
        </Layer>
        <Layer depth={1.25}>
          <YouBack x={360} y={900} s={2.1} />
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// 10 · ECU insert: "$50,000,000", push nhanh
const Sh10 = () => (
  <Svg bg="#F7F1E3">
    <Camera keys={[[0, { x: 960, y: 540, z: 1.0, r: -3 }], [24, { x: 960, y: 540, z: 1.25, r: -3 }, EASE.out]]}>
      <Layer>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#7A4E2D" />
        <rect x={180} y={200} width={1560} height={680} fill="#fff" stroke={C.ink} strokeWidth={10} />
        <text x={260} y={300} fontFamily={FONT} fontWeight={700} fontSize={40} fill="#888">
          ACQUISITION OFFER
        </text>
        <text x={960} y={610} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={220} fill={C.green} stroke={C.ink} strokeWidth={4}>
          $50,000,000
        </text>
        <path d="M1200,790 Q1300,720 1380,800 Q1450,860 1560,770" stroke="#2B3A67" strokeWidth={8} fill="none" strokeLinecap="round" />
      </Layer>
    </Camera>
    <FilmLook tone="warm" vignette={0.35} />
  </Svg>
);

// 11 · CU phản ứng: YOU nhịn cười (nền mờ = độ sâu trường ảnh)
const Sh11 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 500, z: 2.3 }], [15, { x: 960, y: 496, z: 2.4 }]]}>
        <Layer depth={0.6}>
          <g filter="url(#dof)">
            <OfficeInterior frame={f} />
          </g>
        </Layer>
        <Layer>
          <Seat x={960} y={830 + Math.sin(f * 1.4) * 3} face={{ brow: "raised", eyes: "happy", mouth: "flat", symbols: ["blush"] }} pose="seatForward" />
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// 12 · CU push-in chậm: YOU nhếch mép, quyết định
const Sh12 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 510, z: 2.0 }], [30, { x: 960, y: 495, z: 2.35 }, EASE.smooth]]}>
        <Layer depth={0.6}>
          <g filter="url(#dof)">
            <OfficeInterior frame={f} />
          </g>
        </Layer>
        <Layer>
          <Seat x={960} face={{ ...{ brow: "smug", eyes: "halfLid", mouth: "smirk" }, look: -0.6 }} pose="seatLeanBack" blink={f > 18 && f < 22 ? 1 : 0} />
        </Layer>
      </Camera>
      <FilmLook tone="warm" vignette={0.45} />
    </Svg>
  );
};

// 13 · Top shot mặt bàn: đẩy giấy về + "NO." đập xuống + rung máy
const Sh13 = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [2, 12], [0, 1], { ...clamp, easing: EASE.out });
  const shake = useShake(14, 22, 12);
  return (
    <Svg bg="#6A4126">
      <Camera keys={[[0, { x: 960, y: 540, z: 1.1 }], [30, { x: 960, y: 540, z: 1.0 }]]} shake={shake}>
        <Layer>
          <rect x={-300} y={-300} width={2500} height={1700} fill="#7A4E2D" />
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={i} d={`M-300,${-200 + i * 110} Q960,${-160 + i * 110} 2200,${-210 + i * 110}`} stroke="#6A4126" strokeWidth={6} fill="none" />
          ))}
          <g transform={`translate(960 ${interpolate(push, [0, 1], [720, 260])}) rotate(${push * 8})`}>
            <rect x={-260} y={-150} width={520} height={300} fill="#fff" stroke={C.ink} strokeWidth={8} />
            <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={80} fill={C.green}>
              $50M
            </text>
          </g>
          {/* tay áo vest + bàn tay đẩy */}
          <path d={`M960,1400 L960,${interpolate(push, [0, 1], [900, 440])}`} stroke={C.navy} strokeWidth={90} strokeLinecap="round" />
          <circle cx={960} cy={interpolate(push, [0, 1], [880, 420])} r={52} fill={C.skin} stroke={C.ink} strokeWidth={8} />
          <g opacity={0.6}>
            <rect x={1300} y={700} width={90} height={110} rx={10} fill="#fff" stroke={C.ink} strokeWidth={6} />
          </g>
        </Layer>
      </Camera>
      <Slam text="NO." at={14} size={260} />
      <FilmLook tone="warm" vignette={0.4} />
    </Svg>
  );
};

// 14 · YOU ngồi buồn bên vỉa hè, đèn cửa hàng tắt dần sau lưng, pull-out (nén thời gian + cảm xúc)
const Sh14 = () => {
  const f = useCurrentFrame();
  const lit = interpolate(f, [8, 64], [1, 0.1], clamp);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 620, z: 1.5 }], [75, { x: 1000, y: 560, z: 0.8 }, EASE.smooth]]}>
        <Layer depth={0.1}>
          <Sky night x={-2000} y={-1600} w={6000} h={3200} id="s14" />
        </Layer>
        <Layer>
          <Street frame={f} litFrac={lit} count={10} />
          <Seat x={960} heat={f < 25 ? 1 : f < 50 ? 2 : 3} face={{ brow: "worried", eyes: "normal", mouth: "frown", symbols: f > 50 ? ["fear"] : [] }} pose="seatSlump" />
        </Layer>
      </Camera>
      <YearTag year={f < 25 ? "2005" : f < 50 ? "2008" : "2010"} />
      <FilmLook tone="night" vignette={0.55} />
    </Svg>
  );
};

// 15 · EST + crane lên: phong bì đỏ mọc như mặt trời (match cut với đèn tắt)
const Sh15 = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [0, 60], [0, 1], { ...clamp, easing: EASE.out });
  const ey = interpolate(rise, [0, 1], [980, 420]);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 700, z: 1.15 }], [75, { x: 960, y: 480, z: 0.95 }, EASE.smooth]]}>
        <Layer depth={0.15}>
          <Sky night x={-1500} y={-1500} w={5000} h={3200} id="s15" />
          <rect x={-1500} y={-1500} width={5000} height={3200} fill="#E63946" opacity={0.25 * rise} />
        </Layer>
        <Layer depth={0.5}>
          {Array.from({ length: 14 }).map((_, i) => (
            <polygon
              key={i}
              points={`960,${ey} ${960 + Math.cos((i / 14) * Math.PI * 2 + f * 0.01) * 1800},${ey + Math.sin((i / 14) * Math.PI * 2 + f * 0.01) * 1800} ${
                960 + Math.cos(((i + 0.4) / 14) * Math.PI * 2 + f * 0.01) * 1800
              },${ey + Math.sin(((i + 0.4) / 14) * Math.PI * 2 + f * 0.01) * 1800}`}
              fill="#FFD3A1"
              opacity={0.18 * rise}
            />
          ))}
          <Envelope x={960} y={ey} s={2.6} />
        </Layer>
        <Layer depth={0.75}>
          <Skyline x0={-600} x1={2600} base={1000} night seed={13} scale={1} />
        </Layer>
        <Layer>
          <Skyline x0={-800} x1={2800} base={1250} seed={14} scale={1.3} tone="#15131F" />
        </Layer>
      </Camera>
      <YearTag year="2010" />
      <FilmLook vignette={0.45} />
    </Svg>
  );
};

const Paper: React.FC<{ title: string; line1: string; line2: string }> = ({ title, line1, line2 }) => (
  <g>
    <rect x={-560} y={-330} width={1120} height={660} fill="#F7F1E3" stroke={C.ink} strokeWidth={8} />
    <text x={0} y={-230} textAnchor="middle" fontFamily="'Liberation Serif', serif" fontWeight={700} fontSize={56} fill={C.ink}>
      {title}
    </text>
    <line x1={-520} y1={-200} x2={520} y2={-200} stroke={C.ink} strokeWidth={5} />
    <text x={0} y={-80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill={C.ink}>
      {line1}
    </text>
    <text x={0} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill={C.red}>
      {line2}
    </text>
    <rect x={-520} y={80} width={300} height={200} fill="#CFC6B2" />
    {[90, 130, 170, 210, 250].map((y) => (
      <rect key={y} x={-190} y={y} width={710} height={16} fill="#CFC6B2" />
    ))}
  </g>
);

// 16 · MS: YOU cầm tờ báo, chỉ còn đôi mắt ló lên (nhân vật đọc tin về chính mình)
const Sh16 = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 660, z: 1.75 }], [36, { x: 960, y: 650, z: 1.9 }]]}>
        <Layer depth={0.7}>
          <g filter="url(#dof)">
            <OfficeInterior frame={f} night />
          </g>
        </Layer>
        <Layer>
          <Me x={960} y={900} face={{ brow: "worried", eyes: "wide", mouth: "frown", pupil: 0.7, look: 0.3 }} pose="holdPaper" blink={useBlink(15)} />
          <g transform={`translate(960 ${interpolate(p, [0, 1], [1250, 765])}) scale(0.5) rotate(-2)`}>
            <Paper title="THE DAILY BUSINESS" line1="THE DUMBEST DEAL" line2="IN HISTORY?" />
          </g>
        </Layer>
      </Camera>
      <FilmLook tone="night" vignette={0.5} />
    </Svg>
  );
};

// 17 · Montage: 3 tít báo đập chồng lên nhau, mỗi tờ ~0.4s
const Sh17 = () => {
  const f = useCurrentFrame();
  const heads: [string, string, string][] = [
    ["MARKET WEEKLY", "THEY LAUGHED", "AT $50 MILLION"],
    ["TECH TODAY", "HOW TO LOSE", "AN EMPIRE"],
    ["MONEY TIMES", "THE MISTAKE", "OF THE CENTURY"],
  ];
  const shake = useShake(Math.floor(f / 13) * 13, 14, 8);
  return (
    <Svg bg="#2A2738">
      <Camera keys={[[0, { x: 960, y: 540, z: 0.9 }], [39, { x: 960, y: 540, z: 1.0 }]]} shake={shake}>
        <Layer>
          {heads.map((h, i) => {
            const t = f - i * 13;
            if (t < 0) return null;
            const s = interpolate(t, [0, 4], [1.6, 0.82], clamp);
            return (
              <g key={i} transform={`translate(${880 + i * 80} ${500 + i * 30}) rotate(${[-8, 5, -3][i]}) scale(${s})`}>
                <Paper title={h[0]} line1={h[1]} line2={h[2]} />
              </g>
            );
          })}
        </Layer>
      </Camera>
      <FilmLook tone="night" vignette={0.5} />
    </Svg>
  );
};

// 18 · Smash cut: nền vàng, MCU YOU nhìn thẳng camera (phá bức tường thứ 4)
const Sh18 = () => (
  <Svg bg={C.storeYellow}>
    <Camera keys={[[0, { x: 960, y: 590, z: 2.3 }], [30, { x: 960, y: 585, z: 2.45 }]]}>
      <Layer depth={0.5}>
        {Array.from({ length: 24 }).map((_, i) => (
          <polygon key={i} points={`960,420 ${960 + Math.cos((i / 24) * 6.283) * 2400},${420 + Math.sin((i / 24) * 6.283) * 2400} ${960 + Math.cos(((i + 0.5) / 24) * 6.283) * 2400},${420 + Math.sin(((i + 0.5) / 24) * 6.283) * 2400}`} fill="#FFD54A" />
        ))}
      </Layer>
      <Layer>
        <Me x={960} y={900} face={{ brow: "skeptical", eyes: "normal", mouth: "flat" }} blink={useBlink(40)} />
      </Layer>
    </Camera>
    <FilmLook tone="punch" vignette={0.2} />
  </Svg>
);

// 19 · Crash zoom → ECU đôi mắt + "WRONG."
const Sh19 = () => {
  const shake = useShake(8, 16, 10);
  return (
    <Svg bg={C.storeYellow}>
      <Camera keys={[[0, { x: 960, y: 590, z: 2.3 }], [8, { x: 960, y: 555, z: 4.2 }, EASE.crash], [45, { x: 960, y: 555, z: 4.4 }]]} shake={shake}>
        <Layer>
          <Me x={960} y={900} face={{ brow: "angry", eyes: "normal", mouth: "shout", symbols: ["vein"], pupil: 1.2 }} pose="point" />
        </Layer>
      </Camera>
      <Slam text="WRONG." at={10} size={230} y={-330} />
      <FilmLook tone="punch" vignette={0.3} />
    </Svg>
  );
};

// 20 · Ghế dưới đèn rọi + tên kênh, push-in chậm
const Sh20 = () => {
  const f = useCurrentFrame();
  const light = interpolate(f, [0, 14], [0, 1], clamp);
  const t = interpolate(f, [18, 32], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <Svg bg={C.dark}>
      <Camera keys={[[0, { x: 960, y: 560, z: 0.95 }], [120, { x: 960, y: 600, z: 1.15 }, EASE.smooth]]}>
        <Layer>
          <defs>
            <radialGradient id="spot20" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF3C4" stopOpacity={0.9 * light} />
              <stop offset="100%" stopColor="#FFF3C4" stopOpacity={0} />
            </radialGradient>
          </defs>
          <polygon points="860,-200 1060,-200 1320,900 600,900" fill="#FFF3C4" opacity={0.13 * light} />
          {Array.from({ length: 18 }).map((_, i) => (
            <circle key={i} cx={760 + rnd(i, 4) * 400 + Math.sin(f * 0.03 + i) * 20} cy={100 + rnd(i, 5) * 700 - f * 0.4} r={2 + rnd(i, 6) * 3} fill="#FFF3C4" opacity={0.5 * light} />
          ))}
          <ellipse cx={960} cy={850} rx={420} ry={70} fill="url(#spot20)" />
          <g transform="translate(960 830) scale(0.75)"><RedChair heat={1} frame={f} /></g>
        </Layer>
      </Camera>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 80 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 140, color: "#fff", letterSpacing: 6, transform: `scale(${t})` }}>
          THE <span style={{ color: C.red }}>HOT SEAT</span>
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 42, color: "#ddd", opacity: t }}>You're in charge. Don't blow it.</div>
      </AbsoluteFill>
      <FilmLook tone="night" vignette={0.6} />
    </Svg>
  );
};

/* ======================= DÒNG THỜI GIAN ======================= */

const SHOTS: [React.FC, number][] = [
  [Sh01, 45],
  [Sh02, 45],
  [Sh03, 36],
  [Sh04, 54],
  [Sh05, 30],
  [Sh06, 45],
  [Sh07, 45],
  [Sh08, 45],
  [Sh09, 36],
  [Sh10, 24],
  [Sh11, 15],
  [Sh12, 30],
  [Sh13, 30],
  [Sh14, 75],
  [Sh15, 75],
  [Sh16, 36],
  [Sh17, 39],
  [Sh18, 30],
  [Sh19, 45],
  [Sh20, 120],
];

/** Phụ đề chạy theo câu thoại (tách khỏi cảnh quay, như voice-over thật) */
const LINES: [number, number, string, string?][] = [
  [0, 90, "It's the year 2000. You run the biggest video rental company on Earth.", "biggest"],
  [90, 180, "Nine thousand stores. Millions of customers. Every Friday night, America comes to you.", "Every Friday night"],
  [180, 255, "Then three guys from California walk into your office."],
  [255, 345, "Their company mails DVDs in red envelopes. It's losing money. A lot of money.", "losing money"],
  [345, 420, "And they want to sell it to you. For fifty million dollars.", "fifty million dollars"],
  [420, 480, "You say no."],
  [480, 630, "Ten years later, you're bankrupt. And that company is about to become one of the most valuable entertainment businesses in the world.", "you're bankrupt"],
  [630, 705, 'Everyone says that "no" killed you.'],
  [705, 780, "Here's the thing: they're wrong.", "they're wrong"],
  [780, 900, "Saying no was the right call. You almost won. So what actually went wrong?", "You almost won"],
];

export const HOOK_V2_FRAMES = SHOTS.reduce((a, [, d]) => a + d, 0);

export const HookV2: React.FC = () => {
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
      <SfxTrack cues={HOOK_SFX} />
    </AbsoluteFill>
  );
};
