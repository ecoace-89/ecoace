/**
 * 🪑 THE HOT SEAT — thiết bị độc quyền của kênh (mỗi tập 1–3 lần).
 * Màn tối · ghế đỏ dưới đèn rọi · đồng hồ đếm ngược · câu hỏi gõ chữ · 2 lựa chọn nhấp nháy.
 * Mục đích: người xem tự ra quyết định → giữ chân + kéo comment.
 */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, EASE, Layer } from "./camera";
import { useBlink } from "./kit";
import { MONO } from "./overlays";
import { clamp, overlay, Seat, Svg } from "./stage";
import { C, FONT } from "./theme";
import { FilmLook, rnd } from "./world";
import { Face } from "./character/YouV2";

export type HotOption = { label: string; sub?: string; color: string };

const Choices = overlay(({ options, at }: { options: [HotOption, HotOption]; at: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      {options.map((o, i) => {
        const p = spring({ frame: f - at - i * 6, fps, config: { damping: 12 } });
        const pulse = 1 + 0.05 * Math.max(0, Math.sin((f - at) * 0.25 + i * Math.PI));
        const side = i === 0 ? { left: 120 } : { right: 120 };
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 470,
              ...side,
              transform: `translateX(${(1 - p) * (i === 0 ? -600 : 600)}px) scale(${pulse}) rotate(${i === 0 ? -4 : 4}deg)`,
              background: o.color,
              border: `8px solid ${C.ink}`,
              borderRadius: 28,
              padding: "14px 44px 18px",
              textAlign: "center",
              boxShadow: `0 0 ${40 * (pulse - 1) * 20}px ${o.color}`,
            }}
          >
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 96, color: "#fff", WebkitTextStroke: `6px ${C.ink}`, paintOrder: "stroke fill", lineHeight: 1 }}>{o.label}</div>
            {o.sub && <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.ink, marginTop: 6 }}>{o.sub}</div>}
          </div>
        );
      })}
    </AbsoluteFill>
  );
});

const Header = overlay(({ question, dur }: { question: string; dur: number }) => {
  const f = useCurrentFrame();
  const chars = Math.floor(interpolate(f, [24, 24 + question.length * 1.6], [0, question.length], clamp));
  const flick = f < 14 ? (f % 4 < 2 ? 0.3 : 1) : 1;
  const left = 1 - f / dur;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 50 }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 38, letterSpacing: 10, color: C.red, opacity: flick, textShadow: `0 0 24px ${C.red}` }}>THE HOT SEAT</div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 88, color: "#fff", marginTop: 8, minHeight: 110, WebkitTextStroke: `4px ${C.ink}`, paintOrder: "stroke fill" }}>
        {question.slice(0, chars)}
        <span style={{ opacity: f % 16 < 8 ? 1 : 0 }}>|</span>
      </div>
      {/* đồng hồ đếm ngược */}
      <svg width={150} height={150} style={{ position: "absolute", right: 70, top: 46 }}>
        <circle cx={75} cy={75} r={60} fill="#1A1726" stroke="#444" strokeWidth={12} />
        <circle cx={75} cy={75} r={60} fill="none" stroke={left < 0.3 ? C.red : "#F6C445"} strokeWidth={12} strokeDasharray={377} strokeDashoffset={377 * (1 - left)} transform="rotate(-90 75 75)" strokeLinecap="round" />
        <text x={75} y={92} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={46} fill="#fff">
          {Math.ceil(left * 5)}
        </text>
      </svg>
      <div style={{ position: "absolute", bottom: 150, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: "#bbb", letterSpacing: 6, opacity: interpolate(f, [60, 72], [0, 1], clamp) }}>PAUSE. DECIDE. THEN KEEP WATCHING.</div>
    </AbsoluteFill>
  );
});

export const HotSeat: React.FC<{ question: string; options: [HotOption, HotOption]; dur: number; face?: Face; heat?: [0 | 1 | 2 | 3, 0 | 1 | 2 | 3] }> = ({
  question,
  options,
  dur,
  face = { brow: "worried", eyes: "wide", mouth: "wavy", symbols: ["sweat"], pupil: 0.8 },
  heat = [1, 2],
}) => {
  const f = useCurrentFrame();
  const light = interpolate(f, [0, 10], [0, 1], clamp);
  const h = f < dur * 0.55 ? heat[0] : heat[1];
  return (
    <Svg bg="#0B0A12">
      <Camera keys={[[0, { x: 960, y: 600, z: 1.0 }], [dur, { x: 960, y: 600, z: 1.12 }, EASE.smooth]]}>
        <Layer>
          <defs>
            <radialGradient id="hsSpot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF3C4" stopOpacity={0.85 * light} />
              <stop offset="100%" stopColor="#FFF3C4" stopOpacity={0} />
            </radialGradient>
          </defs>
          <polygon points="840,-200 1080,-200 1360,960 560,960" fill="#FFF3C4" opacity={0.12 * light} />
          {Array.from({ length: 22 }).map((_, i) => (
            <circle key={i} cx={720 + rnd(i, 4) * 480 + Math.sin(f * 0.03 + i) * 20} cy={60 + rnd(i, 5) * 800 - f * 0.4} r={2 + rnd(i, 6) * 3} fill="#FFF3C4" opacity={0.5 * light} />
          ))}
          <ellipse cx={960} cy={960} rx={440} ry={70} fill="url(#hsSpot)" />
          <Seat x={960} y={960} s={0.7} heat={h} face={face} pose="seatHeadHands" blink={useBlink(10)} />
        </Layer>
      </Camera>
      <Header question={question} dur={dur} />
      <Choices options={options} at={44} />
      <FilmLook tone="night" vignette={0.65} />
    </Svg>
  );
};
