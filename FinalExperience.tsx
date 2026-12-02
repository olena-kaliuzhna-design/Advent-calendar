import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { Discovery, Lang } from '../data/types';
import { tr } from '../data/i18n';
import { finalMessage } from '../data/config';
import Landscape from './Landscape';
import Particles from './Particles';
import MusicNotes from './MusicNotes';
import { dur } from '../lib/motion';

interface Props { d: Discovery; lang: Lang; onBack: () => void; onPassport: () => void; onRevealed: () => void }

export default function FinalExperience({ d, lang, onBack, onPassport, onRevealed }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const tl = gsap.timeline({ onComplete: onRevealed });
    tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: dur(1.6), ease: 'power2.inOut' })
      .fromTo(el.querySelector('.fx-scene'), { scale: 1.2 }, { scale: 1, duration: dur(5), ease: 'power2.out' }, 0)
      .fromTo(el.querySelectorAll('.fx-h span'), { opacity: 0, y: 40, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: dur(1.4), stagger: 0.5, ease: 'power3.out' }, 1)
      .fromTo(el.querySelectorAll('.fx-in'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: dur(1), stagger: 0.15 }, 2.6);
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onBack();
    addEventListener('keydown', k); return () => { tl.kill(); removeEventListener('keydown', k); };
  }, []);
  const other: Lang = lang === 'en' ? 'ua' : 'en';
  return (
    <div className="fx" ref={ref} role="dialog" aria-modal="true" aria-labelledby="fx-h">
      <div className="fx-hero">
        <Landscape className="fx-scene" mood="winter" seed={31} village />
        <Particles count={110} color="255,255,255" snow />
        <MusicNotes />
        <div className="fx-shade" />
        <div className="dp-top"><button className="ghost fx-in" onClick={onBack}>← {tr('backToMap', lang)}</button><span className="dp-day fx-in">{tr('day', lang)} <b>31</b> / 31</span></div>
        <h1 className="fx-h" id="fx-h"><span>{tr('finaleA', lang)}</span><span><em>{tr('finaleB', lang)}</em></span></h1>
        <p className="fx-o fx-in">{tr('finaleA', other)} {tr('finaleB', other)}</p>
      </div>
      <article className="fx-body">
        <section className="letter fx-in">
          {finalMessage[lang].split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
        </section>
        <section className="dp-story fx-in">
          <h2 className="eyebrow">{tr('finaleStory', lang)} · {lang === 'en' ? d.titleEN : d.titleUA}</h2>
          <p className="lead">{lang === 'en' ? d.storyEN : d.storyUA}</p>
        </section>
        <aside className="dyk fx-in"><span className="dyk-mark" aria-hidden="true">♪</span><h2>{tr('didYouKnow', lang)}</h2><p>{lang === 'en' ? d.factEN : d.factUA}</p></aside>
        <section className="thoughts fx-in"><h2 className="eyebrow">{tr('yourThoughts', lang)}</h2><p className="q">{lang === 'en' ? d.questionEN : d.questionUA}</p></section>
        <nav className="dp-nav fx-in">
          <button className="ghost" onClick={onBack}>← {tr('backToMap', lang)}</button>
          <button className="cta" onClick={onPassport}><span>{tr('passport', lang)}</span><i aria-hidden="true">→</i></button>
        </nav>
      </article>
    </div>
  );
}
