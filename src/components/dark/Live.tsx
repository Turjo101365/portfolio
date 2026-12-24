import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { deployments } from '../../data/deployments';
import { Section } from './Section';
import { tr } from '../../i18n';

const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

/** Animated heartbeat line — purely decorative, not a live measurement. */
const Pulse: React.FC<{ delay: number }> = ({ delay }) => (
  <svg viewBox="0 0 120 24" className="h-6 w-28" aria-hidden="true">
    <path
      d="M0 12 H38 L44 4 L50 20 L56 8 L60 12 H120"
      fill="none"
      stroke="#ef4444"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="160"
      className="pulse-line"
      style={{ animationDelay: `${delay}s` }}
    />
  </svg>
);

export const Live: React.FC = () => (
  <Section
    id="live"
    grid="12% 15%"
    index="05"
    bigWord={tr('Live')}
    count={{ n: deployments.length, label: tr('online now'), note: tr('Public URLs, open any of them') }}
    name={tr('Live')}
    title={tr('Don\'t take my word for it — open them yourself.')}
    intro={tr('{n} systems are deployed and running on the public web right now.', { n: deployments.length })}
  >
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mb-16 border border-line bg-night-2/60"
    >
      {/* terminal header */}
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-ember" />
        <span className="ml-3 font-mono text-[11px] text-fog-3">~/turjo/deployments</span>
        <span className="ml-auto flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
          </span>
          {deployments.length} {tr('online')}
        </span>
      </div>

      <div className="hidden grid-cols-[1.4fr_1fr_0.6fr_auto_auto] gap-6 border-b border-line px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3 md:grid">
        <span>{tr('Service')}</span>
        <span>{tr('Platform')}</span>
        <span>{tr('Latency')}</span>
        <span className="w-28">{tr('Signal')}</span>
        <span className="w-16 text-right">{tr('Open')}</span>
      </div>

      <ul>
        {deployments.map((d, i) => (
          <motion.li
            key={d.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
          >
            <a
              href={d.url}
              target="_blank"
              rel="noreferrer"
              data-cursor={tr('Launch ↗')}
              className="group relative grid gap-2 border-b border-line px-5 py-5 transition-colors last:border-0 hover:bg-night-3 md:grid-cols-[1.4fr_1fr_0.6fr_auto_auto] md:items-center md:gap-6"
            >
              <span>
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-fog-3">0{i + 1}</span>
                  <span className="font-tight text-lg font-medium tracking-tight text-fog transition-colors group-hover:text-ember-soft">{d.title}</span>
                </span>
                <span className="mt-1 block pl-7 font-mono text-[11px] text-fog-3">{host(d.url)}</span>
                <span className="mt-2 flex flex-wrap items-center gap-x-3 pl-7 font-mono text-[11px] text-fog-2 md:hidden">
                  {d.platform} · {d.latency ?? '—'}
                  <Pulse delay={i * 0.35} />
                </span>
              </span>
              <span className="hidden font-mono text-[11px] text-fog-2 md:block">{d.platform}</span>
              <span className="hidden font-mono text-[11px] text-fog-2 md:block">{d.latency ?? '—'}</span>
              <span className="hidden md:block">
                <Pulse delay={i * 0.35} />
              </span>
              <span className="absolute right-5 top-5 flex justify-end md:static md:w-16">
                <span className="flex h-9 w-9 items-center justify-center border border-line text-fog-2 transition-all duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ul>

      <div className="border-t border-line px-5 py-3 font-mono text-[11px] text-fog-3">
        <span className="text-ember-soft">❯</span> {tr('open any row to launch the app')}<span className="animate-blink text-ember">_</span>
      </div>
    </motion.div>
  </Section>
);
