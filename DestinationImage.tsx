import { useState } from 'react';
import type { Discovery, Lang, Category } from '../data/types';
import Landscape, { type Mood } from './Landscape';
import { tr } from '../data/i18n';

const moodFor: Record<Category, Mood> = { architecture: 'dusk', history: 'mist', nature: 'dawn', culture: 'dusk', craft: 'dawn', music: 'winter', tradition: 'winter', science: 'night' };

/** Shows the real photo if it exists in /public, otherwise a clearly-labelled atmospheric placeholder. */
export default function DestinationImage({ d, lang, src, small = false, label = true, className = '' }:
  { d: Discovery; lang: Lang; src?: string; small?: boolean; label?: boolean; className?: string }) {
  const file = src ?? d.image;
  const [ok, setOk] = useState<boolean | null>(null);
  return (
    <div className={`dimg ${className}`}>
      {ok !== false && (
        <img src={file} alt={d.imageAlt[lang]} onLoad={() => setOk(true)} onError={() => setOk(false)} style={{ opacity: ok ? 1 : 0 }} />
      )}
      {ok !== true && (
        <div className="dimg-ph" role="img" aria-label={d.imageAlt[lang]}>
          <Landscape mood={moodFor[d.category]} seed={d.dayNumber * 7} village={d.category === 'tradition' || d.category === 'music'} />
          {label && (
            <span className={`ph-tag ${small ? 'ph-tag-s' : ''}`}>
              <b>{tr('photoNeeded', lang)}</b>{!small && <> · public/{file}</>}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
