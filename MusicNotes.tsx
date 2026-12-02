import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { reducedMotion } from '../lib/motion';

/** Golden notes and a soft waveform rising — a visual Shchedryk. */
export default function MusicNotes({ count = 18 }: { count?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion() || !ref.current) return;
    const notes = ref.current.querySelectorAll('.note');
    const tweens = [...notes].map((n, i) => gsap.fromTo(n, { y: '20vh', x: 0, opacity: 0, rotate: -10 },
      { y: '-90vh', x: () => gsap.utils.random(-80, 80), opacity: 1, rotate: 10, duration: gsap.utils.random(5, 8), delay: i * 0.35, repeat: -1, ease: 'sine.inOut',
        keyframes: { opacity: [0, 1, 1, 0] } }));
    const wave = gsap.to(ref.current.querySelectorAll('.wave path'), { attr: { d: (i: number) => `M0,50 Q100,${i % 2 ? 20 : 80} 200,50 T400,50 T600,50 T800,50` }, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.3 });
    return () => { tweens.forEach(t => t.kill()); wave.kill(); };
  }, []);
  const glyphs = ['♪', '♫', '♩', '♬'];
  return (
    <div className="notes" ref={ref} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <span key={i} className="note" style={{ left: `${5 + ((i * 53) % 90)}%`, fontSize: `${18 + ((i * 7) % 20)}px` }}>{glyphs[i % 4]}</span>)}
      <svg className="wave" viewBox="0 0 800 100" preserveAspectRatio="none">
        <path d="M0,50 Q100,80 200,50 T400,50 T600,50 T800,50" /><path d="M0,50 Q100,20 200,50 T400,50 T600,50 T800,50" />
      </svg>
    </div>
  );
}
