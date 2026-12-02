export type Lang = 'en' | 'ua';
export type Category = 'architecture' | 'history' | 'nature' | 'culture' | 'craft' | 'music' | 'tradition' | 'science';
export type DiscoveryStatus = 'locked' | 'available' | 'discovered';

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
  lookCloser: { en: string; ua: string; image: string };
  questionEN: string; questionUA: string;
  image: string;                 // relative to /public — drop the real photo here
  imageAlt: { en: string; ua: string };
  sourceReferences: string[];
  discoveryStatus: DiscoveryStatus; // default; real status is computed at runtime
}
