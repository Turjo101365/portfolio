import React from 'react';
import { awards } from '../data/awards';
import { SectionHeading } from './fx/SectionHeading';
import { Stagger, StaggerItem } from './fx/Reveal';

export const AwardsSection: React.FC = () => {
  return (
    <section id="awards" className="relative border-t border-rule py-16 sm:py-24">
      <SectionHeading
        index="05"
        title="Honors & Hackathons"
        color="#B45309"
        className="mb-12"
        aside={
          <>
      <p className="label text-ink-3">
        Verified academic and competition results
      </p>
          </>
        }
      />

      <Stagger className="grid gap-4 sm:grid-cols-2">
        {awards.map((award) => {
          const isChampion = award.position.toLowerCase().includes('champion');

          return (
            <StaggerItem
              key={award.id}
              className="relative overflow-hidden rounded-2xl border border-rule bg-white p-7 flex flex-col justify-between group shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(180,83,9,0.35)]"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-100/60 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 text-7xl opacity-10 transition-all duration-700 group-hover:rotate-12 group-hover:scale-125 group-hover:opacity-25">🏆</span>
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-1 ${isChampion ? 'bg-amber' : 'bg-indigo'}`}
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className={`label px-2.5 py-1 font-semibold ${
                    isChampion
                      ? 'bg-amber-wash text-amber border border-amber'
                      : 'bg-indigo-wash text-indigo border border-indigo'
                  }`}>
                    {award.position}
                  </span>
                  <span className="label text-ink-3 font-mono text-xs">
                    {award.date}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-ink group-hover:text-crimson transition-colors">
                  {award.title}
                </h3>

                <p className="mt-2 text-sm text-ink-2 leading-relaxed">
                  {award.event}
                </p>
              </div>

              {award.project && (
                <div className="mt-6 pt-3 border-t border-rule/50 flex items-center justify-between text-xs font-mono text-ink-3">
                  <span>Project</span>
                  <span className="font-semibold text-ink font-sans">
                    {award.project}
                  </span>
                </div>
              )}
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
};
