import React from 'react';

const RED = '#ef4444';
const DIM = '#3a3734';
const FOG = '#a9a5a0';

/** Generative, animated SVG "thumbnail" per project — no screenshots needed. */
const motifs: Record<string, React.ReactNode> = {
  // routing graph with an animated shortest path
  'goli-transit': (
    <>
      {[
        [30, 30, 80, 55],
        [80, 55, 140, 35],
        [80, 55, 95, 100],
        [140, 35, 180, 80],
        [95, 100, 180, 80],
        [30, 30, 40, 95],
        [40, 95, 95, 100],
      ].map(([a, b, c, d], i) => (
        <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={DIM} strokeWidth="1.2" />
      ))}
      <polyline points="30,30 80,55 95,100 180,80" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="4 4">
        <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.4s" repeatCount="indefinite" />
      </polyline>
      {[
        [30, 30],
        [80, 55],
        [140, 35],
        [95, 100],
        [180, 80],
        [40, 95],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 || i === 4 ? 4.5 : 3} fill={i === 0 || i === 4 ? RED : FOG} />
      ))}
      <circle r="3" fill="#fff">
        <animateMotion dur="3s" repeatCount="indefinite" path="M30,30 L80,55 L95,100 L180,80" />
      </circle>
    </>
  ),
  // depot → stations with tank levels; one route disrupted
  fuelguard: (
    <>
      <rect x="16" y="40" width="34" height="50" fill="#22201f" stroke={FOG} />
      <rect x="17" y="60" width="32" height="29" fill={RED} opacity="0.85">
        <animate attributeName="y" values="52;66;52" dur="5s" repeatCount="indefinite" />
        <animate attributeName="height" values="37;23;37" dur="5s" repeatCount="indefinite" />
      </rect>
      <text x="33" y="104" textAnchor="middle" fontSize="7" fontFamily="monospace" fill={FOG}>DEPOT</text>
      {[
        [160, 22, 'M50,55 C95,55 110,30 150,30'],
        [160, 62, 'M50,65 L150,70'],
        [160, 102, 'M50,78 C95,80 110,110 150,110'],
      ].map(([x, y, d], i) => (
        <g key={i}>
          <path d={d as string} fill="none" stroke={i === 2 ? RED : DIM} strokeWidth="1.2" strokeDasharray={i === 2 ? '3 3' : undefined} />
          {i !== 2 && (
            <circle r="2.6" fill="#fff">
              <animateMotion dur={`${2.4 + i}s`} repeatCount="indefinite" path={d as string} />
            </circle>
          )}
          <rect x={x as number} y={y as number} width="22" height="16" fill="#22201f" stroke={DIM} />
          <rect x={(x as number) + 1} y={(y as number) + 7} width="20" height="8" fill={i === 2 ? RED : FOG} opacity="0.7">
            <animate attributeName="width" values={i === 2 ? '20;6;20' : '12;20;12'} dur={`${3 + i}s`} repeatCount="indefinite" />
          </rect>
        </g>
      ))}
      <text x="104" y="106" fontSize="10" fontFamily="monospace" fill={RED}>✕</text>
    </>
  ),
  // 24-hour schedule bars
  gridwise: (
    <>
      {Array.from({ length: 24 }, (_, i) => {
        const h = 18 + Math.abs(Math.sin(i / 3.2)) * 60;
        return (
          <rect key={i} x={14 + i * 7.4} y={110 - h} width="5" height={h} fill={i > 9 && i < 16 ? RED : DIM}>
            <animate attributeName="height" values={`${h};${h * 0.6};${h}`} dur={`${2 + (i % 5) * 0.3}s`} repeatCount="indefinite" />
            <animate attributeName="y" values={`${110 - h};${110 - h * 0.6};${110 - h}`} dur={`${2 + (i % 5) * 0.3}s`} repeatCount="indefinite" />
          </rect>
        );
      })}
      <line x1="10" y1="111" x2="190" y2="111" stroke={FOG} strokeWidth="1" />
    </>
  ),
  // three jurors voting on a score
  acadiq: (
    <>
      {[50, 100, 150].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="45" r="16" fill="none" stroke={i === 1 ? RED : FOG} strokeWidth="1.5">
            <animate attributeName="r" values="16;18;16" dur="2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
          </circle>
          <text x={x} y="49" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={i === 1 ? RED : FOG}>
            {['Q', 'P', 'M'][i]}
          </text>
          <line x1={x} y1="62" x2="100" y2="92" stroke={DIM} strokeDasharray="2 3" />
        </g>
      ))}
      <rect x="70" y="92" width="60" height="22" fill="#22201f" stroke={DIM} />
      <text x="100" y="107" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#ecebe9">
        Δ 1.5 ⚑
      </text>
    </>
  ),
  // stall grid with row locks
  mela: (
    <>
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 8 }, (_, c) => {
          const locked = (r * 8 + c) % 7 === 3;
          return (
            <rect key={`${r}-${c}`} x={18 + c * 21} y={16 + r * 24} width="17" height="19" fill={locked ? RED : '#22201f'} stroke={DIM}>
              {locked && <animate attributeName="opacity" values="1;0.35;1" dur="1.6s" begin={`${c * 0.2}s`} repeatCount="indefinite" />}
            </rect>
          );
        }),
      )}
    </>
  ),
  // DNA double helix
  'dna-simulator': (
    <>
      {Array.from({ length: 18 }, (_, i) => {
        const x = 15 + i * 10;
        return (
          <g key={i}>
            <line x1={x} y1="40" x2={x} y2="90" stroke={DIM}>
              <animate attributeName="y1" values="40;90;40" dur="3s" begin={`${-i * 0.18}s`} repeatCount="indefinite" />
              <animate attributeName="y2" values="90;40;90" dur="3s" begin={`${-i * 0.18}s`} repeatCount="indefinite" />
            </line>
            <circle cx={x} r="3.2" fill={RED}>
              <animate attributeName="cy" values="40;90;40" dur="3s" begin={`${-i * 0.18}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={x} r="3.2" fill={FOG}>
              <animate attributeName="cy" values="90;40;90" dur="3s" begin={`${-i * 0.18}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
    </>
  ),
  // chat bubbles routed to providers
  'omnichat-ai': (
    <>
      {[
        [20, 22, 90, RED],
        [90, 50, 90, '#22201f'],
        [20, 78, 70, RED],
        [110, 104, 70, '#22201f'],
      ].map(([x, y, w, f], i) => (
        <rect key={i} x={x as number} y={y as number} width={w as number} height="18" rx="9" fill={f as string} stroke={DIM}>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="4s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </>
  ),
};

export const ProjectCover: React.FC<{ id: string; className?: string }> = ({ id, className = '' }) => (
  <div className={`relative overflow-hidden border border-line bg-night-2 ${className}`}>
    <svg viewBox="0 0 200 130" className="block h-full w-full" aria-hidden="true">
      <defs>
        <pattern id={`g-${id}`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.6" fill="#2b2927" />
        </pattern>
      </defs>
      <rect width="200" height="130" fill={`url(#g-${id})`} />
      {motifs[id]}
    </svg>
    <span className="absolute bottom-1.5 right-2 font-mono text-[8px] uppercase tracking-[0.14em] text-fog-3">fig.{id.slice(0, 4)}</span>
  </div>
);
