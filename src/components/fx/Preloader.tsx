import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { tr } from '../../i18n';

const steps = [tr('Compiling systems'), tr('Solving constraints'), tr('Loading models'), tr('Ready')];

/** Dark editorial intro: big counter, rolling status line, then a split wipe. */
export const Preloader: React.FC = () => {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShow(false);
      return;
    }
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const total = 1450;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 180);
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

  const step = steps[Math.min(steps.length - 1, Math.floor(pct / 34))];

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" className="fixed inset-0 z-[200]" exit={{ opacity: 1 }} transition={{ duration: 0.9 }}>
          {/* two shutters that split apart on exit */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-night"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-night"
            exit={{ y: '100%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
              <span>
                <span className="text-ember-soft">TT/</span> Tanmoy Chowdhury Turjo
              </span>
              <span>Dhaka · BD</span>
            </div>

            <div className="h-px w-full bg-line">
              <div className="h-px bg-ember shadow-[0_0_12px_#ef4444]" style={{ width: `${pct}%` }} />
            </div>

            <div className="flex items-end justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fog-2">
                <span className="text-ember">❯</span> {step}
                <span className="animate-blink text-ember">_</span>
              </p>
              <p className="font-tight text-[22vw] font-medium leading-[0.8] tracking-[-0.06em] text-fog sm:text-[11rem]">
                {String(pct).padStart(3, '0')}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
