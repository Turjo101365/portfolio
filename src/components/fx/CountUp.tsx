import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

/** Counts from 0 to `to` the first time it scrolls into view. */
export const CountUp: React.FC<{ to: number; suffix?: string; duration?: number; className?: string }> = ({
  to,
  suffix = '',
  duration = 1.6,
  className,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {val}
      {suffix}
    </span>
  );
};
