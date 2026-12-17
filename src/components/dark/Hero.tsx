import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Plus, Rule } from './Section';
import { projects } from '../../data/projects';
import { deployments } from '../../data/deployments';
import { researchItems } from '../../data/research';
import { skills } from '../../data/skills';
import { CountUp } from './CountUp';
import { Magnetic } from './Magnetic';
import { GridPatch } from './GridPatch';
import { HeroGlow } from './Showcase';
import { RollText, SpinBadge, floodHandlers, JellyText } from '../fx/Motion';

const ease = [0.16, 1, 0.3, 1] as const;
const D = 1.7; // after preloader

const lines = ['I build systems', 'where precision', 'and concurrency'];

export const Hero: React.FC = () => (
  <section id="top" className="relative pt-14">
    <div className="relative mx-auto max-w-6xl border-x border-line px-5 sm:px-8">
      <HeroGlow />
      <GridPatch at="78% 42%" size="30% 38%" />
      <div className="relative grid items-center gap-12 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <motion.a
            href="#work"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: D - 0.1, duration: 0.6, ease }}
            className="group mb-6 inline-flex max-w-full items-center gap-3 border border-ember/40 bg-ember/10 py-1.5 pl-1.5 pr-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fog transition-colors hover:border-ember hover:bg-ember/20 sm:text-[11px]"
          >
            <span className="shrink-0 bg-ember px-2 py-0.5 text-white">🌏 International</span>
            <span className="truncate">2026 Shenzhen FinTechathon · RELAY agent wallet</span>
            <span className="shrink-0 text-ember-soft transition-transform group-hover:translate-x-1">→</span>
          </motion.a>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: D, duration: 0.6 }}
            className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ember-soft"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" />
            Full-stack · AI systems · Optimization · Research
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: D + 0.05, duration: 0.6, ease }}
            className="mt-6 font-tight text-xl tracking-tight text-fog-2 sm:text-2xl"
          >
            Hi, I&apos;m <JellyText text="Tanmoy Chowdhury Turjo" className="text-fog" />
            <motion.span
              aria-hidden="true"
              className="ml-2 inline-block origin-[70%_70%]"
              animate={{ rotate: [0, 16, -8, 16, -4, 10, 0] }}
              transition={{ delay: D + 0.6, duration: 1.6 }}
            >
              👋
            </motion.span>
          </motion.p>

          <h1 className="mt-4 font-tight text-[2.75rem] font-medium leading-[0.98] tracking-[-0.045em] text-fog sm:text-6xl lg:text-[4.6rem]">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: D + 0.1 + i * 0.1, duration: 0.9, ease }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="relative inline-block"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ delay: D + 0.4, duration: 0.9, ease }}
              >
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.08em] inset-y-[0.08em] origin-left bg-ember"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: D + 1.1, duration: 0.7, ease }}
                />
                <span className="relative">actually matter.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: D + 0.7, duration: 0.7, ease }}
            className="mt-8 max-w-xl text-base leading-relaxed text-fog-2 sm:text-lg"
          >
            I&apos;m a full-stack &amp; AI systems engineer studying CSE at AUST — building hyper-local routing engines,
            exact microgrid LP optimization, high-concurrency databases and verifiable multi-LLM evaluation pipelines.
            Most of it started at a hackathon and kept going afterwards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: D + 0.85, duration: 0.7, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Magnetic>
            <a
              href="#work"
              {...floodHandlers}
              className="flood group inline-flex items-center gap-2 bg-fog px-5 py-3 text-sm font-medium text-night transition-colors duration-300 hover:text-white"
            >
              <RollText text="View my work" />
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            </Magnetic>
            <Magnetic>
            <a
              href="#contact"
              {...floodHandlers}
              className="flood group inline-flex items-center gap-2 border border-line-strong px-5 py-3 text-sm font-medium text-fog transition-colors duration-300 hover:border-ember hover:text-white"
            >
              <RollText text="Let's talk" />
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: D + 0.3, duration: 1.1, ease }}
          className="mx-auto w-full max-w-[380px]"
        >
          <div className="group relative aspect-[1/1.08] w-full">
            {/* offset glow card: a blurred, saturated copy of the photo */}
            <div className="absolute bottom-0 left-[9%] right-0 top-[9%] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(239,68,68,0.45)]">
              <img src="/turjo.jpg" alt="" aria-hidden="true" className="h-full w-full scale-125 object-cover blur-2xl saturate-200 transition-transform duration-[1200ms] group-hover:scale-[1.35]" />
            </div>
            {/* the photo itself, sharp */}
            <div className="absolute bottom-[9%] left-0 right-[9%] top-0 overflow-hidden rounded-[1.6rem] border-[3px] border-fog/85 bg-night-2 shadow-[0_24px_50px_-22px_rgba(0,0,0,0.8)]">
              <img src="/turjo.jpg" alt="Tanmoy Chowdhury Turjo" width={900} height={900} className="h-full w-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.04]" />
            </div>
            <span aria-hidden="true" className="absolute right-[4%] top-[4%] h-2.5 w-2.5 rounded-full bg-ember shadow-[0_0_14px_#ef4444]" />
            <SpinBadge
              href="#contact"
              label="Open to internships: get in touch"
              text="Open to internships ✦ Backend & AI ✦ "
              delay={D + 1.3}
              className="absolute -left-3 bottom-[4%] h-24 w-24 sm:-left-6 sm:h-28 sm:w-28"
            />
          </div>
          <p className="mt-5 text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fog-3">
            Based in Dhaka · CSE @ AUST
            <br />
            Building at the intersection of systems &amp; AI
          </p>
        </motion.div>
      </div>
      <Rule />
      <motion.ul
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: D + 1 } } }}
        className="grid grid-cols-2 lg:grid-cols-4"
      >
        {[
          [projects.length, 'Systems engineered'],
          [deployments.length, 'Live deployments'],
          [researchItems.length, 'Research works'],
          [skills.flatMap((g) => g.items).length, 'Tools in the box'],
        ].map(([n, l], i) => (
          <motion.li
            key={l as string}
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className={`group relative py-6 pl-1 pr-4 sm:py-8 ${i % 2 === 0 ? 'border-r border-line' : 'lg:border-r lg:border-line'} ${i < 2 ? 'border-b border-line lg:border-b-0' : ''} ${i === 3 ? 'lg:border-r-0' : ''} ${i > 0 ? 'sm:pl-6' : ''}`}
          >
            <p className="font-tight text-5xl font-medium tracking-[-0.04em] text-fog transition-colors duration-300 group-hover:text-ember-soft sm:text-6xl">
              <CountUp to={n as number} pad />
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{l}</p>
          </motion.li>
        ))}
      </motion.ul>
      <Plus className="-bottom-[6px] -left-[4px]" />
      <Plus className="-bottom-[6px] -right-[4px]" />
    </div>
  </section>
);
