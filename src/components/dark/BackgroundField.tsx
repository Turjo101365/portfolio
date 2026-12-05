import React, { useMemo } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Page-wide vector backdrop, drawn as one fixed SVG:
 *  - topographic contour rings (a nod to the geo / routing work),
 *  - a route graph whose ember path draws itself as the page scrolls,
 *  - tiny survey marks and coordinates.
 * Everything is deterministic, so the art is the same on every load.
 */

const W = 1600;
const H = 1000;

// Small seeded random so the shapes never change between renders.
const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/** Concentric, wobbly closed rings around (cx, cy), like contour lines on a map. */
const contours = (cx: number, cy: number, rings: number, step: number, seed: number) => {
  const r = rng(seed);
  const waves = Array.from({ length: 4 }, (_, i) => ({ k: i + 2, a: 0.04 + r() * 0.07, p: r() * Math.PI * 2 }));
  return Array.from({ length: rings }, (_, ring) => {
    const base = 40 + ring * step;
    const pts = Array.from({ length: 73 }, (_, i) => {
      const t = (i / 72) * Math.PI * 2;
      const wob = waves.reduce((s, w) => s + w.a * Math.sin(w.k * t + w.p + ring * 0.18), 0);
      const rad = base * (1 + wob);
      return [cx + Math.cos(t) * rad * 1.25, cy + Math.sin(t) * rad];
    });
    return 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L') + 'Z';
  });
};

// Nodes of the route graph (in viewBox units).
const NODES: [number, number][] = [
  [120, 140], [380, 230], [520, 120], [760, 300], [980, 210], [1180, 380], [1420, 260],
  [1300, 600], [1040, 700], [820, 560], [560, 720], [300, 620], [160, 860], [620, 900], [1500, 880],
];
const ROUTE = [0, 1, 3, 4, 6, 5, 7, 8, 9, 10, 11, 12, 13, 14];
const EDGES: [number, number][] = [[1, 2], [2, 4], [3, 9], [5, 8], [9, 11], [10, 13], [7, 14], [0, 11]];

/** Orthogonal-ish route path: goes across, then down, with a small rounded corner. */
const routePath = ROUTE.map((n, i) => {
  const [x, y] = NODES[n];
  if (i === 0) return `M${x},${y}`;
  const [px] = NODES[ROUTE[i - 1]];
  const mx = (px + x) / 2;
  return `C${mx},${NODES[ROUTE[i - 1]][1]} ${mx},${y} ${x},${y}`;
}).join(' ');

export const BackgroundField: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const draw = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });
  const topoY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const graphY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const topoA = useMemo(() => contours(1360, 170, 13, 34, 7), []);
  const topoB = useMemo(() => contours(170, 860, 11, 38, 23), []);
  const topoC = useMemo(() => contours(820, 520, 6, 46, 91), []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* soft ember tint in two corners */}
      <div className="absolute inset-0 bg-[radial-gradient(45rem_30rem_at_15%_10%,rgba(239,68,68,0.06),transparent_70%),radial-gradient(40rem_28rem_at_90%_90%,rgba(239,68,68,0.05),transparent_70%)]" />

      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,#000_35%,rgba(0,0,0,0.55)_75%,transparent)]"
      >
        <defs>
          <linearGradient id="bg-route" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ef4444" stopOpacity="0.55" />
            <stop offset="1" stopColor="#f87171" stopOpacity="0.25" />
          </linearGradient>
          <pattern id="bg-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(236,235,233,0.05)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Topography — slow parallax */}
        <motion.g style={{ y: topoY }} fill="none" strokeWidth="1">
          {topoA.map((d, i) => (
            <path key={'a' + i} d={d} stroke={i % 4 === 3 ? 'rgba(239,68,68,0.16)' : 'rgba(236,235,233,0.06)'} strokeDasharray={i % 4 === 3 ? '' : i % 2 ? '2 6' : ''} />
          ))}
          {topoB.map((d, i) => (
            <path key={'b' + i} d={d} stroke={i % 5 === 4 ? 'rgba(239,68,68,0.14)' : 'rgba(236,235,233,0.05)'} />
          ))}
          {topoC.map((d, i) => (
            <path key={'c' + i} d={d} stroke="rgba(236,235,233,0.035)" strokeDasharray="1 7" />
          ))}
          {/* hatched "water" patch inside the innermost ring */}
          <path d={topoA[0]} fill="url(#bg-hatch)" stroke="none" />
        </motion.g>

        {/* Compass rose that turns with scroll */}
        <motion.g style={{ rotate: spin, originX: '1470px', originY: '820px' }} stroke="rgba(236,235,233,0.12)" fill="none">
          <circle cx="1470" cy="820" r="54" />
          <circle cx="1470" cy="820" r="40" strokeDasharray="1 5" />
          <path d="M1470,756 L1478,820 L1470,884 L1462,820 Z" fill="rgba(239,68,68,0.18)" stroke="rgba(239,68,68,0.35)" />
          <path d="M1406,820 L1534,820" />
          <text x="1466" y="748" fill="rgba(236,235,233,0.25)" stroke="none" fontSize="11" fontFamily="JetBrains Mono, monospace">N</text>
        </motion.g>

        {/* Route graph — medium parallax */}
        <motion.g style={{ y: graphY }}>
          {EDGES.map(([a, b], i) => (
            <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke="rgba(236,235,233,0.06)" strokeDasharray="3 5" />
          ))}
          {/* faint full route, then the ember part that draws with scroll */}
          <path d={routePath} fill="none" stroke="rgba(236,235,233,0.07)" strokeWidth="1.2" />
          <motion.path d={routePath} fill="none" stroke="url(#bg-route)" strokeWidth="1.6" strokeLinecap="round" style={{ pathLength: draw }} />
          {NODES.map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 3.5} y={y - 3.5} width="7" height="7" fill="#141414" stroke={ROUTE.includes(i) ? 'rgba(239,68,68,0.55)' : 'rgba(236,235,233,0.18)'} />
              {i % 3 === 0 && (
                <text x={x + 10} y={y - 8} fill="rgba(236,235,233,0.16)" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
                  {`${(23.7 + y / 4000).toFixed(3)}N ${(90.3 + x / 8000).toFixed(3)}E`}
                </text>
              )}
            </g>
          ))}
          {/* start / end markers */}
          <circle cx={NODES[0][0]} cy={NODES[0][1]} r="9" fill="none" stroke="rgba(239,68,68,0.5)" className="bg-ping" />
          <text x={NODES[0][0] - 14} y={NODES[0][1] + 26} fill="rgba(239,68,68,0.45)" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">SRC</text>
          <text x={NODES[14][0] - 14} y={NODES[14][1] + 26} fill="rgba(239,68,68,0.45)" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">DST</text>
        </motion.g>

        {/* Survey crosshairs */}
        {[[260, 420], [900, 90], [1240, 520], [700, 820]].map(([x, y], i) => (
          <g key={i} stroke="rgba(236,235,233,0.14)">
            <line x1={x - 8} y1={y} x2={x + 8} y2={y} />
            <line x1={x} y1={y - 8} x2={x} y2={y + 8} />
          </g>
        ))}
      </svg>
    </div>
  );
};
