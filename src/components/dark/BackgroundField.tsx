import React, { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Page-wide backdrop: a soft ember tint plus a few faint topographic
 * contour rings tucked into two corners, drifting slowly on scroll.
 * The centre, where the text sits, stays clear.
 */

// Small seeded random so the shapes never change between renders.
const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/** Concentric, wobbly closed rings around (cx, cy), like contour lines on a map. */
const contours = (cx: number, cy: number, rings: number, step: number, seed: number) => {
  const r = rng(seed);
  const waves = Array.from({ length: 3 }, (_, i) => ({ k: i + 2, a: 0.04 + r() * 0.06, p: r() * Math.PI * 2 }));
  return Array.from({ length: rings }, (_, ring) => {
    const base = 50 + ring * step;
    const pts = Array.from({ length: 73 }, (_, i) => {
      const t = (i / 72) * Math.PI * 2;
      const wob = waves.reduce((s, w) => s + w.a * Math.sin(w.k * t + w.p + ring * 0.2), 0);
      const rad = base * (1 + wob);
      return [cx + Math.cos(t) * rad * 1.25, cy + Math.sin(t) * rad];
    });
    return 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L') + 'Z';
  });
};

export const BackgroundField: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const topoA = useMemo(() => contours(1540, 60, 6, 48, 7), []);
  const topoB = useMemo(() => contours(60, 960, 5, 52, 23), []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(45rem_30rem_at_15%_10%,rgba(239,68,68,0.06),transparent_70%),radial-gradient(40rem_28rem_at_90%_90%,rgba(239,68,68,0.05),transparent_70%)]" />
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <motion.g style={{ y }} fill="none" strokeWidth="1">
          {topoA.map((d, i) => (
            <path key={'a' + i} d={d} stroke={i === 2 ? 'rgba(239,68,68,0.12)' : 'rgba(236,235,233,0.05)'} />
          ))}
          {topoB.map((d, i) => (
            <path key={'b' + i} d={d} stroke={i === 3 ? 'rgba(239,68,68,0.1)' : 'rgba(236,235,233,0.045)'} />
          ))}
        </motion.g>
      </svg>
    </div>
  );
};
