import type { Discovery, Category } from './types';
import { config } from './config';
import { PHOTOS } from './photos';

/*
  CONTENT — the only file you need to edit to change a day.

  Schedule reconciliation (see README):
  The brief lists 25 original entries + 7 additional = 32 items for 31 dates.
  • Fixed dates from the brief: Dec 2, 18, 19, 24, 25, 26, 31.
  • Original #25 "Shchedryk" and the Dec 31 "Shchedryk and Shchedryi Vechir" finale share one subject,
    so #25 is merged into the Dec 31 finale (its story and fact live there).
  • The remaining 24 original entries fill the 24 free dates strictly in their original order.
  `src` records where each entry came from.
*/

type Raw = {
  slug: string; src: string; cat: Category; ll: [number, number];
  dest: [string, string]; reg: [string, string];
  t: [string, string]; sub: [string, string];
  story: [string, string]; fact: [string, string];
  look: [string, string]; q: [string, string];
  alt: [string, string]; refs?: string[];
  why?: { en: [string, string][]; ua: [string, string][] };
};

const RAW: Raw[] = [
/* 1 */ { slug: 'kyiv-golden-gates', src: 'Original #1', cat: 'history', ll: [50.4489, 30.5133],
  dest: ['Kyiv', 'Київ'], reg: ['Kyiv', 'Київ'],
  t: ['Golden Gates of Kyiv', 'Золоті ворота Києва'], sub: ['The ceremonial entrance to an ancient capital', 'Парадний вхід до давньої столиці'],
  story: [
    'A thousand years ago, travellers approaching Kyiv from the south-west passed through these gates. They were built under Prince Yaroslav the Wise around 1037, as part of the mighty earthen ramparts that protected the city. A small church once stood above the passage. What you see today is a 1982 protective pavilion built over the surviving original masonry — step inside and you are literally walking among eleventh-century stones.',
    'Тисячу років тому мандрівники, що підходили до Києва з південного заходу, проходили саме крізь ці ворота. Їх звели за Ярослава Мудрого близько 1037 року як частину могутніх земляних валів, що боронили місто. Над проїздом колись стояла невелика церква. Те, що ти бачиш сьогодні, — захисний павільйон 1982 року, зведений над уцілілою давньою кладкою. Заходиш усередину — і буквально торкаєшся каміння XI століття.'],
  fact: ['Their name echoes the famous Golden Gate of Constantinople — Kyiv was quietly declaring itself a rival of the greatest city of its age.', 'Назва перегукується зі славетними Золотими воротами Константинополя — так Київ упевнено заявляв, що не поступається найвеличнішому місту тієї доби.'],
  look: ['The original 11th-century ruins preserved inside the pavilion.', 'Оригінальні руїни XI століття всередині павільйону.'],
  q: ['If you could walk through one ancient gate in the world, which would it be?', 'Якби ти могла пройти крізь будь-яку давню браму світу — яку б обрала?'],
  alt: ['The Golden Gates of Kyiv at golden hour', 'Золоті ворота в Києві в золоту годину'] },

/* 2 */ { slug: 'chornobyl-nature', src: 'Additional · fixed Dec 2', cat: 'nature', ll: [51.2763, 30.2219],
  dest: ['Chornobyl Zone', 'Чорнобильська зона'], reg: ['Kyiv region', 'Київщина'],
  t: ['Nature Returns', 'Природа повертається'], sub: ['Where wildlife reclaimed an abandoned land', 'Де дика природа повернула собі покинуту землю'],
  story: [
    'After the 1986 disaster, people left a vast area north of Kyiv. Decades later, the forests, marshes and empty villages tell a surprising story: with humans gone, wildlife moved back in. Scientists track wolves, lynxes, elks, wild boars and birds of prey across the exclusion zone. It is not a healthy paradise — radiation is still there — but it has become one of Europe\'s most striking examples of nature\'s resilience.',
    'Після катастрофи 1986 року люди покинули величезну територію на північ від Києва. Минули десятиліття — і ліси, болота та порожні села розповідають несподівану історію: щойно люди пішли, повернулися звірі. Науковці фіксують у зоні відчуження вовків, рисей, лосів, диких кабанів і хижих птахів. Це не райський куточок — радіація нікуди не зникла, — але зона стала одним із найяскравіших прикладів живучості природи в Європі.'],
  fact: ['Przewalski\'s horses — a rare wild horse species — were introduced here in 1998 as an experiment. They didn\'t just survive: they multiplied.', 'Коні Пржевальського — рідкісний вид диких коней — потрапили сюди 1998 року в межах експерименту. Вони не лише вижили, а й розплодилися.'],
  look: ['Two Przewalski\'s horses on a frosty meadow inside the exclusion zone.', 'Двоє коней Пржевальського на морозному лузі в зоні відчуження.'],
  q: ['Does this make you feel hopeful or sad — or both?', 'Тобі від цього світліше чи сумніше — а може, і те, і те?'],
  alt: ['Przewalski\'s horses walking past a radiation sign in the Chornobyl zone', 'Коні Пржевальського біля знака радіації в Чорнобильській зоні'],
  refs: ['https://www.ctvnews.ca/climate-and-environment/article/chornobyls-radioactive-landscape-is-testament-to-natures-resilience-and-survival-spirit/', 'https://uk.wikipedia.org/wiki/%D0%A7%D0%BE%D1%80%D0%BD%D0%BE%D0%B1%D0%B8%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B0_%D0%B7%D0%BE%D0%BD%D0%B0_%D0%B2%D1%96%D0%B4%D1%87%D1%83%D0%B6%D0%B5%D0%BD%D0%BD%D1%8F', 'https://trips-to-chernobyl.com/uk/koni-przhevalskogo-v-chornobili-czikavi-fakti/'] },

/* 3 */ { slug: 'chernihiv-spassky-cathedral', src: 'Original #2', cat: 'architecture', ll: [51.4915, 31.3060],
  dest: ['Chernihiv', 'Чернігів'], reg: ['Chernihiv region', 'Чернігівщина'],
  t: ['Spassky Cathedral', 'Спасо-Преображенський собор'], sub: ['Older than almost anything else still standing', 'Старший майже за все, що досі стоїть'],
  story: [
    'Prince Mstyslav, brother of Yaroslav the Wise, began this cathedral in the 1030s, when Chernihiv rivalled Kyiv in power. Almost a millennium later it still stands on the high bank of the Desna — one of the oldest surviving churches in Ukraine. Its calm, heavy walls and slender towers feel less like a museum piece and more like a quiet witness to everything that came after.',
    'Князь Мстислав, брат Ярослава Мудрого, заклав цей собор у 1030-х роках, коли Чернігів змагався з Києвом за силу й вплив. Майже тисячу років потому він досі стоїть на високому березі Десни — одна з найдавніших уцілілих церков України. Його спокійні масивні стіни й стрункі вежі здаються не музейним експонатом, а тихим свідком усього, що було потім.'],
  fact: ['Beneath Chernihiv lie the Antonii Caves — an underground monastery dug in the 11th century, with passages, chapels and cells hidden in the hill.', 'Під Черніговом ховаються Антонієві печери — підземний монастир, викопаний у XI столітті, з ходами, храмами й келіями просто в пагорбі.'],
  look: ['A chapel inside the Antonii Caves.', 'Каплиця всередині Антонієвих печер.'],
  q: ['Would you dare to explore an underground monastery?', 'Наважилася б ти спуститися в підземний монастир?'],
  alt: ['Spassky Cathedral in Chernihiv', 'Спаський собор у Чернігові'] },

/* 4 */ { slug: 'kharkiv-derzhprom', src: 'Original #3', cat: 'architecture', ll: [50.0050, 36.2290],
  dest: ['Kharkiv', 'Харків'], reg: ['Kharkiv region', 'Харківщина'],
  t: ['Derzhprom', 'Держпром'], sub: ['A concrete dream of the future — and a symbol of a city that stands', 'Бетонна мрія про майбутнє — і символ міста, яке встояло'],
  story: [
    'Imagine 1925. Kharkiv is the capital of Soviet Ukraine, and on an empty field the city decides to build its future: a "House of State Industry". Three years later it is finished — towers of concrete and glass, linked by bridges high above the square, with no columns and no decoration, just bold geometry. Nothing like it had ever been built here. Almost a hundred years on, Derzhprom is still the largest civilian building in the Constructivist style in the world, and the face of Kharkiv on every postcard.',
    'Уяви 1925 рік. Харків — столиця радянської України, і просто на порожньому полі місто вирішує збудувати своє майбутнє — «Будинок державної промисловості». За три роки він готовий: вежі з бетону й скла, з’єднані переходами високо над площею, без колон і прикрас — лише смілива геометрія. Нічого подібного тут ще не бачили. Майже за сто років Держпром досі найбільша у світі цивільна будівля в стилі конструктивізму — і обличчя Харкова на кожній листівці.'],
  fact: ['When a Russian glide bomb hit Derzhprom in October 2024, UNESCO used its "special monitoring" mechanism for the first time in its history — and started with this building.', 'Коли у жовтні 2024 року в Держпром влучила російська авіабомба, ЮНЕСКО вперше у своїй історії застосувало механізм «спеціального моніторингу» — і почало саме з цієї будівлі.'],
  why: {
    en: [
      ['Unlike anything before it', 'Constructivism said a building should look like what it does — no columns, no ornament, only volumes, glass and light. Derzhprom is that idea at full scale: the largest civilian Constructivist building in the world.'],
      ['Built in three years', 'Work began in 1925 and finished in 1928 — at astonishing speed for a building of this size. It was meant to show that the young capital could build the future right now.'],
      ['A whole square as its stage', 'Derzhprom closes Freedom Square, one of the largest squares in Europe. Stand in the middle and the towers seem to step towards you — the view the architects designed it for.'],
      ['Protected by the whole world', 'It has been on UNESCO\'s Tentative World Heritage List since 2017, and since 2023 on the international list of cultural property under enhanced protection.'],
      ['It still stands', 'In 2024 it was hit by Russian strikes — windows blown out, a corner damaged. Kharkiv patched it up the very same day. Today Derzhprom is not only architecture, it is a symbol of a city that refuses to break.'],
    ],
    ua: [
      ['Не схожий ні на що до нього', 'Конструктивізм казав: будівля має виглядати так, як вона працює, — без колон і ліпнини, лише об’єми, скло й світло. Держпром — ця ідея в повну силу: найбільша у світі цивільна будівля в цьому стилі.'],
      ['Збудували за три роки', 'Будівництво почали 1925-го й завершили 1928-го — неймовірно швидко для такої махини. Він мав показати, що молода столиця будує майбутнє вже зараз.'],
      ['Ціла площа як сцена', 'Держпром замикає майдан Свободи — одну з найбільших площ Європи. Стань посередині — і вежі ніби крокують тобі назустріч. Саме на цей погляд його й задумували.'],
      ['Його бережуть усім світом', 'З 2017 року він у Попередньому списку Всесвітньої спадщини ЮНЕСКО, а з 2023-го — у міжнародному списку культурних цінностей під посиленим захистом.'],
      ['Він встояв', 'У 2024 році в нього влучали російські удари — вибиті вікна, зруйнований кут. Харків латав його того ж дня. Сьогодні Держпром — не лише архітектура, а символ міста, яке не зламати.'],
    ],
  },
  look: ['An archive photograph of Derzhprom on display in the building\'s own museum.', 'Архівне фото Держпрому в музеї всередині самої будівлі.'],
  q: ['Do you prefer old-world charm or bold modern buildings?', 'Тобі ближчий старовинний шарм чи сміливі модерні будівлі?'],
  alt: ['Derzhprom building on Freedom Square in Kharkiv', 'Держпром на майдані Свободи в Харкові'],
  refs: ['https://mcsc.gov.ua/en/news/derzhprom-after-the-attack-what-is-known-about-the-condition-of-the-monument-following-the-russian-strike', 'https://life.pravda.com.ua/culture/ruynuvannya-derzhpromu-yunesko-vvela-mehanizm-specmonitoringu-305341/'] },

/* 5 */ { slug: 'opishnia-pottery', src: 'Original #4', cat: 'craft', ll: [49.9600, 34.6100],
  dest: ['Opishnia', 'Опішня'], reg: ['Poltava region', 'Полтавщина'],
  t: ['The Capital of Ukrainian Pottery', 'Столиця українського гончарства'], sub: ['Where clay has been turned for centuries', 'Де глину крутять на крузі століттями'],
  story: [
    'In the small town of Opishnia, pottery is not a hobby — it is identity. Local clay is rich, and generations of potters have shaped bowls, jugs and fantastical figures from it. The town is home to the National Museum of Ukrainian Pottery, and its workshops still smell of wet earth and kiln smoke. Opishnia pieces are instantly recognisable: warm terracotta, bold strokes, playful animals.',
    'У невеличкій Опішні гончарство — не хобі, а ідентичність. Місцева глина багата, і покоління майстрів ліпили з неї миски, глеки й фантастичні фігурки. Тут працює Національний музей-заповідник українського гончарства, а в майстернях досі пахне мокрою землею й димом печей. Опішнянські речі впізнаєш одразу: теплий теракотовий колір, сміливі мазки, кумедні звірята.'],
  fact: ['Local artisans make clay whistles — little birds, rams and horses that actually sing when you blow into them.', 'Місцеві майстри роблять глиняні свищики — пташок, баранців і коників, які справді співають, якщо в них подути.'],
  look: ['Hand-painted ceramic whistles shaped like animals.', 'Розписні керамічні свищики у формі звірят.'],
  q: ['If you had a clay whistle, which animal would it be?', 'Якби в тебе був глиняний свищик — яким звірятком він би був?'],
  alt: ['Traditional Opishnia pottery and clay whistles', 'Традиційна опішнянська кераміка та глиняні свищики'] },

/* 6 */ { slug: 'poltava-eneida', src: 'Original #5', cat: 'culture', ll: [49.5883, 34.5514],
  dest: ['Poltava', 'Полтава'], reg: ['Poltava region', 'Полтавщина'],
  t: ['Eneida and Ukrainian Literature', '«Енеїда» і українська література'], sub: ['A Roman epic, retold with Cossack humour', 'Римський епос, переказаний із козацьким гумором'],
  story: [
    'In 1798, a poem appeared that changed everything. Ivan Kotliarevsky, a Poltava native, took Virgil\'s solemn Aeneid and turned its Trojan heroes into cheerful, hard-drinking Cossacks — and he wrote it in the living language people actually spoke. Eneida became the starting point of modern Ukrainian literature. Poltava still feels like Kotliarevsky\'s town: green, generous and fond of a good joke.',
    '1798 року з’явилася поема, яка змінила все. Полтавець Іван Котляревський узяв урочисту «Енеїду» Вергілія й перетворив троянських героїв на веселих козаків-гуляк — і написав це живою мовою, якою говорили люди. Так «Енеїда» стала початком нової української літератури. Полтава й досі відчувається містом Котляревського: зелена, щедра й охоча до доброго жарту.'],
  fact: ['Poltava has a monument to its favourite dish — halushky, soft dumplings — shaped like a giant bowl with a spoon.', 'У Полтаві є пам’ятник улюбленій страві — галушкам: велетенська миска з ложкою.'],
  look: ['A bowl of the real thing — Poltava halushky with sour cream.', 'А це справжні полтавські галушки зі сметаною.'],
  q: ['Which book would you rewrite with a sense of humour?', 'Яку книжку ти б переписала з гумором?'],
  alt: ['Poltava and a bowl of traditional halushky', 'Полтава і миска традиційних галушок'] },

/* 7 */ { slug: 'petrykivka-painting', src: 'Original #6', cat: 'craft', ll: [48.7330, 34.6300],
  dest: ['Petrykivka', 'Петриківка'], reg: ['Dnipropetrovsk region', 'Дніпропетровщина'],
  t: ['The Magic of Petrykivka Painting', 'Магія петриківського розпису'], sub: ['Flowers that never fade', 'Квіти, що ніколи не в’януть'],
  story: [
    'In the village of Petrykivka, artists paint gardens that could exist only in a dream: guelder-rose, peonies, curling leaves and fiery birds. Once these patterns decorated the white walls of village houses; today they cover boxes, plates and canvases. In 2013, Petrykivka painting was included in UNESCO\'s Representative List of the Intangible Cultural Heritage of Humanity.',
    'У селі Петриківка художники малюють сади, які можуть існувати лише уві сні: калину, півонії, кучеряве листя й вогняних птахів. Колись ці візерунки прикрашали білені стіни хат, а тепер — скриньки, тарілки й полотна. 2013 року петриківський розпис внесли до Репрезентативного списку нематеріальної культурної спадщини людства ЮНЕСКО.'],
  fact: ['Traditional artists use brushes made from cat hair to draw the finest lines — and paint some elements with their fingertips.', 'Майстри традиційно малюють найтонші лінії пензликом із котячої шерсті, а деякі елементи — просто пальцями.'],
  look: ['Petrykivka painting on kitchen boards — the tradition lives on in everyday things.', 'Петриківський розпис на кухонних дошках — традиція живе в щоденних речах.'],
  q: ['What would you paint on your own wall?', 'Що б ти намалювала на власній стіні?'],
  alt: ['Close-up of colourful Petrykivka floral painting', 'Яскравий петриківський квітковий розпис зблизька'] },

/* 8 */ { slug: 'dnipro-space-city', src: 'Original #7', cat: 'science', ll: [48.4647, 35.0462],
  dest: ['Dnipro', 'Дніпро'], reg: ['Dnipropetrovsk region', 'Дніпропетровщина'],
  t: ['Ukraine\'s Space City', 'Космічне місто України'], sub: ['Rockets, engineers and a very wide river', 'Ракети, інженери й дуже широка річка'],
  story: [
    'For decades Dnipro was a closed city — and for a reason. Its design bureau and factory became among the world\'s major centres of rocket and aerospace engineering. Generations of Ukrainian engineers designed launch vehicles and satellites here. Today the city is open, energetic and stretched along one of the widest parts of the Dnipro River, with a long riverside promenade.',
    'Десятиліттями Дніпро був закритим містом — і недарма. Тутешнє конструкторське бюро й завод стали одними з провідних світових центрів ракетно-космічної техніки. Покоління українських інженерів створювали тут ракети-носії та супутники. Сьогодні місто відкрите, енергійне й розкинулося вздовж однієї з найширших ділянок Дніпра з довгою набережною.'],
  fact: ['Rockets developed in Dnipro have launched satellites for many countries around the world.', 'Ракети, розроблені в Дніпрі, виводили на орбіту супутники багатьох країн світу.'],
  look: ['The Pivdenne design bureau, where Ukrainian rockets are designed — with a rocket at the entrance.', 'КБ «Південне», де проєктують українські ракети, — з ракетою біля входу.'],
  q: ['Would you go to space if you had the chance?', 'Полетіла б ти в космос, якби випала нагода?'],
  alt: ['Dnipro towers above the river and a sailboat', 'Вежі Дніпра над річкою і вітрильник'] },

/* 9 */ { slug: 'khortytsia-island', src: 'Original #8', cat: 'history', ll: [47.8400, 35.0800],
  dest: ['Khortytsia', 'Хортиця'], reg: ['Zaporizhzhia', 'Запоріжжя'],
  t: ['The Island of Cossack Heritage', 'Острів козацької слави'], sub: ['Granite cliffs in the middle of the Dnipro', 'Гранітні скелі посеред Дніпра'],
  story: [
    'Khortytsia is the largest island on the Dnipro River, about twelve kilometres of steppe, oak groves and granite cliffs. Beyond the old rapids, this was the land of the Zaporizhian Cossacks — free warriors who built their fortified Sich on the river\'s islands. Today the island is a national reserve, where you can stand on the rocks and watch the Dnipro split around you.',
    'Хортиця — найбільший острів на Дніпрі: близько дванадцяти кілометрів степу, дібров і гранітних скель. За колишніми порогами тут була земля запорозьких козаків — вільних воїнів, що будували свої укріплені Січі на дніпровських островах. Нині острів — національний заповідник, і можна стати на скелі й дивитися, як Дніпро розходиться довкола тебе.'],
  fact: ['The island is linked to the legendary Zaporizhian Oak, believed to have lived for around seven centuries — legend says Cossacks gathered in its shade.', 'З островом пов’язаний легендарний Запорозький дуб, якому, за переказами, було близько семи століть. Кажуть, у його тіні збиралися козаки.'],
  look: ['The wooden gates of the reconstructed Cossack fortress.', 'Дерев’яні ворота відтвореної козацької фортеці.'],
  q: ['Where do you go when you need to feel free?', 'Куди ти йдеш, коли хочеш відчути свободу?'],
  alt: ['The Cossack fortress on Khortytsia above the Dnipro', 'Козацька фортеця на Хортиці над Дніпром'],
  refs: ['https://commons.wikimedia.org/w/index.php?search=Khortytsia&title=Special%3AMediaSearch&type=image'] },

/* 10 */ { slug: 'henichesk-pink-lake', src: 'Original #9 (Olbia) — replaced at the author\'s request', cat: 'nature', ll: [46.0600, 34.8600],
  dest: ['Henichesk Pink Lake', 'Рожеве озеро'], reg: ['Arabat Spit, Kherson region (temporarily occupied)', 'Арабатська стрілка, Херсонщина (тимчасово окупована)'],
  t: ['The Pink Lake of Henichesk', 'Генічеське рожеве озеро'], sub: ['A lake where salt is born before your eyes', 'Озеро, де сіль народжується просто на очах'],
  story: [
    'At the very start of the Arabat Spit — a thin ribbon of sand between the Sea of Azov and the Syvash — lies a lake that looks unreal. On maps it is Henichesk Lake, but locals and travellers simply call it the Pink Lake. The water is barely ankle-deep, edged with crusts of white salt and rows of old wooden posts left from the salt works. On a calm day the sky reflects in the pink brine, and it feels like walking on the edge of another planet. Since 2022 this land has been under temporary Russian occupation.',
    'На самому початку Арабатської стрілки — тонкої смуги піску між Азовським морем і Сивашем — лежить озеро, яке здається нереальним. На картах воно Генічеське, але і місцеві, і мандрівники звуть його просто Рожевим. Вода тут ледве по кісточки, береги вкриті білою кіркою солі й рядами старих дерев’яних стовпів колишнього солепромислу. У тиху погоду небо віддзеркалюється в рожевій ропі — і здається, що ти на краю іншої планети. З 2022 року ця земля тимчасово окупована Росією.'],
  fact: ['The lake is pink because of a tiny salt-loving alga, Dunaliella salina. Under the sun it produces beta-carotene — the same pigment that colours carrots — so the brine and salt here have long been valued in medicine and cosmetics.', 'Озеро рожеве завдяки крихітній водорості Dunaliella salina, яка любить сіль. Під сонцем вона виробляє бета-каротин — той самий пігмент, що й у моркві, — тож тутешню ропу й сіль здавна цінують у медицині та косметології.'],
  why: {
    en: [
      ['Salt you can pick up', 'Visitors used to walk out onto the lake and break off salt crystals with their own hands — the most unusual souvenir in Ukraine.'],
      ['Old salt works', 'Salt has been harvested here since the 19th century. The wooden posts standing in the water are what remains of the old salt fields.'],
      ['Sacred salt', 'For ancient peoples, salt was as precious as the sun that helped make it — places like this lake were considered holy.'],
      ['Waiting to come home', 'Since 2022 the lake has been under occupation, and recent footage shows it drying out. It is one of the places Ukrainians dream of seeing free again.'],
    ],
    ua: [
      ['Сіль можна взяти в руки', 'Мандрівники заходили просто на озеро й відламували кристали солі власноруч — найнезвичайніший сувенір в Україні.'],
      ['Старий солепромисел', 'Сіль тут добували ще з XIX століття. Дерев’яні стовпи у воді — це те, що лишилося від давніх соляних полів.'],
      ['Священна сіль', 'Для давніх народів сіль була такою ж цінною, як сонце, що допомагало її отримувати, — тож такі озера вважали святими місцями.'],
      ['Чекає повернення додому', 'З 2022 року озеро в окупації, і нові кадри показують, як воно пересихає. Це одне з місць, яке українці мріють знову побачити вільним.'],
    ],
  },
  look: ['Old salt-works posts standing in the pink brine.', 'Старі стовпи солепромислу в рожевій ропі.'],
  q: ['Would you like to walk on a pink lake one day — when it is free again?', 'Хотіла б ти колись пройтися рожевим озером — коли воно знову буде вільним?'],
  alt: ['Henichesk Pink Lake with old posts reflecting the sky', 'Генічеське рожеве озеро зі старими стовпами й віддзеркаленням неба'],
  refs: ['https://www.ukrinform.ua/rubric-tourism/2285944-ozero-miz-dvoma-kutami-tam-de-sonce-pid-nogami.html', 'https://tripmustgoon.com/en/pink-lake-pryozerne', 'https://news.telegraf.com.ua/obshhestvo/2025-08-22/5918702-zamist-ozera-peresokhla-zemlya-i-brud-yak-pid-okupatsieyu-viglyadae-perlina-arabatskoi-strilki-video'] },

/* 11 */ { slug: 'odesa-potemkin-stairs', src: 'Original #10', cat: 'architecture', ll: [46.4880, 30.7410],
  dest: ['Odesa', 'Одеса'], reg: ['Odesa region', 'Одещина'],
  t: ['The Potemkin Stairs', 'Потьомкінські сходи'], sub: ['A staircase that plays with your eyes', 'Сходи, що грають із зором'],
  story: [
    'Odesa\'s grand staircase runs from the city down towards the sea. It was built between 1837 and 1841, and designed with a clever trick of perspective: the stairs are wider at the bottom than at the top, so they look longer from below and shorter from above. Odesa itself is a city of sea air, humour, music and elegant façades.',
    'Велика одеська драбина веде з міста вниз до моря. Її збудували в 1837–1841 роках і задумали з хитрим перспективним трюком: унизу сходи ширші, ніж угорі, тож знизу вони здаються довшими, а згори — коротшими. А сама Одеса — це морське повітря, гумор, музика й елегантні фасади.'],
  fact: ['The original staircase had 200 steps; today it has 192. Stand at the top and you see only the landings — at the bottom, only the steps. In 2023, the historic centre of Odesa joined the UNESCO World Heritage List.', 'Спочатку сходинок було 200, тепер — 192. Згори видно лише майданчики, а знизу — тільки сходинки. 2023 року історичний центр Одеси внесли до Списку всесвітньої спадщини ЮНЕСКО.'],
  look: ['The Potemkin Stairs from below — a long ribbon of steps running up from the port to the city.', 'Потьомкінські сходи знизу — довга стрічка сходинок від порту до міста.'],
  q: ['Mountains or sea — which one is yours?', 'Гори чи море — що з цього твоє?'],
  alt: ['The Duke de Richelieu monument at the top of the Potemkin Stairs at sunset', 'Пам’ятник Дюку де Рішельє на вершині Потьомкінських сходів на заході сонця'] },

/* 12 */ { slug: 'uman-sofiyivka', src: 'Original #11', cat: 'nature', ll: [48.7630, 30.2230],
  dest: ['Uman', 'Умань'], reg: ['Cherkasy region', 'Черкащина'],
  t: ['Sofiyivka Park', 'Парк «Софіївка»'], sub: ['A love letter written in stone and water', 'Освідчення, написане каменем і водою'],
  story: [
    'In 1796, Count Stanisław Potocki began creating a park as a gift for his wife, Sofia. Hundreds of workers moved boulders, dug ponds and built grottoes, waterfalls and bridges, turning a rocky river valley into a romantic dream inspired by ancient myths. More than two centuries later, Sofiyivka is still one of the most beautiful landscape parks in Europe.',
    '1796 року граф Станіслав Потоцький почав створювати парк у подарунок своїй дружині Софії. Сотні робітників перекочували валуни, копали ставки, зводили гроти, водоспади й місточки — і скеляста річкова долина перетворилася на романтичну мрію за мотивами античних міфів. Понад два століття потому «Софіївка» досі — один із найгарніших пейзажних парків Європи.'],
  fact: ['The park has an underground river called the Acheron — and you can float along it by boat, just like in Greek mythology.', 'У парку є підземна річка Ахеронт — і нею можна пропливти на човні, як у грецьких міфах.'],
  look: ['The Snake fountain — one of the symbols of Sofiyivka.', 'Фонтан «Змія» — один із символів «Софіївки».'],
  q: ['What is the most romantic gift you can imagine?', 'Який найромантичніший подарунок ти можеш уявити?'],
  alt: ['Sofiyivka park in autumn: golden trees around the pond', 'Осіння «Софіївка»: золоті дерева довкола ставу'],
  refs: ['https://commons.wikimedia.org/w/index.php?search=%D0%A1%D0%BE%D1%84%D1%96%D1%97%D0%B2%D0%BA%D0%B0+%D0%A3%D0%BC%D0%B0%D0%BD%D1%8C&title=Special%3AMediaSearch&type=image'] },

/* 13 */ { slug: 'vinnytsia-fountain', src: 'Original #12', cat: 'culture', ll: [49.2290, 28.4700],
  dest: ['Vinnytsia', 'Вінниця'], reg: ['Vinnytsia region', 'Вінниччина'],
  t: ['The Floating Fountain', 'Плавучий фонтан'], sub: ['Light, music and water on the Southern Bug', 'Світло, музика й вода на Південному Бузі'],
  story: [
    'On warm evenings, half of Vinnytsia seems to gather on the embankment of the Southern Bug. As the sun sets, a huge floating fountain wakes up in the river: jets of water dance to music, lit in changing colours, with laser images projected onto curtains of spray. It is one of the largest floating fountains in Europe — and the city\'s favourite place for a summer date.',
    'Теплими вечорами пів Вінниці збирається на набережній Південного Бугу. Щойно сідає сонце, посеред річки прокидається величезний плавучий фонтан: струмені води танцюють під музику, змінюють кольори, а на водяні завіси проєктують лазерні картини. Це один із найбільших плавучих фонтанів Європи — і улюблене місце міста для літніх побачень.'],
  fact: ['Vinnytsia\'s trams include cars that once ran through the streets of Zurich.', 'Частина вінницьких трамваїв колись їздила вулицями Цюриха.'],
  look: ['The floating fountain lit up in colour at dusk.', 'Плавучий фонтан у кольоровому підсвіченні в сутінках.'],
  q: ['What song would you choose for the fountain to dance to?', 'Під яку пісню ти б хотіла, щоб танцював фонтан?'],
  alt: ['A blue Swiss tram on a Vinnytsia street at sunrise', 'Синій швейцарський трамвай на вінницькій вулиці на світанку'] },

/* 14 */ { slug: 'khotyn-fortress', src: 'Original #13', cat: 'history', ll: [48.5220, 26.4980],
  dest: ['Khotyn', 'Хотин'], reg: ['Chernivtsi region', 'Чернівеччина'],
  t: ['Khotyn Fortress', 'Хотинська фортеця'], sub: ['Stone walls above the Dniester', 'Кам’яні мури над Дністром'],
  story: [
    'High above the Dniester, Khotyn Fortress looks exactly like a fortress should: thick walls, round towers, patterned stone. In 1621, it witnessed the famous Battle of Khotyn, when Cossacks led by Hetman Petro Sahaidachnyi, together with the Polish-Lithuanian army, held back a far larger Ottoman force. Today the silence there is broken only by the river and the wind.',
    'Високо над Дністром Хотинська фортеця виглядає саме так, як має виглядати фортеця: товсті мури, круглі вежі, візерунчасте каміння. 1621 року вона стала свідком славетної Хотинської битви: козаки гетьмана Петра Сагайдачного разом із військом Речі Посполитої зупинили значно більше османське військо. Тепер тишу тут порушують лише річка й вітер.'],
  fact: ['The fortress is so cinematic that it has served as a filming location for numerous historical movies.', 'Фортеця настільки кінематографічна, що в ній знімали чимало історичних фільмів.'],
  look: ['The fortress and its towers above the wide Dniester on a summer day.', 'Фортеця з вежами над широким Дністром у літній день.'],
  q: ['Which historical film would you set in this fortress?', 'Який історичний фільм ти б зняла в цій фортеці?'],
  alt: ['Khotyn Fortress above the Dniester', 'Хотинська фортеця над Дністром'] },

/* 15 */ { slug: 'kamianets-podilskyi', src: 'Original #14', cat: 'history', ll: [48.6740, 26.5640],
  dest: ['Kamianets-Podilskyi', 'Кам’янець-Подільський'], reg: ['Khmelnytskyi region', 'Хмельниччина'],
  t: ['The City on a Stone Island', 'Місто на кам’яному острові'], sub: ['A town wrapped in a canyon', 'Місто, загорнуте в каньйон'],
  story: [
    'The Smotrych River curls almost completely around the old town of Kamianets, cutting a deep canyon and leaving the city on a rocky island. The only way in was across a bridge guarded by a fortress — which is why it was so hard to capture. Walking its streets, you meet Catholic, Orthodox, Armenian and Ottoman traces side by side.',
    'Річка Смотрич майже повністю огинає старе місто Кам’янця, прорізаючи глибокий каньйон, і місто опиняється на скелястому острові. Потрапити сюди можна було тільки мостом, який стерегла фортеця, — тож узяти Кам’янець було дуже складно. Блукаючи вуличками, бачиш поруч католицькі, православні, вірменські й османські сліди.'],
  fact: ['The city\'s former minaret is crowned with a golden statue of the Virgin Mary — a monument to its many changes of ruler.', 'Колишній мінарет міста увінчаний золотою статуєю Богородиці — пам’ятка про те, як часто тут змінювалася влада.'],
  look: ['The cathedral’s former minaret, crowned with a golden statue of the Virgin Mary.', 'Колишній мінарет біля собору, увінчаний золотою статуєю Богородиці.'],
  q: ['Would you rather live in a castle or a lighthouse?', 'Ти б жила в замку чи в маяку?'],
  alt: ['The old bridge leading to Kamianets-Podilskyi fortress at sunset', 'Старий міст до Кам’янець-Подільської фортеці на заході сонця'] },

/* 16 */ { slug: 'chernivtsi-university-unesco', src: 'Original #15 (Optymistychna) — replaced at the author\'s request', cat: 'architecture', ll: [48.2960, 25.9240],
  dest: ['Chernivtsi University', 'Чернівецький університет'], reg: ['Chernivtsi', 'Чернівці'],
  t: ['Chernivtsi University — a UNESCO treasure', 'ЧНУ імені Федьковича — скарб ЮНЕСКО'], sub: ['Where students study inside a World Heritage site', 'Де студенти навчаються всередині пам’ятки світової спадщини'],
  story: [
    'Imagine going to lectures inside a palace. Yuriy Fedkovych Chernivtsi National University lives in the former Residence of the Metropolitans of Bukovina and Dalmatia — three red-brick buildings around a green courtyard: the Metropolitan building, the seminary with its church, and the former monastery. Designed by Czech architect Josef Hlávka and built between 1864 and 1882, the ensemble blends Byzantine, Romanesque and Gothic motifs with Bukovinian folk ornament. In 2011 it was inscribed on the UNESCO World Heritage List.',
    'Уяви, що ходиш на пари в палац. Чернівецький національний університет імені Юрія Федьковича живе в колишній Резиденції митрополитів Буковини і Далмації — три цегляні корпуси довкола зеленого подвір’я: Митрополичий, Семінарський із церквою та колишній Монастирський. Ансамбль спроєктував чеський архітектор Йозеф Главка, а збудували його в 1864–1882 роках. Візантійські, романські й готичні мотиви тут переплітаються з буковинським народним орнаментом. 2011 року Резиденцію внесли до Списку всесвітньої спадщини ЮНЕСКО.'],
  fact: ['The roof tiles are laid in a pattern inspired by Bukovinian embroidery — the building literally wears a vyshyvanka. And students still take their oath and receive their diplomas right here, inside a World Heritage site.', 'Черепиця на дахах викладена візерунком за мотивами буковинської вишивки — будівля буквально вдягнена у вишиванку. А студенти досі складають присягу й отримують дипломи просто тут, у пам’ятці світової спадщини.'],
  why: {
    en: [
      ['A university in a palace', 'Lecture halls, libraries and faculties work inside the former residence of the Bukovinian metropolitans.'],
      ['Three buildings, one story', 'The Metropolitan building, the Seminary building with the Church of the Three Hierarchs, and the former Monastery building — today home to the Faculty of Geography.'],
      ['Embroidered roofs', 'The coloured tiles on the roofs repeat traditional Bukovinian embroidery patterns.'],
      ['World Heritage', 'Since 2011 the ensemble has been on the UNESCO World Heritage List.'],
    ],
    ua: [
      ['Університет у палаці', 'Аудиторії, бібліотеки й факультети працюють у колишній резиденції буковинських митрополитів.'],
      ['Три корпуси — одна історія', 'Митрополичий корпус, Семінарський з церквою Трьох Святителів і колишній Монастирський, де тепер географічний факультет.'],
      ['Вишиті дахи', 'Кольорова черепиця на дахах повторює традиційні буковинські орнаменти вишивки.'],
      ['Світова спадщина', 'З 2011 року ансамбль — у Списку всесвітньої спадщини ЮНЕСКО.'],
    ],
  },
  look: ['The ensemble from above at sunset — look at the embroidered roofs.', 'Ансамбль згори на заході сонця — придивись до «вишитих» дахів.'],
  q: ['Would you like to study in a place like this?', 'Хотіла б ти навчатися в такому місці?'],
  alt: ['The main gate and courtyard garden of Chernivtsi University', 'Головна брама й сад на подвір’ї Чернівецького університету'],
  refs: ['https://www.chnu.edu.ua/kultura/universytet-i-yunesko/halereia/'] },

/* 17 */ { slug: 'tustan-fortress', src: 'Replaced at the author\'s request (was a duplicate of Chernivtsi)', cat: 'history', ll: [49.1916, 23.4097],
  dest: ['Tustan', 'Тустань'], reg: ['Lviv region', 'Львівщина'],
  t: ['Tustan — a fortress carved into the rocks', 'Тустань — фортеця, вбудована в скелі'], sub: ['A medieval castle that exists only as marks in stone', 'Середньовічний замок, від якого лишилися тільки сліди в камені'],
  story: [
    'In the Carpathians near the village of Urych, about a hundred kilometres from Lviv, sandstone rocks rise out of the forest. From the 9th to the 16th century a wooden fortress stood right on them — a defensive and customs post of Kyivan Rus and later the Kingdom of Galicia–Volhynia, guarding the salt road from Drohobych into Europe. The builders did not raise stone walls: they used the rocks themselves as walls and finished them with timber. When the fortress lost its importance, the wood rotted away — and for centuries locals simply called the rocks “Kamin”, the Stone.',
    'У Карпатах біля села Урич, приблизно за сто кілометрів від Львова, з лісу здіймаються пісковикові скелі. З IX до XVI століття просто на них стояла дерев’яна фортеця — оборонний і митний пункт Київської Русі, а згодом Галицько-Волинського князівства, що охороняв соляний шлях із Дрогобича в Європу. Будівничі не зводили кам’яних мурів: вони використали самі скелі як стіни й лише доповнили їх деревом. Коли фортеця втратила значення, дерево зотліло — і місцеві століттями називали скелі просто Камінь.'],
  fact: ['No picture of the living fortress survives — the oldest drawing (18th century) already shows ruins. Archaeologist-architect Mykhailo Rozhko spent over 30 years here from 1971 and counted more than 4,000 grooves and notches cut into the rock for beams. From them he “read” the whole wooden castle in 3D — not only its plan, but its height.', 'Жодного зображення фортеці, поки вона жила, не збереглося — найстаріший рисунок XVIII століття показує вже руїни. Архітектор і археолог Михайло Рожко від 1971 року понад 30 років досліджував скелі й нарахував понад 4000 пазів і врубів, вирізаних у камені під балки. За ними він «прочитав» увесь дерев’яний замок у 3D — не лише план, а й висоту.'],
  why: {
    en: [
      ['Rocks instead of walls', 'Unlike almost any castle in Europe, Tustan used natural cliffs as its walls — a rare harmony of people and nature.'],
      ['A castle read from grooves', 'Over 4,000 marks in the stone allowed scientists to reconstruct a building nobody had ever drawn.'],
      ['Salt was gold', 'The fortress guarded the salt road and collected tolls from merchants in exchange for protection.'],
      ['Father and son', 'After Mykhailo Rozhko died in 2004, his son Vasyl founded the Tustan reserve (2005); ten years later the team presented a 3D model of the fortress.'],
      ['“Tu stan!”', 'Legend says a prince’s troop marching along the Urychanka saw the sharp rocks and heard the command: “Tu stan!” — “Stop here!”. Every August the festival of the same name brings knights back to the rocks.'],
    ],
    ua: [
      ['Скелі замість мурів', 'На відміну від майже всіх замків Європи, Тустань використала природні скелі як стіни — рідкісна гармонія людини й природи.'],
      ['Замок, прочитаний за пазами', 'Понад 4000 слідів у камені дали змогу відтворити будівлю, яку ніхто ніколи не намалював.'],
      ['Сіль була золотом', 'Фортеця охороняла соляний шлях і брала з купців мито в обмін на захист і супровід.'],
      ['Батько й син', 'Після смерті Михайла Рожка у 2004 році його син Василь заснував заповідник «Тустань» (2005), а за десять років команда показала 3D-модель фортеці.'],
      ['«Ту стань!»', 'Легенда каже: княжий полк ішов річищем Уричанки, побачив гострі скелі — і пролунала команда «Ту стань!». Щосерпня однойменний фестиваль повертає на скелі лицарів.'],
    ],
  },
  look: ['Wooden walkways wind between the rocks where the fortress once stood.', 'Дерев’яні стежки в’ються між скелями, де колись стояла фортеця.'],
  q: ['If you could stand on these rocks in the 13th century — would you be a guard, a merchant or a prince?', 'Якби ти опинилася на цих скелях у XIII столітті — ким би була: вартовою, купчинею чи княжною?'],
  alt: ['Tustan rocks in autumn forest, Urych, Lviv region', 'Скелі Тустані в осінньому лісі, Урич, Львівщина'],
  refs: ['https://karpatium.com.ua/pamyatky-arkhitektury/fortetsia-tustan', 'https://life.pravda.com.ua/culture/2019/05/28/237015/', 'https://www.ukrinform.ua/rubric-tourism/2615971-movcazni-skeli-tustani.html'] },

/* 18 */ { slug: 'yaremche-probiy', src: 'Additional · fixed Dec 18 · photos from the author', cat: 'nature', ll: [48.4450, 24.5550],
  dest: ['Yaremche', 'Яремче'], reg: ['Ivano-Frankivsk region', 'Прикарпаття'],
  t: ['Yaremche and the Probiy Waterfall', 'Яремче й водоспад Пробій'], sub: ['A mountain river breaking through the rocks right in town', 'Гірська річка, що пробиває скелі просто в місті'],
  story: [
    'Most waterfalls make you hike. Probiy is waiting in the very centre of Yaremche: the Prut, born on the slopes of Hoverla, squeezes through a rocky canyon and tumbles over sandstone ledges in white foam. A footbridge hangs above the water, a souvenir market with Hutsul crafts leads down to it, and rafting boats finish their run through the Yaremche canyon right here. Around the town — the Dovbush trail with its giant mossy boulders, forested peaks and a mountain railway winding through tunnels and over bridges.',
    'До більшості водоспадів треба йти горами. Пробій чекає просто в центрі Яремче: Прут, що народжується на схилах Говерли, протискається скелястим каньйоном і білою піною перекочується через пісковикові пороги. Над водою висить пішохідний міст, до нього веде сувенірний ринок із гуцульськими виробами, а рафтингові човни саме тут закінчують маршрут Яремчанським каньйоном. Довкола міста — стежка Довбуша з велетенськими замшілими брилами, лісисті вершини й гірська залізниця, що в’ється тунелями та мостами.'],
  fact: ['Probiy is one of the fullest-flowing cascade waterfalls of the Ukrainian Carpathians. Its drop was once said to reach almost 25 metres; as the riverbed deepened, it “shrank” to about 8 metres — but in spring, with melting snow, it still roars like a giant.', 'Пробій — чи не найповноводніший каскадний водоспад Українських Карпат. Кажуть, колись його висота сягала майже 25 метрів; русло поглибилося, і водоспад «зіщулився» до приблизно 8 метрів — але навесні, коли тануть сніги, він і далі реве, як велетень.'],
  why: {
    en: [
      ['A waterfall in the middle of town', 'No hiking needed: you walk through the market and you are already standing above the rapids.'],
      ['The view from the bridge', 'A 20-metre footbridge hangs right over the waterfall — the best spot to feel the spray.'],
      ['A love legend', 'Locals say that long ago a young man named Prut and a girl named Hoverla loved each other here — the river still runs down from the mountain that bears her name.'],
      ['Dovbush’s country', 'Just outside town starts the Dovbush trail — its full story waits for you on 28 December.'],
    ],
    ua: [
      ['Водоспад посеред міста', 'Не треба нікуди йти горами: проходиш ринком — і вже стоїш над порогами.'],
      ['Погляд з мосту', 'Над самим водоспадом — 20-метровий пішохідний міст, звідки найкраще відчуваються бризки.'],
      ['Легенда про кохання', 'Кажуть, колись тут кохали одне одного хлопець Прут і дівчина Говерла — і річка досі біжить із гори, що носить її ім’я.'],
      ['Край Довбуша', 'Одразу за містом починається стежка Довбуша — її історія чекає на тебе 28 грудня.'],
    ],
  },
  look: ['The Prut rushing over the sandstone rapids of Probiy.', 'Прут мчить пісковиковими порогами Пробою.'],
  q: ['Which Yaremche would you choose — autumn gold, winter snow or summer green?', 'Яке Яремче обрала б ти — осінньо-золоте, зимове засніжене чи літнє зелене?'],
  alt: ['Probiy waterfall under the footbridge in Yaremche', 'Водоспад Пробій під пішохідним мостом у Яремче'],
  refs: ['https://commons.wikimedia.org/wiki/File:%D0%92%D0%BE%D0%B4%D0%BE%D1%81%D0%BF%D0%B0%D0%B4_%22%D0%9F%D1%80%D0%BE%D0%B1%D1%96%D0%B9%22_%D1%83_%D0%BC._%D0%AF%D1%80%D0%B5%D0%BC%D1%87%D0%B5.jpg', 'https://www.karpatium.com.ua/vodni-resursy/vodospad-probii', 'https://zaxid.net/vodospad_probiy_n1373999'] },

/* 19 */ { slug: 'hoverla', src: 'Additional · fixed Dec 19 · photos from the author', cat: 'nature', ll: [48.1600, 24.5000],
  dest: ['Hoverla', 'Говерла'], reg: ['Carpathians', 'Карпати'],
  t: ['The Highest Peak', 'Найвища вершина'], sub: ['2,061 metres above sea level', '2061 метр над рівнем моря'],
  story: [
    'Hoverla is the highest mountain in Ukraine, rising to 2,061 metres in the Chornohora range of the Carpathians. In summer, thousands of people climb it — first through spruce forest, then across meadows to the bare summit. In winter it turns white and serious, a climb only for the well prepared. On a clear day, the ridges roll away in every direction like waves.',
    'Говерла — найвища гора України: 2061 метр у Чорногірському хребті Карпат. Улітку на неї підіймаються тисячі людей — спершу ялиновим лісом, потім полонинами до голої вершини. Узимку вона стає білою й суворою — тільки для добре підготовлених. У ясний день хребти розходяться на всі боки, як хвилі.'],
  fact: ['One of the sources of the Prut River begins near the mountain — a stream that runs down past Yaremche (remember yesterday’s waterfall?) and eventually flows into the Danube.', 'Біля гори бере початок одне з витоків Пруту — струмочок, який біжить повз Яремче (пам’ятаєш учорашній водоспад?) і зрештою впадає в Дунай.'],
  why: {
    en: [
      ['The roof of Ukraine', 'At 2,061 metres, no point in the country is higher.'],
      ['A mountain of four seasons', 'Golden meadows in autumn, clouds after rain, deep snow in winter — every season it is a different mountain.'],
      ['Where the Prut begins', 'The river from yesterday’s waterfall starts as a small stream on these slopes.'],
      ['Chornohora', 'Hoverla crowns the Chornohora ridge — Ukraine’s highest range, with a string of peaks above 2,000 metres.'],
    ],
    ua: [
      ['Дах України', '2061 метр — вище в країні немає жодної точки.'],
      ['Гора чотирьох сезонів', 'Восени — золоті полонини, після дощу — хмари, узимку — глибокий сніг: щоразу інша гора.'],
      ['Тут починається Прут', 'Річка з учорашнього водоспаду народжується маленьким струмком на цих схилах.'],
      ['Чорногора', 'Говерла вінчає Чорногірський хребет — найвищий в Україні, з низкою вершин понад 2000 метрів.'],
    ],
  },
  look: ['The classic pyramid of Hoverla above golden autumn ridges.', 'Класична піраміда Говерли над золотими осінніми хребтами.'],
  q: ['Would you climb Hoverla with me one day?', 'Піднялася б ти зі мною колись на Говерлу?'],
  alt: ['Snow-covered Hoverla above a mountain meadow with huts', 'Засніжена Говерла над полониною з колибами'],
  refs: ['https://commons.wikimedia.org/wiki/File:%D0%93%D0%BE%D0%B2%D0%B5%D1%80%D0%BB%D0%B0_%D0%BF%D1%96%D1%81%D0%BB%D1%8F_%D0%B4%D0%BE%D1%89%D1%83.jpg', 'https://www.esu.com.ua/pdf/file/25087.pdf'] },

/* 20 */ { slug: 'synevyr-lake', src: 'Original #17 · photos from the author', cat: 'nature', ll: [48.6170, 23.6830],
  dest: ['Synevyr', 'Синевир'], reg: ['Zakarpattia', 'Закарпаття'],
  t: ['The Mirror of the Carpathians', 'Дзеркало Карпат'], sub: ['A dark lake among spruce forests', 'Темне озеро серед смерек'],
  story: [
    'Synevyr is the largest lake in the Ukrainian Carpathians, lying almost a thousand metres up among spruce-covered mountains. Its dark, still water reflects the forest and the clouds so perfectly that it is called the Sea Eye. The name is tied to a legend of Syn and Vyra — a shepherd and a count\'s daughter whose forbidden love turned into a lake of tears. On the shore, a carved wooden sculpture of the two lovers still stands, reflected in the water.',
    'Синевир — найбільше озеро Українських Карпат, на висоті майже тисячі метрів серед смерекових гір. Його темна спокійна вода так ідеально віддзеркалює ліс і хмари, що озеро називають Морським оком. Назву пов’язують із легендою про Синя й Виру — пастуха й графську доньку, чиє заборонене кохання стало озером сліз. На березі досі стоїть різьблена дерев’яна скульптура закоханих — і віддзеркалюється у воді.'],
  fact: ['Nearby there is a rehabilitation centre for brown bears rescued from captivity — they live there in large forest enclosures. And in the village of Kolochava, an open-air museum “Old Village” keeps wooden Carpathian houses with shingle roofs.', 'Неподалік працює реабілітаційний центр для бурих ведмедів, урятованих із неволі, — вони живуть там у великих лісових вольєрах. А в селі Колочава є музей просто неба «Старе село» з дерев’яними карпатськими хатами під ґонтовими дахами.'],
  why: {
    en: [
      ['The Sea Eye', 'On a calm day the lake turns into a perfect mirror — the forest and sky appear twice.'],
      ['A legend you can see', 'The wooden figures of Syn and Vyra stand on the shore, right where the story is told.'],
      ['Every season a new colour', 'Green and blue in summer, gold and copper in autumn — the spruces stay, the light changes.'],
      ['A whole park around it', 'The lake is the heart of the Synevyr National Nature Park, with the bear centre and the “Old Village” museum in Kolochava nearby.'],
    ],
    ua: [
      ['Морське око', 'У тиху погоду озеро стає ідеальним дзеркалом — ліс і небо з’являються двічі.'],
      ['Легенда, яку можна побачити', 'Дерев’яні постаті Синя й Вири стоять на березі — саме там, де розповідають історію.'],
      ['Щосезону новий колір', 'Улітку зелено-синє, восени золото-мідне — смереки ті самі, світло інше.'],
      ['Цілий парк довкола', 'Озеро — серце Національного природного парку «Синевир», а поруч ведмежий центр і музей «Старе село» в Колочаві.'],
    ],
  },
  look: ['The wooden sculpture of Syn and Vyra on the lakeshore.', 'Дерев’яна скульптура Синя й Вири на березі озера.'],
  q: ['Which legend from your country do you love most?', 'Яка легенда твоєї країни тобі найдорожча?'],
  alt: ['Synevyr Lake reflecting spruce forest and clouds', 'Озеро Синевир віддзеркалює смерековий ліс і хмари'],
  refs: ['https://commons.wikimedia.org/wiki/File:WLE_-_2018_-_%D0%9D%D0%9F%D0%9F_%22%D0%A1%D0%B8%D0%BD%D0%B5%D0%B2%D0%B8%D1%80%22_-_%D0%BC%D1%83%D0%B7%D0%B5%D0%B9-%D1%81%D0%BA%D0%B0%D0%BD%D1%81%D0%B5%D0%BD_%22%D0%A1%D1%82%D0%B0%D1%80%D0%B5_%D1%81%D0%B5%D0%BB%D0%BE%22.jpg'] },

/* 21 */ { slug: 'uzhhorod-sakura', src: 'Original #18 · photos from the author', cat: 'culture', ll: [48.6200, 22.2950],
  dest: ['Uzhhorod', 'Ужгород'], reg: ['Zakarpattia', 'Закарпаття'],
  t: ['The City of Sakura', 'Місто сакур'], sub: ['Ukraine\'s westernmost regional capital', 'Найзахідніший обласний центр України'],
  story: [
    'Every spring, Uzhhorod turns pink. In early and mid-April Japanese cherry trees bloom on Theatre Square, Fentsyk Square, the Nezalezhnosti embankment and along Hrushevskoho, Voloshyna and Zankovetska streets — and the whole city goes out to walk beneath them, timing its Sakura Fest to the blossom. Along the river Uzh stretches a famous linden alley, a green tunnel in summer and a golden one in autumn. Uzhhorod is small, slow and very charming.',
    'Щовесни Ужгород стає рожевим. На початку й у середині квітня японські вишні цвітуть на Театральній площі, площі Євгена Фенцика, набережній Незалежності, вулицях Грушевського, Волошина й Заньковецької — і все місто виходить гуляти під ними, а «Сакура-фест» призначають саме на час цвітіння. Уздовж річки Уж тягнеться славетна липова алея — зелений тунель улітку й золотий восени. Ужгород маленький, неспішний і дуже чарівний.'],
  fact: ['How did sakura get here? Legend says saplings meant as a gift for Emperor Franz Joseph I were stolen in Mukachevo and sold at a market as ordinary fruit trees. The historical version: in 1923 the Czechoslovak authorities brought saplings from Vienna and planted them by the Uzh, where little else would grow on the marshy ground.', 'Як сакури тут з’явилися? Легенда каже: саджанці, які везли в подарунок цісарю Францу Йосифу I, вкрали в Мукачеві й продали на ринку як звичайні плодові деревця. Історична версія: 1923 року чехословацька влада привезла саджанці з Відня й висадила їх біля Ужа, де на заболоченій землі мало що хотіло рости.'],
  why: {
    en: [
      ['A pink city', 'For a couple of weeks in April whole streets turn into tunnels of blossom.'],
      ['A tale with two versions', 'Stolen imperial gift or a planned Czechoslovak planting — locals happily tell both.'],
      ['Bridges and embankments', 'Colourful Austro-Hungarian houses line the Uzh, connected by a pedestrian bridge.'],
      ['Mini-sculptures hunt', 'Dozens of tiny bronze figures by Mykhailo Kolodko hide around the city — finding them all is a local game.'],
      ['Castles nearby', 'Uzhhorod has its own castle, and Palanok castle in Mukachevo is about 40 km away.'],
    ],
    ua: [
      ['Рожеве місто', 'На кілька тижнів у квітні цілі вулиці стають тунелями цвіту.'],
      ['Історія у двох версіях', 'Вкрадений цісарський подарунок чи спланована чехословацька посадка — місцеві охоче розповідають обидві.'],
      ['Мости й набережні', 'Барвисті австро-угорські будинки вздовж Ужа, з’єднані пішохідним мостом.'],
      ['Полювання на мініскульптури', 'Десятки крихітних бронзових фігурок Михайла Колодка сховані містом — знайти всі є місцевою грою.'],
      ['Замки поруч', 'В Ужгороді є власний замок, а за ~40 км — замок Паланок у Мукачеві.'],
    ],
  },
  look: ['A whole street under blooming sakura.', 'Ціла вулиця під квітучими сакурами.'],
  q: ['Do you have a favourite tree or flower season?', 'У тебе є улюблене дерево чи сезон цвітіння?'],
  alt: ['Sakura in bloom in Uzhhorod with a church tower behind', 'Цвітіння сакури в Ужгороді, позаду вежа церкви'],
  refs: ['https://blog.blablacar.com.ua/sakury-uzhhorod/'] },

/* 22 */ { slug: 'lviv-coffee', src: 'Original #19 · photos from the author', cat: 'culture', ll: [49.8420, 24.0310],
  dest: ['Lviv', 'Львів'], reg: ['Lviv region', 'Львівщина'],
  t: ['The City of Coffee', 'Місто кави'], sub: ['Cobblestones, towers and the smell of coffee', 'Бруківка, вежі й запах кави'],
  story: [
    'In Lviv, coffee is not a drink — it is a ritual. The city has a long and fascinating coffee culture: tiny cafés in old courtyards, coffee brewed in hot sand, conversations that last for hours. Look down from the City Hall tower and you will see Rynok Square, framed by narrow, colourful townhouses, each one different; look across the roofs and the towers of churches rise out of the morning mist. Lviv is also linked to the legend of Yurii Kulchytskyi, a man from near Sambir who, after the siege of Vienna in 1683, is said to have opened one of the first Viennese coffee houses.',
    'У Львові кава — не напій, а ритуал. Місто має довгу й захопливу кавову історію: крихітні кав’ярні в старих двориках, кава на гарячому піску, розмови, що тривають годинами. Поглянь із вежі Ратуші — і внизу буде площа Ринок у рамці вузьких барвистих кам’яниць, кожна інакша; поглянь понад дахами — і з ранкового туману здіймаються вежі храмів. Львів пов’язаний і з легендою про Юрія Кульчицького — уродженця Самбірщини, який, за переказами, після облоги Відня 1683 року відкрив одну з перших віденських кав’ярень.'],
  fact: ['Vienna has a small street named after Kulchytskyi — Kolschitzkygasse.', 'У Відні є невеличка вулиця, названа на честь Кульчицького, — Kolschitzkygasse.'],
  why: {
    en: [
      ['A UNESCO old town', 'The historic centre of Lviv has been on the World Heritage List since 1998.'],
      ['Rynok Square', 'The heart of the city: the City Hall in the middle and a ring of townhouses around it, each with its own story.'],
      ['A skyline of towers', 'Domes and bell towers of many churches rise above the roofs — best seen at dawn.'],
      ['The Opera', 'The Lviv Opera House, opened in 1900, glows at night like a jewellery box.'],
      ['Coffee as a ritual', 'Cafés in courtyards, cellars and on rooftops — and a legend linking Lviv to the first coffee houses of Vienna.'],
    ],
    ua: [
      ['Старе місто ЮНЕСКО', 'Історичний центр Львова — у Списку всесвітньої спадщини з 1998 року.'],
      ['Площа Ринок', 'Серце міста: посередині Ратуша, довкола — кільце кам’яниць, у кожної своя історія.'],
      ['Силует із веж', 'Над дахами здіймаються бані й дзвіниці багатьох храмів — найкраще на світанку.'],
      ['Опера', 'Львівська опера, відкрита 1900 року, світиться вночі, мов скринька з коштовностями.'],
      ['Кава як ритуал', 'Кав’ярні у двориках, підвалах і на дахах — і легенда, що пов’язує Львів із першими кав’ярнями Відня.'],
    ],
  },
  look: ['Rynok Square from the City Hall tower: a ring of colourful townhouses.', 'Площа Ринок із вежі Ратуші: кільце барвистих кам’яниць.'],
  q: ['How do you take your coffee — and with whom?', 'Яку каву ти п’єш — і з ким?'],
  alt: ['Lviv towers rising out of the morning mist', 'Вежі Львова здіймаються з ранкового туману'],
  refs: ['https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BB%D0%BE%D1%89%D0%B0_%D0%A0%D0%B8%D0%BD%D0%BE%D0%BA_%D0%BC%D1%96%D1%81%D1%82%D0%BE_%D0%9B%D1%8C%D0%B2%D1%96%D0%B2.jpg'] },

/* 23 */ { slug: 'lutsk-lubart-castle', src: 'Original #20 · photos from the author', cat: 'history', ll: [50.7390, 25.3230],
  dest: ['Lutsk', 'Луцьк'], reg: ['Volyn region', 'Волинь'],
  t: ['Lubart\'s Castle', 'Замок Любарта'], sub: ['The heart of Volyn', 'Серце Волині'],
  story: [
    'Lubart\'s Castle rises in the centre of old Lutsk, its brick towers and walls still standing after more than six centuries. It is named after Prince Liubart, who ruled Volyn in the 14th century. Walk through the tall Entry Tower and you are in a green courtyard with wooden galleries along the walls, a bell tower and old siege machines; climb the towers and you see the river Styr curling around the old town, red roofs and church domes below.',
    'Замок Любарта височіє в центрі старого Луцька, його цегляні вежі й мури стоять уже понад шість століть. Він названий на честь князя Любарта, який правив Волинню в XIV столітті. Пройди крізь високу В’їзну вежу — і опинишся на зеленому подвір’ї з дерев’яними галереями вздовж мурів, дзвіницею й старими облоговими машинами; піднімися на вежі — і побачиш, як річка Стир огинає старе місто, а внизу червоніють дахи й блищать бані.'],
  fact: ['You probably have this castle in your wallet: its Entry Tower is on the back of Ukraine\'s 200-hryvnia banknote. And in 1429, Lutsk hosted a famous congress of European monarchs.', 'Цей замок, мабуть, є і в тебе в гаманці: його В’їзна вежа — на звороті купюри 200 гривень. А 1429 року в Луцьку відбувся славетний з’їзд європейських монархів.'],
  why: {
    en: [
      ['Six centuries of brick', 'One of the best-preserved castles in Ukraine, with three towers and walls you can walk along.'],
      ['Money with a castle', 'The Entry Tower is the picture on the 200-hryvnia note — compare it with the real thing.'],
      ['A congress of kings', 'In 1429 European monarchs gathered in Lutsk — the city was briefly at the centre of the continent’s politics.'],
      ['A castle that lives', 'Museums inside the towers, a bell tower, siege machines in the courtyard and knightly festivals in summer.'],
    ],
    ua: [
      ['Шість століть цегли', 'Один із найкраще збережених замків України: три вежі й мури, якими можна пройтися.'],
      ['Гроші із замком', 'В’їзна вежа — малюнок на купюрі 200 гривень; порівняй із справжньою.'],
      ['З’їзд королів', '1429 року в Луцьку зібралися європейські монархи — місто ненадовго стало центром політики континенту.'],
      ['Живий замок', 'Музеї у вежах, дзвіниця, облогові машини на подвір’ї й лицарські фестивалі влітку.'],
    ],
  },
  look: ['The castle courtyard: wooden galleries, a bell tower and a stone sculpture.', 'Подвір’я замку: дерев’яні галереї, дзвіниця й кам’яна скульптура.'],
  q: ['If you hosted a congress of kings, what would you serve?', 'Якби ти приймала з’їзд королів — чим би частувала?'],
  alt: ['The Entry Tower of Lubart\'s Castle under a storm sky', 'В’їзна вежа замку Любарта перед грозою'],
  refs: ['https://commons.wikimedia.org/wiki/File:%D0%9B%D1%83%D1%86%D1%8C%D0%BA_%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D0%9B%D1%8E%D0%B1%D0%B0%D1%80%D1%82%D0%B0_2019-06.jpg', 'https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D0%9B%D1%8E%D0%B1%D0%B0%D1%80%D1%82%D0%B0_2020_%D0%B3%D1%80%D0%BE%D0%B7%D0%B0_%D0%BD%D0%B0%D1%81%D1%83%D0%B2%D0%B0%D1%94%D1%82%D1%8C%D1%81%D1%8F.jpg'] },

/* 24 */ { slug: 'shatsk-svityaz', src: 'Additional · fixed Dec 24 · photos from the author', cat: 'nature', ll: [51.4950, 23.8600],
  dest: ['Lake Svityaz', 'Озеро Світязь'], reg: ['Shatsk Lakes, Volyn', 'Шацькі озера, Волинь'],
  t: ['Lake Svityaz', 'Озеро Світязь'], sub: ['The deepest lake of the Shatsk region', 'Найглибше озеро Шацького поозер’я'],
  story: [
    'In the far north-west of Ukraine, among pine forests, lies a scatter of clear lakes. The largest and deepest is Svityaz. In summer its sandy shores fill with swimmers and the shallow water glows gold over the sand; at sunset old wooden boats rest on the shore and the whole sky lies on the water. In winter it becomes silent, steel-blue and wrapped in frost. People call it the Ukrainian Baikal — the water is that clear.',
    'На крайньому північному заході України серед соснових лісів розсипані прозорі озера. Найбільше й найглибше з них — Світязь. Улітку його піщані береги повні плавців, а мілка вода світиться золотом над піском; на заході сонця на березі відпочивають старі дерев’яні човни, і все небо лягає на воду. Узимку він стає тихим, сталево-синім і вкритим інеєм. Його називають українським Байкалом — така чиста тут вода.'],
  fact: ['Its maximum recorded depth is about 58.4 metres. Shatsk National Nature Park, which protects the lakes, was established in 1983.', 'Його найбільша зафіксована глибина — близько 58,4 метра. Шацький національний природний парк, що охороняє озера, створили 1983 року.'],
  why: {
    en: [
      ['Ukrainian Baikal', 'The water is so clear that you can see the sandy bottom far from the shore.'],
      ['A sea in the forest', 'Svityaz is so wide that from the beach the far shore looks like a thin line on the horizon.'],
      ['A lake with an island', 'A small forested island sits in the middle — the view everyone photographs from the pine-covered shore.'],
      ['A whole land of lakes', 'Svityaz is the heart of the Shatsk Lakes, protected by a national park since 1983.'],
    ],
    ua: [
      ['Український Байкал', 'Вода така прозора, що піщане дно видно далеко від берега.'],
      ['Море серед лісу', 'Світязь такий широкий, що з пляжу протилежний берег — лише тонка смужка на обрії.'],
      ['Озеро з островом', 'Посеред води — невеликий лісистий острівець; цей краєвид фотографують усі з соснового берега.'],
      ['Цілий край озер', 'Світязь — серце Шацьких озер, які з 1983 року охороняє національний парк.'],
    ],
  },
  look: ['Water so clear that sunlight dances on the sandy bottom.', 'Вода така прозора, що сонце танцює на піщаному дні.'],
  q: ['Winter lake or summer lake — which would you choose?', 'Зимове озеро чи літнє — яке б ти обрала?'],
  alt: ['Sandy beach on Lake Svityaz with a forested island', 'Піщаний пляж на Світязі з лісистим острівцем'],
  refs: ['https://commons.wikimedia.org/wiki/File:%D0%9E%D0%B7%D0%B5%D1%80%D0%BE_%D0%A1%D0%B2%D1%96%D1%82%D1%8F%D0%B7%D1%8C_%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8.jpg', 'https://ir.library.knu.ua/bitstreams/dbaeb06e-5e72-4a0c-b131-8116a9097e49/download', 'https://vikna.tv/styl-zhyttya/podorozhi/shatskij-natsionalnij-prirodnij-park-de-znahoditsya-ta-shho-tsikavogo/'] },

/* 25 */ { slug: 'kyiv-sea', src: 'Replaced at the author\'s request (was Ukrainian Christmas) · family story', cat: 'history', ll: [50.8200, 30.4600],
  dest: ['Kyiv Sea', 'Київське море'], reg: ['Kyiv region', 'Київщина'],
  t: ['The Kyiv Sea', 'Київське море'], sub: ['A man-made sea above drowned villages — and my family’s story', 'Рукотворне море над затопленими селами — і історія моєї родини'],
  story: [
    'North of Kyiv the Dnipro suddenly becomes a sea: water to the horizon, sandy cliffs with pines, ice fields in winter. But this sea is not natural. In 1959 the Soviet authorities began building a dam for the Kyiv Hydroelectric Power Plant at Vyshhorod; the plant opened in September 1964, and between 1964 and 1966 the valley behind it was filled with water. Under the waves went more than 52 villages — on the right bank Birky, Tolkunska Rudnia, Rotychi, Domontova; on the left Starosillia, Svaromia, Oshytka, Tarasovychi, Chernyn, Novosilky, Okuninove, Novyi and Staryi Hlibiv — and most of Kozarovychi, where a single street survived. More than 33,000 people were forced to leave homes where their families had lived for centuries. My family was among them.',
    'На північ від Києва Дніпро раптом стає морем: вода до обрію, піщані кручі з соснами, узимку — крижані поля. Але це море не природне. 1959 року радянська влада почала будувати у Вишгороді греблю Київської ГЕС; станцію відкрили у вересні 1964-го, а в 1964–1966 роках долину за нею заповнили водою. Під хвилі пішли понад 52 населені пункти — на правому березі Бірки, Толкунська Рудня, Ротичі, Домонтова; на лівому Старосілля, Сваром’я, Ошитка, Тарасовичі, Чернин, Новосілки, Окунінове, Новий і Старий Глібів — і більша частина Козаровичів, де вціліла лише одна вулиця. Понад 33 тисячі людей змусили покинути домівки, де їхні родини жили століттями. Серед них була й моя родина.'],
  fact: ['People were moved to neighbouring villages: all 44 houses of Svaromia were relocated to Novi Petrivtsi, and about 1,300 households of Kozarovychi were rebuilt on higher ground. Along with houses, the water took old churches, orchards, meadows, village cemeteries — and more than 300 settlements from the time of Kyivan Rus that archaeologists never had a chance to study.', 'Людей переселяли в сусідні села: усі 44 хати Сваром’я перенесли в Нові Петрівці, а близько 1300 дворів Козаровичів відбудували на незатопленій землі. Разом із хатами вода забрала старі церкви, сади, луки, сільські цвинтарі — і понад 300 поселень часів Київської Русі, які археологи так і не встигли дослідити.'],
  why: {
    en: [
      ['A sea made by hand', 'About 110 km long and up to 12 km wide, covering 922 km² — but only 4–8 metres deep.'],
      ['Ukrainian Atlantis', 'Beneath the water lie streets, gardens, wells and paths of dozens of villages.'],
      ['It could have been different', 'A 1905 engineering plan aimed to keep flooding to a minimum; when the project was revived in Soviet times, nobody tried to spare the land.'],
      ['Memory', 'In the village of Demydiv there is a monument to the villages drowned by the Kyiv Sea.'],
      ['My family’s story', 'For me this is not just a reservoir: my family was among those who had to leave their home to make room for the water.'],
    ],
    ua: [
      ['Море, зроблене руками', 'Близько 110 км завдовжки й до 12 км завширшки, 922 км² — але завглибшки лише 4–8 метрів.'],
      ['Українська Атлантида', 'Під водою — вулиці, сади, криниці й стежки десятків сіл.'],
      ['Могло бути інакше', 'Ще 1905 року інженери пропонували проєкт, що мінімізував би затоплення; коли проєкт відродили за радянських часів, про це не думали.'],
      ['Пам’ять', 'У селі Демидів стоїть пам’ятник селам, затопленим Київським морем.'],
      ['Історія моєї родини', 'Для мене це не просто водосховище: моя родина була серед тих, кому довелося покинути свій дім, щоб звільнити місце для води.'],
    ],
  },
  look: ['From above: the Vyshhorod dam that turned the Dnipro into a sea.', 'Згори: гребля у Вишгороді, яка перетворила Дніпро на море.'],
  q: ['Is there a place in your family’s story that no longer exists?', 'Чи є в історії твоєї родини місце, якого вже не існує?'],
  alt: ['Sandy cliff with pines above the frozen Kyiv Sea', 'Піщана круча із соснами над замерзлим Київським морем'],
  refs: ['https://inside-ua.com/places/kyivske-vodoskhovyshche', 'https://kyivregiontours.gov.ua/places/zatopleni-sela-kiivskogo-polissa-hh-st', 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%B8%D0%BE%D1%80%D0%B0%D0%BC%D0%B0_%D0%BD%D0%B0_%D0%9A%D0%B8%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B5_%D0%B2%D0%BE%D0%B4%D0%BE%D1%85%D1%80%D0%B0%D0%BD%D0%B8%D0%BB%D0%B8%D1%89%D0%B5.jpg'] },

/* 26 */ { slug: 'dnipro-river', src: 'Additional · fixed Dec 26 · photos from the author', cat: 'nature', ll: [49.4400, 32.0600],
  dest: ['The Dnipro River', 'Річка Дніпро'], reg: ['Across Ukraine', 'Через усю Україну'],
  t: ['The Dnipro River', 'Дніпро'], sub: ['The river that holds the country together', 'Річка, що тримає країну разом'],
  story: [
    'The Dnipro flows through the whole of Ukraine from north to south, through Kyiv, Cherkasy, Dnipro and Zaporizhzhia, to the Black Sea. It divides the country into "left bank" and "right bank", and at the same time connects them. In Kyiv you see it best from the hills above Podil: wide water, green islands with sandy beaches, bridges stitching the two halves of the city together, and at sunset the whole river turns copper. Ukrainians have sung about it for centuries — wide, slow and silver.',
    'Дніпро тече через усю Україну з півночі на південь — через Київ, Черкаси, Дніпро й Запоріжжя до Чорного моря. Він ділить країну на Лівобережжя і Правобережжя — і водночас поєднує їх. У Києві його найкраще видно з пагорбів над Подолом: широка вода, зелені острови з піщаними пляжами, мости, що зшивають дві половини міста, а на заході сонця вся річка стає мідною. Українці століттями співають про нього — широкий, неквапливий, срібний.'],
  fact: ['Its total length is about 2,200 kilometres, which makes it the fourth-longest river in Europe by commonly used rankings. Shevchenko opened his “Kobzar” with “Reve ta stohne Dnipr shyrokyi” — “The wide Dnipro roars and moans” — and these words became one of Ukraine’s best-known songs.', 'Його повна довжина — близько 2200 кілометрів: за поширеними рейтингами це четверта найдовша річка Європи. А Шевченкове «Реве та стогне Дніпр широкий» стало однією з найвідоміших українських пісень.'],
  why: {
    en: [
      ['One river, one country', 'It runs from the northern border to the Black Sea — almost every Ukrainian has “their” stretch of the Dnipro.'],
      ['Left bank and right bank', 'Even the country’s history is told in these words: Livoberezhzhia and Pravoberezhzhia.'],
      ['A city on the water', 'In Kyiv, islands, beaches and bridges make the river part of everyday life.'],
      ['Sung for centuries', 'From Gogol’s “wondrous Dnipro in calm weather” to Shevchenko’s roaring river — it is a character in Ukrainian literature.'],
    ],
    ua: [
      ['Одна річка — одна країна', 'Від північного кордону до Чорного моря — майже в кожного українця є «свій» Дніпро.'],
      ['Лівий і правий берег', 'Навіть історію країни розповідають цими словами: Лівобережжя й Правобережжя.'],
      ['Місто на воді', 'У Києві острови, пляжі й мости роблять річку частиною щоденного життя.'],
      ['Оспіваний століттями', 'Від Гоголевого «Чуден Днепр при тихой погоде» до Шевченкового «Реве та стогне» — Дніпро є героєм української літератури.'],
    ],
  },
  look: ['Podil and the river from the Kyiv hills.', 'Поділ і Дніпро з київських пагорбів.'],
  q: ['Is there a river that means something to you?', 'Чи є річка, яка щось для тебе означає?'],
  alt: ['A bridge over the Dnipro in Kyiv at sunset', 'Міст через Дніпро в Києві на заході сонця'],
  refs: ['https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D1%85%D1%96%D0%B4_%D1%81%D0%BE%D0%BD%D1%86%D1%8F_%D0%BD%D0%B0%D0%B4_%D1%80.%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE_%281%29.jpg', 'https://esu.com.ua/pdf/file/22159.pdf', 'https://nfront.org.ua/?p=42621'] },

/* 27 */ { slug: 'klevan-tunnel-of-love', src: 'Replaced at the author\'s request (was Arsenalna metro) · photos from the author', cat: 'nature', ll: [50.7450, 25.9750],
  dest: ['Tunnel of Love', 'Тунель кохання'], reg: ['Klevan, Rivne region', 'Клевань, Рівненщина'],
  t: ['The Tunnel of Love', 'Тунель кохання'], sub: ['A railway that the forest turned into a green corridor', 'Залізниця, яку ліс перетворив на зелений коридор'],
  story: [
    'About 25 km from Rivne, near the village of Klevan, an ordinary industrial railway runs through the forest to the plywood factory in Orzhiv. The track was laid without a wide clearing, so trees and bushes grew right up to the rails — and for years the passing trains have trimmed the branches with their sides, like a giant hedge cutter. The result is a perfect living arch: kilometres of green tunnel in summer, gold and crimson in autumn, white and silent in winter. Nobody designed it; nature and a small diesel locomotive did it together.',
    'Приблизно за 25 км від Рівного, біля селища Клевань, лісом пролягає звичайна промислова залізниця до фанерного заводу в Оржеві. Колію проклали без широкої просіки, тож дерева й кущі підросли впритул до рейок — і роками потяги, що проїжджають, «підстригають» гілки своїми бортами, наче велетенський садовий секатор. Так з’явилася ідеальна жива арка: кілометри зеленого тунелю влітку, золото-багряного восени, білого й тихого взимку. Ніхто її не проєктував — це зробили разом природа й маленький тепловоз.'],
  fact: ['It is still a working railway: a train carrying wood to and from the factory passes through it several times a day. Legend says that if a couple walks the whole tunnel together holding hands — some say with eyes closed — their love will last forever and their wish will come true.', 'Це досі робоча залізниця: потяг із деревиною для заводу проїжджає тунелем кілька разів на день. А легенда каже: якщо закохані пройдуть увесь тунель разом, тримаючись за руки, — дехто додає, із заплющеними очима, — їхнє кохання буде вічним, а бажання здійсниться.'],
  why: {
    en: [
      ['Made by trains', 'The perfect arch was not planted or cut by gardeners — the locomotive shapes it every time it passes.'],
      ['Four tunnels in one', 'Green in summer, gold and red in autumn, snow-white in winter — photographers come back every season.'],
      ['A place for couples', 'Newlyweds come for photos, and lovers walk the rails to make a wish.'],
      ['World-famous Ukraine', 'Pictures of the tunnel have travelled around the world, and tourists come from many countries to see it with their own eyes.'],
      ['Be careful', 'Trains still run here — listen for the horn and step aside.'],
    ],
    ua: [
      ['Зроблено потягами', 'Ідеальну арку ніхто не садив і не стриг — її формує тепловоз щоразу, коли проїжджає.'],
      ['Чотири тунелі в одному', 'Зелений улітку, золото-червоний восени, сніжно-білий узимку — фотографи повертаються щосезону.'],
      ['Місце для закоханих', 'Молодята приїжджають на фотосесії, а закохані йдуть рейками, щоб загадати бажання.'],
      ['Україна, відома світу', 'Фото тунелю облетіли весь світ, і туристи з багатьох країн їдуть побачити його на власні очі.'],
      ['Обережно', 'Потяги тут досі ходять — прислухайся до гудка й відходь убік.'],
    ],
  },
  look: ['Winter: a little train in a white tunnel of snowy branches.', 'Зима: маленький потяг у білому тунелі засніжених гілок.'],
  q: ['Would you walk the Tunnel of Love with me and make a wish?', 'Пройшла б ти зі мною Тунелем кохання й загадала бажання?'],
  alt: ['A blue-and-yellow locomotive in the green Tunnel of Love', 'Синьо-жовтий тепловоз у зеленому Тунелі кохання'],
  refs: ['https://news.telegraf.com.ua/ukr/ukraina/2025-05-01/5907481-kak-v-skazke-gde-nakhoditsya-tonnel-lyubvi-kotoryy-stoit-uvidet-svoimi-glazami', 'https://www.radiosvoboda.org/a/ukraine-tunnel-of-love-cold-war-history/27717601.html', 'https://commons.wikimedia.org/wiki/Category:Tunnel_of_Love'] },

/* 28 */ { slug: 'dovbush-trails', src: 'Replaced at the author\'s request (was House with Chimaeras) · photos from the author', cat: 'history', ll: [48.9950, 23.9400],
  dest: ['Dovbush’s Trails', 'Стежками Довбуша'], reg: ['Yaremche & Bubnyshche, Carpathians', 'Яремче й Бубнище, Карпати'],
  t: ['Dovbush’s Trails', 'Стежками Довбуша'], sub: ['Rocks, caves and the Carpathian Robin Hood', 'Скелі, печери й карпатський Робін Гуд'],
  story: [
    'In 1738–1745 the Carpathians belonged to Oleksa Dovbush — the leader of the opryshky, Carpathian outlaws who, in folk memory, took from the rich and gave to the poor. Almost every rock here carries his name. Near Yaremche, a carved wooden Hutsul sign marks the start of the Dovbush Trail: about 4 km through beech and fir forest, past Dovbush’s Stone above the Prut and giant sandstone blocks, up towards Mount Makovytsia (984 m). It was laid out back in 1902. A little further west, near the village of Bubnyshche, stand the Dovbush Rocks — a stone labyrinth almost a kilometre long and up to 200 m wide, with towers 20–30 metres high and mysterious rooms cut into the stone.',
    'У 1738–1745 роках Карпати належали Олексі Довбушу — ватажку опришків, карпатських «розбійників», які, за народною пам’яттю, забирали в багатих і віддавали бідним. Майже кожна скеля тут носить його ім’я. Біля Яремче різьблений гуцульський вказівник позначає початок Стежки Довбуша: близько 4 км буково-ялицевим лісом, повз Камінь Довбуша над Прутом і велетенські пісковикові брили, вгору до гори Маковиця (984 м). Цю стежку проклали ще 1902 року. А трохи на захід, біля села Бубнище, стоять Скелі Довбуша — кам’яний лабіринт майже кілометр завдовжки й до 200 м завширшки, з вежами по 20–30 метрів і таємничими кімнатами, вирубаними в камені.'],
  fact: ['The Dovbush Rocks were formed about 70 million years ago at the bottom of an ancient sea. Nobody has a scientific explanation for the three caves cut into them — all with strict geometric shapes. Historians think the complex was once a fortress that sheltered villagers and opryshky, and Ivan Franko, who visited in 1884, wrote a poem called “Bubnyshche” about it.', 'Скелі Довбуша утворилися приблизно 70 мільйонів років тому на дні давнього моря. Наукового пояснення трьом печерам, вирубаним у них, досі немає — усі вони мають чіткі геометричні форми. Історики вважають, що комплекс колись був фортецею, де ховалися селяни й опришки, а Іван Франко, побувавши тут 1884 року, написав про нього вірш «Бубнище».'],
  why: {
    en: [
      ['The Hutsul Robin Hood', 'Songs and legends about Dovbush have lived in the mountains for almost three centuries.'],
      ['Treasure hunt', 'Locals still believe Dovbush’s treasure is hidden somewhere among these rocks.'],
      ['A 120-year-old trail', 'The Yaremche trail was created in 1902 — Franko, Krushelnytska and Kotsiubynskyi all walked to Dovbush’s Stone.'],
      ['A sea turned to stone', 'The rounded rocks of Bubnyshche were shaped by water on the bottom of a sea 70 million years ago.'],
      ['Two places, one name', 'Don’t mix them up: Dovbush’s Stone and Trail are in Yaremche, Dovbush’s Rocks are near Bubnyshche.'],
    ],
    ua: [
      ['Гуцульський Робін Гуд', 'Пісні й легенди про Довбуша живуть у горах майже три століття.'],
      ['Полювання на скарб', 'Місцеві досі вірять, що скарби Довбуша заховані десь серед цих скель.'],
      ['Стежці понад 120 років', 'Яремчанську стежку проклали 1902 року — до Каменя Довбуша ходили Франко, Крушельницька й Коцюбинський.'],
      ['Море, що стало каменем', 'Округлі скелі Бубнища виточила вода на дні моря 70 мільйонів років тому.'],
      ['Два місця — одне ім’я', 'Не сплутай: Камінь і Стежка Довбуша — у Яремче, а Скелі Довбуша — біля Бубнища.'],
    ],
  },
  look: ['The carved Hutsul sign at the start of the Dovbush Trail in Yaremche.', 'Різьблений гуцульський вказівник на початку Стежки Довбуша в Яремче.'],
  q: ['If you found Dovbush’s treasure, what would you do with it?', 'Якби ти знайшла скарб Довбуша — що б із ним зробила?'],
  alt: ['Dovbush Rocks with rooms carved into the sandstone', 'Скелі Довбуша з кімнатами, вирубаними в пісковику'],
  refs: ['https://www.esu.com.ua/pdf/file/20405.pdf', 'https://karpaty.rocks/en/node/21732', 'https://karpaty.rocks/en/node/22854', 'https://www.vandrivka.com.ua/'] },

/* 29 */ { slug: 'pyrohiv-museum', src: 'Replaced at the author\'s request (St Sophia moved into day 30) · photos from the author', cat: 'tradition', ll: [50.3545, 30.5122],
  dest: ['Pyrohiv', 'Пирогів'], reg: ['Kyiv', 'Київ'],
  t: ['Pyrohiv — Ukraine in one village', 'Пирогів — уся Україна в одному селі'], sub: ['How Ukrainians lived, from the 16th to the 20th century', 'Як жили українці з XVI до XX століття'],
  story: [
    'On the southern edge of Kyiv, among green hills, there is a village where time has stopped. It is the National Museum of Folk Architecture and Life of Ukraine, known to everyone simply as Pyrohiv. Real houses, barns, windmills and wooden churches from every corner of Ukraine — Polissia, Podillia, the Carpathians, Slobozhanshchyna, the South — were carefully taken apart, brought here and rebuilt, log by log. Walk its paths and you move through four centuries, from the 16th to the 20th: thatched roofs, a well with a little roof of its own, a spinning wheel by the window, embroidered rushnyky over the icons. Every house tells the same story — Ukrainians always lived with care: the walls freshly whitewashed, the window frames and the base of the house painted, flowers blooming right up to the doorstep, the yard swept clean. Even the simplest home was neat, bright and full of beauty.',
    'На південній околиці Києва, серед зелених пагорбів, є село, де зупинився час. Це Національний музей народної архітектури та побуту України — для всіх просто Пирогів. Справжні хати, клуні, вітряки й дерев’яні церкви з усіх куточків України — Полісся, Поділля, Карпат, Слобожанщини, Півдня — дбайливо розібрали, перевезли сюди й зібрали знову, колодка до колодки. Ідеш його стежками — і проходиш чотири століття, від XVI до XX: стріхи з очерету й соломи, криниця під власним дашком, прядка біля вікна, вишиті рушники над образами. І кожна хата розповідає одне: українці завжди жили з любов’ю до свого дому. Стіни свіжо побілені, призьба й лиштви підведені фарбою, квіти цвітуть аж до порога, подвір’я чисто підметене. Навіть найпростіша оселя була охайною, світлою й уквітчаною.'],
  fact: ['The museum was founded on 6 February 1969 by a resolution of the Council of Ministers, and opened to visitors in 1976. It covers about 133 hectares — the largest open-air museum in Ukraine — with around 300 architectural monuments and some 70,000 everyday objects: clothes, embroidery, tools, ceramics. The land once belonged to the Kyiv Cave Monastery; the village of Pyrohivka is first mentioned in 1627.', 'Музей заснували 6 лютого 1969 року постановою Ради Міністрів, а відвідувачів він прийняв 1976-го. Він займає близько 133 гектарів — це найбільший музей просто неба в Україні — і має близько 300 пам’яток архітектури та приблизно 70 000 предметів побуту: одяг, вишивку, знаряддя, кераміку. Колись ці землі належали Києво-Печерській лаврі, а село Пирогівка вперше згадується 1627 року.'],
  why: {
    en: [
      ['All of Ukraine in one walk', 'Each part of the museum is a region: from Polissia log cabins to Carpathian churches and white Podillia houses.'],
      ['Real, not replicas', 'The houses, mills and churches are genuine — dismantled in their villages and rebuilt here.'],
      ['White walls, bright flowers', 'Whitewashing the house was a ritual: in spring and before great holidays the walls were made snow-white again, and flowers were planted right by the windows.'],
      ['Life inside', 'Stoves, chests, spinning wheels and rushnyky show how a family lived, worked and celebrated.'],
      ['Windmills on the hill', 'The row of old wooden windmills is the symbol of Pyrohiv — and the best place for sunset.'],
      ['Our heritage', 'It is a memory of where we come from: hardworking, tidy, beauty-loving people who made every home a little celebration.'],
    ],
    ua: [
      ['Уся Україна за одну прогулянку', 'Кожна частина музею — окремий край: від поліських зрубів до карпатських церков і білих подільських хат.'],
      ['Справжні, а не копії', 'Хати, млини й церкви — автентичні: їх розібрали в рідних селах і зібрали тут.'],
      ['Білі стіни, яскраві квіти', 'Білити хату було ритуалом: навесні й перед великими святами стіни знову ставали сніжно-білими, а під вікнами саджали квіти.'],
      ['Життя всередині', 'Піч, скриня, прядка й рушники показують, як родина жила, працювала й святкувала.'],
      ['Вітряки на пагорбі', 'Ряд старих дерев’яних вітряків — символ Пирогова й найкраще місце для заходу сонця.'],
      ['Наша спадщина', 'Це пам’ять про те, звідки ми: працьовиті, охайні, закохані в красу люди, які робили кожну оселю маленьким святом.'],
    ],
  },
  look: ['A white house buried in flowers — the way Ukrainian homes always looked.', 'Біла хата в квітах — такими завжди були українські оселі.'],
  q: ['If you could spend one day in a house like this, what would you do first?', 'Якби ти могла провести один день у такій хаті — що б зробила насамперед?'],
  alt: ['A whitewashed thatched house and a well in Pyrohiv', 'Побілена хата під стріхою й криниця в Пирогові'],
  refs: ['https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B8%D1%80%D0%BE%D0%B3%D0%BE%D0%B2%D0%BE_2015_(57).jpg', 'https://esu.com.ua/pdf/file/71319.pdf', 'https://www.pyrohiv.com/'] },

/* 30 */ { slug: 'kyiv-heart', src: 'Merged at the author\'s request: Kyiv highlights · photos from the author', cat: 'architecture', ll: [50.4510, 30.5230],
  dest: ['Kyiv', 'Київ'], reg: ['Kyiv', 'Київ'],
  t: ['The Heart of Kyiv', 'Серце Києва'], sub: ['Golden domes, green hills and the wide Dnipro', 'Золоті бані, зелені пагорби й широкий Дніпро'],
  story: [
    'The journey ends where it began — in Kyiv, a city of golden domes on green hills above the Dnipro. Start at the Kyiv Pechersk Lavra, the ancient cave monastery whose great bell tower rises over the river. Walk to Saint Sophia’s Cathedral, where 11th-century mosaics still glow gold. Go down to St Andrew’s Church, Rastrelli’s turquoise baroque jewel floating above Podil — on misty mornings it seems to stand on a cloud — and follow the winding Andriivskyi Descent to Kontraktova Square, where a Ferris wheel lights up the winter evening. On the way, look up at the House with Chimaeras, covered with stone elephants, rhinos and frogs by architect Vladyslav Horodetskyi; stand under the winged Berehynia on Independence Square; and climb to the Motherland monument, where the blue-and-yellow flag flies over the river. In spring, the lilacs of the Botanical Garden bloom around the domes of Vydubychi Monastery. And to finish, ride down to Arsenalna, about 105 metres below the surface — one of the deepest metro stations in the world.',
    'Подорож закінчується там, де почалася, — у Києві, місті золотих бань на зелених пагорбах над Дніпром. Почни з Києво-Печерської лаври — давнього печерного монастиря, чия велична дзвіниця височіє над річкою. Пройдися до Софійського собору, де мозаїки XI століття досі сяють золотом. Спустися до Андріївської церкви — бірюзової барокової перлини Растреллі, що ніби пливе над Подолом, а туманного ранку стоїть просто на хмарі, — і звивистим Андріївським узвозом дійди до Контрактової площі, де взимку світиться колесо огляду. Дорогою зазирни на Будинок з химерами, який архітектор Владислав Городецький обліпив кам’яними слонами, носорогами й жабами; постій під крилатою Берегинею на Майдані Незалежності; піднімися до монумента «Мати-Батьківщина», де над Дніпром майорить синьо-жовтий прапор. Навесні бузок Ботанічного саду цвіте довкола бань Видубицького монастиря. А наостанок — спуск на «Арсенальну», приблизно 105 метрів під землею, одну з найглибших станцій метро у світі.'],
  fact: ['Saint Sophia’s Cathedral and the Kyiv Pechersk Lavra became Ukraine’s very first UNESCO World Heritage site in 1990. Legend says St Andrew’s Church has no bells because their ringing would awaken a sea sleeping beneath Kyiv. And in 2023 the Soviet coat of arms on the Motherland’s shield was replaced with the Ukrainian trident.', 'Софійський собор і Києво-Печерська лавра 1990 року стали найпершим об’єктом Світової спадщини ЮНЕСКО в Україні. За легендою, на Андріївській церкві немає дзвонів, бо їхній дзвін розбудив би море, що спить під Києвом. А 2023 року радянський герб на щиті «Матері-Батьківщини» замінили українським тризубом.'],
  why: {
    en: [
      ['Golden domes', 'The Lavra, Saint Sophia and Vydubychi — monasteries and cathedrals that have watched over the Dnipro for almost a thousand years.'],
      ['St Andrew’s & the Descent', 'Rastrelli’s baroque church and Kyiv’s most artistic street, cosy with lanterns in winter.'],
      ['House with Chimaeras', 'Horodetskyi built it for himself and filled it with stone animals; today it hosts diplomatic ceremonies.'],
      ['Symbols of freedom', 'The Berehynia on Maidan and the Motherland with the trident on her shield — and the flag flying above the city.'],
      ['A city of gardens', 'Lilacs in the Botanical Garden, chestnuts on the streets, green slopes over the river.'],
      ['Arsenalna', 'About 105 m deep — two long escalators one after another, because Kyiv stands on high hills.'],
      ['Back to the start', 'Day 1 opened the Golden Gates; day 30 walks you through the city they once guarded.'],
    ],
    ua: [
      ['Золоті бані', 'Лавра, Софія й Видубичі — монастирі та собори, що майже тисячу років дивляться на Дніпро.'],
      ['Андріївська й узвіз', 'Барокова церква Растреллі й наймистецькіша вулиця Києва, затишна взимку з ліхтарями.'],
      ['Будинок з химерами', 'Городецький збудував його для себе й заселив кам’яними звірами; тепер тут дипломатичні церемонії.'],
      ['Символи свободи', 'Берегиня на Майдані й «Мати-Батьківщина» з тризубом на щиті — і прапор над містом.'],
      ['Місто садів', 'Бузок у Ботанічному саду, каштани на вулицях, зелені схили над річкою.'],
      ['«Арсенальна»', 'Близько 105 м углиб — два довгі ескалатори поспіль, бо Київ стоїть на високих пагорбах.'],
      ['Повернення до початку', 'День 1 відчинив Золоті ворота; день 30 веде містом, яке вони колись охороняли.'],
    ],
  },
  look: ['St Andrew’s Church standing above the morning fog.', 'Андріївська церква над ранковим туманом.'],
  q: ['Where in Kyiv would you take me first?', 'Куди в Києві ти повела б мене першим ділом?'],
  alt: ['The Kyiv Pechersk Lavra above the Dnipro in autumn', 'Києво-Печерська лавра над Дніпром восени'] },

/* 31 */ { slug: 'shchedryk-shchedryi-vechir', src: 'Additional · fixed Dec 31 + merged Original #25', cat: 'music', ll: [48.6760, 28.8480],
  dest: ['Shchedryi Vechir', 'Щедрий вечір'], reg: ['Tulchyn, home of Leontovych\'s Shchedryk', 'Тульчин, де жив Леонтович'],
  t: ['Shchedryk — The Melody That Conquered the World', 'Щедрик — мелодія, що підкорила світ'], sub: ['Shchedryi Vechir, the generous evening', 'Щедрий вечір'],
  story: [
    'On Shchedryi Vechir, the generous evening, Ukrainians sing shchedrivky — songs wishing a rich and happy new year. One of them tells of a swallow flying into a house to promise its owner a bountiful year. Composer Mykola Leontovych, a teacher in the small town of Tulchyn, arranged it into Shchedryk, first performed in Kyiv in 1916. Ukrainian choirs carried it across the world, and in 1936 it got English lyrics — becoming Carol of the Bells.',
    'На Щедрий вечір українці співають щедрівки — пісні, що бажають багатого й щасливого нового року. В одній із них ластівка прилітає до хати й обіцяє господареві щедрий рік. Композитор Микола Леонтович, учитель із невеликого Тульчина, обробив її — так з’явився «Щедрик», уперше виконаний у Києві 1916 року. Українські хори понесли його світом, а 1936 року він отримав англійський текст і став «Carol of the Bells».'],
  fact: ['The melody known worldwide as Carol of the Bells began as a Ukrainian shchedrivka about a swallow.', 'Мелодія, яку весь світ знає як «Carol of the Bells», народилася як українська щедрівка про ластівку.'],
  look: ['Carollers with Christmas stars on a winter street in Poltava.', 'Звіздарі з різдвяними зірками на зимовій вулиці Полтави.'],
  q: ['Which of the 31 places would you visit first?', 'Яке з 31 місця ти відвідала б першим?'],
  alt: ['Christmas carollers in Kryvorivnia, Carpathians', 'Різдво в Криворівні, Карпати'] },
];

const pad = (n: number) => String(n).padStart(2, '0');

export const DAYS: Discovery[] = RAW.map((r, i) => {
  const day = i + 1;
  return {
    id: r.slug,
    calendarDate: `${config.adventStartDate.slice(0, 8)}${pad(day)}`,
    dayNumber: day,
    sourceEntry: r.src,
    destination: { en: r.dest[0], ua: r.dest[1] },
    region: { en: r.reg[0], ua: r.reg[1] },
    coordinates: r.ll,
    category: r.cat,
    titleEN: r.t[0], titleUA: r.t[1],
    subtitleEN: r.sub[0], subtitleUA: r.sub[1],
    storyEN: r.story[0], storyUA: r.story[1],
    factEN: r.fact[0], factUA: r.fact[1],
    lookCloser: { en: r.look[0], ua: r.look[1], image: `destinations/${r.slug}-detail.jpg`, photo: PHOTOS[day].detail },
    questionEN: r.q[0], questionUA: r.q[1],
    image: `destinations/${r.slug}.jpg`,
    photo: PHOTOS[day].main,
    more: PHOTOS[day].more,
    imageAlt: { en: r.alt[0], ua: r.alt[1] },
    why: r.why,
    sourceReferences: r.refs ?? [],
    discoveryStatus: 'locked',
  };
});

if (DAYS.length !== config.totalDays) console.warn(`Expected ${config.totalDays} days, got ${DAYS.length}`);
