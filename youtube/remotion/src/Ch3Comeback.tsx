import { Box, Cam3Key, Cutout, Plane, Space, cam3At } from "./space";
import { VO } from "./vo/timing";
/**
 * CHƯƠNG 3 · THE COMEBACK NOBODY REMEMBERS (kịch bản cảnh 34–46) — 16 cảnh, 1725 frame (~57,5s @30fps)
 * Nhịp: phong bì đỏ tràn ngập → CEO Antioco đứng dậy → phong bì XANH của bạn → đập két "phí trễ hạn"
 *       → kế toán gào thét → lật lá bài TOTAL ACCESS → trả ở cửa hàng, lấy phim mới ngay
 *       → startup không có cửa hàng → thuê bao lên hàng triệu → startup chao đảo → voi đuổi kịp kiến
 *       → vương miện → trang sử bị xé → bên trong toà nhà của bạn…
 * Callback: két sắt + kế toán (Ch1), kiến vs voi (Ch2). Không logo thật; không số liệu ngoài kịch bản.
 */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, EASE, Layer, useShake } from "./camera";
import { Envelope, Extra, useBlink, YearTag } from "./kit";
import { C, FONT } from "./theme";
import { Cloud, FilmLook, HQTower, OfficeInterior, rnd, Sky, Skyline, Storefront } from "./world";
import { Ant, Elephant } from "./character/Animals";
import { Board } from "./character/Cast";
import { Hand } from "./character/parts";
import { BLUE, Bubble, ChapterCard, Coin, Counter, Crown, DvdBox, GOLD, Laptop, MONO, NameTag, PAL, Pill, Rays, StoreIcon, VhsBox } from "./overlays";
import { CH3_SFX } from "./Sfx";
import { chapterFrames, ChapterTrack, clamp, Line, Me, overlay, Seat, Slam, Svg } from "./stage";

/* ======================= ĐẠO CỤ ======================= */

const House: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-230} width={300} height={230} fill={c} stroke={C.ink} strokeWidth={7} />
    <polygon points="-180,-225 0,-360 180,-225" fill="#8B4A3A" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-30} y={-120} width={64} height={120} fill="#6B4A2E" stroke={C.ink} strokeWidth={6} />
    <rect x={-120} y={-180} width={64} height={56} fill="#FFF3B8" stroke={C.ink} strokeWidth={5} />
    <rect x={60} y={-180} width={64} height={56} fill="#FFF3B8" stroke={C.ink} strokeWidth={5} />
  </g>
);

/** Hộp thư trước nhà. `fill` 0..1 = số phong bì nhét đầy */
const Mailbox: React.FC<{ x: number; y: number; fill?: number; s?: number; open?: boolean; color?: string }> = ({ x, y, fill = 0, s = 1, open = false, color = C.red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-120} width={16} height={120} fill="#6B4A2E" stroke={C.ink} strokeWidth={5} />
    {Array.from({ length: Math.round(fill * 6) }).map((_, i) => (
      <g key={i} transform={`translate(${-34 + i * 4} ${-176 - i * 7}) rotate(${-20 + i * 9})`}>
        <rect x={-30} y={-18} width={60} height={36} rx={4} fill={color} stroke={C.ink} strokeWidth={4} />
      </g>
    ))}
    <path d="M-60,-120 L-60,-170 Q-60,-200 -30,-200 L50,-200 Q60,-200 60,-170 L60,-120 Z" fill="#9AA0AC" stroke={C.ink} strokeWidth={6} />
    {open && <path d="M-60,-120 L-90,-100 L-90,-150 L-60,-170" fill="#7C828E" stroke={C.ink} strokeWidth={5} />}
    <rect x={56} y={-190} width={10} height={40} fill={C.red} stroke={C.ink} strokeWidth={3} />
  </g>
);

/* ======================= 16 CẢNH ======================= */

// E01 · 3D: Aerial Reveal — từ trên cao bay hạ dần dọc phố ngoại ô, phong bì đỏ ùa xuống nhét đầy hộp thư từng nhà
const HOUSE_C = ["#F2C9B8", "#CFE8C4", "#FFE9B0", "#D6E4F5", "#F2C9B8", "#E9D5F2", "#CFE8C4"];
const HW = 360; // rộng nhà
const HD = 300; // sâu nhà
const WALL = 230;
const RIDGE = 365;
const houseX = (i: number) => (i - 3) * 600;
const House3D: React.FC<{ x: number; c: string }> = ({ x, c }) => {
  const L = Math.hypot(HD / 2, RIDGE - WALL);
  const ang = (Math.atan2(HD / 2, RIDGE - WALL) * 180) / Math.PI;
  const gable = (
    <polygon points={`0,${RIDGE - WALL} ${HW / 2},0 ${HW},${RIDGE - WALL}`} fill={c} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
  );
  return (
    <>
      <Box
        at={[x, 0, -150]}
        w={HW}
        h={WALL}
        d={HD}
        color={c}
        front={
          <g>
            <rect x={HW / 2 - 32} y={WALL - 120} width={64} height={120} fill="#6B4A2E" stroke={C.ink} strokeWidth={6} />
            <rect x={40} y={50} width={64} height={56} fill="#FFF3B8" stroke={C.ink} strokeWidth={5} />
            <rect x={HW - 104} y={50} width={64} height={56} fill="#FFF3B8" stroke={C.ink} strokeWidth={5} />
          </g>
        }
      />
      {/* mái hai dốc: 2 mặt nghiêng gặp nhau ở nóc, mép dưới trùng mép tường (chạm cạnh, không cắt) */}
      <Plane at={[x, -RIDGE, -150]} w={HW} h={L} anchor={[0.5, 0]} rx={ang} fill="#8B4A3A">
        {[0.33, 0.66].map((k) => <line key={k} x1={0} y1={L * k} x2={HW} y2={L * k} stroke="#6E3528" strokeWidth={6} />)}
      </Plane>
      <Plane at={[x, -RIDGE, -150]} w={HW} h={L} anchor={[0.5, 0]} rx={-ang} fill="#7A4033" />
      <Plane at={[x, -WALL, -150 + HD / 2]} w={HW} h={RIDGE - WALL}>{gable}</Plane>
      <Plane at={[x, -WALL, -150 - HD / 2]} w={HW} h={RIDGE - WALL} ry={180}>{gable}</Plane>
    </>
  );
};
const E01_3D: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const CAM: Cam3Key[] = [
    [0, { pos: [-1700, -2500, 2900], look: [-800, -150, 0], fov: 48 }],
    [dur * 0.5, { pos: [-300, -1300, 2050], look: [300, -180, 0], fov: 46 }],
    [dur, { pos: [1150, -430, 1150], look: [1350, -230, 150], fov: 44 }],
  ];
  const cam = cam3At(CAM, f, EASE.smooth);
  const GX0 = -3400;
  const GZ0 = -1400;
  const u = (x: number) => x - GX0;
  const v = (z: number) => z - GZ0;
  const envs = Array.from({ length: 21 }, (_, i) => ({ h: i % 7, t: f - 4 - i * 4 }));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#8ECDF0 0%, #CFEAF6 60%, #FCEBC4 100%)" }}>
      <Space cam={cam} bg="transparent">
        <Plane at={[0, 700, -2600]} w={9000} h={1500}>
          <Skyline x0={0} x1={9000} base={1500} seed={14} scale={0.9} />
        </Plane>
        {/* cỏ + lối xe + vỉa hè + đường: một mặt phẳng */}
        <Plane at={[GX0 + 3400, 0, GZ0 + 2000]} w={6800} h={4000} anchor={[0.5, 0.5]} rx={90} fill="#A8C686">
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={u(houseX(i)) - 40} y={v(0)} width={80} height={330} fill="#C9C3B0" />)}
          <rect x={0} y={v(330)} width={6800} height={120} fill="#D8D4C6" />
          <rect x={0} y={v(450)} width={6800} height={380} fill="#8D8BA0" />
          {Array.from({ length: 24 }, (_, i) => <rect key={i} x={i * 300} y={v(632)} width={160} height={14} fill="#F6C445" />)}
        </Plane>
        {Array.from({ length: 7 }, (_, i) => <House3D key={i} x={houseX(i)} c={HOUSE_C[i]} />)}
        {Array.from({ length: 7 }, (_, i) => {
          const got = envs.filter((e) => e.h === i && e.t >= 34).length;
          return (
            <Cutout key={i} at={[houseX(i) + 200, 0, 300]} w={220} h={300} maxTilt={10}>
              {() => <Mailbox x={0} y={0} fill={got / 3} />}
            </Cutout>
          );
        })}
        {envs.map(({ h, t }, i) => {
          if (t < 0 || t >= 34) return null;
          const k = t / 34;
          const tx = houseX(h) + 200;
          const x = tx - 600 * (1 - k);
          const y = -1500 + 1300 * k - Math.sin(k * Math.PI) * 260;
          const z = 1200 - 880 * k;
          return (
            <Cutout key={i} at={[x, y, z]} w={160} h={130} maxTilt={30}>
              {() => <Envelope x={0} y={-60} r={t * 12} s={0.6} />}
            </Cutout>
          );
        })}
      </Space>
    </AbsoluteFill>
  );
};
const E01 = () => (
  <AbsoluteFill>
    <E01_3D dur={120} />
    <ChapterCard num={3} title="THE COMEBACK" at={10} out={84} />
    <YearTag year="2003" />
    <FilmLook tone="warm" />
  </AbsoluteFill>
);

// E02 · CEO (YOU = John Antioco) ngồi nhìn phong bì đỏ bay ngoài cửa sổ — nhận ra mối nguy
const E02 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.12 }], [75, { x: 1040, y: 540, z: 1.22 }, EASE.smooth]]}>
        <Layer>
          <OfficeInterior frame={f + 900} />
          {Array.from({ length: 8 }).map((_, i) => (
            <Envelope key={i} x={((f * 7 + i * 170) % 900) + 620} y={300 + rnd(i, 3) * 200 + Math.sin(f * 0.1 + i) * 20} r={f * 4 + i * 30} s={0.32} />
          ))}
          <Seat x={1380} face={{ brow: "worried", eyes: "normal", mouth: "frown", look: -1, pupil: 0.9 }} pose="seatForward" blink={useBlink(12)} />
        </Layer>
      </Camera>
      <NameTag name="JOHN ANTIOCO" sub="your CEO · 1997–2007" at={8} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// E03 · Góc thấp: YOU đứng dậy, khoanh tay quyết tâm, tia sáng sau lưng
const E03 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 620, z: 1.35, r: -3 }], [12, { x: 960, y: 600, z: 1.55, r: -3 }, EASE.crash], [75, { x: 960, y: 590, z: 1.6, r: -3 }]]}>
        <Layer depth={0.6}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#F4A261" />
          <Rays cx={960} cy={420} op={0.3} rot={f * 0.5} color="#FFE9B0" />
        </Layer>
        <Layer>
          <Me x={960} y={1010} s={0.95} pose="armsCrossed" face={{ brow: "angry", eyes: "normal", mouth: "smirk", pupil: 1.1 }} blink={useBlink(30)} />
        </Layer>
      </Camera>
      <FilmLook tone="punch" vignette={0.4} />
    </Svg>
  );
};

// E04 · Bầu trời: đàn phong bì đỏ… và một phong bì XANH cất cánh bay song song
const E04 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const launch = spring({ frame: f - 24, fps, config: { damping: 15 } });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [120, { x: 1060, y: 520, z: 1.08 }, EASE.smooth]]}>
        <Layer depth={0.15}>
          <Sky x={-1500} y={-1500} w={5000} h={3200} id="e04" />
          <Cloud x={200 + f * 2} y={180} s={1.2} />
          <Cloud x={1300 + f * 1.5} y={420} s={0.9} />
        </Layer>
        <Layer depth={0.5}>
          <Skyline x0={-600} x1={3000} base={1000} seed={4} scale={0.9} />
        </Layer>
        <Layer>
          {Array.from({ length: 9 }).map((_, i) => (
            <Envelope key={i} x={((f * 9 + i * 260) % 2600) - 400} y={260 + (i % 3) * 70 + Math.sin(f * 0.15 + i) * 14} r={Math.sin(f * 0.1 + i) * 8} s={0.55} />
          ))}
          <g transform="translate(720 1000) scale(0.5) translate(0 -740)">
            <Storefront x={0} lit i={3} />
          </g>
          <Envelope x={820 + launch * 380 + f * 2} y={760 - launch * 300 + Math.sin(f * 0.15) * 14} r={Math.sin(f * 0.1) * 8} s={0.75} color={BLUE} />
          {Array.from({ length: 5 }).map((_, i) => {
            const t = f - 60 - i * 9;
            if (t < 0) return null;
            return <Envelope key={`b${i}`} x={820 + t * 9} y={780 - Math.min(1, t / 20) * (220 + i * 40)} r={Math.sin(f * 0.1 + i) * 8} s={0.5} color={BLUE} />;
          })}
        </Layer>
      </Camera>
      <Pill text="YOUR OWN DVD-BY-MAIL" x={560} y={140} at={40} bg={BLUE} size={58} rot={-2} />
      <YearTag year="2004" />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// E05 · YOU vung búa tạ đập nát két "LATE FEES" (callback Chương 1)
const E05 = () => {
  const f = useCurrentFrame();
  const hit = 44;
  const ang = f < 20 ? -120 : f < hit ? interpolate(f, [20, hit], [-120, -15], { easing: EASE.in }) : -15 - Math.max(0, 6 - (f - hit)) * 2;
  const shake = useShake(hit, 26, 14);
  const px = 628;
  const py = 819;
  return (
    <Svg>
      <Camera keys={[[0, { x: 940, y: 560, z: 1.05 }], [hit, { x: 980, y: 560, z: 1.12 }, EASE.in], [135, { x: 1000, y: 560, z: 1.18 }]]} shake={shake}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#5C6270" />
          <rect x={-800} y={880} width={3600} height={600} fill="#3E434F" />
          <circle cx={1260} cy={560} r={290} fill="#9AA0AC" stroke={C.ink} strokeWidth={12} />
          <circle cx={1260} cy={560} r={220} fill="none" stroke="#7C828E" strokeWidth={14} />
          <circle cx={1260} cy={520} r={46} fill="#C9CED8" stroke={C.ink} strokeWidth={7} />
          <rect x={1130} y={630} width={260} height={74} rx={10} fill="#FFF7E6" stroke={C.ink} strokeWidth={6} />
          <text x={1260} y={684} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill={C.red}>
            LATE FEES
          </text>
          {f >= hit && (
            <g stroke={C.ink} strokeWidth={8} fill="none" strokeLinejoin="round">
              <path d="M1140,680 L1200,630 L1250,700 L1330,640 L1410,720" />
              <path d="M1200,630 L1180,540 L1240,460" />
              <path d="M1250,700 L1230,790 L1270,830" />
            </g>
          )}
          {f >= hit &&
            Array.from({ length: 22 }).map((_, i) => {
              const a = f - hit;
              const ang2 = -Math.PI / 2 + (rnd(i, 2) - 0.5) * 2.4;
              const v = 18 + rnd(i, 3) * 16;
              const x = 1120 + Math.cos(ang2) * v * a;
              const y = 660 + Math.sin(ang2) * v * a + 0.9 * a * a;
              if (y > 1200) return null;
              return <Coin key={i} x={x} y={y} r={22} spin={Math.cos(a * 0.5 + i)} />;
            })}
          <Me x={600} y={1010} s={0.95} view="profile" face={{ brow: "angry", eyes: "normal", mouth: "shout", symbols: f > hit ? ["vein"] : [] }} />
          {/* búa tạ */}
          <g transform={`translate(${px} ${py}) rotate(${ang})`}>
            <rect x={0} y={-12} width={460} height={24} rx={10} fill="#8B5A35" stroke={C.ink} strokeWidth={6} />
            <rect x={420} y={-70} width={110} height={140} rx={14} fill="#5C616D" stroke={C.ink} strokeWidth={8} />
          </g>
          <circle cx={px} cy={py} r={18} fill="#FFE6CC" stroke={C.ink} strokeWidth={5} />
        </Layer>
      </Camera>
      <Slam text="NO MORE LATE FEES" at={hit + 4} size={130} y={-250} color={GOLD} />
      <YearTag year="2005" />
      <FilmLook tone="punch" vignette={0.45} />
    </Svg>
  );
};

// E06 · Kế toán gào thét (callback Chương 1: từng nhảy múa vì phí trễ hạn)
const E06 = () => {
  const f = useCurrentFrame();
  const flash = (Math.floor(f / 6) % 2) === 0;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.15 }], [75, { x: 960, y: 560, z: 1.0 }, EASE.out]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill={flash ? "#F2B8B0" : "#E89A92"} />
          <Rays cx={960} cy={500} op={0.18} rot={f} color="#fff" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${520 + i * 440 + Math.sin(f * 1.7 + i) * 6} ${1040}) scale(0.95)`}>
              <Board prop="glasses" scream talk shade={["#8D93A0", "#7C828E", "#9AA0AC"][i]} />
            </g>
          ))}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (f * 3 + i * 17) % 90;
            return (
              <g key={i} transform={`translate(${300 + rnd(i, 2) * 1300 + Math.sin(a * 0.1) * 30} ${-60 + a * 12}) rotate(${a * 4 + i * 30})`}>
                <rect x={-30} y={-40} width={60} height={80} fill="#fff" stroke={C.ink} strokeWidth={4} />
                <line x1={-18} y1={-20} x2={18} y2={-20} stroke="#bbb" strokeWidth={4} />
                <line x1={-18} y1={0} x2={18} y2={0} stroke="#bbb" strokeWidth={4} />
              </g>
            );
          })}
          <Bubble x={520} y={330} text="AAAH!" t={f - 2} w={240} size={54} />
          <Bubble x={960} y={290} text="NOOO!" t={f - 8} w={240} size={54} />
          <Bubble x={1400} y={330} text="WHY?!" t={f - 14} w={240} size={54} />
        </Layer>
      </Camera>
      <FilmLook tone="punch" />
    </Svg>
  );
};

// E07 · Top shot bàn nỉ xanh: lật lá bài tẩy "TOTAL ACCESS"
const E07 = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [28, 46], [0, 1], { ...clamp, easing: EASE.smooth });
  const sx = Math.cos(Math.PI * t);
  const face = sx < 0;
  const glow = interpolate(f, [46, 54, 100], [0, 1, 0.4], clamp);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [105, { x: 960, y: 540, z: 1.18 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#2E7D4F" />
          <ellipse cx={960} cy={540} rx={900} ry={520} fill="#3A9460" opacity={0.6} />
          <Rays cx={960} cy={540} op={0.25 * glow} rot={f * 0.5} color="#FFE9B0" />
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${960 + d * 380} 560) rotate(${d * 12})`}>
              <rect x={-130} y={-190} width={260} height={380} rx={20} fill="#B22234" stroke={C.ink} strokeWidth={7} />
              <rect x={-110} y={-170} width={220} height={340} rx={14} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
            </g>
          ))}
          <g transform={`translate(960 540) scale(${Math.abs(sx) * 1.05} 1.05) rotate(-3)`}>
            {!face ? (
              <g>
                <rect x={-160} y={-230} width={320} height={460} rx={22} fill="#B22234" stroke={C.ink} strokeWidth={8} />
                <rect x={-136} y={-206} width={272} height={412} rx={16} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="12 9" />
                <text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill="#fff" opacity={0.8}>
                  ?
                </text>
              </g>
            ) : (
              <g>
                <rect x={-160} y={-230} width={320} height={460} rx={22} fill="#FFFDF6" stroke={C.ink} strokeWidth={8} />
                <text y={-150} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill={BLUE}>
                  TOTAL
                </text>
                <text y={-96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill={BLUE}>
                  ACCESS
                </text>
                <Envelope x={-60} y={10} s={0.5} color={BLUE} />
                <path d="M-10,10 L20,10 M8,0 L20,10 L8,20" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
                <g transform="translate(70 10) scale(0.7)">
                  <StoreIcon />
                </g>
                <text y={150} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={C.ink}>
                  ONLINE + STORES
                </text>
              </g>
            )}
          </g>
          {f < 40 && <Hand x={1190 - t * 40} y={700 - t * 60} angle={-2.4} style="open" s={3.2} />}
        </Layer>
      </Camera>
      <YearTag year="2006" />
      <FilmLook tone="warm" vignette={0.5} />
    </Svg>
  );
};

// E08 · Sơ đồ 3 bước: thuê online → trả ở bất kỳ cửa hàng nào → (bước 3 ở cảnh sau)
const Step = overlay(({ n, label, x, at, dim }: { n: number; label: string; x: number; at: number; dim?: boolean }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 13 } });
  return (
    <div style={{ position: "absolute", left: x, top: 720, transform: `translateX(-50%) scale(${p})`, textAlign: "center", opacity: dim ? 0.45 : 1 }}>
      <div style={{ display: "inline-block", width: 70, height: 70, lineHeight: "70px", borderRadius: 35, background: dim ? "#999" : BLUE, color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 44, border: `5px solid ${C.ink}` }}>{n}</div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink, marginTop: 8, whiteSpace: "nowrap" }}>{label}</div>
    </div>
  );
});
const E08 = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [40, 100], [0, 1], { ...clamp, easing: EASE.smooth });
  const ex = interpolate(t, [0, 1], [420, 960]);
  const ey = 470 - Math.sin(t * Math.PI) * 160;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.04 }], [135, { x: 960, y: 540, z: 1.0 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#FBF3E4" />
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={i} x1={-200 + i * 110} y1={-100} x2={-200 + i * 110} y2={1200} stroke="#EFE3CC" strokeWidth={3} />
          ))}
          <path d="M420,470 Q690,250 960,470 Q1230,250 1500,470" stroke="#C9B48E" strokeWidth={8} strokeDasharray="20 16" fill="none" />
          <Laptop x={420} y={560} s={1.3} />
          <g transform="translate(860 640) scale(0.5) translate(0 -740)">
            <Storefront x={0} lit i={5} />
          </g>
          <g opacity={0.4}>
            <DvdBox x={1500} y={520} s={1.1} />
          </g>
          {f > 40 && f < 104 && <Envelope x={ex} y={ey} s={0.6} r={Math.sin(f * 0.2) * 10} color={BLUE} />}
        </Layer>
      </Camera>
      <Step n={1} label="RENT ONLINE" x={420} at={8} />
      <Step n={2} label="RETURN AT ANY STORE" x={960} at={52} />
      <Step n={3} label="…?" x={1500} at={96} dim />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// E09 · Quầy cửa hàng: đưa phong bì xanh → nhận phim mới NGAY
const E09 = () => {
  const f = useCurrentFrame();
  const give = interpolate(f, [14, 34], [0, 1], { ...clamp, easing: EASE.out });
  const back = interpolate(f, [44, 62], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [135, { x: 960, y: 540, z: 1.1 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#2F5DA8" />
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 16 }).map((_, k) => <VhsBox key={`${r}-${k}`} x={-200 + k * 150} y={120 + r * 150} w={120} h={110} c={PAL[(r + k) % PAL.length]} i={r * 16 + k} />),
          )}
        </Layer>
        <Layer>
          <Extra x={1320} y={900} s={1.25} shirt={C.storeYellow} hair hairColor="#4A3426" mood="happy" />
          <rect x={1000} y={720} width={1200} height={60} rx={10} fill="#8C5A3C" stroke={C.ink} strokeWidth={8} />
          <rect x={1020} y={776} width={1160} height={400} fill="#A86E4A" stroke={C.ink} strokeWidth={8} />
          <Extra x={620} y={1060} s={1.4} shirt="#90BE6D" mood={f > 62 ? "happy" : "calm"} />
          <Envelope x={760 + give * 380} y={650 - Math.sin(give * Math.PI) * 60} s={0.6} color={BLUE} r={-8} />
          {f > 44 && <DvdBox x={1140 - back * 400} y={600 - Math.sin(back * Math.PI) * 80} s={0.9} r={back * -10} c="#E63946" />}
          {f > 62 &&
            Array.from({ length: 10 }).map((_, i) => (
              <path
                key={i}
                transform={`translate(${740 + Math.cos(i * 0.63) * (60 + (f - 62) * 3)} ${560 + Math.sin(i * 0.63) * (60 + (f - 62) * 3)}) scale(0.8)`}
                d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z"
                fill={GOLD}
                stroke={C.ink}
                strokeWidth={2}
                opacity={Math.max(0, 1 - (f - 62) / 40)}
              />
            ))}
        </Layer>
      </Camera>
      <Slam text="ON THE SPOT!" at={64} size={150} y={-320} color={GOLD} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// E10 · Chú kiến đứng cạnh hộp thư trống, nhìn quanh — không có cửa hàng nào
const E10 = () => {
  const f = useCurrentFrame();
  const look = Math.sin(f * 0.12) > 0 ? 1 : -1;
  return (
    <Svg>
      <Camera keys={[[0, { x: 760, y: 600, z: 1.3 }], [60, { x: 760, y: 600, z: 1.3 }], [120, { x: 1200, y: 560, z: 1.0 }, EASE.smooth], [135, { x: 1220, y: 560, z: 1.0 }]]}>
        <Layer depth={0.2}>
          <rect x={-1500} y={-1500} width={5000} height={3200} fill="#F6D9A8" />
          <circle cx={1500} cy={250} r={90} fill="#FFE9B0" stroke={C.ink} strokeWidth={5} />
        </Layer>
        <Layer>
          <rect x={-800} y={860} width={4000} height={700} fill="#E2B878" />
          <line x1={-800} y1={860} x2={3200} y2={860} stroke={C.ink} strokeWidth={6} />
          <Mailbox x={900} y={870} s={1.3} open />
          <Ant x={700} y={866} s={1.5} f={f} look={look} sweat={f > 30} />
          {/* bụi cỏ lăn */}
          <g transform={`translate(${((f * 9) % 2400) - 300} ${820 - Math.abs(Math.sin(f * 0.2)) * 30}) rotate(${f * 12})`}>
            <circle r={44} fill="none" stroke="#9A7A4A" strokeWidth={6} />
            <path d="M-40,-10 Q0,30 40,-8 M-30,24 Q0,-30 30,26 M-10,-40 Q10,0 -6,40" stroke="#9A7A4A" strokeWidth={5} fill="none" />
          </g>
          {/* đường chân trời xa: dãy cửa hàng của bạn */}
          {Array.from({ length: 14 }).map((_, i) => (
            <g key={i} transform={`translate(${1500 + i * 90} 860) scale(0.18) translate(0 -740)`}>
              <Storefront x={0} lit i={i} />
            </g>
          ))}
        </Layer>
      </Camera>
      <Pill text="0 STORES" x={560} y={360} at={30} bg={C.red} size={60} rot={-3} />
      <Pill text="~9,000 STORES" x={1500} y={300} at={96} bg={BLUE} size={60} rot={2} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// E11 · Phong bì xanh đổ vào phễu, cột thuê bao vọt lên → "MILLIONS"
const E11 = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [10, 120], [0, 1], { ...clamp, easing: EASE.in });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.05 }], [135, { x: 980, y: 520, z: 1.12 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#E8F0FB" />
          {[300, 450, 600, 750].map((y) => (
            <line key={y} x1={200} y1={y} x2={1500} y2={y} stroke="#C9D6EA" strokeWidth={3} />
          ))}
          <line x1={200} y1={900} x2={1500} y2={900} stroke={C.ink} strokeWidth={8} />
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 60 + 600 * Math.pow(g, 1.2) * ((i + 1) / 5) ** 1.6;
            return <rect key={i} x={300 + i * 230} y={900 - h} width={150} height={h} rx={10} fill={BLUE} stroke={C.ink} strokeWidth={7} />;
          })}
          <path d={`M300,${840} Q900,${840 - 200 * g} ${1300},${300 - 80 * g}`} stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (f * 2 + i * 12) % 60;
            return <Envelope key={i} x={1300 + Math.sin(i) * 60} y={-60 + a * 6} s={0.3} r={a * 8} color={BLUE} />;
          })}
          <Me x={1680} y={1000} s={0.75} pose="fistPump" face={{ brow: "smug", eyes: "happy", mouth: "grin", symbols: ["sparkle"] }} />
        </Layer>
      </Camera>
      <Counter value="MILLIONS" label="OF SUBSCRIBERS" sub="YOUR ONLINE SERVICE" at={30} />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// E12 · Đường tăng trưởng đỏ chững lại, rung lắc — chú kiến chới với trên đỉnh
const E12 = () => {
  const f = useCurrentFrame();
  const wob = Math.sin(f * 0.6) * 16 * interpolate(f, [20, 50], [0, 1], clamp);
  const pts: [number, number][] = [
    [200, 840],
    [460, 640],
    [720, 460],
    [980, 360],
    [1240, 330 + wob],
    [1500, 340 - wob],
  ];
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [90, { x: 1100, y: 500, z: 1.15 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#FBEDEA" />
          {[300, 450, 600, 750].map((y) => (
            <line key={y} x1={150} y1={y} x2={1650} y2={y} stroke="#F0D2CC" strokeWidth={3} />
          ))}
          <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.red} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" />
          <g transform={`rotate(${wob * 0.8} 1500 ${340 - wob})`}>
            <Ant x={1490} y={330 - wob} s={1.1} f={f * 2} look={-1} sweat />
          </g>
        </Layer>
      </Camera>
      <Pill text="THE STARTUP: GROWTH SLOWS" x={620} y={170} at={8} bg={C.red} size={52} rot={-2} />
      <Pill text="STOCK WOBBLES" x={1280} y={640} at={40} bg="#FFF7E6" color={C.ink} size={46} rot={4} />
      <FilmLook tone="neutral" />
    </Svg>
  );
};

// E13 · Callback Chương 2: con voi (bạn) đã đuổi sát sau lưng chú kiến
const E13 = () => {
  const f = useCurrentFrame();
  const run = f * 6;
  return (
    <Svg>
      <Camera keys={[[0, { x: 900 + 0, y: 620, z: 1.0, r: 2 }], [120, { x: 900 + 0, y: 600, z: 1.12, r: 2 }, EASE.smooth]]}>
        <Layer depth={0.3}>
          <rect x={-1500} y={-1500} width={5000} height={2400} fill="#BFE3F2" />
          {[0, 1, 2].map((i) => (
            <Cloud key={i} x={((i * 800 - run * 0.4) % 2600) + 2000} y={160 + i * 80} s={1} />
          ))}
        </Layer>
        <Layer>
          <rect x={-800} y={880} width={4000} height={700} fill="#A8C686" />
          <line x1={-800} y1={880} x2={3200} y2={880} stroke={C.ink} strokeWidth={6} />
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={i} x1={((i * 260 - run) % 2600) + 2200} y1={940 + (i % 3) * 40} x2={((i * 260 - run) % 2600) + 2320} y2={940 + (i % 3) * 40} stroke="#7FA05E" strokeWidth={8} strokeLinecap="round" />
          ))}
          <g transform={`translate(700 ${884 + Math.abs(Math.sin(f * 0.3)) * -12}) scale(-1 1)`}>
            <Elephant x={0} y={0} s={0.85} f={f} />
          </g>
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={i} cx={420 - ((f * 4 + i * 40) % 200)} cy={870 - i * 6} r={20 + i * 6} fill="#E6D8B8" opacity={0.6 * (1 - ((f * 4 + i * 40) % 200) / 200)} />
          ))}
          <Ant x={1300} y={884} s={1.1} f={f * 3} look={-1} sweat />
          {[0, 1, 2].map((k) => (
            <line key={k} x1={1160} y1={800 + k * 24} x2={1080} y2={800 + k * 24} stroke={C.ink} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
          ))}
        </Layer>
      </Camera>
      <Pill text="THE GIANT CAUGHT UP" x={960} y={130} at={10} bg={GOLD} color={C.ink} size={60} rot={-2} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// E14 · Vương miện hạ xuống đầu YOU — "You're winning."
const E14 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: f - 8, fps, config: { damping: 11 } });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 520, z: 1.25 }], [75, { x: 960, y: 520, z: 1.35 }, EASE.smooth]]}>
        <Layer depth={0.5}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#F6C445" />
          <Rays cx={960} cy={450} op={0.3} rot={f * 0.8} color="#FFFBE6" />
        </Layer>
        <Layer>
          <Me x={960} y={1010} s={0.95} pose="fistPump" face={{ brow: "smug", eyes: "happy", mouth: "grin", symbols: ["blush", "sparkle"] }} />
          <Crown x={968} y={-200 + drop * 640} s={0.85} />
          {Array.from({ length: 30 }).map((_, i) => (
            <rect key={i} x={rnd(i, 2) * 1920} y={-40 + ((f * (6 + rnd(i, 3) * 6) + rnd(i, 4) * 900) % 1150)} width={14} height={24} fill={PAL[i % PAL.length]} transform={`rotate(${f * 8 + i * 40} ${rnd(i, 2) * 1920} ${((f * 8) % 1100)})`} />
          ))}
        </Layer>
      </Camera>
      <FilmLook tone="punch" />
    </Svg>
  );
};

// E15 · Cuốn sử "câu chuyện ai cũng kể": trang 2004–2007 bị xé mất
const E15 = () => {
  const f = useCurrentFrame();
  const fly = interpolate(f, [20, 80], [0, 1], clamp);
  const tearBack = "L1045,800 L1010,720 L1055,640 L1020,570 L1060,500 L1015,430 L1050,360 L1010,290 L1040,230";
  const tear = "M1000,180 L1040,230 L1010,290 L1050,360 L1015,430 L1060,500 L1020,570 L1055,640 L1010,720 L1045,800 L1000,860";
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [90, { x: 1020, y: 520, z: 1.12 }, EASE.smooth]]}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#6B4A2E" />
          {/* trang trái */}
          <path d="M260,160 Q620,130 960,180 L960,880 Q620,840 260,870 Z" fill="#FFF7E6" stroke={C.ink} strokeWidth={8} />
          <text x={610} y={250} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={C.ink}>
            THE STORY EVERYONE TELLS
          </text>
          {[
            ["1985", "First store opens"],
            ["2000", "Says no to Netflix"],
            ["2010", "Goes bankrupt"],
          ].map(([y, t], i) => (
            <g key={y} transform={`translate(320 ${370 + i * 160})`}>
              <text x={0} y={0} fontFamily={MONO} fontWeight={800} fontSize={44} fill={C.red}>
                {y}
              </text>
              <text x={150} y={0} fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.ink}>
                {t}
              </text>
            </g>
          ))}
          <path d="M960,180 L960,880" stroke={C.ink} strokeWidth={6} />
          {/* gáy sách còn trơ lại mép rách */}
          <path d={`M960,180 L1000,180 ${tear.slice(tear.indexOf("L"))} L960,880 Z`} fill="#FFF7E6" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
          {/* mảnh trang rách bay đi */}
          <g transform={`translate(${fly * 700} ${-fly * 200}) rotate(${fly * 35} 1300 520)`} opacity={1 - fly * fly}>
            <path d={`M1000,180 Q1300,130 1660,160 L1660,880 Q1300,840 1000,860 ${tearBack} Z`} fill="#FFF7E6" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
            <text x={1330} y={460} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={50} fill={BLUE}>
              2004–2007
            </text>
            <text x={1330} y={530} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={C.ink}>
              The comeback
            </text>
          </g>
          <text x={1340} y={600} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={320} fill={GOLD} stroke={C.ink} strokeWidth={10} paintOrder="stroke" opacity={interpolate(f, [60, 72], [0, 1], clamp)}>
            ?
          </text>
        </Layer>
      </Camera>
      <FilmLook tone="warm" vignette={0.5} />
    </Svg>
  );
};

// E16 · Đêm: push-in vào ô cửa sáng trên tầng cao trụ sở — đèn chập chờn, bóng người cãi nhau
const E16 = () => {
  const f = useCurrentFrame();
  const flick = f % 17 < 2 || (f > 60 && f % 9 < 2) ? 0.25 : 1;
  const bolt = f > 70 && f < 74;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 600, z: 1.0, r: 0 }], [105, { x: 1010, y: 300, z: 2.6, r: -4 }, EASE.in]]}>
        <Layer depth={0.15}>
          <Sky night x={-1500} y={-1500} w={5000} h={3200} id="e16" />
        </Layer>
        <Layer depth={0.5}>
          <Skyline x0={-600} x1={3000} base={1000} night seed={7} scale={1.0} />
        </Layer>
        <Layer>
          <HQTower x={960} base={1180} night />
          <rect x={940} y={250} width={140} height={100} fill="#FFE58A" opacity={flick} stroke={C.ink} strokeWidth={5} />
          {[0, 1].map((i) => (
            <g key={i} opacity={flick} transform={`translate(${975 + i * 70} ${350}) rotate(${Math.sin(f * 0.5 + i * 2) * 10})`}>
              <circle cx={0} cy={-62} r={14} fill="#2A2235" />
              <rect x={-14} y={-48} width={28} height={48} rx={8} fill="#2A2235" />
              <line x1={i ? -14 : 14} y1={-40} x2={i ? -34 : 34} y2={-58 + Math.sin(f * 0.8 + i) * 10} stroke="#2A2235" strokeWidth={7} strokeLinecap="round" />
            </g>
          ))}
        </Layer>
      </Camera>
      {bolt && <AbsoluteFill style={{ backgroundColor: "#fff", opacity: 0.6 }} />}
      <FilmLook tone="night" vignette={0.65} />
    </Svg>
  );
};

/* ======================= DÒNG THỜI GIAN ======================= */

const SHOTS: [React.FC, number][] = [
  [E01, 120],
  [E02, 75],
  [E03, 75],
  [E04, 120],
  [E05, 135],
  [E06, 75],
  [E07, 105],
  [E08, 135],
  [E09, 135],
  [E10, 135],
  [E11, 135],
  [E12, 90],
  [E13, 120],
  [E14, 75],
  [E15, 90],
  [E16, 105],
];

const LINES: Line[] = [
  [0, 120, "A few years later, those red envelopes are everywhere.", "everywhere"],
  [120, 270, "Your CEO, John Antioco, sees the danger. So he does something bold.", "something bold"],
  [270, 390, "In 2004, you launch your own DVD-by-mail service.", "your own"],
  [390, 525, "Then you do the unthinkable. You kill late fees.", "You kill late fees."],
  [525, 600, "Your accountants scream.", "scream"],
  [600, 705, "Then, in 2006, you play your trump card.", "trump card"],
  [705, 840, "It's called Total Access. Rent online, return the DVD at any store,", "Total Access"],
  [840, 975, "and walk out with a new movie on the spot.", "on the spot"],
  [975, 1110, "Netflix can't do that. Netflix doesn't have nine thousand stores.", "nine thousand stores"],
  [1110, 1245, "Subscribers pour in. Your online service climbs into the millions.", "the millions"],
  [1245, 1335, "Netflix's growth slows. Its stock wobbles.", "wobbles"],
  [1335, 1455, "For a moment, the giant has caught the startup.", "caught the startup"],
  [1455, 1530, "You're winning.", "winning"],
  [1530, 1620, "So why does nobody remember this part?", "nobody remember"],
  [1620, 1725, "Because of what happened inside your own building.", "inside your own building"],
];

export const CH3_FRAMES = chapterFrames(SHOTS, VO.ch3);
export const Ch3Comeback: React.FC = () => <ChapterTrack shots={SHOTS} lines={LINES} sfx={CH3_SFX} vo={VO.ch3} />;
