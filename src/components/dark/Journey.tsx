import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Users } from 'lucide-react';
import { Section } from './Section';
import { DigitScramble, FolderTop, SpotLayers, spotMove } from './Extras';
import { tr } from '../../i18n';

type Stop = { when: string; kind: string; place: string; detail: string; note?: string; now?: boolean };

/* Education, newest first. Only facts confirmed by Turjo. */
const education: Stop[] = [
  { when: tr('Now'), kind: tr('University · current'), place: tr('Ahsanullah University of Science & Technology'), detail: tr('B.Sc. in Computer Science & Engineering'), note: tr('Dhaka'), now: true },
  { when: '2022', kind: tr('Higher Secondary Certificate'), place: tr('Birshreshtha Noor Mohammad Public College'), detail: tr('HSC · GPA 5.00') },
  { when: '2020', kind: tr('Secondary School Certificate'), place: tr('Birshreshtha Noor Mohammad Public College'), detail: tr('SSC · GPA 5.00') },
];

/* Leadership taken from the projects and awards already on this site. */
const leadership: Stop[] = [
  { when: '2026', kind: tr('Team leader'), place: tr('Team Last Call · Aethermind 2026'), detail: tr('Led the team that built AgroOrbit, a bilingual crop-rotation planner, at BRAC University.'), note: tr('BRAC University') },
];

const Card: React.FC<{ s: Stop; i: number; side: 'left' | 'right' }> = ({ s, i, side }) => (
  <motion.li
    initial={{ opacity: 0, x: side === 'left' ? -24 : 24 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '0px 0px -60px 0px' }}
    transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
    className={`relative pt-7 md:w-[calc(50%-28px)] ${side === 'right' ? 'md:ml-auto' : ''}`}
  >
    {/* dot on the centre line */}
    <span
      aria-hidden="true"
      className={`absolute top-[3.25rem] hidden h-3 w-3 rounded-full border-2 border-ember bg-night md:block ${side === 'left' ? '-right-[34px]' : '-left-[34px]'} ${s.now ? 'shadow-[0_0_0_6px_rgba(239,68,68,0.18)]' : ''}`}
    />
    <div onPointerMove={spotMove} className="group group/folder group/spot relative border border-line bg-night-2/70 p-5 backdrop-blur-[2px] transition-colors duration-300 hover:border-ember/60">
      <FolderTop />
      <SpotLayers size={300} />
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-ember to-transparent transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
        <span className={s.now ? 'flex items-center gap-1.5 text-ember-soft' : 'text-fog-3'}>
          {s.now && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" />}
          <DigitScramble value={s.when} />
        </span>
        <span className="text-fog-3">{String(i + 1).padStart(2, '0')}</span>
      </div>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft">{s.kind}</p>
      <h3 className="mt-1.5 font-tight text-2xl font-medium leading-tight tracking-[-0.02em] text-fog">{s.place}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-fog-2">{s.detail}</p>
      {s.note && <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{s.note}</p>}
    </div>
  </motion.li>
);

const Track: React.FC<{ title: string; icon: React.ReactNode; stops: Stop[] }> = ({ title, icon, stops }) => (
  <div className="mb-14">
    <div className="mb-6 flex items-center gap-3 border-b border-line pb-3">
      <span className="grid h-8 w-8 place-items-center border border-line text-ember-soft">{icon}</span>
      <h3 className="font-tight text-xl font-medium tracking-tight text-fog">{title}</h3>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{String(stops.length).padStart(2, '0')} {tr('milestones')}</span>
    </div>
    <div className="relative">
      <span aria-hidden="true" className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-ember via-line to-transparent md:block" />
      <ol className="grid gap-6 md:gap-4">
        {stops.map((s, i) => (
          <Card key={s.place + s.when} s={s} i={i} side={i % 2 ? 'right' : 'left'} />
        ))}
      </ol>
    </div>
  </div>
);

export const Journey: React.FC = () => (
  <Section
    id="journey"
    index="01"
    bigWord={tr('Path')}
    name={tr('The path so far')}
    title={tr('Where I learned, and where I led.')}
    intro={tr('A short chronology — the schools behind the work, and the team I led to build something real.')}
  >
    <div className="pb-6">
      <Track title={tr('Education')} icon={<GraduationCap className="h-4 w-4" />} stops={education} />
      <Track title={tr('Leadership')} icon={<Users className="h-4 w-4" />} stops={leadership} />
    </div>
  </Section>
);
