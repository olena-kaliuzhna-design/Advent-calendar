import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { DAYS } from '../data/days';
import type { DiscoveryStatus, Lang } from '../data/types';
import { tr, dateLabel, categoryName } from '../data/i18n';
import DestinationImage from './DestinationImage';
import { dur } from '../lib/motion';
import { isPreview } from '../lib/calendar';

interface Props { lang: Lang; statuses: DiscoveryStatus[]; onClose: () => void; onOpen: (day: number) => void }

/** Every window of the calendar at a glance. Locked days stay a surprise (unless in preview mode). */
export default function AllDays({ lang, statuses, onClose, onOpen }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const preview = isPreview();
  useEffect(() => {
    const el = ref.current!;
    gsap.timeline().fromTo(el, { opacity: 0 }, { opacity: 1, duration: dur(0.35) })
      .fromTo(el.querySelectorAll('.ad-card'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: dur(0.5), stagger: dur(0.025), ease: 'power3.out' }, 0.1);
    el.querySelector<HTMLElement>('.pp-close')?.focus();
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  return (
    <div className="ad" ref={ref} role="dialog" aria-modal="true" aria-labelledby="ad-t" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ad-panel">
        <header>
          <div>
            <p className="eyebrow">{tr('brand', lang)} · {tr('brandSub', lang)}</p>
            <h2 id="ad-t">{lang === 'en' ? 'All 31 windows' : 'Усі 31 віконце'}</h2>
            {preview && <p className="ad-note">{lang === 'en' ? 'Preview mode: every day is open so you can check them all.' : 'Режим перегляду: усі дні відкриті, щоб ти могла все перевірити.'}</p>}
          </div>
          <button className="pp-close ad-x" onClick={onClose} aria-label={tr('close', lang)}>×</button>
        </header>
        <div className="ad-grid">
          {DAYS.map((d, i) => {
            const s = statuses[i], locked = s === 'locked';
            const title = lang === 'en' ? d.titleEN : d.titleUA;
            return (
              <button key={d.id} className={`ad-card is-${s}`} disabled={locked} onClick={() => onOpen(d.dayNumber)}
                aria-label={`${dateLabel(d.dayNumber, lang)}: ${locked ? tr('locked', lang) : title}`}>
                <span className="ad-img">
                  <DestinationImage d={d} lang={lang} small label={false} />
                  <b className="ad-n">{String(d.dayNumber).padStart(2, '0')}</b>
                  {locked && <span className="ad-lock"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg></span>}
                </span>
                <span className="ad-txt">
                  <small>{dateLabel(d.dayNumber, lang)} · {locked ? tr('locked', lang) + ' ' + dateLabel(d.dayNumber, lang) : d.destination[lang]}</small>
                  <strong>{locked ? (lang === 'en' ? 'A surprise' : 'Сюрприз') : title}</strong>
                  {!locked && <em>{categoryName[d.category][lang]} · {s === 'discovered' ? tr('done', lang) : tr('available', lang)}</em>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
