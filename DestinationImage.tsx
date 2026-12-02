import { useEffect, useState } from 'react';
import type { Discovery, Lang, Category, Photo } from '../data/types';
import Landscape, { type Mood } from './Landscape';

const moodFor: Record<Category, Mood> = { architecture: 'dusk', history: 'mist', nature: 'dawn', culture: 'dusk', craft: 'dawn', music: 'winter', tradition: 'winter', science: 'night' };

/** Credit line required by the photo's licence. */
export function PhotoCredit({ p, lang, className = '' }: { p: Photo; lang: Lang; className?: string }) {
  return (
    <span className={`credit ${className}`}>
      {lang === 'en' ? 'Photo' : 'Фото'}: {p.author} ·{' '}
      {p.licenseUrl ? <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a> : p.license} ·{' '}
      <a href={p.page} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>
    </span>
  );
}

/** Tries the local copy, then the original on Wikimedia Commons, then an atmospheric placeholder. */
export default function DestinationImage({ d, lang, detail = false, small = false, label = true, credit = false, className = '' }:
  { d: Discovery; lang: Lang; detail?: boolean; small?: boolean; label?: boolean; credit?: boolean; className?: string }) {
  const photo = detail ? d.lookCloser.photo : d.photo;
  const local = detail ? d.lookCloser.image : d.image;
  const sources = [local, photo.src];
  const [step, setStep] = useState(0);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setStep(0); setLoaded(false); }, [d.id, detail]);
  const failed = step >= sources.length;
  return (
    <div className={`dimg ${className}`}>
      {!failed && (
        <img key={sources[step]} src={sources[step]} alt={detail ? d.lookCloser[lang] : d.imageAlt[lang]} decoding="async"
          onLoad={() => setLoaded(true)} onError={() => { setLoaded(false); setStep(s => s + 1); }} style={{ opacity: loaded ? 1 : 0 }} />
      )}
      {!loaded && (
        <div className="dimg-ph" role="img" aria-label={d.imageAlt[lang]}>
          <Landscape mood={moodFor[d.category]} seed={d.dayNumber * 7 + (detail ? 3 : 0)} village={d.category === 'tradition' || d.category === 'music'} />
          {label && failed && (
            <span className={`ph-tag ${small ? 'ph-tag-s' : ''}`}>
              <a href={photo.page} target="_blank" rel="noopener noreferrer"><b>{lang === 'en' ? 'View photo' : 'Дивитися фото'}</b> · Wikimedia Commons ↗</a>
            </span>
          )}
        </div>
      )}
      {credit && loaded && <PhotoCredit p={photo} lang={lang} className="credit-on" />}
    </div>
  );
}
