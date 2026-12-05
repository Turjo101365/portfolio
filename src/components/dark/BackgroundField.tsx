import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Page-wide backdrop:
 *  - a canvas "network" of slow drifting points, joined by faint lines when they come close
 *    (and to the cursor), with a dot grid underneath;
 *  - vector decorations at the edges: glass orbs with orbiting moons, twinkling sparkles, plus marks, dot clusters and dashed rings,
 *    floating gently and moving at different speeds on scroll.
 */

const Network: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, raf = 0;
    type P = { x: number; y: number; vx: number; vy: number; r: number; hot: boolean };
    let pts: P[] = [];
    const mouse = { x: -9999, y: -9999 };
    const LINK = 150;

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(90, Math.round((w * h) / 17000));
      pts = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.2 + 0.8, hot: i % 9 === 0,
      }));
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < -20) p.x = w + 20; else if (p.x > w + 20) p.x = -20;
          if (p.y < -20) p.y = h + 20; else if (p.y > h + 20) p.y = -20;
        }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            const k = 1 - Math.sqrt(d) / LINK;
            ctx.strokeStyle = a.hot || b.hot ? `rgba(239,68,68,${0.22 * k})` : `rgba(236,235,233,${0.1 * k})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        // link to cursor
        const mx = a.x - mouse.x, my = a.y - mouse.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < 190) {
          ctx.strokeStyle = `rgba(239,68,68,${0.35 * (1 - md / 190)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      for (const p of pts) {
        ctx.fillStyle = p.hot ? 'rgba(248,113,113,0.7)' : 'rgba(236,235,233,0.35)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; } };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
};

let orbId = 0;

/** Glass orb with a tilted orbit ring and a small moon travelling round it. */
const Orb: React.FC<{ size: number; color: string; tilt?: number; dur?: number }> = ({ size, color, tilt = -18, dur = 14 }) => {
  const id = React.useMemo(() => `orb${orbId++}`, []);
  const c = size / 2;
  const r = size * 0.22;
  const rx = size * 0.46;
  const ry = size * 0.14;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.35" stopColor={color} stopOpacity="0.55" />
          <stop offset="1" stopColor={color} stopOpacity="0.05" />
        </radialGradient>
      </defs>
      <circle cx={c} cy={c} r={r * 2.2} fill={color} fillOpacity="0.06" />
      <g transform={`rotate(${tilt} ${c} ${c})`}>
        {/* back half of the orbit, behind the orb */}
        <path d={`M${c - rx},${c} A${rx},${ry} 0 0 1 ${c + rx},${c}`} stroke={color} strokeOpacity="0.35" strokeDasharray="2 5" />
      </g>
      <circle cx={c} cy={c} r={r} fill={`url(#${id})`} stroke={color} strokeOpacity="0.5" />
      <g transform={`rotate(${tilt} ${c} ${c})`}>
        <path d={`M${c - rx},${c} A${rx},${ry} 0 0 0 ${c + rx},${c}`} stroke={color} strokeOpacity="0.7" />
        <circle r="3" fill={color}>
          <animateMotion dur={`${dur}s`} repeatCount="indefinite" path={`M${c - rx},${c} A${rx},${ry} 0 1 0 ${c + rx},${c} A${rx},${ry} 0 1 0 ${c - rx},${c}`} />
        </circle>
      </g>
    </svg>
  );
};

/** Four-point sparkle that twinkles. */
const Sparkle: React.FC<{ size: number; color: string; dur?: number }> = ({ size, color, dur = 3 }) => (
  <motion.svg
    width={size} height={size} viewBox="0 0 24 24" fill={color}
    animate={{ scale: [0.75, 1.1, 0.75], opacity: [0.45, 1, 0.45], rotate: [0, 45, 0] }}
    transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut' }}
  >
    <path d="M12 0C12.6 7.2 16.8 11.4 24 12 16.8 12.6 12.6 16.8 12 24 11.4 16.8 7.2 12.6 0 12 7.2 11.4 11.4 7.2 12 0Z" />
  </motion.svg>
);

const Plus: React.FC<{ color: string }> = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" stroke={color} strokeWidth="1.5" strokeLinecap="round"><path d="M8 2v12M2 8h12" /></svg>
);

const Dots: React.FC = () => (
  <svg width="64" height="48" viewBox="0 0 64 48" fill="rgba(236,235,233,0.22)">
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={4 + (i % 6) * 11} cy={4 + Math.floor(i / 6) * 13} r="1.3" />)}
  </svg>
);

const Ring: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" stroke={color} strokeWidth="1">
    <circle cx={size / 2} cy={size / 2} r={size / 2 - 1} strokeDasharray="3 6" />
    <path d={`M${size * 0.12},${size * 0.72} A${size / 2 - 1},${size / 2 - 1} 0 0 0 ${size * 0.78},${size * 0.9}`} strokeWidth="2" strokeOpacity="0.8" />
  </svg>
);

type Deco = { el: React.ReactNode; left?: string; right?: string; top: string; speed: number; bob: number; dur: number; rot?: number };

const DECOS: Deco[] = [
  { el: <Orb size={120} color="#a78bfa" />, left: '1%', top: '16%', speed: -60, bob: 10, dur: 7 },
  { el: <Sparkle size={22} color="#5eead4" dur={3.2} />, left: '7%', top: '44%', speed: -120, bob: 8, dur: 6 },
  { el: <Orb size={90} color="#86efac" tilt={14} dur={11} />, left: '2%', top: '76%', speed: -40, bob: 9, dur: 8 },
  { el: <Orb size={104} color="#7dd3fc" tilt={20} dur={16} />, right: '2%', top: '11%', speed: -90, bob: 12, dur: 7.5 },
  { el: <Sparkle size={18} color="#f9a8d4" dur={2.6} />, right: '8%', top: '34%', speed: -150, bob: 7, dur: 6.5 },
  { el: <Orb size={136} color="#fb923c" tilt={-24} dur={18} />, right: '0.5%', top: '64%', speed: -70, bob: 11, dur: 9 },
  { el: <Plus color="rgba(167,139,250,0.6)" />, left: '13%', top: '10%', speed: -30, bob: 4, dur: 5 },
  { el: <Plus color="rgba(239,68,68,0.6)" />, right: '14%', top: '20%', speed: -50, bob: 4, dur: 5.5 },
  { el: <Plus color="rgba(94,234,212,0.6)" />, right: '18%', top: '88%', speed: -20, bob: 4, dur: 6 },
  { el: <Plus color="rgba(236,235,233,0.35)" />, left: '22%', top: '58%', speed: -80, bob: 3, dur: 4.5 },
  { el: <Dots />, left: '3%', top: '60%', speed: -100, bob: 0, dur: 1 },
  { el: <Dots />, right: '10%', top: '48%', speed: -45, bob: 0, dur: 1 },
  { el: <Ring size={86} color="rgba(239,68,68,0.35)" />, left: '8%', top: '88%', speed: -25, bob: 6, dur: 8 },
  { el: <Sparkle size={14} color="#fde68a" dur={2.2} />, left: '18%', top: '30%', speed: -60, bob: 0, dur: 1 },
  { el: <Sparkle size={16} color="#a78bfa" dur={3.6} />, right: '20%', top: '76%', speed: -35, bob: 0, dur: 1 },
  { el: <Ring size={120} color="rgba(167,139,250,0.3)" />, left: '1%', top: '4%', speed: -15, bob: 0, dur: 1 },
];

const Floater: React.FC<{ d: Deco; i: number }> = ({ d, i }) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, d.speed]);
  return (
    <motion.div style={{ y, left: d.left, right: d.right, top: d.top, rotate: d.rot ?? 0 }} className="absolute">
      <motion.div
        animate={d.bob ? { y: [0, -d.bob, 0] } : undefined}
        transition={{ duration: d.dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
      >
        {d.el}
      </motion.div>
    </motion.div>
  );
};

export const BackgroundField: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    {/* soft colour washes */}
    <div className="absolute inset-0 bg-[radial-gradient(45rem_30rem_at_12%_10%,rgba(167,139,250,0.07),transparent_70%),radial-gradient(40rem_28rem_at_90%_88%,rgba(239,68,68,0.07),transparent_70%),radial-gradient(36rem_26rem_at_70%_40%,rgba(94,234,212,0.035),transparent_70%)]" />
    {/* dot grid */}
    <div className="absolute inset-0 bg-[radial-gradient(rgba(236,235,233,0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,transparent_30%,#000_85%)]" />
    <Network />
    <div className="absolute inset-0 hidden opacity-70 md:block">
      {DECOS.map((d, i) => <Floater key={i} d={d} i={i} />)}
    </div>
  </div>
);
