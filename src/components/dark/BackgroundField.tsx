import React from 'react';

/**
 * Static page-wide backdrop: a faint fixed dot grid with a soft ember tint
 * in the corners. No motion.
 */
export const BackgroundField: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
    <div className="bg-dots absolute inset-0" />
    <div className="absolute inset-0 bg-[radial-gradient(45rem_30rem_at_15%_10%,rgba(239,68,68,0.06),transparent_70%),radial-gradient(40rem_28rem_at_90%_90%,rgba(239,68,68,0.05),transparent_70%)]" />
  </div>
);
