import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { You } from "../You";
import { Board, Rival } from "./Cast";
import { HEAT_LABEL, RedChair } from "./Chair";
import { BROWS, EYES, MOUTHS, Symbol } from "./parts";
import { BEATS, BodyPose, Era, ERA_LABEL, Face, View, YouV2 } from "./YouV2";

const BG = "#FBF3E4";
const T: React.FC<{ x: number; y: number; size?: number; w?: number; anchor?: "start" | "middle"; color?: string; children: React.ReactNode }> = ({
  x,
  y,
  size = 30,
  w = 800,
  anchor = "middle",
  color = C.ink,
  children,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={w} fontSize={size} fill={color}>
    {children}
  </text>
);
const Sheet: React.FC<{ title: string; sub: string; children: React.ReactNode; h?: number }> = ({ title, sub, children, h = 1080 }) => (
  <AbsoluteFill style={{ backgroundColor: BG }}>
    <svg width={1920} height={h} viewBox={`0 0 1920 ${h}`}>
      <T x={50} y={74} size={54} w={900} anchor="start">
        {title}
      </T>
      <T x={50} y={116} size={26} w={500} anchor="start" color="#666">
        {sub}
      </T>
      {children}
    </svg>
  </AbsoluteFill>
);

/* 1 · Tỉ lệ V1 vs V2 + trang phục theo thời đại */
export const SheetProportion: React.FC = () => {
  const neutral: Face = { brow: "neutral", eyes: "normal", mouth: "smile" };
  const eras: Era[] = ["1975", "1990", "2000", "2007"];
  const base = 1000;
  return (
    <Sheet title="YOU V2 · Tỉ lệ semi-chibi & trang phục theo thời đại" sub="Cố định: tóc vuốt keo · hình mặt · CÀ VẠT ĐỎ · độ dày nét · màu da   |   Thay đổi: ve áo · tóc mai · vai · kính · đồng hồ">
      {/* thước đơn vị đầu */}
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i}>
          <line x1={60} y1={base - i * 160 * 0.95} x2={700} y2={base - i * 160 * 0.95} stroke="#D9CBB3" strokeWidth={2} strokeDasharray="8 8" />
          <T x={40} y={base - i * 160 * 0.95 + 8} size={20} w={600} color="#B09A7A">
            {i}
          </T>
        </g>
      ))}
      <g transform={`translate(220 ${base})`}>
        <You expression="neutral" scale={1.1} />
      </g>
      <T x={220} y={base + 50} size={28}>
        V1 · chibi ~2 đầu
      </T>
      <g transform={`translate(520 ${base}) scale(0.95)`}>
        <YouV2 face={neutral} />
      </g>
      <T x={520} y={base + 50} size={28}>
        V2 · semi-chibi ~3,4 đầu
      </T>
      <line x1={760} y1={160} x2={760} y2={1060} stroke="#D9CBB3" strokeWidth={4} />
      {eras.map((e, i) => (
        <g key={e}>
          <g transform={`translate(${900 + i * 270} ${base}) scale(0.82)`}>
            <YouV2 face={{ ...neutral, brow: i === 3 ? "smug" : "neutral", mouth: i === 0 ? "grin" : "smile" }} era={e} pose={i === 1 ? "shrug" : "stand"} />
          </g>
          <T x={900 + i * 270} y={base + 50} size={24}>
            {ERA_LABEL[e]}
          </T>
        </g>
      ))}
    </Sheet>
  );
};

/* 2 · 8 nhịp cảm xúc + ghế nóng dần */
export const SheetBeats: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Sheet title="Vòng cảm xúc mỗi tập · 8 tư thế + ghế 'nóng' theo áp lực" sub="Ghế đỏ = chỉ báo căng thẳng: bình tĩnh → áp lực → nóng → bốc cháy">
      {BEATS.map((b, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 250 + col * 470;
        const y = 545 + row * 455;
        return (
          <g key={b.id}>
            <g transform={`translate(${x} ${y}) scale(0.56)`}>
              {b.seated && <RedChair heat={b.heat} frame={f + i * 10} />}
              {!b.seated && b.id === "twist" && (
                <g transform="translate(-260 0) scale(0.7)">
                  <RedChair heat={0} />
                </g>
              )}
              <YouV2 face={b.face} pose={b.pose} frame={f + 12} />
            </g>
            <rect x={x - 200} y={y + 14} width={400} height={44} rx={22} fill={b.heat >= 2 ? C.red : C.ink} />
            <T x={x} y={y + 46} size={26} color="#fff">
              {b.label}
            </T>
          </g>
        );
      })}
    </Sheet>
  );
};

/** Khung cắt chỉ lấy phần đầu */
const HeadCrop: React.FC<{ x: number; y: number; size: number; face: Face; era?: Era; id: string }> = ({ x, y, size, face, era, id }) => {
  const k = size / 230;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={size * 0.12} />
        </clipPath>
      </defs>
      <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={size * 0.12} fill="#FFF8EC" stroke="#E0D2B8" strokeWidth={2} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${x} ${y + 470 * k}) scale(${k})`}>
          <YouV2 face={face} era={era} shadow={false} />
        </g>
      </g>
    </g>
  );
};

/* 3 · Thư viện ghép bộ phận */
export const SheetFaceLib: React.FC = () => {
  const base: Face = { brow: "neutral", eyes: "normal", mouth: "flat" };
  const syms: Symbol[] = ["sweat", "vein", "fear", "sparkle", "blush"];
  const symLabel = ["giọt mồ hôi", "gân trán", "vệt xanh sợ", "lấp lánh", "má hồng*"];
  const row = (label: string, y: number, items: { face: Face; name: string }[]) => (
    <g>
      <T x={50} y={y + 8} size={30} w={900} anchor="start">
        {label}
      </T>
      {items.map((it, i) => (
        <g key={i}>
          <HeadCrop x={330 + i * 200} y={y} size={170} face={it.face} id={`r${y}_${i}`} />
          <T x={330 + i * 200} y={y + 112} size={20} w={600}>
            {it.name}
          </T>
        </g>
      ))}
    </g>
  );
  return (
    <Sheet title="Thư viện ghép · 6 mày × 6 mắt × 8 miệng + ký hiệu manga" sub="Ghép bộ phận → hàng trăm biểu cảm, luôn đồng nhất. *Má hồng chỉ dùng khi xấu hổ / đắc thắng.">
      {row("Mày (6)", 250, BROWS.map((b) => ({ face: { ...base, brow: b }, name: b })))}
      {row("Mắt (6)", 470, EYES.map((e) => ({ face: { ...base, eyes: e }, name: e })))}
      {row("Miệng (8)", 690, MOUTHS.map((m) => ({ face: { ...base, mouth: m }, name: m })))}
      {row("Ký hiệu", 910, syms.map((s, i) => ({ face: { ...base, symbols: [s], brow: s === "vein" ? "angry" : s === "fear" ? "worried" : base.brow }, name: symLabel[i] })))}
    </Sheet>
  );
};

/* 4 · Kiểm tra cỡ thumbnail 120px */
export const SheetThumbTest: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#22202E" }}>
    <svg width={1200} height={230} viewBox="0 0 1200 230">
      <T x={20} y={34} size={22} anchor="start" color="#fff">
        Kiểm tra 120px — đoán cảm xúc trong 1 giây
      </T>
      {BEATS.map((b, i) => (
        <g key={b.id}>
          <HeadCrop x={80 + i * 148} y={120} size={120} face={b.face} id={`t${i}`} />
          <T x={80 + i * 148} y={206} size={15} w={600} color="#ddd">
            {b.label.split("·")[1].trim()}
          </T>
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);

/* 5 · Ghế nóng + dàn nhân vật phụ */
export const SheetChairCast: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Sheet title="Nhân vật thứ hai: THE HOT SEAT · Dàn phụ theo hình khối" sub="YOU = tròn (đồng cảm) · Đối thủ = nhọn, tím/xanh lá · Cố vấn/hội đồng = vuông, xám, chung 1 khuôn mặt">
      {([0, 1, 2, 3] as const).map((h) => (
        <g key={h}>
          <g transform={`translate(${150 + h * 262} 760) scale(0.55)`}>
            <RedChair heat={h} frame={f + h * 9} />
          </g>
          <T x={150 + h * 262} y={810} size={26}>
            {HEAT_LABEL[h]}
          </T>
        </g>
      ))}
      <line x1={1090} y1={160} x2={1090} y2={1060} stroke="#D9CBB3" strokeWidth={4} />
      <g transform="translate(1230 1000) scale(0.72)">
        <YouV2 face={{ brow: "skeptical", eyes: "normal", mouth: "flat", look: 1 }} />
      </g>
      <g transform="translate(1440 1000) scale(0.72)">
        <Rival />
      </g>
      <g transform="translate(1640 1000) scale(0.72)">
        <Board prop="glasses" />
      </g>
      <g transform="translate(1810 1000) scale(0.72)">
        <Board shade="#7C828E" prop="clipboard" />
      </g>
      {[
        [1230, "YOU · tròn"],
        [1440, "Đối thủ · nhọn"],
        [1725, "Hội đồng / cố vấn · vuông"],
      ].map(([x, l]) => (
        <T key={l as string} x={x as number} y={1050} size={24}>
          {l}
        </T>
      ))}
    </Sheet>
  );
};

/* 6 · Turnaround: chính diện · ¾ · nghiêng + biểu cảm ở góc ¾ */
export const SheetTurnaround: React.FC = () => {
  const n: Face = { brow: "neutral", eyes: "normal", mouth: "smile" };
  const views: { v: View; l: string; flip?: boolean }[] = [
    { v: "front", l: "Chính diện" },
    { v: "threeQuarter", l: "¾ phải" },
    { v: "profile", l: "Nghiêng phải" },
    { v: "threeQuarter", l: "¾ trái (lật)", flip: true },
    { v: "profile", l: "Nghiêng trái (lật)", flip: true },
  ];
  const tqFaces: { f: Face; p: BodyPose; l: string; v: View }[] = [
    { f: BEATS[0].face, p: "stand", l: "Tự mãn ¾", v: "threeQuarter" },
    { f: BEATS[2].face, p: "stand", l: "Hoảng ¾", v: "threeQuarter" },
    { f: BEATS[5].face, p: "point", l: "Quát · nghiêng", v: "profile" },
    { f: BEATS[7].face, p: "fistPump", l: "Đắc thắng ¾", v: "threeQuarter" },
  ];
  return (
    <Sheet title="YOU V2 · Turnaround (xoay 5 góc) + biểu cảm góc nghiêng" sub="Giữ cố định ở mọi góc: tóc vuốt keo · cà vạt đỏ · độ dày nét. Góc ¾ dồn mặt về phía trước, góc nghiêng chỉ còn 1 mắt + mũi nhô.">
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={40} y1={600 - i * 92} x2={1880} y2={600 - i * 92} stroke="#E6D9C2" strokeWidth={2} strokeDasharray="6 10" />
      ))}
      {views.map((v, i) => (
        <g key={i}>
          <g transform={`translate(${200 + i * 380} 600) scale(${v.flip ? -0.78 : 0.78} 0.78)`}>
            <YouV2 face={n} view={v.v} />
          </g>
          <T x={200 + i * 380} y={650} size={26}>
            {v.l}
          </T>
        </g>
      ))}
      <line x1={40} y1={690} x2={1880} y2={690} stroke="#D9CBB3" strokeWidth={4} />
      {tqFaces.map((t, i) => (
        <g key={i}>
          <g transform={`translate(${260 + i * 460} 1020) scale(0.6)`}>
            <YouV2 face={t.f} pose={t.p} view={t.v} era={i === 3 ? "2007" : "2000"} frame={12} />
          </g>
          <T x={260 + i * 460} y={1062} size={24}>
            {t.l}
          </T>
        </g>
      ))}
    </Sheet>
  );
};
