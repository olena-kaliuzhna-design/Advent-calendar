export type Lang = 'en' | 'ua';
export type Category = 'architecture' | 'history' | 'nature' | 'culture' | 'craft' | 'music' | 'tradition' | 'science';
export type DiscoveryStatus = 'locked' | 'available' | 'discovered';

export interface Photo { file: string; author: string; license: string; licenseUrl: string; page: string; src: string }

export interface Discovery {
  id: string;
  calendarDate: string;          // YYYY-MM-DD
  dayNumber: number;             // 1–31
  sourceEntry: string;           // where it came from in the brief, for reconciliation
  destination: { en: string; ua: string };
  region: { en: string; ua: string };
  coordinates: [number, number]; // [lat, lon]
  category: Category;
  titleEN: string; titleUA: string;
  subtitleEN: string; subtitleUA: string;
  storyEN: string; storyUA: string;
  factEN: string; factUA: string;
  lookCloser: { en: string; ua: string; image: string; photo: Photo };
  more?: { en: string; ua: string; photo: Photo }[]; // extra photos under "Look closer"
  questionEN: string; questionUA: string;
  why?: { en: [string, string][]; ua: [string, string][] }; // optional "Why this place?" points: [title, text]
  image: string;                 // local copy, relative to /public (optional — see scripts/download-photos.sh)
  photo: Photo;                  // the real photo on Wikimedia Commons, with credit
  imageAlt: { en: string; ua: string };
  sourceReferences: string[];
  discoveryStatus: DiscoveryStatus; // default; real status is computed at runtime
}
