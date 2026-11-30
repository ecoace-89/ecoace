import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface TypewriterProps {
  phrases: string[];
  /** ms per typed character */
  typeSpeed?: number;
  /** ms per deleted character */
  deleteSpeed?: number;
  /** ms a finished phrase stays on screen */
  holdTime?: number;
  className?: string;
}

/**
 * Types each phrase, holds it, deletes it, then moves to the next.
 * Screen readers get the full list once (sr-only) instead of the animation;
 * with reduced motion the phrases simply change every few seconds.
 */
export const Typewriter: React.FC<TypewriterProps> = ({
  phrases,
  typeSpeed = 55,
  deleteSpeed = 28,
  holdTime = 1700,
  className = '',
}) => {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduceMotion ? phrases[0] : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[index % phrases.length];
    if (reduceMotion) {
      setText(phrase);
      const timer = window.setTimeout(() => setIndex((i) => (i + 1) % phrases.length), holdTime + 1500);
      return () => window.clearTimeout(timer);
    }
    let timer: number;
    if (!deleting && text === phrase) {
      timer = window.setTimeout(() => setDeleting(true), holdTime);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
      return undefined;
    } else {
      timer = window.setTimeout(
        () => setText(deleting ? phrase.slice(0, text.length - 1) : phrase.slice(0, text.length + 1)),
        deleting ? deleteSpeed : typeSpeed,
      );
    }
    return () => window.clearTimeout(timer);
  }, [text, deleting, index, phrases, reduceMotion, typeSpeed, deleteSpeed, holdTime]);

  return (
    <span className={className}>
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true">
        {text}
        {!reduceMotion && <span className="typewriter-caret ml-0.5 inline-block w-[2px] h-[1em] -mb-[0.15em] bg-current align-baseline" />}
      </span>
    </span>
  );
};
