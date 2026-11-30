import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  title: string;
  /** Hex accent colour for bars, index and underline */
  color?: string;
  /** Right-hand slot (meta text, filters, …) */
  aside?: React.ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
}

const ease = [0.16, 1, 0.3, 1] as const;

/** Shared animated section header: drawn accent bars, word-by-word title and parallax index. */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  title,
  color = '#B91C1C',
  aside,
  className = 'mb-12',
  tone = 'light',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bigY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <div ref={ref} className={`relative flex flex-wrap items-end justify-between gap-6 ${className}`}>
      <motion.span
        aria-hidden="true"
        style={{ y: bigY, WebkitTextStroke: `1.5px ${color}${tone === 'dark' ? '55' : '33'}`, color: 'transparent' }}
        className="pointer-events-none absolute -top-32 right-0 hidden select-none font-display text-[10rem] font-bold leading-none lg:block"
      >
        {index}
      </motion.span>

      <div className="relative">
        <div className="mb-5 flex flex-col gap-1.5">
          {[56, 40, 24].map((w, i) => (
            <motion.span
              key={w}
              className="h-[3px] origin-left rounded-full"
              style={{ width: w, backgroundColor: color, opacity: 1 - i * 0.35 }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
            />
          ))}
        </div>

        <div className="flex items-baseline gap-5">
          <motion.span
            className="label text-sm font-bold"
            style={{ color }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {index}
          </motion.span>
          <motion.span
            aria-hidden="true"
            className={`h-px w-12 origin-left ${tone === 'dark' ? 'bg-white/25' : 'bg-rule-strong'}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25, ease }}
          />
          <h2 className={`font-display text-3xl font-bold tracking-tight sm:text-[2.6rem] ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
            {title.split(' ').map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%', rotate: 4 }}
                  whileInView={{ y: '0%', rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.25 + i * 0.08, ease }}
                >
                  {word}
                  {i < title.split(' ').length - 1 ? ' ' : ''}
                </motion.span>
              </span>
            ))}
          </h2>
        </div>
        <motion.span
          aria-hidden="true"
          className="mt-3 block h-[2px] origin-left rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.5, ease }}
        />
      </div>

      {aside && (
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35, ease }}
        >
          {aside}
        </motion.div>
      )}
    </div>
  );
};
