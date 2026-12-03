import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import type { Discovery, Lang } from '../data/types';
import { tr, categoryName, dateLabel } from '../data/i18n';
import { config } from '../data/config';
import DestinationImage, { PhotoCredit } from './DestinationImage';
import { dur } from '../lib/motion';

export interface DiscoveryHandle { exit: () => Promise<void> }
interface Props { d: Discovery; lang: Lang; nextOpen: boolean; isLast: boolean; onBack: () => void; onNext: () => void; onRevealed: () => void }

const pad = (n: number) => String(n).padStart(2, '0');

const DiscoveryPage = forwardRef<DiscoveryHandle, Props>(function DiscoveryPage({ d, lang, nextOpen, isLast, onBack, onNext, onRevealed }, ref) {
  const root = useRef<HTMLDivElement>(null);
  const other: Lang = lang === 'en' ? 'ua' : 'en';
  const title = lang === 'en' ? d.titleEN : d.titleUA, titleOther = lang === 'en' ? d.titleUA : d.titleEN;
  const pick = <K extends 'story' | 'fact' | 'question' | 'subtitle'>(k: K) => (d as unknown as Record<string, string>)[`${k}${lang === 'en' ? 'EN' : 'UA'}`];

  // DIVE → REVEAL → DISCOVER
  useEffect(() => {
    const el = root.current!;
    el.scrollTop = 0;
    const tl = gsap.timeline({ onComplete: onRevealed });
    tl.set(el, { autoAlpha: 1 })
      .fromTo(el.querySelector('.dp-hero'), { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(150% at 50% 50%)', duration: dur(1.6), ease: 'power3.inOut' }, 0)
      .fromTo(el.querySelector('.dp-hero .dimg'), { scale: 1.45, filter: 'blur(8px)' }, { scale: 1, filter: 'blur(0px)', duration: dur(2.4), ease: 'power3.out', clearProps: 'transform,filter' }, 0)
      .fromTo(el.querySelectorAll('.dp-welcome > *'), { opacity: 0, y: 20, letterSpacing: '0.6em' }, { opacity: 1, y: 0, letterSpacing: '0.32em', duration: dur(1), stagger: 0.15, ease: 'power3.out' }, 0.9)
      .to(el.querySelector('.dp-welcome'), { opacity: 0, y: -30, duration: dur(0.7), ease: 'power2.in' }, 2.6)
      .fromTo(el.querySelectorAll('.dp-in'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: dur(0.9), stagger: 0.1, ease: 'power3.out' }, 2.9);
    return () => { tl.kill(); };
  }, [d.id]);

  useImperativeHandle(ref, () => ({
    exit: () => new Promise<void>(res => {
      const el = root.current!;
      gsap.timeline({ onComplete: res })
        .to(el.querySelectorAll('.dp-in'), { opacity: 0, y: 16, duration: dur(0.35), stagger: 0.03 }, 0)
        .to(el, { scrollTop: 0, duration: dur(0.4) }, 0)
        .to(el.querySelector('.dp-hero'), { clipPath: 'circle(0% at 50% 50%)', duration: dur(1), ease: 'power3.in' }, 0.25)
        .set(el, { autoAlpha: 0 });
    }),
  }));

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onBack(); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [onBack]);

  return (
    <div ref={root} className="dp" role="dialog" aria-modal="true" aria-label={title}>
      <section className="dp-hero">
        <DestinationImage d={d} lang={lang} label={false} />
        <div className="dp-shade" />
        <PhotoCredit p={d.photo} lang={lang} className="credit-hero dp-in" />
        <div className="dp-welcome" aria-hidden="true">
          <span>{tr('welcomeTo', lang)}</span>
          <strong>{d.destination[lang]}</strong>
          <span className="dp-welcome-o">{tr('welcomeTo', other)} · {d.destination[other]}</span>
        </div>
        <div className="dp-top">
          <button className="ghost dp-in" onClick={onBack}>← {tr('backToMap', lang)}</button>
          <span className="dp-day dp-in">{tr('day', lang)} <b>{pad(d.dayNumber)}</b> / {config.totalDays}</span>
        </div>
        <div className="dp-heading">
          <p className="eyebrow dp-in">{d.region[lang]} · {lang === 'en' ? 'Ukraine' : 'Україна'} <span>— {categoryName[d.category][lang]}</span></p>
          <h1 className="dp-in">{title}</h1>
          <p className="dp-other dp-in">{titleOther}</p>
          <p className="dp-sub dp-in">{pick('subtitle')}</p>
          <span className="dp-scroll dp-in" aria-hidden="true">↓</span>
        </div>
      </section>

      <article className="dp-body">
        <section className="dp-story dp-in">
          <h2 className="eyebrow">{tr('story', lang)}</h2>
          <p className="lead">{pick('story')}</p>
          <p className="dp-date">{dateLabel(d.dayNumber, lang)} · {d.destination[lang]}</p>
        </section>
        <aside className="dyk dp-in">
          <span className="dyk-mark" aria-hidden="true">?</span>
          <h2>{tr('didYouKnow', lang)}</h2>
          <p>{pick('fact')}</p>
        </aside>
        {d.why && (
          <section className="why dp-in">
            <h2 className="eyebrow">{lang === 'en' ? 'Why this place?' : 'Чому саме це місце?'}</h2>
            <div className="why-grid">
              {d.why[lang].map(([t, x]) => <div key={t} className="why-item"><h3>{t}</h3><p>{x}</p></div>)}
            </div>
          </section>
        )}
        <section className="look dp-in">
          <h2 className="eyebrow">{tr('lookCloser', lang)}</h2>
          <figure>
            <DestinationImage d={d} lang={lang} detail />
            <figcaption>{d.lookCloser[lang]}<PhotoCredit p={d.lookCloser.photo} lang={lang} /></figcaption>
          </figure>
          {d.more?.map((m, i) => (
            <figure key={i} className="look-more">
              <div className="dimg"><img src={m.photo.src} alt={m[lang]} loading="lazy" /></div>
              <figcaption>{m[lang]}<PhotoCredit p={m.photo} lang={lang} /></figcaption>
            </figure>
          ))}
        </section>
        <section className="thoughts dp-in">
          <h2 className="eyebrow">{tr('yourThoughts', lang)}</h2>
          <p className="q">{pick('question')}</p>
        </section>
        {d.sourceReferences.length > 0 && (
          <p className="refs dp-in">{lang === 'en' ? 'Sources' : 'Джерела'}: {d.sourceReferences.map(u => { const h = new URL(u).hostname.replace(/^www\./, ''); const label = /commons\.wikimedia/.test(h) ? (lang === 'en' ? 'Wikimedia Commons photos' : 'Фото на Wikimedia Commons') : h; return <a key={u} href={u} target="_blank" rel="noopener noreferrer">{label}</a>; })}</p>
        )}
        <nav className="dp-nav dp-in">
          <button className="ghost" onClick={onBack}>← {tr('backToMap', lang)}</button>
          {!isLast && <button className="cta" disabled={!nextOpen} onClick={onNext}><span>{nextOpen ? tr('next', lang) : tr('nextLocked', lang)}</span>{nextOpen && <i aria-hidden="true">→</i>}</button>}
        </nav>
      </article>
    </div>
  );
});
export default DiscoveryPage;
