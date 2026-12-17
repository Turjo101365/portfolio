import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useVelocity } from 'framer-motion';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Full-width strip of words that drifts sideways between sections. It follows the scroll: scrolling
 *  speeds it up, scrolling back turns it round, it leans a little with the speed, and hovering slows it. */
export const Ribbon: React.FC<{ words: string[]; reverse?: boolean }> = ({ words, reverse = false }) => {
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const skewTarget = useMotionValue(0);
  const skewX = useSpring(skewTarget, { stiffness: 140, damping: 20 });
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const slow = useRef(1);

  useEffect(() => {
    if (reduced()) return;
    const base = reverse ? 1 : -1;
    let dir = base;
    let raf = 0;
    let last = performance.now();
    let boost = 0;
    const loop = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      const el = track.current;
      if (el) {
        const v = velocity.get();
        if (Math.abs(v) > 40) dir = v > 0 ? base : -base;
        boost = Math.max(boost * 0.92, Math.min(Math.abs(v), 3000) * 0.00012);
        const half = el.scrollWidth / 2;
        let nx = x.get() + dir * (0.035 + boost) * slow.current * dt;
        if (half > 0) {
          if (nx <= -half) nx += half;
          if (nx > 0) nx -= half;
        }
        x.set(nx);
        skewTarget.set(Math.max(-8, Math.min(8, (v / 300) * -base)));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [velocity, x, skewTarget, reverse]);

  return (
    <div aria-hidden="true" className="relative mx-auto max-w-6xl border-x border-line">
      <div
        className="marquee overflow-hidden border-y border-line bg-night-2/60 py-3"
        onPointerEnter={() => (slow.current = 0.25)}
        onPointerLeave={() => (slow.current = 1)}
      >
        <motion.div ref={track} style={{ x, skewX }} className="flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-8 pr-8">
              {[...words, ...words].map((w, i) => (
                <span key={i} className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-fog-3">
                  {w}
                  <span className="inline-block text-ember transition-transform duration-500 hover:rotate-180">✦</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
