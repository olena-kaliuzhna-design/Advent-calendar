# UKRAINE — 31 DAYS OF DISCOVERY

A cinematic, bilingual (EN/UA) advent calendar: welcome screen → topographic map of Ukraine (Crimea included)
→ camera flight to a destination → dive into a full-screen discovery page → travel passport → December 31 finale.

Stack: React 18 + TypeScript + Vite + GSAP. No backend; progress, language and stamps live in localStorage.

## Run

    npm install
    npm run dev       # local development
    npm run build     # static site in dist/ — host anywhere (GitHub Pages, Netlify, Cloudflare Pages)

## Where to edit

| What | File |
|---|---|
| All 31 days (stories, facts, coordinates, photos, questions) | `src/data/days.ts` |
| Dates, timezone, preview mode, final letter | `src/data/config.ts` |
| Interface text EN/UA | `src/data/i18n.ts` |
| Map geometry (generated) | `src/data/geo.ts` |

Preview all 31 days: add `#preview` to the URL, or set `previewMode: true` in `config.ts`.
Force a specific "today": `currentAvailableDay: 12`.

## Photos

Drop real photographs into `public/destinations/` with exactly these names (WebP or rename the extension in
`days.ts`). Until a file exists, the site shows an atmospheric placeholder labelled **PHOTO NEEDED** with the
expected path. Use photos you have the right to use (your own, or Wikimedia Commons with attribution).

## Schedule reconciliation

The brief lists 25 original entries plus 7 additional ones = 32 items for 31 dates.
- Fixed dates from the brief: Dec 2, 18, 19, 24, 25, 26, 31.
- **Original #25 "Shchedryk" is merged into the Dec 31 finale "Shchedryk and Shchedryi Vechir"** (same subject).
- The remaining 24 original entries fill the 24 free dates in their original order.

Location choices made where the brief gave none: Dec 25 Christmas → Pyrohiv open-air museum, Kyiv;
Dec 26 Dnipro River → near Cherkasy; Dec 31 finale → Tulchyn, where Leontovych lived and worked.

| Date | Destination | From the brief | Main photo | Detail photo |
|---|---|---|---|---|
| Dec 1 | Kyiv | Original #1 | public/destinations/kyiv-golden-gates.webp | public/destinations/kyiv-golden-gates-detail.webp |
| Dec 2 | Chornobyl Zone | Additional · fixed Dec 2 | public/destinations/chornobyl-nature.webp | public/destinations/chornobyl-nature-detail.webp |
| Dec 3 | Chernihiv | Original #2 | public/destinations/chernihiv-spassky-cathedral.webp | public/destinations/chernihiv-spassky-cathedral-detail.webp |
| Dec 4 | Kharkiv | Original #3 | public/destinations/kharkiv-derzhprom.webp | public/destinations/kharkiv-derzhprom-detail.webp |
| Dec 5 | Opishnia | Original #4 | public/destinations/opishnia-pottery.webp | public/destinations/opishnia-pottery-detail.webp |
| Dec 6 | Poltava | Original #5 | public/destinations/poltava-eneida.webp | public/destinations/poltava-eneida-detail.webp |
| Dec 7 | Petrykivka | Original #6 | public/destinations/petrykivka-painting.webp | public/destinations/petrykivka-painting-detail.webp |
| Dec 8 | Dnipro | Original #7 | public/destinations/dnipro-space-city.webp | public/destinations/dnipro-space-city-detail.webp |
| Dec 9 | Khortytsia | Original #8 | public/destinations/khortytsia-island.webp | public/destinations/khortytsia-island-detail.webp |
| Dec 10 | Olbia | Original #9 | public/destinations/olbia-ruins.webp | public/destinations/olbia-ruins-detail.webp |
| Dec 11 | Odesa | Original #10 | public/destinations/odesa-potemkin-stairs.webp | public/destinations/odesa-potemkin-stairs-detail.webp |
| Dec 12 | Uman | Original #11 | public/destinations/uman-sofiyivka.webp | public/destinations/uman-sofiyivka-detail.webp |
| Dec 13 | Vinnytsia | Original #12 | public/destinations/vinnytsia-fountain.webp | public/destinations/vinnytsia-fountain-detail.webp |
| Dec 14 | Khotyn | Original #13 | public/destinations/khotyn-fortress.webp | public/destinations/khotyn-fortress-detail.webp |
| Dec 15 | Kamianets-Podilskyi | Original #14 | public/destinations/kamianets-podilskyi.webp | public/destinations/kamianets-podilskyi-detail.webp |
| Dec 16 | Optymistychna Cave | Original #15 | public/destinations/optymistychna-cave.webp | public/destinations/optymistychna-cave-detail.webp |
| Dec 17 | Chernivtsi | Original #16 | public/destinations/chernivtsi-residence.webp | public/destinations/chernivtsi-residence-detail.webp |
| Dec 18 | Yaremche | Additional · fixed Dec 18 | public/destinations/yaremche-dovbush-trail.webp | public/destinations/yaremche-dovbush-trail-detail.webp |
| Dec 19 | Hoverla | Additional · fixed Dec 19 | public/destinations/hoverla.webp | public/destinations/hoverla-detail.webp |
| Dec 20 | Synevyr | Original #17 | public/destinations/synevyr-lake.webp | public/destinations/synevyr-lake-detail.webp |
| Dec 21 | Uzhhorod | Original #18 | public/destinations/uzhhorod-sakura.webp | public/destinations/uzhhorod-sakura-detail.webp |
| Dec 22 | Lviv | Original #19 | public/destinations/lviv-coffee.webp | public/destinations/lviv-coffee-detail.webp |
| Dec 23 | Lutsk | Original #20 | public/destinations/lutsk-lubart-castle.webp | public/destinations/lutsk-lubart-castle-detail.webp |
| Dec 24 | Lake Svityaz | Additional · fixed Dec 24 | public/destinations/shatsk-svityaz.webp | public/destinations/shatsk-svityaz-detail.webp |
| Dec 25 | Ukrainian Christmas | Additional · fixed Dec 25 | public/destinations/ukrainian-christmas.webp | public/destinations/ukrainian-christmas-detail.webp |
| Dec 26 | The Dnipro River | Additional · fixed Dec 26 | public/destinations/dnipro-river.webp | public/destinations/dnipro-river-detail.webp |
| Dec 27 | Kyiv | Original #21 | public/destinations/kyiv-arsenalna.webp | public/destinations/kyiv-arsenalna-detail.webp |
| Dec 28 | Kyiv | Original #22 | public/destinations/kyiv-house-with-chimaeras.webp | public/destinations/kyiv-house-with-chimaeras-detail.webp |
| Dec 29 | Kyiv | Original #23 | public/destinations/kyiv-st-sophia.webp | public/destinations/kyiv-st-sophia-detail.webp |
| Dec 30 | Kyiv | Original #24 | public/destinations/kyiv-st-andrews-church.webp | public/destinations/kyiv-st-andrews-church-detail.webp |
| Dec 31 | Shchedryi Vechir | Additional · fixed Dec 31 + merged Original #25 | public/destinations/shchedryk-shchedryi-vechir.webp | public/destinations/shchedryk-shchedryi-vechir-detail.webp |

## Map data

Oblast boundaries: github.com/EugeneBorshch/ukraine_geojson (OpenStreetMap-derived). Projected equirectangularly at
48.5°N. Contour lines are a stylised elevation field (Carpathians, Crimean Mountains, Podillia, Donets Ridge) — decorative,
not survey data. Rivers are simplified lines.
