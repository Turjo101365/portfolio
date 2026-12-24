import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { skills } from '../../data/skills';
import { CodeStream } from './Effects';
import { tr } from '../../i18n';

/**
 * "Tech warp": tool names fly out of the depth toward the viewer in a 3D scene,
 * grow, then slip past the edges. Filter by domain, pause, or step through them.
 */

const short = (c: string) => c.split(/ & | \/ |,/)[0].replace('AI', 'AI / ML');
const FAR = -2600;
const NEAR = 650;

// Small seeded random so each tool keeps its lane.
const lane = (i: number) => {
  let s = (i + 1) * 16807 % 2147483647;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  r();
  const a = r() * Math.PI * 2;
  const d = 0.3 + r() * 0.7;
  return { x: Math.cos(a) * d * 0.46, y: Math.sin(a) * d * 0.4 };
};

export const TechWarp: React.FC = () => {
  const all = useMemo(() => skills.flatMap((g) => g.items.map((it) => ({ name: it.name, cat: g.category }))), []);
  const [filter, setFilter] = useState<string>('all');
  const list = useMemo(() => (filter === 'all' ? all : all.filter((t) => t.cat === filter)), [all, filter]);
  const [paused, setPaused] = useState(false);
  const [front, setFront] = useState(0);

  const stage = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);
  const time = useRef(0);
  const jump = useRef(0);
  const frontP = useRef(0);
  const geo = useRef({ span: 1, gap: 1 });
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const N = list.length;
    const speed = 1 / (N * 1.3); // a new tool arrives about every 1.3 s
    const span = Math.min(1, 6 / N); // each tool is on screen for this share of a lap (~6 at a time)
    geo.current = { span, gap: 1 / (N * span) };
    let raf = 0, last = performance.now(), visible = false, frontIdx = -1;

    const draw = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (!pausedRef.current) time.current += dt * speed;
      if (jump.current) {
        const step = jump.current * Math.min(1, dt * 8);
        time.current += step;
        jump.current -= step;
        if (Math.abs(jump.current) < 0.0005) { time.current += jump.current; jump.current = 0; }
      }
      const w = el.clientWidth, h = el.clientHeight;
      let best = -1, bestP = -1;
      for (let i = 0; i < N; i++) {
        const n = nodes.current[i];
        if (!n) continue;
        const q = (((time.current - i / N) % 1) + 1) % 1;
        if (q >= span) { n.style.opacity = '0'; continue; }
        const p = q / span;
        const z = FAR + p * (NEAR - FAR);
        const { x, y } = lane(i);
        const fade = Math.min(1, p / 0.18) * (p > 0.86 ? Math.max(0, (1 - p) / 0.14) : 1);
        const near = Math.max(0, (z - 120) / (NEAR - 120));
        n.style.transform = `translate3d(${(x * w).toFixed(1)}px, ${(y * h).toFixed(1)}px, ${z.toFixed(1)}px) translate(-50%, -50%)`;
        n.style.opacity = (fade * (0.35 + 0.65 * p)).toFixed(3);
        n.style.filter = near > 0 ? `blur(${(near * 4).toFixed(1)}px)` : 'none';
        n.style.zIndex = String(Math.round(p * 1000));
        if (p < 0.86 && p > bestP) { bestP = p; best = i; }
      }
      frontP.current = bestP;
      if (best !== frontIdx) { frontIdx = best; setFront(best); }
      if (visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { last = performance.now(); raf = requestAnimationFrame(draw); }
    });
    io.observe(el);
    raf = requestAnimationFrame(draw); // first paint even before the observer fires
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [list]);

  // Next: push the current front tool past the viewer. Prev: pull the one before it back.
  const step = (d: number) => {
    const { span, gap } = geo.current;
    jump.current += d > 0 ? (0.87 - frontP.current) * span : (0.8 - (frontP.current + gap)) * span;
  };
  const cats = skills.map((g) => g.category);
  const cur = list[front] ?? list[0];

  return (
    <div className="mb-12">
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label={tr('Filter the stream')}>
        <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Filter the stream /')}</span>
        {['all', ...cats].map((c) => {
          const on = c === filter;
          const n = c === 'all' ? all.length : all.filter((x) => x.cat === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => { setFilter(c); time.current = 0; }}
              className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${on ? 'border-ember bg-ember text-night' : 'border-line text-fog-3 hover:border-ember/60 hover:text-fog'}`}
            >
              {c === 'all' ? tr('All skills') : short(c)} <span className="opacity-60">{String(n).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>

      <div
        ref={stage}
        className="relative h-[380px] overflow-hidden border border-line bg-night sm:h-[480px] lg:h-[520px]"
        style={{ perspective: '900px', perspectiveOrigin: '50% 50%' }}
        aria-label={tr('Technologies, now showing {name}', { name: cur?.name ?? '' })}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(40rem_24rem_at_50%_50%,rgba(239,68,68,0.16),transparent_70%)]" />
        <CodeStream className="opacity-60" />
        <div className="absolute left-4 right-4 top-3 z-[2000] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" />{tr('Live technology transmission')}</span>
          <span className="hidden sm:inline">{tr('Multi-depth / Z-axis')}</span>
        </div>

        <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
          {list.map((it, i) => (
            <span
              key={it.name}
              ref={(n) => { nodes.current[i] = n; }}
              className="absolute left-0 top-0 whitespace-nowrap font-tight text-5xl font-semibold uppercase leading-none tracking-[-0.03em] text-[#f1e4d3] will-change-transform sm:text-7xl"
              style={{ opacity: 0 }}
            >
              {it.name}
            </span>
          ))}
        </div>

        <div className="absolute bottom-3 left-4 right-4 z-[2000] flex items-end justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Far')} <span className="mx-1 inline-block h-px w-10 bg-fog-3/60 align-middle" /> {tr('Near')}</span>
          <span className="text-center">
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-ember-soft">{String((front < 0 ? 0 : front) + 1).padStart(2, '0')} / {cur ? short(cur.cat) : ''}</span>
            <span className="block font-tight text-lg font-semibold uppercase tracking-tight text-fog">{cur?.name}</span>
          </span>
          <span className="font-display text-xl italic text-fog-2">
            {String((front < 0 ? 0 : front) + 1).padStart(2, '0')}/{String(list.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
          {tr('The technologies')} <span className="ml-2 font-display text-sm normal-case tracking-normal text-fog-2">{tr('Many tools. One direction.')} <em className="text-ember-soft">{tr('Always moving forward.')}</em></span>
        </p>
        <div className="flex gap-2">
          {[
            { label: tr('Prev'), icon: <ArrowLeft className="h-3 w-3" />, on: () => step(-1) },
            { label: paused ? tr('Play') : tr('Pause'), icon: paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />, on: () => setPaused((p) => !p) },
            { label: tr('Next'), icon: <ArrowRight className="h-3 w-3" />, on: () => step(1) },
          ].map((b) => (
            <button key={b.label} type="button" onClick={b.on} className="flex items-center gap-1.5 border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-2 transition-colors hover:border-ember hover:text-fog">
              {b.icon}
              {b.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
