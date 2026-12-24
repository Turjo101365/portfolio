import React from 'react';
import { motion } from 'framer-motion';
import { Rich } from '../../i18n/Rich';
import { Section } from './Section';
import { tr } from '../../i18n';

const exploring = [tr('LLM Evaluation'), tr('Model Quantization'), tr('Graph Optimization'), tr('Concurrent Systems'), tr('On-device AI')];

const principles = [
  [tr('Never let an LLM do raw math'), tr('Language models parse; verified solvers calculate.')],
  [tr('Pessimistic safety under load'), tr('Assume concurrency will collide — lock rows explicitly.')],
  [tr('On-device privacy by default'), tr('Run models locally when the data is sensitive.')],
];

export const About: React.FC = () => (
  <Section
    id="about"
    index="09"
    name={tr('A little about me')}
    tone="raised"
    title={tr('I care about what happens between a clever idea and a system you can trust.')}
  >
    <div className="grid gap-10 pb-16 lg:grid-cols-[220px_1fr] lg:gap-10">
      <div className="hidden lg:block" />
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-lg leading-relaxed text-fog">
            {tr('I\'m a Computer Science & Engineering student at Ahsanullah University of Science & Technology, focused on backend systems and intelligent architectures that hold up under real-world constraints.')}
          </p>
          <p className="mt-4 leading-relaxed text-fog-2">
            <Rich
              text={tr(
                'I deliberately separate probabilistic text generation from mission-critical calculation — translating campus directives into exact HiGHS programs in *GridWise*, or flagging multi-model disagreement in *AcadIQ*. On the backend I value data integrity above all: explicit `UPDLOCK, ROWLOCK` in *MELA*, dynamic graph penalties in *Goli Transit*.'
              )}
            />
          </p>

          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Currently exploring')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {exploring.map((e, i) => (
              <motion.span
                key={e}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="border border-ember/40 px-3 py-1.5 text-xs text-fog transition-colors hover:bg-ember hover:text-white"
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="border-t border-line"
        >
          {principles.map(([t, b], i) => (
            <li key={t} className="group border-b border-line py-4">
              <p className="flex gap-3 font-tight text-base font-medium tracking-tight text-fog">
                <span className="font-mono text-[10px] leading-6 text-ember-soft">0{i + 1}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">{t}</span>
              </p>
              <p className="mt-1 pl-7 text-sm text-fog-3">{b}</p>
            </li>
          ))}
          <li className="py-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fog-3">
            {tr('B.Sc. CSE · AUST · Dhaka')}
            <br />
            <span className="text-ember-soft">{tr('● Open for engineering roles')}</span>
          </li>
        </motion.ul>
      </div>
    </div>
  </Section>
);
