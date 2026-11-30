import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { deployments } from '../data/deployments';
import { projects } from '../data/projects';
import { researchItems } from '../data/research';
import { awards } from '../data/awards';
import { NetworkCanvas } from './fx/NetworkCanvas';
import { Magnetic } from './fx/Magnetic';
import { CountUp } from './fx/CountUp';
import { TiltCard } from './fx/TiltCard';

interface HeroProps {
  onOpenContact: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;
/** Hero entrance starts after the preloader slides away. */
const D = 1.7;

const roles = [
  'hyper-local transit routing engines',
  'exact microgrid LP optimization',
  'high-concurrency transactional databases',
  'verifiable multi-LLM evaluation pipelines',
  'zero-cloud on-device AI',
];

/** Rotating, typed-out focus line. */
const Typewriter: React.FC<{ words: string[] }> = ({ words }) => {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const done = !deleting && text === word;
    const empty = deleting && text === '';
    const delay = done ? 1600 : empty ? 300 : deleting ? 28 : 55;
    const id = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setI((v) => v + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, i, words]);

  return (
    <span className="font-semibold text-forest-700">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[3px] animate-blink rounded-full bg-emerald-500" />
    </span>
  );
};

const codeLines: [string, string][][] = [
  [['text-purple-300', 'const '], ['text-sky-300', 'turjo'], ['text-white/70', ' = {']],
  [['text-white/70', '  '], ['text-emerald-300', 'role'], ['text-white/70', ': '], ['text-amber-200', "'Full-Stack & AI'"], ['text-white/70', ',']],
  [['text-white/70', '  '], ['text-emerald-300', 'base'], ['text-white/70', ': '], ['text-amber-200', "'Dhaka, BD'"], ['text-white/70', ',']],
  [['text-white/70', '  '], ['text-emerald-300', 'studies'], ['text-white/70', ': '], ['text-amber-200', "'CSE @ AUST'"], ['text-white/70', ',']],
  [['text-white/70', '  '], ['text-emerald-300', 'stack'], ['text-white/70', ': ['], ['text-amber-200', "'TS'"], ['text-white/70', ', '], ['text-amber-200', "'Py'"], ['text-white/70', ', '], ['text-amber-200', "'C#'"], ['text-white/70', '],']],
  [['text-white/70', '  '], ['text-emerald-300', 'loves'], ['text-white/70', ': ['], ['text-amber-200', "'graphs'"], ['text-white/70', ', '], ['text-amber-200', "'LP'"], ['text-white/70', ', '], ['text-amber-200', "'LLMs'"], ['text-white/70', '],']],
  [['text-white/70', '  '], ['text-emerald-300', 'shipping'], ['text-white/70', ': '], ['text-purple-300', 'true'], ['text-white/70', ',']],
  [['text-white/70', '};']],
];

const CodeCard: React.FC = () => (
  <TiltCard className="shadow-2xl shadow-forest-900/25" glow="rgba(16,185,129,0.18)" max={9}>
    <div className="relative z-10 bg-gradient-to-br from-[#0b1f14] via-[#0d2618] to-[#102e1d] text-[13px]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-white/40">turjo.config.ts</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> live
        </span>
      </div>
      <pre className="overflow-hidden px-5 py-5 font-mono leading-7">
        {codeLines.map((parts, li) => (
          <motion.div
            key={li}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: D + 0.4 + li * 0.12, duration: 0.45, ease }}
            className="whitespace-pre"
          >
            <span className="mr-4 select-none text-white/20">{li + 1}</span>
            {parts.map(([cls, t], pi) => (
              <span key={pi} className={cls}>
                {t}
              </span>
            ))}
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: D + 1.5 }}
          className="mt-1 whitespace-pre text-white/50"
        >
          <span className="mr-4 select-none text-white/20">9</span>
          <span className="text-emerald-400">❯</span> npm run ship
          <span className="ml-1 inline-block h-4 w-2 translate-y-[3px] animate-blink bg-emerald-400" />
        </motion.div>
      </pre>
    </div>
  </TiltCard>
);

const floatingChips = [
  { label: 'Dijkstra / A*', cls: '-left-12 top-6', delay: 0 },
  { label: 'HiGHS LP', cls: '-right-8 top-24', delay: 0.8 },
  { label: 'UPDLOCK, ROWLOCK', cls: '-left-14 bottom-14', delay: 1.6 },
  { label: 'Multi-LLM Jury', cls: '-right-6 -bottom-5', delay: 2.4 },
];

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.1]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  const hackathons = awards.filter((a) => a.type === 'hackathon').length;
  const stats = [
    { value: projects.length, label: 'Systems engineered' },
    { value: deployments.length, label: 'Live deployments' },
    { value: researchItems.length, label: 'Research works' },
    { value: hackathons, label: 'Hackathon builds' },
  ];

  const highlights = [
    { color: 'bg-forest-700', text: 'text-forest-700', title: 'AI Systems & Hackathons', body: 'BUP CSE Fest & AUST CSE Carnival AI Build Hackathon Projects' },
    { color: 'bg-indigo', text: 'text-indigo', title: 'Architectural Rigor', body: 'Database row-level concurrency locking & exact LP optimization' },
    { color: 'bg-teal', text: 'text-teal', title: 'Shipped & Live', body: `${deployments.length} full-stack & AI production deployments active on the web` },
  ];

  const socials = [
    { href: 'https://github.com/Turjo101365', label: 'GitHub', icon: <GithubIcon className="h-4 w-4" />, ext: true },
    { href: 'https://linkedin.com', label: 'LinkedIn', icon: <LinkedinIcon className="h-4 w-4" />, ext: true },
    { href: 'mailto:turjo5892@gmail.com', label: 'Email', icon: <Mail className="h-4 w-4" />, ext: false },
  ];

  return (
    <section ref={ref} id="top" className="relative -mx-6 px-6 pb-16 pt-12 sm:pt-20">
      {/* ── Animated background (full-bleed) ── */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-28 bottom-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden">
        <div className="aurora absolute inset-0" />
        <div className="blob absolute -left-32 -top-10 h-[460px] w-[460px] rounded-full bg-emerald-300/30 blur-3xl" />
        <div className="blob blob-2 absolute -right-24 top-24 h-[420px] w-[420px] rounded-full bg-teal-200/40 blur-3xl" />
        <div className="blob blob-3 absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-lime-200/40 blur-3xl" />
        <div className="grid-field absolute inset-0 opacity-40" />
        <NetworkCanvas className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
          {/* ── Left: copy ── */}
          <motion.div style={{ y: contentY, opacity: contentOpacity }}>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: D, duration: 0.7, ease }}
              className="label mb-7 flex flex-wrap items-center gap-3 text-forest-700"
            >
              <motion.span
                aria-hidden="true"
                className="h-px w-8 origin-left bg-forest-700"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: D + 0.1, duration: 0.6 }}
              />
              Dhaka, Bangladesh
              <span className="inline-flex items-center gap-1 rounded-full border border-rule bg-white/80 px-2.5 py-0.5 text-[10px] text-forest-700 shadow-sm">
                <Sparkles className="h-3 w-3 animate-spin-slow" /> Welcome to my corner of the web
              </span>
            </motion.p>

            <h1 className="font-display text-[3rem] font-bold leading-[1.02] tracking-tight text-ink sm:text-7xl lg:text-[4.6rem]">
              {['Tanmoy', 'Chowdhury'].map((word, wi) => (
                <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom">
                  {word.split('').map((ch, ci) => (
                    <motion.span
                      key={ci}
                      className="inline-block"
                      initial={{ y: '115%', rotate: 8 }}
                      animate={{ y: '0%', rotate: 0 }}
                      transition={{ delay: D + 0.05 + wi * 0.25 + ci * 0.035, duration: 0.8, ease }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
              ))}
              <span className="inline-block whitespace-nowrap">
                <span className="inline-block overflow-hidden pb-2 align-bottom">
                  <motion.span
                    className="text-gradient-animated inline-block"
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: D + 0.65, duration: 0.9, ease }}
                  >
                    Turjo
                  </motion.span>
                </span>
                <motion.span
                  aria-hidden="true"
                  className="ml-3 inline-block origin-[70%_70%] text-[0.62em]"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1, rotate: [0, 18, -8, 18, -4, 10, 0] }}
                  transition={{ delay: D + 1.1, duration: 1.6 }}
                >
                  👋
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: D + 0.8, duration: 0.7, ease }}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <span className="label shimmer relative overflow-hidden rounded-md bg-forest-900 px-3 py-1.5 text-white shadow-sm">
                Full-Stack & AI Systems · Python, C#, TypeScript, LLMs
              </span>
              <span className="label flex items-center gap-2 rounded-md border border-rule bg-white/90 px-3 py-1.5 text-ink-2 shadow-sm backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                Available for software & AI engineering
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: D + 0.95, duration: 0.7, ease }}
              className="mt-8 min-h-[4.5rem] max-w-2xl font-display text-xl leading-[1.5] text-ink-2 sm:min-h-[2.4rem] sm:text-[1.5rem]"
            >
              I build <Typewriter words={roles} />
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: D + 1.05, duration: 0.7, ease }}
              className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-3 sm:text-base"
            >
              Systems where precision, concurrency, and real-world constraints matter. Computer Science &amp;
              Engineering at AUST. Most of this started at a hackathon and kept going afterwards.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: D + 1.2, duration: 0.7, ease }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#work"
                  className="btn-shine group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-r from-[#1c3c18] via-[#2e5d26] to-[#0f766e] bg-[length:200%_100%] px-7 py-3.5 text-sm font-semibold tracking-tight text-white shadow-lg shadow-emerald-950/20 transition-[background-position,box-shadow] duration-500 hover:bg-[position:100%_0] hover:shadow-xl hover:shadow-emerald-900/30"
                >
                  View selected work
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>

              <Magnetic>
                <button
                  onClick={onOpenContact}
                  className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-rule bg-white/90 px-7 py-3.5 text-sm font-semibold tracking-tight text-ink shadow-sm backdrop-blur transition-all hover:border-forest-700 hover:text-forest-700 hover:shadow-md"
                >
                  <Mail className="h-4 w-4 transition-transform group-hover:-rotate-12 group-hover:scale-110" />
                  Contact
                </button>
              </Magnetic>

              <div className="flex items-center gap-2 lg:ml-3">
                {socials.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.ext ? '_blank' : undefined}
                    rel={s.ext ? 'noreferrer' : undefined}
                    aria-label={s.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: D + 1.35 + i * 0.08, type: 'spring', stiffness: 260, damping: 15 }}
                    whileHover={{ y: -4, rotate: -8 }}
                    whileTap={{ scale: 0.9 }}
                    className="rounded-full border border-rule bg-white/90 p-3 text-ink-2 shadow-sm backdrop-blur transition-colors hover:border-forest-700 hover:bg-forest-700 hover:text-white"
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: animated code card ── */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: D + 0.2, duration: 1, ease }}
            className="relative mx-auto hidden w-full max-w-md md:block"
          >
            <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-emerald-400/30 via-teal-300/20 to-lime-300/30 blur-2xl" />
            <div className="relative animate-float-slow">
              <CodeCard />
            </div>
            {floatingChips.map((c) => (
              <motion.span
                key={c.label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: D + 1.4 + c.delay * 0.2, type: 'spring', stiffness: 200, damping: 14 }}
                className={`absolute ${c.cls} z-20 hidden lg:block`}
              >
                <span
                  className="block animate-float rounded-full border border-white/70 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-forest-700 shadow-lg shadow-forest-900/10 backdrop-blur"
                  style={{ animationDelay: `${c.delay}s` }}
                >
                  {c.label}
                </span>
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* ── Stats ── */}
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: D + 1.3 } } }}
          className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.li
              key={s.label}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-rule bg-white/80 px-5 py-5 shadow-sm backdrop-blur transition-shadow hover:shadow-xl hover:shadow-forest-900/10"
            >
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-forest-700 to-emerald-400 transition-transform duration-500 group-hover:scale-x-100" />
              <p className="font-display text-4xl font-bold text-ink sm:text-5xl">
                <CountUp to={s.value} />
              </p>
              <p className="label mt-1 text-ink-3">{s.label}</p>
            </motion.li>
          ))}
        </motion.ul>

        {/* ── Highlights ── */}
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: D + 1.6 } } }}
          className="mt-3 grid gap-3 sm:grid-cols-3"
        >
          {highlights.map((h) => (
            <motion.li
              key={h.title}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-rule bg-white/80 px-6 py-5 shadow-sm backdrop-blur transition-shadow hover:shadow-lg"
            >
              <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1.5 ${h.color} transition-all duration-500 group-hover:w-2.5`} />
              <p className={`label ${h.text}`}>{h.title}</p>
              <p className="mt-2 text-[15px] font-medium leading-snug text-ink-2">{h.body}</p>
            </motion.li>
          ))}
        </motion.ul>

        {/* ── Scroll cue ── */}
        <motion.a
          href="#work"
          aria-label="Scroll to projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: D + 2 }}
          className="mx-auto mt-12 hidden w-fit flex-col items-center gap-2 text-ink-3 sm:flex"
        >
          <span className="flex h-10 w-6 justify-center rounded-full border-2 border-ink-3/50 pt-2">
            <span className="h-2 w-1 animate-scroll-dot rounded-full bg-forest-700" />
          </span>
          <span className="label text-[10px]">Scroll</span>
        </motion.a>
      </div>
    </section>
  );
};
