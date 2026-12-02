/**
 * DÀN NHÂN VẬT PHỤ — ngôn ngữ hình khối
 *  - YOU: TRÒN (thân thiện, đồng cảm)
 *  - Đối thủ / kẻ cám dỗ: NHỌN, góc cạnh, tím + xanh lá
 *  - Cố vấn / kỹ sư / hội đồng: VUÔNG, xám, dùng chung 1 khuôn mặt (không lấn vai chính)
 * Không vẽ giống người thật — chỉ gợi ý qua trang phục + chú thích.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK, SKIN, talkOpen } from "./parts";

/** Kẻ cám dỗ / đối thủ — đầu kim cương, vai nhọn, cằm nhọn */
export const Rival: React.FC<{ s?: number; smirk?: boolean; tie?: string }> = ({ s = 1, smirk = true, tie = "#3BA55C" }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={2} rx={90} ry={12} fill="#000" opacity={0.18} />
    {/* chân nhọn */}
    <path d="M-26,-200 L-40,-8 L-14,-8 L-6,-200 Z M26,-200 L40,-8 L14,-8 L6,-200 Z" fill="#3A2350" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-40,-8 L-74,-2 L-14,-2 Z M40,-8 L74,-2 L14,-2 Z" fill={INK} />
    {/* thân tam giác ngược */}
    <path d="M-110,-390 L110,-390 L40,-200 L-40,-200 Z" fill="#5B2A86" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M20,-390 L110,-390 L40,-200 L20,-200 Z" fill="#000" opacity={0.18} />
    <path d="M-22,-392 L0,-300 L22,-392 Z" fill="#E8E0F5" stroke={INK} strokeWidth={4} />
    <path d="M-8,-380 L8,-380 L12,-250 L0,-232 L-12,-250 Z" fill={tie} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {/* tay nhọn */}
    <path d="M-104,-384 L-150,-280 L-120,-210" stroke={INK} strokeWidth={26} fill="none" strokeLinejoin="miter" strokeLinecap="round" />
    <path d="M-104,-384 L-150,-280 L-120,-210" stroke="#5B2A86" strokeWidth={15} fill="none" strokeLinejoin="miter" strokeLinecap="round" />
    <path d="M104,-384 L150,-280 L120,-210" stroke={INK} strokeWidth={26} fill="none" strokeLinejoin="miter" strokeLinecap="round" />
    <path d="M104,-384 L150,-280 L120,-210" stroke="#4A2270" strokeWidth={15} fill="none" strokeLinejoin="miter" strokeLinecap="round" />
    {/* đầu kim cương, cằm nhọn */}
    <path d="M0,-560 L78,-480 L44,-400 L0,-380 L-44,-400 L-78,-480 Z" fill="#E9D8C8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M0,-560 L78,-480 L60,-500 L-20,-540 L-78,-480 Z" fill="#2B1A3A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* mày nhọn + mắt hẹp + ria mép */}
    <path d="M-50,-474 L-12,-460 M50,-474 L12,-460" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d="M-40,-448 L-16,-444 M40,-448 L16,-444" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d="M-26,-420 Q-10,-428 0,-420 Q10,-428 26,-420" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    {smirk && <path d="M-14,-404 Q6,-400 20,-414" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
  </g>
);

/** Cố vấn / kỹ sư / hội đồng quản trị — khối vuông, xám, khuôn mặt chung */
export const Board: React.FC<{ s?: number; shade?: string; prop?: "clipboard" | "glasses" | "none" | "hardhat"; grin?: boolean; scream?: boolean; angry?: boolean; talk?: boolean }> = ({ s = 1, shade = "#8D93A0", prop = "none", grin = false, scream = false, angry = false, talk = false }) => {
  const fr = useCurrentFrame();
  const tp = talk ? talkOpen(fr) : 0;
  return (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={2} rx={90} ry={12} fill="#000" opacity={0.18} />
    <rect x={-44} y={-200} width={34} height={192} fill="#5C616D" stroke={INK} strokeWidth={6} />
    <rect x={10} y={-200} width={34} height={192} fill="#4C505B" stroke={INK} strokeWidth={6} />
    <rect x={-56} y={-14} width={50} height={16} rx={4} fill={INK} />
    <rect x={6} y={-14} width={50} height={16} rx={4} fill={INK} />
    <rect x={-92} y={-380} width={184} height={186} rx={12} fill={shade} stroke={INK} strokeWidth={7} />
    <rect x={30} y={-380} width={62} height={186} rx={0} fill="#000" opacity={0.12} />
    <path d="M-18,-382 L0,-330 L18,-382 Z" fill="#fff" stroke={INK} strokeWidth={4} />
    <rect x={-8} y={-352} width={16} height={100} fill="#6B6F7A" stroke={INK} strokeWidth={4} />
    <rect x={-118} y={-372} width={30} height={150} rx={10} fill={shade} stroke={INK} strokeWidth={6} />
    <rect x={88} y={-372} width={30} height={150} rx={10} fill={shade} stroke={INK} strokeWidth={6} />
    {/* đầu vuông + mặt chung */}
    <rect x={-70} y={-540} width={140} height={150} rx={22} fill={angry ? "#F59A8C" : SKIN} stroke={INK} strokeWidth={7} />
    <rect x={-70} y={-540} width={140} height={34} rx={14} fill="#9AA0AC" stroke={INK} strokeWidth={6} />
    <rect x={-36} y={-470} width={14} height={14} fill={INK} />
    <rect x={22} y={-470} width={14} height={14} fill={INK} />
    {scream && (
      <g>
        <rect x={-46} y={-484} width={34} height={34} rx={17} fill="#fff" stroke={INK} strokeWidth={4} />
        <rect x={12} y={-484} width={34} height={34} rx={17} fill="#fff" stroke={INK} strokeWidth={4} />
        <circle cx={-29} cy={-467} r={6} fill={INK} />
        <circle cx={29} cy={-467} r={6} fill={INK} />
        <path d="M-50,-500 L-14,-508 M50,-500 L14,-508" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </g>
    )}
    {angry && (
      <g>
        <path d="M-50,-496 L-14,-480 M50,-496 L14,-480" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        {[-1, 1].map((d) => {
          const t = (fr * 2 + (d + 1) * 10) % 30;
          return <path key={d} d={`M${d * 86},${-556 - t} q${d * 14},-14 0,-28 q${-d * 14},-14 0,-28`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - t / 30} />;
        })}
      </g>
    )}
    {scream ? (
      <ellipse cx={0} cy={-418} rx={22} ry={talk ? 18 + 14 * tp : 30} fill="#7A1E2B" stroke={INK} strokeWidth={5} />
    ) : tp > 0.2 ? (
      <ellipse cx={0} cy={-420} rx={20} ry={4 + 14 * tp} fill="#7A1E2B" stroke={INK} strokeWidth={5} />
    ) : angry ? (
      <path d="M-26,-414 Q0,-438 26,-414" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
    ) : grin ? (
      <path d="M-30,-432 L30,-432 Q26,-402 0,-400 Q-26,-402 -30,-432 Z" fill="#7A1E2B" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    ) : (
      <line x1={-22} y1={-424} x2={22} y2={-424} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    )}
    {prop === "hardhat" && (
      <g>
        <path d="M-74,-530 Q-74,-612 0,-614 Q74,-612 74,-530 Z" fill="#F6C445" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <rect x={-12} y={-612} width={24} height={82} fill="#E0A82E" stroke={INK} strokeWidth={4} />
        <rect x={-92} y={-540} width={184} height={20} rx={8} fill="#F6C445" stroke={INK} strokeWidth={6} />
        {/* cuộn bản vẽ */}
        <g transform="translate(118 -250) rotate(-24)">
          <rect x={-20} y={-90} width={40} height={180} rx={14} fill="#4A7BD0" stroke={INK} strokeWidth={5} />
          <ellipse cx={0} cy={-90} rx={20} ry={8} fill="#BFD6F6" stroke={INK} strokeWidth={4} />
        </g>
      </g>
    )}
    {prop === "glasses" && (
      <g fill="none" stroke={INK} strokeWidth={5}>
        <rect x={-48} y={-480} width={38} height={32} />
        <rect x={10} y={-480} width={38} height={32} />
        <line x1={-10} y1={-464} x2={10} y2={-464} />
      </g>
    )}
    {prop === "clipboard" && (
      <g transform="translate(96 -250) rotate(10)">
        <rect x={-40} y={-56} width={80} height={110} rx={6} fill="#C89B5C" stroke={INK} strokeWidth={5} />
        <rect x={-30} y={-42} width={60} height={86} fill="#fff" />
        {[-28, -12, 4, 20].map((y) => (
          <line key={y} x1={-22} y1={y} x2={22} y2={y} stroke="#999" strokeWidth={4} />
        ))}
      </g>
    )}
  </g>
  );
};
