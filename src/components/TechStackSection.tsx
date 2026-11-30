import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, BrainCircuit, Server, Boxes, Database, Wrench } from 'lucide-react';
import { skills } from '../data/skills';
import { SectionHeading } from './fx/SectionHeading';
import { Reveal } from './fx/Reveal';
import { TiltCard } from './fx/TiltCard';

const filterTabs = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend & 3D' },
  { id: 'databases', label: 'Databases' },
  { id: 'devops', label: 'DevOps' },
];

/** Visual meta per category, in the same order as data/skills.ts */
const meta = [
  { icon: Code2, grad: 'from-red-500 to-rose-600', span: 'lg:col-span-2' },
  { icon: BrainCircuit, grad: 'from-rose-500 to-fuchsia-600', span: 'lg:row-span-2' },
  { icon: Server, grad: 'from-orange-500 to-red-600', span: '' },
  { icon: Boxes, grad: 'from-red-600 to-red-900', span: '' },
  { icon: Database, grad: 'from-amber-500 to-orange-600', span: '' },
  { icon: Wrench, grad: 'from-rose-600 to-red-800', span: 'lg:col-span-2' },
];

const matches = (category: string, filter: string) => {
  const c = category.toLowerCase();
  if (filter === 'all') return true;
  if (filter === 'ai') return c.startsWith('ai');
  return c.includes(filter);
};

export const TechStackSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const all = skills.flatMap((g) => g.items);

  return (
    <section id="stack" className="relative border-t border-rule py-16 sm:py-24">
      <SectionHeading
        index="04"
        title="Technical stack"
        color="#B91C1C"
        className="mb-10"
        aside={<p className="label text-ink-3">{all.length} tools across {skills.length} domains</p>}
      />

      {/* Infinite logo marquee */}
      <Reveal className="mb-10 space-y-3">
        {[0, 1].map((row) => {
          const half = Math.ceil(all.length / 2);
          const items = row === 0 ? all.slice(0, half) : all.slice(half);
          return (
            <div key={row} className="marquee overflow-hidden">
              <div className={`marquee-track flex w-max gap-3 ${row ? 'reverse' : ''}`}>
                {[...items, ...items, ...items, ...items].map((skill, i) => (
                  <span
                    key={i}
                    className="flex shrink-0 items-center rounded-xl border border-rule bg-white/80 px-3 py-2 shadow-sm backdrop-blur transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
                  >
                    <img src={skill.badgeUrl} alt={skill.name} className="h-6 rounded" loading="lazy" />
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </Reveal>

      {/* Sliding filter pill */}
      <Reveal className="mb-8 flex justify-center">
        <div className="relative isolate flex max-w-full flex-wrap justify-center gap-1 rounded-3xl border border-rule bg-white p-1.5 shadow-sm sm:rounded-full">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`relative rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                filter === tab.id ? 'text-white' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {filter === tab.id && (
                <motion.span
                  layoutId="stack-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#991b1b] to-[#dc2626] shadow-md shadow-red-900/20"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Bento grid */}
      <motion.div layout className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {skills.map((group, gi) =>
            matches(group.category, filter) ? (
              <motion.div
                layout
                key={group.category}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: (gi % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={filter === 'all' ? meta[gi].span : ''}
              >
                <TiltCard max={4} className="bg-rule shadow-sm transition-shadow duration-500 hover:shadow-[0_28px_60px_-24px_rgba(127,29,29,0.4)]">
                  <div className="group relative z-10 flex h-full flex-col p-6 sm:p-7">
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${meta[gi].grad} opacity-[0.07] blur-2xl transition-opacity duration-700 group-hover:opacity-25`}
                    />
                    <div className="flex items-start justify-between gap-4">
                      {React.createElement(meta[gi].icon, {
                        className: `h-12 w-12 rounded-2xl bg-gradient-to-br ${meta[gi].grad} p-3 text-white shadow-lg shadow-red-900/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`,
                      })}
                      <span className="font-display text-4xl font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(185,28,28,0.25)]">
                        {String(group.items.length).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-ink">{group.category}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{group.description}</p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-6">
                      {group.items.map((skill, si) => (
                        <motion.img
                          key={skill.name}
                          src={skill.badgeUrl}
                          alt={skill.name}
                          initial={{ opacity: 0, scale: 0.6, y: 10 }}
                          whileInView={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + si * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
                          whileHover={{ y: -4, scale: 1.08 }}
                          className="h-7 rounded shadow-sm"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ) : null,
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
