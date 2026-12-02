import { useCallback, useEffect, useState } from 'react';
import { config } from '../data/config';
import type { Lang } from '../data/types';
import { todayISO } from './calendar';

interface Saved { lang: Lang; discovered: Record<number, string>; sound: boolean }
const fallback: Saved = { lang: 'en', discovered: {}, sound: false };

function load(): Saved {
  try {
    const raw = localStorage.getItem(config.storageKey);
    if (raw) return { ...fallback, ...JSON.parse(raw) };
  } catch { /* storage unavailable */ }
  const ua = typeof navigator !== 'undefined' && /^uk/i.test(navigator.language);
  return { ...fallback, lang: ua ? 'ua' : 'en' };
}

export function useProgress() {
  const [s, set] = useState<Saved>(load);
  useEffect(() => { try { localStorage.setItem(config.storageKey, JSON.stringify(s)); } catch { /* ignore */ } }, [s]);
  const setLang = useCallback((lang: Lang) => set(p => ({ ...p, lang })), []);
  const setSound = useCallback((sound: boolean) => set(p => ({ ...p, sound })), []);
  const discover = useCallback((day: number) => set(p => (p.discovered[day] ? p : { ...p, discovered: { ...p.discovered, [day]: todayISO() } })), []);
  return { ...s, setLang, setSound, discover };
}
