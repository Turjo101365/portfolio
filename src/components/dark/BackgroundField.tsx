import React, { useEffect, useRef } from 'react';

const GAP = 34;

interface Packet {
  x: number; // current head position (px, screen space, before scroll offset)
  y: number;
  dx: number; // unit direction (-1/0/1)
  dy: number;
  speed: number;
  trail: { x: number; y: number }[];
  turnsLeft: number;
  nextTurn: number; // px until next possible turn
}

interface Ring {
  x: number;
  y: number;
  r: number;
  max: number;
  life: number; // 1 → 0
  strong: boolean;
}

/**
 * Page-wide animated backdrop (fixed, behind content):
 *  - dot grid breathing in slow diagonal waves, with gentle scroll parallax
 *  - cursor halo: nearby dots glow red, get pushed away and are linked to the pointer
 *  - red "data packets" routing along grid lines, turning at nodes (ping rings on turns)
 *  - click / tap → shockwave ripple that lights the grid as it passes
 *  - slow drifting ember glows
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

    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    let packets: Packet[] = [];
    const rings: Ring[] = [];
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let scrollY = window.scrollY;
    let lastScroll = scrollY;
    let velocity = 0;

    const snap = (v: number) => Math.round((v - GAP / 2) / GAP) * GAP + GAP / 2;

    const spawn = (): Packet => {
      const horizontal = Math.random() < 0.5;
      const dir = Math.random() < 0.5 ? 1 : -1;
      const x = horizontal ? (dir > 0 ? -20 : w + 20) : snap(Math.random() * w);
      const y = horizontal ? snap(Math.random() * h) : dir > 0 ? -20 : h + 20;
      return {
        x,
        y,
        dx: horizontal ? dir : 0,
        dy: horizontal ? 0 : dir,
        speed: 1 + Math.random() * 1.6,
        trail: [],
        turnsLeft: 1 + Math.floor(Math.random() * 4),
        nextTurn: GAP * (3 + Math.floor(Math.random() * 8)),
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
      const count = Math.max(5, Math.round((w * h) / 85000));
      packets = Array.from({ length: count }, () => {
        const p = spawn();
        // scatter initial packets across the screen
        p.x = snap(Math.random() * w);
        p.y = snap(Math.random() * h);
        return p;
      });
    };

    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);

      // scroll parallax + velocity (used to speed up the wave)
      velocity += (scrollY - lastScroll - velocity) * 0.1;
      lastScroll = scrollY;
      const offY = -((scrollY * 0.15) % GAP);
      const energy = Math.min(1, Math.abs(velocity) / 40);

      // drifting glows
      const glows: [number, number, number][] = [
        [w * (0.2 + 0.08 * Math.sin(t * 0.0021)), h * (0.25 + 0.1 * Math.cos(t * 0.0017)), Math.max(w, h) * 0.45],
        [w * (0.85 + 0.06 * Math.cos(t * 0.0019)), h * (0.8 + 0.08 * Math.sin(t * 0.0023)), Math.max(w, h) * 0.4],
      ];
      for (const [gx, gy, gr] of glows) {
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        g.addColorStop(0, `rgba(239,68,68,${0.07 + energy * 0.04})`);
        g.addColorStop(1, 'rgba(239,68,68,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      mouse.x += (mouse.tx - mouse.x) * 0.14;
      mouse.y += (mouse.ty - mouse.y) * 0.14;

      // rings age
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.r += r.strong ? 6 : 1.4;
        r.life = 1 - r.r / r.max;
        if (r.life <= 0) rings.splice(i, 1);
      }

      // dot grid
      const linked: [number, number, number][] = [];
      for (let y = GAP / 2 + offY; y < h + GAP; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const wave = 0.5 + 0.5 * Math.sin(x * 0.006 + y * 0.004 - t * (0.012 + energy * 0.05));
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.hypot(dx, dy);
          const near = d < 190 ? 1 - d / 190 : 0;
          let ringBoost = 0;
          for (const r of rings) {
            const rd = Math.abs(Math.hypot(x - r.x, y - r.y) - r.r);
            if (rd < 26) ringBoost = Math.max(ringBoost, (1 - rd / 26) * r.life * (r.strong ? 1 : 0.6));
          }
          const push = near * 7 + ringBoost * 4;
          const px = x + (d > 0 ? (dx / d) * push : 0);
          const py = y + (d > 0 ? (dy / d) * push : 0);
          const a = 0.09 + wave * 0.1 + near * 0.55 + ringBoost * 0.7;
          const hot = near > 0.35 || ringBoost > 0.25;
          ctx.fillStyle = hot ? `rgba(239,68,68,${Math.min(1, a)})` : `rgba(236,235,233,${a})`;
          ctx.beginPath();
          ctx.arc(px, py, 0.9 + near * 1.5 + ringBoost * 1.6 + wave * 0.25, 0, Math.PI * 2);
          ctx.fill();
          if (near > 0.45) linked.push([px, py, near]);
        }
      }

      // constellation: link cursor to the closest dots
      linked.sort((a, b) => b[2] - a[2]);
      for (const [lx, ly, n] of linked.slice(0, 7)) {
        ctx.strokeStyle = `rgba(239,68,68,${(n - 0.45) * 0.9})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(mouse.x, mouse.y);
        ctx.lineTo(lx, ly);
        ctx.stroke();
      }

      // packets routing along the grid
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        p.x += p.dx * p.speed * (1 + energy * 2);
        p.y += p.dy * p.speed * (1 + energy * 2);
        p.nextTurn -= p.speed;
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 46) p.trail.shift();

        if (p.nextTurn <= 0 && p.turnsLeft > 0) {
          // snap to the node and turn 90°
          p.x = snap(p.x);
          p.y = snap(p.y);
          const left = Math.random() < 0.5;
          [p.dx, p.dy] = left ? [-p.dy, p.dx] : [p.dy, -p.dx];
          p.turnsLeft -= 1;
          p.nextTurn = GAP * (3 + Math.floor(Math.random() * 8));
          rings.push({ x: p.x, y: p.y + offY, r: 2, max: 26, life: 1, strong: false });
        }

        if (p.x < -80 || p.x > w + 80 || p.y < -80 || p.y > h + 80) {
          packets[i] = spawn();
          continue;
        }

        // trail
        for (let k = 1; k < p.trail.length; k++) {
          const a = p.trail[k - 1];
          const b = p.trail[k];
          if (Math.abs(a.x - b.x) > GAP || Math.abs(a.y - b.y) > GAP) continue;
          ctx.strokeStyle = `rgba(239,68,68,${(k / p.trail.length) * 0.6})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y + offY);
          ctx.lineTo(b.x, b.y + offY);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255,180,180,0.95)';
        ctx.shadowColor = 'rgba(239,68,68,0.9)';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y + offY, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // ring outlines
      for (const r of rings) {
        ctx.strokeStyle = `rgba(239,68,68,${r.life * (r.strong ? 0.35 : 0.5)})`;
        ctx.lineWidth = r.strong ? 1.2 : 0.8;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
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
    const onDown = (e: PointerEvent) => {
      if (reduce) return;
      rings.push({ x: e.clientX, y: e.clientY, r: 4, max: Math.max(w, h) * 0.6, life: 1, strong: true });
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
};
