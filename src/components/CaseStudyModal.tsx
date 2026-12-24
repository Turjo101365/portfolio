import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, Check, Link2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../types';
import { projects } from '../data/projects';
import { projectUrl } from '../useProjectLink';
import { ProjectCover } from './dark/ProjectCover';
import { BrowserShot } from './dark/BrowserShot';
import { Scramble } from './dark/Scramble';
import { tr } from '../i18n';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate?: (p: Project) => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

const Block: React.FC<{ n: string; title: string; children: React.ReactNode; delay: number }> = ({ n, title, children, delay }) => (
  <motion.section
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.6, ease }}
    className="grid gap-3 border-t border-line py-7 sm:grid-cols-[140px_1fr] sm:gap-6"
  >
    <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em]">
      <span className="text-ember-soft">[{n}]</span>
      <br />
      <span className="text-fog-3">{title}</span>
    </p>
    <div className="min-w-0 text-[15px] leading-relaxed text-fog-2">{children}</div>
  </motion.section>
);

/** Copies the address of this case study; if the browser refuses, it shows the address to copy by hand. */
const CopyLink: React.FC<{ project: Project }> = ({ project }) => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    const { href } = projectUrl(project);
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
    } catch {
      window.prompt(tr('Copy this link'), href);
    }
  };
  const Icon = copied ? Check : Link2;
  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-2 border border-line-strong px-4 py-2.5 text-sm font-medium text-fog transition-colors hover:border-ember"
    >
      <Icon className="h-4 w-4" /> <span aria-live="polite">{copied ? tr('Link copied') : tr('Copy link')}</span>
    </button>
  );
};

/** Full-height editorial case-study drawer. */
export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose, onNavigate }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const idx = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const next = idx >= 0 ? projects[(idx + 1) % projects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="cs"
          className="fixed inset-0 z-[100] flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <motion.aside
            key={project.id}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={tr('{title} case study', { title: project.title })}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.65, ease }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-line bg-night"
          >
            <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-night/90 px-6 py-4 backdrop-blur sm:px-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
                <span className="text-ember-soft">{tr('Case study')}</span> · P/{String(idx + 1).padStart(3, '0')} · {project.year}
              </p>
              <button
                onClick={onClose}
                aria-label={tr('Close')}
                className="group flex items-center gap-2 border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-2 transition-colors hover:border-ember hover:text-fog"
              >
                Esc <X className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
              </button>
            </header>

            <div className="flex-1 px-6 pb-10 sm:px-10">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="mt-10 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft"
              >
                {tr(project.category)}
              </motion.p>
              <h2 className="mt-3 overflow-hidden font-tight text-4xl font-medium leading-[1] tracking-[-0.04em] text-fog sm:text-6xl">
                <motion.span className="block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }}>
                  {project.title}
                </motion.span>
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="mt-4 max-w-xl text-lg leading-relaxed text-fog-2"
              >
                {project.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.7, ease }}
                className="mt-8"
              >
                {project.screenshot ? (
                  <BrowserShot src={project.screenshot} url={project.liveUrl} title={project.title} eager />
                ) : (
                  <ProjectCover id={project.id} className="aspect-[200/90]" />
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex flex-wrap gap-3"
              >
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 bg-fog px-4 py-2.5 text-sm font-medium text-night transition-colors hover:bg-ember hover:text-white"
                  >
                    {tr('Open live app')} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 border border-line-strong px-4 py-2.5 text-sm font-medium text-fog transition-colors hover:border-ember"
                >
                  <GithubIcon className="h-4 w-4" /> {tr('Source')} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </a>
                <CopyLink project={project} />
              </motion.div>

              {project.caseStudy.metrics && (
                <motion.dl
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.6 }}
                  className="mt-10 grid border-l border-t border-line sm:grid-cols-3"
                >
                  {project.caseStudy.metrics.map((m) => (
                    <div key={m.label} className="border-b border-r border-line p-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{m.label}</dt>
                      <dd className="mt-2 font-tight text-xl font-medium tracking-tight text-fog">{m.value}</dd>
                    </div>
                  ))}
                </motion.dl>
              )}

              <div className="mt-10">
                <Block n="01" title={tr('Overview')} delay={0.6}>
                  {project.caseStudy.overview}
                </Block>
                <Block n="02" title={tr('Problem')} delay={0.66}>
                  {project.caseStudy.problem}
                </Block>
                <Block n="03" title={tr('Solution')} delay={0.72}>
                  {project.caseStudy.technicalSolution}
                </Block>
                {project.caseStudy.architectureDiagram && (
                  <Block n="04" title={tr('Architecture')} delay={0.76}>
                    <pre className="overflow-x-auto border border-line bg-night-2 p-4 font-mono text-[11px] leading-relaxed text-fog-2">
                      {project.caseStudy.architectureDiagram}
                    </pre>
                  </Block>
                )}
                <Block n={project.caseStudy.architectureDiagram ? '05' : '04'} title={tr('Highlights')} delay={0.78}>
                  <ul className="space-y-2.5">
                    {project.caseStudy.keyHighlights.map((h, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-[9px] h-1 w-3 shrink-0 bg-ember" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Block>
                <Block n={project.caseStudy.architectureDiagram ? '06' : '05'} title={tr('Stack')} delay={0.84}>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span key={t} className="border border-line px-2.5 py-1 font-mono text-[11px] text-fog-2">
                        {t}
                      </span>
                    ))}
                  </div>
                </Block>
              </div>
            </div>

            {next && onNavigate && (
              <button
                onClick={() => onNavigate(next)}
                className="group flex items-center justify-between border-t border-line px-6 py-8 text-left transition-colors hover:bg-night-2 sm:px-10"
              >
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
                    <Scramble text={tr('Next project →')} />
                  </span>
                  <span className="mt-2 block font-tight text-3xl font-medium tracking-[-0.03em] text-fog transition-colors group-hover:text-ember-soft">
                    {next.title}
                  </span>
                </span>
                <ArrowUpRight className="h-8 w-8 text-fog-3 transition-all duration-300 group-hover:rotate-45 group-hover:text-ember" />
              </button>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
