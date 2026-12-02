import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Landscape from './Landscape';
import Particles from './Particles';
import type { Lang } from '../data/types';
import { tr } from '../data/i18n';
import { dur, reducedMotion } from '../lib/motion';

interface Props { lang: Lang; onReveal: () => void; onDone: () => void }

export default function WelcomeScreen({ lang, onReveal, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<SVGSVGElement>(null);
  const busy = useRef(false);

  // entrance + mouse parallax
  useEffect(() => {
    const el = root.current!; const layers = scene.current ? [...scene.current.querySelectorAll<SVGGElement>('[data-depth]')] : [];
    const tl = gsap.timeline();
    tl.from(scene.current, { scale: 1.12, duration: dur(4), ease: 'power2.out' }, 0)
      .from(el.querySelectorAll('.w-in'), { opacity: 0, y: 28, duration: dur(1.2), stagger: 0.15, ease: 'power3.out' }, 0.5);
    if (reducedMotion()) return () => { tl.kill(); };
    const move = (e: PointerEvent) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      layers.forEach(l => { const d = +(l.dataset.depth || 0); gsap.to(l, { x: -nx * 40 * d, y: -ny * 18 * d, duration: 1.2, ease: 'power2.out' }); });
    };
    addEventListener('pointermove', move);
    return () => { removeEventListener('pointermove', move); tl.kill(); };
  }, []);

  const start = () => {
    if (busy.current) return; busy.current = true;
    if (reducedMotion()) { onReveal(); gsap.to(root.current, { opacity: 0, duration: 0.3, onComplete: onDone }); return; }
    const el = root.current!; const layers = [...scene.current!.querySelectorAll<SVGGElement>('[data-depth]')];
    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(el.querySelectorAll('.w-in'), { opacity: 0, y: -24, duration: dur(0.7), stagger: 0.06, ease: 'power2.in' }, 0)
      // the camera rises: near layers fall away fastest, the sky stays
      .to(layers, { y: (_i: number, t: SVGGElement) => 700 * +(t.dataset.depth || 0), duration: dur(2.4), ease: 'power3.inOut' }, 0.3)
      .to(scene.current, { scale: 1.06, duration: dur(2.4), ease: 'power2.inOut' }, 0.3)
      .to(el.querySelector('.w-dark'), { opacity: 1, duration: dur(1.8), ease: 'power1.in' }, 0.9)
      .add(onReveal, 1.6)
      .to(el, { opacity: 0, duration: dur(1.2) }, 2.3);
  };

  return (
    <div ref={root} className="welcome">
      <Landscape ref={scene} mood="dawn" seed={11} className="w-scene" />
      <Particles count={60} />
      <div className="w-vignette" />
      <div className="w-dark" />
      <div className="w-center">
        <p className="eyebrow w-in">{tr('tagline', lang)}</p>
        <h1 className="w-title w-in">{tr('welcomeTitleA', lang)} <em>{tr('welcomeTitleB', lang)}</em></h1>
        <p className="w-line w-in">{tr('welcomeLine', 'en')}<br /><span>{tr('welcomeLine', 'ua')}</span></p>
        <button className="cta w-in" onClick={start}>
          <span>{tr('start', lang)}</span><i aria-hidden="true">→</i>
        </button>
      </div>
    </div>
  );
}
