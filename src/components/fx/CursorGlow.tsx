import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only custom cursor: a small dot, a lagging ring that grows over
 * links/buttons, and a soft page-wide spotlight.
 */
export const CursorGlow: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 24, mass: 0.5 });
  const gx = useSpring(x, { stiffness: 60, damping: 20 });
  const gy = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement | null;
      setHovering(!!el?.closest('a, button, [role="button"], input, textarea, select, label'));
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', d);
    window.addEventListener('pointerup', u);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', d);
      window.removeEventListener('pointerup', u);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 -z-10" style={{ x: gx, y: gy }}>
        <div
          className="h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.10), rgba(46,93,38,0.04) 40%, transparent 70%)' }}
        />
      </motion.div>
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100]" style={{ x: rx, y: ry }}>
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-forest-600/70"
          animate={{
            width: hovering ? 54 : 32,
            height: hovering ? 54 : 32,
            backgroundColor: hovering ? 'rgba(16,185,129,0.14)' : 'rgba(16,185,129,0)',
            scale: down ? 0.8 : 1,
          }}
          style={{ x: '-50%', y: '-50%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        />
      </motion.div>
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100]" style={{ x, y }}>
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest-700" />
      </motion.div>
    </>
  );
};
