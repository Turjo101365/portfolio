import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { tr } from '../../i18n';

const host = (u?: string) => (u ? u.replace(/^https?:\/\//, '').replace(/\/$/, '') : '');

/** Real site screenshot inside a minimal dark browser frame. With `parallax`, the picture drifts
 *  inside its window as the page scrolls past (off for reduced motion). */
export const BrowserShot: React.FC<{ src: string; url?: string; title: string; className?: string; eager?: boolean; parallax?: boolean }> = ({
  src,
  url,
  title,
  className = '',
  eager = false,
  parallax = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const on = parallax && !still;
  return (
    <div className={`group/shot overflow-hidden border border-line bg-night-2 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-ember/80" />
        <span className="ml-2 truncate font-mono text-[9px] text-fog-3">{url ? host(url) : tr('local demo · not deployed')}</span>
      </div>
      <div ref={ref} className="relative aspect-[16/10] overflow-hidden">
        <motion.div className="h-full w-full" style={on ? { y, scale: 1.16 } : undefined}>
          <img
            src={src}
            alt={tr('Screenshot of the live {title} site', { title })}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.04]"
          />
        </motion.div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover/shot:opacity-0" />
      </div>
    </div>
  );
};
