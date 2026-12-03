import type { Lang } from '../data/types';
import { tr } from '../data/i18n';
import { config } from '../data/config';

interface Props { lang: Lang; setLang: (l: Lang) => void; count: number; showProgress: boolean; onPassport?: () => void; onAll?: () => void; sound: boolean; setSound: (b: boolean) => void; light?: boolean; hidden?: boolean; onHome?: () => void }

export function LanguageSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="lang" role="group" aria-label="Language / Мова">
      <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button><span aria-hidden="true">|</span>
      <button aria-pressed={lang === 'ua'} onClick={() => setLang('ua')}>UA</button>
    </div>
  );
}

export function SoundController({ sound, setSound, lang }: { sound: boolean; setSound: (b: boolean) => void; lang: Lang }) {
  return (
    <button className="icon-btn" aria-pressed={sound} aria-label={tr('sound', lang)} title={tr('sound', lang)} onClick={() => setSound(!sound)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" />{sound ? <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}</svg>
    </button>
  );
}

export default function Header({ lang, setLang, count, showProgress, onPassport, onAll, sound, setSound, hidden, onHome }: Props) {
  return (
    <header className={`hdr ${hidden ? 'hdr-hidden' : ''}`} aria-hidden={hidden || undefined}>
      <button className="brand brand-home" onClick={onHome} aria-label={lang === 'en' ? 'Back to the start — the tear-off calendar' : 'На початок — до відривного календаря'} title={lang === 'en' ? 'Back to the start' : 'На початок'}>
        <svg className="brand-mark" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 2v28M4 6v14q0 6 8 8 8-2 8-8V6M8 10v8q0 4 4 5 4-1 4-5v-8" /></svg>
        <div><b>{tr('brand', lang)}</b><span>{tr('brandSub', lang)}</span></div>
      </button>
      <div className="hdr-r">
        <LanguageSwitcher lang={lang} setLang={setLang} />
        {showProgress && (
          <>
            <span className="hdr-sep" aria-hidden="true" />
            <span className="count"><b>{String(count).padStart(2, '0')}</b> / {config.totalDays} {tr('discovered', lang)}</span>
            <button className="pill" onClick={onAll}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></svg>
              <span>{lang === 'en' ? 'All days' : 'Усі дні'}</span>
            </button>
            <button className="pill" onClick={onPassport}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" /><circle cx="12" cy="11" r="3.2" /><path d="M9 17h6" /></svg>
              <span>{tr('passportShort', lang)}</span>
            </button>
          </>
        )}
        <SoundController sound={sound} setSound={setSound} lang={lang} />
      </div>
    </header>
  );
}
