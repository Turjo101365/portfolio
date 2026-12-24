import React from 'react';

/** A sentence in which *stars* mark a name and `backticks` mark code, so a translation can move them. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*[^*]+\*|`[^`]+`)/).map((part, i) => {
      if (part.startsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
      if (part.startsWith('`')) return <code key={i} className="font-mono text-sm text-ember-soft">{part.slice(1, -1)}</code>;
      return part;
    })}
  </>
);
