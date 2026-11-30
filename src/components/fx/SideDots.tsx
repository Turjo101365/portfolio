import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Projects' },
  { id: 'deployments', label: 'Live Apps' },
  { id: 'research', label: 'Research' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'awards', label: 'Honors' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/** Fixed section-dot navigator on the right edge (large screens only). */
export const SideDots: React.FC = () => {
  const [active, setActive] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.4;
      let current = 'top';
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      aria-label="Section navigation"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2.4, duration: 0.6 }}
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {sections.map((s) => {
        const on = active === s.id;
        return (
          <a key={s.id} href={`#${s.id}`} aria-label={s.label} className="group flex items-center gap-3">
            <span
              className={`rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-red-700 shadow-sm backdrop-blur transition-all duration-300 ${
                on ? 'opacity-100' : 'pointer-events-none translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {s.label}
            </span>
            <motion.span
              animate={{ height: on ? 28 : 8, backgroundColor: on ? '#dc2626' : '#dfbdbd' }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="block w-2 rounded-full group-hover:bg-red-400"
            />
          </a>
        );
      })}
    </motion.nav>
  );
};
