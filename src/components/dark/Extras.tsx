import React, { useEffect, useRef, useState } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * A frosted band along the bottom of the viewport: whatever scrolls under it softens and fades,
 * so the screen ends in glass instead of a hard edge. It steps aside near the end of the page.
 */
export const GlassEdge: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const left = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      const vh = window.innerHeight;
      const covered = Array.from(document.querySelectorAll('[data-glass-off]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < vh - 60 && r.bottom > vh;
      });
      setHidden(left < 260 || covered);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 h-20 transition-opacity duration-700 [-webkit-mask-image:linear-gradient(to_top,black_30%,transparent)] [mask-image:linear-gradient(to_top,black_30%,transparent)] md:h-28 [@media(pointer:fine)]:backdrop-blur-md ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
    </div>
  );
};

/**
 * A canvas of fine dots that lives a little: a soft diagonal band of light sweeps across on a slow
 * loop, each dot twinkles on its own beat, and the field drifts with the page as you scroll.
 * Runs only while on screen; a single still frame with reduced motion.
 */
const EMBER_DOT: [number, number, number] = [248, 113, 113];

export const DotField: React.FC<{ gap?: number; className?: string; color?: [number, number, number] }> = ({
  gap = 18,
  className = '',
  color = EMBER_DOT,
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const hash = (x: number, y: number) => {
      const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    const STEPS = 6;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const drift = (window.scrollY * 0.06) % gap;
      const sweep = ((t / 9000) % 1.6) - 0.3; // band position across the diagonal, 0..1 on screen
      const buckets: number[][] = Array.from({ length: STEPS }, () => []);
      for (let y = -gap; y < h + gap; y += gap) {
        for (let x = 0; x < w + gap; x += gap) {
          const yy = y - drift;
          const n = hash(x, y);
          const twinkle = 0.5 + 0.5 * Math.sin(t / (900 + n * 1600) + n * 40);
          const d = (x / w + yy / h) / 2 - sweep;
          const band = Math.exp(-(d * d) / 0.006);
          const a = Math.min(1, 0.18 + twinkle * 0.22 + band * 0.9 * (0.5 + n * 0.5));
          buckets[Math.min(STEPS - 1, Math.floor(a * STEPS))].push(x, yy);
        }
      }
      buckets.forEach((pts, i) => {
        if (!pts.length) return;
        ctx.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${((i + 0.5) / STEPS) * 0.9})`;
        ctx.beginPath();
        for (let k = 0; k < pts.length; k += 2) ctx.rect(pts[k], pts[k + 1], 1.7, 1.7);
        ctx.fill();
      });
    };
    const loop = (t: number) => {
      draw(t);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    size();
    draw(2400);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !reduced();
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(cv);
    const ro = new ResizeObserver(() => {
      size();
      draw(performance.now());
    });
    ro.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [gap, color]);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full [-webkit-mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)] ${className}`}
    />
  );
};

/** Pointer handler that feeds a card's spotlight position (mouse only). */
export const spotMove = (e: React.PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--sx', `${e.clientX - r.left}px`);
  el.style.setProperty('--sy', `${e.clientY - r.top}px`);
};

/**
 * A soft light and a lit edge that follow the pointer inside a card. Put it inside a card that has
 * the `group/spot` class and `onPointerMove={spotMove}`.
 */
export const SpotLayers: React.FC<{ size?: number }> = ({ size = 340 }) => (
  <>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      style={{ background: `radial-gradient(${size}px circle at var(--sx, 50%) var(--sy, 50%), rgba(239,68,68,0.13), transparent 70%)` }}
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      style={{
        padding: 1,
        background: `radial-gradient(${Math.round(size * 0.7)}px circle at var(--sx, 50%) var(--sy, 50%), rgba(248,113,113,0.75), transparent 70%)`,
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    />
  </>
);

/**
 * Turns a card into the front of a folder: a tab and two sheets of paper stick up above its top
 * edge, and the sheets lift a little when the card (`group/folder`) is hovered. Drawn only above it.
 */
export const FolderTop: React.FC = () => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-full h-6 md:h-7">
    <span className="absolute bottom-0 left-0 h-[62%] w-[34%] max-w-[180px] rounded-t-xl border border-b-0 border-line bg-night-2" />
    <span className="absolute bottom-0 left-[22%] right-[8%] h-[80%] origin-bottom-right rotate-[1.2deg] rounded-t-md border border-b-0 border-line bg-night-3 transition-transform duration-500 ease-out group-hover/folder:-translate-y-1" />
    <span
      className="absolute bottom-0 left-[26%] right-[13%] h-full origin-bottom-left -rotate-[0.6deg] rounded-t-md border border-b-0 border-line-strong bg-[#1c1c1f] transition-transform duration-500 ease-out group-hover/folder:-translate-y-2"
      style={{
        backgroundImage: 'linear-gradient(rgba(239,68,68,0.75), rgba(239,68,68,0.75)), linear-gradient(rgba(255,255,255,0.14), rgba(255,255,255,0.14))',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '7% 42%, 7% 72%',
        backgroundSize: '14% 2px, 44% 2px',
      }}
    />
  </span>
);

/**
 * Slot-machine figure: the digits flicker through random values once it scrolls into view, then
 * lock onto the real number from left to right. Letters and punctuation never move.
 */
export const DigitScramble: React.FC<{ value: string; className?: string }> = ({ value, className }) => {
  const [out, setOut] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !/\d/.test(value)) return;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const dur = 900;
      const digits = value.split('').filter((c) => /\d/.test(c)).length;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        let seen = 0;
        setOut(
          value
            .split('')
            .map((c) => {
              if (!/\d/.test(c)) return c;
              const lock = seen++ / digits < p * 1.15 - 0.15;
              return lock ? c : String((Math.random() * 10) | 0);
            })
            .join(''),
        );
        if (p < 1) raf = requestAnimationFrame(tick);
        else setOut(value);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`} aria-label={value}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
};
