import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { disciplines } from './Expertise';
import { Label, Rule } from './Section';
import { letters, tr } from '../../i18n';

/** Index of the step the scroll is on, out of `n`, for a pinned scene's progress. */
const useStep = (progress: MotionValue<number>, n: number) => {
  const [i, setI] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const next = Math.min(n - 1, Math.max(0, Math.floor(v * n)));
    setI((cur) => (cur === next ? cur : next));
  });
  return i;
};

/* ------------------------------------------------------------------ */
/* Expertise: a pinned stage of giant numbers, one discipline per step */
/* ------------------------------------------------------------------ */

const RailSegment: React.FC<{ progress: MotionValue<number>; i: number; n: number; title: string; active: boolean }> = ({ progress, i, n, title, active }) => {
  const fill = useTransform(progress, [i / n, (i + 1) / n], [0, 1]);
  return (
    <div className="min-w-0">
      <div className="relative h-[2px] bg-line">
        <motion.span style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-ember" />
      </div>
      <p className={`mt-3 truncate font-mono text-[9px] uppercase tracking-[0.14em] transition-colors duration-500 sm:text-[10px] ${active ? 'text-ember-soft' : 'text-fog-3'}`}>
        0{i + 1} <span className="hidden sm:inline">{title}</span>
      </p>
    </div>
  );
};

export const ExpertiseStage: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const n = disciplines.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const i = useStep(scrollYProgress, n);
  const d = disciplines[i];
  const Icon = d.icon;
  return (
    <section id="expertise" data-glass-off className="relative scroll-mt-20">
      <div className="relative mx-auto max-w-6xl border-x border-line px-5 sm:px-8">
        <Rule />
        <div className="grid gap-6 pb-4 pt-16 sm:pt-24 lg:grid-cols-[220px_1fr] lg:gap-10">
          <Label index="03" name={tr('Expertise')} />
          <div>
            <h2 className="font-condensed text-5xl uppercase leading-[0.95] text-fog sm:text-7xl">
              {tr('Four disciplines,')}
              <br />
              {tr('one connected practice.')}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-fog-2 sm:text-lg">
              {tr('I like owning the full stack of a problem — from the interface people touch, down to the solver, the database lock or the model underneath it.')}
            </p>
          </div>
        </div>
      </div>
      <div ref={ref} style={{ height: `${n * 85 + 60}vh` }} className="relative">
        <div className="sticky top-0 flex h-screen flex-col">
          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col border-x border-line px-5 pb-8 pt-20 sm:px-8">
            <div className="grid flex-1 items-center gap-4 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
              {/* giant number */}
              <div className="relative overflow-hidden leading-none">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={i}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                    aria-hidden="true"
                    className="font-condensed text-[34vw] leading-[0.82] text-ember sm:text-[24vh] lg:text-[46vh]"
                  >
                    0{i + 1}
                  </motion.p>
                </AnimatePresence>
              </div>
              {/* copy */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
                    <span className="grid h-7 w-7 place-items-center rounded-full border border-ember/50 text-ember-soft">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    0{i + 1} / 0{n}
                  </p>
                  <h3 className="mt-4 font-condensed text-4xl uppercase leading-[0.95] text-fog sm:text-5xl lg:text-6xl">{d.title}</h3>
                  <p className="mt-2 font-display text-xl italic text-ember-soft sm:text-2xl">{d.verb}{tr('.')}</p>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Flow')}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {d.nodes.map((x, k) => (
                      <React.Fragment key={x}>
                        {k > 0 && <span className="text-fog-3">→</span>}
                        <span className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[10px] text-fog-2">{x}</span>
                      </React.Fragment>
                    ))}
                  </div>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Practice')}</p>
                  <ul className="mt-2 space-y-2">
                    {d.practices.map((p) => (
                      <li key={p.name} className="flex gap-2 text-[13px] leading-snug text-fog-2 sm:text-sm">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                        <span>
                          <span className="text-fog">{p.name}{tr('.')}</span> <span className="hidden sm:inline">{p.body}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 grid grid-cols-4 gap-3 sm:gap-5">
              {disciplines.map((x, k) => (
                <RailSegment key={x.title} progress={scrollYProgress} i={k} n={n} title={x.title} active={k === i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* How I think: pinned statements that blur into one another          */
/* ------------------------------------------------------------------ */

const beliefs = [
  { head: tr('Build for real load.'), body: tr('Backends with explicit row-level locking and transactional safety — systems that hold when people actually use them.') },
  { head: tr('Let solvers do the math.'), body: tr('Strict validation between LLM output and numerical solvers. Never let an LLM do raw math.') },
  { head: tr('Measure, then claim.'), body: tr('Pre-registered hypotheses, exact tests and honest intervals before a result is allowed on a slide.') },
];

/** A grid plane in perspective that streams towards the viewer as the page scrolls. */
const Tunnel: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const pos = useTransform(progress, [0, 1], ['0px 0px', '0px 640px']);
  const plane = 'absolute left-[calc(50%-130vw)] h-[120vh] w-[260vw] bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:80px_80px]';
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [perspective:420px]">
      <motion.div style={{ backgroundPosition: pos, rotateX: 72, transformOrigin: 'top center' }} className={`${plane} top-[55%]`} />
      <motion.div style={{ backgroundPosition: pos, rotateX: -72, transformOrigin: 'bottom center' }} className={`${plane} bottom-[55%]`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0c0b0a_18%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(30rem_16rem_at_50%_52%,rgba(239,68,68,0.10),transparent_70%)]" />
    </div>
  );
};

export const BeliefStage: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const n = beliefs.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const i = useStep(scrollYProgress, n);
  return (
    <section ref={ref} data-glass-off style={{ height: `${n * 80 + 40}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="relative mx-auto h-full max-w-6xl border-x border-line">
          <Tunnel progress={scrollYProgress} />
          <p className="absolute inset-x-0 top-24 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-fog-3">{tr('/ How I think')}</p>
          <div className="absolute inset-0 flex items-center justify-center px-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 1.12, filter: 'blur(14px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-4xl text-center"
              >
                <h2 className="font-condensed text-[17vw] uppercase leading-[0.9] text-fog sm:text-8xl lg:text-[8.5rem]">{beliefs[i].head}</h2>
                <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-fog-2 sm:text-base">{beliefs[i].body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="absolute inset-x-0 bottom-10 flex items-center justify-center gap-3 font-mono text-[10px] text-fog-3">
            <span className="text-ember-soft">0{i + 1}</span>
            <span className="h-px w-10 bg-line-strong" />
            0{n}
          </p>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Word intro: a capsule rises, a word fills it from the bottom, then  */
/* the word copies itself out sideways into a wall and fades. First    */
/* made for Work; now opens other sections too.                        */
/* ------------------------------------------------------------------ */

const COPIES = 7;

const WallRow: React.FC<{ letter: string; spread: MotionValue<number>; sway: MotionValue<number>; row: number; rowVh: number }> = ({ letter, spread, sway, row, rowVh }) => {
  const x = useTransform(sway, (v) => `${Math.sin(v * 6 + row) * 1.2}vw`);
  return (
    <motion.div style={{ x, height: `${rowVh}vh` }} className="relative flex items-center justify-center">
      {Array.from({ length: COPIES * 2 }, (_, k) => {
        const side = k < COPIES ? -1 : 1;
        const step = (k % COPIES) + 1;
        return <Copy key={k} letter={letter} side={side} step={step} spread={spread} rowVh={rowVh} />;
      })}
    </motion.div>
  );
};

const Copy: React.FC<{ letter: string; side: number; step: number; spread: MotionValue<number>; rowVh: number }> = ({ letter, side, step, spread, rowVh }) => {
  const x = useTransform(spread, (s) => `${side * step * s * rowVh * 0.78}vh`);
  const opacity = useTransform(spread, [0, 0.15, 1], [0, 0.5, 1 - step * 0.07]);
  return (
    <motion.span
      aria-hidden="true"
      style={{ x, opacity, fontSize: `${rowVh * 0.94}vh`, WebkitTextStroke: '1px rgba(236,233,228,0.28)' }}
      className="absolute font-condensed leading-none text-transparent"
    >
      {letter}
    </motion.span>
  );
};

export const WordIntro: React.FC<{ word: string; label: string; height?: string }> = ({ word, label, height = '220vh' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const column = letters(word.toUpperCase());
  // Letters stack top to bottom; longer words get shorter rows so the column always fits the screen.
  const rowVh = Math.min(17, 66 / column.length);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const capsuleY = useTransform(p, [0, 0.22], ['40vh', '0vh']);
  const capsuleScale = useTransform(p, [0.22, 0.45], [1, 1.6]);
  const capsuleOpacity = useTransform(p, [0.3, 0.5], [1, 0]);
  const clipTop = useTransform(p, [0.02, 0.22], [100, 0]);
  const clip = useTransform(clipTop, (v) => `inset(${v.toFixed(2)}% 0% 0% 0%)`);
  const spread = useTransform(p, [0.3, 0.7], [0, 1]);
  const fade = useTransform(p, [0.86, 1], [1, 0]);

  const word$ = (
    <>
      {column.map((l, k) => (
        <span key={k} style={{ height: `${rowVh}vh`, fontSize: `${rowVh * 0.94}vh` }} className="flex items-center font-condensed leading-none text-ember">
          {l}
        </span>
      ))}
    </>
  );

  // Reduced motion: no pinning and no scroll-driven movement, just the word in place.
  if (still) {
    return (
      <section data-glass-off aria-label={label} className="relative">
        <div className="relative mx-auto flex max-w-6xl flex-col items-center border-x border-line py-16">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.16em] text-fog-3">/ {label}</p>
          <div aria-hidden="true" className="flex flex-col items-center [zoom:0.6]">{word$}</div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} data-glass-off aria-label={label} style={{ height }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ opacity: fade }} className="relative mx-auto h-full max-w-6xl border-x border-line">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(248,113,113,0.18)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
          {/* wall */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {column.map((l, r) => (
              <WallRow key={r} letter={l} row={r} spread={spread} sway={p} rowVh={rowVh} />
            ))}
          </div>
          {/* capsule */}
          <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
            <motion.div
              style={{ y: capsuleY, scale: capsuleScale, opacity: capsuleOpacity, width: `${Math.max(20, rowVh * 1.2)}vh` }}
              className="h-[72vh] rounded-full border border-ember/40 bg-night/70 shadow-[0_0_80px_rgba(239,68,68,0.12)]"
            />
          </div>
          {/* the word */}
          <motion.div aria-hidden="true" style={{ clipPath: clip }} className="absolute inset-0 flex flex-col items-center justify-center">
            {word$}
          </motion.div>
          <p className="absolute left-5 top-24 font-mono text-[10px] uppercase tracking-[0.16em] text-fog-3 sm:left-8">/ {label}</p>
        </motion.div>
      </div>
    </section>
  );
};

export const WorkIntro: React.FC = () => <WordIntro word={tr('Work')} label={tr('Selected work')} height="280vh" />;
