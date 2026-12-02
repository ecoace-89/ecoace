import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 70 }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 50,
          color: "#fff",
          background: "rgba(20,18,28,0.82)",
          padding: "14px 34px",
          borderRadius: 18,
          maxWidth: 1500,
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

/** Người que phụ (không cà vạt) — dùng cho đám đông, đối tác */
export const Extra: React.FC<{ x: number; y: number; s?: number; shirt?: string; bob?: number; walk?: number; hair?: boolean }> = ({
  x,
  y,
  s = 1,
  shirt = "#8D99AE",
  bob = 0,
  walk = 0,
  hair = false,
}) => {
  const sw = Math.sin(walk) * 18;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <path d={`M-12,-130 L${-24 - sw},0`} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <path d={`M12,-130 L${24 + sw},0`} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <rect x={-38} y={-250} width={76} height={128} rx={30} fill={shirt} stroke={C.ink} strokeWidth={6} />
      <path d={`M-36,-232 L${-60 + sw},-150`} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <path d={`M36,-232 L${60 - sw},-150`} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <circle cx={0} cy={-300} r={56} fill={C.skin} stroke={C.ink} strokeWidth={6} />
      {hair && <path d="M-50,-320 Q0,-380 50,-320 Q0,-340 -50,-320 Z" fill={C.ink} />}
      <ellipse cx={-18} cy={-304} rx={6} ry={9} fill={C.ink} />
      <ellipse cx={18} cy={-304} rx={6} ry={9} fill={C.ink} />
      <path d="M-12,-276 Q0,-268 12,-276" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Phong bì đỏ chung chung (không dùng logo thật) */
export const Envelope: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-55} width={180} height={110} rx={10} fill={C.envelope} stroke={C.ink} strokeWidth={6} />
    <path d="M-90,-50 L0,15 L90,-50" stroke={C.ink} strokeWidth={6} fill="none" strokeLinejoin="round" />
    <circle cx={0} cy={22} r={14} fill="#fff" stroke={C.ink} strokeWidth={4} />
  </g>
);
