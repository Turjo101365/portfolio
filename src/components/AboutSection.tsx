import React, { useEffect, useState } from 'react';
import { GraduationCap, Briefcase, Calculator, Lock, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { SectionHeading } from './fx/SectionHeading';
import { Stagger, StaggerItem } from './fx/Reveal';

const principles = [
  {
    icon: Calculator,
    title: 'Never let an LLM do raw math',
    body: 'Use language models for semantic parsing; delegate numerical calculations to verified solvers (LP, solvers, deterministic calculators).',
    grad: 'from-red-500 to-rose-600',
  },
  {
    icon: Lock,
    title: 'Pessimistic safety under load',
    body: 'Assume network concurrency will collide. Lock rows explicitly and validate bounds with database constraints, not just client validation.',
    grad: 'from-orange-500 to-red-600',
  },
  {
    icon: ShieldCheck,
    title: 'On-device privacy by default',
    body: 'Compile vision models to WASM and run local Ollama endpoints to minimize cloud latency and protect sensitive telemetry.',
    grad: 'from-rose-500 to-red-800',
  },
];

const card =
  'group relative h-full overflow-hidden rounded-3xl border border-rule bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-red-200 hover:shadow-[0_28px_60px_-28px_rgba(127,29,29,0.45)] sm:p-7';

const DhakaClock: React.FC = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', ...o }).format(now);
  return (
    <>
      <p className="font-display text-4xl font-bold tabular-nums tracking-tight text-white">
        {fmt({ hour: '2-digit', minute: '2-digit', hour12: false })}
        <span className="animate-pulse text-red-400">:</span>
        <span className="text-2xl text-white/60">{fmt({ second: '2-digit' }).padStart(2, '0')}</span>
      </p>
      <p className="mt-1 font-mono text-xs text-red-200/70">{fmt({ weekday: 'long', day: 'numeric', month: 'short' })} · BST</p>
    </>
  );
};

/** Bento-grid "about" section. */
export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative border-t border-rule py-16 sm:py-24">
      <SectionHeading
        index="06"
        title="Engineering approach"
        color="#B91C1C"
        className="mb-12"
        aside={<p className="label text-ink-3">Background & Architectural Philosophy</p>}
      />

      <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Story */}
        <StaggerItem className="md:col-span-2 lg:col-span-3 lg:row-span-2">
          <div className={`${card} space-y-5 text-base leading-relaxed text-ink-2`}>
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-10 select-none font-display text-[12rem] leading-none text-red-100 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110">
              &rdquo;
            </span>
            <p className="relative font-display text-2xl font-medium leading-snug text-ink">
              I am a Computer Science and Engineering student at Ahsanullah University of Science and Technology (AUST), focused on engineering backend systems and intelligent architectures that withstand real-world constraints.
            </p>
            <p className="relative">
              My engineering philosophy centers on <strong className="text-ink">separation of concerns and deterministic verification</strong>. When building systems that incorporate Large Language Models, I deliberately isolate probabilistic text generation from numerical, mission-critical calculations. Whether translating colloquial campus directives into exact HiGHS linear programs in <em>GridWise</em>, or scoring student exams with multi-model disagreement detection in <em>AcadIQ</em>, I ensure the machine can always explain and verify its output.
            </p>
            <p className="relative">
              On the backend, I value data integrity above all. Concurrency bugs and double-bookings destroy trust; in <em>MELA</em>, I enforced explicit SQL Server row-level locking (<code className="rounded border border-rule bg-paper px-1.5 py-0.5 font-mono text-xs">UPDLOCK, ROWLOCK</code>) and triggers to guarantee transactional atomicity under peak loads. In <em>Goli Transit</em>, I focused on high-density hyper-local urban routing through dynamic graph penalty algorithms.
            </p>
          </div>
        </StaggerItem>

        {/* Local time */}
        <StaggerItem>
          <div className="group relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#2b0a0c] via-[#3d1114] to-[#7f1d1d] p-6 text-white shadow-lg shadow-red-950/30 sm:p-7">
            <div aria-hidden="true" className="blob absolute -right-10 -top-10 h-40 w-40 rounded-full bg-red-500/30 blur-2xl" />
            <p className="label relative flex items-center gap-2 text-red-200/80">
              <Clock className="h-3.5 w-3.5" /> Local time
            </p>
            <div className="relative mt-4">
              <DhakaClock />
            </div>
            <p className="relative mt-5 flex items-center gap-1.5 text-sm text-white/80">
              <MapPin className="h-4 w-4 text-red-400" /> Dhaka, Bangladesh
            </p>
          </div>
        </StaggerItem>

        {/* Education */}
        <StaggerItem>
          <div className={card}>
            <GraduationCap className="h-11 w-11 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 p-2.5 text-white shadow-lg shadow-red-900/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
            <h4 className="mt-4 font-display text-lg font-bold text-ink">Education</h4>
            <p className="mt-1 text-sm font-medium text-ink-2">B.Sc. in Computer Science & Engineering</p>
            <p className="mt-1 font-mono text-xs text-ink-3">Ahsanullah University of Science & Technology (AUST)</p>
          </div>
        </StaggerItem>

        {/* Principles */}
        {principles.map((p) => (
          <StaggerItem key={p.title}>
            <div className={card}>
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${p.grad} transition-transform duration-500 group-hover:scale-x-100`} />
              <p.icon className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${p.grad} p-2.5 text-white shadow-lg shadow-red-900/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`} />
              <p className="mt-4 font-display text-lg font-bold leading-snug text-ink">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-3">{p.body}</p>
            </div>
          </StaggerItem>
        ))}

        {/* Roles */}
        <StaggerItem>
          <div className={card}>
            <Briefcase className="h-11 w-11 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 p-2.5 text-white shadow-lg shadow-red-900/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
            <h4 className="mt-4 font-display text-lg font-bold text-ink">Active Roles</h4>
            <p className="mt-1 text-sm font-medium text-ink-2">Full-Stack & AI Systems Engineering</p>
            <p className="mt-1 font-mono text-xs text-ink-3">Backend Architecture · Model Quantization · Optimization</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 font-mono text-xs text-red-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
              </span>
              Open for Engineering Roles
            </p>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
