import React from 'react';

interface EcoAceLogoProps {
  variant?: 'full-horizontal' | 'full-stacked' | 'icon-only' | 'wordmark';
  theme?: 'light' | 'dark'; // 'light' means for light bg (dark Ace text), 'dark' means for dark bg (white Ace text)
  className?: string;
  iconSize?: number | string;
}

export const EcoAceLogo: React.FC<EcoAceLogoProps> = ({
  variant = 'full-horizontal',
  theme = 'light',
  className = '',
  iconSize = 38,
}) => {
  const ecoColor = theme === 'dark' ? '#c9f45b' : '#00A852';
  const aceColor = theme === 'dark' ? '#ffffff' : '#0B5832';
  const leafGreen = '#00A852';
  const leafShade = '#008C42';
  const crossbarGreen = theme === 'dark' ? '#10b965' : '#009E49';

  // The Leaf 'A' Monogram Icon
  const IconMark = (
    <svg
      viewBox="0 0 200 200"
      className="flex-shrink-0 transition-transform duration-300"
      style={{ width: iconSize, height: iconSize }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="EcoAce Monogram"
    >
      {/* Left Leaf Body */}
      <path
        d="M 100 25
           C 85 45, 42 75, 36 150
           C 40 120, 60 70, 100 25 Z"
        fill={leafShade}
      />
      <path
        d="M 100 25
           C 78 50, 36 85, 36 150
           C 45 105, 75 55, 100 25 Z"
        fill={leafGreen}
      />
      {/* Left Leaf White Vein Slit */}
      <path
        d="M 44 142
           C 52 110, 70 68, 86 46"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Right Leaf Body */}
      <path
        d="M 100 25
           C 115 45, 158 75, 164 150
           C 160 120, 140 70, 100 25 Z"
        fill={leafShade}
      />
      <path
        d="M 100 25
           C 122 50, 164 85, 164 150
           C 155 105, 125 55, 100 25 Z"
        fill={leafGreen}
      />
      {/* Right Leaf White Vein Slit */}
      <path
        d="M 156 142
           C 148 110, 130 68, 114 46"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Central Leaf Arch / 'A' Crossbar */}
      <path
        d="M 64 135
           C 80 115, 102 102, 132 112
           C 112 106, 92 112, 74 135 Z"
        fill={crossbarGreen}
      />
    </svg>
  );

  if (variant === 'icon-only') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{IconMark}</div>;
  }

  if (variant === 'wordmark') {
    return (
      <span className={`font-black tracking-tight leading-none ${className}`}>
        <span style={{ color: ecoColor }}>Eco</span>
        <span style={{ color: aceColor }}>Ace</span>
      </span>
    );
  }

  if (variant === 'full-stacked') {
    return (
      <div className={`flex flex-col items-center justify-center text-center ${className}`}>
        {IconMark}
        <div className="mt-2 font-black tracking-tight leading-none text-2xl sm:text-3xl">
          <span style={{ color: ecoColor }}>Eco</span>
          <span style={{ color: aceColor }}>Ace</span>
        </div>
      </div>
    );
  }

  // Default: full-horizontal (Icon on left, wordmark on right)
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {IconMark}
      <div className="flex flex-col justify-center leading-none">
        <span className="text-2xl font-black tracking-tight leading-none">
          <span style={{ color: ecoColor }}>Eco</span>
          <span style={{ color: aceColor }}>Ace</span>
        </span>
        <span
          className={`text-[10px] font-bold tracking-widest uppercase mt-1 ${
            theme === 'dark' ? 'text-[#bed7cc]' : 'text-[#4c665d]'
          }`}
        >
          Giải đấu Pickleball
        </span>
      </div>
    </div>
  );
};
