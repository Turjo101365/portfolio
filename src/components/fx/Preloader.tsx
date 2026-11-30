import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/** Short branded intro screen that slides away once the page is ready. */
export const Preloader: React.FC = () => {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShow(false);
      return;
    }
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const total = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 200);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!show) document.body.style.overflow = '';
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-gradient-to-br from-[#06180f] via-[#0c2b1b] to-[#123d22] text-white"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
            className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-4xl font-black text-[#06180f] shadow-[0_0_60px_rgba(16,185,129,0.5)]"
          >
            T
            <motion.span
              className="absolute inset-0 rounded-3xl border-2 border-emerald-300"
              animate={{ scale: [1, 1.6], opacity: [0.8, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-8 font-display text-2xl font-bold tracking-tight"
          >
            Tanmoy Chowdhury Turjo
          </motion.p>

          <div className="mt-6 h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-3 font-mono text-xs tracking-widest text-emerald-300/80">
            {String(pct).padStart(3, '0')}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
