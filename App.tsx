import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { DAYS } from './data/days';
import { config } from './data/config';
import { useProgress } from './lib/store';
import { currentAvailableDay, statusOf } from './lib/calendar';
import { chime, stopShchedryk } from './lib/sound';
import { dur } from './lib/motion';
import Header from './components/Header';
import WelcomeScreen from './components/WelcomeScreen';
import UkraineMap, { type MapHandle } from './components/UkraineMap';
import ProgressNavigation from './components/ProgressNavigation';
import DiscoveryPage, { type DiscoveryHandle } from './components/DiscoveryPage';
import TravelPassport from './components/TravelPassport';
import AllDays from './components/AllDays';
import FinalExperience from './components/FinalExperience';
import MusicNotes from './components/MusicNotes';
import Particles from './components/Particles';

type Phase = 'welcome' | 'map' | 'busy' | 'discovery' | 'finale';

/* ExperienceController: one connected journey — welcome → map → fly → dive → discovery → back. */
export default function App() {
  const p = useProgress();
  const [avail, setAvail] = useState(currentAvailableDay);
  const [phase, setPhase] = useState<Phase>('welcome');
  const [welcome, setWelcome] = useState(true);
  const [day, setDay] = useState<number | null>(null);
  const [passport, setPassport] = useState(false);
  const [allDays, setAllDays] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const map = useRef<MapHandle>(null);
  const introDone = useRef<Promise<void>>(Promise.resolve());
  const [pending, setPending] = useState<number | null>(null);
  const page = useRef<DiscoveryHandle>(null);

  useEffect(() => { document.documentElement.lang = p.lang === 'en' ? 'en' : 'uk'; }, [p.lang]);
  useEffect(() => { // re-check the date every minute and on hash change (#preview)
    const tick = () => setAvail(currentAvailableDay());
    const id = setInterval(tick, 60_000); addEventListener('hashchange', tick);
    return () => { clearInterval(id); removeEventListener('hashchange', tick); };
  }, []);
  useEffect(() => { if (!p.sound) stopShchedryk(); }, [p.sound]);

  const statuses = useMemo(() => DAYS.map(d => statusOf(d.dayNumber, avail, p.discovered)), [avail, p.discovered]);
  const count = Object.keys(p.discovered).length;

  const open = useCallback(async (n: number) => {
    if (phase === 'busy' || n > avail) return;
    setPassport(false); setAllDays(false);
    if (p.sound) chime();
    if (phase === 'discovery' && page.current) { setPhase('busy'); await page.current.exit(); setDay(null); }
    else if (phase === 'finale') { setDay(null); }
    setPhase('busy');
    if (n === config.totalDays) {
      setCelebrating(true);
      await map.current?.celebrate();
      setDay(n); setPhase('finale');
      gsap.delayedCall(dur(1.6), () => setCelebrating(false));
      return;
    }
    await map.current?.flyTo(n);
    setDay(n); setPhase('discovery');
  }, [phase, avail, p.sound]);

  useEffect(() => { if (pending && phase === 'map') { const n = pending; setPending(null); open(n); } }, [pending, phase, open]);

  const back = useCallback(async () => {
    if (phase === 'busy') return;
    setPhase('busy');
    if (page.current) await page.current.exit();
    stopShchedryk();
    setDay(null);
    await map.current?.returnFrom();
    setPhase('map');
  }, [phase]);

  const goHome = useCallback(() => {
    stopShchedryk(); setPassport(false); setAllDays(false); setPending(null);
    setDay(null); setPhase('welcome'); setWelcome(true);
  }, []);

  const d = day ? DAYS[day - 1] : null;
  const showMapChrome = !welcome && (phase === 'map' || phase === 'busy');

  return (
    <div className="app">
      <UkraineMap ref={map} lang={p.lang} statuses={statuses} avail={avail} onSelect={open} hidden={phase === 'discovery' || phase === 'finale'} />
      {celebrating && <div className="celebrate-layer"><MusicNotes count={24} /><Particles count={90} color="241,207,140" /></div>}
      {!welcome && (
        <div className={`chrome ${showMapChrome ? '' : 'is-off'}`}>
          <ProgressNavigation lang={p.lang} statuses={statuses} avail={avail} onSelect={open} />
        </div>
      )}
      {d && phase !== 'finale' && day !== config.totalDays && (
        <DiscoveryPage ref={page} key={d.id} d={d} lang={p.lang} isLast={false}
          nextOpen={d.dayNumber + 1 <= avail}
          onBack={back} onNext={() => open(d.dayNumber + 1)} onRevealed={() => p.discover(d.dayNumber)} />
      )}
      {d && day === config.totalDays && phase === 'finale' && (
        <FinalExperience d={d} lang={p.lang} onBack={back} onPassport={() => setPassport(true)} onRevealed={() => p.discover(config.totalDays)} />
      )}
      {welcome && (
        <WelcomeScreen lang={p.lang} setLang={p.setLang} avail={avail}
          onReveal={() => { introDone.current = new Promise<void>(res => { const t = map.current?.intro(); if (t) t.eventCallback('onComplete', () => res()); else res(); }); }}
          onDone={(n) => { setWelcome(false); setPhase('map'); if (n) introDone.current.then(() => setPending(n)); }} />
      )}
      <Header hidden={welcome} onHome={goHome} lang={p.lang} setLang={p.setLang} count={count} showProgress={!welcome} onPassport={() => setPassport(true)} onAll={() => setAllDays(true)} sound={p.sound} setSound={p.setSound} />
      {allDays && <AllDays lang={p.lang} statuses={statuses} onClose={() => setAllDays(false)} onOpen={n => open(n)} />}
      {passport && <TravelPassport lang={p.lang} discovered={p.discovered} onClose={() => setPassport(false)} onOpen={n => open(n)} />}
    </div>
  );
}
