// Central calendar configuration — edit here, not in components.
export const config = {
  adventStartDate: '2026-12-01',
  totalDays: 31,
  timezone: 'Europe/Kyiv',
  // true unlocks all 31 days. You can also open the site with #preview at the end of the URL.
  previewMode: import.meta.env.VITE_PREVIEW === '1',
  // Force a specific day as "today" for testing (1–31), or null to use the real date.
  currentAvailableDay: null as number | null,
  storageKey: import.meta.env.VITE_PREVIEW === '1' ? 'ukraine31-preview' : 'ukraine31-v1',
};

// The December 31 letter. Edit freely.
export const finalMessage = {
  en: `Dear friend,

Over these 31 days, you've discovered a little more about Ukraine.

Its ancient cities, extraordinary landscapes, traditions, architecture, art, music, and stories.

I hope that these little discoveries brought you closer to my country.

And perhaps one day, you will see some of these places with your own eyes.

Thank you for taking this journey with me.

With love from Ukraine. ❤️`,
  ua: `Дорога моя,

за ці 31 день ти відкрила для себе ще трішки України.

Її давні міста, неймовірні краєвиди, традиції, архітектуру, мистецтво, музику та історії.

Я сподіваюся, що ці маленькі відкриття зробили мою країну тобі ближчою.

І, можливо, одного дня ти побачиш деякі з цих місць на власні очі.

Дякую, що пройшла цю подорож разом зі мною.

З любов'ю з України. ❤️`,
};
