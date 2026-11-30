import React from 'react';

/**
 * A static square-grid patch that fades out radially — used to add texture
 * to a few chosen areas instead of the whole page.
 */
export const GridPatch: React.FC<{ className?: string; at?: string; size?: string }> = ({
  className = 'inset-0',
  at = '50% 50%',
  size = '55% 55%',
}) => (
  <div
    aria-hidden="true"
    className={`grid-lines pointer-events-none absolute ${className}`}
    style={{
      WebkitMaskImage: `radial-gradient(${size} at ${at}, #000 0%, transparent 100%)`,
      maskImage: `radial-gradient(${size} at ${at}, #000 0%, transparent 100%)`,
    }}
  />
);
