import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'motion/react';

/**
 * Small, brand-safe motion pieces inspired by fancycomponents.dev patterns
 * (text rotate, vertical cut reveal, highlighter, number ticker, marquee).
 * Every effect falls back to static content when the visitor prefers reduced motion.
 */

/** Cycles through phrases with a vertical slide (replaces the typewriter). */
export const TextRotate: React.FC<{ phrases: string[]; interval?: number; className?: string }> = ({
  phrases,
  interval = 2600,
  className = '',
}) => {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduce || phrases.length < 2) return undefined;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), interval);
    return () => window.clearInterval(timer);
  }, [reduce, phrases.length, interval]);

  return (
    <span className={`relative inline-flex overflow-hidden align-bottom ${className}`} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={phrases[index]}
          className="inline-block whitespace-nowrap"
          initial={reduce ? false : { y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/** Heading content rises out of a clip as it scrolls into view. */
export const CutReveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{children}</span>;
  return (
    <motion.span
      className={`block ${className}`}
      initial={{ clipPath: 'inset(0 0 100% 0)', y: 24, opacity: 0 }}
      whileInView={{ clipPath: 'inset(0 0 -10% 0)', y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
};

/** A lime marker stroke sweeps behind the words once they are on screen. */
export const Highlight: React.FC<{ children: React.ReactNode; className?: string; tone?: 'lime' | 'soft' }> = ({
  children,
  className = '',
  tone = 'lime',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();
  const colour = tone === 'lime' ? 'rgba(201,244,91,0.75)' : 'rgba(201,244,91,0.28)';
  return (
    <span
      ref={ref}
      className={`box-decoration-clone bg-no-repeat px-1 ${className}`}
      style={{
        backgroundImage: `linear-gradient(${colour}, ${colour})`,
        backgroundPosition: '0 88%',
        backgroundSize: reduce || inView ? '100% 42%' : '0% 42%',
        transition: reduce ? undefined : 'background-size 900ms cubic-bezier(0.22,1,0.36,1) 250ms',
      }}
    >
      {children}
    </span>
  );
};

/** Counts up to a real value when it scrolls into view. */
export const NumberTicker: React.FC<{ value: number; className?: string }> = ({ value, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setShown(value);
      return undefined;
    }
    const controls = animate(0, value, { duration: 1.1, ease: 'easeOut', onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, value]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {shown}
    </span>
  );
};

/** Endless horizontal strip; pauses on hover, static when motion is reduced. */
export const Marquee: React.FC<{ items: React.ReactNode[]; className?: string }> = ({ items, className = '' }) => (
  <div className={`marquee group relative flex overflow-hidden ${className}`}>
    {[0, 1].map((copy) => (
      <ul
        key={copy}
        aria-hidden={copy === 1 ? 'true' : undefined}
        className="marquee__track flex shrink-0 items-center gap-3 pr-3"
      >
        {items.map((item, i) => (
          <li key={i} className="shrink-0">
            {item}
          </li>
        ))}
      </ul>
    ))}
  </div>
);
