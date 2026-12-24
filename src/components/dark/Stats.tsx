import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Section } from './Section';
import { projects } from '../../data/projects';
import { awards } from '../../data/awards';
import { skills } from '../../data/skills';
import { tr } from '../../i18n';

/* Red palette for chart series, darkest-to-lightest with neutral fallbacks. */
const PALETTE = ['#ef4444', '#b91c1c', '#f87171', '#7f1d1d', '#fca5a5', '#dc2626', '#991b1b', '#fecaca', '#a9a5a0', '#6e6a65'];

type Datum = { label: string; value: number };

const count = (items: string[]): Datum[] => {
  const m = new Map<string, number>();
  items.forEach((i) => m.set(i, (m.get(i) ?? 0) + 1));
  return [...m.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
};

/** Trim version numbers so "React 18" and "React 19" count as React. */
const baseTech = (t: string) => t.replace(/\s+\d+(\.\d+)*$/, '').replace(/\s*\(.*\)$/, '').trim();

/* ───────────────────────── chart frame ───────────────────────── */
const Card: React.FC<{ title: string; note: string; className?: string; children: React.ReactNode }> = ({ title, note, className = '', children }) => (
  <motion.figure
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className={`relative min-w-0 border border-line bg-night-2/60 p-5 backdrop-blur-[2px] sm:p-6 ${className}`}
  >
    <figcaption>
      <p className="font-tight text-lg font-medium tracking-tight text-fog">{title}</p>
      <p className="mt-1 break-words font-mono text-[10px] uppercase tracking-[0.12em] text-fog-3">{note}</p>
    </figcaption>
    <div className="mt-5">{children}</div>
  </motion.figure>
);

/* ───────────────────────── horizontal bar chart ───────────────────────── */
const Bars: React.FC<{ data: Datum[]; unit: string }> = ({ data, unit }) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className="space-y-2.5" role="list">
      {data.map((d, i) => (
        <li key={d.label} className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)_2rem] sm:grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)_2rem] items-center gap-3 text-sm">
          <span className="truncate text-fog-2" title={d.label}>{d.label}</span>
          <span className="relative h-3 overflow-hidden bg-night-3" aria-hidden="true">
            <motion.span
              className="absolute inset-y-0 left-0 origin-left"
              style={{ width: `${(d.value / max) * 100}%`, background: `linear-gradient(90deg, #b91c1c, ${i === 0 ? '#f87171' : '#ef4444'})` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            />
          </span>
          <span className="text-right font-mono text-xs text-fog">{d.value}</span>
          <span className="sr-only">{`${d.label}: ${d.value} ${unit}`}</span>
        </li>
      ))}
    </ul>
  );
};

/* ───────────────────────── vertical column chart ───────────────────────── */
const Columns: React.FC<{ data: Datum[]; unit: string }> = ({ data, unit }) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  const ticks = [0, Math.ceil(max / 2), max];
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48" aria-hidden="true">
        {ticks.map((t) => (
          <div key={t} className="absolute inset-x-0 border-t border-dashed border-line" style={{ bottom: `${(t / max) * 100}%` }}>
            <span className="absolute -top-2 right-0 bg-night-2 pl-1 font-mono text-[9px] text-fog-3">{t}</span>
          </div>
        ))}
      </div>
      <div className="relative flex h-48 items-end gap-2 pr-6">
        {data.map((d, i) => (
          <div key={d.label} className="group flex h-full flex-1 flex-col justify-end" title={`${d.label}: ${d.value} ${unit}`}>
            <span className="mb-1 text-center font-mono text-[10px] text-fog opacity-0 transition-opacity group-hover:opacity-100">{d.value}</span>
            <motion.span
              className="block w-full origin-bottom bg-gradient-to-t from-ember-deep to-ember transition-colors group-hover:from-ember group-hover:to-ember-soft"
              style={{ height: `${(d.value / max) * 100}%` }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 pr-6">
        {data.map((d) => (
          <span key={d.label} className="flex-1 truncate text-center font-mono text-[9px] uppercase tracking-[0.06em] text-fog-3" title={d.label}>
            {d.label}
          </span>
        ))}
      </div>
      <ul className="sr-only">
        {data.map((d) => <li key={d.label}>{`${d.label}: ${d.value} ${unit}`}</li>)}
      </ul>
    </div>
  );
};

/* ───────────────────────── donut / pie chart ───────────────────────── */
const Donut: React.FC<{ data: Datum[]; center: string; centerNote: string; unit: string; pie?: boolean }> = ({ data, center, centerNote, unit, pie }) => {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const R = 70;
  const stroke = pie ? R : 26;
  const r = pie ? R / 2 : R - stroke / 2;
  const C = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[170px_1fr]">
      <div className="relative mx-auto h-[170px] w-[170px]">
        <svg viewBox="0 0 170 170" className="h-full w-full -rotate-90" role="img" aria-label={data.map((d) => `${d.label} ${d.value}`).join(', ')}>
          <circle cx="85" cy="85" r={r} fill="none" stroke="#22201f" strokeWidth={stroke} />
          {data.map((d, i) => {
            const len = (d.value / total) * C;
            const off = acc;
            acc += len;
            return (
              <motion.circle
                key={d.label}
                cx="85"
                cy="85"
                r={r}
                fill="none"
                stroke={PALETTE[i % PALETTE.length]}
                strokeWidth={stroke}
                strokeDashoffset={-off}
                initial={{ strokeDasharray: `0 ${C}` }}
                whileInView={{ strokeDasharray: `${Math.max(len - (pie ? 0 : 1.5), 0)} ${C}` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <title>{`${d.label}: ${d.value} ${unit} (${Math.round((d.value / total) * 100)}%)`}</title>
              </motion.circle>
            );
          })}
        </svg>
        {!pie && (
          <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
            <span className="font-tight text-3xl font-medium tracking-tight text-fog">{center}</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-fog-3">{centerNote}</span>
          </div>
        )}
      </div>
      <ul className="space-y-2" role="list">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2.5 text-sm">
            <span className="h-2.5 w-2.5 flex-none" style={{ background: PALETTE[i % PALETTE.length] }} aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate text-fog-2" title={d.label}>{d.label}</span>
            <span className="font-mono text-xs text-fog">{d.value}</span>
            <span className="w-10 text-right font-mono text-[10px] text-fog-3">{Math.round((d.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ───────────────────────── live GitHub cards ───────────────────────── */
const RAW = 'https://raw.githubusercontent.com/Turjo101365/Turjo101365/main/assets/stats';
const GH: { file: string; alt: string }[] = [
  { file: 'languages', alt: tr('Donut chart of the languages in my public GitHub repositories') },
  { file: 'monthly', alt: tr('Bar chart of my GitHub contributions per month over the last 12 months') },
  { file: 'hours', alt: tr('Bar chart of my commits by hour of day') },
  { file: 'overview', alt: tr('Totals card of my GitHub activity') },
];

export const Stats: React.FC = () => {
  const d = useMemo(() => {
    const tech = count(projects.flatMap((p) => [...new Set(p.technologies.map(baseTech))])).slice(0, 12);
    const domains = count(projects.map((p) => tr(p.category).split('·')[0].trim()));
    const HOSTS: [RegExp, string][] = [[/onrender\.com$/, 'Render'], [/vercel\.app$/, 'Vercel'], [/runasp\.net$/, 'MonsterASP.NET'], [/netlify\.app$/, 'Netlify']];
    const host = (u?: string) => {
      if (!u) return tr('Not deployed');
      const h = new URL(u).hostname;
      return HOSTS.find(([re]) => re.test(h))?.[1] ?? h;
    };
    const hosting = count(projects.map((p) => host(p.liveUrl)));
    const liveCount = projects.filter((p) => p.liveUrl).length;
    const breadth = projects
      .map((p) => ({ label: p.title.replace(/\s*\(.*\)$/, ''), value: p.technologies.length }))
      .sort((a, b) => b.value - a.value);
    const awardTypes = count(awards.map((a) => ({ hackathon: tr('Hackathons'), competition: tr('Competitions'), academic: tr('Academic'), jam: tr('Game jams') }[a.type])));
    const tools = skills.map((s) => ({ label: s.category.split(/[&,]/)[0].replace('AI / Machine Learning', 'AI / ML').trim(), value: s.items.length }));
    const ai = projects.filter((p) => /AI|ML|LLM|Vision|Learning/i.test(`${p.category} ${p.technologies.join(' ')}`)).length;
    return { tech, domains, hosting, liveCount, breadth, awardTypes, tools, ai, techTotal: new Set(projects.flatMap((p) => p.technologies.map(baseTech))).size };
  }, []);

  const kpis: [string, string][] = [
    [String(projects.length), tr('projects shown')],
    [String(d.techTotal), tr('distinct technologies')],
    [String(awards.length), tr('achievements')],
    [String(d.ai), tr('projects using AI / ML')],
  ];

  return (
    <Section
      id="numbers"
      index="08"
      name={tr('By the numbers')}
      title={tr('My work, in charts.')}
      intro={tr('Every number here is counted from the projects, awards and tools on this page, plus my GitHub activity — which refreshes on its own every day.')}
      tone="raised"
      grid="20% 30%"
    >
      <div className="grid grid-cols-2 border-t border-line sm:grid-cols-4">
        {kpis.map(([v, l], i) => (
          <div key={l} className={`px-4 py-6 ${i % 2 ? '' : 'border-r'} border-line sm:border-r ${i === 3 ? 'sm:border-r-0' : ''} ${i < 2 ? 'border-b sm:border-b-0' : ''}`}>
            <p className="font-tight text-4xl font-medium tracking-[-0.04em] text-fog sm:text-5xl">{v}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft">{l}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-line py-8 lg:grid-cols-2">
        <Card title={tr('Technologies I use most')} note={tr('Bar chart · number of projects using each (top {n})', { n: d.tech.length })}>
          <Bars data={d.tech} unit={tr('projects')} />
        </Card>
        <Card title={tr('Projects by domain')} note={tr('Pie chart · share of projects per field')}>
          <Donut data={d.domains} center={String(projects.length)} centerNote={tr('projects')} unit={tr('projects')} pie />
        </Card>
        <Card title={tr('Stack size per project')} note={tr('Column chart · technologies listed for each project')} className="lg:col-span-2">
          <div className="hidden sm:block"><Columns data={d.breadth} unit={tr('technologies')} /></div>
          <div className="sm:hidden"><Bars data={d.breadth} unit={tr('technologies')} /></div>
        </Card>
        <Card title={tr('Where they\'re hosted')} note={tr('Donut chart · platform behind each live demo')}>
          <Donut data={d.hosting} center={`${d.liveCount}/${projects.length}`} centerNote={tr('live demos')} unit={tr('projects')} />
        </Card>
        <Card title={tr('Achievements by type')} note={tr('Donut chart · from the achievements section')}>
          <Donut data={d.awardTypes} center={String(awards.length)} centerNote={tr('total')} unit={tr('achievements')} />
        </Card>
        <Card title={tr('Toolbox by domain')} note={tr('Bar chart · tools per skill area')} className="lg:col-span-2">
          <Bars data={d.tools} unit={tr('tools')} />
        </Card>
      </div>

      <div className="border-t border-line py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p className="font-tight text-2xl font-medium tracking-tight text-fog">{tr('Live from GitHub')}</p>
          <a href="https://github.com/Turjo101365" target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog-2 transition-colors hover:text-ember-soft">
            {tr('[ Updated daily from my profile ↗ ]')}
          </a>
        </div>
        <div className="mt-5 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {GH.map((g, i) => (
            <motion.a
              key={g.file}
              href="https://github.com/Turjo101365"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="block border border-line bg-night-2/60 p-2 transition-colors hover:border-ember/60"
            >
              <img src={`${RAW}/${g.file}.svg`} alt={g.alt} loading="lazy" className="w-full" />
            </motion.a>
          ))}
        </div>
      </div>
    </Section>
  );
};
