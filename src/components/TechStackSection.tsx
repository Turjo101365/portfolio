import React, { useState } from 'react';
import { skills } from '../data/skills';
import { SectionHeading } from './fx/SectionHeading';
import { Reveal } from './fx/Reveal';
import { AnimatePresence, motion } from 'framer-motion';

export const TechStackSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const filteredSkills = filter === 'all' 
    ? skills 
    : skills.filter((s) => s.category.toLowerCase().includes(filter.toLowerCase()));

  const filterTabs = [
    { id: 'all', label: 'All Technologies' },
    { id: 'languages', label: 'Languages' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend & 3D' },
    { id: 'databases', label: 'Databases' },
    { id: 'devops', label: 'Tools & DevOps' },
  ];

  return (
    <section id="stack" className="relative border-t border-rule py-16 sm:py-24">
      <SectionHeading
        index="04"
        title="Technical stack"
        color="#2E5D26"
        className="mb-12"
        aside={
          <>
      <div className="flex flex-wrap gap-2">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`label border px-3 py-1.5 rounded-full transition-all duration-300 text-xs active:scale-95 ${
              filter === tab.id
                ? 'border-forest-700 bg-forest-700 text-white font-semibold shadow-sm'
                : 'border-rule bg-white text-ink-2 hover:border-forest-700 hover:text-forest-700 shadow-sm'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
          </>
        }
      />

      {/* Infinite logo marquee */}
      <Reveal className="mb-8 space-y-3">
        {[0, 1].map((row) => {
          const all = skills.flatMap((g) => g.items);
          const items = row === 0 ? all.slice(0, Math.ceil(all.length / 2)) : all.slice(Math.ceil(all.length / 2));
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

      <motion.div layout className="border border-rule bg-white divide-y divide-rule shadow-sm rounded-2xl overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
        {filteredSkills.map((group, gi) => (
          <motion.div
            layout
            key={group.category}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group/row relative p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors hover:bg-paper/60"
          >
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-forest-700 to-emerald-400 transition-transform duration-500 group-hover/row:scale-y-100" />
            <div className="md:w-1/3">
              <h3 className="font-display text-xl font-bold text-ink">
                {group.category}
              </h3>
              <p className="mt-1 text-xs text-ink-3 font-sans">
                {group.description}
              </p>
            </div>

            <div className="md:w-2/3 flex flex-wrap items-center gap-2.5">
              {group.items.map((skill, si) => (
                <motion.img
                  key={skill.name}
                  src={skill.badgeUrl}
                  alt={skill.name}
                  initial={{ opacity: 0, scale: 0.6, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + si * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
                  whileHover={{ y: -4, scale: 1.08 }}
                  className="h-7 rounded shadow-sm"
                  loading="lazy"
                />
              ))}
            </div>
          </motion.div>
        ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
