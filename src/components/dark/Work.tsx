import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { Section } from './Section';
import { GithubIcon } from '../Icons';
import { ProjectCover } from './ProjectCover';
import { BrowserShot } from './BrowserShot';

export const Work: React.FC<{ onOpen: (p: Project) => void }> = ({ onOpen }) => (
  <Section
    id="work"
    index="02"
    name="Selected work"
    title="Things I've engineered, shipped and kept improving."
    intro="A collection of systems where software, data and AI meet real constraints — most of them live on the web right now."
  >
    <ul className="mb-16 border-t border-line">
      {projects.map((p, i) => (
        <motion.li
          key={p.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -60px 0px' }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          data-cursor="Open ↗"
          className="group relative border-b border-line"
        >
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0 bg-night-2 transition-all duration-500 group-hover:w-full" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-ember transition-transform duration-500 group-hover:scale-y-100" />
          <div className="relative grid gap-4 px-1 py-8 sm:px-4 lg:grid-cols-[80px_1.1fr_1.3fr_auto] lg:items-start lg:gap-8">
            <span className="font-mono text-[11px] text-fog-3">P/{String(i + 1).padStart(3, '0')}</span>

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
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" /> Live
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
                    [ Live ↗ ]
                  </a>
                )}
                <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-fog-2 transition-colors hover:text-ember-soft">
                  [ <GithubIcon className="h-3 w-3" /> Source ↗ ]
                </a>
              </div>
              <button onClick={() => onOpen(p)} className="mt-5 block w-full max-w-[360px] transition-transform duration-500 group-hover:-translate-y-1" aria-label={`Open ${p.title} case study`}>
                {p.screenshot ? (
                  <BrowserShot src={p.screenshot} url={p.liveUrl} title={p.title} className="transition-colors duration-500 group-hover:border-ember/60" />
                ) : (
                  <ProjectCover id={p.id} className="aspect-[200/130] transition-colors duration-500 group-hover:border-ember/60" />
                )}
              </button>
            </div>

            <button
              onClick={() => onOpen(p)}
              className="inline-flex w-fit items-center gap-1.5 self-start justify-self-start whitespace-nowrap border border-ember/50 bg-ember/10 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft transition-all duration-300 hover:border-ember hover:bg-ember hover:text-white hover:shadow-[0_6px_22px_-8px_rgba(239,68,68,0.7)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ember lg:justify-self-end"
            >
              Case study
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </div>
        </motion.li>
      ))}
    </ul>
  </Section>
);
