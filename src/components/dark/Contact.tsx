import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { Label, Rule, Plus } from './Section';
import { Magnetic } from './Magnetic';
import { GridPatch } from './GridPatch';
import { Scramble } from './Scramble';

const EMAIL = 'turjo5892@gmail.com';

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
        <GridPatch at="80% 45%" size="40% 55%" />
        <Rule />
        <div className="relative grid gap-8 py-20 sm:py-28 lg:grid-cols-[220px_1fr] lg:gap-10">
          <Label index="08" name="Let's talk" />
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-tight text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-fog sm:text-7xl lg:text-[5.5rem]"
            >
              Got a hard problem
              <br />
              worth solving?<span className="animate-blink text-ember">_</span>
            </motion.h2>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <p className="max-w-md leading-relaxed text-fog-2">
                I&apos;m open to software engineering internships, backend architecture roles and AI/ML research
                collaborations — especially around distributed systems, graph optimization or LLM evaluation.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center gap-2 bg-fog px-5 py-3 text-sm font-medium text-night transition-colors hover:bg-ember hover:text-white"
                >
                  Get in touch
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                </Magnetic>
                <button
                  onClick={copy}
                  className="inline-flex items-center gap-2 border border-line-strong px-4 py-3 font-mono text-xs text-fog-2 transition-colors hover:border-ember hover:text-fog"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-ember" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied!' : EMAIL}
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.14em]">
              {[
                ['GitHub', 'https://github.com/Turjo101365'],
                ['LinkedIn', 'https://www.linkedin.com/in/tanmoy-chowdhury-turjo-62386644a/'],
                ['Portfolio', 'https://turjo-portfolio.onrender.com'],
                ['Email', `mailto:${EMAIL}`],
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
const Wordmark: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const clip = useTransform(scrollYProgress, [0.1, 1], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)']);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const cls = 'block select-none text-center font-tight text-[26vw] font-semibold leading-[0.8] tracking-[-0.06em] lg:text-[15.5rem]';
  return (
    <motion.div ref={ref} style={{ y }} aria-hidden="true" className="relative overflow-hidden pt-6">
      <span className={`${cls} text-transparent [-webkit-text-stroke:1px_#3a3734]`}>TURJO</span>
      <motion.span style={{ clipPath: clip }} className={`${cls} absolute inset-x-0 top-6 bg-gradient-to-b from-ember to-ember-deep bg-clip-text text-transparent`}>
        TURJO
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
            <p className="font-tight font-medium tracking-tight text-fog">Tanmoy Chowdhury Turjo</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">Full-stack · AI systems · Research</p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">Dhaka {time} BST</p>
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-fog-3 sm:text-right">
            © {new Date().getFullYear()} Tanmoy Chowdhury Turjo
            <br />
            Designed &amp; built in Dhaka
          </p>
        </div>
        <Wordmark />
        <Plus className="-bottom-[6px] -left-[4px]" />
        <Plus className="-bottom-[6px] -right-[4px]" />
      </div>
    </footer>
  );
};
