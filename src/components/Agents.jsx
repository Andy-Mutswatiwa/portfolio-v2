import { useEffect, useRef } from 'react';
import { AGENT_COLORS, AGENT_COUNT, arrive, finish, getPhase, getSpeed, start, takeJob } from '../build/engine.js';

const DWELL = 0.55; // seconds an agent spends building one layer

// Agent cursors: they swarm while the page is scanned, then fly to each wireframe and build it.
export default function Agents() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Two loose flocks either side of the centre, like the opening of the reel.
    const agents = Array.from({ length: AGENT_COUNT }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      return {
        x: w / 2 + side * (80 + Math.random() * 60),
        y: h / 2 + (Math.random() - 0.5) * 80,
        vx: 0,
        vy: 0,
        color: AGENT_COLORS[i % AGENT_COLORS.length],
        flock: side,
        seed: Math.random(),
        job: null,
        fx: 0,
        fy: 0,
        dwell: 0,
        angle: -0.6,
      };
    });

    const drawArrow = (a, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(a.x, a.y);
      ctx.rotate(a.angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 15);
      ctx.lineTo(4, 11.5);
      ctx.lineTo(10.5, 10.5);
      ctx.closePath();
      ctx.fillStyle = a.color;
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.lineWidth = 1;
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      if (a.job && a.dwell > 0) {
        // Small progress ring while the agent works on its layer.
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = a.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(a.x + 14, a.y + 18, 5, -Math.PI / 2, -Math.PI / 2 + (a.dwell / DWELL) * Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    };

    const wander = (a, dt, phase, t) => {
      let hx;
      let hy;
      if (phase === 'scanning' || phase === 'idle') {
        hx = w / 2 + a.flock * (90 + Math.sin(t * 1.3 + a.seed * 6) * 50);
        hy = h / 2 + Math.cos(t * 1.1 + a.seed * 6) * 40;
      } else {
        hx = w * (0.5 + 0.38 * Math.sin(t * 0.21 + a.seed * 9));
        hy = h * (0.5 + 0.36 * Math.cos(t * 0.17 + a.seed * 7));
      }
      a.vx += ((hx - a.x) * 0.9 + (Math.random() - 0.5) * 260) * dt;
      a.vy += ((hy - a.y) * 0.9 + (Math.random() - 0.5) * 260) * dt;
      a.vx *= 0.94;
      a.vy *= 0.94;
      a.x += a.vx * dt;
      a.y += a.vy * dt;
    };

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;
      const phase = getPhase();
      const speed = getSpeed();
      ctx.clearRect(0, 0, w, h);

      agents.forEach((a) => {
        if (a.job && a.job.removed) a.job = null;
        if (!a.job) {
          const job = takeJob();
          if (job) {
            a.job = job;
            a.fx = 0.1 + Math.random() * 0.8;
            a.fy = 0.15 + Math.random() * 0.7;
            a.dwell = 0;
          }
        }

        if (a.job) {
          const r = a.job.el.getBoundingClientRect();
          const tx = r.left + a.fx * r.width;
          const ty = r.top + a.fy * Math.min(r.height, 400);
          const dx = tx - a.x;
          const dy = ty - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 3) {
            const step = Math.min(dist, (420 + dist * 5) * speed * dt);
            a.x += (dx / dist) * step;
            a.y += (dy / dist) * step;
            a.angle += (Math.atan2(dy, dx) - Math.PI * 0.32 - a.angle) * 0.2;
          } else {
            arrive(a.job);
            a.dwell += dt * speed;
            a.x = tx + Math.sin(t * 30) * 1.5;
            if (a.dwell >= DWELL) {
              finish(a.job);
              a.job = null;
              a.dwell = 0;
            }
          }
        } else {
          wander(a, dt, phase, t);
          a.angle += (-0.6 - a.angle) * 0.05;
        }

        const alpha = a.job || phase === 'scanning' ? 1 : phase === 'complete' ? 0.35 : 0.7;
        drawArrow(a, alpha);
      });

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    start();

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full" />;
}
