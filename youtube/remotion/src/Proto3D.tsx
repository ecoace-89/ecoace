/**
 * SHOT MẪU 2.5D (5 s) — "Then three guys from California walk in."
 * Trình diễn: máy bám theo sau lưng (Tracking) → bay xuyên cửa (Fly Through / Seamless Fly Transition)
 * → nâng máy + xoay vòng (Crane Up + Orbit) → hạ thấp qua vai (Low Angle OTS) → đẩy chậm vào YOU (Dolly In).
 * Nhân vật: Walker có khớp (đi bộ thật, xoay 360°) · YOU ngồi bàn (Seat) phản ứng.
 */
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE } from "./camera";
import { Walker, walkPhase } from "./character/Walker";
import { useBlink } from "./kit";
import { Cue, SfxTrack } from "./Sfx";
import { Box, Cam3Key, Cutout, Plane, Space, cam3At, tween, walkPath } from "./space";
import { Seat } from "./stage";
import { C } from "./theme";
import { FilmLook } from "./world";

export const PROTO_FRAMES = 150;

/* ---------- kích thước phòng (px thế giới) ---------- */
const XL = -1385; // mặt trong tường trái
const XR = 1385;
const ZB = -1085; // mặt trong tường sau
const ZF = 885; // mặt trong tường trước (có cửa)
const T = 30; // độ dày tường
const WH = 1150; // chiều cao tường
const WIN = { x0: -640, x1: 640, y0: -1010, y1: -390 };
const DOOR = { x0: -170, x1: 170, h: 560 };
const COR = { x0: -480, x1: 480, z1: 3300, h: 720 };

const WALL = "#E7D7BC";
const WAINSCOT = "#C9AE86";
const TRIM = "#7A4E2D";
const COR_WALL = "#56607A";
const COR_LOW = "#47506A";

/** Mặt tường có ốp chân tường (wainscot) + nẹp. offY = toạ độ y (thế giới) của mép dưới mặt này. */
const WallFace: React.FC<{ w: number; h: number; offY?: number; base?: string; low?: string; children?: React.ReactNode }> = ({ w, h, offY = 0, base = WALL, low = WAINSCOT, children }) => {
  const rail = h - (320 + offY); // mép trên ốp chân tường ở y = −320 thế giới
  return (
    <g>
      <rect width={w} height={h} fill={base} />
      {rail < h && <rect y={Math.max(0, rail)} width={w} height={h - Math.max(0, rail)} fill={low} />}
      {rail > 0 && rail < h && <rect y={rail - 8} width={w} height={14} fill={TRIM} />}
      {children}
    </g>
  );
};

/* ---------- vỏ phòng + hành lang ---------- */
type Mark = [x: number, z: number, r: number];
/** Bóng tiếp đất vẽ thẳng vào SVG của sàn (u, v = toạ độ SVG) — không tạo lớp phẳng mỏng chồng lên sàn. */
const FloorShadows: React.FC<{ marks: Mark[]; u: (x: number) => number; v: (z: number) => number; id: string }> = ({ marks, u, v, id }) => (
  <g>
    <defs>
      <radialGradient id={id}>
        <stop offset="0%" stopColor="#000" stopOpacity={0.24} />
        <stop offset="70%" stopColor="#000" stopOpacity={0.14} />
        <stop offset="100%" stopColor="#000" stopOpacity={0} />
      </radialGradient>
    </defs>
    {marks.map(([x, z, r], i) => <ellipse key={i} cx={u(x)} cy={v(z)} rx={r} ry={r * 0.45} fill={`url(#${id})`} />)}
  </g>
);

const Shell: React.FC<{ door: number; f: number; marks: Mark[] }> = ({ door, f, marks }) => {
  const winW = WIN.x1 - WIN.x0;
  const sideW = WIN.x0 - XL;
  const depth = ZF - ZB;
  const zc = (ZF + ZB) / 2;
  const doorW = DOOR.x1 - DOOR.x0;
  const corZ0 = ZF + T;
  const corLen = COR.z1 - corZ0;
  const corW = COR.x1 - COR.x0;
  const spill = interpolate(door, [10, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const trimTop = COR.h - DOOR.h - 36;
  return (
    <>
      {/* sàn gỗ + thảm + bóng: MỘT mặt phẳng duy nhất (lớp mỏng chồng sát sàn làm Chromium mất tường) */}
      <Plane at={[0, 0, zc]} w={XR - XL} h={depth} anchor={[0.5, 0.5]} rx={90} fill="#C69C6D">
        {Array.from({ length: Math.ceil(depth / 110) }, (_, i) => (
          <g key={i}>
            <rect y={i * 110} width={XR - XL} height={110} fill={i % 2 ? "#BF9466" : "#C9A273"} />
            <line x1={0} y1={i * 110} x2={XR - XL} y2={i * 110} stroke="#9C7448" strokeWidth={4} />
            {Array.from({ length: 6 }, (_, k) => {
              const x = ((k * 520 + (i % 3) * 190) % (XR - XL)) + 60;
              return <line key={k} x1={x} y1={i * 110} x2={x} y2={i * 110 + 110} stroke="#9C7448" strokeWidth={3} />;
            })}
          </g>
        ))}
        <g transform={`translate(${-850 - XL} ${-830 - ZB})`}>
          <rect width={1700} height={1000} rx={30} fill="#2F5D7C" />
          <rect x={40} y={40} width={1620} height={920} rx={20} fill="none" stroke="#C9A227" strokeWidth={14} />
          <rect x={90} y={90} width={1520} height={820} rx={14} fill="none" stroke="#24496A" strokeWidth={8} />
        </g>
        <FloorShadows marks={marks} u={(x) => x - XL} v={(z) => z - ZB} id="shdRoom" />
      </Plane>

      {/* tường sau quanh cửa sổ */}
      <Plane at={[(XL + WIN.x0) / 2, 0, ZB]} w={sideW} h={WH}><WallFace w={sideW} h={WH} /></Plane>
      <Plane at={[(XR + WIN.x1) / 2, 0, ZB]} w={sideW} h={WH}><WallFace w={sideW} h={WH} /></Plane>
      <Plane at={[0, WIN.y0, ZB]} w={winW} h={WH + WIN.y0}><WallFace w={winW} h={WH + WIN.y0} offY={-WIN.y0} /></Plane>
      <Plane at={[0, 0, ZB]} w={winW} h={-WIN.y1}><WallFace w={winW} h={-WIN.y1} /></Plane>
      {/* bậu, khung cửa sổ (độ dày tường, lùi ra sau mặt tường) */}
      <Plane at={[0, WIN.y1, ZB - T / 2]} w={winW} h={T} anchor={[0.5, 0.5]} rx={90} fill="#EDE2CC" />
      <Plane at={[0, WIN.y0, ZB - T / 2]} w={winW} h={T} anchor={[0.5, 0.5]} rx={90} fill="#BFAE90" />
      <Plane at={[WIN.x0, WIN.y1, ZB - T / 2]} w={T} h={WIN.y1 - WIN.y0} ry={90} fill="#D8C7A6" />
      <Plane at={[WIN.x1, WIN.y1, ZB - T / 2]} w={T} h={WIN.y1 - WIN.y0} ry={-90} fill="#D8C7A6" />
      {/* kính + song cửa */}
      <Plane at={[0, WIN.y1, ZB - T]} w={winW} h={WIN.y1 - WIN.y0}>
        <rect width={winW} height={WIN.y1 - WIN.y0} fill="#BFE3F5" fillOpacity={0.12} />
        <rect x={8} y={8} width={winW - 16} height={WIN.y1 - WIN.y0 - 16} fill="none" stroke={TRIM} strokeWidth={18} />
        <line x1={winW / 2} y1={0} x2={winW / 2} y2={WIN.y1 - WIN.y0} stroke={TRIM} strokeWidth={14} />
        <line x1={0} y1={(WIN.y1 - WIN.y0) * 0.42} x2={winW} y2={(WIN.y1 - WIN.y0) * 0.42} stroke={TRIM} strokeWidth={12} />
        <path d={`M60,${WIN.y1 - WIN.y0 - 60} L260,60 M140,${WIN.y1 - WIN.y0 - 60} L340,60`} stroke="#fff" strokeOpacity={0.35} strokeWidth={16} />
      </Plane>

      {/* tường trái / phải */}
      <Plane at={[XL, 0, zc]} w={depth} h={WH} ry={90}>
        <WallFace w={depth} h={WH}>
          {/* khung bằng khen chung chung */}
          <rect x={1180} y={300} width={360} height={260} fill="#F6E7C8" stroke="#C9A227" strokeWidth={18} />
          <text x={1360} y={460} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill={C.red}>#1</text>
          <rect x={560} y={260} width={420} height={300} fill="#8FC3E8" stroke={TRIM} strokeWidth={16} />
          <path d="M576,544 L700,420 L790,500 L860,450 L964,544 Z" fill="#6BAF92" />
          <circle cx={880} cy={330} r={34} fill="#F6C445" />
        </WallFace>
      </Plane>
      <Plane at={[XR, 0, zc]} w={depth} h={WH} ry={-90}>
        <WallFace w={depth} h={WH}>
          <rect x={420} y={260} width={480} height={330} fill="#FBF7EE" stroke={TRIM} strokeWidth={16} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={470 + i * 84} y={540 - (i + 1) * 46} width={56} height={(i + 1) * 46} fill={i === 4 ? C.red : "#2F5DA8"} />
          ))}
          <circle cx={1350} cy={340} r={80} fill="#FBF7EE" stroke={C.ink} strokeWidth={12} />
          <path d={`M1350,340 L1350,${290} M1350,340 L${1350 + 40 * Math.cos(f * 0.02)},${340 + 40 * Math.sin(f * 0.02)}`} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
        </WallFace>
      </Plane>

      {/* tường trước (phía trong phòng) quanh cửa ra vào */}
      <Plane at={[(XL + DOOR.x0) / 2, 0, ZF]} w={DOOR.x0 - XL} h={WH} ry={180}><WallFace w={DOOR.x0 - XL} h={WH} /></Plane>
      <Plane at={[(XR + DOOR.x1) / 2, 0, ZF]} w={XR - DOOR.x1} h={WH} ry={180}><WallFace w={XR - DOOR.x1} h={WH} /></Plane>
      <Plane at={[0, -DOOR.h, ZF]} w={doorW} h={WH - DOOR.h} ry={180}><WallFace w={doorW} h={WH - DOOR.h} offY={DOOR.h} /></Plane>
      {/* khuôn cửa (độ dày tường) + ngưỡng cửa */}
      <Plane at={[DOOR.x0, 0, ZF + T / 2]} w={T} h={DOOR.h} ry={90} fill="#8B6B4A" />
      <Plane at={[DOOR.x1, 0, ZF + T / 2]} w={T} h={DOOR.h} ry={-90} fill="#8B6B4A" />
      <Plane at={[0, -DOOR.h, ZF + T / 2]} w={doorW} h={T} anchor={[0.5, 0.5]} rx={90} fill="#6E5236" />
      <Plane at={[0, 0, ZF + T / 2]} w={doorW} h={T} anchor={[0.5, 0.5]} rx={90} fill="#6E5236" />

      {/* mặt tường phía hành lang; nẹp khuôn cửa vẽ thẳng vào mặt tường */}
      <Plane at={[(COR.x0 + DOOR.x0) / 2, 0, corZ0]} w={DOOR.x0 - COR.x0} h={COR.h}>
        <WallFace w={DOOR.x0 - COR.x0} h={COR.h} base={COR_WALL} low={COR_LOW}>
          <rect x={DOOR.x0 - COR.x0 - 35} y={trimTop} width={35} height={COR.h - trimTop} fill="#8B6B4A" />
        </WallFace>
      </Plane>
      <Plane at={[(COR.x1 + DOOR.x1) / 2, 0, corZ0]} w={COR.x1 - DOOR.x1} h={COR.h}>
        <WallFace w={COR.x1 - DOOR.x1} h={COR.h} base={COR_WALL} low={COR_LOW}>
          <rect x={0} y={trimTop} width={35} height={COR.h - trimTop} fill="#8B6B4A" />
        </WallFace>
      </Plane>
      <Plane at={[0, -DOOR.h, corZ0]} w={corW} h={COR.h - DOOR.h}>
        <WallFace w={corW} h={COR.h - DOOR.h} offY={DOOR.h} base={COR_WALL} low={COR_LOW}>
          <rect x={DOOR.x0 - COR.x0 - 35} y={trimTop} width={doorW + 70} height={36} fill="#8B6B4A" />
        </WallFace>
      </Plane>

      {/* hành lang: sàn + vệt nắng hắt từ cửa + bóng, cùng một mặt phẳng */}
      <Plane at={[0, 0, corZ0 + corLen / 2]} w={corW} h={corLen} anchor={[0.5, 0.5]} rx={90} fill="#3B4152">
        {Array.from({ length: Math.ceil(corLen / 165) }, (_, i) => <line key={i} x1={0} y1={i * 165} x2={corW} y2={i * 165} stroke="#323848" strokeWidth={6} />)}
        <line x1={corW / 2} y1={0} x2={corW / 2} y2={corLen} stroke="#323848" strokeWidth={6} />
        <defs>
          <linearGradient id="spill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD99A" stopOpacity={0.75} />
            <stop offset="100%" stopColor="#FFD99A" stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={`M${corW / 2 - 170},0 L${corW / 2 + 170},0 L${corW / 2 + 320},700 L${corW / 2 - 320},700 Z`} fill="url(#spill)" opacity={spill} />
        <FloorShadows marks={marks} u={(x) => x - COR.x0} v={(z) => z - corZ0} id="shdCor" />
      </Plane>
      <Plane at={[COR.x0, 0, corZ0 + corLen / 2]} w={corLen} h={COR.h} ry={90}><WallFace w={corLen} h={COR.h} base={COR_WALL} low={COR_LOW} /></Plane>
      <Plane at={[COR.x1, 0, corZ0 + corLen / 2]} w={corLen} h={COR.h} ry={-90}><WallFace w={corLen} h={COR.h} base={COR_WALL} low={COR_LOW} /></Plane>
      <Plane at={[0, -COR.h, corZ0 + corLen / 2]} w={corW} h={corLen} anchor={[0.5, 0.5]} rx={90} fill="#2C3142">
        {Array.from({ length: Math.floor(corLen / 520) }, (_, i) => <rect key={i} x={corW / 2 - 100} y={260 + i * 520} width={200} height={110} rx={10} fill="#F4F1DE" />)}
      </Plane>
    </>
  );
};

/** Cửa gỗ có bản lề bên trái, mở vào phòng. Hai mặt riêng để chữ/ tay nắm không bị lật gương. */
const Door: React.FC<{ angle: number }> = ({ angle }) => {
  const w = DOOR.x1 - DOOR.x0;
  const h = DOOR.h - 4;
  const panel = (glass: boolean, handleX: number) => (
    <g>
      <rect width={w} height={h} fill="#8B5A3C" />
      <rect x={6} y={6} width={w - 12} height={h - 12} fill="none" stroke="#5E3B24" strokeWidth={8} />
      {glass ? (
        <g>
          <rect x={50} y={50} width={w - 100} height={190} rx={8} fill="#FFF1D6" fillOpacity={0.6} stroke="#5E3B24" strokeWidth={8} />
          <rect x={w / 2 - 70} y={270} width={140} height={44} rx={6} fill="#C9A227" stroke="#5E3B24" strokeWidth={5} />
          <text x={w / 2} y={303} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={30} fill="#3B2A12">CEO</text>
        </g>
      ) : (
        <rect x={50} y={50} width={w - 100} height={190} rx={8} fill="#FFF1D6" fillOpacity={0.6} stroke="#5E3B24" strokeWidth={8} />
      )}
      <rect x={50} y={350} width={w - 100} height={h - 410} rx={8} fill="none" stroke="#5E3B24" strokeWidth={8} />
      <circle cx={handleX} cy={h * 0.55} r={14} fill="#E8C766" stroke="#5E3B24" strokeWidth={5} />
    </g>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformStyle: "preserve-3d", transform: `translate3d(${DOOR.x0}px, 0px, ${ZF - 1.5}px) rotateY(${angle}deg)` }}>
      <Plane at={[w / 2, -2, 1]} w={w} h={h}>{panel(true, w - 40)}</Plane>
      <Plane at={[w / 2, -2, -1]} w={w} h={h} ry={180}>{panel(false, 40)}</Plane>
    </div>
  );
};

/* ---------- nội thất ---------- */
const DESK_H = 230;
const Desk: React.FC = () => (
  <>
    <Box
      at={[0, 0, -540]}
      w={1000}
      h={DESK_H}
      d={400}
      color="#7A4E2D"
      top="#8E5D37"
      side="#64401F"
      front={
        <g>
          <rect x={30} y={30} width={440} height={DESK_H - 60} rx={8} fill="none" stroke="#5A391C" strokeWidth={8} />
          <rect x={530} y={30} width={440} height={DESK_H - 60} rx={8} fill="none" stroke="#5A391C" strokeWidth={8} />
        </g>
      }
      topArt={
        <g>
          <rect x={120} y={70} width={210} height={150} rx={6} fill="#FBF7EE" transform="rotate(-8 225 145)" />
          <rect x={150} y={90} width={210} height={150} rx={6} fill="#FFFFFF" transform="rotate(5 255 165)" />
          <rect x={560} y={50} width={300} height={200} rx={14} fill="#3A3F4B" />
          <circle cx={870} cy={300} r={34} fill="#E7D7BC" stroke={C.ink} strokeWidth={6} />
        </g>
      }
    />
    {/* bảng tên trên bàn */}
    <Box
      at={[-310, -DESK_H - 2, -390]}
      w={240}
      h={56}
      d={30}
      color="#2B2B3A"
      front={<text x={120} y={41} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill="#E8C766">CEO</text>}
    />
  </>
);

const Shelf: React.FC<{ x: number }> = ({ x }) => {
  const W0 = 600;
  const H0 = 980;
  const books = ["#2F5DA8", C.red, "#6BAF92", "#F6C445", "#8D99AE", "#E9A23B", "#5A3B6E"];
  return (
    <Box
      at={[x, 0, ZB + 2 + 75]}
      w={W0}
      h={H0}
      d={150}
      color="#6A4126"
      top="#7A4E2D"
      front={
        <g>
          <rect x={20} y={20} width={W0 - 40} height={H0 - 40} fill="#4E2F1A" />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              {Array.from({ length: 9 }, (_, i) => {
                const bw = 34 + ((i * 7 + r * 5) % 4) * 8;
                const bx = 40 + i * 58 + ((r * 13) % 20);
                const bh = 150 + ((i * 11 + r * 3) % 4) * 16;
                return bx + bw < W0 - 30 && (i + r) % 5 !== 3 ? <rect key={i} x={bx} y={40 + r * 235 + (205 - bh)} width={bw} height={bh} fill={books[(i + r * 2) % books.length]} stroke={C.ink} strokeWidth={4} /> : null;
              })}
              <rect x={20} y={245 + r * 235} width={W0 - 40} height={22} fill="#7A4E2D" />
            </g>
          ))}
        </g>
      }
    />
  );
};

const Plant: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    {[-1, 1, -0.5, 0.5, 0].map((k, i) => (
      <ellipse key={i} cx={k * 70} cy={-300 - Math.abs(k) * -40 - i * 30} rx={46} ry={120} fill={i % 2 ? "#4C9A6A" : "#5DB07B"} stroke={C.ink} strokeWidth={6} transform={`rotate(${k * 28} ${k * 70} ${-200})`} />
    ))}
    <path d="M-80,-170 L80,-170 L62,0 L-62,0 Z" fill="#C8693F" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-90} y={-190} width={180} height={34} rx={8} fill="#D9784C" stroke={C.ink} strokeWidth={7} />
  </g>
);

/** Thành phố ngoài cửa sổ (lớp xa, có thị sai qua khung kính). */
const City: React.FC = () => {
  const W0 = 4200;
  const H0 = 1500;
  const rnd = (i: number) => {
    const x = Math.sin(i * 91.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return (
    <Plane at={[0, 500, -2300]} w={W0} h={H0}>
      {Array.from({ length: 34 }, (_, i) => {
        const bw = 120 + rnd(i) * 160;
        const x = i * 128 - 40;
        const bh = 500 + rnd(i + 7) * 650;
        const col = ["#7C8FB0", "#93A6C4", "#6C7FA0", "#A9B7CF"][i % 4];
        return (
          <g key={i}>
            <rect x={x} y={H0 - bh} width={bw} height={bh} fill={col} stroke="#4E5D7A" strokeWidth={5} />
            {Array.from({ length: Math.floor(bh / 70) }, (_, r) => (
              <rect key={r} x={x + 18} y={H0 - bh + 30 + r * 70} width={bw - 36} height={22} fill="#DCE7F5" fillOpacity={0.55} />
            ))}
          </g>
        );
      })}
    </Plane>
  );
};

/* ---------- máy quay ----------
 * 0–30   Tracking 3/4 sau lưng (thấy bước chân + cửa phía trước)
 * 30–74  Fly Through: dạt vào giữa, bám người cuối, bay xuyên khung cửa vào phòng
 * 74–98  Crane Up + Orbit: nâng cao, lượn sang phải, thấy ba người đi tới bàn
 * 98–120 Crane Down → Low Angle qua vai: hạ thấp, nhìn YOU giật mình
 * 120–150 Dolly In: đẩy chậm + thu fov vào mặt YOU */
const CAM: Cam3Key[] = [
  [0, { pos: [330, -560, 2600], look: [-40, -330, 1000], fov: 50 }],
  [30, { pos: [260, -540, 2050], look: [-20, -370, 500], fov: 50 }],
  [56, { pos: [90, -500, 1430], look: [0, -420, -200], fov: 50 }],
  [74, { pos: [40, -460, 850], look: [-20, -410, -500], fov: 50 }],
  [98, { pos: [620, -900, 640], look: [-80, -280, -380], fov: 50 }],
  [120, { pos: [300, -330, 440], look: [0, -440, -900], fov: 44 }],
  [150, { pos: [230, -370, 260], look: [0, -470, -900], fov: 34 }],
];

/* ---------- ba người khách (Walker) ---------- */
const SPEED = 14;
const START = 8;
const WS = 1.2; // tỉ lệ Walker
const GUYS = [
  { path: [[0, 1100], [0, 420], [-420, -20]] as [number, number][], shirt: "#6BAF92", glasses: true, hair: "short" as const, hairColor: "#3A2E2A", mood: "happy" as const, look: 0 },
  { path: [[30, 1330], [0, 880], [0, 600], [-60, 40]] as [number, number][], shirt: "#E9A23B", glasses: false, hair: "curly" as const, hairColor: "#2A211D", mood: "smirk" as const, look: 1 },
  { path: [[-30, 1520], [0, 880], [0, 560], [360, 0]] as [number, number][], shirt: "#7E6BC4", glasses: false, hair: "short" as const, hairColor: "#6B4A2E", mood: "calm" as const, look: 0 },
];

const SFX: Cue[] = [
  [2, "creak", 0.5, "cửa mở"],
  [12, "steps", 0.3],
  [50, "steps", 0.3],
  [64, "whoosh_long", 0.3, "bay xuyên cửa"],
  [88, "steps", 0.25],
  [101, "pop", 0.5, "YOU giật mình"],
];

/** Cảnh văn phòng 3D (chỉ hình). `t` = frame của cảnh (mặc định frame hiện tại) — cho phép tua nhanh khi ghép vào chương. */
export const OfficeWalkIn: React.FC<{ t?: number }> = ({ t }) => {
  const cur = useCurrentFrame();
  const f = t ?? cur;
  const { fps } = useVideoConfig();
  const cam = cam3At(CAM, f, EASE.linear);
  const doorAngle = 96 * tween(f, 0, 16, EASE.out);
  const react = f >= 100;
  const mix = interpolate(f, [100, 106], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pop = spring({ frame: f - 101, fps, config: { damping: 9, stiffness: 180 } });
  const blink = useBlink(14);
  const ots = interpolate(f, [108, 128], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const guys = GUYS.map((g) => walkPath(g.path, SPEED, START, f, 180));
  const marks: Mark[] = [...guys.map((p) => [p.x, p.z, 80] as Mark), [0, -900, 170]];

  return (
    <AbsoluteFill>
      {/* bầu trời (vô cực, không thị sai) */}
      <AbsoluteFill style={{ background: "linear-gradient(#7FBCE6 0%, #B9DDF2 45%, #F7D9A8 100%)" }} />
      <Space cam={cam} bg="transparent">
        <City />
        <Shell door={doorAngle} f={f} marks={marks} />
        <Door angle={doorAngle} />
        <Shelf x={-1012} />
        <Shelf x={1012} />
        <Desk />
        <Cutout at={[-1120, 0, 520]} w={380} h={560} maxTilt={6}>{() => <Plant />}</Cutout>
        <Cutout at={[1130, 0, 600]} w={380} h={560} maxTilt={6}>{() => <Plant s={0.9} />}</Cutout>
        {/* YOU sau bàn — maxTilt 0: nghiêng ra sau sẽ cắt vào tường sau */}
        <Cutout at={[0, 0, -900]} w={600} h={720} maxTilt={0}>
          {() => (
            <g>
              <Seat
                x={0}
                y={0}
                s={0.72}
                face={react ? { brow: "raised", eyes: "wide", mouth: "o", pupil: 0.8 } : { brow: "smug", eyes: "halfLid", mouth: "smirk" }}
                pose="seatLeanBack"
                pose2="seatForward"
                mix={mix}
                blink={react ? 0 : blink}
              />
              {pop > 0.01 && (
                <g transform={`translate(170 -600) scale(${pop})`}>
                  <circle r={46} fill="#fff" stroke={C.ink} strokeWidth={7} />
                  <text y={22} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={64} fill={C.red}>!</text>
                </g>
              )}
            </g>
          )}
        </Cutout>
        {GUYS.map((g, i) => {
          const p = guys[i];
          const blur = i > 0 ? ots * 3.5 : 0;
          return (
            <Cutout key={i} at={[p.x, 0, p.z]} facing={p.facing} w={300} h={460} blur={blur}>
              {(rel) => (
                <Walker
                  rel={rel}
                  walk={walkPhase(p.dist, WS)}
                  stride={p.moving ? 1.1 : 0}
                  s={WS}
                  shirt={g.shirt}
                  glasses={g.glasses}
                  hair={g.hair}
                  hairColor={g.hairColor}
                  mood={g.mood}
                  shadow={false}
                  headTurn={g.look && p.moving ? 28 * Math.sin(f * 0.09) : 0}
                />
              )}
            </Cutout>
          );
        })}
      </Space>
      <FilmLook tone="warm" />
    </AbsoluteFill>
  );
};

/** Composition mẫu 5 s (hình + giọng + SFX) để duyệt góc máy. */
export const Proto3D: React.FC = () => (
  <AbsoluteFill>
    <OfficeWalkIn />
    <SfxTrack cues={SFX} speech={[[22, 92]]} />
    <Sequence from={22} durationInFrames={72} layout="none">
      <Audio src={staticFile("vo/00-hook.mp3")} trimBefore={307} />
    </Sequence>
  </AbsoluteFill>
);

/* =====================================================================
 * VĂN PHÒNG TRỐNG (Ch6 H01) — cùng bối cảnh, hoàng hôn, cửa đóng, thùng ARCHIVE, YOU ngồi một mình.
 * Máy: bắt đầu sát YOU → Dolly Out + Crane Up về góc cửa, để lại khoảng trống quanh YOU.
 * ===================================================================== */
const ALONE_CAM = (dur: number): Cam3Key[] => [
  [0, { pos: [140, -470, -200], look: [0, -440, -900], fov: 38 }],
  [dur * 0.5, { pos: [320, -640, 250], look: [0, -380, -820], fov: 44 }],
  [dur, { pos: [560, -980, 690], look: [-20, -300, -700], fov: 50 }],
];
const ArchiveBox: React.FC<{ at: [number, number, number]; ry?: number }> = ({ at, ry = 0 }) => (
  <Box
    at={at}
    ry={ry}
    w={220}
    h={140}
    d={160}
    color="#B98B5E"
    top="#C9A06F"
    front={
      <g>
        <rect x={90} y={0} width={40} height={140} fill="#D9B88A" opacity={0.7} />
        <text x={110} y={84} textAnchor="middle" fontFamily="monospace" fontWeight={800} fontSize={26} fill={C.ink}>ARCHIVE</text>
      </g>
    }
  />
);
export const OfficeAlone: React.FC<{ t?: number; dur: number }> = ({ t, dur }) => {
  const cur = useCurrentFrame();
  const f = t ?? cur;
  const blink = useBlink(14);
  const cam = cam3At(ALONE_CAM(dur), f, EASE.smooth);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#6B4A8E 0%, #F49B6C 60%, #FFD28A 100%)" }} />
      <Space cam={cam} bg="transparent">
        <City />
        <Shell door={0} f={f} marks={[[0, -900, 170]]} />
        <Door angle={0} />
        <Shelf x={-1012} />
        <Shelf x={1012} />
        <Desk />
        <ArchiveBox at={[-760, 0, -250]} ry={12} />
        <ArchiveBox at={[-560, 0, -120]} ry={-8} />
        <ArchiveBox at={[-720, 0, 40]} ry={4} />
        <Cutout at={[0, 0, -900]} w={600} h={720} maxTilt={0}>
          {() => <Seat x={0} y={0} s={0.72} heat={0} face={{ brow: "worried", eyes: "halfLid", mouth: "flat", look: 1 }} pose="seatForward" blink={blink} />}
        </Cutout>
      </Space>
      <FilmLook tone="warm" vignette={0.55} />
    </AbsoluteFill>
  );
};
