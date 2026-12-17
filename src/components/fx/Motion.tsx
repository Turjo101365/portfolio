import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ------------------------------------------------------------------ */
/* Letter roll: each letter rolls up and is replaced by a copy of      */
/* itself when the parent link or button is hovered.                   */
/* ------------------------------------------------------------------ */

export const RollText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => (
  <span className={`roll ${className}`}>
    <span className="sr-only">{text}</span>
    {[...text].map((c, i) => (
      <span key={i} aria-hidden="true" className="roll__ch" data-ch={c} style={{ ['--d' as string]: i } as React.CSSProperties}>
        {c}
      </span>
    ))}
  </span>
);

/* ------------------------------------------------------------------ */
/* Ink flood: a circle of colour grows from where the pointer entered. */
/* Put `flood` on the element and spread these handlers on it.         */
/* ------------------------------------------------------------------ */

const setOrigin = (e: React.PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
};
export const floodHandlers = { onPointerEnter: setOrigin, onPointerLeave: setOrigin };

/* ------------------------------------------------------------------ */
/* Spinning badge: a ring of text that turns slowly and spins up on    */
/* hover, with a pop-in entrance.                                      */
/* ------------------------------------------------------------------ */

export const SpinBadge: React.FC<{ text: string; href: string; label: string; delay?: number; className?: string }> = ({
  text,
  href,
  label,
  delay = 0,
  className = '',
}) => {
  const rotate = useMotionValue(0);
  const speed = useRef(1);
  const target = useRef(1);
  const still = useRef(false);
  useEffect(() => {
    still.current = reduced();
  }, []);
  useAnimationFrame((_, dt) => {
    if (still.current) return;
    speed.current += (target.current - speed.current) * Math.min(1, dt / 220);
    rotate.set((rotate.get() + dt * 0.012 * speed.current) % 360);
  });
  return (
    <motion.a
      href={href}
      aria-label={label}
      initial={{ scale: 0, rotate: -120, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 160, damping: 11 }}
      whileHover={{ scale: 1.08 }}
      onPointerEnter={() => (target.current = 12)}
      onPointerLeave={() => (target.current = 1)}
      className={`group/badge grid place-items-center rounded-full border border-line-strong bg-night/85 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur ${className}`}
    >
      <motion.svg aria-hidden="true" viewBox="0 0 100 100" style={{ rotate }} className="absolute inset-0 h-full w-full">
        <defs>
          <path id="spin-badge-ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className="fill-fog-2 font-mono text-[8.4px] uppercase tracking-[0.18em]">
          <textPath href="#spin-badge-ring">{text}</textPath>
        </text>
      </motion.svg>
      <span aria-hidden="true" className="relative grid h-9 w-9 place-items-center rounded-full bg-ember text-sm text-white transition-transform duration-500 group-hover/badge:rotate-45">
        ↗
      </span>
    </motion.a>
  );
};

/* ------------------------------------------------------------------ */
/* Click sparks: clicking empty space throws a few "+" marks and a     */
/* ring out from the pointer. Mouse only; off for reduced motion.      */
/* ------------------------------------------------------------------ */

const INTERACTIVE = 'a, button, input, textarea, select, label, summary, [role="button"], [role="dialog"], [data-cursor], [data-no-sparks]';

export const ClickSparks: React.FC = () => {
  useEffect(() => {
    if (!fine() || reduced() || !('animate' in Element.prototype)) return;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0) return;
      const t = e.target as Element | null;
      if (t?.closest(INTERACTIVE)) return;
      if (window.getSelection()?.toString()) return;
      const layer = document.createElement('div');
      layer.setAttribute('aria-hidden', 'true');
      Object.assign(layer.style, { position: 'fixed', left: `${e.clientX}px`, top: `${e.clientY}px`, width: '0', height: '0', zIndex: '95', pointerEvents: 'none' });
      const ring = document.createElement('span');
      Object.assign(ring.style, { position: 'absolute', left: '-14px', top: '-14px', width: '28px', height: '28px', borderRadius: '9999px', border: '1px solid rgba(239,68,68,0.8)' });
      layer.appendChild(ring);
      ring.animate([{ transform: 'scale(0.2)', opacity: 1 }, { transform: 'scale(2.4)', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' });
      const n = 8;
      const turn = Math.random() * Math.PI;
      let done = 0;
      for (let i = 0; i < n; i++) {
        const s = document.createElement('span');
        s.textContent = i % 3 === 0 ? '✦' : '+';
        Object.assign(s.style, {
          position: 'absolute',
          left: '-5px',
          top: '-8px',
          font: '600 13px "JetBrains Mono", monospace',
          color: i % 2 ? '#f87171' : '#ecebe9',
        });
        layer.appendChild(s);
        const a = turn + (i / n) * Math.PI * 2;
        const d = 34 + Math.random() * 30;
        const anim = s.animate(
          [
            { transform: 'translate(0,0) scale(0.4) rotate(0deg)', opacity: 1 },
            { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(1) rotate(${(Math.random() - 0.5) * 180}deg)`, opacity: 1, offset: 0.55 },
            { transform: `translate(${Math.cos(a) * d * 1.25}px, ${Math.sin(a) * d * 1.25 + 14}px) scale(0.6) rotate(${(Math.random() - 0.5) * 260}deg)`, opacity: 0 },
          ],
          { duration: 760 + Math.random() * 200, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' },
        );
        anim.onfinish = () => {
          if (++done === n) layer.remove();
        };
      }
      document.body.appendChild(layer);
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);
  return null;
};

/* ------------------------------------------------------------------ */
/* Jelly letters: each letter bounces and blushes when the pointer     */
/* touches it.                                                         */
/* ------------------------------------------------------------------ */

/** Tracks which letter was last touched; the counter remounts a letter so its CSS bounce replays. */
export const useJelly = (count: number) => {
  const [kicks, setKicks] = useState<number[]>(() => Array(count).fill(0));
  const busy = useRef<number[]>(Array(count).fill(0));
  const kick = (i: number) => {
    if (reduced()) return;
    const now = performance.now();
    if (now - busy.current[i] < 700) return;
    busy.current[i] = now;
    setKicks((k) => k.map((v, j) => (j === i ? v + 1 : v)));
  };
  return { kicks, kick };
};

export const JellyText: React.FC<{ text: string; className?: string; letterClassName?: string }> = ({ text, className = '', letterClassName = '' }) => {
  const chars = [...text];
  const { kicks, kick } = useJelly(chars.length);
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {chars.map((c, i) =>
        c === ' ' ? (
          <span key={i} aria-hidden="true">
            {' '}
          </span>
        ) : (
          <span
            key={`${i}-${kicks[i]}`}
            aria-hidden="true"
            onPointerEnter={() => kick(i)}
            className={`inline-block ${kicks[i] ? 'jelly' : ''} ${letterClassName}`}
            style={{ ['--jr' as string]: `${i % 2 ? 7 : -7}deg` } as React.CSSProperties}
          >
            {c}
          </span>
        ),
      )}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Equalizer: a row of bars that bounce like a live signal while they  */
/* are on screen.                                                      */
/* ------------------------------------------------------------------ */

const BARS = [0.45, 0.7, 1, 0.8, 0.55, 0.9, 0.6];

export const Equalizer: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} aria-hidden="true" viewBox={`0 0 ${BARS.length * 6} 20`} className={`eq ${on ? 'is-on' : ''} ${className}`}>
      {BARS.map((h, i) => (
        <rect
          key={i}
          x={i * 6 + 1}
          y={10 - h * 9}
          width={3.4}
          height={h * 18}
          rx={1.7}
          className={i === 2 || i === 5 ? 'fill-ember' : 'fill-fog-3'}
          style={{ ['--d' as string]: `${0.42 + ((i * 37) % 30) / 100}s`, ['--dl' as string]: `${-i * 0.13}s` } as React.CSSProperties}
        />
      ))}
    </svg>
  );
};
