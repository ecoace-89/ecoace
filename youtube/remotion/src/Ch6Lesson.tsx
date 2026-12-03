import { VO } from "./vo/timing";
/**
 * CHƯƠNG 6 · THE LESSON (kịch bản cảnh 65–70) — 12 cảnh, 1290 frame (~43s @30fps)
 * Nhịp: YOU ngồi một mình trong văn phòng trống lúc hoàng hôn → hai cánh cửa: FUTURE hé sáng, YOU bước vào PAST
 *       → dồn nhanh: radar thấy mối đe doạ → phong bì xanh cất cánh → vương miện → giật mình, vương miện rơi, mất màu
 *       → phòng họp 2007, ghế trống chờ BẠN → 🪑 HOT SEAT #3 (KEEP SPENDING / CASH OUT) → khung bình luận
 *       → teaser tập sau (1975, kỹ sư cầm máy ảnh số đầu tiên, kệ phim đổ như domino) → ghế đỏ + tên kênh.
 * Tên công ty thật chỉ có trong phụ đề; trên hình không có logo/kiểu chữ thương hiệu.
 */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, EASE, Layer, useShake } from "./camera";
import { Envelope, Extra, useBlink, YearTag } from "./kit";
import { C, FONT } from "./theme";
import { FilmLook, rnd, Sky, Skyline, Storefront } from "./world";
import { BLUE, ChapterCard, Crown, MONO, Pill, Rays, Rewind } from "./overlays";
import { HotSeat } from "./HotSeat";
import { Board } from "./character/Cast";
import { RedChair } from "./character/Chair";
import { CH6_SFX } from "./Sfx";
import { chapterFrames, ChapterTrack, clamp, Line, Me, overlay, Seat, Svg } from "./stage";

/* ======================= ĐẠO CỤ ======================= */

/** Cánh cửa nhìn chính diện có phối cảnh. `hinge` = bản lề trái/phải, `open` 0 (đóng) → 1 (mở hẳn) */
const Door: React.FC<{ x: number; label: string; tag: string; glow: string; open: number; hinge: "left" | "right"; leaf: string; children?: React.ReactNode }> = ({ x, label, tag, glow, open, hinge, leaf, children }) => {
  const w = 260;
  const top = 300;
  const bot = 820;
  const xl = x - w / 2;
  const xr = x + w / 2;
  const a = open * Math.PI * 0.45;
  const c = Math.cos(a);
  const d = 34 * Math.sin(a);
  const pts =
    hinge === "left"
      ? `${xl},${top} ${xl + w * c},${top - d} ${xl + w * c},${bot + d} ${xl},${bot}`
      : `${xr},${top} ${xr - w * c},${top - d} ${xr - w * c},${bot + d} ${xr},${bot}`;
  const kx = hinge === "left" ? xl + w * c - 30 * c : xr - w * c + 30 * c;
  return (
    <g>
      <rect x={xl - 22} y={top - 22} width={w + 44} height={bot - top + 22} rx={6} fill="#3A3448" stroke={C.ink} strokeWidth={8} />
      <rect x={xl} y={top} width={w} height={bot - top} fill={glow} />
      {children}
      {open < 0.999 && (
        <g>
          <polygon points={pts} fill={leaf} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
          {c > 0.2 && <circle cx={kx} cy={(top + bot) / 2} r={9 * c} fill={C.storeYellow} stroke={C.ink} strokeWidth={3} />}
        </g>
      )}
      <rect x={x - 130} y={top - 100} width={260} height={64} rx={10} fill={tag} stroke={C.ink} strokeWidth={6} />
      <text x={x} y={top - 52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">
        {label}
      </text>
    </g>
  );
};

/** Máy ảnh số nguyên mẫu (hộp to, ống kính, khe băng cassette) — gốc = tâm */
const ProtoCam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-95} y={-62} width={190} height={124} rx={12} fill="#8D93A0" stroke={C.ink} strokeWidth={7} />
    <rect x={-80} y={-50} width={70} height={36} rx={4} fill="#5C616D" stroke={C.ink} strokeWidth={4} />
    <rect x={-74} y={-44} width={58} height={24} rx={3} fill="#2A2235" />
    <circle cx={-56} cy={-32} r={6} fill="#8D93A0" />
    <circle cx={-34} cy={-32} r={6} fill="#8D93A0" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={-70 + i * 22} cy={22} r={7} fill={["#E63946", "#F4A261", "#2A9D8F"][i]} stroke={C.ink} strokeWidth={3} />
    ))}
    <rect x={20} y={-80} width={60} height={20} rx={4} fill="#5C616D" stroke={C.ink} strokeWidth={5} />
    <circle cx={40} cy={4} r={46} fill="#3A3F4B" stroke={C.ink} strokeWidth={7} />
    <circle cx={40} cy={4} r={28} fill="#1B1E28" stroke="#6B7080" strokeWidth={4} />
    <circle cx={30} cy={-6} r={8} fill="#fff" opacity={0.6} />
    <path d="M-95,40 C-130,60 -120,100 -150,110" stroke={C.ink} strokeWidth={5} fill="none" />
  </g>
);

/** Hộp phim chung chung (không thương hiệu) */
const FILM_COLORS = ["#2A9D8F", "#6C4AB6", "#E76F51", "#3D5A80"];
const FilmBox: React.FC<{ i: number }> = ({ i }) => (
  <g>
    <rect x={-60} y={-90} width={60} height={90} rx={4} fill={FILM_COLORS[i % 4]} stroke={C.ink} strokeWidth={5} />
    <rect x={-60} y={-60} width={60} height={22} fill="#fff" opacity={0.85} />
    <text x={-30} y={-44} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill={C.ink}>
      FILM
    </text>
  </g>
);

/** Logo kênh (HTML) — tên kênh của chính mình */
const ChannelTitle = overlay(({ at }: { at: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = spring({ frame: f - at, fps, config: { damping: 12 } });
  const sub = interpolate(f, [at + 12, at + 24], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 140, color: "#fff", letterSpacing: 6, transform: `scale(${t})`, textShadow: "0 8px 0 #1F1D2B" }}>
        THE <span style={{ color: C.red }}>HOT SEAT</span>
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 42, color: "#ddd", opacity: sub }}>You're in charge. Don't blow it.</div>
    </AbsoluteFill>
  );
});

/* ======================= 12 CẢNH ======================= */

// H01 · Hoàng hôn, văn phòng trống đồ đạc đã đóng thùng: YOU ngồi lại ghế đỏ, nhìn ra cửa sổ
const H01 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 1000, y: 560, z: 1.0 }], [120, { x: 1130, y: 590, z: 1.14 }, EASE.smooth]]}>
        <Layer depth={0.9}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#3B3350" />
          <defs>
            <linearGradient id="h01sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6B4A8E" />
              <stop offset="0.7" stopColor="#F49B6C" />
              <stop offset="1" stopColor="#FFD28A" />
            </linearGradient>
          </defs>
          <rect x={1350} y={130} width={600} height={580} fill="url(#h01sky)" />
          <circle cx={1660} cy={600} r={70} fill="#FFE2A0" opacity={0.9} />
          <Skyline x0={1350} x1={1950} base={712} seed={52} scale={0.45} tone="#4A3560" />
          <rect x={1350} y={130} width={600} height={580} fill="none" stroke={C.ink} strokeWidth={14} />
          <line x1={1650} y1={130} x2={1650} y2={710} stroke={C.ink} strokeWidth={10} />
          <line x1={1350} y1={420} x2={1950} y2={420} stroke={C.ink} strokeWidth={10} />
          {/* nắng xiên vào phòng */}
          <polygon points="1350,140 1350,710 920,1200 400,1200" fill="#FFC98A" opacity={0.14} />
          {/* vệt sáng trên tường: chỗ treo tranh cũ đã gỡ */}
          <rect x={560} y={240} width={240} height={170} fill="#463D5E" stroke="#2E2840" strokeWidth={4} />
        </Layer>
        <Layer>
          <rect x={-800} y={880} width={3600} height={700} fill="#2A2438" />
          {/* thùng các-tông đã đóng gói */}
          {[
            [180, 960, 1],
            [400, 960, 0.9],
            [290, 820, 0.85],
          ].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <rect x={-110} y={-140} width={220} height={140} fill="#B98B5E" stroke={C.ink} strokeWidth={6} />
              <rect x={-20} y={-140} width={40} height={140} fill="#D9B88A" opacity={0.7} />
              <text x={0} y={-56} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={C.ink}>
                ARCHIVE
              </text>
            </g>
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <circle key={i} cx={700 + rnd(i, 3) * 600 + Math.sin(f * 0.04 + i) * 18} cy={300 + rnd(i, 4) * 600 - f * 0.5} r={3} fill="#FFE2A0" opacity={0.5} />
          ))}
          <Seat x={1255} y={930} s={0.92} heat={0} pose="seatForward" blink={useBlink(14)} face={{ brow: "worried", eyes: "halfLid", mouth: "flat", look: 1 }} />
        </Layer>
      </Camera>
      <ChapterCard num={6} title="THE LESSON" at={10} out={95} />
      <FilmLook tone="warm" vignette={0.55} />
    </Svg>
  );
};

// H02 · Hai cánh cửa: FUTURE hé sáng, PAST ấm cũ — YOU ngắm tương lai rồi quay lưng, bước vào PAST, cửa sập
const SLAM = 102;
const H02 = () => {
  const f = useCurrentFrame();
  const shake = useShake(SLAM, 10, 10);
  const futOpen = f < 80 ? interpolate(f, [0, 40], [0.3, 0.42], clamp) : interpolate(f, [80, 112], [0.42, 0], { ...clamp, easing: EASE.in });
  const pastOpen = f < SLAM - 6 ? 0.85 : interpolate(f, [SLAM - 6, SLAM], [0.85, 0], { ...clamp, easing: EASE.in });
  const turned = f >= 40;
  const walk = interpolate(f, [48, 96], [0, 1], clamp);
  const youX = 960 - 400 * walk;
  const youY = 905 - 75 * walk - (walk > 0 && walk < 1 ? Math.abs(Math.sin(f * 0.5)) * 12 : 0);
  const youS = 0.75 - 0.13 * walk;
  const fade = interpolate(f, [88, 98], [1, 0], clamp);
  const light = futOpen / 0.42;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.02 }], [120, { x: 900, y: 560, z: 1.1 }, EASE.smooth]]} shake={shake}>
        <Layer>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#15131F" />
          <rect x={-800} y={820} width={3600} height={700} fill="#211E2E" />
          {/* ánh sáng tương lai đổ xuống sàn */}
          <polygon points={`1240,820 1480,820 ${1700 + 300 * light},1200 ${1000 - 200 * light},1200`} fill="#BFE9FF" opacity={0.22 * light} />
          <Door x={560} label="PAST" tag="#9C6B3C" glow="#E3B574" open={pastOpen} hinge="left" leaf="#7A4E2D">
            <g opacity={0.55}>
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={470 + (i % 2) * 70} y={640 + Math.floor(i / 2) * 60} width={56} height={34} rx={4} fill="#7A4E2D" />
              ))}
              <rect x={490} y={360} width={140} height={44} rx={6} fill="#C9934F" />
            </g>
          </Door>
          <Door x={1360} label="FUTURE" tag={BLUE} glow="#EAF8FF" open={futOpen} hinge="right" leaf="#DCE6F2">
            <g opacity={light}>
              {Array.from({ length: 6 }).map((_, i) => (
                <line key={i} x1={1360} y1={560} x2={1360 + Math.cos(i * 1.05 + f * 0.02) * 200} y2={560 + Math.sin(i * 1.05 + f * 0.02) * 260} stroke="#9FD9FF" strokeWidth={14} opacity={0.4} />
              ))}
              <Envelope x={1300} y={460 + Math.sin(f * 0.1) * 10} s={0.5} r={-8} color={BLUE} />
            </g>
          </Door>
          <g opacity={fade}>
            <Me
              x={youX}
              y={youY}
              s={youS}
              view="profile"
              flip={turned}
              blink={useBlink(5)}
              face={turned ? { brow: "worried", eyes: "halfLid", mouth: "frown", symbols: ["sweat"] } : { brow: "raised", eyes: "wide", mouth: "o", look: 1 }}
            />
          </g>
        </Layer>
      </Camera>
      <FilmLook tone="night" vignette={0.55} />
    </Svg>
  );
};

// H03 · "You saw the threat." — radar bắt được phong bì đỏ, YOU chỉ tay
const H03 = () => {
  const f = useCurrentFrame();
  const sweep = -120 + f * 7;
  const seen = f >= 12;
  const blink = seen && Math.floor(f / 4) % 2 === 0;
  const cx = 800;
  const cy = 520;
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.0 }], [54, { x: 940, y: 540, z: 1.1 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#0E1A16" />
        </Layer>
        <Layer>
          <circle cx={cx} cy={cy} r={350} fill="#103322" stroke={C.ink} strokeWidth={12} />
          {[100, 200, 300].map((r) => (
            <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#2F8F5B" strokeWidth={4} />
          ))}
          <line x1={cx - 340} y1={cy} x2={cx + 340} y2={cy} stroke="#2F8F5B" strokeWidth={3} />
          <line x1={cx} y1={cy - 340} x2={cx} y2={cy + 340} stroke="#2F8F5B" strokeWidth={3} />
          <path d={`M${cx},${cy} L${cx + Math.cos((sweep * Math.PI) / 180) * 340},${cy + Math.sin((sweep * Math.PI) / 180) * 340} A340,340 0 0 0 ${cx + Math.cos(((sweep - 40) * Math.PI) / 180) * 340},${cy + Math.sin(((sweep - 40) * Math.PI) / 180) * 340} Z`} fill="#4CFF9A" opacity={0.25} />
          {seen && <circle cx={960} cy={400} r={30 + ((f - 12) % 14) * 4} fill="none" stroke={C.red} strokeWidth={6} opacity={1 - ((f - 12) % 14) / 14} />}
          <g opacity={seen ? 1 : 0.15}>
            <Envelope x={960} y={400} s={0.55} r={-10} />
          </g>
          <text x={cx} y={cy + 300} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill="#4CFF9A">
            RADAR
          </text>
          <Me x={1530} y={1010} s={0.85} view="threeQuarter" flip pose="point" blink={useBlink(3)} face={{ brow: "raised", eyes: "wide", mouth: "o", symbols: ["sweat"] }} />
        </Layer>
      </Camera>
      {blink && <Pill text="THREAT DETECTED" x={800} y={110} at={12} bg={C.red} size={54} rot={-2} />}
      <FilmLook tone="night" vignette={0.5} />
    </Svg>
  );
};

// H04 · "You built the answer." — phong bì xanh cất cánh từ cửa hàng (callback Ch3)
const H04 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.08 }], [54, { x: 1000, y: 520, z: 1.0 }, EASE.smooth]]}>
        <Layer depth={0.2}>
          <Sky x={-1500} y={-1500} w={5000} h={3200} id="h04" />
        </Layer>
        <Layer>
          <rect x={-800} y={860} width={3600} height={700} fill="#B8B6C6" />
          <g transform="translate(0 120)">
            <Storefront x={760} lit i={2} />
          </g>
          {Array.from({ length: 10 }).map((_, i) => {
            const t = (f - 4 - i * 3) / 30;
            if (t < 0) return null;
            const x = 980 + t * (700 + i * 50);
            const y = 800 - t * (900 + (i % 3) * 120) + t * t * 160;
            return <Envelope key={i} x={x} y={y} s={0.55} r={-20 + t * 30} color={BLUE} />;
          })}
          <Me x={460} y={1010} s={0.85} view="threeQuarter" pose="armsCrossed" blink={useBlink(8)} face={{ brow: "smug", eyes: "happy", mouth: "grin", symbols: ["sparkle"] }} />
        </Layer>
      </Camera>
      <Pill text="ONLINE + STORES" x={1300} y={130} at={14} bg={BLUE} size={56} rot={-3} />
      <FilmLook tone="warm" />
    </Svg>
  );
};

// H05 · "You were winning." — vương miện rơi xuống đầu YOU (callback Ch3 E14)
const WinSet: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => (
  <g>
    <rect x={-800} y={-600} width={3600} height={2400} fill="#F6C445" />
    <Rays cx={960} cy={450} op={0.3} rot={f * 0.8} color="#FFFBE6" />
    <rect x={-800} y={995} width={3600} height={500} fill="#C98E1C" />
    {children}
  </g>
);
const H05 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: f - 2, fps, config: { damping: 11 } });
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 520, z: 1.25 }], [54, { x: 960, y: 520, z: 1.35 }, EASE.smooth]]}>
        <Layer>
          <WinSet f={f}>
            {Array.from({ length: 30 }).map((_, i) => (
              <rect key={i} x={rnd(i, 21) * 1920 + Math.sin(f * 0.2 + i) * 20} y={-80 + ((f * (6 + rnd(i, 22) * 6) + rnd(i, 23) * 900) % 1150)} width={14} height={24} fill={["#E63946", "#2F6FD6", "#fff", "#3BA55C"][i % 4]} transform={`rotate(${f * 8 + i * 40} ${rnd(i, 21) * 1920} 400)`} />
            ))}
            <Me x={960} y={1010} s={0.95} pose="fistPump" blink={useBlink(2)} face={{ brow: "smug", eyes: "happy", mouth: "grin", symbols: ["blush", "sparkle"] }} />
            <Crown x={968} y={-200 + drop * 640} s={0.85} />
          </WinSet>
        </Layer>
      </Camera>
      <FilmLook tone="punch" />
    </Svg>
  );
};

// H06 · "And then you flinched." — bóng hội đồng ập tới, YOU giật mình, vương miện văng xuống sàn lăn mất; màu rút cạn
const JOLT = 8;
const H06 = () => {
  const f = useCurrentFrame();
  const shake = useShake(JOLT, 22, 14);
  const jolted = f >= JOLT;
  const t = f - JOLT - 2;
  let crown: [number, number, number] = [968, 440, 0];
  if (t > 0) {
    const land = 34;
    if (t < land) crown = [968 + t * 10, 440 - t * 22 + t * t * 1.15, t * 14];
    else {
      const u = t - land;
      crown = [968 + land * 10 + u * 7, 1000 - Math.abs(Math.sin(u * 0.45)) * 50 * Math.exp(-u * 0.12), land * 14 + u * 9];
    }
  }
  const slide = interpolate(f, [JOLT, JOLT + 10], [0, 1], { ...clamp, easing: EASE.out });
  const gray = interpolate(f, [36, 66], [0, 0.9], clamp);
  return (
    <AbsoluteFill style={{ filter: `grayscale(${gray})` }}>
      <Svg>
        <Camera keys={[[0, { x: 960, y: 520, z: 1.35 }], [JOLT, { x: 960, y: 520, z: 1.35 }], [JOLT + 4, { x: 960, y: 560, z: 1.5 }, EASE.crash], [78, { x: 1060, y: 600, z: 1.12 }, EASE.smooth]]} shake={shake}>
          <Layer>
            <WinSet f={f}>
              {jolted && <rect x={-800} y={-600} width={3600} height={2400} fill="#3A1620" opacity={0.45 * slide} />}
              {jolted && (
                <g opacity={0.92}>
                  <g transform={`translate(${-200 + 420 * slide} 1100)`}>
                    <Board s={1.5} angry shade="#3A3848" />
                  </g>
                  <g transform={`translate(${2120 - 420 * slide} 1100)`}>
                    <Board s={1.5} angry shade="#34323F" prop="glasses" />
                  </g>
                </g>
              )}
              <Me
                x={jolted ? 940 : 960}
                y={1010}
                s={0.95}
                tilt={jolted ? -8 : 0}
                pose={jolted ? "shrug" : "fistPump"}
                blink={useBlink(4)}
                face={jolted ? { brow: "worried", eyes: "squint", mouth: "wavy", symbols: ["fear", "sweat"] } : { brow: "smug", eyes: "happy", mouth: "grin", symbols: ["blush"] }}
              />
              <g transform={`rotate(${crown[2]} ${crown[0]} ${crown[1]})`}>
                <Crown x={crown[0]} y={crown[1]} s={0.85} />
              </g>
            </WinSet>
          </Layer>
        </Camera>
        {f >= JOLT && f < JOLT + 3 && <AbsoluteFill style={{ backgroundColor: "#fff", opacity: 0.85 }} />}
        <FilmLook tone="punch" vignette={0.5} />
      </Svg>
    </AbsoluteFill>
  );
};

// H07 · Phòng họp 2007: hội đồng ngồi quanh bàn, chiếc ghế đỏ ở giữa trống — chỗ của BẠN
const H07 = () => {
  const f = useCurrentFrame();
  const light = interpolate(f, [0, 16], [0.3, 1], clamp);
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.0 }], [135, { x: 960, y: 600, z: 1.3 }, EASE.smooth]]}>
        <Layer depth={0.7}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#5A3E36" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={-200 + i * 360} y={-200} width={300} height={1100} fill="#644539" stroke="#4A3029" strokeWidth={6} />
          ))}
        </Layer>
        <Layer>
          <polygon points="900,-200 1020,-200 1200,820 720,820" fill="#FFF3C4" opacity={0.16 * light} />
          {[340, 620, 1300, 1580].map((x, i) => (
            <g key={i} transform={`translate(${x} ${1000 + Math.sin(f * 0.08 + i) * 3})`}>
              <Board s={0.85} shade={["#7C828E", "#8D93A0", "#9AA0AC", "#6E7480"][i]} prop={i === 1 ? "glasses" : i === 2 ? "clipboard" : "none"} talk={(i === 0 && f > 20 && f < 42) || (i === 3 && f > 34 && f < 58)} />
            </g>
          ))}
          <g transform="translate(960 830) scale(0.72)">
            <RedChair heat={1} frame={f} />
          </g>
          <ellipse cx={960} cy={812} rx={240} ry={30} fill="#FFF3C4" opacity={0.25 * light} />
          <rect x={160} y={800} width={1600} height={46} rx={12} fill="#7A4E2D" stroke={C.ink} strokeWidth={8} />
          <rect x={200} y={842} width={1520} height={400} fill="#6A4126" stroke={C.ink} strokeWidth={8} />
          {/* thẻ tên trên bàn */}
          <g transform="translate(960 800)">
            <polygon points="-90,0 90,0 76,-70 -76,-70" fill="#FFFDF6" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
            <text x={0} y={-22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={C.red}>
              YOU
            </text>
          </g>
          {[400, 680, 1240, 1520].map((x, i) => (
            <rect key={i} x={x - 50} y={786} width={100} height={14} rx={3} fill="#F4F1E8" stroke={C.ink} strokeWidth={3} />
          ))}
        </Layer>
      </Camera>
      <Pill text="BOARD VOTE" x={960} y={130} at={30} bg={C.ink} size={54} rot={-2} />
      <YearTag year="2007" />
      <FilmLook tone="warm" vignette={0.5} />
    </Svg>
  );
};

// H08 · 🪑 HOT SEAT #3: KEEP SPENDING hay CASH OUT?
const H08 = () => (
  <HotSeat
    question="YOUR 2007 BOARD VOTE?"
    options={[
      { label: "KEEP SPENDING", sub: "BET ON ONLINE", color: BLUE },
      { label: "CASH OUT", sub: "PROFIT NOW", color: C.green },
    ]}
    dur={165}
    heat={[2, 3]}
  />
);

// H09 · "Tell me in the comments." — khung bình luận chung chung, phiếu bầu bay lên; YOU chỉ tay về phía khung
const VOTES = ["KEEP SPENDING", "CASH OUT", "CASH OUT", "KEEP SPENDING"];
const H09 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const typed = "Add a comment…".slice(0, Math.max(0, Math.floor((f - 4) / 2)));
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 540, z: 1.04 }], [90, { x: 1000, y: 540, z: 1.0 }, EASE.smooth]]}>
        <Layer depth={0.8}>
          <rect x={-800} y={-600} width={3600} height={2400} fill="#F4EBDD" />
          {Array.from({ length: 60 }).map((_, i) => (
            <circle key={i} cx={(i % 12) * 170 + 40} cy={Math.floor(i / 12) * 220 + 60} r={5} fill="#E4D6C0" />
          ))}
        </Layer>
        <Layer>
          <rect x={820} y={130} width={960} height={760} rx={30} fill="#fff" stroke={C.ink} strokeWidth={8} />
          <text x={870} y={205} fontFamily={MONO} fontWeight={800} fontSize={40} fill={C.ink}>
            COMMENTS
          </text>
          <circle cx={895} cy={275} r={26} fill={C.red} stroke={C.ink} strokeWidth={4} />
          <rect x={940} y={250} width={790} height={52} rx={26} fill="#F1EEE8" stroke="#C9C2B0" strokeWidth={3} />
          <text x={966} y={286} fontFamily={FONT} fontWeight={600} fontSize={28} fill="#8D8BA0">
            {typed}
            {Math.floor(f / 8) % 2 === 0 ? "|" : ""}
          </text>
          {VOTES.map((v, i) => {
            const p = spring({ frame: f - 16 - i * 12, fps, config: { damping: 13 } });
            const y = 350 + i * 130;
            const col = v === "CASH OUT" ? C.green : BLUE;
            return (
              <g key={i} transform={`translate(0 ${(1 - p) * 160})`} opacity={Math.min(1, p * 1.4)}>
                <circle cx={895} cy={y + 40} r={30} fill={["#F4A261", "#90BE6D", "#CDB4DB", "#A8DADC"][i]} stroke={C.ink} strokeWidth={4} />
                <rect x={945} y={y + 8} width={180} height={16} rx={8} fill="#C9C2B0" />
                <rect x={945} y={y + 66} width={420 - i * 40} height={14} rx={7} fill="#E4DED2" />
                <rect x={945} y={y + 30} width={v.length * 21 + 40} height={30} rx={15} fill={col} stroke={C.ink} strokeWidth={3} />
                <text x={965} y={y + 53} fontFamily={FONT} fontWeight={900} fontSize={22} fill="#fff">
                  {v}
                </text>
              </g>
            );
          })}
          <Me x={460} y={1010} s={0.95} view="threeQuarter" pose="point" pose2="shrug" mix={interpolate(f, [50, 60], [0, 0.6], clamp)} blink={useBlink(6)} face={{ brow: "skeptical", eyes: "normal", mouth: "smirk", look: 0.6 }} />
        </Layer>
      </Camera>
      <FilmLook tone="warm" vignette={0.3} />
    </Svg>
  );
};

// H10 · Teaser tập sau: tua về 1975 — YOU (trang phục 1975) đứng giữa văn phòng gỗ, kệ phim sau lưng, tự tin
const OfficeSeventies: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-800} y={-600} width={3600} height={2400} fill="#8B5A2B" />
    {Array.from({ length: 30 }).map((_, i) => (
      <rect key={i} x={-600 + i * 120} y={-600} width={8} height={2000} fill="#6E4420" />
    ))}
    <rect x={-800} y={880} width={3600} height={700} fill="#C46A2A" />
    {Array.from({ length: 20 }).map((_, i) => (
      <line key={i} x1={-600 + i * 180} y1={880} x2={-760 + i * 180} y2={1500} stroke="#A9561F" strokeWidth={8} />
    ))}
    <circle cx={1650} cy={240} r={60} fill="#F2E2C4" stroke={C.ink} strokeWidth={6} />
    <line x1={1650} y1={240} x2={1650} y2={200} stroke={C.ink} strokeWidth={5} />
    <line x1={1650} y1={240} x2={1650 + Math.cos(f * 0.05) * 30} y2={240 + Math.sin(f * 0.05) * 30} stroke={C.ink} strokeWidth={4} />
  </g>
);
const Shelf: React.FC<{ x: number; y: number; n: number; topple?: number }> = ({ x, y, n, topple = -1 }) => (
  <g>
    {[0, 1, 2].map((row) => (
      <g key={row}>
        <rect x={x - 20} y={y + row * 150} width={n * 72 + 40} height={18} fill="#5A3A20" stroke={C.ink} strokeWidth={5} />
        {Array.from({ length: n }).map((_, k) => {
          const delay = row * 6 + k * 3;
          const a = topple < 0 ? 0 : interpolate(topple - delay, [0, 6], [0, 72], { ...clamp, easing: EASE.in });
          const bx = x + 70 + k * 72;
          return (
            <g key={k} transform={`translate(${bx} ${y + row * 150}) rotate(${a})`}>
              <FilmBox i={k + row} />
            </g>
          );
        })}
      </g>
    ))}
  </g>
);
const H10 = () => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Camera keys={[[0, { x: 960, y: 560, z: 1.12 }], [105, { x: 920, y: 560, z: 1.0 }, EASE.smooth]]}>
        <Layer depth={0.8}>
          <OfficeSeventies f={f} />
        </Layer>
        <Layer>
          <Shelf x={1080} y={360} n={8} />
          <rect x={200} y={760} width={520} height={40} rx={8} fill="#6E4420" stroke={C.ink} strokeWidth={7} />
          <rect x={230} y={800} width={460} height={200} fill="#5A3A20" stroke={C.ink} strokeWidth={7} />
          {/* điện thoại quay số */}
          <g transform="translate(330 760)">
            <rect x={-60} y={-56} width={120} height={56} rx={16} fill="#E63946" stroke={C.ink} strokeWidth={5} />
            <circle cx={0} cy={-28} r={20} fill="#F2E2C4" stroke={C.ink} strokeWidth={4} />
            <path d="M-70,-62 Q0,-96 70,-62" stroke={C.ink} strokeWidth={16} fill="none" strokeLinecap="round" />
          </g>
          <Me x={860} y={1010} s={0.95} era="1975" view="threeQuarter" pose="armsCrossed" blink={useBlink(9)} face={{ brow: "smug", eyes: "halfLid", mouth: "smirk" }} />
        </Layer>
      </Camera>
      <Pill text="NEXT TIME ON THE HOT SEAT" x={960} y={130} at={30} bg={C.red} size={52} rot={-2} />
      <YearTag year="1975" />
      <FilmLook tone="warm" vignette={0.45} />
      <Rewind from={2010} to={1975} dur={26} />
    </Svg>
  );
};

// H11 · Kỹ sư hào hứng giơ máy ảnh số đầu tiên → đèn flash → máy lia sang YOU hoảng hốt, kệ phim đổ như domino
const FLASH = 44;
const H11 = () => {
  const f = useCurrentFrame();
  const shake = useShake(70, 12, 30);
  const whip = f >= FLASH + 2 && f < FLASH + 12;
  const fear = interpolate(f, [58, 66], [0, 1], clamp);
  const shadow = interpolate(f, [60, 150], [0.5, 2.3], { ...clamp, easing: EASE.smooth });
  return (
    <Svg>
      <Camera keys={[[0, { x: 600, y: 640, z: 1.3 }], [FLASH, { x: 640, y: 630, z: 1.36 }, EASE.smooth], [FLASH + 12, { x: 1420, y: 560, z: 1.3 }, EASE.crash], [150, { x: 1440, y: 600, z: 1.5 }, EASE.smooth]]} shake={shake}>
        <Layer depth={0.8}>
          <OfficeSeventies f={f} />
          {f > 56 && (
            <g transform={`translate(1450 420) scale(${shadow})`} opacity={0.32}>
              <rect x={-95} y={-62} width={190} height={124} rx={12} fill="#000" />
              <circle cx={40} cy={4} r={46} fill="#000" />
              <rect x={20} y={-80} width={60} height={20} fill="#000" />
            </g>
          )}
        </Layer>
        <Layer>
          {/* bàn thí nghiệm */}
          <rect x={60} y={720} width={760} height={36} rx={6} fill="#9AA0AC" stroke={C.ink} strokeWidth={7} />
          <rect x={90} y={756} width={700} height={200} fill="#6B7080" stroke={C.ink} strokeWidth={7} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${140 + i * 60},720 l0,-60 a14,14 0 0 1 28,0 l0,60`} fill={["#E76F51", "#2A9D8F", "#F4A261"][i]} stroke={C.ink} strokeWidth={4} opacity={0.9} />
          ))}
          <Extra x={540} y={960} s={1.3} shirt="#F2F2F2" glasses hair hairColor="#4A3426" mood="happy" gesture="explain" talk={f > 6 && f < 40} />
          <ProtoCam x={540} y={818 + Math.sin(f * 0.35) * 8} s={0.9} />
          {f >= FLASH && f < FLASH + 6 && (
            <g transform={`translate(${540 + 36} ${822})`}>
              <circle r={60 + (f - FLASH) * 40} fill="#fff" opacity={0.8 - (f - FLASH) * 0.12} />
              <path d="M0,-90 L16,-16 L90,0 L16,16 L0,90 L-16,16 L-90,0 L-16,-16 Z" fill="#fff" />
            </g>
          )}
          <Shelf x={1080} y={300} n={8} topple={f - 72} />
          <Me
            x={1450}
            y={1010}
            s={0.95}
            era="1975"
            pose="stand"
            pose2="shrug"
            mix={fear}
            tilt={fear * -4}
            blink={useBlink(7)}
            face={fear > 0 ? { brow: "worried", eyes: "wide", mouth: f > 90 ? "wavy" : "o", symbols: ["fear", "sweat"], pupil: 0.6 } : { brow: "neutral", eyes: "normal", mouth: "flat" }}
          />
        </Layer>
      </Camera>
      {whip && (
        <AbsoluteFill>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} style={{ position: "absolute", left: 0, top: 60 + i * 100, width: "100%", height: 8, background: "rgba(255,255,255,0.5)" }} />
          ))}
        </AbsoluteFill>
      )}
      {f >= FLASH && f < FLASH + 8 && <AbsoluteFill style={{ backgroundColor: "#fff", opacity: interpolate(f, [FLASH, FLASH + 8], [0.9, 0], clamp) }} />}
      <YearTag year="1975" />
      <FilmLook tone="warm" vignette={0.5} />
    </Svg>
  );
};

// H12 · Ghế đỏ dưới đèn rọi, YOU ngả lưng tự tin + tên kênh — "See you in the hot seat."
const H12 = () => {
  const f = useCurrentFrame();
  const light = interpolate(f, [0, 14], [0, 1], clamp);
  return (
    <Svg bg="#0B0A12">
      <Camera keys={[[0, { x: 960, y: 600, z: 0.95 }], [165, { x: 960, y: 640, z: 1.12 }, EASE.smooth]]}>
        <Layer>
          <defs>
            <radialGradient id="h12spot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF3C4" stopOpacity={0.9 * light} />
              <stop offset="100%" stopColor="#FFF3C4" stopOpacity={0} />
            </radialGradient>
          </defs>
          <polygon points="840,-200 1080,-200 1360,980 560,980" fill="#FFF3C4" opacity={0.13 * light} />
          {Array.from({ length: 20 }).map((_, i) => (
            <circle key={i} cx={720 + rnd(i, 4) * 480 + Math.sin(f * 0.03 + i) * 20} cy={100 + rnd(i, 5) * 800 - f * 0.4} r={2 + rnd(i, 6) * 3} fill="#FFF3C4" opacity={0.5 * light} />
          ))}
          <ellipse cx={960} cy={980} rx={440} ry={70} fill="url(#h12spot)" />
          <Seat x={960} y={980} s={0.72} heat={1} pose="seatLeanBack" blink={useBlink(11)} face={f > 96 && f < 112 ? { brow: "smug", eyes: "happy", mouth: "grin", symbols: ["sparkle"] } : { brow: "smug", eyes: "halfLid", mouth: "smirk" }} />
        </Layer>
      </Camera>
      <ChannelTitle at={18} />
      <FilmLook tone="night" vignette={0.6} />
    </Svg>
  );
};

/* ======================= DÒNG THỜI GIAN ======================= */

const SHOTS: [React.FC, number][] = [
  [H01, 120],
  [H02, 120],
  [H03, 54],
  [H04, 54],
  [H05, 54],
  [H06, 78],
  [H07, 135],
  [H08, 165],
  [H09, 90],
  [H10, 105],
  [H11, 150],
  [H12, 165],
];

const LINES: Line[] = [
  [8, 112, "So, did saying no to Netflix kill Blockbuster?", "kill Blockbuster"],
  [120, 150, "No.", "No."],
  [150, 236, "Saying no to its own future did.", "its own future"],
  [240, 292, "You saw the threat.", "saw the threat"],
  [294, 346, "You built the answer.", "built the answer"],
  [348, 400, "You were winning.", "winning"],
  [402, 476, "And then you flinched.", "flinched"],
  [480, 612, "So, be honest. If you were on that board in 2007…", "on that board"],
  [620, 770, "Would you have kept spending? Or cashed out?", "kept spending"],
  [780, 865, "Tell me in the comments.", "comments"],
  [872, 970, "Next time, you're the CEO of Kodak.", "CEO of Kodak"],
  [975, 1040, "And your own engineer just invented", "your own engineer"],
  [1040, 1120, "the thing that will destroy you.", "destroy you"],
  [1135, 1225, "See you in the hot seat.", "hot seat"],
];

export const CH6_FRAMES = chapterFrames(SHOTS, VO.ch6);
export const Ch6Lesson: React.FC = () => <ChapterTrack shots={SHOTS} lines={LINES} sfx={CH6_SFX} vo={VO.ch6} />;
