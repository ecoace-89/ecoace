import { VO } from "./vo/timing";
/**
 * CHƯƠNG 5 · THE FALL (kịch bản cảnh 58–64) — 10 cảnh, 965 frame (~32s @30fps)
 * Nhịp: YOU lùi xe trên cao tốc, cả thế giới vượt lên → phong bì đỏ hoá tia sáng chui vào TV (streaming)
 *       → kiosk đỏ mọc như nấm trước siêu thị → thuê đĩa ~1 đô/đêm → 2008: biểu đồ gãy đôi
 *       → "tối thứ Sáu" từng là của bạn (hồi tưởng sepia, đèn tắt) → búa toà gõ: BANKRUPT
 *       → bản đồ: từng chấm cửa hàng tắt → còn 1 chấm ở Bend, Oregon → du khách chụp ảnh → ảnh polaroid "THE LAST ONE."
 * Diễn xuất: nhân vật nói/hành động dùng `talk`, `gesture`, `pose2 + mix` (miệng mấp máy, tay cử động).
 */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, EASE, Layer, useShake } from "./camera";
import { Envelope, Extra, YearTag } from "./kit";
import { C, FONT } from "./theme";
import { Cloud, FilmLook, rnd, Sky, Skyline, Storefront, Street } from "./world";
import { smoothPath, WORLD } from "./geo";
import { BLUE, ChapterCard, Coin, Counter, DvdBox, FootPlate, GOLD, MONO, Pill, Stamp } from "./overlays";
import { CH5_SFX } from "./Sfx";
import { chapterFrames, ChapterTrack, clamp, Line, Me, Seat, Svg } from "./stage";

const HAND_FONT = "'Comic Sans MS', 'Marker Felt', " + FONT;

/* ======================= ĐẠO CỤ ======================= */

/** Xe con nhìn ngang (quay phải). `decal`: hình dán trên cửa */
const Car: React.FC<{ x: number; y: number; s?: number; color: string; f: number; spin?: number; decal?: "envelope" | "play" | "none"; open?: boolean }> = ({ x, y, s = 1, color, f, spin = 1, decal = "none", open = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={44} rx={170} ry={14} fill="#000" opacity={0.2} />
    {!open && <path d="M-90,-40 L-55,-100 L70,-100 L110,-40 Z" fill="#BFE3F2" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />}
    {!open && <line x1={8} y1={-100} x2={8} y2={-40} stroke={C.ink} strokeWidth={6} />}
    <path d="M-170,-40 L170,-40 Q190,-40 190,-10 L190,20 L-180,20 L-180,-14 Q-180,-40 -170,-40 Z" fill={color} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    {open && <path d="M-60,-40 L-40,-80" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />}
    <ellipse cx={186} cy={-18} rx={8} ry={10} fill="#FFE58A" stroke={C.ink} strokeWidth={4} />
    <rect x={-188} y={-28} width={12} height={20} rx={4} fill={C.red} stroke={C.ink} strokeWidth={4} />
    {decal === "envelope" && (
      <g transform="translate(-10 -12) scale(0.9)">
        <rect x={-34} y={-20} width={68} height={42} rx={4} fill="#fff" stroke={C.ink} strokeWidth={4} />
        <path d="M-34,-20 L0,6 L34,-20" stroke={C.envelope} strokeWidth={5} fill="none" />
      </g>
    )}
    {decal === "play" && <polygon points="-24,-34 -24,8 14,-13" fill="#fff" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />}
    {[-110, 110].map((wx) => (
      <g key={wx} transform={`translate(${wx} 22) rotate(${f * 14 * spin})`}>
        <circle r={34} fill={C.ink} />
        <circle r={16} fill="#9AA0AC" />
        <line x1={-16} y1={0} x2={16} y2={0} stroke={C.ink} strokeWidth={5} />
      </g>
    ))}
  </g>
);

/** Kiosk thuê đĩa màu đỏ (chung chung, không thương hiệu). Gốc = đáy giữa */
const Kiosk: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={90} ry={12} fill="#000" opacity={0.2} />
    <rect x={-75} y={-270} width={150} height={270} rx={10} fill="#D62828" stroke={C.ink} strokeWidth={6} />
    <rect x={-85} y={-302} width={170} height={42} rx={8} fill="#A61E1E" stroke={C.ink} strokeWidth={6} />
    <text y={-270} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#fff">
      DVD
    </text>
    <rect x={-50} y={-240} width={100} height={70} rx={6} fill="#9FD3E8" stroke={C.ink} strokeWidth={4} />
    <polygon points="-10,-222 -10,-188 16,-205" fill="#fff" stroke={C.ink} strokeWidth={3} />
    <rect x={30} y={-152} width={26} height={10} rx={3} fill={C.ink} />
    <rect x={-45} y={-96} width={90} height={14} rx={4} fill={C.ink} />
    <rect x={-60} y={-40} width={120} height={28} rx={4} fill="#A61E1E" />
  </g>
);

/** kiểm tra điểm (kinh độ, vĩ độ) nằm trong đa giác */
const inside = (lon: number, lat: number, poly: [number, number][]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const uP = (lon: number, lat: number): [number, number] => [960 + (lon + 100) * 13, 560 - (lat - 45) * 13];
const BEND: [number, number] = [-121.3, 44.06];
/** chấm cửa hàng trên đất Mỹ (giả lập phân bố, không phải số liệu thật) */
const US_DOTS: [number, number][] = (() => {
  const out: [number, number][] = [];
  const clusters: [number, number, number, number, number][] = [
    [-96, 38, 18, 7, 90],
    [-80, 37, 5, 5, 26],
    [-119, 37, 3, 5, 14],
    [-87, 33, 6, 3, 16],
    [-122, 46, 2, 2, 6],
  ];
  clusters.forEach(([lo, la, sx, sy, n], c) => {
    for (let i = 0; i < n * 2 && out.length < 160; i++) {
      const lon = lo + (rnd(i, c * 5 + 11) - 0.5) * 2 * sx;
      const lat = la + (rnd(i, c * 5 + 12) - 0.5) * 2 * sy;
      if (lat < 49 && (lat > 30 || lon > -98) && inside(lon, lat, WORLD[0])) out.push([lon, lat]);
    }
  });
  return out;
})();

/* ======================= 10 CẢNH ======================= */

// G01 · Cao tốc: YOU lùi xe (ngoái nhìn sau), mọi xe khác vụt qua về phía "THE FUTURE"
const G01 = () => {
  const f = useCurrentFrame();
  const camX = 1100 - f * 4;
  const carX = 1300 - f * 4;
  const others = [
    { c: C.envelope, d: "envelope" as const, lane: 0 },
    { c: "#2A9D8F", d: "none" as const, lane: 1 },
    { c: "#6C4AB6", d: "play" as const, lane: 0 },
    { c: "#F4A261", d: "none" as const, lane: 1 },
    { c: C.envelope, d: "envelope" as const, lane: 1 },
  ];
  return (
    <Svg>
      <Camera keys={[[0, { x: 1100, y: 560, z: 1.0 }], [120, { x: 620, y: 560, z: 1.05 }, EASE.linear]]}>
        <Layer depth={0.15}>
          <Sky x={-2000} y={-1500} w={6000} h={3200} id="g01" />
          <Cloud x={300} y={160} s={1.1} />
          <Cloud x={1300} y={240} s={0.8} />
        </Layer>
        <Layer depth={0.45}>
          <Skyline x0={-1600} x1={3200} base={700} seed={33} scale={0.8} />
        </Layer>
        <Layer>
          <rect x={-2000} y={650} width={6000} height={900} fill="#5C5A6E" />
          <rect x={-2000} y={640} width={6000} height={18} fill="#9AA0AC" stroke={C.ink} strokeWidth={5} />
          {Array.from({ length: 40 }).map((_, i) => (
            <g key={i}>
              <rect x={-1600 + i * 160} y={748} width={90} height={8} fill="#F6C445" />
              <rect x={-1600 + i * 160} y={852} width={90} height={10} fill="#F6C445" />
            </g>
          ))}
          {/* biển báo cổng: hướng xe chạy = tương lai */}
          <g transform="translate(560 0)">
            <rect x={-10} y={300} width={20} height={350} fill="#6B6F7A" stroke={C.ink} strokeWidth={5} />
            <rect x={-200} y={300} width={400} height={110} rx={10} fill="#2E8B57" stroke={C.ink} strokeWidth={7} />
            <text x={-14} y={372} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#fff">
              THE FUTURE
            </text>
            <path d="M140,355 L180,355 M166,340 L182,355 L166,370" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* 2 làn sau: mọi xe khác vượt lên */}
          {[0, 1].map((lane) =>
            others
              .map((o, k) => ({ ...o, wx: camX - 1400 + ((f * 38 + k * 700) % 3200) }))
              .filter((o) => o.lane === lane)
              .map((o, k) => {
                const y = lane === 0 ? 712 : 820;
                const sc = lane === 0 ? 0.62 : 0.85;
                return (
                  <g key={`${lane}-${k}`}>
                    {[0, 1, 2].map((q) => (
                      <line key={q} x1={o.wx - 200 * sc - 30 - q * 40} y1={y - 20 + q * 14} x2={o.wx - 200 * sc - 130 - q * 60} y2={y - 20 + q * 14} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
                    ))}
                    <Car x={o.wx} y={y} s={sc} color={o.c} f={f} decal={o.d} />
                  </g>
                );
              }),
          )}
          {/* YOU: xe mui trần đi lùi ở làn trước, đèn lùi trắng nhấp nháy */}
          <g>
            <ellipse cx={carX - 250} cy={905} rx={46} ry={26} fill="#fff" opacity={0.45 + 0.35 * Math.sin(f * 0.8)} />
            <defs>
              <clipPath id="g01seat">
                <rect x={-4000} y={-2000} width={8000} height={2900} />
              </clipPath>
            </defs>
            <g clipPath="url(#g01seat)">
              <Me x={carX + 14} y={962} s={0.64} view="profile" flip face={{ brow: "worried", eyes: "wide", mouth: "wavy", symbols: ["sweat"], look: -1 }} />
            </g>
            <Car x={carX} y={915} s={1.25} color="#E9C46A" f={f} spin={-0.3} open />
          </g>
        </Layer>
      </Camera>
      <ChapterCard num={5} title="THE FALL" at={10} out={95} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// G02 · Phong bì đỏ bay qua cửa sổ, hoá tia sáng chui thẳng vào TV — streaming
const G02 = () => {
  const f = useCurrentFrame();
  const tv = { x: 1260, y: 540 };
  const on = interpolate(f, [32, 40], [0, 1], clamp);
  const path = (u: number): [number, number] => [interpolate(u, [0, 1], [240, tv.x]), interpolate(u, [0, 1], [330, tv.y]) - Math.sin(u * Math.PI) * 180];
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [105, { x: 1060, y: 540, z: 1.1 }, EASE.smooth]]}>
        <Layer depth={0.8}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#F2E2C4" />
          <rect x={100} y={180} width={300} height={320} fill="#1E2340" stroke={C.ink} strokeWidth={10} />
          <line x1={250} y1={180} x2={250} y2={500} stroke={C.ink} strokeWidth={8} />
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={i} cx={120 + rnd(i, 4) * 260} cy={200 + rnd(i, 5) * 280} r={3} fill="#fff" opacity={0.7} />
          ))}
          <rect x={-800} y={900} width={3600} height={600} fill="#C9A27A" />
        </Layer>
        <Layer>
          {/* TV */}
          <rect x={tv.x - 70} y={tv.y + 200} width={140} height={60} fill="#6B4A2E" stroke={C.ink} strokeWidth={6} />
          <rect x={tv.x - 300} y={tv.y + 250} width={600} height={140} rx={10} fill="#8C5A3C" stroke={C.ink} strokeWidth={7} />
          <rect x={tv.x - 290} y={tv.y - 190} width={580} height={380} rx={20} fill="#2A2235" stroke={C.ink} strokeWidth={9} />
          <rect x={tv.x - 262} y={tv.y - 164} width={524} height={328} rx={10} fill={on > 0 ? "#3B5BA9" : "#111"} />
          {on > 0 && (
            <g opacity={on}>
              <circle cx={tv.x} cy={tv.y} r={180 + Math.sin(f * 0.3) * 10} fill="#7EC8E8" opacity={0.25} />
              <polygon points={`${tv.x - 40},${tv.y - 60} ${tv.x - 40},${tv.y + 60} ${tv.x + 60},${tv.y}`} fill="#fff" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
              <rect x={tv.x - 220} y={tv.y + 120} width={440 * Math.min(1, (f - 32) / 70)} height={12} rx={6} fill={C.envelope} />
            </g>
          )}
          {/* phong bì → tia sáng */}
          {Array.from({ length: 6 }).map((_, i) => {
            const t = f - 8 - i * 8;
            if (t < 0 || t > 26) return null;
            const u = t / 26;
            const [x, y] = path(u);
            if (u < 0.5) return <Envelope key={i} x={x} y={y} r={t * 6} s={0.5 - u * 0.3} />;
            const [px, py] = path(Math.max(0, u - 0.28));
            return (
              <g key={i} opacity={u > 0.95 ? 0.4 : 1}>
                <line x1={px} y1={py} x2={x} y2={y} stroke={C.envelope} strokeWidth={26} strokeLinecap="round" opacity={0.7} />
                <line x1={px} y1={py} x2={x} y2={y} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
              </g>
            );
          })}
          {/* khán giả trên sofa */}
          <rect x={160} y={820} width={620} height={110} rx={30} fill="#7A5C9E" stroke={C.ink} strokeWidth={7} />
          <Extra x={340} y={1000} s={1.0} shirt="#F4A261" hair mood={f > 40 ? "happy" : "calm"} />
          <Extra x={590} y={1000} s={1.0} shirt="#90BE6D" mood={f > 44 ? "happy" : "calm"} talk={f > 48 && f < 80} gesture={f > 48 && f < 80 ? "point" : undefined} />
          <rect x={120} y={880} width={700} height={120} rx={30} fill="#8E6FB5" stroke={C.ink} strokeWidth={7} />
        </Layer>
      </Camera>
      <Pill text="STREAMING" x={1260} y={150} at={48} bg={C.envelope} size={60} rot={-2} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// G03 · Kiosk đỏ mọc lên như nấm trước cửa siêu thị
const KX = [300, 500, 700, 1220, 1420, 1620];
const G03 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 520, z: 1.0 }], [90, { x: 960, y: 560, z: 1.08 }, EASE.smooth]]}>
        <Layer depth={0.2}>
          <Sky x={-1500} y={-1500} w={5000} h={3200} id="g03" />
        </Layer>
        <Layer>
          <rect x={150} y={200} width={1620} height={600} fill="#E9E4D8" stroke={C.ink} strokeWidth={8} />
          <rect x={130} y={180} width={1660} height={40} fill="#C9C2B0" stroke={C.ink} strokeWidth={7} />
          <rect x={640} y={240} width={640} height={90} rx={12} fill="#2A9D8F" stroke={C.ink} strokeWidth={7} />
          <text x={960} y={304} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#fff">
            SUPERMARKET
          </text>
          {[220, 440, 1300, 1520].map((x, i) => (
            <rect key={i} x={x} y={380} width={180} height={150} fill="#BFE3F2" stroke={C.ink} strokeWidth={6} />
          ))}
          <rect x={860} y={560} width={200} height={240} fill="#9FD3E8" stroke={C.ink} strokeWidth={7} />
          <line x1={960} y1={560} x2={960} y2={800} stroke={C.ink} strokeWidth={6} />
          <rect x={-800} y={800} width={3600} height={700} fill="#8D8BA0" />
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={i} x1={-200 + i * 180} y1={900} x2={-240 + i * 180} y2={1080} stroke="#fff" strokeWidth={6} opacity={0.7} />
          ))}
          {KX.map((x, i) => {
            const p = spring({ frame: f - 10 - i * 9, fps, config: { damping: 9, stiffness: 160 } });
            const dust = f - 10 - i * 9;
            return (
              <g key={i}>
                {dust > 0 && dust < 14 &&
                  [0, 1, 2, 3, 4].map((q) => (
                    <circle key={q} cx={x + (q - 2) * 26 * (1 + dust / 8)} cy={800 - dust * 3 - (q % 2) * 10} r={10} fill="#C9C2B0" opacity={1 - dust / 14} />
                  ))}
                <g transform={`translate(${x} 800) scale(${0.3 + 0.65 * p} ${p * 0.95})`}>
                  <Kiosk x={0} y={0} />
                </g>
              </g>
            );
          })}
        </Layer>
      </Camera>
      <FilmLook tone="warm" />
    </Svg>
  );
};

// G04 · Cận kiosk: khách thả đồng xu → hộp DVD trượt ra — khoảng 1 đô một đêm
const G04 = () => {
  const f = useCurrentFrame();
  const coin = interpolate(f, [16, 36], [0, 1], { ...clamp, easing: EASE.smooth });
  const dvd = interpolate(f, [46, 62], [0, 1], { ...clamp, easing: EASE.out });
  const hand: [number, number] = [1300 - 150 * 0.8 * 1.4, 1010 - 200 * 0.8 * 1.4];
  const slot: [number, number] = [720 + 43 * 2.2, 1000 - 147 * 2.2];
  return (
    <Svg>
      <Camera keys={[[0, { x: 980, y: 600, z: 1.06 }], [100, { x: 960, y: 580, z: 1.0 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#E9E4D8" />
          <rect x={-800} y={1000} width={3600} height={600} fill="#8D8BA0" />
        </Layer>
        <Layer>
          <Kiosk x={720} y={1000} s={2.2} />
          <g transform="translate(1300 0) scale(-1 1) translate(-1300 0)">
            <Extra x={1300} y={1010} s={1.4} shirt="#E76F51" hair hairColor="#3A2E2A" mood={f > 56 ? "happy" : "calm"} gesture={f < 40 ? "point" : undefined} talk={f > 62 && f < 90} />
          </g>
          {coin > 0 && coin < 1 && <Coin x={hand[0] + (slot[0] - hand[0]) * coin} y={hand[1] + (slot[1] - hand[1]) * coin - Math.sin(coin * Math.PI) * 140} r={22} spin={Math.cos(f * 0.6)} />}
          {dvd > 0 && <DvdBox x={720 + dvd * 380} y={1000 - 89 * 2.2 - Math.sin(dvd * Math.PI) * 60} s={0.9} r={dvd * 12} c="#2F5DA8" />}
        </Layer>
      </Camera>
      <Pill text="~$1 A NIGHT" x={1320} y={240} at={40} bg={C.red} size={68} rot={-3} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// G05 · 2008: biểu đồ chứng khoán lao dốc rồi bảng nứt gãy làm đôi
const CRACK = 38;
const crackPts = "1010,180 1040,300 990,420 1050,560 1000,700 1030,820";
const G05 = () => {
  const f = useCurrentFrame();
  const shake = useShake(CRACK, 22, 16);
  const up: [number, number][] = [
    [300, 700],
    [380, 640],
    [450, 670],
    [530, 560],
    [610, 590],
    [690, 470],
    [770, 500],
    [850, 380],
    [930, 410],
    [1000, 300],
  ];
  const down: [number, number][] = [
    [1000, 300],
    [1060, 340],
    [1110, 520],
    [1160, 480],
    [1220, 700],
    [1300, 760],
  ];
  const nUp = Math.floor(interpolate(f, [0, 26], [1, up.length], clamp));
  const nDn = Math.floor(interpolate(f, [28, 36], [1, down.length], clamp));
  const board = (
    <g>
      <rect x={260} y={180} width={1400} height={640} rx={16} fill="#151A2E" stroke={C.ink} strokeWidth={10} />
      {[280, 380, 480, 580, 680].map((y) => (
        <line key={y} x1={280} y1={y} x2={1640} y2={y} stroke="#25304F" strokeWidth={3} />
      ))}
      <text x={300} y={240} fontFamily={MONO} fontWeight={800} fontSize={34} fill="#7CFFB0">
        STOCK MARKET
      </text>
      <polyline points={up.slice(0, nUp).map((p) => p.join(",")).join(" ")} fill="none" stroke="#3BA55C" strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
      {f >= 28 && <polyline points={down.slice(0, nDn).map((p) => p.join(",")).join(" ")} fill="none" stroke={C.red} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  );
  const ff = Math.max(0, f - CRACK - 6);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [90, { x: 960, y: 580, z: 1.06 }, EASE.smooth]]} shake={shake}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill={f > CRACK && Math.floor(f / 5) % 2 ? "#5A2230" : "#3A2E3E"} />
        </Layer>
        <Layer>
          <defs>
            <clipPath id="g05l">
              <polygon points={`-800,-600 1010,-600 ${crackPts} 1030,1700 -800,1700`} />
            </clipPath>
            <clipPath id="g05r">
              <polygon points={`1010,-600 2800,-600 2800,1700 1030,1700 ${crackPts.split(" ").reverse().join(" ")}`} />
            </clipPath>
          </defs>
          {f < CRACK ? (
            board
          ) : (
            <g>
              <g transform={`translate(${-ff * 5} ${ff * ff * 0.9}) rotate(${-ff * 1.1} 1010 820)`} clipPath="url(#g05l)">
                {board}
              </g>
              <g transform={`translate(${ff * 5} ${ff * ff * 0.9}) rotate(${ff * 1.1} 1030 820)`} clipPath="url(#g05r)">
                {board}
              </g>
              {ff < 4 && <polyline points={crackPts} fill="none" stroke="#fff" strokeWidth={10} strokeLinejoin="round" />}
            </g>
          )}
        </Layer>
      </Camera>
      <Pill text="2008 FINANCIAL CRISIS" x={960} y={110} at={6} bg={C.red} size={56} rot={-2} />
      <YearTag year="2008" />
      <FilmLook tone="night" vignette={0.5} />
    </Svg>
  );
};

// G06 · Hồi tưởng sepia: "tối thứ Sáu" từng là của bạn — rồi đèn tắt dần, hàng người biến mất
const G06 = () => {
  const f = useCurrentFrame();
  const lit = interpolate(f, [68, 98], [1, 0], clamp);
  const neon = f < 68 ? (f % 23 < 2 ? 0.5 : 1) : interpolate(f, [68, 80], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ filter: "sepia(0.55) saturate(0.85)" }}>
      <Svg>
        <Camera keys={[[0, { x: 900, y: 520, z: 1.05 }], [105, { x: 1150, y: 520, z: 1.1 }, EASE.smooth]]}>
          <Layer depth={0.3}>
            <Sky night x={-1500} y={-1500} w={5000} h={3200} id="g06" />
          </Layer>
          <Layer>
            <Street frame={f} litFrac={lit} queue={f < 76} count={8} />
            <text x={1030} y={170} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={900} fontSize={110} fill="#FFE58A" stroke="#F77F00" strokeWidth={6} paintOrder="stroke" opacity={neon}>
              FRIDAY NIGHT
            </text>
          </Layer>
        </Camera>
        <FilmLook tone="warm" vignette={0.55} />
      </Svg>
    </AbsoluteFill>
  );
};

// G07 · Búa toà gõ xuống: BANKRUPT — YOU sụp trên ghế đỏ bốc cháy
const STRIKE = 18;
const G07 = () => {
  const f = useCurrentFrame();
  const ang = f < 8 ? 35 : f < STRIKE ? interpolate(f, [8, STRIKE], [35, -2], { easing: EASE.in }) : f < STRIKE + 8 ? interpolate(f, [STRIKE, STRIKE + 4, STRIKE + 8], [-2, 9, 0]) : 0;
  const shake = useShake(STRIKE, 20, 14);
  return (
    <Svg>
      <Camera keys={[[0, { x: 1000, y: 560, z: 1.08 }], [STRIKE, { x: 1020, y: 560, z: 1.14 }, EASE.in], [75, { x: 960, y: 540, z: 1.04 }]]} shake={shake}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#4A2E22" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={-160 + i * 400} y={-200} width={340} height={1000} fill="#553528" stroke="#3B241A" strokeWidth={6} />
          ))}
          <g transform="translate(1260 300)">
            <circle r={120} fill="#C9A227" stroke={C.ink} strokeWidth={8} />
            <circle r={96} fill="none" stroke="#8C6E12" strokeWidth={6} />
            <line x1={0} y1={-60} x2={0} y2={60} stroke={C.ink} strokeWidth={8} />
            <line x1={-60} y1={-40} x2={60} y2={-40} stroke={C.ink} strokeWidth={8} />
            <path d="M-80,10 L-60,-40 L-40,10 Z M40,10 L60,-40 L80,10 Z" fill="none" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
            <rect x={-30} y={56} width={60} height={12} fill={C.ink} />
          </g>
        </Layer>
        <Layer>
          <rect x={700} y={620} width={1400} height={500} fill="#7A4E2D" stroke={C.ink} strokeWidth={9} />
          <rect x={680} y={600} width={1440} height={40} rx={8} fill="#8C5A3C" stroke={C.ink} strokeWidth={8} />
          <ellipse cx={1200} cy={608} rx={80} ry={18} fill="#5A3A20" stroke={C.ink} strokeWidth={6} />
          <g transform={`rotate(${ang} 1520 548)`}>
            <rect x={1200} y={538} width={340} height={22} rx={10} fill="#8B5A35" stroke={C.ink} strokeWidth={6} />
            <rect x={1140} y={488} width={110} height={120} rx={22} fill="#6B3E22" stroke={C.ink} strokeWidth={8} />
            <rect x={1132} y={520} width={126} height={18} fill="#C9A227" stroke={C.ink} strokeWidth={4} />
            <circle cx={1530} cy={548} r={30} fill="#FFE6CC" stroke={C.ink} strokeWidth={6} />
          </g>
          {f >= STRIKE && f < STRIKE + 10 &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI - Math.PI;
              const r = 60 + (f - STRIKE) * 16;
              return <line key={i} x1={1200 + Math.cos(a) * r * 0.6} y1={600 + Math.sin(a) * r * 0.6} x2={1200 + Math.cos(a) * r} y2={600 + Math.sin(a) * r} stroke="#fff" strokeWidth={8} strokeLinecap="round" />;
            })}
          <Seat x={430} y={1050} heat={3} pose="seatSlump" face={{ brow: "worried", eyes: "wide", mouth: "o", symbols: ["fear", "sweat"] }} />
        </Layer>
      </Camera>
      <Counter value="2010" label="FILES FOR BANKRUPTCY" at={4} />
      <Stamp text="BANKRUPT" at={STRIKE + 6} rot={-10} size={150} />
      <FilmLook tone="punch" vignette={0.5} />
    </Svg>
  );
};

// G08 · Bản đồ đêm: từng chấm cửa hàng tắt dần… chỉ còn một chấm ở tây bắc
const G08 = () => {
  const f = useCurrentFrame();
  const bend = uP(BEND[0], BEND[1]);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 520, z: 1.0 }], [75, { x: 780, y: 560, z: 1.45 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#141428" />
          {Array.from({ length: 50 }).map((_, i) => (
            <circle key={i} cx={-200 + rnd(i, 61) * 2400} cy={-200 + rnd(i, 62) * 1500} r={2} fill="#fff" opacity={0.25} />
          ))}
          <path d={smoothPath(WORLD[0].map(([lo, la]) => uP(lo, la)))} fill="#2E3350" stroke="#4A5078" strokeWidth={6} strokeLinejoin="round" />
          {US_DOTS.map(([lo, la], i) => {
            const [x, y] = uP(lo, la);
            const off = f > 6 + rnd(i, 77) * 52;
            return off ? <circle key={i} cx={x} cy={y} r={5} fill="#3D4366" /> : <g key={i}><circle cx={x} cy={y} r={14} fill="#FFE58A" opacity={0.25} /><circle cx={x} cy={y} r={7} fill="#FFE58A" /></g>;
          })}
          {/* đường biên US (nét đứt) để dễ nhận ra */}
          <path d={`M${uP(-124, 49).join(",")} L${uP(-95, 49).join(",")} L${uP(-83, 46).join(",")} L${uP(-67, 47).join(",")}`} fill="none" stroke="#5A6190" strokeWidth={4} strokeDasharray="14 12" />
          {/* ngọn hải đăng cuối cùng: Bend, Oregon */}
          {f > 50 &&
            [0, 1].map((q) => {
              const r = ((f - 50 + q * 12) % 24) / 24;
              return <circle key={q} cx={bend[0]} cy={bend[1]} r={14 + r * 60} fill="none" stroke="#FFE58A" strokeWidth={5} opacity={1 - r} />;
            })}
          <circle cx={bend[0]} cy={bend[1]} r={30 + Math.sin(f * 0.4) * 6} fill="#FFE58A" opacity={0.4} />
          <circle cx={bend[0]} cy={bend[1]} r={12} fill="#FFF3B0" stroke="#F4A261" strokeWidth={4} />
        </Layer>
      </Camera>
      <FilmLook tone="night" vignette={0.55} />
    </Svg>
  );
};

// G09 · Phố đêm tối om, chỉ một cửa hàng còn sáng — push-in: BEND, OREGON
const G09 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 500, z: 1.0 }], [100, { x: 1520, y: 520, z: 1.55 }, EASE.smooth]]}>
        <Layer depth={0.3}>
          <Sky night x={-1500} y={-1500} w={5000} h={3200} id="g09" />
        </Layer>
        <Layer depth={0.6}>
          <Skyline x0={-800} x1={3600} base={420} night seed={41} scale={0.7} />
        </Layer>
        <Layer>
          <ellipse cx={1520} cy={560} rx={420} ry={320} fill="#FFE58A" opacity={0.12} />
          {Array.from({ length: 8 }).map((_, i) => (
            <Storefront key={i} x={-400 + i * 430} lit={i === 4} i={i} />
          ))}
          <rect x={-800} y={740} width={5200} height={90} fill="#5E5C70" stroke={C.ink} strokeWidth={6} />
          <rect x={-800} y={830} width={5200} height={400} fill="#262433" />
          {/* ghim bản đồ */}
          <g transform={`translate(1520 ${250 + Math.sin(f * 0.15) * 6})`}>
            <path d="M0,0 C-40,-40 -40,-100 0,-100 C40,-100 40,-40 0,0 Z" fill={C.red} stroke={C.ink} strokeWidth={6} />
            <circle cx={0} cy={-64} r={14} fill="#fff" stroke={C.ink} strokeWidth={4} />
          </g>
        </Layer>
      </Camera>
      <FootPlate x={520} y={800} name="BEND, OREGON" role="THE LAST ONE" t={f - 30} />
      <YearTag year="TODAY" />
      <FilmLook tone="night" vignette={0.55} />
    </Svg>
  );
};

// G10 · Ban ngày: du khách giơ điện thoại chụp cửa hàng cuối cùng → tấm polaroid "THE LAST ONE."
const SNAP = 72;
const Tourist: React.FC<{ x: number; flip?: boolean; shirt: string; f: number; hair?: boolean; talk?: boolean; s?: number }> = ({ x, flip, shirt, f, hair, talk, s = 1 }) => {
  const k = 0.8 * s;
  const shot = (f + x) % 40 < 3;
  return (
    <g transform={`translate(${x} 1000) scale(${flip ? -1 : 1} 1)`}>
      <Extra x={0} y={0} s={s} shirt={shirt} hair={hair} mood="happy" gesture="point" talk={talk} />
      <rect x={150 * k - 14} y={-200 * k - 34} width={28} height={50} rx={6} fill="#2A2235" stroke={C.ink} strokeWidth={4} />
      {shot && <path transform={`translate(${150 * k + 20} ${-200 * k - 20})`} d="M0,-34 L8,-8 L34,0 L8,8 L0,34 L-8,8 L-34,0 L-8,-8 Z" fill="#fff" />}
    </g>
  );
};
const PolaroidScene: React.FC = () => (
  <g>
    <rect x={-300} y={-300} width={600} height={560} fill="#BFE3F2" />
    <circle cx={200} cy={-200} r={50} fill="#FFE58A" />
    <g transform="translate(-170 230) scale(0.85) translate(0 -740)">
      <Storefront x={0} lit i={4} />
    </g>
    <rect x={-300} y={230} width={600} height={30} fill="#8D8BA0" />
  </g>
);
const G10 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: f - SNAP - 2, fps, config: { damping: 12 } });
  const flash = interpolate(f, [SNAP, SNAP + 8], [0.95, 0], clamp);
  return (
    <AbsoluteFill>
      <Svg>
        {f < SNAP ? (
          <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [SNAP, { x: 960, y: 540, z: 1.08 }, EASE.smooth]]}>
            <Layer depth={0.2}>
              <Sky x={-1500} y={-1500} w={5000} h={3200} id="g10" />
              <Cloud x={300 + f} y={150} s={1} />
            </Layer>
            <Layer>
              <rect x={-800} y={880} width={3600} height={700} fill="#A8C686" />
              <rect x={-800} y={860} width={3600} height={40} fill="#B8B6C6" stroke={C.ink} strokeWidth={5} />
              <g transform="translate(720 880) scale(1.2) translate(0 -740)">
                <Storefront x={0} lit i={4} />
              </g>
              <Tourist x={330} shirt="#F4A261" f={f} hair />
              <Tourist x={560} shirt="#A8DADC" f={f} talk={f > 20 && f < 50} />
              <Tourist x={1370} shirt="#CDB4DB" f={f} flip hair />
              <Tourist x={1590} shirt="#90BE6D" f={f} flip talk={f > 40 && f < 68} />
            </Layer>
          </Camera>
        ) : (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="#6B4A2E" />
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={i} x1={0} y1={60 + i * 130} x2={1920} y2={40 + i * 130} stroke="#5A3D25" strokeWidth={6} />
            ))}
            <g transform={`translate(960 ${520 - (1 - drop) * 60}) rotate(${-4 + (1 - drop) * 10}) scale(${1.25 - drop * 0.25})`}>
              <rect x={-340} y={-340} width={680} height={800} rx={8} fill="#FFFDF6" stroke={C.ink} strokeWidth={6} />
              <defs>
                <clipPath id="g10photo">
                  <rect x={-300} y={-300} width={600} height={560} />
                </clipPath>
              </defs>
              <g clipPath="url(#g10photo)">
                <PolaroidScene />
              </g>
              <text x={0} y={380} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={900} fontSize={70} fill={C.ink}>
                THE LAST ONE.
              </text>
            </g>
          </g>
        )}
        {f < SNAP && <Pill text="NOW: A TOURIST ATTRACTION" x={960} y={130} at={20} bg={GOLD} color={C.ink} size={56} rot={-2} />}
        <FilmLook tone="warm" vignette={f >= SNAP ? 0.55 : 0.35} />
      </Svg>
      {f >= SNAP && <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash }} />}
    </AbsoluteFill>
  );
};

/* ======================= DÒNG THỜI GIAN ======================= */

const SHOTS: [React.FC, number][] = [
  [G01, 120],
  [G02, 105],
  [G03, 90],
  [G04, 100],
  [G05, 90],
  [G06, 105],
  [G07, 75],
  [G08, 75],
  [G09, 100],
  [G10, 105],
];

const LINES: Line[] = [
  [0, 110, "While you turn back, the world speeds up.", "speeds up"],
  [120, 225, "Netflix starts streaming movies straight to your screen.", "streaming"],
  [225, 305, "Red kiosks pop up outside supermarkets,", "Red kiosks"],
  [305, 410, "renting DVDs for about a dollar a night.", "a dollar a night"],
  [415, 500, "Then the 2008 financial crisis hits.", "financial crisis"],
  [505, 615, "In 2010, the company that once owned Friday night", "owned Friday night"],
  [615, 685, "files for bankruptcy.", "bankruptcy"],
  [685, 760, "Store after store goes dark.", "goes dark"],
  [760, 860, "Today, just one is left, in Bend, Oregon.", "just one"],
  [860, 935, "It's now a tourist attraction.", "tourist attraction"],
];

export const CH5_FRAMES = chapterFrames(SHOTS, VO.ch5);
export const Ch5Fall: React.FC = () => <ChapterTrack shots={SHOTS} lines={LINES} sfx={CH5_SFX} vo={VO.ch5} />;
