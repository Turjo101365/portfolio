import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const words = [
  'Full-Stack Engineering',
  'AI Systems',
  'Graph Routing',
  'LP Optimization',
  'Concurrency Control',
  'Multi-LLM Evaluation',
  'On-Device AI',
  'Shipped & Live',
];

const Row: React.FC<{ reverse?: boolean; dark?: boolean }> = ({ reverse, dark }) => (
  <div className="marquee overflow-hidden py-3.5">
    <div className={`marquee-track flex w-max items-center gap-8 ${reverse ? 'reverse' : ''}`} style={{ animationDuration: '55s' }}>
      {[...words, ...words, ...words, ...words].map((w, i) => (
        <span
          key={i}
          className={`flex items-center gap-8 whitespace-nowrap font-display text-2xl font-bold tracking-tight sm:text-3xl ${
            dark ? 'text-white/90' : 'text-white'
          }`}
        >
          {w}
          <span aria-hidden="true" className={`text-xl ${dark ? 'text-red-400' : 'text-red-200'}`}>
            ✦
          </span>
        </span>
      ))}
    </div>
  </div>
);

/** Two crossing animated ribbons used as a section divider. */
export const Ticker: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const skew = useTransform(scrollYProgress, [0, 0.3], [-3, -1]);
  const skew2 = useTransform(scrollYProgress, [0, 0.3], [3, 1]);

  return (
    <div aria-hidden="true" className="relative left-1/2 my-6 w-screen -translate-x-1/2 py-10">
      <motion.div
        style={{ rotate: skew2 }}
        className="absolute -left-[5%] top-[22%] w-[110%] bg-[#1f1214] shadow-xl"
      >
        <Row reverse dark />
      </motion.div>
      <motion.div
        style={{ rotate: skew }}
        className="relative -ml-[5%] w-[110%] bg-gradient-to-r from-[#7f1d1d] via-[#dc2626] to-[#e11d48] shadow-2xl shadow-red-900/30"
      >
        <Row />
      </motion.div>
    </div>
  );
};
