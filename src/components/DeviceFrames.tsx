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

/** Phone bezel around a real mobile screenshot; tinted placeholder until the image arrives. */
export const PhoneFrame: React.FC<ShotProps> = ({ src, alt, width, height, eager, className = '' }) => {
  const [loaded, setLoaded] = React.useState(false);
  const ref = React.useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);
  return (
    <figure className={`rounded-[2rem] border-[6px] border-[#0f2a20] bg-[#0f2a20] shadow-[0_24px_60px_rgba(7,63,43,0.25)] ${className}`}>
      <div className="phone-shot overflow-hidden rounded-[1.55rem]" style={{ aspectRatio: `${width} / ${height}` }}>
        <img
          ref={ref}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          {...(eager ? { fetchPriority: 'high' as const } : {})}
          onLoad={() => setLoaded(true)}
          className={`block h-auto w-full ${loaded ? 'is-loaded' : ''}`}
        />
      </div>
    </figure>
  );
};

/** Real phone screenshots of the EcoAce app (390×844 captured at 2x). */
const phone = (name: string) => ({ src: `/screens/${name}.webp`, width: 780, height: 1688 });
export const SCREENS = {
  overview: phone('m-overview'),
  grouping: phone('m-grouping'),
  schedule: phone('m-schedule'),
  results: phone('m-results'),
  operations: phone('m-operations'),
  referee: phone('m-referee'),
  publicSchedule: phone('m-public-schedule'),
  athlete: phone('m-athlete'),
  publicResults: phone('m-public-results'),
} as const;
