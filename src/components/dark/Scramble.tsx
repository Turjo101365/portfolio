import React, { useCallback, useEffect, useRef, useState } from 'react';
import { language } from '../../i18n';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01';

/**
 * Text that "decodes" from random glyphs — once when it first scrolls into
 * view, and again whenever its parent link/button is hovered.
 */
export const Scramble: React.FC<{ text: string; className?: string; onView?: boolean }> = ({ text, className, onView = true }) => {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);

  const run = useCallback(() => {
    // Bangla letters join, so random glyphs between them would break the word
    if (language === 'bn' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const dur = 420 + text.length * 18;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const reveal = Math.floor(p * text.length);
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < reveal ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(''),
      );
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const host = el.closest('a, button') ?? el;
    host.addEventListener('mouseenter', run);
    let io: IntersectionObserver | undefined;
    if (onView) {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          run();
          io?.disconnect();
        }
      });
      io.observe(el);
    }
    return () => {
      host.removeEventListener('mouseenter', run);
      io?.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [run, onView]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
};
