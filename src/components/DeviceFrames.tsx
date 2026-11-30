import React from 'react';

interface ShotProps {
  src: string;
  alt: string;
  /** Intrinsic pixel size of the screenshot, to reserve space and avoid layout shift. */
  width: number;
  height: number;
  eager?: boolean;
  className?: string;
}

/** Desktop browser chrome around a real app screenshot. */
export const BrowserFrame: React.FC<ShotProps & { url?: string; cropOnMobile?: boolean }> = ({
  src, alt, width, height, eager, className = '', url = 'app.ecoace.io.vn', cropOnMobile = false,
}) => (
  <figure className={`overflow-hidden rounded-2xl border border-[#d6e8de] bg-white shadow-[0_24px_60px_rgba(7,63,43,0.16)] ${className}`}>
    <div className="flex items-center gap-2 border-b border-[#e6efe9] bg-[#f4f8f5] px-3 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b5e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#ffc23d]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#2fcb5f]" />
      <span className="ml-2 truncate rounded-md bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#4c665d]">{url}</span>
    </div>
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchPriority: 'high' as const } : {})}
      className={cropOnMobile
        // On small screens show the centre content (zoomed), not a tiny full desktop.
        ? 'block aspect-square w-full object-cover object-[60%_0%] md:aspect-auto md:h-auto md:object-contain'
        : 'block h-auto w-full'}
    />
  </figure>
);

/** Phone bezel around a real mobile screenshot. */
export const PhoneFrame: React.FC<ShotProps> = ({ src, alt, width, height, eager, className = '' }) => (
  <figure className={`rounded-[2rem] border-[6px] border-[#0f2a20] bg-[#0f2a20] shadow-[0_24px_60px_rgba(7,63,43,0.25)] ${className}`}>
    <div className="overflow-hidden rounded-[1.55rem] bg-white">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  </figure>
);

/** Real screenshot sizes (captured at 2x). */
export const SCREENS = {
  overview: { src: '/screens/admin-overview.webp', width: 2360, height: 1520 },
  grouping: { src: '/screens/admin-grouping.webp', width: 2360, height: 1520 },
  schedule: { src: '/screens/admin-schedule.webp', width: 2360, height: 1520 },
  results: { src: '/screens/admin-results.webp', width: 2360, height: 1520 },
  operations: { src: '/screens/admin-operations.webp', width: 2360, height: 1520 },
  referee: { src: '/screens/referee-mobile.webp', width: 780, height: 1688 },
  publicSchedule: { src: '/screens/public-schedule-mobile.webp', width: 780, height: 1688 },
  publicResults: { src: '/screens/public-results-mobile.webp', width: 780, height: 1688 },
} as const;
