/**
 * 🪑 THE HOT SEAT — thiết bị độc quyền của kênh (mỗi tập 1–3 lần).
 * Màn tối · ghế đỏ dưới đèn rọi · đồng hồ đếm ngược · câu hỏi gõ chữ · 2 lựa chọn nhấp nháy.
 * Mục đích: người xem tự ra quyết định → giữ chân + kéo comment.
 */
import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { HotSeatStage } from "./Scenes3D";
import { MONO } from "./overlays";
import { clamp, overlay } from "./stage";
import { C, FONT } from "./theme";
import { FilmLook } from "./world";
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

/** Độ dài tín hiệu ghế và frame bắt đầu trong intro (0,3 s → 1,2 s: đèn bật, chưa có chữ). */
export const STING = 27;
const STING_FROM = 9;

export const HotSeat: React.FC<{ question: string; options: [HotOption, HotOption]; dur: number; face?: Face; heat?: [0 | 1 | 2 | 3, 0 | 1 | 2 | 3] }> = ({
  question,
  options,
  dur,
  face = { brow: "worried", eyes: "wide", mouth: "wavy", symbols: ["sweat"], pupil: 0.8 },
  heat = [1, 2],
}) => {
  const f = useCurrentFrame();
  const h = f < dur * 0.55 ? heat[0] : heat[1];
  // 1) TÍN HIỆU GHẾ (~1 s): cắt về cảnh đèn rọi chiếc ghế trong intro của kênh → người xem biết "đến lượt mình chọn".
  // 2) 3D: Crane Down khi đèn bật → Orbit 80° quanh ghế + Dolly In (Scenes3D.HotSeatStage), hiện câu hỏi + lựa chọn.
  if (f < STING) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <OffthreadVideo src={staticFile("brand/hotseat-intro.mp4")} startFrom={STING_FROM} muted />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0A12" }}>
      <HotSeatStage t={f - STING} dur={dur - STING} face={face} heat={h} />
      <Sequence from={STING} layout="none">
        <Header question={question} dur={dur - STING} />
        <Choices options={options} at={44} />
      </Sequence>
      <FilmLook tone="night" vignette={0.65} />
    </AbsoluteFill>
  );
};
