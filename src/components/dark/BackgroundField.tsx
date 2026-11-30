import React, { useEffect, useRef } from 'react';

interface Packet {
  horizontal: boolean;
  line: number; // grid line index
  pos: number; // px along the line
  speed: number;
  len: number;
}

/**
 * Page-wide animated backdrop (fixed, behind content):
 *  - a faint dot grid that breathes in slow diagonal waves,
 *  - dots that light up and gently push away around the cursor,
 *  - red "data packets" that travel along grid lines with fading trails,
 *  - two slow drifting ember glows.
 * Pauses when the tab is hidden; static for reduced-motion users.
 */
export const BackgroundField: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const GAP = 34;

    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    let packets: Packet[] = [];
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const spawn = (): Packet => {
      const horizontal = Math.random() < 0.5;
      const lines = Math.floor((horizontal ? h : w) / GAP);
      const dir = Math.random() < 0.5 ? 1 : -1;
      const span = horizontal ? w : h;
      return {
        horizontal,
        line: 1 + Math.floor(Math.random() * Math.max(1, lines - 1)),
        pos: dir > 0 ? -60 : span + 60,
        speed: dir * (0.6 + Math.random() * 1.4),
        len: 40 + Math.random() * 90,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(4, Math.round((w * h) / 90000));
      packets = Array.from({ length: count }, () => {
        const p = spawn();
        p.pos = Math.random() * (p.horizontal ? w : h);
        return p;
      });
    };

    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);

      // drifting glows
      const glows: [number, number, number][] = [
        [w * (0.2 + 0.08 * Math.sin(t * 0.0021)), h * (0.25 + 0.1 * Math.cos(t * 0.0017)), Math.max(w, h) * 0.45],
        [w * (0.85 + 0.06 * Math.cos(t * 0.0019)), h * (0.8 + 0.08 * Math.sin(t * 0.0023)), Math.max(w, h) * 0.4],
      ];
      for (const [gx, gy, gr] of glows) {
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        g.addColorStop(0, 'rgba(239,68,68,0.07)');
        g.addColorStop(1, 'rgba(239,68,68,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // ease the cursor
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;

      // dot grid
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const wave = 0.5 + 0.5 * Math.sin(x * 0.006 + y * 0.004 - t * 0.012);
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.hypot(dx, dy);
          const near = d < 180 ? 1 - d / 180 : 0;
          const push = near * 6;
          const px = x + (d > 0 ? (dx / d) * push : 0);
          const py = y + (d > 0 ? (dy / d) * push : 0);
          const a = 0.09 + wave * 0.1 + near * 0.55;
          ctx.fillStyle = near > 0.35 ? `rgba(239,68,68,${a})` : `rgba(236,235,233,${a})`;
          ctx.beginPath();
          ctx.arc(px, py, 0.9 + near * 1.4 + wave * 0.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // packets travelling along grid lines
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        p.pos += p.speed;
        const span = p.horizontal ? w : h;
        if (p.pos < -200 || p.pos > span + 200) {
          packets[i] = spawn();
          continue;
        }
        const fixed = p.line * GAP + GAP / 2 - GAP / 2;
        const head = p.pos;
        const tail = p.pos - Math.sign(p.speed) * p.len;
        const [x1, y1, x2, y2] = p.horizontal ? [tail, fixed, head, fixed] : [fixed, tail, fixed, head];
        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, 'rgba(239,68,68,0)');
        grad.addColorStop(1, 'rgba(239,68,68,0.55)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(248,113,113,0.9)';
        ctx.beginPath();
        ctx.arc(x2, y2, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      if (mouse.x < -1000) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
};
