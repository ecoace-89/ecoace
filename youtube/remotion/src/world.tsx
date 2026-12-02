import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Extra } from "./kit";
import { C, FONT } from "./theme";

/** Số ngẫu nhiên cố định theo seed (để mọi frame giống nhau) */
export const rnd = (i: number, s = 1) => {
  const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/* ================= BẦU TRỜI & THÀNH PHỐ ================= */

export const Sky: React.FC<{ night?: boolean; x?: number; y?: number; w?: number; h?: number; id?: string }> = ({
  night,
  x = -2000,
  y = -2000,
  w = 8000,
  h = 5000,
  id = "sky",
}) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={night ? "#1B1838" : "#F3A47C"} />
        <stop offset="1" stopColor={night ? "#4B3B6B" : "#FCE3B4"} />
      </linearGradient>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
    {night &&
      Array.from({ length: 70 }).map((_, i) => (
        <circle key={i} cx={x + rnd(i, 3) * w} cy={y + rnd(i, 4) * h * 0.55} r={1.5 + rnd(i, 5) * 2.5} fill="#fff" opacity={0.4 + rnd(i, 6) * 0.6} />
      ))}
  </g>
);

export const Cloud: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={night ? 0.25 : 0.95}>
    <path
      d="M-120,30 Q-130,-20 -70,-20 Q-50,-70 10,-55 Q60,-90 100,-40 Q150,-40 140,30 Z"
      fill="#fff"
      stroke={C.ink}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  </g>
);

/** Dãy nhà cao tầng. `lit` 0..1: tỉ lệ cửa sổ sáng (ban đêm) */
export const Skyline: React.FC<{ x0: number; x1: number; base: number; night?: boolean; seed?: number; scale?: number; tone?: string }> = ({
  x0,
  x1,
  base,
  night,
  seed = 1,
  scale = 1,
  tone,
}) => {
  const bs: React.ReactNode[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = (90 + rnd(i, seed) * 120) * scale;
    const h = (200 + rnd(i, seed + 1) * 420) * scale;
    const fill = tone ?? (night ? ["#2E2A4A", "#3A3560", "#28243F"][i % 3] : ["#C9A99A", "#B8968E", "#D6B9A6"][i % 3]);
    const cols = Math.max(2, Math.floor(w / (34 * scale)));
    const rows = Math.floor(h / (46 * scale));
    bs.push(
      <g key={i}>
        <rect x={x} y={base - h} width={w} height={h + 4} fill={fill} stroke={C.ink} strokeWidth={5 * scale} />
        {Array.from({ length: cols * rows }).map((_, k) => {
          const cx = k % cols;
          const cy = Math.floor(k / cols);
          const on = night ? rnd(k + i * 50, seed + 7) > 0.55 : false;
          return (
            <rect
              key={k}
              x={x + 12 * scale + cx * ((w - 24 * scale) / cols)}
              y={base - h + 18 * scale + cy * 46 * scale}
              width={14 * scale}
              height={22 * scale}
              fill={night ? (on ? "#FFD97A" : "#1E1B33") : "#FFF0D6"}
              opacity={night ? 1 : 0.85}
            />
          );
        })}
      </g>,
    );
    x += w + 6 * scale;
    i++;
  }
  return <g>{bs}</g>;
};

/** Toà tháp trụ sở — đỉnh có sọc đỏ như cà vạt (nhận diện kênh) */
export const HQTower: React.FC<{ x: number; base: number; night?: boolean }> = ({ x, base, night }) => (
  <g transform={`translate(${x} ${base})`}>
    <rect x={-170} y={-1100} width={340} height={1104} fill={night ? "#2B3A67" : "#3E5A99"} stroke={C.ink} strokeWidth={8} />
    {Array.from({ length: 6 * 20 }).map((_, k) => (
      <rect key={k} x={-140 + (k % 6) * 48} y={-1060 + Math.floor(k / 6) * 52} width={26} height={30} fill={night && rnd(k, 9) > 0.4 ? "#FFD97A" : "#BFD9F2"} />
    ))}
    <path d="M-170,-1100 L0,-1260 L170,-1100 Z" fill={C.red} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-6} y={-1360} width={12} height={110} fill={C.ink} />
    <circle cx={0} cy={-1365} r={14} fill={C.red} stroke={C.ink} strokeWidth={5} />
    <rect x={-130} y={-140} width={260} height={70} rx={10} fill={C.storeYellow} stroke={C.ink} strokeWidth={6} />
    <text x={0} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={C.ink}>
      VIDEO CO.
    </text>
  </g>
);

/* ================= VĂN PHÒNG CEO ================= */

export const OfficeInterior: React.FC<{ frame: number; night?: boolean }> = ({ frame, night }) => (
  <g>
    {/* tường */}
    <rect x={-400} y={-200} width={2800} height={1100} fill="#E7D7BC" />
    <rect x={-400} y={600} width={2800} height={220} fill="#C9AE86" />
    <line x1={-400} y1={600} x2={2400} y2={600} stroke={C.ink} strokeWidth={6} />
    {/* cửa sổ lớn nhìn ra thành phố */}
    <defs>
      <clipPath id="win">
        <rect x={560} y={90} width={800} height={470} rx={10} />
      </clipPath>
    </defs>
    <g clipPath="url(#win)">
      <Sky night={night} x={560} y={90} w={800} h={470} id="winsky" />
      <Cloud x={700 + ((frame * 0.6) % 900)} y={170} s={0.7} night={night} />
      <Cloud x={500 + ((frame * 0.35 + 400) % 1000)} y={250} s={0.5} night={night} />
      <Skyline x0={540} x1={1400} base={570} night={night} seed={4} scale={0.55} />
    </g>
    <rect x={560} y={90} width={800} height={470} rx={10} fill="none" stroke={C.ink} strokeWidth={10} />
    <line x1={960} y1={90} x2={960} y2={560} stroke={C.ink} strokeWidth={10} />
    <line x1={560} y1={325} x2={1360} y2={325} stroke={C.ink} strokeWidth={6} />
    {/* vệt nắng chiếu xiên từ cửa sổ */}
    <polygon points="560,560 1360,560 1700,1100 300,1100" fill="#FFD9A0" opacity={night ? 0 : 0.22} />
    {/* rèm */}
    <path d="M520,70 Q560,320 530,580 L470,580 Q500,320 470,70 Z" fill="#9B2C2C" stroke={C.ink} strokeWidth={6} />
    <path d="M1400,70 Q1360,320 1390,580 L1450,580 Q1420,320 1450,70 Z" fill="#9B2C2C" stroke={C.ink} strokeWidth={6} />
    <rect x={450} y={60} width={1020} height={22} rx={8} fill="#6B4A2B" stroke={C.ink} strokeWidth={5} />
    {/* giá sách bên trái */}
    <g transform="translate(40 180)">
      <rect x={0} y={0} width={340} height={640} fill="#7A4E2D" stroke={C.ink} strokeWidth={7} />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={14} y={20 + r * 150} width={312} height={130} fill="#5A3820" />
          {Array.from({ length: 9 }).map((_, b) => {
            const h = 80 + rnd(b + r * 9, 2) * 45;
            return (
              <rect
                key={b}
                x={22 + b * 33}
                y={150 + r * 150 - h}
                width={28}
                height={h}
                fill={["#E63946", "#2B3A67", "#F6C445", "#3BA55C", "#F4A261", "#A8DADC"][(b + r) % 6]}
                stroke={C.ink}
                strokeWidth={3}
              />
            );
          })}
          <rect x={0} y={150 + r * 150} width={340} height={12} fill="#6B4226" stroke={C.ink} strokeWidth={4} />
        </g>
      ))}
    </g>
    {/* khung bằng khen */}
    <g transform="translate(1520 170)">
      <rect x={0} y={0} width={190} height={140} fill="#F6C445" stroke={C.ink} strokeWidth={7} />
      <rect x={18} y={18} width={154} height={104} fill="#FFF8E1" stroke={C.ink} strokeWidth={3} />
      <text x={95} y={62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={C.red}>
        #1
      </text>
      <text x={95} y={95} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={16} fill={C.ink}>
        RENTAL CHAIN 1999
      </text>
    </g>
    <g transform="translate(1760 200)">
      <rect x={0} y={0} width={130} height={170} fill="#2B3A67" stroke={C.ink} strokeWidth={7} />
      <circle cx={65} cy={70} r={34} fill={C.skin} stroke={C.ink} strokeWidth={5} />
      <path d="M58,104 L72,104 L65,150 Z" fill={C.red} stroke={C.ink} strokeWidth={3} />
    </g>
    {/* đồng hồ treo */}
    <g transform="translate(1630 420)">
      <circle r={50} fill="#fff" stroke={C.ink} strokeWidth={7} />
      <line x1={0} y1={0} x2={0} y2={-32} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin(frame * 0.2) * 38} y2={-Math.cos(frame * 0.2) * 38} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
    </g>
    {/* cây cảnh */}
    <g transform="translate(1850 820)">
      <path d="M-50,0 L-40,-110 L40,-110 L50,0 Z" fill="#C8553D" stroke={C.ink} strokeWidth={6} />
      {[-60, -25, 10, 45].map((a, i) => (
        <ellipse key={i} cx={Math.sin(a) * 40} cy={-180 - i * 22} rx={30} ry={70} transform={`rotate(${a} 0 -120)`} fill="#3BA55C" stroke={C.ink} strokeWidth={5} />
      ))}
    </g>
    {/* đèn cây */}
    <g transform="translate(420 820)">
      <rect x={-6} y={-420} width={12} height={420} fill={C.ink} />
      <path d="M-70,-420 L-40,-500 L40,-500 L70,-420 Z" fill="#F6E7B0" stroke={C.ink} strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={60} ry={12} fill={C.ink} />
    </g>
    {/* sàn + thảm */}
    <rect x={-400} y={820} width={2800} height={400} fill="#8C5A3C" />
    <line x1={-400} y1={820} x2={2400} y2={820} stroke={C.ink} strokeWidth={8} />
    <ellipse cx={960} cy={940} rx={620} ry={80} fill="#9B2C2C" stroke={C.ink} strokeWidth={6} />
    <ellipse cx={960} cy={940} rx={540} ry={60} fill="none" stroke="#F6C445" strokeWidth={5} />
  </g>
);

/** Ghế da CEO */
export const CeoChair: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={330} width={300} height={420} rx={70} fill="#5A2E2E" stroke={C.ink} strokeWidth={8} />
    <path d="M-110,380 L-110,640 M0,370 L0,640 M110,380 L110,640" stroke="#4A2424" strokeWidth={6} />
    <rect x={-170} y={660} width={340} height={90} rx={30} fill="#6E3838" stroke={C.ink} strokeWidth={8} />
    <rect x={-12} y={750} width={24} height={60} fill={C.ink} />
    <path d="M-110,830 L110,830" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
  </g>
);

/** Bàn CEO (nhìn chính diện) — có biển tên, điện thoại, cốc, quả địa cầu */
export const CeoDesk: React.FC<{ y?: number }> = ({ y = 700 }) => (
  <g transform={`translate(0 ${y - 700})`}>
    <rect x={260} y={700} width={1400} height={60} rx={10} fill="#7A4E2D" stroke={C.ink} strokeWidth={8} />
    <rect x={300} y={760} width={1320} height={300} fill="#6A4126" stroke={C.ink} strokeWidth={8} />
    <rect x={360} y={800} width={560} height={200} fill="none" stroke="#4E2F1A" strokeWidth={6} />
    <rect x={1000} y={800} width={560} height={200} fill="none" stroke="#4E2F1A" strokeWidth={6} />
    {/* biển tên */}
    <path d="M820,700 L860,640 L1060,640 L1100,700 Z" fill="#2B2B2B" stroke={C.ink} strokeWidth={5} />
    <text x={960} y={685} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#F6C445">
      CEO
    </text>
    {/* điện thoại bàn */}
    <g transform="translate(420 700)">
      <rect x={-50} y={-50} width={100} height={50} rx={10} fill="#333" stroke={C.ink} strokeWidth={5} />
      <path d="M-55,-55 Q0,-85 55,-55" stroke={C.ink} strokeWidth={16} fill="none" strokeLinecap="round" />
    </g>
    {/* cốc cà phê */}
    <g transform="translate(1230 700)">
      <rect x={-24} y={-60} width={48} height={60} rx={6} fill="#fff" stroke={C.ink} strokeWidth={5} />
      <path d="M24,-46 Q46,-36 24,-20" stroke={C.ink} strokeWidth={5} fill="none" />
    </g>
    {/* quả địa cầu */}
    <g transform="translate(1520 700)">
      <circle cx={0} cy={-80} r={55} fill="#7EC8E8" stroke={C.ink} strokeWidth={6} />
      <path d="M-30,-110 Q0,-90 20,-120 Q40,-80 10,-60 Q-20,-50 -30,-80 Z" fill="#3BA55C" stroke={C.ink} strokeWidth={4} />
      <rect x={-6} y={-25} width={12} height={22} fill={C.ink} />
      <ellipse cx={0} cy={0} rx={40} ry={8} fill={C.ink} />
    </g>
  </g>
);

/* ================= PHỐ ĐÊM & CỬA HÀNG ================= */

export const Storefront: React.FC<{ x: number; lit: boolean; i: number }> = ({ x, lit, i }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={0} y={260} width={400} height={480} fill={lit ? C.store : "#2D2B40"} stroke={C.ink} strokeWidth={7} />
    <rect x={20} y={290} width={360} height={80} rx={8} fill={lit ? C.storeYellow : "#3D3A52"} stroke={C.ink} strokeWidth={6} />
    <text x={200} y={347} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={lit ? C.ink : "#55526B"}>
      VIDEO
    </text>
    {/* cửa kính */}
    <rect x={30} y={410} width={210} height={250} fill={lit ? "#FFF3B8" : "#1C1A2A"} stroke={C.ink} strokeWidth={6} />
    {lit &&
      [0, 1, 2].map((k) => (
        <rect key={k} x={50 + k * 62} y={440} width={44} height={70} fill={["#E63946", "#3BA55C", "#F4A261"][(k + i) % 3]} stroke={C.ink} strokeWidth={3} />
      ))}
    <rect x={270} y={430} width={100} height={310} fill={lit ? "#FFE58A" : "#1C1A2A"} stroke={C.ink} strokeWidth={6} />
    {!lit && (
      <g transform="translate(135 560) rotate(-6)">
        <rect x={-80} y={-28} width={160} height={56} fill="#fff" stroke={C.ink} strokeWidth={5} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={C.red}>
          CLOSED
        </text>
      </g>
    )}
    {/* mái hiên */}
    {Array.from({ length: 8 }).map((_, k) => (
      <path key={k} d={`M${k * 50},250 L${k * 50 + 50},250 L${k * 50 + 50},215 L${k * 50},215 Z`} fill={k % 2 ? "#fff" : lit ? C.red : "#4A2E3A"} stroke={C.ink} strokeWidth={4} />
    ))}
  </g>
);

export const Street: React.FC<{ frame: number; litFrac?: number; queue?: boolean; count?: number }> = ({ frame, litFrac = 1, queue, count = 8 }) => (
  <g>
    <Skyline x0={-600} x1={3800} base={260} night seed={11} scale={0.7} />
    {Array.from({ length: count }).map((_, i) => (
      <Storefront key={i} x={-400 + i * 430} lit={i / count >= 1 - litFrac} i={i} />
    ))}
    {/* vỉa hè & đường */}
    <rect x={-800} y={740} width={5200} height={90} fill="#8D8BA0" stroke={C.ink} strokeWidth={6} />
    <rect x={-800} y={830} width={5200} height={400} fill="#3A3850" />
    {Array.from({ length: 30 }).map((_, i) => (
      <rect key={i} x={-800 + i * 180} y={940} width={100} height={14} fill="#F6C445" />
    ))}
    {/* cột đèn */}
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${-200 + i * 860} 740)`}>
        <rect x={-7} y={-380} width={14} height={380} fill={C.ink} />
        <ellipse cx={0} cy={-390} rx={30} ry={16} fill="#FFE58A" stroke={C.ink} strokeWidth={5} />
        <ellipse cx={0} cy={-200} rx={110} ry={210} fill="#FFE58A" opacity={0.08} />
      </g>
    ))}
    {/* hàng người xếp hàng ôm hộp băng */}
    {queue &&
      Array.from({ length: 14 }).map((_, i) => (
        <g key={i}>
          <Extra x={-300 + i * 150} y={780} s={0.62} shirt={["#F4A261", "#90BE6D", "#A8DADC", "#E76F51", "#CDB4DB"][i % 5]} bob={Math.sin(frame * 0.3 + i) * 3} hair={i % 3 === 0} />
          <rect x={-300 + i * 150 + 20} y={780 - 140} width={34} height={46} fill={i % 2 ? C.store : C.red} stroke={C.ink} strokeWidth={4} />
        </g>
      ))}
    {/* xe chạy ngang */}
    <g transform={`translate(${((frame * 14) % 4200) - 800} 900)`}>
      <rect x={-130} y={-60} width={260} height={70} rx={20} fill={C.red} stroke={C.ink} strokeWidth={6} />
      <path d="M-80,-60 L-50,-110 L60,-110 L90,-60 Z" fill="#BFE3F2" stroke={C.ink} strokeWidth={6} />
      <circle cx={-75} cy={12} r={26} fill={C.ink} />
      <circle cx={75} cy={12} r={26} fill={C.ink} />
      <ellipse cx={140} cy={-30} rx={10} ry={8} fill="#FFE58A" />
    </g>
  </g>
);

/* ================= LỚP PHỦ ĐIỆN ẢNH ================= */

export type Tone = "warm" | "night" | "neutral" | "punch";
const TONES: Record<Tone, { tint: string; op: number }> = {
  warm: { tint: "#FFB070", op: 0.22 },
  night: { tint: "#4B5BD6", op: 0.2 },
  neutral: { tint: "#FFD9A8", op: 0.1 },
  punch: { tint: "#FFE08A", op: 0.08 },
};

/**
 * Lớp "đồ họa điện ảnh" thống nhất cho MỌI cảnh:
 * tông màu chung (color grade) + hạt giấy + viền tối.
 */
export const FilmLook: React.FC<{ vignette?: number; tone?: Tone }> = ({ vignette = 0.35, tone = "warm" }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundColor: TONES[tone].tint, opacity: TONES[tone].op, mixBlendMode: "soft-light" }} />
    <Img src={staticFile("paper.png")} style={{ position: "absolute", width: "100%", height: "100%", mixBlendMode: "overlay", opacity: 0.22 }} />
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(30,14,10,${vignette}) 100%)` }} />
  </AbsoluteFill>
);
