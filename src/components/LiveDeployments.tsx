import React from 'react';
import { ArrowUpRight, Activity } from 'lucide-react';
import { deployments } from '../data/deployments';
import { SectionHeading } from './fx/SectionHeading';
import { Stagger, StaggerItem } from './fx/Reveal';

export const LiveDeployments: React.FC = () => {
  return (
    <section id="deployments" className="relative border-t border-rule py-16 sm:py-24">
      <SectionHeading
        index="02"
        title="Open it yourself"
        color="#0F766E"
        className="mb-10"
        aside={
          <>
      <p className="label text-ink-3">
        {deployments.length} live production deployments
      </p>
          </>
        }
      />

      <div className="mb-8 text-rule-strong overflow-hidden opacity-50 marquee">
        <div className="marquee-track w-[200%]">
        <svg aria-hidden="true" height="14" width="100%" preserveAspectRatio="none">
          <defs>
            <pattern id="slashes" width="9" height="14" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)">
              <rect width="2" height="14" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="14" fill="url(#slashes)" />
        </svg>
        </div>
      </div>

      <Stagger as="ul" className="grid gap-4 sm:grid-cols-2">
        {deployments.map((item) => {
          const accentBarColor = {
            crimson: 'bg-crimson',
            indigo: 'bg-indigo',
            teal: 'bg-teal',
            amber: 'bg-amber',
            purple: 'bg-purple',
            cyan: 'bg-cyan',
          }[item.accent];

          return (
            <StaggerItem as="li" key={item.id} className="relative group flex flex-col justify-between overflow-hidden rounded-2xl border border-rule bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-teal/40 hover:shadow-[0_24px_50px_-20px_rgba(15,118,110,0.35)]">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="relative block p-6 flex-1"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-1 origin-top scale-y-0 ${accentBarColor} transition-transform duration-500 group-hover:scale-y-100`}
                />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xl font-bold leading-snug text-ink group-hover:text-crimson transition-colors">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs font-mono text-ink-3">
                      {item.platform}
                    </p>
                  </div>

                  <span className="flex items-center gap-1.5 label text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                    <span className="radar relative h-1.5 w-1.5 rounded-full bg-emerald-500 text-emerald-500" />
                    {item.status}
                  </span>
                </div>

                <p className="mt-4 text-sm text-ink-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center justify-between pt-3 border-t border-rule/50 text-xs font-mono text-ink-3">
                  <span className="flex items-center gap-1">
                    <Activity className="w-3 h-3 text-teal" />
                    {item.latency}
                  </span>
                  <span className="inline-flex items-center gap-1 text-crimson font-medium group-hover:translate-x-0.5 transition-transform">
                    Launch app
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </div>
              </a>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
};
