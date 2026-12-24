import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layers, Sparkles, Code2, Search, Plus as PlusIcon, Minus, Pause, Play } from 'lucide-react';
import { Section } from './Section';
import { tr } from '../../i18n';

interface Discipline {
  title: string;
  hint: string;
  icon: React.FC<{ className?: string }>;
  verb: string;
  nodes: [string, string, string, string];
  practices: { name: string; body: string }[];
}

export const disciplines: Discipline[] = [
  {
    title: tr('Full-Stack Systems'),
    hint: tr('Ship the whole product'),
    icon: Layers,
    verb: tr('Ship the product'),
    nodes: [tr('Interface'), tr('API'), tr('Database'), tr('Cache')],
    practices: [
      { name: tr('High-concurrency backends'), body: tr('Node.js, ASP.NET Core and FastAPI services with explicit row-level locking and transactional safety.') },
      { name: tr('Data & storage'), body: tr('SQL Server, MySQL, PostgreSQL, Redis and Prisma — schemas, stored procedures and caching.') },
      { name: tr('Interfaces & 3D'), body: tr('React, Tailwind and Three.js interfaces, dashboards and real-time simulations.') },
      { name: tr('Delivery & DevOps'), body: tr('Docker, GitHub Actions and xUnit CI, deployed on Vercel, Render and IIS.') },
    ],
  },
  {
    title: tr('AI & LLM Systems'),
    hint: tr('Make intelligence verifiable'),
    icon: Sparkles,
    verb: tr('Verify the model'),
    nodes: [tr('Parse'), tr('Retrieve'), tr('Judge'), tr('Guard')],
    practices: [
      { name: tr('Multi-LLM evaluation'), body: tr('Jury pipelines that cross-check Qwen2.5, Phi3.5 and Mistral to flag scoring discrepancies.') },
      { name: tr('RAG pipelines'), body: tr('Zero-cloud Ollama retrieval over PDFs, and a policy knowledge base with grounded answers.') },
      { name: tr('Computer vision'), body: tr('Fine-tuned YOLOv8n ingredient detection with open-vocabulary YOLO-World fallback, running on CPU.') },
      { name: tr('On-device AI'), body: tr('Local Ollama endpoints that keep sensitive data and telemetry off the cloud.') },
    ],
  },
  {
    title: tr('Optimization & Algorithms'),
    hint: tr('Let solvers do the math'),
    icon: Code2,
    verb: tr('Solve it exactly'),
    nodes: [tr('Model'), tr('Constrain'), tr('Solve'), tr('Verify')],
    practices: [
      { name: tr('Linear programming'), body: tr('24-hour microgrid schedules solved exactly with the SciPy HiGHS solver.') },
      { name: tr('Graph routing'), body: tr('Dijkstra / A* with mode-switch penalties across multi-modal city networks.') },
      { name: tr('Deterministic guardrails'), body: tr('Strict validation between LLM output and numerical solvers — never let an LLM do raw math.') },
      { name: tr('Simulation'), body: tr('Real-time disruption rerouting and 3D transit corridor simulations.') },
    ],
  },
  {
    title: tr('Research'),
    hint: tr('Ask better questions'),
    icon: Search,
    verb: tr('Measure honestly'),
    nodes: [tr('Hypothesis'), tr('Measure'), tr('Compare'), tr('Report')],
    practices: [
      { name: tr('Quantization study'), body: tr('FP16 / INT8 / NF4 across five South Asian languages on parallel BELEBELE items.') },
      { name: tr('Statistical rigor'), body: tr('Pre-registered hypotheses, exact McNemar tests, Wilson intervals and bootstrap CIs.') },
      { name: tr('Cross-site robustness'), body: tr('Behaviour-based, domain-invariant detection evaluated leave-one-domain-out.') },
      { name: tr('Responsible AI'), body: tr('No facial recognition, no gender classification — human-in-the-loop by default.') },
    ],
  },
];

const DURATION = 6000;

/** Node diagram: centre card + four labelled nodes on dashed links. */
const Diagram: React.FC<{ d: Discipline; activeNode: number }> = ({ d, activeNode }) => {
  const pos = [
    { x: 22, y: 26 },
    { x: 78, y: 26 },
    { x: 22, y: 78 },
    { x: 78, y: 78 },
  ];
  return (
    <div className="relative aspect-[4/3] w-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {pos.map((p, i) => (
          <line
            key={i}
            x1="50"
            y1="52"
            x2={p.x}
            y2={p.y}
            stroke={i === activeNode ? '#ef4444' : '#3a3734'}
            strokeWidth="0.4"
            strokeDasharray="1.5 1.5"
            vectorEffect="non-scaling-stroke"
            className="dash-flow"
          />
        ))}
      </svg>
      {/* centre */}
      <div className="absolute left-1/2 top-[52%] flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 flex-col border border-line-strong bg-night-2 p-2">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1 w-1 rounded-full bg-fog-3" />
          ))}
        </div>
        <div className="mt-2 flex flex-1 gap-2">
          <span className="w-1/3 bg-ember/30" />
          <span className="flex flex-1 flex-col justify-center gap-1.5">
            <span className="h-[3px] w-full bg-line-strong" />
            <span className="h-[3px] w-4/5 bg-line-strong" />
            <span className="h-[3px] w-3/5 bg-line-strong" />
          </span>
        </div>
      </div>
      {d.nodes.map((n, i) => (
        <div
          key={n}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
          style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}
        >
          <motion.span
            animate={{ scale: i === activeNode ? 1.15 : 1 }}
            className={`flex h-7 w-7 items-center justify-center border font-mono text-[10px] transition-colors duration-500 ${
              i === activeNode ? 'border-ember bg-ember text-white shadow-[0_0_18px_rgba(239,68,68,0.5)]' : 'border-line-strong bg-night text-fog-3'
            }`}
          >
            0{i + 1}
          </motion.span>
          <span className={`font-mono text-[10px] transition-colors ${i === activeNode ? 'text-fog' : 'text-fog-3'}`}>{n}</span>
        </div>
      ))}
    </div>
  );
};

export const Expertise: React.FC = () => {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => {
      setActive((a) => (a + 1) % disciplines.length);
      setOpen(0);
      setTick((t) => t + 1);
    }, DURATION);
    return () => clearTimeout(id);
  }, [active, paused, tick]);

  const select = (i: number) => {
    setActive(i);
    setOpen(0);
    setTick((t) => t + 1);
  };

  const d = disciplines[active];

  return (
    <Section
      id="expertise"
      grid="90% 12%"
      index="03"
      name={tr('Expertise')}
      title={tr('What I work across')}
      intro={tr('I like owning the full stack of a problem — from the interface people touch, down to the solver, the database lock or the model underneath it.')}
    >
      <div className="mb-16 border border-line">
        <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" /> {tr('Four disciplines. One connected practice.')}
          </span>
          <span className="hidden sm:inline">{tr('Choose a discipline ↘')}</span>
        </div>

        {/* tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {disciplines.map((x, i) => (
            <button
              key={x.title}
              onClick={() => select(i)}
              className={`group relative flex min-h-[150px] flex-col border-b border-line p-4 text-left transition-colors sm:p-5 ${
                i % 2 === 0 ? 'border-r' : 'lg:border-r'
              } ${i === 3 ? 'lg:border-r-0' : ''} ${i === active ? 'bg-night-3' : 'hover:bg-night-2'}`}
            >
              <span className="flex w-full justify-between font-mono text-[10px] text-fog-3">
                0{i + 1}
                <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </span>
              <x.icon className={`mt-4 h-5 w-5 transition-colors ${i === active ? 'text-ember' : 'text-fog-2'}`} />
              <span className="mt-3 font-tight text-base font-medium tracking-tight text-fog">{x.title}</span>
              <span className="mt-auto pt-4 text-xs text-fog-3">{x.hint}</span>
              {i === active && (
                <motion.span
                  key={`${tick}-${paused}`}
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ember"
                  initial={{ scaleX: paused ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: paused ? 0 : DURATION / 1000, ease: 'linear' }}
                />
              )}
            </button>
          ))}
        </div>

        {/* panel */}
        <div className="grid lg:grid-cols-2">
          <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
              <span>
                0{active + 1} / {d.title}
              </span>
              <span>[ + ]</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="mx-auto mt-4 max-w-md"
              >
                <Diagram d={d} activeNode={open} />
              </motion.div>
            </AnimatePresence>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">{tr('Follow a node. Explore a skill.')}</p>
          </div>

          <div className="p-5">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
              <span>{tr('Explore the practice')}</span>
              <span>/ 0{active + 1}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-4"
              >
                <ul className="border-t border-line">
                  {d.practices.map((p, i) => (
                    <li key={p.name} className="border-b border-line">
                      <button
                        onClick={() => setOpen(i)}
                        className={`flex w-full items-center gap-3 px-3 py-3 text-left text-sm transition-colors ${
                          open === i ? 'bg-night-3 text-ember-soft' : 'text-fog-2 hover:text-fog'
                        }`}
                      >
                        <span className="font-mono text-[10px] text-fog-3">0{i + 1}</span>
                        <span className="flex-1">{p.name}</span>
                        {open === i ? <Minus className="h-3.5 w-3.5" /> : <PlusIcon className="h-3.5 w-3.5" />}
                      </button>
                    </li>
                  ))}
                </ul>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={open}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6"
                  >
                    <p className="font-tight text-xl font-medium tracking-tight text-fog">{d.practices[open].name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-fog-2">{d.practices[open].body}</p>
                  </motion.div>
                </AnimatePresence>
                <a
                  href="#work"
                  className="mt-6 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-ember-soft transition-colors hover:text-ember"
                >
                  {tr('[ See what I\'ve built ↗ ]')}
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fog-3">
          <span>
            0{active + 1} / 0{disciplines.length} — {d.verb}
          </span>
          <span className="flex items-center gap-4">
            <button onClick={() => setPaused((p) => !p)} className="flex items-center gap-1 transition-colors hover:text-fog">
              {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {paused ? tr('Play motion') : tr('Pause motion')}
            </button>
            <button onClick={() => select((active + 1) % disciplines.length)} className="transition-colors hover:text-fog">
              {tr('Next →')}
            </button>
          </span>
        </div>
      </div>
    </Section>
  );
};
