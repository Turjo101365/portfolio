import React, { useEffect, useRef } from 'react';

/**
 * Circular halftone "portrait": a dot grid whose dot sizes follow an animated
 * field of drifting graph nodes, clipped to a circle. Reacts to the cursor.
 */
export const HalftoneOrb: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let size = 0;
    let dpr = 1;
    let raf = 0;
    let t = 0;
    const mouse = { x: 0.5, y: 0.5, on: false };
    const nodes = Array.from({ length: 7 }, (_, i) => ({
      a: (i / 7) * Math.PI * 2,
      r: 0.18 + (i % 3) * 0.1,
      s: 0.004 + (i % 4) * 0.0015,
      w: 0.08 + (i % 3) * 0.03,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = rect.width;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const field = (x: number, y: number) => {
      // x,y in 0..1
      let v = 0;
      for (const n of nodes) {
        const nx = 0.5 + Math.cos(n.a + t * n.s * 60) * n.r;
        const ny = 0.5 + Math.sin(n.a * 1.3 + t * n.s * 45) * n.r;
        const d = Math.hypot(x - nx, y - ny);
        v += Math.exp(-(d * d) / (2 * n.w * n.w));
      }
      // gentle rotating wave so the whole disc breathes
      const wave = 0.5 + 0.5 * Math.sin((x * 6 + y * 4) + t * 0.02);
      v = v * 0.5 + wave * 0.2;
      if (mouse.on) {
        const d = Math.hypot(x - mouse.x, y - mouse.y);
        v += Math.exp(-(d * d) / 0.006) * 0.9;
      }
      return Math.min(1, v);
    };

    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#1a1918';
      ctx.fillRect(0, 0, size, size);

      const step = Math.max(5, size / 46);
      for (let y = step / 2; y < size; y += step) {
        for (let x = step / 2; x < size; x += step) {
          const v = field(x / size, y / size);
          const r = (step / 2) * (0.12 + v * 0.95);
          const hot = Math.max(0, (v - 0.62) / 0.38);
          ctx.fillStyle = hot > 0 ? `rgba(${236 + (239 - 236) * hot},${235 - 167 * hot},${233 - 165 * hot},${0.5 + hot * 0.5})` : `rgba(236,235,233,${0.16 + v * 0.6})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width;
      mouse.y = (e.clientY - r.top) / r.height;
      mouse.on = mouse.x > -0.2 && mouse.x < 1.2 && mouse.y > -0.2 && mouse.y < 1.2;
    };

    resize();
    draw();
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !reduce) raf = requestAnimationFrame(draw);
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

  return <canvas ref={ref} aria-hidden="true" className={`aspect-square w-full ${className}`} />;
};
