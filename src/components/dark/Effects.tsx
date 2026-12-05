import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A huge outlined word behind a section that slides sideways as the section scrolls past. */
export const BigWord: React.FC<{ text: string; className?: string; from?: number; to?: number }> = ({ text, className = '', from = 8, to = -22 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], [`${from}%`, `${to}%`]);
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 select-none overflow-hidden ${className}`}>
      <motion.p
        style={{ x, WebkitTextStroke: '1px rgba(236,235,233,0.14)' }}
        className="whitespace-nowrap font-tight text-[22vw] font-semibold uppercase leading-[0.8] tracking-[-0.05em] text-transparent lg:text-[15rem]"
      >
        {text}
      </motion.p>
    </div>
  );
};

/** Big number with a small caption, counting up when it first scrolls into view. */
export const BigCount: React.FC<{ n: number; label: string; note?: string }> = ({ n, label, note }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen) return;
    if (reduced()) { setV(n); return; }
    let f = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 1400);
      setV(Math.round(n * (1 - Math.pow(1 - k, 3))));
      if (k < 1) f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, [seen, n]);
  return (
    <div ref={ref} className="flex items-start gap-4 border-l border-ember/60 pl-5 lg:min-w-[200px]">
      <span className="font-tight text-7xl font-medium leading-[0.85] tracking-[-0.05em] text-fog tabular-nums sm:text-8xl">{String(v).padStart(2, '0')}</span>
      <span className="pt-1">
        <span className="block font-display text-xl italic leading-tight text-ember-soft">{label}</span>
        {note && <span className="mt-2 block max-w-[180px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fog-3">{note}</span>}
      </span>
    </div>
  );
};

/** Wraps a card so it tilts toward the pointer in 3D, with a soft light that follows the cursor. */
export const Tilt: React.FC<{ children: React.ReactNode; className?: string; max?: number }> = ({ children, className = '', max = 9 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 180, damping: 18 });
  const sy = useSpring(py, { stiffness: 180, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const glare = useTransform([sx, sy], ([x, y]: number[]) => `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.16), transparent 45%)`);
  const [on, setOn] = useState(false);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || reduced()) return;
    const r = ref.current!.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { px.set(0.5); py.set(0.5); setOn(false); };
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={move}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(true)}
        onPointerLeave={leave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative will-change-transform"
      >
        {children}
        <motion.span
          aria-hidden="true"
          style={{ background: glare, opacity: on ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 [mix-blend-mode:soft-light]"
        />
      </motion.div>
    </div>
  );
};

const CODE = [
  'const route = await graph.shortest(src, dst);',
  'SELECT * FROM orders WHERE id = $1 FOR UPDATE;',
  'model.quantize(bits=4, scheme="nf4")',
  'solver = highspy.Highs(); solver.run()',
  'export default defineConfig({ plugins: [react()] })',
  'jury.vote(models, { quorum: 3 })',
  'h3.latLngToCell(lat, lng, 9)',
  'contract.verify(signature, EIP712_DOMAIN)',
  'app.post("/api/contact", rateLimit, save)',
  'yolo.predict(frame, conf=0.45)',
  'docker compose up --build',
  'useScroll({ target, offset: ["start end", "end start"] })',
  'await prisma.$transaction(ops)',
  'loss.backward(); optimizer.step()',
];

/** Columns of faint code drifting upward, used as a backdrop. */
export const CodeStream: React.FC<{ className?: string; columns?: number }> = ({ className = '', columns = 6 }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_20%,#000_80%,transparent)] ${className}`}>
    <div className="grid h-full gap-6 px-6" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {Array.from({ length: columns }, (_, c) => {
        const lines = Array.from({ length: 14 }, (_, i) => CODE[(i * 5 + c * 3) % CODE.length]);
        return (
          <div key={c} className="relative overflow-hidden">
            <div className="code-stream flex flex-col gap-5" style={{ animationDuration: `${26 + ((c * 7) % 14)}s`, animationDelay: `${-c * 3}s` }}>
              {[...lines, ...lines].map((l, i) => (
                <span key={i} className={`whitespace-nowrap font-mono text-[11px] ${i % 7 === c % 7 ? 'text-ember-soft/40' : 'text-fog-3/25'}`}>
                  {l}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
