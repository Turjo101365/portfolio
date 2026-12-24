import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { Label, Rule, Plus } from './Section';
import { Magnetic } from './Magnetic';
import { GridPatch } from './GridPatch';
import { Scramble } from './Scramble';
import { BigWord } from './Effects';
import { Equalizer, JellyText, RollText, WaveText, floodHandlers, useJelly } from '../fx/Motion';
import { tr } from '../../i18n';

const EMAIL = 'turjo5892@gmail.com';

const LINKEDIN = 'https://www.linkedin.com/in/tanmoy-chowdhury-turjo-62386644a/';
const GITHUB = 'https://github.com/Turjo101365';

const CHANNELS: { name: string; handle: string; href: string; best: string }[] = [
  { name: tr('Contact form'), handle: tr('Right here, below'), href: '#contact-form', best: tr('The fastest way. Your message lands in my inbox as an email, and I reply from there.') },
  { name: tr('Email'), handle: EMAIL, href: `mailto:${EMAIL}`, best: tr('Job and internship offers, research ideas, or anything with attachments (CV, brief, paper).') },
  { name: 'LinkedIn', handle: 'Tanmoy Chowdhury Turjo', href: LINKEDIN, best: tr('Recruiters and professional introductions. Add a line about why you are connecting.') },
  { name: 'GitHub', handle: '@Turjo101365', href: GITHUB, best: tr('Questions about my code — open an issue on the repository, or star and follow to keep up.') },
];

const OPEN_TO = [
  tr('Software engineering internships'),
  tr('Backend / full-stack roles'),
  tr('AI & ML research collaborations'),
  tr('Hackathon teams'),
  tr('Freelance and project work'),
];

const STEPS: [string, string][] = [
  [tr('Say who you are'), tr('Your name, and your company, lab or team.')],
  [tr('Say what you need'), tr('The role, project or idea, with any links (job post, repo, paper).')],
  [tr('Say when'), tr('Your timeline or deadline, so I can tell you honestly if I can help.')],
];

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section id="contact" className="relative scroll-mt-20">
      <div className="relative mx-auto max-w-6xl border-x border-line px-5 sm:px-8">
        <GridPatch at="80% 45%" size="32% 44%" />
        <BigWord text={tr('Connect')} className="bottom-6" from={-10} to={14} />
        <Rule />
        <div className="relative grid gap-8 py-20 sm:py-28 lg:grid-cols-[220px_1fr] lg:gap-10">
          <Label index="10" name={tr('Let\'s talk')} />
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-tight text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-fog sm:text-7xl lg:text-[5.5rem]"
            >
              <JellyText text={tr('Got a hard problem')} />
              <br />
              <JellyText text={tr('worth solving?')} />
              <span className="animate-blink text-ember">_</span>
            </motion.h2>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <p className="max-w-md leading-relaxed text-fog-2">
                {tr('I\'m open to software engineering internships, backend architecture roles and AI/ML research collaborations — especially around distributed systems, graph optimization or LLM evaluation.')}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                <a
                  href="#contact-form"
                  {...floodHandlers}
                  className="flood group inline-flex items-center gap-2 bg-ember px-5 py-3 text-sm font-medium text-white [--flood:#991b1b]"
                >
                  <RollText text={tr('Send me a message')} />
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                </Magnetic>
                <button
                  onClick={copy}
                  className="inline-flex items-center gap-2 border border-line-strong px-4 py-3 font-mono text-xs text-fog-2 transition-colors hover:border-ember hover:text-fog"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-ember" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? tr('Copied!') : EMAIL}
                </button>
              </div>
            </div>

            {/* How to reach me */}
            <div className="mt-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember-soft">{tr('How to reach me')}</p>
              <ul className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2" role="list">
                {CHANNELS.map((c, i) => (
                  <motion.li
                    key={c.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                    className="bg-night"
                  >
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="group block h-full p-5 transition-colors hover:bg-night-2"
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-tight text-xl font-medium tracking-tight text-fog transition-colors group-hover:text-ember-soft"><WaveText text={c.name} /></span>
                        <span className="hop flex-none"><ArrowRight className="h-4 w-4 -rotate-45 text-fog-3 transition-all group-hover:rotate-0 group-hover:text-ember" /></span>
                      </span>
                      <span className="mt-1 block break-all font-mono text-[11px] text-ember-soft">{c.handle}</span>
                      <span className="mt-3 block text-sm leading-relaxed text-fog-2">{c.best}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember-soft">{tr('What to put in your message')}</p>
                <ol className="mt-4 space-y-4">
                  {STEPS.map(([t, d], i) => (
                    <li key={t} className="grid grid-cols-[2rem_1fr] gap-2">
                      <span className="font-mono text-sm text-ember">0{i + 1}</span>
                      <span>
                        <span className="block font-medium text-fog">{t}</span>
                        <span className="block text-sm leading-relaxed text-fog-2">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember-soft">{tr('Good to know')}</p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex flex-wrap gap-x-3 border-b border-line pb-3"><dt className="w-28 text-fog-3">{tr('Based in')}</dt><dd className="text-fog">{tr('Dhaka, Bangladesh')}</dd></div>
                  <div className="flex flex-wrap gap-x-3 border-b border-line pb-3"><dt className="w-28 text-fog-3">{tr('Time zone')}</dt><dd className="text-fog">{tr('GMT+6 (Bangladesh Standard Time)')}</dd></div>
                  <div className="flex flex-wrap gap-x-3 border-b border-line pb-3"><dt className="w-28 text-fog-3">{tr('Languages')}</dt><dd className="text-fog">{tr('English, বাংলা')}</dd></div>
                  <div className="flex flex-wrap gap-x-3"><dt className="w-28 text-fog-3">{tr('Open to')}</dt>
                    <dd className="flex flex-1 flex-wrap gap-1.5">
                      {OPEN_TO.map((o) => <span key={o} className="border border-ember/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-fog-2">{o}</span>)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <ContactForm email={EMAIL} />

            <div className="mt-10 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.14em]">
              {[
                ['GitHub', GITHUB],
                ['LinkedIn', LINKEDIN],
                [tr('Portfolio'), 'https://turjo-portfolio.onrender.com'],
                [tr('Email'), `mailto:${EMAIL}`],
              ].map(([n, h]) => (
                <a key={n} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="text-fog-2 transition-colors hover:text-ember-soft">
                  [ <Scramble text={n} onView={false} /> ]
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/** Huge outlined wordmark that fills with red as it scrolls into view. */
const WORD = [...'TURJO'];

const Wordmark: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  // touching a letter bounces it in both the outline and the filled layer
  const { kicks, kick } = useJelly(WORD.length);
  const letters = (fill: boolean) =>
    WORD.map((c, i) => (
      <span
        key={`${i}-${kicks[i]}`}
        onPointerEnter={() => kick(i)}
        className={`inline-block ${kicks[i] ? 'jelly' : ''} ${fill ? 'bg-gradient-to-b from-ember to-ember-deep bg-clip-text' : ''}`}
        style={{ ['--jr' as string]: `${i % 2 ? 6 : -6}deg` } as React.CSSProperties}
      >
        {c}
      </span>
    ));
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const clip = useTransform(scrollYProgress, [0.1, 1], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)']);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const cls = 'block select-none text-center font-tight text-[26vw] font-semibold leading-[0.8] tracking-[-0.06em] lg:text-[15.5rem]';
  return (
    <motion.div ref={ref} style={{ y }} aria-hidden="true" className="relative overflow-hidden pt-6">
      <span className={`${cls} text-transparent [-webkit-text-stroke:1px_#3a3734]`}>{letters(false)}</span>
      <motion.span style={{ clipPath: clip }} className={`${cls} absolute inset-x-0 top-6 text-transparent`}>
        {letters(true)}
      </motion.span>
    </motion.div>
  );
};

export const Footer: React.FC = () => {
  const [time, setTime] = useState('');
  useEffect(() => {
    const f = () =>
      setTime(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()));
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="relative">
      <div className="relative mx-auto max-w-6xl border-x border-line px-5 sm:px-8">
        <Rule />
        <div className="flex flex-wrap items-end justify-between gap-6 py-8">
          <div>
            <p className="flex items-center gap-2.5 font-tight font-medium tracking-tight text-fog">
              <Equalizer className="h-4 w-auto" />
              Tanmoy Chowdhury Turjo
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Full-stack · AI systems · Research')}</p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Dhaka')} {time} BST</p>
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fog-3 sm:text-right">
            © {new Date().getFullYear()} Tanmoy Chowdhury Turjo
            <br />
            {tr('Designed & built in Dhaka')}
          </p>
        </div>
        <Wordmark />
        <Plus className="-bottom-[6px] -left-[4px]" />
        <Plus className="-bottom-[6px] -right-[4px]" />
      </div>
    </footer>
  );
};
