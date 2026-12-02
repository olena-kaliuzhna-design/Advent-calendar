import { forwardRef, useMemo } from 'react';

/* Layered, generated landscape used for the welcome screen, the finale and photo placeholders.
   Each layer carries data-depth so callers can parallax / "camera-rise" it with GSAP. */

export type Mood = 'dawn' | 'dusk' | 'night' | 'winter' | 'mist';
const PAL: Record<Mood, { sky: [string, string, string]; sun: string; ridges: string[]; fog: string; stars: boolean }> = {
  dawn:   { sky: ['#14283a', '#476468', '#e3ae6a'], sun: '#ffd99a', ridges: ['#3e5a62', '#2b464d', '#1d353a', '#122428'], fog: '#e9dcc4', stars: false },
  dusk:   { sky: ['#101f2a', '#2c4650', '#c99d58'], sun: '#f2c27a', ridges: ['#36525a', '#244147', '#18313a', '#0d1e24'], fog: '#d7c6a3', stars: true },
  night:  { sky: ['#070f18', '#142b32', '#244b50'], sun: '#d7c6a3', ridges: ['#1f3a40', '#172e34', '#10232a', '#0a171c'], fog: '#a9b4b1', stars: true },
  winter: { sky: ['#0a1622', '#1b3440', '#3c5a66'], sun: '#f6e3b8', ridges: ['#5d7680', '#41606a', '#2a4650', '#e7ecef'], fog: '#f2ede2', stars: true },
  mist:   { sky: ['#1a2c33', '#4c6467', '#b8b39f'], sun: '#fff1d0', ridges: ['#5a6f70', '#3f5658', '#2a4043', '#182a2d'], fog: '#f2ede2', stars: false },
};

function rnd(seed: number) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function ridge(seed: number, base: number, amp: number, rough: number) {
  const r = rnd(seed); const pts: [number, number][] = [];
  const f = [r() * 6, r() * 6, r() * 6];
  for (let x = -40; x <= 1640; x += 20) {
    const y = base - amp * (0.55 * Math.sin(x / 260 + f[0]) + 0.3 * Math.sin(x / 110 + f[1]) + rough * Math.sin(x / 37 + f[2]) + 0.25 * (r() - 0.5) * rough);
    pts.push([x, y]);
  }
  return pts;
}
const toPath = (pts: [number, number][]) => 'M-40,1000 ' + pts.map(([x, y]) => `L${x},${y.toFixed(1)}`).join(' ') + ' L1640,1000 Z';

function pines(pts: [number, number][], seed: number, every: number, h: number) {
  const r = rnd(seed); let s = '';
  pts.forEach(([x, y], i) => {
    if (i % every || r() < 0.25) return;
    const hh = h * (0.6 + r() * 0.7), w = hh * 0.32;
    s += `M${x - w},${y + 6} L${x},${y - hh} L${x + w},${y + 6} Z `;
  });
  return s;
}

interface Props { mood?: Mood; seed?: number; village?: boolean; className?: string }

const Landscape = forwardRef<SVGSVGElement, Props>(function Landscape({ mood = 'dawn', seed = 3, village = false, className }, ref) {
  const p = PAL[mood];
  const layers = useMemo(() => {
    const r1 = ridge(seed, 520, 140, 0.25), r2 = ridge(seed + 1, 610, 120, 0.35), r3 = ridge(seed + 2, 700, 90, 0.4), r4 = ridge(seed + 3, 820, 60, 0.5);
    return { r1, r2, r3, r4, pine3: pines(r3, seed + 9, 2, 70), pine4: pines(r4, seed + 11, 1, 120) };
  }, [seed]);
  const stars = useMemo(() => { const r = rnd(seed + 40); return Array.from({ length: 140 }, () => [r() * 1600, r() * 480, r() * 1.4 + 0.3, r()] as const); }, [seed]);
  const houses = useMemo(() => (village ? layers.r3.filter((_, i) => i % 7 === 3).slice(2, 9) : []), [village, layers]);
  const id = `ls${mood}${seed}`;
  return (
    <svg ref={ref} className={className} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} /><stop offset=".55" stopColor={p.sky[1]} /><stop offset="1" stopColor={p.sky[2]} />
        </linearGradient>
        <radialGradient id={`${id}g`}><stop offset="0" stopColor={p.sun} stopOpacity=".9" /><stop offset=".25" stopColor={p.sun} stopOpacity=".35" /><stop offset="1" stopColor={p.sun} stopOpacity="0" /></radialGradient>
        <filter id={`${id}b`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="28" /></filter>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#05100f" stopOpacity=".85" /></linearGradient>
      </defs>
      <g data-depth="0"><rect width="1600" height="900" fill={`url(#${id}s)`} /></g>
      {p.stars && <g data-depth="0.05" className="ls-stars">{stars.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.25 + o * 0.6} />)}</g>}
      <g data-depth="0.1"><circle cx="360" cy="430" r="520" fill={`url(#${id}g)`} /><circle cx="360" cy="430" r="38" fill={p.sun} opacity={mood === 'night' || mood === 'winter' ? 0.55 : 0.95} /></g>
      <g data-depth="0.2"><path d={toPath(layers.r1)} fill={p.ridges[0]} /></g>
      <g data-depth="0.3" className="ls-fog"><ellipse cx="800" cy="600" rx="900" ry="70" fill={p.fog} opacity=".28" filter={`url(#${id}b)`} /></g>
      <g data-depth="0.4"><path d={toPath(layers.r2)} fill={p.ridges[1]} /></g>
      <g data-depth="0.5" className="ls-fog ls-fog2"><ellipse cx="700" cy="690" rx="1000" ry="60" fill={p.fog} opacity=".22" filter={`url(#${id}b)`} /></g>
      <g data-depth="0.6">
        <path d={toPath(layers.r3)} fill={p.ridges[2]} /><path d={layers.pine3} fill={p.ridges[2]} />
        {houses.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y - 4})`}>
            <rect x="-16" y="-14" width="32" height="18" fill="#2a2420" /><path d="M-21,-13 L0,-30 L21,-13Z" fill="#e9eef0" />
            <rect x="-7" y="-9" width="7" height="7" fill="#ffcf7a" /><circle cx="-3.5" cy="-5.5" r="14" fill="#ffcf7a" opacity=".18" />
          </g>
        ))}
      </g>
      <g data-depth="0.8" className="ls-fog ls-fog3"><ellipse cx="900" cy="790" rx="1100" ry="70" fill={p.fog} opacity=".18" filter={`url(#${id}b)`} /></g>
      <g data-depth="1"><path d={toPath(layers.r4)} fill={p.ridges[3]} /><path d={layers.pine4} fill={mood === 'winter' ? '#1d3238' : p.ridges[3]} /></g>
      <rect width="1600" height="900" fill={`url(#${id}f)`} />
    </svg>
  );
});
export default Landscape;
