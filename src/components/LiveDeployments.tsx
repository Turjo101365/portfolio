import React from 'react';
import { ArrowUpRight, Activity, Server } from 'lucide-react';
import { deployments } from '../data/deployments';
import { SectionHeading } from './fx/SectionHeading';
import { Stagger, StaggerItem } from './fx/Reveal';
import { TiltCard } from './fx/TiltCard';

/** Dark, full-bleed "live apps" band with glowing glass cards. */
export const LiveDeployments: React.FC = () => {
  return (
    <section id="deployments" className="relative py-20 sm:py-28">
      {/* full-bleed dark backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#140607]">
        <div className="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_20%_0%,rgba(220,38,38,0.28),transparent_60%),radial-gradient(50rem_30rem_at_90%_100%,rgba(225,29,72,0.22),transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />
        <div className="blob absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-red-600/25 blur-3xl" />
        <div className="blob blob-2 absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl" />
      </div>

      <div className="relative">
        <SectionHeading
          index="02"
          title="Open it yourself"
          color="#F87171"
          tone="dark"
          className="mb-12"
          aside={
            <p className="label flex items-center gap-2 text-red-200/70">
              <span className="radar relative h-2 w-2 rounded-full bg-red-500 text-red-500" />
              {deployments.length} live production deployments
            </p>
          }
        />

        <Stagger as="ul" className="grid gap-5 sm:grid-cols-2">
          {deployments.map((item, i) => (
            <StaggerItem as="li" key={item.id}>
              <TiltCard max={6} glow="rgba(248,113,113,0.18)" className="bg-white/10" surface="bg-[#1d0a0c]/90 backdrop-blur">
                <a href={item.url} target="_blank" rel="noreferrer" className="group relative z-10 block h-full p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-lg shadow-red-900/50 transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                        <Server className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-display text-xl font-bold leading-snug text-white">{item.title}</p>
                        <p className="mt-0.5 font-mono text-xs text-red-200/60">{item.platform}</p>
                      </div>
                    </div>
                    <span className="label flex shrink-0 items-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-2.5 py-1 text-[10px] text-red-200">
                      <span className="radar relative h-1.5 w-1.5 rounded-full bg-red-400 text-red-400" />
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-white/70">{item.description}</p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-white/50">
                    <span className="flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5 text-red-400" />
                      {item.latency}
                      <span className="ml-2 flex h-3 items-end gap-[2px]">
                        {[0, 1, 2, 3, 4].map((b) => (
                          <span
                            key={b}
                            className="w-[3px] animate-pulse rounded-full bg-red-400/80"
                            style={{ height: `${30 + ((b * 37 + i * 13) % 70)}%`, animationDelay: `${b * 0.15}s` }}
                          />
                        ))}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-red-300 transition-all group-hover:gap-2 group-hover:text-white">
                      Launch app
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                </a>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};
