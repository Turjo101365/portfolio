import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { Section } from './Section';
import { GithubIcon } from '../Icons';
import { ProjectCover } from './ProjectCover';
import { BrowserShot } from './BrowserShot';
import { Tilt } from './Effects';
import { HoverBadge, ClipReveal } from './Showcase';
import { tr } from '../../i18n';

/** Filters for the project list; a project can sit under more than one. */
const FILTERS: { id: string; label: string; test: (p: Project) => boolean }[] = [
  { id: 'all', label: tr('All projects'), test: () => true },
  { id: 'fullstack', label: tr('Full-stack'), test: (p) => /Full-Stack/i.test(p.category) },
  { id: 'ai', label: tr('AI & ML'), test: (p) => /\bAI\b|LLM|Vision/i.test(p.category) },
  { id: 'geo', label: tr('Geo & Earth'), test: (p) => /GIS|Earth|Agri/i.test(p.category) },
  { id: 'backend', label: tr('Backend'), test: (p) => /Backend|Optimization/i.test(p.category) },
  { id: 'web3', label: tr('Web3'), test: (p) => /Web3/i.test(p.category) },
];

export const Work: React.FC<{ onOpen: (p: Project) => void }> = ({ onOpen }) => {
  const [filter, setFilter] = useState('all');
  const active = FILTERS.find((f) => f.id === filter) ?? FILTERS[0];
  const shown = projects.filter(active.test);
  return (
  <Section
    id="work"
    index="04"
    bigWord={tr('Work')}
    accent={tr('built to ship.')}
    count={{ n: projects.length, label: tr('projects'), note: tr('Full-stack, AI, geo and Web3') }}
    name={tr('Selected work')}
    title={tr('Things I\'ve engineered, shipped and kept improving.')}
    intro={tr('A collection of systems where software, data and AI meet real constraints — most of them live on the web right now.')}
  >
    <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label={tr('Filter projects')}>
      <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Filter the archive /')}</span>
      {FILTERS.map((f) => {
        const n = projects.filter(f.test).length;
        if (!n) return null;
        const on = f.id === filter;
        return (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            aria-pressed={on}
            className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
              on ? 'border-ember bg-ember text-white' : 'border-line text-fog-2 hover:border-ember/60 hover:text-fog'
            }`}
          >
            {f.label}
            <span className={on ? 'text-white/80' : 'text-fog-3'}>{String(n).padStart(2, '0')}</span>
          </button>
        );
      })}
      <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3" aria-live="polite">
        {tr('Showing')} {String(shown.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
      </span>
    </div>
    <ul className="mb-16 border-t border-line">
      <AnimatePresence initial={false} mode="popLayout">
      {shown.map((p) => (
        <motion.li
          layout
          exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
          key={p.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -60px 0px' }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          data-cursor={tr('Open ↗')}
          className="group relative border-b border-line"
        >
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0 bg-night-2 transition-all duration-500 group-hover:w-full" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-ember transition-transform duration-500 group-hover:scale-y-100" />
          <div className="relative grid gap-4 px-1 py-8 sm:px-4 lg:grid-cols-[80px_1.1fr_1.3fr_auto] lg:items-start lg:gap-8">
            <span className="font-mono text-[11px] text-fog-3">P/{String(projects.indexOf(p) + 1).padStart(3, '0')}</span>

            <div>
              <button
                onClick={() => onOpen(p)}
                className="text-left font-tight text-3xl font-medium tracking-[-0.03em] text-fog transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl"
              >
                {p.title}
              </button>
              <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                {p.isLive && (
                  <span className="flex items-center gap-1.5 text-ember-soft">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" /> {tr('Live')}
                  </span>
                )}
                <span className="text-fog-3">{p.year}</span>
                {p.badgeLabel && <span className="text-fog-3">· {p.badgeLabel}</span>}
              </div>
              {p.award && (
                <p className="mt-3 inline-flex items-center gap-2 border border-ember/40 bg-ember/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft">
                  {p.award}
                </p>
              )}
            </div>

            <div>
              <p className="text-[15px] leading-relaxed text-fog-2">{p.tagline}</p>
              <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-fog-3">
                {p.technologies.slice(0, 6).join(' · ')}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.14em]">
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-fog-2 transition-colors hover:text-ember-soft">
                    {tr('[ Live ↗ ]')}
                  </a>
                )}
                <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-fog-2 transition-colors hover:text-ember-soft">
                  [ <GithubIcon className="h-3 w-3" /> {tr('Source ↗ ]')}
                </a>
              </div>
              <button onClick={() => onOpen(p)} className="mt-5 block w-full max-w-[360px] transition-transform duration-500 group-hover:-translate-y-1" aria-label={tr('Open {title} case study', { title: p.title })}>
                {p.screenshot ? (
                  <HoverBadge><ClipReveal><Tilt max={6}><BrowserShot parallax src={p.screenshot} url={p.liveUrl} title={p.title} className="transition-colors duration-500 group-hover:border-ember/60" /></Tilt></ClipReveal></HoverBadge>
                ) : (
                  <ProjectCover id={p.id} className="aspect-[200/130] transition-colors duration-500 group-hover:border-ember/60" />
                )}
              </button>
            </div>

            <button
              onClick={() => onOpen(p)}
              className="inline-flex w-fit items-center gap-1.5 self-start justify-self-start whitespace-nowrap border border-ember/50 bg-ember/10 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft transition-all duration-300 hover:border-ember hover:bg-ember hover:text-white hover:shadow-[0_6px_22px_-8px_rgba(239,68,68,0.7)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ember lg:justify-self-end"
            >
              {tr('Case study')}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </div>
        </motion.li>
      ))}
      </AnimatePresence>
    </ul>
  </Section>
  );
};
