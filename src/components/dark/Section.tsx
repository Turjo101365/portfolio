import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Scramble } from './Scramble';
import { GridPatch } from './GridPatch';
import { BigWord, BigCount } from './Effects';

/** Small "+" registration marks used at the corners of frame lines. */
export const Plus: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span aria-hidden="true" className={`pointer-events-none absolute font-mono text-[11px] leading-none text-fog-3 ${className}`}>
    +
  </span>
);

/** Horizontal frame rule with "+" marks at both ends. */
export const Rule: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`relative h-px w-full bg-line ${className}`}>
    <motion.span
      className="absolute inset-0 origin-left bg-gradient-to-r from-ember via-ember-soft to-transparent"
      initial={{ scaleX: 0, opacity: 1 }}
      whileInView={{ scaleX: 1, opacity: [1, 1, 0.25] }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
    />
    <Plus className="-left-[4px] -top-[6px]" />
    <Plus className="-right-[4px] -top-[6px]" />
  </div>
);

/** Mono section label: [01] / EXPERTISE / ////////// */
export const Label: React.FC<{ index: string; name: string; className?: string }> = ({ index, name, className = '' }) => (
  <div className={`font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] ${className}`}>
    <p className="text-ember-soft">[{index}]</p>
    <p className="text-fog">
      <Scramble text={name} />
    </p>
    <p className="text-fog-3">///////////////</p>
  </div>
);

const Word: React.FC<{ progress: MotionValue<number>; range: [number, number]; children: string }> = ({ progress, range, children }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block transition-colors duration-300 hover:text-ember-soft">
      {children}&nbsp;
    </motion.span>
  );
};

/** Heading whose words light up one by one as it scrolls through the viewport. */
export const ScrollHeading: React.FC<{ text: string; className?: string; as?: 'h2' | 'h3' }> = ({
  text,
  className = '',
  as = 'h2',
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'start 45%'] });
  const words = text.split(' ');
  const Tag = as;
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </Tag>
  );
};

interface SectionProps {
  id: string;
  index: string;
  name: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  tone?: 'base' | 'raised';
  /** Mask centre for an optional grid texture patch, e.g. '85% 20%' */
  grid?: string;
  /** Huge outlined word that drifts behind the header. */
  bigWord?: string;
  /** Short italic serif line under the title, e.g. "in motion." */
  accent?: string;
  /** Big counter beside the title. */
  count?: { n: number; label: string; note?: string };
  /** Extra backdrop layer (e.g. a code stream) behind the whole section. */
  backdrop?: React.ReactNode;
}

/** Framed editorial section: label column + scroll-lit title, then content. */
export const Section: React.FC<SectionProps> = ({ id, index, name, title, intro, children, className = '', tone = 'base', grid, bigWord, accent, count, backdrop }) => (
  <section id={id} className={`relative scroll-mt-20 ${tone === 'raised' ? 'bg-night-2/70 backdrop-blur-[2px]' : ''} ${className}`}>
    <div className="relative mx-auto max-w-6xl border-x border-line px-5 sm:px-8">
      {backdrop}
      {grid && <GridPatch at={grid} size="36% 32%" />}
      {bigWord && <BigWord text={bigWord} className="top-6 sm:top-10" />}
      <Rule />
      <div className={`relative grid gap-6 pb-10 pt-16 sm:pt-24 lg:gap-10 ${count ? 'lg:grid-cols-[220px_1fr_auto]' : 'lg:grid-cols-[220px_1fr]'}`}>
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Label index={index} name={name} />
        </motion.div>
        <div>
          <ScrollHeading
            text={title}
            className="max-w-3xl font-tight text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-fog sm:text-5xl lg:text-[3.4rem]"
          />
          {accent && (
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 font-display text-4xl font-light italic leading-none tracking-[-0.02em] text-ember-soft sm:text-5xl lg:text-[3.4rem]"
            >
              {accent}
            </motion.p>
          )}
          {intro && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-fog-2 sm:text-lg"
            >
              {intro}
            </motion.p>
          )}
        </div>
        {count && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:pt-2"
          >
            <BigCount n={count.n} label={count.label} note={count.note} />
          </motion.div>
        )}
      </div>
      {children}
    </div>
  </section>
);
