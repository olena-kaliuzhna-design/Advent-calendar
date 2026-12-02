import type { Lang, Category } from './types';

const t = {
  brand: { en: 'UKRAINE', ua: 'УКРАЇНА' },
  brandSub: { en: '31 DAYS OF DISCOVERY', ua: '31 ДЕНЬ ВІДКРИТТІВ' },
  welcomeTitleA: { en: 'Discover', ua: 'Відкрий' },
  welcomeTitleB: { en: 'Ukraine.', ua: 'Україну.' },
  welcomeLine: { en: '31 days. 31 stories. One unforgettable journey.', ua: '31 день. 31 історія. Одна незабутня подорож.' },
  tagline: { en: 'Discover Ukraine. One story at a time.', ua: 'Відкривай Україну. Історія за історією.' },
  start: { en: 'Start the journey', ua: 'Розпочати подорож' },
  discovered: { en: 'discovered', ua: 'відкрито' },
  chooseStar: { en: 'Choose a glowing point to begin', ua: 'Обери світну точку, щоб почати' },
  journeyBegins: { en: 'Your journey begins here', ua: 'Твоя подорож починається тут' },
  locked: { en: 'Opens on', ua: 'Відкриється' },
  available: { en: 'Ready to discover', ua: 'Чекає на тебе' },
  done: { en: 'Discovered', ua: 'Відкрито' },
  discoveries: { en: 'discoveries here', ua: 'відкриттів тут' },
  zoomIn: { en: 'Tap to zoom in', ua: 'Натисни, щоб наблизити' },
  allUkraine: { en: 'All of Ukraine', ua: 'Уся Україна' },
  backToMap: { en: 'Back to map', ua: 'До мапи' },
  next: { en: 'Next discovery', ua: 'Наступне відкриття' },
  nextLocked: { en: 'Next one opens tomorrow', ua: 'Наступне — завтра' },
  day: { en: 'Day', ua: 'День' },
  welcomeTo: { en: 'Welcome to', ua: 'Ласкаво просимо' },
  story: { en: 'The story', ua: 'Історія' },
  didYouKnow: { en: 'Did you know?', ua: 'А ти знала?' },
  lookCloser: { en: 'Look closer', ua: 'Заглянь ближче' },
  yourThoughts: { en: 'Your thoughts', ua: 'Твої думки' },
  photoNeeded: { en: 'Photo needed', ua: 'Потрібне фото' },
  passport: { en: 'My Ukraine Passport', ua: 'Моя подорож Україною' },
  passportShort: { en: 'Passport', ua: 'Паспорт' },
  passportEmpty: { en: 'Your first stamp appears after your first discovery.', ua: 'Перший штамп з’явиться після першого відкриття.' },
  stampedOn: { en: 'Stamped', ua: 'Штамп від' },
  close: { en: 'Close', ua: 'Закрити' },
  sound: { en: 'Sound', ua: 'Звук' },
  finaleA: { en: '31 days.', ua: '31 день.' },
  finaleB: { en: 'One beautiful Ukraine.', ua: 'Одна неймовірна Україна.' },
  finaleStory: { en: 'The last discovery', ua: 'Останнє відкриття' },
  preview: { en: 'Preview mode · all days unlocked', ua: 'Режим перегляду · усі дні відкриті' },
  replayIntro: { en: 'Replay intro', ua: 'Інтро ще раз' },
} as const;

export type Key = keyof typeof t;
export const tr = (k: Key, l: Lang) => t[k][l];

export const categoryName: Record<Category, { en: string; ua: string }> = {
  architecture: { en: 'Architecture', ua: 'Архітектура' },
  history: { en: 'History', ua: 'Історія' },
  nature: { en: 'Nature', ua: 'Природа' },
  culture: { en: 'Culture', ua: 'Культура' },
  craft: { en: 'Folk craft', ua: 'Народне ремесло' },
  music: { en: 'Music', ua: 'Музика' },
  tradition: { en: 'Tradition', ua: 'Традиція' },
  science: { en: 'Science', ua: 'Наука' },
};

const MONTH = { en: 'December', ua: 'грудня' };
export const dateLabel = (day: number, l: Lang) => (l === 'en' ? `${MONTH.en} ${day}` : `${day} ${MONTH.ua}`);
