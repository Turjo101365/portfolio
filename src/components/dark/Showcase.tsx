import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, useVelocity, MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { DotField } from './Extras';
import { DodgeTags, RollText } from '../fx/Motion';
import { pieces, tr } from '../../i18n';

/* ------------------------------------------------------------------ */
/* Project reel: an auto-scrolling strip of real project screenshots. */
/* ------------------------------------------------------------------ */

const shots = projects.filter((p) => p.screenshot);

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Endless strip of real project screenshots. It always drifts; scrolling speeds it up and skews it a little,
 *  hovering slows it down. One copy width is measured so the loop never jumps. */
export const ProjectReel: React.FC = () => {
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const skewTarget = useMotionValue(0);
  const skewX = useSpring(skewTarget, { stiffness: 120, damping: 20 });
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const slow = useRef(1);

  useEffect(() => {
    if (reduced()) return;
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      const el = track.current;
      if (el) {
        const half = el.scrollWidth / 2;
        const v = Math.abs(velocity.get());
        const speed = (0.045 + Math.min(v, 4000) * 0.00004) * slow.current;
        let nx = x.get() - speed * dt;
        if (nx <= -half) nx += half;
        x.set(nx);
        skewTarget.set(Math.max(-6, Math.min(6, -velocity.get() / 400)));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [velocity, x, skewTarget]);

  return (
    <section aria-label={tr('Project reel')} className="relative">
      <div className="relative mx-auto max-w-6xl border-x border-line px-0">
        <div
          className="overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
          onPointerEnter={() => (slow.current = 0.15)}
          onPointerLeave={() => (slow.current = 1)}
        >
          <motion.div ref={track} style={{ x, skewX }} className="flex w-max gap-4 pr-4">
            {[...shots, ...shots].map((p, i) => (
              <a
                key={i}
                href="#work"
                aria-hidden={i >= shots.length}
                tabIndex={i >= shots.length ? -1 : undefined}
                className="group relative block w-[260px] shrink-0 overflow-hidden rounded-2xl border border-line bg-night-2 sm:w-[320px]"
              >
                <img
                  src={p.screenshot}
                  alt={i < shots.length ? tr('{title} screenshot', { title: p.title }) : ''}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-night/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fog backdrop-blur">
                  {tr(p.category)}
                </span>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-night/90 to-transparent px-4 pb-3 pt-10">
                  <span className="font-tight text-sm font-medium text-fog">{p.title}</span>
                  <span className="font-mono text-[10px] text-fog-3">{p.year}</span>
                </span>
              </a>
            ))}
          </motion.div>
        </div>
        <DodgeTags
          className="grid grid-cols-2 gap-y-2 border-t border-line px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3 sm:grid-cols-4 sm:px-8"
          itemClassName="flex w-max items-center gap-2"
          items={[tr('Full-stack systems'), tr('AI & evaluation'), tr('Optimization'), tr('Research')].map((c) => (
            <>
              <span className="h-1.5 w-1.5 bg-ember" />
              {c}
            </>
          ))}
        />
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Scroll-fill statement: words light up one by one as you scroll.    */
/* ------------------------------------------------------------------ */

const Word: React.FC<{ word: string; range: [number, number]; progress: MotionValue<number>; accent?: boolean }> = ({ word, range, progress, accent }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className={`mr-[0.22em] inline-block ${accent ? 'text-ember-soft' : 'text-fog'}`}>
      {word}
    </motion.span>
  );
};

export const ScrollStatement: React.FC<{ text: string; accentWords?: string[]; label?: string }> = ({ text, accentWords = [], label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');
  return (
    <section className="relative">
      <div ref={ref} className="relative mx-auto max-w-6xl border-x border-line px-5 py-20 sm:px-8 sm:py-28">
        {label && <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ember-soft">[ {label} ]</p>}
        <p className="font-condensed text-[13vw] uppercase leading-[0.9] tracking-[-0.01em] sm:text-7xl lg:text-[6.4rem]">
          {words.map((w, i) => (
            <Word
              key={i}
              word={w}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
              accent={accentWords.includes(w.replace(/[.,।]/g, ''))}
            />
          ))}
        </p>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Hover badge: a round label that follows the pointer over a card.   */
/* ------------------------------------------------------------------ */

export const HoverBadge: React.FC<{ children: React.ReactNode; label?: string; className?: string }> = ({ children, label = tr('View case study'), className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 28 });
  const sy = useSpring(y, { stiffness: 300, damping: 28 });
  const [on, setOn] = useState(false);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = ref.current!.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(true)}
      onPointerLeave={() => setOn(false)}
      className={`relative ${className}`}
    >
      {children}
      <motion.span
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="pointer-events-none absolute left-0 top-0 z-20 -ml-12 -mt-12 grid h-24 w-24 place-items-center rounded-full bg-ember text-center font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-white shadow-[0_10px_40px_-8px_rgba(239,68,68,0.7)]"
      >
        <span className="px-3">{label}</span>
      </motion.span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Pill button with an arrow in a circle.                              */
/* ------------------------------------------------------------------ */

export const PillButton: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({ href, children, className = '' }) => (
  <a
    href={href}
    className={`group inline-flex items-center gap-3 rounded-full bg-ember py-2 pl-6 pr-2 text-sm font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-ember-deep ${className}`}
  >
    {typeof children === 'string' ? <RollText text={children} /> : children}
    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
      <ArrowUpRight className="h-4 w-4" />
    </span>
  </a>
);

/* ------------------------------------------------------------------ */
/* Big call to action with floating project thumbnails.               */
/* ------------------------------------------------------------------ */

const floaters: { i: number; className: string; depth: number; rotate: number }[] = [
  { i: 0, className: 'left-[2%] top-[8%] w-32 lg:w-44', depth: 1, rotate: -8 },
  { i: 2, className: 'right-[2%] top-[4%] w-32 lg:w-48', depth: 1.6, rotate: 6 },
  { i: 5, className: 'left-[4%] bottom-[6%] w-28 lg:w-40', depth: 0.7, rotate: 5 },
  { i: 7, className: 'right-[5%] bottom-[8%] w-28 lg:w-40', depth: 1.2, rotate: -6 },
];

/** A project thumbnail that floats around the CTA: pops in, drifts with scroll by its depth,
 *  and leans away from the pointer. */
const Floater: React.FC<{ src: string; className: string; depth: number; rotate: number; index: number; progress: MotionValue<number>; nx: MotionValue<number> }> = ({ src, className, depth, rotate, index, progress, nx }) => {
  const y = useTransform(progress, [0, 1], [`${40 * depth}%`, `${-40 * depth}%`]);
  const px = useSpring(useTransform(nx, (v) => -v * 90 * depth), { stiffness: 60, damping: 18 });
  const pr = useSpring(useTransform(nx, (v) => rotate + v * 6 * depth), { stiffness: 60, damping: 18 });
  return (
    <motion.div
      style={{ y, x: px, rotate: pr }}
      initial={{ scale: 0.3, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-20% 0px' }}
      transition={{ duration: 1.2, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute z-0 hidden md:block ${className}`}
    >
      {/* Grab a picture and throw it: it springs back to its place when let go. */}
      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.5}
        dragTransition={{ bounceStiffness: 320, bounceDamping: 12 }}
        whileHover={{ scale: 1.04 }}
        whileDrag={{ scale: 1.1, rotate: index % 2 ? 6 : -6, zIndex: 30 }}
        data-cursor={tr('Drag')}
        className="relative cursor-grab touch-none overflow-hidden rounded-xl border border-line shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] active:cursor-grabbing"
      >
        <motion.img
          src={src}
          alt=""
          loading="lazy"
          draggable={false}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none aspect-[4/3] w-full object-cover object-top"
        />
      </motion.div>
    </motion.div>
  );
};

/** Headline whose letters rise into place from the middle outwards. The whole line is watched
 *  for visibility (a hidden letter inside its mask never counts as visible on its own). */
const RiseText: React.FC<{ text: string; accent?: string; className?: string }> = ({ text, accent, className = '' }) => {
  const words = text.split(' ');
  const chars = text.replace(/ /g, '').length;
  let n = 0;
  return (
    <motion.span className={className} aria-label={text} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true" className="mr-[0.18em] inline-block overflow-hidden pb-[0.06em] align-bottom">
          {pieces(w).map((c, ci) => {
            const k = n++;
            const fromCenter = Math.abs(k - chars / 2);
            return (
              <motion.span
                key={ci}
                variants={{
                  hidden: { y: '120%', rotate: 6 },
                  show: { y: '0%', rotate: 0, transition: { duration: 1.1, delay: fromCenter * 0.018, ease: [0.16, 1, 0.3, 1] } },
                }}
                className={`inline-block ${accent && w.replace(/[.,]/g, '') === accent ? 'text-ember' : ''}`}
              >
                {c}
              </motion.span>
            );
          })}
        </span>
      ))}
    </motion.span>
  );
};

export const CallToAction: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const nx = useMotionValue(0);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.9]);
  return (
    <section className="relative">
      <div
        ref={ref}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return;
          const r = ref.current!.getBoundingClientRect();
          nx.set((e.clientX - r.left) / r.width - 0.5);
        }}
        onPointerLeave={() => nx.set(0)}
        className="relative mx-auto max-w-6xl overflow-hidden border-x border-line px-5 py-24 sm:px-8 sm:py-36"
      >
        <DotField />
        <motion.div aria-hidden="true" style={{ scale: glow }} className="pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_22rem_at_50%_65%,rgba(239,68,68,0.22),transparent_70%)]" />
        {floaters.map((f, k) =>
          shots[f.i] ? <Floater key={f.i} index={k} src={shots[f.i].screenshot!} className={f.className} depth={f.depth} rotate={f.rotate} progress={scrollYProgress} nx={nx} /> : null,
        )}
        <div className="pointer-events-none relative z-10 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ember-soft">{tr('[ Start a project ]')}</p>
          <h2 className="mx-auto mt-5 max-w-[15ch] font-condensed text-[15vw] uppercase leading-[0.9] text-fog sm:text-8xl lg:text-[7.5rem]">
            <RiseText text={tr('Let\'s turn your idea into a system that ships.')} accent={tr('ships')} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mx-auto mt-6 max-w-md font-display text-xl italic text-fog-2"
          >
            {tr('Built to be used, not just shown.')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.6 }}
            className="pointer-events-auto mt-8 flex justify-center"
          >
            <PillButton href="#contact-form">{tr('Get in touch')}</PillButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Clip reveal: content wipes up into view, the inside drifts slightly. */
/* ------------------------------------------------------------------ */

export const ClipReveal: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <motion.div
    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    transition={{ duration: 1.3, ease: [0.83, 0, 0.17, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ------------------------------------------------------------------ */
/* Hero glow: two drifting colour blobs and one that follows the pointer. */
/* ------------------------------------------------------------------ */

export const HeroGlow: React.FC = () => {
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const sx = useSpring(gx, { stiffness: 30, damping: 20 });
  const sy = useSpring(gy, { stiffness: 30, damping: 20 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      gx.set(e.clientX - window.innerWidth * 0.5);
      gy.set(e.clientY - window.innerHeight * 0.45);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [gx, gy]);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ x: [0, 120, -60, 0], y: [0, 60, -40, 0], scale: [1, 1.15, 0.9, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[8%] top-[10%] h-[26rem] w-[26rem] rounded-full bg-ember/15 blur-[90px]"
      />
      <motion.div
        animate={{ x: [0, -140, 80, 0], y: [0, -50, 70, 0], scale: [1, 0.9, 1.2, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[6%] top-[30%] h-[22rem] w-[22rem] rounded-full bg-[#7c3aed]/12 blur-[90px]"
      />
      <motion.div style={{ x: sx, y: sy }} className="absolute left-1/2 top-[45%] -ml-40 -mt-40 h-80 w-80 rounded-full bg-ember-soft/10 blur-[80px]" />
    </div>
  );
};
