import { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { DAYS } from '../data/days';
import { MAP_W, MAP_H, project, OUTLINE, BORDERS, CONTOURS, DNIPRO, DNIESTER } from '../data/geo';
import type { DiscoveryStatus, Lang } from '../data/types';
import { tr, dateLabel } from '../data/i18n';
import { dur, reducedMotion } from '../lib/motion';

export interface MapHandle {
  intro: () => gsap.core.Timeline;
  flyTo: (day: number) => Promise<void>;
  returnFrom: () => Promise<void>;
  celebrate: () => Promise<void>;
  overview: () => void;
}
interface Props { lang: Lang; statuses: DiscoveryStatus[]; avail: number; onSelect: (day: number) => void; hidden?: boolean }

const PTS = DAYS.map(d => project(d.coordinates[0], d.coordinates[1]));
const CLUSTER_PX = 38, SPIDER_MIN = 38;
type Group = { id: number; members: number[]; x: number; y: number };

function routePath(idx: number[]) {
  let s = '';
  idx.forEach((i, k) => {
    const [x, y] = PTS[i];
    if (!k) { s += `M${x},${y}`; return; }
    const [px, py] = PTS[idx[k - 1]];
    const mx = (px + x) / 2, my = (py + y) / 2, dx = x - px, dy = y - py, l = Math.hypot(dx, dy) || 1, bend = Math.min(60, l * 0.18) * (k % 2 ? 1 : -1);
    s += ` Q${(mx - (dy / l) * bend).toFixed(1)},${(my + (dx / l) * bend).toFixed(1)} ${x},${y}`;
  });
  return s;
}

const UkraineMap = forwardRef<MapHandle, Props>(function UkraineMap({ lang, statuses, avail, onSelect, hidden }, ref) {
  const wrap = useRef<HTMLDivElement>(null);
  const world = useRef<SVGGElement>(null);
  const leaders = useRef<SVGSVGElement>(null);
  const cam = useRef({ cx: MAP_W / 2, cy: MAP_H / 2, z: 1 });
  const [size, setSize] = useState({ w: innerWidth, h: innerHeight });
  const [focus, setFocus] = useState<number | null>(null); // group id
  const focusRef = useRef<number | null>(null); focusRef.current = focus;
  const [selected, setSelected] = useState<number | null>(null);
  const [shake, setShake] = useState<number | null>(null);
  const els = useRef(new Map<string, HTMLElement>());
  const sel = useRef({ i: -1, t: 0 }); // selected marker glides from its spider slot to its true position

  const frame = useMemo(() => {
    const mobile = size.w < 700;
    const top = mobile ? 96 : 92, bottom = mobile ? 150 : 140;
    const fit = Math.min((size.w * (mobile ? 0.96 : 0.9)) / MAP_W, (size.h - top - bottom) / MAP_H);
    return { fit, sx: size.w / 2, sy: top + (size.h - top - bottom) / 2 };
  }, [size]);
  const frameRef = useRef(frame); frameRef.current = frame;

  const groups = useMemo<Group[]>(() => {
    const gs: Group[] = [];
    PTS.forEach(([x, y], i) => {
      const g = gs.find(g => g.members.some(m => Math.hypot(PTS[m][0] - x, PTS[m][1] - y) * frame.fit < CLUSTER_PX));
      if (g) g.members.push(i); else gs.push({ id: gs.length, members: [i], x, y });
    });
    gs.forEach(g => { g.x = g.members.reduce((a, m) => a + PTS[m][0], 0) / g.members.length; g.y = g.members.reduce((a, m) => a + PTS[m][1], 0) / g.members.length; });
    return gs;
  }, [frame.fit]);
  const groupOf = useMemo(() => { const m: number[] = []; groups.forEach(g => g.members.forEach(i => (m[i] = g.id))); return m; }, [groups]);

  const zoomFor = useCallback((g: Group) => {
    const spread = Math.max(...g.members.map(m => Math.hypot(PTS[m][0] - g.x, PTS[m][1] - g.y))) * frameRef.current.fit;
    return Math.max(2.4, Math.min(9, 110 / (spread + 1)));
  }, []);

  /** Screen offsets for spiderfied members of the focused group (when still too close at that zoom). */
  const spider = useCallback((gid: number | null, z: number) => {
    const out = new Map<number, [number, number]>();
    if (gid == null) return out;
    const g = groups[gid]; if (!g || g.members.length < 2) return out;
    const f = frameRef.current.fit * z;
    let minD = Infinity;
    g.members.forEach((a, i) => g.members.slice(i + 1).forEach(b => { minD = Math.min(minD, Math.hypot(PTS[a][0] - PTS[b][0], PTS[a][1] - PTS[b][1]) * f); }));
    if (minD >= SPIDER_MIN) return out;
    const r = Math.max(70, g.members.length * 17), n = g.members.length;
    [...g.members].sort((a, b) => a - b).forEach((m, k) => {
      const a = -Math.PI / 2 + (k / n) * Math.PI * 2;
      out.set(m, [Math.cos(a) * r, Math.sin(a) * r]);
    });
    return out;
  }, [groups]);

  const toScreen = (x: number, y: number) => {
    const { fit, sx, sy } = frameRef.current, c = cam.current;
    return [sx + (x - c.cx) * c.z * fit, sy + (y - c.cy) * c.z * fit];
  };

  const layout = useCallback(() => {
    const { fit, sx, sy } = frameRef.current, c = cam.current;
    world.current?.setAttribute('transform', `translate(${sx} ${sy}) scale(${c.z * fit}) translate(${-c.cx} ${-c.cy})`);
    const sp = spider(focusRef.current, c.z);
    const g = focusRef.current != null ? groups[focusRef.current] : null;
    let lines = '';
    els.current.forEach((el, key) => {
      let x: number, y: number;
      if (key[0] === 'g') { const gr = groups[+key.slice(1)]; [x, y] = toScreen(gr.x, gr.y); }
      else {
        const i = +key.slice(1); [x, y] = toScreen(PTS[i][0], PTS[i][1]);
        const o = sp.get(i);
        if (o && g) {
          const [gx, gy] = toScreen(g.x, g.y), k = sel.current.i === i ? 1 - sel.current.t : 1;
          const ox = gx + o[0], oy = gy + o[1];
          if (k > 0.02) lines += `M${x},${y} L${ox},${oy} `;
          x = x + (ox - x) * k; y = y + (oy - y) * k;
        }
      }
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
    leaders.current?.querySelector('path')?.setAttribute('d', lines);
  }, [groups, spider]);

  useLayoutEffect(() => { layout(); });
  useEffect(() => {
    const on = () => setSize({ w: innerWidth, h: innerHeight });
    addEventListener('resize', on); return () => removeEventListener('resize', on);
  }, []);

  const moveCam = (to: Partial<typeof cam.current>, d: number, ease = 'power3.inOut') =>
    new Promise<void>(res => { gsap.to(cam.current, { ...to, duration: dur(d), ease, onUpdate: layout, onComplete: () => { layout(); res(); } }); });

  const openGroup = (g: Group) => { setFocus(g.id); moveCam({ cx: g.x, cy: g.y, z: zoomFor(g) }, 1.4); };
  const overview = () => { setFocus(null); setSelected(null); moveCam({ cx: MAP_W / 2, cy: MAP_H / 2, z: 1 }, 1.2); };

  useImperativeHandle(ref, () => ({
    intro() {
      const root = wrap.current!;
      const tl = gsap.timeline();
      cam.current.z = 0.82; layout();
      tl.set(root, { autoAlpha: 1 })
        .fromTo(root.querySelector('.m-bg'), { opacity: 0 }, { opacity: 1, duration: dur(1.2) }, 0)
        .add(() => {
          // draw the border: dash animation needs world-space stroke, then switch back to non-scaling
          const o = root.querySelector('.m-outline') as SVGPathElement;
          o.removeAttribute('vector-effect'); o.setAttribute('pathLength', '1'); o.setAttribute('stroke-width', String(1.6 / (frameRef.current.fit * cam.current.z)));
          o.style.strokeDasharray = '1 1';
          gsap.fromTo(o, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: dur(2.2), ease: 'power2.inOut', onComplete: () => {
            o.style.strokeDasharray = ''; o.removeAttribute('pathLength'); o.setAttribute('vector-effect', 'non-scaling-stroke'); o.setAttribute('stroke-width', '1.6');
          } });
        }, 0.2)
        .fromTo(root.querySelector('.m-glow'), { opacity: 0 }, { opacity: 1, duration: dur(1.4) }, 1.2)
        .fromTo(root.querySelector('.m-land'), { opacity: 0 }, { opacity: 1, duration: dur(1.4) }, 1.0)
        .fromTo(root.querySelectorAll('.m-contour'), { opacity: 0 }, { opacity: 1, duration: dur(1.2), stagger: { amount: dur(1) } }, 1.2)
        .fromTo(root.querySelectorAll('.m-river, .m-route, .m-borders, .m-sea'), { opacity: 0 }, { opacity: 1, duration: dur(1) }, 1.8)
        .to(cam.current, { z: 1, duration: dur(3), ease: 'power2.out', onUpdate: layout }, 0)
        .fromTo(root.querySelectorAll('.mk, .cl'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: dur(0.5), ease: 'back.out(2)', stagger: dur(0.045) }, 2.1)
        .fromTo(root.querySelectorAll('.m-chrome'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: dur(0.8), stagger: 0.1 }, 2.4);
      if (reducedMotion()) tl.timeScale(20);
      return tl;
    },
    async flyTo(day) {
      const i = day - 1; setSelected(i);
      sel.current = { i, t: 0 };
      gsap.to(sel.current, { t: 1, duration: dur(0.9), ease: 'power2.inOut', onUpdate: layout });
      const [x, y] = PTS[i], c = cam.current;
      if (c.z > 10) { // coming from another destination: rise above the country first
        const far = Math.hypot(x - c.cx, y - c.cy) * frameRef.current.fit;
        await moveCam({ cx: (x + c.cx) / 2, cy: (y + c.cy) / 2, z: Math.max(1.1, Math.min(3, 260 / (far + 1))) }, 1.1, 'power2.inOut');
      }
      await moveCam({ cx: x, cy: y, z: Math.max(cam.current.z, 2.2) }, 0.9, 'power2.inOut');
      await moveCam({ z: 14 }, 1.1, 'power3.in');
    },
    async returnFrom() {
      const f = focusRef.current;
      if (f != null && groups[f].members.length > 1) await moveCam({ cx: groups[f].x, cy: groups[f].y, z: zoomFor(groups[f]) }, 1.4, 'power3.out');
      else { setFocus(null); await moveCam({ cx: MAP_W / 2, cy: MAP_H / 2, z: 1 }, 1.6, 'power3.out'); }
      setSelected(null); sel.current = { i: -1, t: 0 }; layout();
    },
    async celebrate() {
      setFocus(null); setSelected(null);
      await moveCam({ cx: MAP_W / 2, cy: MAP_H / 2, z: 1 }, 1.4);
      const root = wrap.current!;
      const tl = gsap.timeline();
      tl.to(root.querySelectorAll('.mk, .cl'), { scale: 1.35, duration: dur(0.25), yoyo: true, repeat: 1, stagger: dur(0.05), onStart: () => root.classList.add('celebrate') })
        .fromTo(root.querySelector('.m-flood'), { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1.6, duration: dur(2.6), ease: 'power2.out' }, 0.4);
      await tl.then();
    },
    overview,
  }));

  const statusLabel = (s: DiscoveryStatus, day: number) => s === 'locked' ? `${tr('locked', lang)} ${dateLabel(day, lang)}` : s === 'discovered' ? tr('done', lang) : tr('available', lang);
  const reg = (key: string) => (el: HTMLElement | null) => { if (el) els.current.set(key, el); else els.current.delete(key); };

  const items: JSX.Element[] = [];
  groups.forEach(g => {
    const solo = g.members.length === 1 || focus === g.id;
    if (!solo) {
      const anyAvail = g.members.some(m => statuses[m] === 'available');
      const allDone = g.members.every(m => statuses[m] === 'discovered');
      const dest = DAYS[g.members[0]].destination[lang];
      items.push(
        <button key={`g${g.id}`} ref={reg(`g${g.id}`)} className={`cl ${anyAvail ? 'is-available' : allDone ? 'is-discovered' : ''}`} onClick={() => openGroup(g)}
          aria-label={`${g.members.length} ${tr('discoveries', lang)} — ${tr('zoomIn', lang)}`}>
          <span className="cl-ring" /><span className="cl-n">{g.members.length}</span>
          <span className="tip"><b>{g.members.map(m => String(m + 1).padStart(2, '0')).join(' · ')}</b><em>{g.members.length} {tr('discoveries', lang)}</em><small>{tr('zoomIn', lang)}</small></span>
          <span className="sr">{dest}</span>
        </button>);
      return;
    }
    g.members.forEach(i => {
      const d = DAYS[i], s = statuses[i];
      items.push(
        <button key={`d${i}`} ref={reg(`d${i}`)} className={`mk is-${s} ${i + 1 === avail && s !== 'discovered' ? 'is-today' : ''} ${selected === i ? 'is-selected' : ''} ${shake === i ? 'is-shake' : ''}`}
          aria-label={`${tr('day', lang)} ${i + 1}: ${d.destination[lang]} — ${lang === 'en' ? d.titleEN : d.titleUA}. ${statusLabel(s, i + 1)}`}
          aria-disabled={s === 'locked'}
          onClick={() => { if (s === 'locked') { setShake(i); setTimeout(() => setShake(null), 600); return; } onSelect(i + 1); }}>
          <span className="mk-dot">{s === 'discovered' ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg> : String(i + 1).padStart(2, '0')}</span>
          <span className="tip"><b>{String(i + 1).padStart(2, '0')} · {d.destination[lang]}</b><em>{lang === 'en' ? d.titleEN : d.titleUA}</em><small>{statusLabel(s, i + 1)}</small></span>
        </button>);
    });
  });

  const discoveredIdx = DAYS.map((_, i) => i).filter(i => statuses[i] === 'discovered');
  const seaXY = project(45.25, 31.0);

  return (
    <div ref={wrap} className={`map ${selected != null ? 'is-selecting' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <div className="m-bg" />
      <svg className="m-svg" width={size.w} height={size.h} aria-hidden="true">
        <defs>
          <linearGradient id="landg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#25494c" /><stop offset=".5" stopColor="#1b393c" /><stop offset="1" stopColor="#152e31" /></linearGradient>
          <radialGradient id="carp" cx="0.15" cy="0.55" r="0.3"><stop offset="0" stopColor="#c99d58" stopOpacity=".22" /><stop offset="1" stopColor="#c99d58" stopOpacity="0" /></radialGradient>
          <radialGradient id="flood"><stop offset="0" stopColor="#f1cf8c" stopOpacity=".55" /><stop offset=".4" stopColor="#c99d58" stopOpacity=".25" /><stop offset="1" stopColor="#c99d58" stopOpacity="0" /></radialGradient>
          <clipPath id="uaclip"><path d={OUTLINE} /></clipPath>
          <filter id="glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        <g ref={world}>
          <path className="m-glow" d={OUTLINE} fill="none" stroke="#c99d58" strokeWidth="10" opacity=".5" filter="url(#glow)" />
          <g className="m-land" clipPath="url(#uaclip)">
            <path d={OUTLINE} fill="url(#landg)" />
            <rect width={MAP_W} height={MAP_H} fill="url(#carp)" />
            {CONTOURS.map(([lvl, d], i) => (
              <path key={i} className="m-contour" d={d} fill="none" stroke={lvl > 12 ? '#e3c58e' : '#c99d58'} strokeOpacity={0.1 + lvl * 0.014} strokeWidth="1" vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          <g className="m-borders">{BORDERS.map((d, i) => <path key={i} d={d} fill="none" stroke="#d7c6a3" strokeOpacity=".13" strokeWidth=".8" vectorEffect="non-scaling-stroke" />)}</g>
          <path className="m-river" d={DNIPRO} fill="none" stroke="#7fb0b0" strokeOpacity=".55" strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          <path className="m-river" d={DNIESTER} fill="none" stroke="#7fb0b0" strokeOpacity=".4" strokeWidth="1.2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          <path className="m-outline" d={OUTLINE} fill="none" stroke="#d9b36f" strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          <path className="m-route" d={routePath(DAYS.map((_, i) => i))} fill="none" stroke="#c99d58" strokeOpacity=".35" strokeWidth="1.2" strokeDasharray="1.5 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          {discoveredIdx.length > 1 && <path className="m-route" d={routePath(discoveredIdx)} fill="none" stroke="#e6c07c" strokeOpacity=".8" strokeWidth="1.4" strokeDasharray="1.5 5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
          <text className="m-sea" x={seaXY[0]} y={seaXY[1]} textAnchor="middle">{lang === 'en' ? 'Black Sea' : 'Чорне море'}</text>
          <circle className="m-flood" cx={MAP_W / 2} cy={MAP_H / 2} r={MAP_W / 2} fill="url(#flood)" opacity="0" style={{ transformOrigin: `${MAP_W / 2}px ${MAP_H / 2}px` }} />
        </g>
      </svg>
      <svg ref={leaders} className="m-leaders" width={size.w} height={size.h} aria-hidden="true"><path d="" /></svg>
      <div className="m-markers">{items}</div>
      {focus != null && <button className="m-back m-chrome-static" onClick={overview}>← {tr('allUkraine', lang)}</button>}
    </div>
  );
});
export default UkraineMap;
