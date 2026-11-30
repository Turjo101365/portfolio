import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, FlaskConical, Layers } from 'lucide-react';
import { awards } from '../../data/awards';

const icons = [Trophy, Medal, FlaskConical, Layers];
import { Section } from './Section';

export const Achievements: React.FC = () => (
  <Section id="awards" index="05" name="Achievements" title="A few things I've done along the way.">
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
            <div className="relative flex items-start justify-between">
              <span className="font-mono text-[11px] text-fog-3">[ 0{i + 1} ]</span>
              <span className="relative flex h-16 w-16 items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-dashed border-line-strong transition-colors duration-500 group-hover:border-ember"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18 + i * 3, repeat: Infinity, ease: 'linear' }}
                />
                <span className="absolute inset-2 rounded-full bg-night-3 transition-colors duration-500 group-hover:bg-ember/15" />
                {React.createElement(icons[i % icons.length], {
                  className: 'relative h-5 w-5 text-fog-2 transition-all duration-500 group-hover:scale-110 group-hover:text-ember',
                })}
              </span>
            </div>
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
      {awards.length % 2 === 1 && (
        <div className="relative hidden min-h-[230px] flex-col border-b border-r border-line p-6 sm:flex sm:p-8">
          <span className="font-mono text-[11px] text-fog-3">[ 0{awards.length + 1} ]</span>
          <p className="mt-auto pt-10 font-tight text-4xl font-medium uppercase leading-[0.95] tracking-[-0.04em] text-line-strong sm:text-5xl">
            Next
            <br />
            loading<span className="animate-blink text-ember">_</span>
          </p>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">Still building</p>
        </div>
      )}
    </div>
  </Section>
);
