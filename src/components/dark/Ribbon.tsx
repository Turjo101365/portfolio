import React from 'react';

/** Full-width strip of words that drifts sideways between sections. */
export const Ribbon: React.FC<{ words: string[]; reverse?: boolean }> = ({ words, reverse = false }) => (
  <div aria-hidden="true" className="relative mx-auto max-w-6xl border-x border-line">
    <div className="marquee overflow-hidden border-y border-line bg-night-2/60 py-3">
      <div className={`marquee-track flex w-max gap-8 ${reverse ? 'reverse' : ''}`} style={{ animationDuration: '45s' }}>
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-fog-3">
            {w}
            <span className="text-ember">✦</span>
          </span>
        ))}
      </div>
    </div>
  </div>
);
