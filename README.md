# UKRAINE — 31 DAYS OF DISCOVERY

A cinematic, bilingual (EN/UA) advent calendar: welcome screen → topographic map of Ukraine (Crimea included)
→ camera flight to a destination → dive into a full-screen discovery page → travel passport → December 31 finale.

Stack: React 18 + TypeScript + Vite + GSAP. No backend; progress, language and stamps live in localStorage.

## Run

    npm install
    npm run dev       # local development
    npm run build     # static site in dist/ — host anywhere (GitHub Pages, Netlify, Cloudflare Pages)

## Publish on GitHub Pages

1. Create a new repository on GitHub (for example `ukraine-advent`).
2. Upload every file and folder from this project (drag & drop on the repository page → Commit). `node_modules` is not needed.
3. Repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab: the "Deploy to GitHub Pages" workflow builds the site (about a minute).
5. Your link: `https://<your-username>.github.io/<repository-name>/` — send it to your friend.

Every later change you commit to `main` republishes the site automatically.
Photos load straight from Wikimedia Commons; to bundle them in the repository instead, run
`bash scripts/download-photos.sh` locally and commit `public/destinations/`.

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

Every day now has two real photographs from Wikimedia Commons (main + "Look closer"), listed in `src/data/photos.ts`
with author, licence and a link to the original page. The credit is shown on each day's page.

The site loads each photo in this order: a local copy in `public/destinations/` → the original on Wikimedia Commons →
an atmospheric placeholder. To bundle the photos with the site (recommended, works offline and inside sandboxed viewers):

    bash scripts/download-photos.sh
    npm run build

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

## Photo credits (Wikimedia Commons)

| Day | Photo | Author | Licence |
|---|---|---|---|
| 1  | [Golden Gate Kiev 2018 G1.jpg](https://commons.wikimedia.org/wiki/File:Golden_Gate_Kiev_2018_G1.jpg) | George Chernilevsky | Public domain |
| 1 (detail) | [Руїни Золотих воріт у Києві 03.jpg](https://commons.wikimedia.org/wiki/File:%D0%A0%D1%83%D1%97%D0%BD%D0%B8_%D0%97%D0%BE%D0%BB%D0%BE%D1%82%D0%B8%D1%85_%D0%B2%D0%BE%D1%80%D1%96%D1%82_%D1%83_%D0%9A%D0%B8%D1%94%D0%B2%D1%96_03.jpg) | Vi Ko | CC BY-SA 4.0 |
| 2  | [Horses in Chernobyl, Ukraine.jpg](https://commons.wikimedia.org/wiki/File:Horses_in_Chernobyl%2C_Ukraine.jpg) | Xopc | CC BY-SA 2.5 |
| 2 (detail) | [Przewalski’s horse in Chernobyl.jpg](https://commons.wikimedia.org/wiki/File:Przewalski%E2%80%99s_horse_in_Chernobyl.jpg) | Quintin Soloviev | CC BY 4.0 |
| 3  | [2016 Спасо-Преображенський собор Чернігів.jpg](https://commons.wikimedia.org/wiki/File:2016_%D0%A1%D0%BF%D0%B0%D1%81%D0%BE-%D0%9F%D1%80%D0%B5%D0%BE%D0%B1%D1%80%D0%B0%D0%B6%D0%B5%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%81%D0%BE%D0%B1%D0%BE%D1%80_%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2.jpg) | Nomad0212 | CC BY-SA 4.0 |
| 3 (detail) | [Антонієві печери. Чернігів. Каплиця.jpg](https://commons.wikimedia.org/wiki/File:%D0%90%D0%BD%D1%82%D0%BE%D0%BD%D1%96%D1%94%D0%B2%D1%96_%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D0%B8._%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2._%D0%9A%D0%B0%D0%BF%D0%BB%D0%B8%D1%86%D1%8F.jpg) | Star61 | CC BY-SA 4.0 |
| 4  | [Держпром 133.jpg](https://commons.wikimedia.org/wiki/File:%D0%94%D0%B5%D1%80%D0%B6%D0%BF%D1%80%D0%BE%D0%BC_133.jpg) | Andreeva Aliona01 | CC BY-SA 4.0 |
| 4 (detail) | [Display with Period Image of Derzhprom Building - Museum in Derzhprom - Kharkiv (Kharkov) - Ukraine (30095276488).jpg](https://commons.wikimedia.org/wiki/File:Display_with_Period_Image_of_Derzhprom_Building_-_Museum_in_Derzhprom_-_Kharkiv_%28Kharkov%29_-_Ukraine_%2830095276488%29.jpg) | Adam Jones | CC BY-SA 2.0 |
| 5  | [Глиняна маслянка (масельничка) з рослинами з Опішні.jpg](https://commons.wikimedia.org/wiki/File:%D0%93%D0%BB%D0%B8%D0%BD%D1%8F%D0%BD%D0%B0_%D0%BC%D0%B0%D1%81%D0%BB%D1%8F%D0%BD%D0%BA%D0%B0_%28%D0%BC%D0%B0%D1%81%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%87%D0%BA%D0%B0%29_%D0%B7_%D1%80%D0%BE%D1%81%D0%BB%D0%B8%D0%BD%D0%B0%D0%BC%D0%B8_%D0%B7_%D0%9E%D0%BF%D1%96%D1%88%D0%BD%D1%96.jpg) | Ягайло Хмельницький | CC0 |
| 5 (detail) | [Українська глиняна іграшка-свищик у формі птаха. Опішня. Полтавщина 02.jpg](https://commons.wikimedia.org/wiki/File:%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B0_%D0%B3%D0%BB%D0%B8%D0%BD%D1%8F%D0%BD%D0%B0_%D1%96%D0%B3%D1%80%D0%B0%D1%88%D0%BA%D0%B0-%D1%81%D0%B2%D0%B8%D1%89%D0%B8%D0%BA_%D1%83_%D1%84%D0%BE%D1%80%D0%BC%D1%96_%D0%BF%D1%82%D0%B0%D1%85%D0%B0._%D0%9E%D0%BF%D1%96%D1%88%D0%BD%D1%8F._%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%89%D0%B8%D0%BD%D0%B0_02.jpg) | Мандрівниця | CC BY-SA 4.0 |
| 6  | [ГалушкиПолтава.jpg](https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%BB%D1%83%D1%88%D0%BA%D0%B8%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0.jpg) | Akva 1984 | CC BY-SA 4.0 |
| 6 (detail) | [Галушки полтавські 1.jpg](https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%BB%D1%83%D1%88%D0%BA%D0%B8_%D0%BF%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D1%8C%D0%BA%D1%96_1.jpg) | Samurai2593 | CC BY-SA 4.0 |
| 7  | [Петриківській розпис 01.jpg](https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%82%D1%80%D0%B8%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D1%96%D0%B9_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81_01.jpg) | Sunshine ND | CC BY-SA 4.0 |
| 7 (detail) | [Петриківський розпис.jpg](https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%82%D1%80%D0%B8%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81.jpg) | QovaPhotographer | CC BY-SA 4.0 |
| 8  | [Dnipro-city Panorama.jpg](https://commons.wikimedia.org/wiki/File:Dnipro-city_Panorama.jpg) | Gnesener1900 | CC BY-SA 3.0 |
| 8 (detail) | [Korpus55.jpg](https://commons.wikimedia.org/wiki/File:Korpus55.jpg) | Segrspace | CC BY-SA 4.0 |
| 9  | [Khortytsia 2021 G7.jpg](https://commons.wikimedia.org/wiki/File:Khortytsia_2021_G7.jpg) | George Chernilevsky | CC BY-SA 4.0 |
| 9 (detail) | [Zaporizhian Oak 20230401 (3).jpg](https://commons.wikimedia.org/wiki/File:Zaporizhian_Oak_20230401_%283%29.jpg) | NikolaSkuridin | CC BY-SA 4.0 |
| 10  | [Ольвія-69d.jpg](https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BB%D1%8C%D0%B2%D1%96%D1%8F-69d.jpg) | Adzhygyr | CC BY-SA 4.0 |
| 10 (detail) | [Olbian dolphin coins.jpg](https://commons.wikimedia.org/wiki/File:Olbian_dolphin_coins.jpg) | Krigore | CC BY-SA 4.0 |
| 11  | [Potěmkinovy schody.jpg](https://commons.wikimedia.org/wiki/File:Pot%C4%9Bmkinovy_schody.jpg) | Dezidor | Public domain |
| 11 (detail) | [Potemkin stairs, Odessa.jpg](https://commons.wikimedia.org/wiki/File:Potemkin_stairs%2C_Odessa.jpg) | DIMSFIKAS | CC BY-SA 3.0 |
| 12  | [Софіївка Умань.jpg](https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BE%D1%84%D1%96%D1%97%D0%B2%D0%BA%D0%B0_%D0%A3%D0%BC%D0%B0%D0%BD%D1%8C.jpg) | Наталія Герасименко | CC BY-SA 3.0 |
| 12 (detail) | [Підземна ріка Стікс (Річка підземна Ахеронт P1260704.jpg](https://commons.wikimedia.org/wiki/File:%D0%9F%D1%96%D0%B4%D0%B7%D0%B5%D0%BC%D0%BD%D0%B0_%D1%80%D1%96%D0%BA%D0%B0_%D0%A1%D1%82%D1%96%D0%BA%D1%81_%28%D0%A0%D1%96%D1%87%D0%BA%D0%B0_%D0%BF%D1%96%D0%B4%D0%B7%D0%B5%D0%BC%D0%BD%D0%B0_%D0%90%D1%85%D0%B5%D1%80%D0%BE%D0%BD%D1%82_P1260704.jpg) | Posterrr | CC BY-SA 4.0 |
| 13  | [ROSHEN Fountain 2013 21.JPG](https://commons.wikimedia.org/wiki/File:ROSHEN_Fountain_2013_21.JPG) | Center | CC BY-SA 3.0 |
| 13 (detail) | [Trammirage.jpg](https://commons.wikimedia.org/wiki/File:Trammirage.jpg) | StarVal12 | CC BY-SA 4.0 |
| 14  | [73-250-0001 Khotyn Fortress RB 18.jpg](https://commons.wikimedia.org/wiki/File:73-250-0001_Khotyn_Fortress_RB_18.jpg) | Rbrechko | CC BY-SA 4.0 |
| 14 (detail) | [Хотинська фортеця - мури (cropped).jpg](https://commons.wikimedia.org/wiki/File:%D0%A5%D0%BE%D1%82%D0%B8%D0%BD%D1%81%D1%8C%D0%BA%D0%B0_%D1%84%D0%BE%D1%80%D1%82%D0%B5%D1%86%D1%8F_-_%D0%BC%D1%83%D1%80%D0%B8_%28cropped%29.jpg) | Антон Супруненко | CC BY-SA 4.0 |
| 15  | [Стара фортеця.jpg](https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%B0%D1%80%D0%B0_%D1%84%D0%BE%D1%80%D1%82%D0%B5%D1%86%D1%8F.jpg) | Богдан Репетило | CC BY-SA 3.0 |
| 15 (detail) | [Турецький мінарет, м. Кам'янець-Подільський, вул. Татарська, 20.jpg](https://commons.wikimedia.org/wiki/File:%D0%A2%D1%83%D1%80%D0%B5%D1%86%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BC%D1%96%D0%BD%D0%B0%D1%80%D0%B5%D1%82%2C_%D0%BC._%D0%9A%D0%B0%D0%BC%27%D1%8F%D0%BD%D0%B5%D1%86%D1%8C-%D0%9F%D0%BE%D0%B4%D1%96%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9%2C_%D0%B2%D1%83%D0%BB._%D0%A2%D0%B0%D1%82%D0%B0%D1%80%D1%81%D1%8C%D0%BA%D0%B0%2C_20.jpg) | Педагог Світлана | CC BY-SA 4.0 |
| 16  | [Оптимістична (печера).jpg](https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BF%D1%82%D0%B8%D0%BC%D1%96%D1%81%D1%82%D0%B8%D1%87%D0%BD%D0%B0_%28%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D0%B0%29.jpg) | Педагог Світлана | CC BY-SA 4.0 |
| 16 (detail) | [Вхід у печеру Оптимістична (2).jpg](https://commons.wikimedia.org/wiki/File:%D0%92%D1%85%D1%96%D0%B4_%D1%83_%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D1%83_%D0%9E%D0%BF%D1%82%D0%B8%D0%BC%D1%96%D1%81%D1%82%D0%B8%D1%87%D0%BD%D0%B0_%282%29.jpg) | Педагог Світлана | CC BY-SA 4.0 |
| 17  | [2017 - Чернівці - Резиденція митрополитів Буковини і Далмації - панорама.jpg](https://commons.wikimedia.org/wiki/File:2017_-_%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B2%D1%86%D1%96_-_%D0%A0%D0%B5%D0%B7%D0%B8%D0%B4%D0%B5%D0%BD%D1%86%D1%96%D1%8F_%D0%BC%D0%B8%D1%82%D1%80%D0%BE%D0%BF%D0%BE%D0%BB%D0%B8%D1%82%D1%96%D0%B2_%D0%91%D1%83%D0%BA%D0%BE%D0%B2%D0%B8%D0%BD%D0%B8_%D1%96_%D0%94%D0%B0%D0%BB%D0%BC%D0%B0%D1%86%D1%96%D1%97_-_%D0%BF%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D0%B0.jpg) | Moahim | CC BY-SA 4.0 |
| 17 (detail) | [Universitat Czernowitz.jpg](https://commons.wikimedia.org/wiki/File:Universitat_Czernowitz.jpg) | Cosmin Blasciuc | CC0 |
| 18  | [Яремче, водоспад Пробій, 20251210 04.jpg](https://commons.wikimedia.org/wiki/File:%D0%AF%D1%80%D0%B5%D0%BC%D1%87%D0%B5%2C_%D0%B2%D0%BE%D0%B4%D0%BE%D1%81%D0%BF%D0%B0%D0%B4_%D0%9F%D1%80%D0%BE%D0%B1%D1%96%D0%B9%2C_20251210_04.jpg) | Качуровська | CC BY-SA 4.0 |
| 18 (detail) | [Зима над Яремче.jpg](https://commons.wikimedia.org/wiki/File:%D0%97%D0%B8%D0%BC%D0%B0_%D0%BD%D0%B0%D0%B4_%D0%AF%D1%80%D0%B5%D0%BC%D1%87%D0%B5.jpg) | Nata Mostova | CC BY-SA 4.0 |
| 19  | [Карпати взимку. Вид на г.Говерла.JPG](https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D1%80%D0%BF%D0%B0%D1%82%D0%B8_%D0%B2%D0%B7%D0%B8%D0%BC%D0%BA%D1%83._%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%B3.%D0%93%D0%BE%D0%B2%D0%B5%D1%80%D0%BB%D0%B0.JPG) | Маршавин | CC BY-SA 3.0 |
| 19 (detail) | [Говерла 2015.JPG](https://commons.wikimedia.org/wiki/File:%D0%93%D0%BE%D0%B2%D0%B5%D1%80%D0%BB%D0%B0_2015.JPG) | Olexdj | Public domain |
| 20  | [Ранкові промені на Синевирі.jpg](https://commons.wikimedia.org/wiki/File:%D0%A0%D0%B0%D0%BD%D0%BA%D0%BE%D0%B2%D1%96_%D0%BF%D1%80%D0%BE%D0%BC%D0%B5%D0%BD%D1%96_%D0%BD%D0%B0_%D0%A1%D0%B8%D0%BD%D0%B5%D0%B2%D0%B8%D1%80%D1%96.jpg) | Misha Reme | CC BY-SA 4.0 |
| 20 (detail) | [Ursus arctos in Bear Sanctuary in Synevyr1.jpg](https://commons.wikimedia.org/wiki/File:Ursus_arctos_in_Bear_Sanctuary_in_Synevyr1.jpg) | Maxim Gavrilyuk | CC BY-SA 4.0 |
| 21  | [Ужгород "Сакура навесні" - panoramio.jpg](https://commons.wikimedia.org/wiki/File:%D0%A3%D0%B6%D0%B3%D0%BE%D1%80%D0%BE%D0%B4_%22%D0%A1%D0%B0%D0%BA%D1%83%D1%80%D0%B0_%D0%BD%D0%B0%D0%B2%D0%B5%D1%81%D0%BD%D1%96%22_-_panoramio.jpg) | badzeluk | CC BY 3.0 |
| 21 (detail) | [21-101-5013 Uzhgorod Linden Alley DSC 2243.jpg](https://commons.wikimedia.org/wiki/File:21-101-5013_Uzhgorod_Linden_Alley_DSC_2243.jpg) | Haidamac | CC BY-SA 4.0 |
| 22  | [Площа Ринок місто Львів.jpg](https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BB%D0%BE%D1%89%D0%B0_%D0%A0%D0%B8%D0%BD%D0%BE%D0%BA_%D0%BC%D1%96%D1%81%D1%82%D0%BE_%D0%9B%D1%8C%D0%B2%D1%96%D0%B2.jpg) | Шелест Костянтин | CC BY-SA 3.0 |
| 22 (detail) | [Kredens Cafe, Lviv.jpg](https://commons.wikimedia.org/wiki/File:Kredens_Cafe%2C_Lviv.jpg) | Maksym Kozlenko | CC BY-SA 4.0 |
| 23  | [Замок Любарта-08d.jpg](https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D0%9B%D1%8E%D0%B1%D0%B0%D1%80%D1%82%D0%B0-08d.jpg) | Adzhygyr | CC BY-SA 4.0 |
| 23 (detail) | [200-UAH-2021-commemorative-30yearsofIndependence-reverse.jpg](https://commons.wikimedia.org/wiki/File:200-UAH-2021-commemorative-30yearsofIndependence-reverse.jpg) | National Bank of Ukraine | Public domain |
| 24  | [Озеро Світязь з висоти.jpg](https://commons.wikimedia.org/wiki/File:%D0%9E%D0%B7%D0%B5%D1%80%D0%BE_%D0%A1%D0%B2%D1%96%D1%82%D1%8F%D0%B7%D1%8C_%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8.jpg) | Siroga Tsvyd | CC BY-SA 4.0 |
| 24 (detail) | [Шацькі озера 1.jpg](https://commons.wikimedia.org/wiki/File:%D0%A8%D0%B0%D1%86%D1%8C%D0%BA%D1%96_%D0%BE%D0%B7%D0%B5%D1%80%D0%B0_1.jpg) | Yurii-mr | CC BY-SA 3.0 |
| 25  | [Український традиційний Дідух-оберіг - Ukrainian traditional Didukh-amulet.jpg](https://commons.wikimedia.org/wiki/File:%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%82%D1%80%D0%B0%D0%B4%D0%B8%D1%86%D1%96%D0%B9%D0%BD%D0%B8%D0%B9_%D0%94%D1%96%D0%B4%D1%83%D1%85-%D0%BE%D0%B1%D0%B5%D1%80%D1%96%D0%B3_-_Ukrainian_traditional_Didukh-amulet.jpg) | Ifen Igor | CC BY-SA 4.0 |
| 25 (detail) | [Ukrainian Orthodox Christmas in Poland - Kutia - Didukh.JPG](https://commons.wikimedia.org/wiki/File:Ukrainian_Orthodox_Christmas_in_Poland_-_Kutia_-_Didukh.JPG) | Janbies | CC BY-SA 4.0 |
| 26  | [Захід сонця над р.Дніпро (1).jpg](https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D1%85%D1%96%D0%B4_%D1%81%D0%BE%D0%BD%D1%86%D1%8F_%D0%BD%D0%B0%D0%B4_%D1%80.%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE_%281%29.jpg) | Світлана Крючкова | CC BY-SA 4.0 |
| 26 (detail) | [Захід сонця. Дніпро.JPG](https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D1%85%D1%96%D0%B4_%D1%81%D0%BE%D0%BD%D1%86%D1%8F._%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE.JPG) | Vika35325 | CC BY-SA 3.0 |
| 27  | [Станція метро «Арсенальна» 02.jpg](https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%B0%D0%BD%D1%86%D1%96%D1%8F_%D0%BC%D0%B5%D1%82%D1%80%D0%BE_%C2%AB%D0%90%D1%80%D1%81%D0%B5%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%C2%BB_02.jpg) | Максим Яковчук | CC BY-SA 4.0 |
| 27 (detail) | [Arsenalna metro station Kiev 2010 04.jpg](https://commons.wikimedia.org/wiki/File:Arsenalna_metro_station_Kiev_2010_04.jpg) | AMY | CC BY-SA 3.0 |
| 28  | [House with Chimaeras-2020.jpg](https://commons.wikimedia.org/wiki/File:House_with_Chimaeras-2020.jpg) | Romankravchuk | CC BY-SA 4.0 |
| 28 (detail) | [Силует скульптури біля Будинку з химерами в Києві на заході сонця.jpg](https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B8%D0%BB%D1%83%D0%B5%D1%82_%D1%81%D0%BA%D1%83%D0%BB%D1%8C%D0%BF%D1%82%D1%83%D1%80%D0%B8_%D0%B1%D1%96%D0%BB%D1%8F_%D0%91%D1%83%D0%B4%D0%B8%D0%BD%D0%BA%D1%83_%D0%B7_%D1%85%D0%B8%D0%BC%D0%B5%D1%80%D0%B0%D0%BC%D0%B8_%D0%B2_%D0%9A%D0%B8%D1%94%D0%B2%D1%96_%D0%BD%D0%B0_%D0%B7%D0%B0%D1%85%D0%BE%D0%B4%D1%96_%D1%81%D0%BE%D0%BD%D1%86%D1%8F.jpg) | Vadiko | CC BY-SA 4.0 |
| 29  | [80-391-0151 Kyiv St.Sophia's Cathedral RB 18 2.jpg](https://commons.wikimedia.org/wiki/File:80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2.jpg) | Rbrechko | CC BY-SA 4.0 |
| 29 (detail) | [Eucharist mosaic (Saint Sophia Cathedral in Kiev) detail.jpg](https://commons.wikimedia.org/wiki/File:Eucharist_mosaic_%28Saint_Sophia_Cathedral_in_Kiev%29_detail.jpg) | Jacek555 | CC BY-SA 4.0 |
| 30  | [Андріївська церква на світанку.jpg](https://commons.wikimedia.org/wiki/File:%D0%90%D0%BD%D0%B4%D1%80%D1%96%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D1%86%D0%B5%D1%80%D0%BA%D0%B2%D0%B0_%D0%BD%D0%B0_%D1%81%D0%B2%D1%96%D1%82%D0%B0%D0%BD%D0%BA%D1%83.jpg) | Maksym Popelnyukh | CC BY 4.0 |
| 30 (detail) | [Андріївський узвіз 4.jpg](https://commons.wikimedia.org/wiki/File:%D0%90%D0%BD%D0%B4%D1%80%D1%96%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%83%D0%B7%D0%B2%D1%96%D0%B7_4.jpg) | ViktoriaLi | CC BY-SA 4.0 |
| 31  | [Різдво в Криворівні.jpg](https://commons.wikimedia.org/wiki/File:%D0%A0%D1%96%D0%B7%D0%B4%D0%B2%D0%BE_%D0%B2_%D0%9A%D1%80%D0%B8%D0%B2%D0%BE%D1%80%D1%96%D0%B2%D0%BD%D1%96.jpg) | Віталій Попков | CC BY-SA 4.0 |
| 31 (detail) | [Перша хода звіздарів у Полтаві 28.12.2025.jpg](https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%80%D1%88%D0%B0_%D1%85%D0%BE%D0%B4%D0%B0_%D0%B7%D0%B2%D1%96%D0%B7%D0%B4%D0%B0%D1%80%D1%96%D0%B2_%D1%83_%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%96_28.12.2025.jpg) | Марися Лебідь | CC BY-SA 4.0 |
