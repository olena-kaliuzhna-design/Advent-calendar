import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { Lang } from '../data/types';
import { tr } from '../data/i18n';
import { CAL, ROOM_H, ROOM_W, WIN } from '../data/room';
import { dur, reducedMotion } from '../lib/motion';
import { config } from '../data/config';

const TORN = config.storageKey + '-torn';
const readTorn = () => { try { return Math.max(0, Math.min(config.totalDays, parseInt(localStorage.getItem(TORN) || '0', 10) || 0)); } catch { return 0; } };
const saveTorn = (n: number) => { try { if (n > readTorn()) localStorage.setItem(TORN, String(n)); } catch { /* private mode */ } };
import Garland from './Garland';
import TearCalendar from './TearCalendar';
import Particles from './Particles';

interface Props { lang: Lang; setLang: (l: Lang) => void; avail: number; onReveal: () => void; onDone: (day?: number) => void }

/* The cosy room: a painted winter window, a live garland and a tear-off calendar.
   Tearing off yesterday's sheet reveals today's date — and today's story opens. */
export default function WelcomeScreen({ lang, setLang, avail, onReveal, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ s: 1, left: 0, top: 0, narrow: false });
  const leaving = useRef(false);
  const last = Math.max(1, avail);
  // The sheet on top is the last day already torn off (0 = the title cover on the very first visit).
  // Each tear reveals the next day, one by one, up to today.
  const [start] = useState(() => Math.min(readTorn(), last));
  const canTear = start < last;

  useLayoutEffect(() => {
    const fit = () => {
      const vw = innerWidth, vh = innerHeight, narrow = vw / vh < 1.05;
      let s = Math.max(vw / ROOM_W, vh / ROOM_H), left: number, top: number;
      if (narrow) {
        s = Math.min(s, (vw * 0.84) / CAL.w, (vh * 0.56) / (CAL.h + 60));
        left = vw / 2 - (CAL.x + CAL.w / 2) * s;
        top = vh * 0.6 - (CAL.y + CAL.h / 2) * s;
      } else {
        // fit the width (the whole window + calendar stay visible); letterbox softly if the screen is tall
        s = Math.max(vw / ROOM_W, (vh * 0.8) / ROOM_H);
        left = Math.min((vw - ROOM_W * s) / 2, vw - 24 - (CAL.x + CAL.w + 20) * s);
        left = Math.max(left, vw - ROOM_W * s);
        top = ROOM_H * s < vh ? (vh - ROOM_H * s) * 0.4 : (vh - ROOM_H * s) * 0.3;
      }
      setBox({ s, left, top, narrow });
    };
    fit(); addEventListener('resize', fit); return () => removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    const el = root.current!;
    const tl = gsap.timeline();
    tl.from(el.querySelector('.stage'), { opacity: 0, duration: dur(1.2), ease: 'power2.out' }, 0)
      .from(el.querySelectorAll('.w-in'), { opacity: 0, y: 20, duration: dur(1), stagger: 0.12, ease: 'power3.out' }, 0.35)
      .from(el.querySelector('.tcal'), { opacity: 0, y: 30, rotate: 2, duration: dur(1.1), ease: 'power3.out' }, 0.6);
    return () => { tl.kill(); };
  }, []);

  const revealed = (day: number) => {
    if (leaving.current) return; leaving.current = true;
    saveTorn(day);
    const el = root.current!;
    const go = () => {
      const tl = gsap.timeline({ onComplete: () => onDone(day) });
      tl.to(el.querySelector('.room-dim2'), { opacity: 1, duration: dur(0.9), ease: 'power2.in' }, 0)
        .add(onReveal, 0.5)
        .to(el, { opacity: 0, duration: dur(0.7) }, 0.8);
    };
    if (reducedMotion()) go(); else gsap.delayedCall(0.45, go);
  };

  const { s, left, top, narrow } = box;
  const copy = (
    <div className={`w-copy2 ${narrow ? 'narrow' : ''}`} style={narrow ? undefined : { left: (WIN.x + 44) * s, top: (WIN.y + 30) * s, width: 600 * s, ['--u' as string]: `${s}px` }}>
      <p className="eyebrow w-in">{tr('tagline', lang)}</p>
      <h1 className="w-title2 w-in">{tr('welcomeTitleA', lang)} <em>{tr('welcomeTitleB', lang)}</em></h1>
      <p className="w-line2 w-in">{tr('welcomeLine', lang)}</p>
    </div>
  );

  return (
    <div ref={root} className="welcome room2">
      <div className="stage" style={{ left, top, width: ROOM_W * s, height: ROOM_H * s, ['--u' as string]: `${s}px` }}>
        <img className="stage-bg" src="room/room.jpg" alt="" draggable={false} />
        <div className="stage-snow" style={{ left: WIN.x * s, top: WIN.y * s, width: WIN.w * s, height: WIN.h * s }}><Particles count={60} color="255,255,255" snow /></div>
        <Garland lang={lang} />
        {!narrow && copy}
        <TearCalendar lang={lang} u={s} avail={last} start={start} onRevealed={revealed} />
        <p className="tear-hint w-in" style={{ left: CAL.x * s, top: (CAL.y + CAL.h + 14) * s, width: CAL.w * s }}>
          {canTear ? (lang === 'en' ? 'Tear off the page' : 'Відірви листок') : (lang === 'en' ? 'Tap to open today’s story' : 'Натисни, щоб відкрити історію дня')} <i aria-hidden="true">↘</i>
        </p>
      </div>
      {narrow && copy}
      <div className="w-lang" role="group" aria-label="Language">
        <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button><span>|</span>
        <button className={lang === 'ua' ? 'on' : ''} onClick={() => setLang('ua')}>UA</button>
      </div>
      <div className="room-dim2" />
    </div>
  );
}
