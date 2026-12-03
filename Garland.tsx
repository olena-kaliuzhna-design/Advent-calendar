import { useEffect, useState } from 'react';
import type { Lang } from '../data/types';
import { BULBS, ROOM_H, ROOM_W, WIRE } from '../data/room';

const KEY = 'ukraine31-garland';
const read = (): boolean[] => {
  try { const v = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (Array.isArray(v) && v.length === BULBS.length) return v.map(Boolean); } catch { /* private mode */ }
  return BULBS.map(() => true);
};

/* Interactive string lights. The wire is static SVG; every bulb is its own
   keyboard-operable toggle, laid precisely over the place the bulb hangs in the picture. */
export default function Garland({ lang }: { lang: Lang }) {
  const [on, setOn] = useState<boolean[]>(read);
  const [pop, setPop] = useState<number | null>(null);
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(on)); } catch { /* ignore */ } }, [on]);

  const toggle = (i: number) => { setOn(s => s.map((v, k) => (k === i ? !v : v))); setPop(i); window.setTimeout(() => setPop(p => (p === i ? null : p)), 260); };
  const allOn = on.every(Boolean);
  const toggleAll = () => setOn(BULBS.map(() => !allOn));

  return (
    <div className="garland2">
      <svg className="g-wire" viewBox={`0 0 ${ROOM_W} ${ROOM_H}`} preserveAspectRatio="none" aria-hidden="true">
        <path d={WIRE} fill="none" stroke="#120b07" strokeWidth="3.2" strokeLinejoin="round" opacity=".9" />
        <path d={WIRE} fill="none" stroke="#6b5039" strokeWidth="1.3" strokeLinejoin="round" opacity=".85" />
      </svg>
      {BULBS.map(([x, y], i) => (
        <button key={i}
          className={`bulb2 ${on[i] ? 'is-on' : 'is-off'} ${pop === i ? 'pop' : ''}`}
          style={{ left: `${(x / ROOM_W) * 100}%`, top: `${(y / ROOM_H) * 100}%`, ['--i' as string]: i, ['--lvl' as string]: (0.86 + ((i * 37) % 13) / 90).toFixed(2), ['--fl' as string]: `${2.6 + ((i * 53) % 17) / 10}s`, ['--dl' as string]: `${-((i * 0.71) % 3).toFixed(2)}s` }}
          onClick={() => toggle(i)}
          aria-pressed={on[i]}
          aria-label={lang === 'en' ? `Light ${i + 1} — ${on[i] ? 'on' : 'off'}` : `Вогник ${i + 1} — ${on[i] ? 'увімкнений' : 'вимкнений'}`}>
          <span className="b-spill" aria-hidden="true" />
          <span className="b-halo" aria-hidden="true" />
          <span className="b-cap" aria-hidden="true" />
          <span className="b-glass" aria-hidden="true"><i /></span>
        </button>
      ))}
      <button className={`g-all ${allOn ? 'is-on' : ''}`} onClick={toggleAll}
        aria-label={allOn ? (lang === 'en' ? 'Turn all lights off' : 'Вимкнути всі вогники') : (lang === 'en' ? 'Turn all lights on' : 'Увімкнути всі вогники')}
        title={allOn ? (lang === 'en' ? 'All lights off' : 'Вимкнути всі') : (lang === 'en' ? 'All lights on' : 'Увімкнути всі')}>
        <span aria-hidden="true">✦</span>
      </button>
    </div>
  );
}
