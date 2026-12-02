import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Envelope, Extra, Punch, Stage, Subtitle, useBlink, useBob, useIn, YearTag } from "./kit";
import { C, FONT, W } from "./theme";
import { You } from "./You";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- bối cảnh dùng chung ---------- */

const Office: React.FC<{ lightsOff?: number }> = ({ lightsOff = 0 }) => (
  <g>
    <rect width={W} height={1080} fill={C.wall} />
    {/* cửa kính nhìn ra bản đồ */}
    <rect x={560} y={110} width={800} height={480} rx={16} fill={C.sky} stroke={C.ink} strokeWidth={8} />
    <path d="M700,520 Q760,300 900,330 Q1000,250 1120,320 Q1240,300 1250,420 Q1200,520 1050,520 Z" fill="#CDE8C2" stroke={C.ink} strokeWidth={5} />
    {Array.from({ length: 26 }).map((_, i) => {
      const x = 760 + ((i * 97) % 460);
      const y = 350 + ((i * 53) % 150);
      return <circle key={i} cx={x} cy={y} r={9} fill={i / 26 < lightsOff ? "#666" : C.store} stroke={C.ink} strokeWidth={3} />;
    })}
    <line x1={960} y1={110} x2={960} y2={590} stroke={C.ink} strokeWidth={8} />
    <rect x={0} y={820} width={W} height={260} fill={C.floor} />
    <line x1={0} y1={820} x2={W} y2={820} stroke={C.ink} strokeWidth={8} />
  </g>
);

const BigChair: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-150} y={330} width={300} height={420} rx={70} fill="#5A2E2E" stroke={C.ink} strokeWidth={8} />
    <rect x={-170} y={660} width={340} height={90} rx={30} fill="#6E3838" stroke={C.ink} strokeWidth={8} />
    <rect x={-12} y={750} width={24} height={60} fill={C.ink} />
    <path d="M-110,830 L110,830" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
  </g>
);

const Desk: React.FC = () => (
  <g>
    <rect x={260} y={700} width={1400} height={60} rx={10} fill="#7A4E2D" stroke={C.ink} strokeWidth={8} />
    <rect x={300} y={760} width={1320} height={260} fill="#6A4126" stroke={C.ink} strokeWidth={8} />
  </g>
);

/* ---------- 10 cảnh hook ---------- */

// 1. Văn phòng — "It's the year 2000..."
const S1: React.FC = () => {
  const blink = useBlink();
  const bob = useBob();
  const p = useIn(0);
  return (
    <>
      <Stage>
        <Punch dur={90} to={1.08} cy={600}>
          <Office />
          <BigChair x={960} />
          <g transform={`translate(960 ${820 + (1 - p) * 300})`}>
            <You seated expression="confident" blink={blink} bob={bob} />
          </g>
        </Punch>
      </Stage>
      <YearTag year="2000" />
      <Subtitle text="It's the year 2000. You run the biggest video rental company on Earth." highlight="biggest" />
    </>
  );
};

// 2. Bản đồ + bộ đếm cửa hàng — "Nine thousand stores..."
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [5, 70], [0, 9000], clamp));
  const shown = Math.floor(interpolate(f, [5, 70], [0, 60], clamp));
  return (
    <>
      <Stage bg="#BFE3F2">
        <Punch dur={90} to={1.05}>
          <path
            d="M300,420 Q380,240 640,260 Q820,180 1060,230 Q1320,200 1520,280 Q1660,360 1600,520 Q1560,700 1360,760 Q1100,800 880,760 Q600,780 440,680 Q280,580 300,420 Z"
            fill="#D8EFC9"
            stroke={C.ink}
            strokeWidth={8}
          />
          {Array.from({ length: shown }).map((_, i) => {
            const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
            const r2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1;
            const x = 440 + r1 * 1080;
            const y = 330 + r2 * 380;
            const age = f - (5 + (i * 65) / 60);
            const s = interpolate(age, [0, 6], [0, 1], clamp);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <rect x={-18} y={-16} width={36} height={30} rx={4} fill={C.store} stroke={C.ink} strokeWidth={4} />
                <rect x={-18} y={-16} width={36} height={9} fill={C.storeYellow} stroke={C.ink} strokeWidth={3} />
              </g>
            );
          })}
        </Punch>
      </Stage>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 50 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 120, color: C.ink, WebkitTextStroke: "0px" }}>
          {n.toLocaleString("en-US")} <span style={{ fontSize: 60 }}>STORES</span>
        </div>
      </AbsoluteFill>
      <Subtitle text="Nine thousand stores. Millions of customers. Every Friday night, America comes to you." highlight="Every Friday night" />
    </>
  );
};

// 3. Ba vị khách bước vào
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const door = interpolate(f, [0, 12], [0, 1], clamp);
  const walkX = interpolate(f, [8, 60], [0, 420], clamp);
  const blink = useBlink(20);
  return (
    <>
      <Stage>
        <Office />
        {/* cửa */}
        <rect x={120} y={300} width={260} height={520} fill={C.dark} stroke={C.ink} strokeWidth={8} />
        <rect x={120} y={300} width={260 * (1 - door * 0.85)} height={520} fill="#9C6B43" stroke={C.ink} strokeWidth={8} />
        {[0, 1, 2].map((i) => (
          <Extra key={i} x={180 + walkX - i * 130} y={830} s={0.95} shirt={["#F4A261", "#90BE6D", "#A8DADC"][i]} walk={f * 0.5 + i} hair={i === 1} />
        ))}
        <BigChair x={1500} />
        <g transform="translate(1500 820)">
          <You seated expression="skeptical" blink={blink} look={-1} headTilt={-6} />
        </g>
      </Stage>
      <Subtitle text="Then three guys from California walk into your office." />
    </>
  );
};

// 4. Phong bì đỏ + biểu đồ lỗ
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [30, 90], [0, 1], clamp);
  return (
    <>
      <Stage bg="#FFF0E6">
        {Array.from({ length: 7 }).map((_, i) => {
          const x = interpolate(f, [i * 4, i * 4 + 50], [-200, 2200], clamp);
          return <Envelope key={i} x={x} y={180 + ((i * 97) % 300)} r={-10 + ((i * 13) % 20)} s={0.8} />;
        })}
        {/* biểu đồ */}
        <g transform="translate(560 560)">
          <rect x={0} y={0} width={800} height={380} rx={16} fill="#fff" stroke={C.ink} strokeWidth={8} />
          <polyline
            points={`60,80 220,120 380,${120 + 80 * drop} 540,${130 + 160 * drop} 740,${140 + 200 * drop}`}
            fill="none"
            stroke={C.red}
            strokeWidth={14}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <text x={40} y={60} fontFamily={FONT} fontWeight={900} fontSize={40} fill={C.ink}>
            PROFIT
          </text>
        </g>
      </Stage>
      <Subtitle text="Their company mails DVDs in red envelopes. It's losing money. A lot of money." highlight="losing money" />
    </>
  );
};

// 5. Tờ giấy $50,000,000 trượt trên bàn
const S5: React.FC = () => {
  const p = useIn(6, 16);
  const blink = useBlink(40);
  return (
    <>
      <Stage bg={C.wall}>
        <Punch dur={90} to={1.1} cy={700}>
          <g transform="translate(1440 860)">
            <You expression="holdLaugh" blink={blink} scale={1.15} />
          </g>
          <Desk />
          <g transform={`translate(${interpolate(p, [0, 1], [-300, 860])} 690) rotate(${(1 - p) * -25})`}>
            <rect x={-230} y={-120} width={460} height={150} rx={6} fill="#fff" stroke={C.ink} strokeWidth={7} />
            <text x={0} y={-25} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={76} fill={C.green}>
              $50,000,000
            </text>
          </g>
        </Punch>
      </Stage>
      <Subtitle text="And they want to sell it to you. For fifty million dollars." highlight="fifty million dollars" />
    </>
  );
};

// 6. "You say no." — đẩy tờ giấy về
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [10, 24], [860, 300], clamp);
  return (
    <>
      <Stage bg={C.wall}>
        <g transform="translate(1440 860)">
          <You expression="smirk" pose="push" scale={1.15} blink={useBlink(5)} />
        </g>
        <Desk />
        <g transform={`translate(${push} 690)`}>
          <rect x={-230} y={-120} width={460} height={150} rx={6} fill="#fff" stroke={C.ink} strokeWidth={7} />
          <text x={0} y={-25} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={76} fill={C.green}>
            $50,000,000
          </text>
        </g>
      </Stage>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 90 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, color: C.red, opacity: f > 26 ? 1 : 0 }}>NO.</div>
      </AbsoluteFill>
      <Subtitle text="You say no." />
    </>
  );
};

// 7. Mười năm sau — đèn cửa hàng tắt dần, phong bì đỏ lớn dần
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const off = interpolate(f, [0, 90], [0, 1], clamp);
  const grow = interpolate(f, [70, 150], [0.2, 2.6], clamp);
  return (
    <>
      <Stage bg={interpolate(f, [0, 90], [0, 1], clamp) > 0.5 ? "#2A2738" : "#BFE3F2"}>
        {Array.from({ length: 40 }).map((_, i) => {
          const x = 180 + (i % 10) * 175;
          const y = 220 + Math.floor(i / 10) * 170;
          const lit = i / 40 >= off;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x={-55} y={-45} width={110} height={90} rx={8} fill={lit ? C.store : "#3B3850"} stroke={C.ink} strokeWidth={5} />
              <rect x={-55} y={-45} width={110} height={24} fill={lit ? C.storeYellow : "#4A4660"} stroke={C.ink} strokeWidth={4} />
              <rect x={-20} y={0} width={40} height={45} fill={lit ? "#FFF6B0" : "#22202E"} stroke={C.ink} strokeWidth={4} />
            </g>
          );
        })}
        {f > 70 && <Envelope x={960} y={520} s={grow} />}
      </Stage>
      <YearTag year={f < 60 ? "2005" : "2010"} />
      <Subtitle
        text="Ten years later, you're bankrupt. And that company is about to become one of the most valuable entertainment businesses in the world."
        highlight="you're bankrupt"
      />
    </>
  );
};

// 8. Báo chí giật tít
const S8: React.FC = () => {
  const p = useIn(0, 11);
  return (
    <>
      <Stage bg={C.dark}>
        <g transform={`translate(960 470) rotate(${(1 - p) * 720}) scale(${p})`}>
          <rect x={-560} y={-330} width={1120} height={660} fill="#F7F1E3" stroke={C.ink} strokeWidth={8} />
          <text x={0} y={-230} textAnchor="middle" fontFamily="'Liberation Serif', serif" fontWeight={700} fontSize={56} fill={C.ink}>
            THE DAILY BUSINESS
          </text>
          <line x1={-520} y1={-200} x2={520} y2={-200} stroke={C.ink} strokeWidth={5} />
          <text x={0} y={-80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill={C.ink}>
            THE DUMBEST DEAL
          </text>
          <text x={0} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill={C.red}>
            IN HISTORY?
          </text>
          {[90, 130, 170, 210, 250].map((y) => (
            <rect key={y} x={-520} y={y} width={1040} height={16} fill="#CFC6B2" />
          ))}
        </g>
      </Stage>
      <Subtitle text={'Everyone says that "no" killed you.'} />
    </>
  );
};

// 9. "Here's the thing: they're wrong." — nhìn thẳng camera
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 20], [1, 1.5], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  return (
    <>
      <Stage bg={C.storeYellow}>
        <g transform={`translate(960 1180) scale(${z})`}>
          <You expression="skeptical" pose="pointCamera" blink={useBlink(10)} headTilt={4} />
        </g>
      </Stage>
      <Subtitle text="Here's the thing: they're wrong." highlight="they're wrong" />
    </>
  );
};

// 10. Thẻ tiêu đề kênh — chiếc ghế dưới đèn rọi (thiết bị "HOT SEAT")
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const light = interpolate(f, [0, 15], [0, 1], clamp);
  const t = useIn(18, 12);
  return (
    <>
      <Stage bg={C.dark}>
        <defs>
          <radialGradient id="spot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF3C4" stopOpacity={0.9 * light} />
            <stop offset="100%" stopColor="#FFF3C4" stopOpacity={0} />
          </radialGradient>
        </defs>
        <polygon points="860,0 1060,0 1300,900 620,900" fill="#FFF3C4" opacity={0.12 * light} />
        <ellipse cx={960} cy={850} rx={420} ry={70} fill="url(#spot)" />
        <BigChair x={960} />
      </Stage>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 130,
            color: "#fff",
            letterSpacing: 6,
            transform: `scale(${t})`,
          }}
        >
          THE <span style={{ color: C.red }}>HOT SEAT</span>
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 40, color: "#ddd", opacity: t }}>
          You're in charge. Don't blow it.
        </div>
      </AbsoluteFill>
      <Subtitle text="Saying no was the right call. You almost won. So what actually went wrong?" highlight="You almost won" />
    </>
  );
};

/* ---------- dòng thời gian (30 giây @30fps = 900 frame) ---------- */
export const SCENES: [React.FC, number][] = [
  [S1, 90],
  [S2, 90],
  [S3, 75],
  [S4, 90],
  [S5, 75],
  [S6, 60],
  [S7, 150],
  [S8, 75],
  [S9, 75],
  [S10, 120],
];
export const HOOK_FRAMES = SCENES.reduce((a, [, d]) => a + d, 0);

export const Hook: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {SCENES.map(([Scene, d], i) => {
        const from = at;
        at += d;
        return (
          <Sequence key={i} from={from} durationInFrames={d}>
            <Scene />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
