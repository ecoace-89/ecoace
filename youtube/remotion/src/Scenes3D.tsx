/**
 * Bối cảnh 3D (2.5D) dùng lại được. Mỗi cảnh chỉ vẽ HÌNH, nhận `t` (frame của cảnh) để ghép vào chương.
 * Tuân theo LUẬT VÀNG trong space.tsx: không mặt phẳng nào cắt nhau, không lớp mỏng chồng sát sàn
 * (vũng đèn, bóng, vạch đường đều vẽ thẳng vào SVG của sàn).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { EASE } from "./camera";
import { Face } from "./character/YouV2";
import { useBlink } from "./kit";
import { Box, Cam3, Cutout, Plane, Space, cam3At, Cam3Key, shade, tween } from "./space";
import { Seat } from "./stage";
import { C } from "./theme";
import { rnd, Skyline, Storefront } from "./world";

const RAD = Math.PI / 180;

/* =====================================================================
 * HOT SEAT — sân khấu tối, ghế đỏ dưới đèn rọi.
 * Máy: Crane Down (đèn bật, 0–22) → Orbit chậm 80° quanh ghế + Dolly In (r 1250 → 980).
 * ===================================================================== */
export const HotSeatStage: React.FC<{ t?: number; dur: number; face: Face; heat: 0 | 1 | 2 | 3 }> = ({ t, dur, face, heat }) => {
  const cur = useCurrentFrame();
  const f = t ?? cur;
  const blink = useBlink(10);
  const light = tween(f, 0, 10, EASE.out);
  const k = tween(f, 0, dur, EASE.smooth);
  const drop = tween(f, 0, 22, EASE.out);
  const a = (-40 + 80 * k) * RAD;
  const r = 1400 - 200 * k;
  const center: [number, number, number] = [0, -250, 0];
  const cam: Cam3 = {
    pos: [Math.sin(a) * r, -1150 + 600 * drop, Math.cos(a) * r],
    look: center,
    fov: 42 - 4 * k,
  };
  const FLOOR = 6000;
  const u = (x: number) => x + FLOOR / 2;
  const PILLARS = 8;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #1E1A2C 0%, #0B0A12 70%)" }}>
      <Space cam={cam} bg="transparent">
        {/* sàn tối + vũng đèn + vòng sân khấu + bóng ghế: một mặt phẳng */}
        <Plane at={[0, 0, 0]} w={FLOOR} h={FLOOR} anchor={[0.5, 0.5]} rx={90} fill="#12101A">
          <defs>
            <radialGradient id="hsPool">
              <stop offset="0%" stopColor="#FFF3C4" stopOpacity={0.55 * light} />
              <stop offset="60%" stopColor="#FFF3C4" stopOpacity={0.18 * light} />
              <stop offset="100%" stopColor="#FFF3C4" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="hsShd">
              <stop offset="0%" stopColor="#000" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#000" stopOpacity={0} />
            </radialGradient>
          </defs>
          {[1500, 1100, 760].map((rr, i) => (
            <circle key={rr} cx={u(0)} cy={u(0)} r={rr} fill="none" stroke={i === 2 ? C.red : "#2A2538"} strokeWidth={i === 2 ? 14 : 8} strokeOpacity={i === 2 ? 0.35 + 0.4 * light : 1} />
          ))}
          <circle cx={u(0)} cy={u(0)} r={620} fill="url(#hsPool)" />
          <ellipse cx={u(0)} cy={u(10)} rx={230} ry={110} fill="url(#hsShd)" />
        </Plane>
        {/* cột tối quanh sân khấu: tạo thị sai khi máy lượn */}
        {Array.from({ length: PILLARS }, (_, i) => {
          const ang = (22.5 + (360 / PILLARS) * i) * RAD;
          return (
            <Box
              key={i}
              at={[Math.sin(ang) * 1750, 0, Math.cos(ang) * 1750]}
              ry={(22.5 + (360 / PILLARS) * i)}
              w={150}
              h={1700}
              d={150}
              color="#221E2E"
              top="#2B2638"
              line="#0B0A12"
              front={<rect x={62} y={0} width={26} height={1700} fill={C.red} opacity={0.25 + 0.35 * light} />}
              backArt={<rect x={62} y={0} width={26} height={1700} fill={C.red} opacity={0.25 + 0.35 * light} />}
            />
          );
        })}
        {/* ghế + YOU + cột sáng + bụi: cùng MỘT Cutout (hai billboard sát nhau sẽ cắt nhau) */}
        <Cutout at={[0, 0, 0]} w={1100} h={1500} maxTilt={8}>
          {() => (
            <g>
              <defs>
                <linearGradient id="hsCone" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF3C4" stopOpacity={0.02} />
                  <stop offset="100%" stopColor="#FFF3C4" stopOpacity={0.2 * light} />
                </linearGradient>
              </defs>
              <polygon points="-110,-1500 110,-1500 430,0 -430,0" fill="url(#hsCone)" />
              {Array.from({ length: 26 }).map((_, i) => (
                <circle
                  key={i}
                  cx={-260 + rnd(i, 4) * 520 + Math.sin(f * 0.03 + i) * 18}
                  cy={-1400 + ((rnd(i, 5) * 1400 + f * 1.2) % 1400)}
                  r={2 + rnd(i, 6) * 3}
                  fill="#FFF3C4"
                  opacity={0.55 * light}
                />
              ))}
              <Seat x={0} y={0} s={0.7} heat={heat} face={face} pose="seatHeadHands" blink={blink} />
            </g>
          )}
        </Cutout>
      </Space>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * PHỐ ĐÊM — dãy cửa hàng đã tắt đèn, chỉ một cửa hàng còn sáng.
 * Máy: Tracking dọc vỉa hè (trái → phải) → chậm lại → Dolly In vào cửa hàng sáng.
 * ===================================================================== */
const STORE_W = 420;
const STORE_H = 560;
const N_STORES = 8;
const STORE_Z = -200; // tâm hộp; mặt tiền ở z = −50
const storeX = (i: number) => (i - (N_STORES - 1) / 2) * (STORE_W + 12);

const LampPost: React.FC<{ on: boolean }> = ({ on }) => (
  <g>
    {on && <circle cx={70} cy={-640} r={120} fill="#FFE58A" opacity={0.18} />}
    <rect x={-10} y={-640} width={20} height={640} fill="#2B2A3A" stroke={C.ink} strokeWidth={5} />
    <path d="M0,-640 Q0,-680 60,-680 L80,-680" fill="none" stroke="#2B2A3A" strokeWidth={14} strokeLinecap="round" />
    <path d="M50,-680 L110,-680 L96,-650 L64,-650 Z" fill={on ? "#FFE58A" : "#3D3A52"} stroke={C.ink} strokeWidth={5} />
  </g>
);

export const LastStoreStreet: React.FC<{ t?: number; dur: number; lit?: number }> = ({ t, dur, lit = 5 }) => {
  const cur = useCurrentFrame();
  const f = t ?? cur;
  const lx = storeX(lit);
  const x0 = storeX(0) - 200;
  const CAM: Cam3Key[] = [
    [0, { pos: [x0, -640, 2100], look: [x0 + 500, -300, -50], fov: 42 }],
    [dur * 0.5, { pos: [lx - 700, -560, 1900], look: [lx - 150, -300, -50], fov: 42 }],
    [dur * 0.75, { pos: [lx - 200, -480, 1600], look: [lx, -300, -50], fov: 40 }],
    [dur, { pos: [lx, -400, 1250], look: [lx, -300, -50], fov: 36 }],
  ];
  const cam = cam3At(CAM, f, EASE.smooth);
  const GX0 = -3200;
  const GZ0 = -400;
  const GW = 6400;
  const GD = 3000;
  const u = (x: number) => x - GX0;
  const v = (z: number) => z - GZ0;
  const lamps = [storeX(0) - 216, storeX(2) - 216, storeX(4) - 216, storeX(7) + 216];
  const flicker = 0.85 + 0.15 * Math.sin(f * 0.7) * Math.sin(f * 0.23);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#0E1030 0%, #23204A 55%, #3B2F55 100%)" }}>
      {Array.from({ length: 50 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: `${rnd(i, 11) * 100}%`, top: `${rnd(i, 12) * 40}%`, width: 3, height: 3, borderRadius: 2, background: "#fff", opacity: 0.3 + 0.5 * rnd(i, 13) }} />
      ))}
      <Space cam={cam} bg="transparent">
        {/* thành phố xa (lớp phẳng ở rất xa, thị sai chậm) */}
        <Plane at={[0, 700, -2600]} w={9000} h={2000}>
          <Skyline x0={0} x1={9000} base={2000} night seed={41} scale={1.5} />
        </Plane>
        {/* mặt đất: vỉa hè + lề + đường + vũng đèn: MỘT mặt phẳng */}
        <Plane at={[GX0 + GW / 2, 0, GZ0 + GD / 2]} w={GW} h={GD} anchor={[0.5, 0.5]} rx={90} fill="#262433">
          <defs>
            <radialGradient id="lsPool">
              <stop offset="0%" stopColor="#FFE58A" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#FFE58A" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="lsLamp">
              <stop offset="0%" stopColor="#FFE58A" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#FFE58A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={GW} height={v(380)} fill="#4A4860" />
          {Array.from({ length: Math.ceil(GW / 160) }, (_, i) => <line key={i} x1={i * 160} y1={0} x2={i * 160} y2={v(380)} stroke="#3D3B52" strokeWidth={4} />)}
          <rect x={0} y={v(380)} width={GW} height={26} fill="#6E6C86" />
          {Array.from({ length: 24 }, (_, i) => <rect key={i} x={i * 280} y={v(900)} width={150} height={16} fill="#F6C445" opacity={0.75} />)}
          <ellipse cx={u(lx)} cy={v(60)} rx={420} ry={260} fill="url(#lsPool)" opacity={flicker} />
          {lamps.map((x, i) => (i % 2 === 0 ? <ellipse key={x} cx={u(x + 70)} cy={v(300)} rx={260} ry={150} fill="url(#lsLamp)" /> : null))}
        </Plane>
        {/* dãy cửa hàng */}
        {Array.from({ length: N_STORES }, (_, i) => (
          <Box
            key={i}
            at={[storeX(i), 0, STORE_Z]}
            w={STORE_W}
            h={STORE_H}
            d={300}
            color={i === lit ? C.store : "#2D2B40"}
            side="#1F1D2E"
            top="#35334A"
            front={
              <g transform="translate(10 -180)">
                <Storefront x={0} lit={i === lit} i={i} />
              </g>
            }
          />
        ))}
        {/* ghim bản đồ lơ lửng trên mái cửa hàng sáng (đáy Cutout cao hơn mái) */}
        <Cutout at={[lx, -STORE_H - 30, STORE_Z]} w={140} h={180} maxTilt={0}>
          {() => (
            <g transform={`translate(0 ${-30 + Math.sin(f * 0.15) * 8})`}>
              <path d="M0,0 C-44,-44 -44,-110 0,-110 C44,-110 44,-44 0,0 Z" fill={C.red} stroke={C.ink} strokeWidth={6} />
              <circle cx={0} cy={-70} r={15} fill="#fff" stroke={C.ink} strokeWidth={4} />
            </g>
          )}
        </Cutout>
        {/* cột đèn bên lề (chỉ cột chẵn còn sáng) */}
        {lamps.map((x, i) => (
          <Cutout key={x} at={[x, 0, 330]} w={260} h={720} maxTilt={4}>
            {() => <LampPost on={i % 2 === 0} />}
          </Cutout>
        ))}
      </Space>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * THÁP TRỤ SỞ (Ch2 D01) — Dive / Fly Down từ trên mây xuống tháp, lao vào ô cửa sổ phòng họp
 * (Seamless Fly Transition: ô cửa sáng lấp kín khung → chớp sáng → cắt sang phòng họp).
 * ===================================================================== */
const TW = 600;
const TH = 2600;
const T_ROW = 16; // hàng cửa sổ phòng họp
const winY = (r: number) => 40 + r * 64;
const TowerFace: React.FC<{ target?: boolean; dim?: boolean }> = ({ target, dim }) => (
  <g>
    {Array.from({ length: 9 * 40 }).map((_, k) => {
      const c = k % 9;
      const r = Math.floor(k / 9);
      const hot = target && r === T_ROW && c === 4;
      return <rect key={k} x={300 + (c - 4) * 64 - 22} y={winY(r)} width={44} height={56} fill={hot ? "#FFE58A" : dim ? "#9EB8D8" : "#BFD9F2"} />;
    })}
    {target && <rect x={300 - 30} y={winY(T_ROW) - 8} width={60} height={72} fill="none" stroke="#FFF6C8" strokeWidth={6} />}
  </g>
);
export const TowerDive: React.FC<{ t?: number; dur: number }> = ({ t, dur }) => {
  const cur = useCurrentFrame();
  const f = t ?? cur;
  const yT = -(TH - winY(T_ROW) - 28); // độ cao (y thế giới) tâm ô cửa đích
  const CAM: Cam3Key[] = [
    [0, { pos: [320, -5600, 2600], look: [0, -1900, 0], fov: 50 }],
    [dur * 0.45, { pos: [160, -3500, 2050], look: [0, -1800, 0], fov: 50 }],
    [dur * 0.8, { pos: [40, yT - 120, 1250], look: [0, yT, 0], fov: 46 }],
    [dur, { pos: [0, yT, TW / 2 + 110], look: [0, yT, 0], fov: 44 }],
  ];
  const cam = cam3At(CAM, f, EASE.smooth);
  const G = 9000;
  const g = (v: number) => v + G / 2;
  const flash = tween(f, dur - 6, dur, EASE.in);
  const blocks: { x: number; z: number; h: number; c: string }[] = [];
  for (let i = -2; i <= 2; i++)
    for (let j = -2; j <= 2; j++) {
      if (j === 0 && i >= 0) continue; // chừa đường bay phía trước tháp
      const k = (i + 2) * 5 + (j + 2);
      blocks.push({ x: j * 1300, z: i * 1300, h: 500 + rnd(k, 21) * 1300, c: ["#8D99AE", "#A8B4C8", "#7C8FB0", "#B7C2D3"][k % 4] });
    }
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#5FB6E0 0%, #A9D8EE 55%, #FCE7B8 100%)" }}>
      <Space cam={cam} bg="transparent">
        {/* mặt đất: cỏ + đường phố, một mặt phẳng */}
        <Plane at={[0, 0, 0]} w={G} h={G} anchor={[0.5, 0.5]} rx={90} fill="#9CC48A">
          {[-3250, -1950, -650, 650, 1950, 3250].map((v) => (
            <g key={v}>
              <rect x={g(v) - 110} y={0} width={220} height={G} fill="#6E6C86" />
              <rect x={0} y={g(v) - 110} width={G} height={220} fill="#6E6C86" />
            </g>
          ))}
          <rect x={g(-420)} y={g(-420)} width={840} height={840} fill="#C9C3B0" />
        </Plane>
        {blocks.map((b, i) => (
          <Box key={i} at={[b.x, 0, b.z]} w={520} h={b.h} d={520} color={b.c} top={shade(b.c, 0.15)} front={<TowerFace dim />} backArt={<TowerFace dim />} />
        ))}
        {/* tháp trụ sở (chung chung): mái đỏ trên đỉnh, ô cửa phòng họp sáng ở mặt trước */}
        <Box
          at={[0, 0, 0]}
          w={TW}
          h={TH}
          d={TW}
          color="#3E5A99"
          side="#324C84"
          top={C.red}
          front={<TowerFace target />}
          backArt={<TowerFace />}
          topArt={<circle cx={TW / 2} cy={TW / 2} r={90} fill="#fff" stroke={C.ink} strokeWidth={10} />}
        />
        {/* mây bên cạnh đường bay (không chắn ngang máy) */}
        {[
          [-1100, -3300, 900],
          [1200, -2900, 400],
          [-700, -2500, -900],
        ].map(([x, y, z], i) => (
          <Plane key={i} at={[x, y, z]} w={900} h={500} anchor={[0.5, 0.5]} rx={90}>
            <ellipse cx={450} cy={250} rx={430} ry={200} fill="#fff" opacity={0.85} />
            <ellipse cx={300} cy={200} rx={220} ry={150} fill="#fff" opacity={0.9} />
          </Plane>
        ))}
      </Space>
      <AbsoluteFill style={{ backgroundColor: "#FFF6D8", opacity: flash }} />
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CÁNH ĐỒNG CỬA HÀNG (Ch1 C05) — "a new store was opening roughly every day".
 * Ngày/đêm luân phiên, cửa hàng bật lên lan dần từ cửa hàng đầu tiên. Máy: Crane Up + Aerial Pullback.
 * ===================================================================== */
export const StoreField: React.FC<{ t?: number; dur: number }> = ({ t, dur }) => {
  const cur = useCurrentFrame();
  const f = t ?? cur;
  const day = (Math.cos((f / 40) * Math.PI * 2) + 1) / 2;
  const mixC = (a: string, b: string) => {
    const pa = a.match(/\w\w/g)!.map((h) => parseInt(h, 16));
    const pb = b.match(/\w\w/g)!.map((h) => parseInt(h, 16));
    return `rgb(${pa.map((v, i) => Math.round(v * day + pb[i] * (1 - day))).join(",")})`;
  };
  const CAM: Cam3Key[] = [
    [0, { pos: [60, -360, 1250], look: [0, -280, 0], fov: 42 }],
    [dur * 0.4, { pos: [200, -900, 2300], look: [0, -200, -500], fov: 46 }],
    [dur, { pos: [0, -2100, 4300], look: [0, -50, -1300], fov: 50 }],
  ];
  const cam = cam3At(CAM, f, EASE.smooth);
  const stores: { x: number; z: number; start: number; i: number }[] = [];
  for (let r = 0; r < 4; r++)
    for (let c = -3; c <= 3; c++) stores.push({ x: c * 900, z: -r * 950, start: 0, i: r * 7 + c + 3 });
  stores
    .map((s) => ({ s, d: Math.hypot(s.x, s.z * 1.3) + rnd(s.i, 3) * 300 }))
    .sort((a, b) => a.d - b.d)
    .forEach(({ s }, k) => (s.start = k === 0 ? -10 : 8 + k * 3));
  const G = 9000;
  const u = (x: number) => x + G / 2;
  const v = (z: number) => z + G / 2;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(${mixC("6FB7E0", "141233")} 0%, ${mixC("CFE8F2", "3B2F55")} 100%)` }}>
      <Space cam={cam} bg="transparent">
        <Plane at={[0, 0, 0]} w={G} h={G} anchor={[0.5, 0.5]} rx={90} fill={mixC("B7D68F", "3B4A3A")}>
          {[0, -950, -1900, -2850].map((z) => (
            <rect key={z} x={0} y={v(z + 330)} width={G} height={160} fill={mixC("8D8BA0", "3A3850")} />
          ))}
        </Plane>
        {stores.map((s) => {
          const a = f - s.start;
          if (a <= 0) return null;
          const pop = a < 4 ? (a / 4) * 1.15 : a < 8 ? 1.15 - ((a - 4) / 4) * 0.15 : 1;
          return (
            <React.Fragment key={s.i}>
              <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformStyle: "preserve-3d", transform: `translate3d(${s.x}px, 0px, ${s.z}px) scale3d(1, ${Math.max(pop, 0.02)}, 1)` }}>
                <Box at={[0, 0, 0]} w={420} h={560} d={300} color={C.store} side="#24477F" top="#35334A" front={<g transform="translate(10 -180)"><Storefront x={0} lit i={s.i} /></g>} />
              </div>
              {a < 22 && s.start > 0 && (
                <Cutout at={[s.x, -700, s.z]} w={240} h={200} maxTilt={20}>
                  {() => (
                    <text x={0} y={-40 - a * 4} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill={C.green} stroke={C.ink} strokeWidth={8} paintOrder="stroke" opacity={1 - a / 22}>
                      +1
                    </text>
                  )}
                </Cutout>
              )}
            </React.Fragment>
          );
        })}
      </Space>
    </AbsoluteFill>
  );
};
