import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../../data/skills';
import { Section } from './Section';
import { CodeStream } from './Effects';

export const Toolbox: React.FC = () => {
  const all = skills.flatMap((g) => g.items.map((i) => i.name));
  return (
    <Section id="stack" index="08" backdrop={<CodeStream className="opacity-70" />} accent="chosen, not collected." name="Toolbox" title="The tools I reach for." intro={`${all.length} tools across ${skills.length} domains — chosen for the problem, not the hype.`}>
      {/* marquee of names */}
      <div className="marquee -mx-5 mb-10 overflow-hidden border-y border-line py-4 sm:-mx-8">
        <div className="marquee-track flex w-max gap-10" style={{ animationDuration: '50s' }}>
          {[...all, ...all].map((n, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-tight text-3xl font-medium tracking-tight text-fog-3 transition-colors hover:text-fog">
              {n}
              <span className="text-base text-ember">✦</span>
            </span>
          ))}
        </div>
      </div>

      <ul className="mb-16 border-t border-line">
        {skills.map((g, gi) => (
          <motion.li
            key={g.category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: gi * 0.04 }}
            className="grid gap-3 border-b border-line py-5 sm:px-4 lg:grid-cols-[80px_260px_1fr] lg:items-center lg:gap-8"
          >
            <span className="font-mono text-[11px] text-fog-3">0{gi + 1}</span>
            <span className="font-tight text-lg font-medium tracking-tight text-fog">{g.category}</span>
            <span className="flex flex-wrap gap-2">
              {g.items.map((s, si) => (
                <motion.span
                  key={s.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + si * 0.04 }}
                  className="border border-line px-2.5 py-1 font-mono text-[11px] text-fog-2 transition-colors hover:border-ember hover:text-fog"
                >
                  {s.name}
                </motion.span>
              ))}
            </span>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
};
