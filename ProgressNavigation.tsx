import { useEffect, useRef } from 'react';
import { DAYS } from '../data/days';
import type { DiscoveryStatus, Lang } from '../data/types';
import { tr, dateLabel } from '../data/i18n';
import { isPreview } from '../lib/calendar';

interface Props { lang: Lang; statuses: DiscoveryStatus[]; avail: number; onSelect: (day: number) => void }

export default function ProgressNavigation({ lang, statuses, avail, onSelect }: Props) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => { row.current?.querySelector<HTMLElement>('.is-today')?.scrollIntoView({ inline: 'center', block: 'nearest' }); }, [avail]);
  return (
    <nav className="pnav m-chrome" aria-label={tr('brandSub', lang)}>
      <p className="hint"><span aria-hidden="true">✦</span> {tr('chooseStar', lang)}{isPreview() && <em> · {tr('preview', lang)}</em>}</p>
      <div className="dots" ref={row}>
        {DAYS.map((d, i) => {
          const s = statuses[i], day = i + 1;
          return (
            <button key={d.id} className={`dot is-${s} ${day === avail && s !== 'discovered' ? 'is-today' : ''}`}
              aria-label={`${dateLabel(day, lang)} — ${s === 'locked' ? tr('locked', lang) : d.destination[lang]}`}
              aria-disabled={s === 'locked'} onClick={() => s !== 'locked' && onSelect(day)}>
              {String(day).padStart(2, '0')}
            </button>
          );
        })}
      </div>
      <p className="journey"><span />{tr('journeyBegins', lang)}<span /></p>
    </nav>
  );
}
