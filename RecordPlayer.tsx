import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/types';
import { stopShchedryk } from '../lib/sound';

const SRC = 'audio/shchedryk.mp3';

export default function RecordPlayer({ lang }: { lang: Lang }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const a = new Audio(SRC);
    a.loop = true; a.volume = 0.85;
    a.addEventListener('pause', () => setOn(false));
    a.addEventListener('play', () => setOn(true));
    audio.current = a;
    return () => { a.pause(); a.src = ''; };
  }, []);

  const toggle = () => {
    const a = audio.current; if (!a) return;
    if (a.paused) { stopShchedryk(); a.play().catch(() => setOn(false)); } else a.pause();
  };

  const label = on
    ? (lang === 'en' ? 'Pause “Shchedryk”' : 'Зупинити «Щедрик»')
    : (lang === 'en' ? 'Play “Shchedryk”' : 'Увімкнути «Щедрик»');

  return (
    <button className={`rp ${on ? 'is-on' : ''}`} onClick={toggle} aria-pressed={on} aria-label={label}>
      <span className="rp-deck" aria-hidden="true">
        <span className="rp-disc"><span className="rp-grooves" /><span className="rp-label"><i /></span></span>
        <span className="rp-arm"><span className="rp-head" /></span>
        <span className="rp-knob" />
      </span>
      <span className="rp-text">
        <b>{on ? '❚❚' : '▶'} {lang === 'en' ? 'Shchedryk' : 'Щедрик'}</b>
        <small>{on ? (lang === 'en' ? 'playing · tap to stop' : 'грає · натисни, щоб зупинити') : (lang === 'en' ? 'M. Leontovych · tap to play' : 'М. Леонтович · натисни, щоб увімкнути')}</small>
      </span>
    </button>
  );
}
