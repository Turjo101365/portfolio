import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** Max rotation in degrees */
  max?: number;
  /** rgba colour of the spotlight that follows the cursor */
  glow?: string;
  /** Classes for the inner card surface */
  surface?: string;
}

/**
 * 3D tilt on hover with a cursor-following spotlight and an animated
 * gradient border. Falls back to a static card on touch devices.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  max = 7,
  glow = 'rgba(185, 28, 28, 0.16)',
  surface = 'bg-white',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 18 });
  const mx = useTransform(px, (v) => `${v * 100}%`);
  const my = useTransform(py, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx} ${my}, ${glow}, transparent 45%)`;
  const borderGlow = useMotionTemplate`radial-gradient(360px circle at ${mx} ${my}, rgba(239,68,68,0.85), rgba(225,29,72,0.35) 35%, transparent 60%)`;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={`group/tilt relative h-full rounded-3xl p-px ${className}`}
      >
        {/* animated border */}
        <motion.div
          aria-hidden="true"
          style={{ background: borderGlow }}
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        />
        <div className={`relative h-full rounded-[calc(1.5rem-1px)] overflow-hidden ${surface}`}>
          {/* spotlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
          />
          {children}
        </div>
      </motion.div>
    </div>
  );
};
