import React, { useEffect, useRef, useState } from 'react';

const SRC = '/turjo.jpg';

/** Soft mask that keeps the subject (head + shoulders) and fades the busy background. */
const subjectWeight = (x: number, y: number) => {
  // x, y in 0..1 of the square crop
  const hx = (x - 0.5) / 0.215;
  const hy = (y - 0.37) / 0.27;
  const head = 1 - Math.min(1, Math.max(0, Math.sqrt(hx * hx + hy * hy) - 0.85) / 0.35);
  let body = 0;
  if (y > 0.55) {
    const half = 0.2 + (y - 0.55) * 0.75;
    const d = Math.abs(x - 0.5) - half;
    body = 1 - Math.min(1, Math.max(0, d) / 0.08);
  }
  return Math.max(head, body);
};

/**
 * Halftone portrait: the photo is re-drawn as a dot grid (light dots on dark,
 * reds kept as accent), clipped to a circle. Dots assemble on load, breathe
 * gently, and swell around the cursor. Hovering reveals the real photo.
 */
export const HalftoneOrb: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [reveal, setReveal] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let size = 0;
    let raf = 0;
    let t = 0;
    let data: Uint8ClampedArray | null = null;
    const N = 100; // sample grid
    const mouse = { x: -1, y: -1 };
    const start = performance.now();

    const img = new Image();
    img.src = SRC;
    img.onload = () => {
      const off = document.createElement('canvas');
      off.width = N;
      off.height = N;
      const o = off.getContext('2d', { willReadFrequently: true });
      if (!o) return;
      o.filter = "contrast(1.35) brightness(1.05)";
      o.drawImage(img, 0, 0, N, N);
      data = o.getImageData(0, 0, N, N).data;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = rect.width;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      t += 1;
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#1a1918';
      ctx.fillRect(0, 0, size, size);

      if (data) {
        const step = size / N;
        const appear = reduce ? 1 : Math.min(1, (now - start - 1800) / 1400);
        for (let j = 0; j < N; j++) {
          for (let i = 0; i < N; i++) {
            const k = (j * N + i) * 4;
            const r = data[k];
            const g = data[k + 1];
            const b = data[k + 2];
            const u = (i + 0.5) / N;
            const v = (j + 0.5) / N;
            const w = subjectWeight(u, v);
            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            // assemble from the centre outward
            const dc = Math.hypot(u - 0.5, v - 0.45);
            const a = Math.max(0, Math.min(1, appear * 1.6 - dc * 1.4));
            if (a <= 0) continue;
            const breathe = reduce ? 0 : Math.sin(u * 7 + v * 5 + t * 0.03) * 0.06;
            let rad = (step / 2) * (0.1 + Math.pow(lum, 0.95) * (0.35 + w * 0.75) + breathe) * a;
            const near = mouse.x >= 0 ? Math.exp(-((u - mouse.x) ** 2 + (v - mouse.y) ** 2) / 0.006) : 0;
            rad *= 1 + near * 0.6;
            const reddish = v > 0.56 && r > g * 1.7 && r > b * 1.25 && r > 70;
            const alpha = (0.12 + w * 0.88) * a;
            ctx.fillStyle =
              reddish || near > 0.4
                ? `rgba(239,${68 + (1 - w) * 60},${68 + (1 - w) * 60},${Math.min(1, alpha + near * 0.4)})`
                : `rgba(236,235,233,${alpha})`;
            ctx.beginPath();
            ctx.arc((i + 0.5) * step, (j + 0.5) * step, Math.max(0.3, rad), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rr = canvas.getBoundingClientRect();
      const x = (e.clientX - rr.left) / rr.width;
      const y = (e.clientY - rr.top) / rr.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) {
        mouse.x = -1;
        mouse.y = -1;
      } else {
        mouse.x = x;
        mouse.y = y;
      }
    };

    resize();
    raf = requestAnimationFrame(draw);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      className={`group relative aspect-square w-full overflow-hidden ${className}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setReveal(true)}
      onPointerLeave={() => setReveal(false)}
      onClick={() => setReveal((v) => !v)}
    >
      <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <img
        src={SRC}
        alt="Portrait of Tanmoy Chowdhury Turjo"
        className={`absolute inset-0 h-full w-full rounded-full object-cover transition-all duration-700 ${
          reveal ? 'scale-100 opacity-100 grayscale-0' : 'scale-105 opacity-0 grayscale'
        }`}
        loading="eager"
      />
    </div>
  );
};
