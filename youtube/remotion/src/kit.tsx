import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { talkOpen } from "./character/parts";
import { C, FONT, H, W } from "./theme";

/** Khung SVG full màn hình 1920x1080 */
export const Stage: React.FC<{ bg?: string; children: React.ReactNode }> = ({ bg = C.cream, children }) => (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {children}
    </svg>
  </AbsoluteFill>
);

/** Spring 0→1 bắt đầu tại frame `delay` */
export const useIn = (delay = 0, damping = 14) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping } });
};

/** Chớp mắt tự nhiên ~mỗi 2.5s */
export const useBlink = (offset = 0) => {
  const f = (useCurrentFrame() + offset) % 75;
  return f < 3 ? [0.5, 1, 0.5][f] : 0;
};

/** Nhịp thở nhẹ */
export const useBob = (amp = 3, speed = 0.12) => Math.sin(useCurrentFrame() * speed) * amp;

/** Camera "punch-in": zoom nhẹ suốt cảnh để không bao giờ đứng yên */
export const Punch: React.FC<{ from?: number; to?: number; dur: number; cx?: number; cy?: number; children: React.ReactNode }> = ({
  from = 1,
  to = 1.06,
  dur,
  cx = W / 2,
  cy = H / 2,
  children,
}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [from, to], { extrapolateRight: "clamp" });
  return <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

/** Phụ đề kiểu YouTube — thay cho voice-over trong bản demo */
export const Subtitle: React.FC<{ text: string; highlight?: string }> = ({ text, highlight }) => {
  const p = useIn(0, 20);
  const parts = highlight ? text.split(highlight) : [text];
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 46 }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 44,
          color: "#fff",
          WebkitTextStroke: "9px #14121C",
          paintOrder: "stroke fill",
          textShadow: "0 4px 0 rgba(0,0,0,0.35)",
          maxWidth: 1400,
          textAlign: "center",
          lineHeight: 1.25,
          transform: `translateY(${(1 - p) * 30}px)`,
          opacity: p,
        }}
      >
        {parts.length === 2 ? (
          <>
            {parts[0]}
            <span style={{ color: C.storeYellow }}>{highlight}</span>
            {parts[1]}
          </>
        ) : (
          text
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Bộ đếm năm góc màn hình (thiết bị lặp lại của kênh) */
export const YearTag: React.FC<{ year: string; light?: boolean }> = ({ year, light }) => {
  const p = useIn(4);
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", padding: 48 }}>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 800,
          fontSize: 44,
          color: light ? C.ink : "#fff",
          background: light ? "#fff" : C.red,
          border: `5px solid ${C.ink}`,
          borderRadius: 12,
          padding: "4px 20px",
          transform: `scale(${p}) rotate(${(1 - p) * -10}deg)`,
        }}
      >
        {year}
      </div>
    </AbsoluteFill>
  );
};

/** Nhân vật phụ chibi (cùng phong cách với YOU, không cà vạt) */
export const Extra: React.FC<{ x: number; y: number; s?: number; shirt?: string; bob?: number; walk?: number; hair?: boolean; glasses?: boolean; hairColor?: string; mood?: "calm" | "angry" | "happy" | "panic"; cross?: boolean; talk?: boolean; gesture?: "explain" | "wave" | "point" }> = ({
  x,
  y,
  s = 1,
  shirt = "#8D99AE",
  bob = 0,
  walk = 0,
  hair = false,
  glasses = false,
  hairColor = "#5A3B2A",
  mood = "calm",
  cross = false,
  talk = false,
  gesture,
}) => {
  const sw = Math.sin(walk) * 14;
  const fr0 = useCurrentFrame();
  const g1 = Math.sin(fr0 * 0.35) * 22;
  const g2 = Math.sin(fr0 * 0.35 + 2) * 22;
  const wv = Math.sin(fr0 * 0.6) * 22;
  // khoanh tay: cẳng tay vắt ngang ngực, tay phải nằm trên
  // cử chỉ tay: khoanh tay > giải thích / vẫy / chỉ > tay buông (đung đưa khi đi)
  const hL: [number, number] = cross ? [40, -128] : gesture === "explain" ? [-44, -150 + g1] : [-64 + sw, -102];
  const hR: [number, number] = cross ? [-40, -144] : gesture === "explain" ? [44, -150 + g2] : gesture === "wave" ? [92 + wv, -300] : gesture === "point" ? [150, -200] : [64 - sw, -102];
  const armL = cross ? "M-48,-180 Q-80,-116 40,-128" : gesture === "explain" ? `M-48,-180 Q-96,-130 ${hL[0]},${hL[1]}` : `M-48,-180 Q${-72 + sw},-140 ${-64 + sw},-104`;
  const armR = cross ? "M48,-180 Q80,-124 -40,-144" : gesture ? `M48,-180 Q${gesture === "explain" ? 96 : 116},${gesture === "wave" ? -210 : -150} ${hR[0]},${hR[1]}` : `M48,-180 Q${72 - sw},-140 ${64 - sw},-104`;
  const tp = talk ? talkOpen(fr0) : 0;
  const fr = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s * 0.8})`}>
      <ellipse cx={0} cy={4} rx={80} ry={12} fill="#000" opacity={0.15} />
      <path d={`M-18,-90 L${-22 - sw},-8`} stroke="#3D3A50" strokeWidth={26} strokeLinecap="round" />
      <path d={`M18,-90 L${22 + sw},-8`} stroke="#2E2B3F" strokeWidth={26} strokeLinecap="round" />
      <ellipse cx={-24 - sw} cy={-4} rx={26} ry={11} fill={C.ink} />
      <ellipse cx={24 + sw} cy={-4} rx={26} ry={11} fill={C.ink} />
      <path d="M-52,-200 Q-62,-120 -44,-84 L44,-84 Q62,-120 52,-200 Q0,-216 -52,-200 Z" fill={shirt} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
      <path d="M14,-206 Q50,-200 52,-200 Q62,-120 44,-84 L20,-84 Z" fill="#000" opacity={0.12} />
      <path d={armL} stroke={C.ink} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={armL} stroke={shirt} strokeWidth={16} fill="none" strokeLinecap="round" />
      <circle cx={hL[0]} cy={hL[1]} r={14} fill="#FFE6CC" stroke={C.ink} strokeWidth={5} />
      <path d={armR} stroke={C.ink} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={armR} stroke={shirt} strokeWidth={16} fill="none" strokeLinecap="round" />
      <circle cx={hR[0]} cy={hR[1]} r={14} fill="#FFE6CC" stroke={C.ink} strokeWidth={5} />
      <ellipse cx={0} cy={-286} rx={92} ry={86} fill="#FFE6CC" stroke={C.ink} strokeWidth={7} />
      <path d="M-92,-300 Q-96,-372 0,-376 Q96,-372 92,-300 Q60,-340 0,-336 Q-60,-340 -92,-300 Z" fill={hair ? hairColor : "#3A2E2A"} stroke={C.ink} strokeWidth={5} />
      {hair && <path d="M-92,-300 Q-110,-240 -84,-200 L-70,-290 Z" fill={hairColor} stroke={C.ink} strokeWidth={5} />}
      {mood === "angry" && <ellipse cx={0} cy={-270} rx={80} ry={60} fill="#FF4D4D" opacity={0.25} />}
      {mood === "happy" ? (
        <g stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round">
          <path d="M-44,-280 Q-30,-298 -16,-280" />
          <path d="M16,-280 Q30,-298 44,-280" />
        </g>
      ) : (
        <g>
          <ellipse cx={-30} cy={-282} rx={mood === "panic" ? 14 : 10} ry={mood === "panic" ? 18 : 14} fill={mood === "panic" ? "#fff" : C.ink} stroke={C.ink} strokeWidth={mood === "panic" ? 5 : 0} />
          <ellipse cx={30} cy={-282} rx={mood === "panic" ? 14 : 10} ry={mood === "panic" ? 18 : 14} fill={mood === "panic" ? "#fff" : C.ink} stroke={C.ink} strokeWidth={mood === "panic" ? 5 : 0} />
          {mood === "panic" ? (
            <g fill={C.ink}>
              <circle cx={-30} cy={-280} r={5} />
              <circle cx={30} cy={-280} r={5} />
            </g>
          ) : (
            <g fill="#fff">
              <circle cx={-27} cy={-287} r={3.5} />
              <circle cx={33} cy={-287} r={3.5} />
            </g>
          )}
        </g>
      )}
      {mood === "angry" && (
        <g>
          <path d="M-54,-316 L-12,-300 M54,-316 L12,-300" stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
          {[-1, 1].map((d) => {
            const t = (fr * 2 + (d + 1) * 12) % 30;
            return <path key={d} d={`M${d * 70},${-370 - t} q${d * 14},-14 0,-28 q${-d * 14},-14 0,-28`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - t / 30} />;
          })}
        </g>
      )}
      {mood === "panic" && <path d="M70,-320 q10,18 0,26 q-10,-8 0,-26 Z" fill="#7EC8E8" stroke={C.ink} strokeWidth={3} />}
      {glasses && (
        <g fill="none" stroke={C.ink} strokeWidth={5}>
          <circle cx={-30} cy={-282} r={22} />
          <circle cx={30} cy={-282} r={22} />
          <line x1={-8} y1={-284} x2={8} y2={-284} />
        </g>
      )}
      {tp > 0.2 && <ellipse cx={0} cy={-240} rx={15} ry={5 + 14 * tp} fill="#7A1E2B" stroke={C.ink} strokeWidth={5} />}
      {tp <= 0.2 && mood === "calm" && <path d="M-14,-244 Q0,-234 14,-244" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {tp <= 0.2 && mood === "angry" && <path d="M-22,-236 Q0,-252 22,-236" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />}
      {tp <= 0.2 && mood === "happy" && <path d="M-28,-250 Q0,-250 28,-250 Q24,-216 0,-214 Q-24,-216 -28,-250 Z" fill="#7A1E2B" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />}
      {tp <= 0.2 && mood === "panic" && <ellipse cx={0} cy={-238} rx={12} ry={16} fill="#7A1E2B" stroke={C.ink} strokeWidth={5} />}
    </g>
  );
};

/** Phong bì đỏ chung chung (không dùng logo thật) */
export const Envelope: React.FC<{ x: number; y: number; r?: number; s?: number; color?: string }> = ({ x, y, r = 0, s = 1, color = C.envelope }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-55} width={180} height={110} rx={10} fill={color} stroke={C.ink} strokeWidth={6} />
    <path d="M-90,-50 L0,15 L90,-50" stroke={C.ink} strokeWidth={6} fill="none" strokeLinejoin="round" />
    <circle cx={0} cy={22} r={14} fill="#fff" stroke={C.ink} strokeWidth={4} />
  </g>
);
