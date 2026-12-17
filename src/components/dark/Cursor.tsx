import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Minimal contextual cursor (fine pointers only): a red dot that trails the
 * pointer and turns into a labelled pill over elements with `data-cursor`.
 */
export const Cursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hoverLink, setHoverLink] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  // a thin ring that trails further behind the dot
  const rx = useSpring(x, { stiffness: 150, damping: 20, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 150, damping: 20, mass: 0.6 });
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement | null;
      const host = el?.closest<HTMLElement>('[data-cursor]');
      setLabel(host ? host.dataset.cursor ?? null : null);
      setHoverLink(!!el?.closest('a, button'));
    };
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };
    const press = () => setDown(true);
    const release = () => setDown(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
      document.removeEventListener('pointerleave', leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[89]" style={{ x: rx, y: ry }}>
      <motion.span
        animate={{
          scale: label ? 0 : down ? 0.7 : hoverLink ? 1.7 : 1,
          opacity: label ? 0 : hoverLink ? 0.9 : 0.45,
          borderColor: hoverLink ? 'rgba(239,68,68,0.9)' : 'rgba(236,235,233,0.5)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="-ml-4 -mt-4 block h-8 w-8 rounded-full border"
      />
    </motion.div>
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]" style={{ x: sx, y: sy }}>
      <AnimatePresence mode="wait">
        {label ? (
          <motion.span
            key="pill"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="ml-4 mt-4 block whitespace-nowrap bg-ember px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_-6px_rgba(239,68,68,0.6)]"
          >
            {label}
          </motion.span>
        ) : (
          <motion.span
            key="dot"
            initial={{ scale: 0 }}
            animate={{ scale: down ? 0.6 : hoverLink ? 2.4 : 1, opacity: hoverLink ? 0.5 : 1 }}
            exit={{ scale: 0 }}
            className="-ml-1 -mt-1 block h-2 w-2 rounded-full bg-ember"
          />
        )}
      </AnimatePresence>
    </motion.div>
    </>
  );
};
