/**
 * WALKER — nhân vật phụ chibi CÓ KHỚP (hông–gối–cổ chân, vai–khuỷu–tay), xoay 360°.
 * Cùng tỉ lệ, nét và màu với `Extra` (kit.tsx), nên đứng cạnh nhau không lệch phong cách.
 *
 * rel    góc nhìn tương đối (độ): 0 = nhìn thẳng máy · 90 = quay sang phải màn hình · −90 = sang trái · ±180 = quay lưng.
 *        Trong không gian 2.5D lấy từ <Cutout>{(rel) => …}; cảnh 2D thì đặt cố định (vd 90 = đi sang phải).
 * walk   pha bước (radian): tăng 2π sau mỗi chu kỳ 2 bước. Dùng walkPhase(distance) để chân không trượt.
 * stride 0 = đứng yên · 1 = đi bình thường · 1.4 = bước dài/vội.
 * Gốc (0,0) = điểm giữa hai bàn chân trên sàn.
 */
import React from "react";
import { C } from "../theme";

const SKIN = "#FFE6CC";
const RAD = Math.PI / 180;
const LEG = 43; // đùi = cẳng chân
const HIP_Y = 90;
const SHOULDER_Y = 182;

/** Pha bước theo quãng đường đã đi (px thế giới) — bước khớp với tốc độ di chuyển, chân không trượt. */
export const walkPhase = (distance: number, s = 1) => (distance / (300 * s)) * Math.PI * 2;

type Mood = "calm" | "happy" | "smirk" | "surprised";
type Props = {
  rel?: number;
  walk?: number;
  stride?: number;
  s?: number;
  shirt?: string;
  pants?: string;
  hairColor?: string;
  hair?: "short" | "long" | "curly";
  glasses?: boolean;
  mood?: Mood;
  shadow?: boolean;
  /** quay đầu thêm (độ) so với thân, vd nhìn sang bạn đồng hành */
  headTurn?: number;
};

export const Walker: React.FC<Props> = ({
  rel = 0,
  walk = 0,
  stride = 0,
  s = 1,
  shirt = "#8D99AE",
  pants = "#3D3A50",
  hairColor = "#3A2E2A",
  hair = "short",
  glasses = false,
  mood = "calm",
  shadow = true,
  headTurn = 0,
}) => {
  const r = rel * RAD;
  const sr = Math.sin(r);
  const crr = Math.cos(r);
  const back = Math.abs(rel) > 100;
  const bob = 5 * stride * Math.abs(Math.sin(walk));
  // toạ độ "đứng dọc" (f = về phía trước, u = lên trên, l = ngang) → màn hình
  const X = (l: number, f: number) => l * crr + f * sr;
  const Y = (u: number, f: number) => -u + f * crr * 0.12;
  const depth = (l: number, f: number) => -l * sr + f * crr;

  // ---- chân: IK 2 khớp, gối gập về phía trước ----
  const leg = (i: 0 | 1) => {
    const ph = walk + Math.PI * i;
    const l = i === 0 ? -18 : 18;
    const fF = 44 * stride * Math.sin(ph);
    const lift = 20 * stride * Math.max(0, Math.cos(ph));
    const hipU = HIP_Y - bob;
    const ankU = 8 + lift;
    const df = fF;
    const du = ankU - hipU;
    let d = Math.hypot(df, du);
    d = Math.min(d, LEG * 2 - 0.5);
    const th = Math.atan2(du, df);
    const al = Math.acos(Math.min(1, d / (2 * LEG)));
    const kneeF = Math.cos(th + al) * LEG;
    const kneeU = hipU + Math.sin(th + al) * LEG;
    const pts = [
      [X(l, 0), Y(hipU, 0)],
      [X(l, kneeF), Y(kneeU, kneeF)],
      [X(l, fF), Y(ankU, fF)],
    ];
    const footX = X(l, fF + 10);
    const footY = Y(ankU - 4, fF);
    return { pts, footX, footY, dep: depth(l, fF), shade: i === 0 ? pants : shadeHex(pants, -0.18) };
  };
  // ---- tay: đung đưa ngược chân cùng bên, khuỷu hơi gập ra sau ----
  const arm = (i: 0 | 1) => {
    const ph = walk + Math.PI * i;
    const l = i === 0 ? -46 : 46;
    const hl = i === 0 ? -62 : 62;
    const hf = -30 * stride * Math.sin(ph);
    const hu = 104 + 8 * stride * Math.abs(Math.sin(ph)) - bob;
    const su = SHOULDER_Y - bob;
    const ef = hf * 0.45 - 10 * stride;
    const el = (l + hl) / 2 + (i === 0 ? -6 : 6);
    const eu = (su + hu) / 2 + 4;
    return {
      sh: [X(l, 0), Y(su, 0)],
      el: [X(el, ef), Y(eu, ef)],
      ha: [X(hl, hf), Y(hu, hf)],
      dep: depth(l, hf),
    };
  };
  const legs = [leg(0), leg(1)].sort((a, b) => a.dep - b.dep);
  const arms = [arm(0), arm(1)].sort((a, b) => a.dep - b.dep);
  const side = Math.abs(sr) > 0.35; // nhìn nghiêng: tay xa vẽ sau thân

  const drawLeg = (g: ReturnType<typeof leg>, k: number) => (
    <g key={`l${k}`}>
      <path d={`M${g.pts[0][0]},${g.pts[0][1]} L${g.pts[1][0]},${g.pts[1][1]} L${g.pts[2][0]},${g.pts[2][1]}`} stroke={g.shade} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={g.footX} cy={g.footY} rx={16 + 12 * Math.abs(sr)} ry={11} fill={C.ink} />
    </g>
  );
  const drawArm = (a: ReturnType<typeof arm>, k: number) => {
    const d = `M${a.sh[0]},${a.sh[1]} Q${a.el[0]},${a.el[1]} ${a.ha[0]},${a.ha[1]}`;
    return (
      <g key={`a${k}`}>
        <path d={d} stroke={C.ink} strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d={d} stroke={back ? shadeHex(shirt, -0.08) : shirt} strokeWidth={16} fill="none" strokeLinecap="round" />
        <circle cx={a.ha[0]} cy={a.ha[1]} r={14} fill={SKIN} stroke={C.ink} strokeWidth={5} />
      </g>
    );
  };

  // ---- thân: co ngang khi nghiêng, hơi đổ người khi đi ----
  const wF = 0.66 + 0.34 * Math.abs(crr);
  const lean = 4 * stride * sr;
  const torso = (
    <g transform={`translate(0 ${bob}) rotate(${lean} 0 -90) scale(${wF} 1)`}>
      <path d="M-52,-200 Q-62,-120 -44,-84 L44,-84 Q62,-120 52,-200 Q0,-216 -52,-200 Z" fill={back ? shadeHex(shirt, -0.06) : shirt} stroke={C.ink} strokeWidth={7 / wF} strokeLinejoin="round" />
      <path d="M14,-206 Q50,-200 52,-200 Q62,-120 44,-84 L20,-84 Z" fill="#000" fillOpacity={0.12} />
    </g>
  );

  // ---- đầu: nét mặt trượt theo góc quay (giả 3D) ----
  const hr = (rel + headTurn) * RAD;
  const hs = Math.sin(hr);
  const hc = Math.cos(hr);
  const hBack = Math.abs(rel + headTurn) > 100;
  const hx = 0;
  const hy = -286 + bob * 0.8;
  const eyeX = (side0: number) => hs * 46 + side0 * 30 * Math.max(0.35, Math.abs(hc));
  const farEye = Math.abs(hs) > 0.8 ? (hs > 0 ? 1 : -1) : 0; // mắt phía xa (sát sống mũi) bị che khi gần nghiêng hẳn
  const mouthX = hs * 54;
  const eyeY = hy + 4;
  const face = !hBack && (
    <g>
      {[-1, 1].filter((d) => d !== farEye).map((d) => (
        <g key={d}>
          {mood === "happy" ? (
            <path d={`M${eyeX(d) - 13},${eyeY + 2} Q${eyeX(d)},${eyeY - 16} ${eyeX(d) + 13},${eyeY + 2}`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
          ) : mood === "surprised" ? (
            <g>
              <ellipse cx={eyeX(d)} cy={eyeY} rx={13} ry={17} fill="#fff" stroke={C.ink} strokeWidth={5} />
              <circle cx={eyeX(d) + hs * 4} cy={eyeY + 1} r={6} fill={C.ink} />
            </g>
          ) : (
            <g>
              <ellipse cx={eyeX(d)} cy={eyeY} rx={10 * Math.max(0.6, Math.abs(hc))} ry={14} fill={C.ink} />
              <circle cx={eyeX(d) + 3} cy={eyeY - 5} r={3.5} fill="#fff" />
            </g>
          )}
          {glasses && <circle cx={eyeX(d)} cy={eyeY} r={22} fill="none" stroke={C.ink} strokeWidth={5} />}
        </g>
      ))}
      {glasses && farEye === 0 && <line x1={eyeX(-1) + 22} y1={eyeY - 2} x2={eyeX(1) - 22} y2={eyeY - 2} stroke={C.ink} strokeWidth={5} />}
      {glasses && farEye !== 0 && <line x1={eyeX(-farEye) - Math.sign(hs) * 22} y1={eyeY - 2} x2={hx - hs * 34} y2={eyeY - 2} stroke={C.ink} strokeWidth={5} />}
      {mood === "happy" && <path d={`M${mouthX - 26},${hy + 36} Q${mouthX},${hy + 38} ${mouthX + 26},${hy + 36} Q${mouthX + 22},${hy + 66} ${mouthX},${hy + 68} Q${mouthX - 22},${hy + 66} ${mouthX - 26},${hy + 36} Z`} fill="#7A1E2B" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />}
      {mood === "calm" && <path d={`M${mouthX - 14},${hy + 42} Q${mouthX},${hy + 52} ${mouthX + 14},${hy + 42}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {mood === "smirk" && <path d={`M${mouthX - 16},${hy + 46} Q${mouthX + 4},${hy + 52} ${mouthX + 18},${hy + 38}`} stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {mood === "surprised" && <ellipse cx={mouthX} cy={hy + 50} rx={11} ry={14} fill="#7A1E2B" stroke={C.ink} strokeWidth={5} />}
      {/* mũi khi nghiêng */}
      {Math.abs(hs) > 0.55 && <path d={`M${hs > 0 ? 86 : -86},${hy - 6} q${hs > 0 ? 14 : -14},10 0,20`} fill={SKIN} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />}
      {/* tai phía sau gáy khi nghiêng: ở mép đầu (¾) → gần giữa (nghiêng hẳn) */}
      {Math.abs(hs) > 0.3 && <ellipse cx={-Math.sign(hs) * (88 * Math.abs(hc) + 14 * Math.abs(hs))} cy={hy + 4} rx={12} ry={16} fill={shadeHex(SKIN, -0.08)} stroke={C.ink} strokeWidth={5} />}
    </g>
  );
  // tóc: mép trước tóc đi theo khuôn mặt; quay lưng thì tóc phủ gần hết đầu
  const fr = hs * 40;
  const hairShape = hBack ? (
    <path d={`M-92,${hy - 14} Q-96,${hy - 86} 0,${hy - 90} Q96,${hy - 86} 92,${hy - 14} Q86,${hy + 40} 40,${hy + 64} Q0,${hy + 72} -40,${hy + 64} Q-86,${hy + 40} -92,${hy - 14} Z`} fill={hairColor} stroke={C.ink} strokeWidth={5} />
  ) : (
    <path
      d={`M-92,${hy - 14} Q-96,${hy - 86} 0,${hy - 90} Q96,${hy - 86} 92,${hy - 14} Q${60 + fr},${hy - 54} ${fr},${hy - 50} Q${-60 + fr},${hy - 54} -92,${hy - 14} Z`}
      fill={hairColor}
      stroke={C.ink}
      strokeWidth={5}
    />
  );
  const longHair =
    hair === "long" && (
      <path d={`M${hBack ? -92 : -92 + Math.max(0, hs) * 60},${hy - 10} Q${-104},${hy + 60} -80,${hy + 110} L80,${hy + 110} Q104,${hy + 60} ${hBack ? 92 : 92 - Math.max(0, -hs) * 60},${hy - 10} Z`} fill={hairColor} stroke={C.ink} strokeWidth={5} />
    );
  const curls =
    hair === "curly" &&
    [-70, -35, 0, 35, 70].map((x, i) => <circle key={i} cx={x + fr * 0.4} cy={hy - 74 + Math.abs(x) * 0.25} r={24} fill={hairColor} stroke={C.ink} strokeWidth={5} />);

  const head = (
    <g>
      {hBack && [-1, 1].map((d) => <ellipse key={d} cx={d * 88} cy={hy + 6} rx={12} ry={16} fill={shadeHex(SKIN, -0.08)} stroke={C.ink} strokeWidth={5} />)}
      {longHair}
      <ellipse cx={hx} cy={hy} rx={92} ry={86} fill={SKIN} stroke={C.ink} strokeWidth={7} />
      {face}
      {hairShape}
      {curls}
    </g>
  );

  return (
    <g transform={`scale(${s * 0.8})`}>
      {shadow && <ellipse cx={0} cy={4} rx={80} ry={12} fill="#000" fillOpacity={0.15} />}
      {legs.map(drawLeg)}
      {side && drawArm(arms[0], 0)}
      {torso}
      {side ? drawArm(arms[1], 1) : arms.map(drawArm)}
      {head}
    </g>
  );
};

const shadeHex = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1, 7), 16);
  const ch = (sh: number) => {
    const v = (n >> sh) & 255;
    return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  };
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
};
