import React from 'react';
import { motion } from 'framer-motion';
import { researchItems } from '../../data/research';
import { Section } from './Section';
import { tr } from '../../i18n';

export const Research: React.FC = () => (
  <Section
    id="research"
    index="06"
    bigWord={tr('Research')}
    accent={tr('asked honestly.')}
    name={tr('Research')}
    title={tr('Where I\'ve been asking harder questions.')}
    intro={tr('Status is stated as it stands. A paper under revision is listed as under revision, and a proposal as a proposal — neither is described as published work.')}
  >
    <ul className="mb-16 border-t border-line">
      {researchItems.map((r, i) => (
        <motion.li
          key={r.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group grid gap-4 border-b border-line py-8 transition-colors hover:bg-night-2 sm:px-4 lg:grid-cols-[200px_1fr_1.2fr] lg:gap-8"
        >
          <div className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em]">
            <p className="text-fog-3">
              {r.venue} — {r.year}
            </p>
            <p className="mt-2 inline-block border border-ember/50 px-2 py-0.5 text-ember-soft">{r.status}</p>
          </div>
          <div>
            <p className="font-tight text-2xl font-medium tracking-tight text-fog">{r.title}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft">{tr(r.type)}</p>
            {r.authors && <p className="mt-3 text-xs text-fog-3">{r.authors}</p>}
          </div>
          <div>
            <p className="text-sm leading-relaxed text-fog-2">{r.subtitle}.</p>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-fog-3">{r.abstract}</p>
            {r.findings && (
              <ul className="mt-4 space-y-2 border-l border-ember/50 pl-4 text-sm leading-relaxed text-fog-2">
                {r.findings.map((finding) => (
                  <li key={finding}>{finding}</li>
                ))}
              </ul>
            )}
            {r.codeUrl && (
              <a
                href={r.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="mr-6 mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-fog-2 transition-colors hover:text-ember-soft"
              >
                {tr('[ Code & data ↗ ]')}
              </a>
            )}
            {r.privateRepoUrl && (
              <a
                href={r.privateRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3 transition-colors hover:text-ember-soft"
              >
                {tr('[ Revised paper — private repository ↗ ]')}
              </a>
            )}
          </div>
        </motion.li>
      ))}
    </ul>
  </Section>
);
