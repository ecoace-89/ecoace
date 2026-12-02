import React, { createContext, useContext } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./theme";

/** Trạng thái máy quay: (x,y) = điểm của "thế giới" nằm giữa màn hình */
export type CamState = { x: number; y: number; z: number; r?: number };
/** Keyframe: [frame, trạng thái, easing tới keyframe này] */
export type CamKey = [number, CamState, ((t: number) => number)?];

const CamCtx = createContext<CamState>({ x: W / 2, y: H / 2, z: 1, r: 0 });

export const EASE = {
  smooth: Easing.bezier(0.45, 0, 0.55, 1),
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  crash: Easing.bezier(0.05, 0.9, 0.1, 1),
  linear: (t: number) => t,
};

const sample = (keys: CamKey[], f: number): CamState => {
  if (f <= keys[0][0]) return { r: 0, ...keys[0][1] };
  for (let i = 1; i < keys.length; i++) {
    const [f1, s1, ease] = keys[i];
    const [f0, s0] = keys[i - 1];
    if (f <= f1) {
      const t = interpolate(f, [f0, f1], [0, 1], { easing: ease ?? EASE.smooth });
      const lerp = (a: number, b: number) => a + (b - a) * t;
      return { x: lerp(s0.x, s1.x), y: lerp(s0.y, s1.y), z: lerp(s0.z, s1.z), r: lerp(s0.r ?? 0, s1.r ?? 0) };
    }
  }
  return { r: 0, ...keys[keys.length - 1][1] };
};

/** Rung máy: trả về độ lệch giảm dần sau frame `at` */
export const useShake = (at: number, power = 18, dur = 12) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > dur) return { dx: 0, dy: 0 };
  const k = 1 - f / dur;
  return { dx: Math.sin(f * 2.1) * power * k, dy: Math.cos(f * 2.9) * power * k };
};

/** Máy quay ảo. Bọc các <Layer> bên trong. */
export const Camera: React.FC<{ keys: CamKey[]; shake?: { dx: number; dy: number }; children: React.ReactNode }> = ({
  keys,
  shake = { dx: 0, dy: 0 },
  children,
}) => {
  const f = useCurrentFrame();
  const s = sample(keys, f);
  return <CamCtx.Provider value={{ ...s, x: s.x + shake.dx, y: s.y + shake.dy }}>{children}</CamCtx.Provider>;
};

/**
 * Lớp parallax. depth = 1: di chuyển cùng máy quay (tiền cảnh chính);
 * depth < 1: lớp xa (trời, mây, skyline) di chuyển chậm hơn; depth > 1: tiền cảnh sát ống kính.
 */
export const Layer: React.FC<{ depth?: number; children: React.ReactNode }> = ({ depth = 1, children }) => {
  const c = useContext(CamCtx);
  const z = 1 + (c.z - 1) * depth;
  const x = c.x * depth + (W / 2) * (1 - depth);
  const y = c.y * depth + (H / 2) * (1 - depth);
  return <g transform={`translate(${W / 2} ${H / 2}) rotate(${c.r ?? 0}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
};
