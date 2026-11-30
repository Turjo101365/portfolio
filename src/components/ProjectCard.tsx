import React from 'react';
import { Globe, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../types';
import { TiltCard } from './fx/TiltCard';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
  isFeatured?: boolean;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy, isFeatured = false, index }) => {
  const accentColors = {
    crimson: {
      bar: 'bg-crimson',
      badgeText: 'text-crimson',
      badgeBg: 'bg-crimson-wash',
      badgeBorder: 'border-crimson',
      hoverText: 'group-hover:text-crimson',
      buttonBg: 'bg-crimson-wash hover:bg-crimson hover:text-white border-crimson text-crimson',
      linkText: 'text-crimson'
    },
    indigo: {
      bar: 'bg-indigo',
      badgeText: 'text-indigo',
      badgeBg: 'bg-indigo-wash',
      badgeBorder: 'border-indigo',
      hoverText: 'group-hover:text-indigo',
      buttonBg: 'bg-indigo-wash hover:bg-indigo hover:text-white border-indigo text-indigo',
      linkText: 'text-indigo'
    },
    teal: {
      bar: 'bg-teal',
      badgeText: 'text-teal',
      badgeBg: 'bg-teal-wash',
      badgeBorder: 'border-teal',
      hoverText: 'group-hover:text-teal',
      buttonBg: 'bg-teal-wash hover:bg-teal hover:text-white border-teal text-teal',
      linkText: 'text-teal'
    },
    amber: {
      bar: 'bg-amber',
      badgeText: 'text-amber',
      badgeBg: 'bg-amber-wash',
      badgeBorder: 'border-amber',
      hoverText: 'group-hover:text-amber',
      buttonBg: 'bg-amber-wash hover:bg-amber hover:text-white border-amber text-amber',
      linkText: 'text-amber'
    },
    purple: {
      bar: 'bg-purple',
      badgeText: 'text-purple',
      badgeBg: 'bg-purple-wash',
      badgeBorder: 'border-purple',
      hoverText: 'group-hover:text-purple',
      buttonBg: 'bg-purple-wash hover:bg-purple hover:text-white border-purple text-purple',
      linkText: 'text-purple'
    },
    cyan: {
      bar: 'bg-cyan',
      badgeText: 'text-cyan',
      badgeBg: 'bg-cyan-wash',
      badgeBorder: 'border-cyan',
      hoverText: 'group-hover:text-cyan',
      buttonBg: 'bg-cyan-wash hover:bg-cyan hover:text-white border-cyan text-cyan',
      linkText: 'text-cyan'
    }
  };

  const style = accentColors[project.accent] || accentColors.crimson;

  return (
    <TiltCard
      max={isFeatured ? 3 : 6}
      className="bg-rule shadow-sm transition-shadow duration-500 hover:shadow-[0_30px_60px_-20px_rgba(60,10,12,0.35)]"
    >
    <article className="group relative isolate flex h-full flex-col overflow-hidden">
      <span aria-hidden="true" className={`relative h-1.5 w-full overflow-hidden ${style.bar}`}>
        <span className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-1000 group-hover:translate-x-[400%]" />
      </span>

      <div className="dotfield pointer-events-none absolute -right-6 -top-2 z-0 h-44 w-44 opacity-25 transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:opacity-50" />

      <span aria-hidden="true" className={`pointer-events-none absolute -right-16 -top-16 z-0 h-56 w-56 rounded-full ${style.bar} opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-20`} />
      {index !== undefined && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-6 ${isFeatured ? 'top-16 text-8xl' : 'top-16 text-7xl'} z-0 select-none font-display font-bold leading-none text-transparent opacity-60 transition-all duration-700 group-hover:-translate-y-1 group-hover:opacity-100`}
          style={{ WebkitTextStroke: '1.5px rgba(185,28,28,0.18)' }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      )}

      <div className={`relative z-10 flex flex-1 flex-col ${isFeatured ? 'p-8 sm:p-9' : 'p-7'}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {project.badgeLabel && (
            <span className={`label rounded-full border px-3 py-1 ${style.badgeText} ${style.badgeBg} ${style.badgeBorder}`}>
              {project.badgeLabel}
            </span>
          )}
          <span className="label text-ink-3">{project.year}</span>
          
          {project.isLive && (
            <span className="label ml-auto inline-flex items-center gap-1.5 text-ink-3">
              <span className={`h-1.5 w-1.5 rounded-full ${style.bar} animate-pulse`} />
              Live
            </span>
          )}
        </div>

        <h3 className={`mt-5 font-display tracking-tight font-bold transition-colors ${style.hoverText} ${isFeatured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
          <button
            onClick={() => onOpenCaseStudy(project)}
            className="text-left hover:underline focus:outline-none"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-1.5 text-[15px] font-medium text-ink-3">
          {project.tagline}
        </p>

        <p className="mt-4 flex-1 leading-relaxed text-ink-2 text-[15px] sm:text-[16px]">
          {project.summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.technologies.map((tech, i) => (
            <li
              key={tech}
              style={{ transitionDelay: `${i * 30}ms` }}
              className="label rounded-md border border-rule bg-paper px-2 py-1 text-ink-3 font-mono text-[11px] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-rule-strong group-hover:bg-white group-hover:text-ink-2"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="relative z-20 mt-6 pt-2 border-t border-rule/50">
          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border font-medium transition-all px-3 py-1.5 text-xs hover:-translate-y-0.5 hover:shadow-md ${style.buttonBg}`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Live demo</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-white px-3 py-1.5 text-xs text-ink-2 font-medium hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white hover:shadow-md transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Source</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <button
              onClick={() => onOpenCaseStudy(project)}
              className={`ml-auto inline-flex items-center gap-1.5 text-sm font-semibold transition-transform group-hover:translate-x-1 ${style.linkText}`}
            >
              <span>Case study</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </article>
    </TiltCard>
  );
};
