import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { DAYS } from '../data/days';
import type { Lang } from '../data/types';
import { tr } from '../data/i18n';
import { config } from '../data/config';
import DestinationImage from './DestinationImage';
import { dur } from '../lib/motion';

interface Props { lang: Lang; discovered: Record<number, string>; onClose: () => void; onOpen: (day: number) => void }

const fmt = (iso: string, lang: Lang) => new Date(iso + 'T12:00:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'uk-UA', { day: 'numeric', month: 'short' });

export default function TravelPassport({ lang, discovered, onClose, onOpen }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    gsap.timeline().fromTo(el, { opacity: 0 }, { opacity: 1, duration: dur(0.4) })
      .fromTo(el.querySelector('.pp-book'), { y: 40, rotateX: 12, opacity: 0 }, { y: 0, rotateX: 0, opacity: 1, duration: dur(0.8), ease: 'power3.out' }, 0.05)
      .fromTo(el.querySelectorAll('.stamp.got'), { scale: 1.6, opacity: 0, rotate: -12 }, { scale: 1, opacity: 1, rotate: (i: number) => ((i * 37) % 9) - 4, duration: dur(0.45), ease: 'back.out(2)', stagger: dur(0.05) }, 0.5);
    el.querySelector<HTMLElement>('.pp-close')?.focus();
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  const n = Object.keys(discovered).length;
  return (
    <div className="pp" ref={ref} role="dialog" aria-modal="true" aria-labelledby="pp-t" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="pp-book">
        <header>
          <div>
            <p className="eyebrow">{tr('brand', lang)} · {tr('brandSub', lang)}</p>
            <h2 id="pp-t">{tr('passport', lang)}</h2>
            <p className="pp-count"><b>{n}</b> / {config.totalDays} {tr('discovered', lang)}</p>
          </div>
          <button className="pp-close" onClick={onClose} aria-label={tr('close', lang)}>×</button>
        </header>
        {n === 0 && <p className="pp-empty">{tr('passportEmpty', lang)}</p>}
        <div className="pp-grid">
          {DAYS.map(d => {
            const when = discovered[d.dayNumber];
            return when ? (
              <button key={d.id} className="stamp got" onClick={() => onOpen(d.dayNumber)} aria-label={`${d.dayNumber}. ${d.destination[lang]}`}>
                <span className="st-img"><DestinationImage d={d} lang={lang} small label={false} /></span>
                <span className="st-no">{String(d.dayNumber).padStart(2, '0')}</span>
                <span className="st-name">{d.destination[lang]}</span>
                <span className="st-date">{tr('stampedOn', lang)} {fmt(when, lang)}</span>
                <img className="st-mark" src="stamp/postmark.png" alt="" aria-hidden="true" draggable={false} style={{ transform: `rotate(${-18 + ((d.dayNumber * 29) % 17)}deg)` }} />
              </button>
            ) : (
              <span key={d.id} className="stamp empty" aria-hidden="true"><span className="st-no">{String(d.dayNumber).padStart(2, '0')}</span></span>
            );
          })}
        </div>
        <p className="pp-credits">{lang === 'en' ? 'Photographs: Wikimedia Commons contributors — author and licence are credited on each day’s page.' : 'Фотографії: автори Wikimedia Commons — автор і ліцензія вказані на сторінці кожного дня.'}</p>
      </div>
    </div>
  );
}
