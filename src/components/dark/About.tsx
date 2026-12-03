import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './Section';

const exploring = ['LLM Evaluation', 'Model Quantization', 'Graph Optimization', 'Concurrent Systems', 'On-device AI'];

const principles = [
  ['Never let an LLM do raw math', 'Language models parse; verified solvers calculate.'],
  ['Pessimistic safety under load', 'Assume concurrency will collide — lock rows explicitly.'],
  ['On-device privacy by default', 'Run models locally when the data is sensitive.'],
];

export const About: React.FC = () => (
  <Section
    id="about"
    index="08"
    name="A little about me"
    tone="raised"
    title="I care about what happens between a clever idea and a system you can trust."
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
            I&apos;m a Computer Science &amp; Engineering student at Ahsanullah University of Science &amp; Technology,
            focused on backend systems and intelligent architectures that hold up under real-world constraints.
          </p>
          <p className="mt-4 leading-relaxed text-fog-2">
            I deliberately separate probabilistic text generation from mission-critical calculation — translating campus
            directives into exact HiGHS programs in <em>GridWise</em>, or flagging multi-model disagreement in{' '}
            <em>AcadIQ</em>. On the backend I value data integrity above all: explicit <code className="font-mono text-sm text-ember-soft">UPDLOCK, ROWLOCK</code>{' '}
            in <em>MELA</em>, dynamic graph penalties in <em>Goli Transit</em>.
          </p>

          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">Currently exploring</p>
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
            B.Sc. CSE · AUST · Dhaka
            <br />
            <span className="text-ember-soft">● Open for engineering roles</span>
          </li>
        </motion.ul>
      </div>
    </div>
  </Section>
);
