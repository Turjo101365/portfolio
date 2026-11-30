import React from 'react';
import { motion } from 'framer-motion';
import { awards } from '../../data/awards';
import { Section } from './Section';

export const Achievements: React.FC = () => (
  <Section id="awards" index="04" name="Achievements" title="A few things I've done along the way.">
    <div className="mb-16 grid border-l border-t border-line sm:grid-cols-2">
      {awards.map((a, i) => {
        const [first, ...rest] = a.position.split(' ');
        return (
          <motion.div
            key={a.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.12 }}
            className="group relative flex min-h-[230px] flex-col overflow-hidden border-b border-r border-line p-6 sm:p-8"
          >
            <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-ember/[0.07] transition-transform duration-700 ease-out group-hover:translate-y-0" />
            <span className="relative font-mono text-[11px] text-fog-3">[ 0{i + 1} ]</span>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 + (i % 2) * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-auto pt-10 font-tight text-4xl font-medium uppercase leading-[0.95] tracking-[-0.04em] sm:text-5xl"
            >
              <span className="text-fog transition-colors duration-500 group-hover:text-ember-soft">{first}</span>
              <br />
              <span className="text-fog-3">{rest.join(' ')}</span>
            </motion.p>
            <p className="relative mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-fog">{a.event}</p>
            <p className="relative mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
              {a.date}
              {a.project ? ` · ${a.project}` : ''}
            </p>
          </motion.div>
        );
      })}
    </div>
  </Section>
);
