import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { Lang } from '../data/types';
import { CAL } from '../data/room';
import { drawSheet, paperPattern } from '../lib/sheet';
import { reducedMotion } from '../lib/motion';

/* A hanging tear-off calendar. The top sheet is drawn on a canvas with a real
   fold: the corner is reflected across a moving fold line, with crease shading
   and a cast shadow. Tearing sweeps the fold diagonally towards the binding,
   then the sheet rips off the perforation and curls away towards the viewer. */

// layout inside the board, in picture pixels
const SX = 14, SW = CAL.w - 28;           // sheet x / width
const STUB_Y = 18, SY = 50, SH = 402;     // perforated stub, then the sheet
const PL = 300, PT = 230, PR = 40, PB = 40; // canvas padding so the flap can leave the sheet
const DIR = (() => { const x = -0.6, y = -0.8, l = Math.hypot(x, y); return [x / l, y / l] as const; })();

type V = [number, number];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1];
function clip(poly: V[], m: V, n: V, keepNeg: boolean): V[] {
  const f = (p: V) => dot([p[0] - m[0], p[1] - m[1]], n) * (keepNeg ? 1 : -1);
  const out: V[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], fa = f(a), fb = f(b);
    if (fa <= 0) out.push(a);
    if ((fa <= 0) !== (fb <= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
}
const path = (x: CanvasRenderingContext2D, p: V[]) => { x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); };

interface Props { lang: Lang; u: number; avail: number; start: number; onRevealed: (day: number) => void }

export default function TearCalendar({ lang, u, avail, start, onRevealed }: Props) {
  const [top, setTop] = useState(start);          // sheet currently on top (0 = cover)
  const cv = useRef<HTMLCanvasElement>(null);
  const under = useRef<HTMLCanvasElement>(null);
  const fly = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLSpanElement>(null);
  const underWrap = useRef<HTMLDivElement>(null);
  const tex = useRef<HTMLCanvasElement | null>(null);
  const st = useRef({ d: 0, busy: false });
  const [fontsReady, setFontsReady] = useState(false);
  const canTear = top < avail;
  const w = SW * u, h = SH * u;

  useEffect(() => {
    let alive = true;
    Promise.all([document.fonts?.load('600 80px "Cormorant Garamond"'), document.fonts?.load('italic 500 30px "Cormorant Garamond"'), document.fonts?.load('600 14px Manrope')].map(p => p?.catch(() => null)))
      .then(() => document.fonts?.ready).finally(() => alive && setFontsReady(true));
    const t = setTimeout(() => alive && setFontsReady(true), 1500);
    return () => { alive = false; clearTimeout(t); };
  }, []);

  const draw = useCallback(() => {
    const c = cv.current, t = tex.current; if (!c || !t) return;
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    const pl = PL * u, pt = PT * u, W = w + pl + PR * u, H = h + pt + PB * u;
    if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const x = c.getContext('2d')!;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H); x.translate(pl, pt);
    const d = st.current.d;
    const rect: V[] = [[0, 0], [w, 0], [w, h], [0, h]];
    if (d < 0.5) { x.drawImage(t, 0, 0, w, h); return; }
    const C: V = [w, h], P: V = [w + DIR[0] * d, h + DIR[1] * d];
    const n: V = [-DIR[0], -DIR[1]], M: V = [(C[0] + P[0]) / 2, (C[1] + P[1]) / 2];
    const front = clip(rect, M, n, true), flapSrc = clip(rect, M, n, false);
    const refl = (p: V): V => { const k = 2 * dot([p[0] - M[0], p[1] - M[1]], n); return [p[0] - k * n[0], p[1] - k * n[1]]; };
    const flap = flapSrc.map(refl);
    // 1. the remaining (flat) part of the sheet
    if (front.length > 2) {
      x.save(); path(x, front); x.clip(); x.drawImage(t, 0, 0, w, h);
      // soft shadow the lifted paper throws onto the sheet
      const g = x.createLinearGradient(M[0], M[1], M[0] - n[0] * 70 * u, M[1] - n[1] * 70 * u);
      g.addColorStop(0, 'rgba(0,0,0,.42)'); g.addColorStop(0.35, 'rgba(0,0,0,.14)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(-pl, -pt, w + pl * 2, h + pt * 2); x.restore();
    }
    if (flap.length < 3) return;
    // 2. cast shadow of the curl
    x.save(); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 22 * u; x.shadowOffsetX = -6 * u; x.shadowOffsetY = 8 * u;
    path(x, flap); x.fillStyle = 'rgba(0,0,0,.35)'; x.fill(); x.restore();
    // 3. the back of the paper, curving away from the crease
    let far = 0; for (const p of flap) far = Math.max(far, -dot([p[0] - M[0], p[1] - M[1]], n));
    far = Math.max(far, 1);
    x.save(); path(x, flap); x.clip();
    x.fillStyle = '#e9ddc4'; x.fill();
    x.fillStyle = paperPattern(x); x.fill();
    const g2 = x.createLinearGradient(M[0], M[1], M[0] - n[0] * far, M[1] - n[1] * far);
    g2.addColorStop(0, 'rgba(70,52,30,.55)'); g2.addColorStop(0.08, 'rgba(255,248,232,.55)'); g2.addColorStop(0.22, 'rgba(255,255,255,.12)');
    g2.addColorStop(0.7, 'rgba(120,96,60,.12)'); g2.addColorStop(1, 'rgba(70,52,30,.35)');
    x.fillStyle = g2; x.fillRect(-pl, -pt, w + pl * 2, h + pt * 2);
    x.restore();
    x.save(); path(x, flap); x.strokeStyle = 'rgba(110,86,52,.45)'; x.lineWidth = 0.8; x.stroke(); x.restore();
  }, [u, w, h]);

  // textures for the top sheet and the one underneath
  useEffect(() => {
    if (!w || !h) return;
    const t = document.createElement('canvas'); drawSheet(t, w, h, top, lang); tex.current = t;
    if (under.current) drawSheet(under.current, w, h, top < 31 ? top + 1 : 31, lang);
    st.current.d = canTear ? 20 * u : 0; draw();
  }, [top, lang, w, h, fontsReady, draw, canTear, u]);

  const lift = (d: number, dur = 0.28) => { if (st.current.busy || !canTear) return; gsap.to(st.current, { d, duration: dur, ease: 'power2.out', overwrite: true, onUpdate: draw }); };
  const onMove = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const cx = r.right - 20 * u, cy = r.bottom - 26 * u;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy) / (r.width);
    lift((34 + Math.max(0, 1 - dist * 1.3) * 34) * u, 0.25);
  };

  const tear = () => {
    if (st.current.busy) return;
    if (!canTear) { onRevealed(top); return; }
    st.current.busy = true;
    const next = top + 1;
    const f = fly.current!, gl = glow.current!, uw = underWrap.current!;
    if (reducedMotion()) {
      gsap.to(f, { opacity: 0, duration: 0.25, onComplete: () => { setTop(next); gsap.set(f, { clearProps: 'all' }); st.current.busy = false; onRevealed(next); } });
      return;
    }
    const diag = Math.hypot(w, h);
    const tl = gsap.timeline({
      onComplete: () => {
        const c = cv.current; c?.getContext('2d')?.clearRect(0, 0, c.width, c.height);
        st.current.d = 0;
        gsap.set(f, { clearProps: 'transform,opacity' });
        st.current.busy = false; setTop(next);
        onRevealed(next);
      },
    });
    // the fold sweeps diagonally from the corner towards the binding…
    tl.to(st.current, { d: diag * 0.78, duration: 0.55, ease: 'power2.in', onUpdate: draw }, 0)
      // …the sheet rips off the perforation and curls away towards the viewer
      .to(f, { rotationX: -26, rotationZ: -9, y: -6 * u, duration: 0.3, ease: 'power1.in' }, 0.22)
      .to(f, { x: -w * 0.75, y: h * 0.55, z: 260, rotationZ: -34, rotationX: -48, rotationY: 22, scale: 1.08, opacity: 0, duration: 0.5, ease: 'power2.in' }, 0.48)
      // the next date: a tiny settle and a soft golden glow
      .fromTo(uw, { scale: 0.985, y: -3 * u }, { scale: 1, y: 0, duration: 0.55, ease: 'back.out(3.2)' }, 0.55)
      .fromTo(gl, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' }, 0.58)
      .to(gl, { opacity: 0.35, duration: 0.6, ease: 'power2.inOut' }, 0.85);
  };

  const pos = (x: number, y: number, ww: number, hh: number) => ({ left: x * u, top: y * u, width: ww * u, height: hh * u });

  return (
    <button className={`tcal ${canTear ? 'can-tear' : 'is-last'}`} style={pos(CAL.x, CAL.y, CAL.w, CAL.h)}
      onClick={tear} onPointerMove={onMove} onPointerEnter={() => lift(46 * u)} onPointerLeave={() => lift(20 * u, 0.4)}
      onFocus={() => lift(46 * u)} onBlur={() => lift(20 * u, 0.4)}
      aria-label={canTear
        ? (lang === 'en' ? `Tear off the page — reveal December ${top + 1}` : `Відірвати листок — відкрити ${top + 1} грудня`)
        : (lang === 'en' ? `Open the story of December ${top}` : `Відкрити історію ${top} грудня`)}>
      <span className="tc-board" />
      <span className="tc-edge tc-edge-b" style={pos(SX + 2, SY + SH - 2, SW - 2, 11)} />
      <span className="tc-edge tc-edge-r" style={pos(SX + SW - 2, SY + 6, 7, SH - 2)} />
      <div className="tc-under" ref={underWrap} style={pos(SX, SY, SW, SH)}>
        <canvas ref={under} style={{ width: '100%', height: '100%' }} />
        <span className="tc-glow" ref={glow} />
      </div>
      <div className="tc-fly" ref={fly} style={pos(SX, SY, SW, SH)}>
        <canvas ref={cv} style={{ position: 'absolute', left: -PL * u, top: -PT * u, width: w + (PL + PR) * u, height: h + (PT + PB) * u, pointerEvents: 'none' }} />
      </div>
      <span className="tc-stub" style={pos(SX, STUB_Y, SW, SY - STUB_Y + 3)}>
        {CAL.rings.map(r => <i key={r} style={{ left: (r - SX) * u }} />)}
      </span>
      {CAL.rings.map(r => (
        <svg key={r} className="tc-ring" viewBox="0 0 30 80" style={pos(r - 15, -30, 30, 80)} aria-hidden="true">
          <defs><linearGradient id={`rg${r}`} x1="0" x2="1"><stop offset="0" stopColor="#6d4a1d" /><stop offset=".35" stopColor="#f6dc9e" /><stop offset=".6" stopColor="#d1a457" /><stop offset="1" stopColor="#6d4a1d" /></linearGradient></defs>
          <ellipse cx="16" cy="37" rx="10" ry="27" fill="none" stroke="rgba(0,0,0,.45)" strokeWidth="5" />
          <path d="M15 62 C6 60 4 44 5 32 C6 18 10 10 15 10 C21 10 25 18 25.5 30" fill="none" stroke={`url(#rg${r})`} strokeWidth="4.2" strokeLinecap="round" />
          <path d="M25.5 30 C26 44 23 58 17 62" fill="none" stroke={`url(#rg${r})`} strokeWidth="4.2" strokeLinecap="round" opacity=".85" />
        </svg>
      ))}
      {!canTear && <span className="tc-open" style={{ bottom: (CAL.h - SY - SH + 18) * u }}>{lang === 'en' ? 'Open the story →' : 'Відкрити історію →'}</span>}
    </button>
  );
}
