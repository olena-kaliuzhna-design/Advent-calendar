import { useEffect, useRef } from 'react';
import { reducedMotion } from '../lib/motion';

/** Slow golden dust / snow drifting over a scene. */
export default function Particles({ count = 70, color = '215,190,140', snow = false }: { count?: number; color?: string; snow?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv || reducedMotion()) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    let raf = 0, w = 0, h = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const ps = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.4, v: Math.random() * 0.25 + 0.05, p: Math.random() * 6.28, a: Math.random() * 0.6 + 0.2 }));
    const size = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); const ro = new ResizeObserver(size); ro.observe(cv);
    const tick = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const q of ps) {
        q.y += (snow ? q.v : -q.v * 0.4) / h * 2; q.p += 0.01;
        if (q.y > 1.02) q.y = -0.02; if (q.y < -0.02) q.y = 1.02;
        const x = q.x * w + Math.sin(q.p + t / 3000) * 14, y = q.y * h;
        ctx.beginPath(); ctx.fillStyle = `rgba(${color},${q.a * (0.6 + 0.4 * Math.sin(t / 900 + q.p))})`;
        ctx.arc(x, y, q.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [count, color, snow]);
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
