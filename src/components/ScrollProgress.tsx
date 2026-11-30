import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/** Thin reading-progress bar pinned to the top of the viewport. */
export const ScrollProgress: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#087a46] via-[#00a85d] to-[#c9f45b]"
      style={{ scaleX: reduceMotion ? scrollYProgress : smooth }}
    />
  );
};
