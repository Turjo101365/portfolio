import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Trophy, Medal, FlaskConical, Layers } from 'lucide-react';
import { awards } from '../data/awards';
import { SectionHeading } from './fx/SectionHeading';

const ease = [0.16, 1, 0.3, 1] as const;

const iconFor = (type: string, i: number) => {
  if (type === 'hackathon') return i === 0 ? Trophy : Medal;
  if (type === 'academic' && i === 2) return FlaskConical;
  return Layers;
};

/** Vertical timeline whose spine draws itself as you scroll. */
export const AwardsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const spine = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="awards" className="relative border-t border-rule py-16 sm:py-24">
      <SectionHeading
        index="05"
        title="Honors & Hackathons"
        color="#B45309"
        className="mb-14"
        aside={<p className="label text-ink-3">Verified academic and competition results</p>}
      />

      <div ref={ref} className="relative">
        {/* spine */}
        <div aria-hidden="true" className="absolute bottom-0 left-6 top-0 w-[3px] -translate-x-1/2 rounded-full bg-rule lg:left-1/2" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: spine, x: '-50%' }}
          className="absolute bottom-0 left-6 top-0 w-[3px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-500 via-red-600 to-rose-600 shadow-[0_0_12px_rgba(220,38,38,0.6)] lg:left-1/2"
        />

        <ol className="space-y-10 lg:space-y-14">
          {awards.map((award, i) => {
            const Icon = iconFor(award.type, i);
            const right = i % 2 === 1;
            const hackathon = award.type === 'hackathon';
            return (
              <li key={award.id} className="relative pl-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0">
                {/* medallion */}
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: '0px 0px -120px 0px' }}
                  transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                  style={{ x: '-50%' }}
                  className={`absolute left-6 top-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-lg ring-4 ring-background lg:left-1/2 ${
                    hackathon
                      ? 'bg-gradient-to-br from-amber-400 to-orange-600 shadow-orange-700/40'
                      : 'bg-gradient-to-br from-red-500 to-rose-700 shadow-red-800/40'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-10" />
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: right ? 60 : -60, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -100px 0px' }}
                  transition={{ duration: 0.8, ease }}
                  className={right ? 'lg:col-start-2' : 'lg:col-start-1 lg:text-right'}
                >
                  <div className="group relative overflow-hidden rounded-2xl border border-rule bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(180,83,9,0.4)]">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-100/70 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 w-1 ${right ? 'left-0' : 'left-0 lg:left-auto lg:right-0'} ${hackathon ? 'bg-gradient-to-b from-amber-400 to-orange-600' : 'bg-gradient-to-b from-red-500 to-rose-700'}`}
                    />

                    <div className={`flex flex-wrap items-center gap-3 ${right ? '' : 'lg:flex-row-reverse'}`}>
                      <span
                        className={`label rounded-full border px-3 py-1 font-semibold ${
                          hackathon ? 'border-amber/40 bg-amber-wash text-amber' : 'border-red-200 bg-red-50 text-red-700'
                        }`}
                      >
                        {award.position}
                      </span>
                      <span className="label font-mono text-xs text-ink-3">{award.date}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-ink transition-colors group-hover:text-crimson">
                      {award.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{award.event}</p>

                    {award.project && (
                      <p className={`mt-5 inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 font-mono text-xs text-ink-3`}>
                        Project
                        <span className="font-sans font-semibold text-ink">{award.project}</span>
                      </p>
                    )}
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
