import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

/** Counts up from 0 the first time it scrolls into view. */
export const CountUp: React.FC<{ to: number; pad?: boolean }> = ({ to, pad }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, delay: 1.9, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{pad ? String(v).padStart(2, '0') : v}</span>;
};
