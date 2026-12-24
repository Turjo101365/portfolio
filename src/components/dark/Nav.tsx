import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Search } from 'lucide-react';
import { Scramble } from './Scramble';
import { language, switchLanguage, tr } from '../../i18n';

const links = [
  { id: 'journey', label: tr('Path') },
  { id: 'expertise', label: tr('Expertise') },
  { id: 'work', label: tr('Work') },
  { id: 'live', label: tr('Live') },
  { id: 'research', label: tr('Research') },
  { id: 'numbers', label: tr('Numbers') },
  { id: 'about', label: tr('About') },
  { id: 'contact', label: tr('Contact') },
];

/** Named in the language it leads to, so its reader understands it. */
const LanguageSwitch: React.FC = () => {
  const next = language === 'bn' ? 'en' : 'bn';
  return (
    <button
      onClick={() => switchLanguage(next)}
      lang={next}
      title={next === 'bn' ? 'বাংলায় দেখুন' : 'Read in English'}
      className="border border-line px-2 py-1 font-sans text-[11px] leading-[15px] text-fog-2 transition-colors hover:border-ember hover:text-fog"
    >
      {next === 'bn' ? 'বাংলা' : 'English'}
    </button>
  );
};

export const Nav: React.FC<{ onOpenSearch: () => void }> = ({ onOpenSearch }) => {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);

  // Slide the bar away while reading down the page, bring it back on any scroll up
  // (or when the pointer reaches the top edge).
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? y;
    if (y < 320) setTucked(false);
    else if (y > prev + 4) setTucked(true);
    else if (y < prev - 4) setTucked(false);
  });
  useEffect(() => {
    const peek = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.clientY < 64) setTucked(false);
    };
    window.addEventListener('pointermove', peek, { passive: true });
    return () => window.removeEventListener('pointermove', peek);
  }, []);
  const hide = tucked && !open;

  useEffect(() => {
    const onScroll = () => {
      let cur = '';
      // walk sections in page order so the lowest one past the threshold wins
      for (const id of links.map((l) => l.id)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      animate={{ y: hide ? '-100%' : '0%' }}
      transition={{ duration: hide ? 0.45 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      onFocusCapture={() => setTucked(false)}
      className="fixed inset-x-0 top-0 z-50"
    >
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative border-b border-line bg-night/80 backdrop-blur-md"
    >
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-ember" />
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between border-x border-line px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2 text-sm">
          <span className="font-mono text-[11px] text-ember-soft transition-colors group-hover:text-ember">TT/</span>
          <span className="font-tight font-medium tracking-tight text-fog">Tanmoy Chowdhury Turjo</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`group relative font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                active === l.id ? 'text-fog' : 'text-fog-3 hover:text-fog'
              }`}
            >
              <span className="text-fog-3">/ </span>
              <Scramble text={l.label} />
              <span
                className={`absolute -bottom-1 left-0 h-px bg-ember transition-all duration-300 ${
                  active === l.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </a>
          ))}
          <button
            onClick={onOpenSearch}
            aria-label={tr('Search')}
            className="flex items-center gap-1.5 border border-line px-2 py-1 font-mono text-[10px] text-fog-3 transition-colors hover:border-ember hover:text-fog"
          >
            <Search className="h-3 w-3" /> ⌘K
          </button>
          <LanguageSwitch />
        </div>

        <div className="flex items-center gap-4 md:hidden">
        <LanguageSwitch />
        <button
          onClick={() => setOpen((v) => !v)}
          className="font-mono text-[11px] uppercase tracking-[0.14em] text-fog"
          aria-expanded={open}
        >
          [ {open ? tr('Close') : tr('Menu')} ]
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ height: 'auto', clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ height: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            {/* curtain wipe: the panel draws down, then each link rises out of its own mask */}
            <div className="mx-auto flex max-w-6xl flex-col border-x border-line px-5 py-3">
              {links.map((l, i) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-3 font-tight text-2xl tracking-tight text-fog last:border-0"
                >
                  <span className="block overflow-hidden pb-[0.08em]">
                    <motion.span
                      className="block"
                      initial={{ y: '110%', rotate: 4 }}
                      animate={{ y: '0%', rotate: 0 }}
                      exit={{ y: '110%' }}
                      transition={{ duration: 0.6, delay: 0.18 + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {l.label}
                    </motion.span>
                  </span>
                  <motion.span
                    className="font-mono text-[11px] text-fog-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.045 }}
                  >
                    0{i + 1}
                  </motion.span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
    </motion.header>
  );
};
