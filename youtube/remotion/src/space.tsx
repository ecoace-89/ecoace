/**
 * KHÔNG GIAN 2.5D — máy quay phối cảnh thật, giống "3D layer + camera" của After Effects.
 *
 * Thế giới tính bằng px:  x → phải · y → XUỐNG (sàn ở y = 0, vật phía trên có y âm) · z → về phía người xem.
 * Máy quay: vị trí `pos`, điểm nhìn `look`, `fov` (độ, theo chiều ngang), `roll` (độ).
 * Lớp:  <Plane> tường / sàn / biển (xoay rx, ry, rz) · <Box> hộp 6 mặt (bàn, kệ, toà nhà)
 *       <Cutout> nhân vật / đạo cụ cắt giấy, luôn quay mặt về máy; nhận góc nhìn tương đối để chọn view.
 * Máy quay: useCam3(keys) — keyframe nối bằng spline mượt (Catmull-Rom) + một easing chung;
 *           orbitKeys() sinh keyframe xoay vòng quanh một điểm. 12 góc máy chuẩn: skill hot-seat-video (reference.md).
 *
 * LUẬT VÀNG (Chromium sắp thứ tự sai nếu vi phạm):
 *  1. Các lớp KHÔNG được cắt xuyên qua nhau — chỉ chạm mép hoặc tách hẳn. Sàn y = 0 · thảm y = −1 · bóng y = −2 · Cutout đáy y = −3.
 *  2. Nội dung SVG luôn bị cắt gọn trong khung lớp (overflow hidden) — vẽ tràn ra ngoài = cắt xuyên lớp khác.
 *  3. Vật dựa tường: cách tường ≥ 2 px. Cửa mở / vật xoay: quay quanh mép chạm, không quét qua lớp khác.
 */
import React, { createContext, useContext } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EASE } from "./camera";
import { H, W } from "./theme";

export type V3 = [number, number, number];
export type Cam3 = { pos: V3; look: V3; fov?: number; roll?: number };
export type Cam3Key = [frame: number, cam: Cam3];

const DEG = 180 / Math.PI;
const RAD = Math.PI / 180;

/** Tiêu cự (px) theo góc nhìn ngang. */
export const focal = (fov: number) => W / 2 / Math.tan((fov * RAD) / 2);

/** Góc quay của máy (độ): yaw 0 = nhìn về −z, dương = quay phải · pitch dương = ngước lên. */
export const camAngles = (c: Cam3) => {
  const dx = c.look[0] - c.pos[0];
  const dy = c.look[1] - c.pos[1];
  const dz = c.look[2] - c.pos[2];
  return { yaw: Math.atan2(dx, -dz) * DEG, pitch: Math.atan2(-dy, Math.hypot(dx, dz)) * DEG };
};

type Ctx = { cam: Cam3; yaw: number; pitch: number; P: number };
const SpaceCtx = createContext<Ctx>({ cam: { pos: [0, -400, 1200], look: [0, -400, 0] }, yaw: 0, pitch: 0, P: focal(45) });
export const useSpace = () => useContext(SpaceCtx);

/** Sân khấu 3D. Mọi <Plane>/<Box>/<Cutout> đặt bên trong. */
export const Space: React.FC<{ cam: Cam3; bg?: string; children: React.ReactNode }> = ({ cam, bg = "#000", children }) => {
  const fov = cam.fov ?? 45;
  const P = focal(fov);
  const { yaw, pitch } = camAngles(cam);
  const [x, y, z] = cam.pos;
  return (
    <AbsoluteFill style={{ backgroundColor: bg, perspective: `${P}px`, perspectiveOrigin: "50% 50%", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: W / 2,
          top: H / 2,
          width: 0,
          height: 0,
          transformStyle: "preserve-3d",
          transform: `translateZ(${P}px) rotateZ(${cam.roll ?? 0}deg) rotateX(${pitch}deg) rotateY(${yaw}deg) translate3d(${-x}px, ${-y}px, ${-z}px)`,
        }}
      >
        <SpaceCtx.Provider value={{ cam, yaw, pitch, P }}>{children}</SpaceCtx.Provider>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Mặt phẳng w×h. `at` = vị trí điểm neo (anchor, tỉ lệ theo w,h; mặc định giữa-đáy) trong thế giới.
 * Không xoay: mặt hướng về +z (tường sau). rx = 90: nằm ngang (sàn; mép trên SVG = phía xa).
 * ry = 90: tường trái (mặt hướng +x) · ry = −90: tường phải. Nội dung là SVG toạ độ 0..w × 0..h.
 */
export const Plane: React.FC<{
  at: V3;
  w: number;
  h: number;
  anchor?: [number, number];
  rx?: number;
  ry?: number;
  rz?: number;
  fill?: string;
  blur?: number;
  opacity?: number;
  children?: React.ReactNode;
}> = ({ at, w, h, anchor = [0.5, 1], rx = 0, ry = 0, rz = 0, fill, blur = 0, opacity = 1, children }) => {
  const [ax, ay] = [anchor[0] * w, anchor[1] * h];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: w,
        height: h,
        opacity,
        transformOrigin: `${ax}px ${ay}px`,
        transform: `translate3d(${at[0] - ax}px, ${at[1] - ay}px, ${at[2]}px) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg)`,
      }}
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "hidden", filter: blur ? `blur(${blur}px)` : undefined }}>
        {fill && <rect width={w} height={h} fill={fill} />}
        {children}
      </svg>
    </div>
  );
};

/** Bóng tiếp đất (elip mờ nằm trên sàn) — giúp vật "đứng" trong không gian. */
export const Shadow: React.FC<{ at: V3; rx: number; rz?: number; opacity?: number }> = ({ at, rx, rz, opacity = 0.22 }) => {
  const rzz = rz ?? rx * 0.45;
  return (
    <Plane at={[at[0], at[1] - 2, at[2]]} w={rx * 2} h={rzz * 2} anchor={[0.5, 0.5]} rx={90}>
      <defs>
        <radialGradient id="shd">
          <stop offset="0%" stopColor="#000" stopOpacity={opacity} />
          <stop offset="70%" stopColor="#000" stopOpacity={opacity * 0.6} />
          <stop offset="100%" stopColor="#000" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={rx} cy={rzz} rx={rx} ry={rzz} fill="url(#shd)" />
    </Plane>
  );
};

/**
 * Hộp 6 mặt (bàn, kệ, toà nhà…). `at` = tâm đáy. ry xoay quanh trục đứng.
 * faces: nội dung SVG riêng cho mặt trước / trên (tuỳ chọn). Màu các mặt tự đậm nhạt theo hướng.
 */
export const Box: React.FC<{
  at: V3;
  w: number;
  h: number;
  d: number;
  color: string;
  top?: string;
  side?: string;
  ry?: number;
  back?: string;
  front?: React.ReactNode;
  backArt?: React.ReactNode;
  topArt?: React.ReactNode;
  line?: string;
}> = ({ at, w, h, d, color, top, side, back, ry = 0, front, backArt, topArt, line = "#1F1D2B" }) => {
  const sideC = side ?? shade(color, -0.18);
  const topC = top ?? shade(color, 0.12);
  const edge = (ww: number, hh: number) => <rect x={2} y={2} width={ww - 4} height={hh - 4} fill="none" stroke={line} strokeWidth={5} />;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 0,
        height: 0,
        transformStyle: "preserve-3d",
        transform: `translate3d(${at[0]}px, ${at[1]}px, ${at[2]}px) rotateY(${ry}deg)`,
      }}
    >
      {/* trước / sau */}
      <Plane at={[0, 0, d / 2]} w={w} h={h} fill={color}>
        {front}
        {edge(w, h)}
      </Plane>
      <Plane at={[0, 0, -d / 2]} w={w} h={h} ry={180} fill={back ?? sideC}>
        {backArt}
        {edge(w, h)}
      </Plane>
      {/* trái / phải */}
      <Plane at={[-w / 2, 0, 0]} w={d} h={h} ry={-90} fill={sideC}>
        {edge(d, h)}
      </Plane>
      <Plane at={[w / 2, 0, 0]} w={d} h={h} ry={90} fill={sideC}>
        {edge(d, h)}
      </Plane>
      {/* mặt trên */}
      <Plane at={[0, -h, 0]} w={w} h={d} anchor={[0.5, 0.5]} rx={90} fill={topC}>
        {topArt}
        {edge(w, d)}
      </Plane>
    </div>
  );
};

/**
 * Nhân vật / đạo cụ cắt giấy, đứng tại `at` (chân chạm sàn), luôn quay mặt về máy quay.
 * `facing` = hướng nhân vật đang nhìn trong thế giới (độ; 0 = về +z phía người xem, 90 = về +x).
 * children nhận `rel`: góc giữa hướng nhân vật và hướng tới máy (0 = nhìn thẳng máy, 90 = quay sang phải màn hình,
 * −90 = sang trái, ±180 = quay lưng) → chọn view front / threeQuarter / profile / back.
 * Nội dung SVG vẽ quanh gốc (0,0) = điểm chân; khung w×h đủ chứa nhân vật.
 */
export const Cutout: React.FC<{
  at: V3;
  w?: number;
  h?: number;
  facing?: number;
  maxTilt?: number;
  blur?: number;
  children: (rel: number) => React.ReactNode;
}> = ({ at, w = 600, h = 800, facing = 0, maxTilt = 30, blur = 0, children }) => {
  const { cam } = useSpace();
  const dx = cam.pos[0] - at[0];
  const dz = cam.pos[2] - at[2];
  const toCam = Math.atan2(dx, dz) * DEG; // hướng từ vật tới máy (0 = +z)
  // nghiêng nhẹ về phía máy khi máy ở cao, để nhìn từ trên không bị "mỏng như tờ giấy"
  const elev = Math.atan2(at[1] - 300 - cam.pos[1], Math.hypot(dx, dz)) * DEG;
  const rx = clampN(elev * 0.6, -maxTilt, maxTilt);
  let rel = facing - toCam;
  rel = ((((rel + 180) % 360) + 360) % 360) - 180;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: w,
        height: h,
        transformOrigin: `${w / 2}px ${h}px`,
        transform: `translate3d(${at[0] - w / 2}px, ${at[1] - 3 - h}px, ${at[2]}px) rotateY(${toCam}deg) rotateX(${rx}deg)`,
      }}
    >
      <svg width={w} height={h} viewBox={`${-w / 2} ${-h + 4} ${w} ${h}`} style={{ display: "block", overflow: "hidden", filter: blur ? `blur(${blur}px)` : undefined }}>
        {children(rel)}
      </svg>
    </div>
  );
};

/** Chọn view của YOU V2 theo góc tương đối (front / threeQuarter / profile, flip = quay sang trái màn hình). */
export const viewFor = (rel: number): { view: "front" | "threeQuarter" | "profile" | "back"; flip: boolean } => {
  const a = Math.abs(rel);
  const flip = rel < 0;
  if (a < 22) return { view: "front", flip };
  if (a < 62) return { view: "threeQuarter", flip };
  if (a < 125) return { view: "profile", flip };
  return { view: "back", flip };
};

/* ---------- Máy quay ---------- */
const cr = (p0: number, p1: number, p2: number, p3: number, t: number) =>
  0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
const crV = (a: V3, b: V3, c: V3, d: V3, t: number): V3 => [cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t), cr(a[2], b[2], c[2], d[2], t)];

/**
 * Máy quay theo keyframe: vị trí + điểm nhìn đi qua các key bằng spline mượt (không khựng ở key giữa).
 * ease: easing chung cho cả đường bay (mặc định smooth: tăng tốc đầu, hãm cuối).
 */
export const cam3At = (keys: Cam3Key[], f: number, ease: (t: number) => number = EASE.smooth): Cam3 => {
  const f0 = keys[0][0];
  const f1 = keys[keys.length - 1][0];
  if (keys.length === 1 || f <= f0) return keys[0][1];
  if (f >= f1) return keys[keys.length - 1][1];
  const g = f0 + ease((f - f0) / (f1 - f0)) * (f1 - f0);
  let i = 1;
  while (i < keys.length - 1 && g > keys[i][0]) i++;
  const t = (g - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]);
  const k = (j: number) => keys[Math.max(0, Math.min(keys.length - 1, j))][1];
  const a = k(i - 2);
  const b = k(i - 1);
  const c = k(i);
  const d = k(i + 1);
  const lerp = (u: number, v: number) => u + (v - u) * t;
  return {
    pos: crV(a.pos, b.pos, c.pos, d.pos, t),
    look: crV(a.look, b.look, c.look, d.look, t),
    fov: lerp(b.fov ?? 45, c.fov ?? 45),
    roll: lerp(b.roll ?? 0, c.roll ?? 0),
  };
};
export const useCam3 = (keys: Cam3Key[], ease?: (t: number) => number) => cam3At(keys, useCurrentFrame(), ease);

/** Keyframe xoay vòng quanh `center` (bán kính r, độ cao y), từ góc a0 tới a1 (độ; 0 = phía +z, 90 = phía +x). */
export const orbitKeys = (center: V3, r: number, y: number, a0: number, a1: number, f0: number, f1: number, fov = 45, steps = 8): Cam3Key[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const a = (a0 + (a1 - a0) * t) * RAD;
    return [f0 + (f1 - f0) * t, { pos: [center[0] + Math.sin(a) * r, y, center[2] + Math.cos(a) * r] as V3, look: center, fov }];
  });

/**
 * Đi bộ theo các điểm trên sàn [x, z] với tốc độ `speed` px/frame, xuất phát ở frame `start`.
 * Trả về vị trí, hướng mặt (độ, như Cutout.facing), quãng đường (cho walkPhase) và còn đang đi hay không.
 * `settle`: hướng mặt khi đã dừng (mặc định giữ hướng đoạn cuối).
 */
export const walkPath = (pts: [number, number][], speed: number, start: number, f: number, settle?: number) => {
  const segs = pts.slice(1).map((p, i) => {
    const [x0, z0] = pts[i];
    return { x0, z0, dx: p[0] - x0, dz: p[1] - z0, len: Math.hypot(p[0] - x0, p[1] - z0) };
  });
  const total = segs.reduce((a, g) => a + g.len, 0);
  const dist = clampN((f - start) * speed, 0, total);
  let rest = dist;
  for (const g of segs) {
    if (rest <= g.len || g === segs[segs.length - 1]) {
      const t = g.len ? Math.min(1, rest / g.len) : 1;
      const moving = dist > 0 && dist < total;
      const facing = Math.atan2(g.dx, g.dz) * DEG;
      return { x: g.x0 + g.dx * t, z: g.z0 + g.dz * t, facing: !moving && dist >= total && settle !== undefined ? settle : facing, dist, moving };
    }
    rest -= g.len;
  }
  return { x: pts[0][0], z: pts[0][1], facing: 0, dist: 0, moving: false };
};

/* ---------- tiện ích ---------- */
const clampN = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** Làm đậm (k < 0) / sáng (k > 0) một màu hex. */
export const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s: number) => {
    const v = (n >> s) & 255;
    return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  };
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
};
export const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const tween = (f: number, f0: number, f1: number, ease = EASE.smooth) => interpolate(f, [f0, f1], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
