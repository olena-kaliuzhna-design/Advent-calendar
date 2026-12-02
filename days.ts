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
  look: ['A Przewalski\'s horse inside the exclusion zone.', 'Кінь Пржевальського в зоні відчуження.'],
  q: ['Does this make you feel hopeful or sad — or both?', 'Тобі від цього світліше чи сумніше — а може, і те, і те?'],
  alt: ['A wild Przewalski\'s horse in the snow in the Chornobyl zone', 'Дикий кінь Пржевальського на снігу в Чорнобильській зоні'],
  refs: ['https://www.ctvnews.ca/climate-and-environment/article/chornobyls-radioactive-landscape-is-testament-to-natures-resilience-and-survival-spirit/'] },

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
  t: ['Derzhprom', 'Держпром'], sub: ['A concrete dream of the future', 'Бетонна мрія про майбутнє'],
  story: [
    'Built between 1925 and 1928, Derzhprom looked like science fiction: towers of concrete and glass linked by bridges high above Freedom Square. It is one of the most remarkable constructivist buildings anywhere, and was among the first skyscrapers of its era in this part of the world. Stand in the middle of the square and the whole composition seems to rise and step towards you.',
    'Збудований у 1925–1928 роках, Держпром виглядав як наукова фантастика: вежі з бетону й скла, з’єднані переходами високо над майданом Свободи. Це одна з найвизначніших конструктивістських будівель світу й один із перших хмарочосів свого часу в цій частині Європи. Стань посеред площі — і вся композиція ніби підіймається й крокує тобі назустріч.'],
  fact: ['Kharkiv was the capital of Soviet Ukraine from 1919 to 1934 — that is why such an ambitious building appeared here and not in Kyiv.', 'Харків був столицею радянської України з 1919 по 1934 рік — саме тому така амбітна споруда постала тут, а не в Києві.'],
  look: ['An archive photograph of Derzhprom on display in the building\'s own museum.', 'Архівне фото Держпрому в музеї всередині самої будівлі.'],
  q: ['Do you prefer old-world charm or bold modern buildings?', 'Тобі ближчий старовинний шарм чи сміливі модерні будівлі?'],
  alt: ['Derzhprom building on Freedom Square in Kharkiv', 'Держпром на майдані Свободи в Харкові'] },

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
  look: ['A close-up of a single brushstroke petal.', 'Пелюстка, виписана одним мазком, зблизька.'],
  q: ['What would you paint on your own wall?', 'Що б ти намалювала на власній стіні?'],
  alt: ['Close-up of colourful Petrykivka floral painting', 'Яскравий петриківський квітковий розпис зблизька'] },

/* 8 */ { slug: 'dnipro-space-city', src: 'Original #7', cat: 'science', ll: [48.4647, 35.0462],
  dest: ['Dnipro', 'Дніпро'], reg: ['Dnipropetrovsk region', 'Дніпропетровщина'],
  t: ['Ukraine\'s Space City', 'Космічне місто України'], sub: ['Rockets, engineers and a very wide river', 'Ракети, інженери й дуже широка річка'],
  story: [
    'For decades Dnipro was a closed city — and for a reason. Its design bureau and factory became among the world\'s major centres of rocket and aerospace engineering. Generations of Ukrainian engineers designed launch vehicles and satellites here. Today the city is open, energetic and stretched along one of the widest parts of the Dnipro River, with a long riverside promenade.',
    'Десятиліттями Дніпро був закритим містом — і недарма. Тутешнє конструкторське бюро й завод стали одними з провідних світових центрів ракетно-космічної техніки. Покоління українських інженерів створювали тут ракети-носії та супутники. Сьогодні місто відкрите, енергійне й розкинулося вздовж однієї з найширших ділянок Дніпра з довгою набережною.'],
  fact: ['Rockets developed in Dnipro have launched satellites for many countries around the world.', 'Ракети, розроблені в Дніпрі, виводили на орбіту супутники багатьох країн світу.'],
  look: ['A building of the Pivdenne design bureau, where Ukrainian rockets are designed.', 'Корпус КБ «Південне», де проєктують українські ракети.'],
  q: ['Would you go to space if you had the chance?', 'Полетіла б ти в космос, якби випала нагода?'],
  alt: ['Dnipro city skyline above the river', 'Панорама міста Дніпро над річкою'] },

/* 9 */ { slug: 'khortytsia-island', src: 'Original #8', cat: 'history', ll: [47.8400, 35.0800],
  dest: ['Khortytsia', 'Хортиця'], reg: ['Zaporizhzhia', 'Запоріжжя'],
  t: ['The Island of Cossack Heritage', 'Острів козацької слави'], sub: ['Granite cliffs in the middle of the Dnipro', 'Гранітні скелі посеред Дніпра'],
  story: [
    'Khortytsia is the largest island on the Dnipro River, about twelve kilometres of steppe, oak groves and granite cliffs. Beyond the old rapids, this was the land of the Zaporizhian Cossacks — free warriors who built their fortified Sich on the river\'s islands. Today the island is a national reserve, where you can stand on the rocks and watch the Dnipro split around you.',
    'Хортиця — найбільший острів на Дніпрі: близько дванадцяти кілометрів степу, дібров і гранітних скель. За колишніми порогами тут була земля запорозьких козаків — вільних воїнів, що будували свої укріплені Січі на дніпровських островах. Нині острів — національний заповідник, і можна стати на скелі й дивитися, як Дніпро розходиться довкола тебе.'],
  fact: ['The island is linked to the legendary Zaporizhian Oak, believed to have lived for around seven centuries — legend says Cossacks gathered in its shade.', 'З островом пов’язаний легендарний Запорозький дуб, якому, за переказами, було близько семи століть. Кажуть, у його тіні збиралися козаки.'],
  look: ['What remains of the legendary Zaporizhian Oak.', 'Те, що лишилося від легендарного Запорозького дуба.'],
  q: ['Where do you go when you need to feel free?', 'Куди ти йдеш, коли хочеш відчути свободу?'],
  alt: ['Khortytsia island cliffs and the Dnipro River', 'Скелі острова Хортиця і Дніпро'] },

/* 10 */ { slug: 'olbia-ruins', src: 'Original #9', cat: 'history', ll: [46.6930, 31.9000],
  dest: ['Olbia', 'Ольвія'], reg: ['Mykolaiv region', 'Миколаївщина'],
  t: ['An Ancient Greek City', 'Давньогрецьке місто'], sub: ['Greece, on the shores of Ukraine', 'Греція на українському березі'],
  story: [
    'In the 6th century BCE, Greek settlers from Miletus sailed into the estuary of the Southern Bug and founded Olbia — "the happy one". It grew into a rich trading city with temples, an agora and a theatre, where Greeks and Scythians traded grain, wine and stories. Today its ruins lie on a quiet steppe bluff above the water, and archaeologists still dig there every summer.',
    'У VI столітті до н. е. грецькі переселенці з Мілета припливли в гирло Південного Бугу й заснували Ольвію — «щасливу». Вона стала багатим торговим містом із храмами, агорою й театром, де греки та скіфи міняли зерно, вино й історії. Сьогодні руїни лежать на тихому степовому пагорбі над водою, і археологи досі щоліта ведуть тут розкопки.'],
  fact: ['Olbia cast unusual bronze coins shaped like little dolphins.', 'В Ольвії відливали незвичайні бронзові монетки у формі маленьких дельфінів.'],
  look: ['Bronze dolphin-shaped coins from Olbia.', 'Бронзові монетки-дельфінчики з Ольвії.'],
  q: ['If you found an ancient coin, would you keep it or give it to a museum?', 'Якби ти знайшла давню монету — залишила б собі чи віддала в музей?'],
  alt: ['Ruins of ancient Olbia above the estuary', 'Руїни давньої Ольвії над лиманом'] },

/* 11 */ { slug: 'odesa-potemkin-stairs', src: 'Original #10', cat: 'architecture', ll: [46.4880, 30.7410],
  dest: ['Odesa', 'Одеса'], reg: ['Odesa region', 'Одещина'],
  t: ['The Potemkin Stairs', 'Потьомкінські сходи'], sub: ['A staircase that plays with your eyes', 'Сходи, що грають із зором'],
  story: [
    'Odesa\'s grand staircase runs from the city down towards the sea. It was built between 1837 and 1841, and designed with a clever trick of perspective: the stairs are wider at the bottom than at the top, so they look longer from below and shorter from above. Odesa itself is a city of sea air, humour, music and elegant façades.',
    'Велика одеська драбина веде з міста вниз до моря. Її збудували в 1837–1841 роках і задумали з хитрим перспективним трюком: унизу сходи ширші, ніж угорі, тож знизу вони здаються довшими, а згори — коротшими. А сама Одеса — це морське повітря, гумор, музика й елегантні фасади.'],
  fact: ['The original staircase had 200 steps; today it has 192. Stand at the top and you see only the landings — at the bottom, only the steps. In 2023, the historic centre of Odesa joined the UNESCO World Heritage List.', 'Спочатку сходинок було 200, тепер — 192. Згори видно лише майданчики, а знизу — тільки сходинки. 2023 року історичний центр Одеси внесли до Списку всесвітньої спадщини ЮНЕСКО.'],
  look: ['The stairs from the top — only the landings show.', 'Сходи згори — видно лише майданчики.'],
  q: ['Mountains or sea — which one is yours?', 'Гори чи море — що з цього твоє?'],
  alt: ['Aerial view of the Potemkin Stairs in Odesa', 'Потьомкінські сходи в Одесі з висоти'] },

/* 12 */ { slug: 'uman-sofiyivka', src: 'Original #11', cat: 'nature', ll: [48.7630, 30.2230],
  dest: ['Uman', 'Умань'], reg: ['Cherkasy region', 'Черкащина'],
  t: ['Sofiyivka Park', 'Парк «Софіївка»'], sub: ['A love letter written in stone and water', 'Освідчення, написане каменем і водою'],
  story: [
    'In 1796, Count Stanisław Potocki began creating a park as a gift for his wife, Sofia. Hundreds of workers moved boulders, dug ponds and built grottoes, waterfalls and bridges, turning a rocky river valley into a romantic dream inspired by ancient myths. More than two centuries later, Sofiyivka is still one of the most beautiful landscape parks in Europe.',
    '1796 року граф Станіслав Потоцький почав створювати парк у подарунок своїй дружині Софії. Сотні робітників перекочували валуни, копали ставки, зводили гроти, водоспади й місточки — і скеляста річкова долина перетворилася на романтичну мрію за мотивами античних міфів. Понад два століття потому «Софіївка» досі — один із найгарніших пейзажних парків Європи.'],
  fact: ['The park has an underground river called the Acheron — and you can float along it by boat, just like in Greek mythology.', 'У парку є підземна річка Ахеронт — і нею можна пропливти на човні, як у грецьких міфах.'],
  look: ['A boat on the underground river Acheron.', 'Човен на підземній річці Ахеронт.'],
  q: ['What is the most romantic gift you can imagine?', 'Який найромантичніший подарунок ти можеш уявити?'],
  alt: ['Bridges and ponds in Sofiyivka park, Uman', 'Містки й ставки в парку «Софіївка», Умань'] },

/* 13 */ { slug: 'vinnytsia-fountain', src: 'Original #12', cat: 'culture', ll: [49.2290, 28.4700],
  dest: ['Vinnytsia', 'Вінниця'], reg: ['Vinnytsia region', 'Вінниччина'],
  t: ['The Floating Fountain', 'Плавучий фонтан'], sub: ['Light, music and water on the Southern Bug', 'Світло, музика й вода на Південному Бузі'],
  story: [
    'On warm evenings, half of Vinnytsia seems to gather on the embankment of the Southern Bug. As the sun sets, a huge floating fountain wakes up in the river: jets of water dance to music, lit in changing colours, with laser images projected onto curtains of spray. It is one of the largest floating fountains in Europe — and the city\'s favourite place for a summer date.',
    'Теплими вечорами пів Вінниці збирається на набережній Південного Бугу. Щойно сідає сонце, посеред річки прокидається величезний плавучий фонтан: струмені води танцюють під музику, змінюють кольори, а на водяні завіси проєктують лазерні картини. Це один із найбільших плавучих фонтанів Європи — і улюблене місце міста для літніх побачень.'],
  fact: ['Vinnytsia\'s trams include cars that once ran through the streets of Zurich.', 'Частина вінницьких трамваїв колись їздила вулицями Цюриха.'],
  look: ['A Swiss tram on a Vinnytsia street.', 'Швейцарський трамвай на вінницькій вулиці.'],
  q: ['What song would you choose for the fountain to dance to?', 'Під яку пісню ти б хотіла, щоб танцював фонтан?'],
  alt: ['Vinnytsia floating fountain at sunset', 'Вінницький плавучий фонтан на заході сонця'] },

/* 14 */ { slug: 'khotyn-fortress', src: 'Original #13', cat: 'history', ll: [48.5220, 26.4980],
  dest: ['Khotyn', 'Хотин'], reg: ['Chernivtsi region', 'Чернівеччина'],
  t: ['Khotyn Fortress', 'Хотинська фортеця'], sub: ['Stone walls above the Dniester', 'Кам’яні мури над Дністром'],
  story: [
    'High above the Dniester, Khotyn Fortress looks exactly like a fortress should: thick walls, round towers, patterned stone. In 1621, it witnessed the famous Battle of Khotyn, when Cossacks led by Hetman Petro Sahaidachnyi, together with the Polish-Lithuanian army, held back a far larger Ottoman force. Today the silence there is broken only by the river and the wind.',
    'Високо над Дністром Хотинська фортеця виглядає саме так, як має виглядати фортеця: товсті мури, круглі вежі, візерунчасте каміння. 1621 року вона стала свідком славетної Хотинської битви: козаки гетьмана Петра Сагайдачного разом із військом Речі Посполитої зупинили значно більше османське військо. Тепер тишу тут порушують лише річка й вітер.'],
  fact: ['The fortress is so cinematic that it has served as a filming location for numerous historical movies.', 'Фортеця настільки кінематографічна, що в ній знімали чимало історичних фільмів.'],
  look: ['The massive walls of the fortress.', 'Масивні мури фортеці.'],
  q: ['Which historical film would you set in this fortress?', 'Який історичний фільм ти б зняла в цій фортеці?'],
  alt: ['Khotyn Fortress above the Dniester', 'Хотинська фортеця над Дністром'] },

/* 15 */ { slug: 'kamianets-podilskyi', src: 'Original #14', cat: 'history', ll: [48.6740, 26.5640],
  dest: ['Kamianets-Podilskyi', 'Кам’янець-Подільський'], reg: ['Khmelnytskyi region', 'Хмельниччина'],
  t: ['The City on a Stone Island', 'Місто на кам’яному острові'], sub: ['A town wrapped in a canyon', 'Місто, загорнуте в каньйон'],
  story: [
    'The Smotrych River curls almost completely around the old town of Kamianets, cutting a deep canyon and leaving the city on a rocky island. The only way in was across a bridge guarded by a fortress — which is why it was so hard to capture. Walking its streets, you meet Catholic, Orthodox, Armenian and Ottoman traces side by side.',
    'Річка Смотрич майже повністю огинає старе місто Кам’янця, прорізаючи глибокий каньйон, і місто опиняється на скелястому острові. Потрапити сюди можна було тільки мостом, який стерегла фортеця, — тож узяти Кам’янець було дуже складно. Блукаючи вуличками, бачиш поруч католицькі, православні, вірменські й османські сліди.'],
  fact: ['The city\'s former minaret is crowned with a golden statue of the Virgin Mary — a monument to its many changes of ruler.', 'Колишній мінарет міста увінчаний золотою статуєю Богородиці — пам’ятка про те, як часто тут змінювалася влада.'],
  look: ['The minaret topped with the statue of the Virgin Mary.', 'Мінарет, увінчаний статуєю Богородиці.'],
  q: ['Would you rather live in a castle or a lighthouse?', 'Ти б жила в замку чи в маяку?'],
  alt: ['Aerial view of Kamianets-Podilskyi fortress and canyon', 'Кам’янець-Подільська фортеця і каньйон з висоти'] },

/* 16 */ { slug: 'optymistychna-cave', src: 'Original #15', cat: 'nature', ll: [48.7100, 25.9800],
  dest: ['Optymistychna Cave', 'Печера Оптимістична'], reg: ['Ternopil region', 'Тернопільщина'],
  t: ['Optymistychna Cave', 'Печера Оптимістична'], sub: ['A hidden labyrinth beneath the fields', 'Прихований лабіринт під полями'],
  story: [
    'Under ordinary farmland near the village of Korolivka lies an extraordinary maze. Optymistychna is one of the world\'s longest gypsum caves, with more than 260 kilometres of mapped passages — and explorers keep finding more. Inside, the walls sparkle with crystals and the air is still and cool. Most of it is open only to experienced cavers.',
    'Під звичайними полями біля села Королівка ховається неймовірний лабіринт. Оптимістична — одна з найдовших гіпсових печер світу: понад 260 кілометрів нанесених на карту ходів, і спелеологи досі знаходять нові. Усередині стіни іскряться кристалами, а повітря тихе й прохолодне. Більша частина відкрита лише для досвідчених дослідників.'],
  fact: ['The explorers named it themselves when they first investigated it — and judging by how far it goes, their optimism was justified.', 'Назву печері дали самі дослідники, коли вперше її вивчали, — і, судячи з того, як далеко вона тягнеться, оптимізм виправдався.'],
  look: ['The modest entrance to one of the world\'s longest caves.', 'Скромний вхід до однієї з найдовших печер світу.'],
  q: ['What would you name a cave if you discovered one?', 'Як би ти назвала печеру, якби відкрила її?'],
  alt: ['Gypsum crystal formations in Optymistychna Cave', 'Гіпсові кристали в печері Оптимістична'] },

/* 17 */ { slug: 'chernivtsi-residence', src: 'Original #16', cat: 'architecture', ll: [48.2960, 25.9240],
  dest: ['Chernivtsi', 'Чернівці'], reg: ['Chernivtsi region', 'Чернівеччина'],
  t: ['The Residence of Bukovinian Metropolitans', 'Резиденція буковинських митрополитів'], sub: ['A university that looks like a fairy tale', 'Університет, схожий на казку'],
  story: [
    'Red brick, patterned roofs, arches and towers — the former Residence of Bukovinian and Dalmatian Metropolitans in Chernivtsi looks like a palace from a storybook. Designed by Czech architect Josef Hlávka and built in the second half of the 19th century, it now houses Yuriy Fedkovych Chernivtsi National University. The ensemble is on UNESCO\'s World Heritage List.',
    'Червона цегла, візерунчасті дахи, арки й вежі — колишня Резиденція митрополитів Буковини й Далмації в Чернівцях схожа на палац із казкової книжки. Її спроєктував чеський архітектор Йозеф Главка, а збудували в другій половині XIX століття. Тепер тут Чернівецький національний університет імені Юрія Федьковича, а ансамбль входить до Списку всесвітньої спадщини ЮНЕСКО.'],
  fact: ['The roof tiles form a pattern inspired by traditional Bukovinian embroidery — a building literally wearing a vyshyvanka.', 'Черепиця на дахах складається у візерунок за мотивами буковинської вишивки — будівля буквально вдягнена у вишиванку.'],
  look: ['The ensemble from above — look for the patterned roofs.', 'Ансамбль згори — придивись до візерунчастих дахів.'],
  q: ['Would you like to study in a building like this?', 'Хотіла б ти навчатися в такій будівлі?'],
  alt: ['Chernivtsi University, former Residence of Bukovinian Metropolitans', 'Чернівецький університет, колишня Резиденція митрополитів'] },

/* 18 */ { slug: 'yaremche-dovbush-trail', src: 'Additional · fixed Dec 18', cat: 'nature', ll: [48.4570, 24.5560],
  dest: ['Yaremche', 'Яремче'], reg: ['Ivano-Frankivsk region', 'Прикарпаття'],
  t: ['Dovbush Trail', 'Стежка Довбуша'], sub: ['Rocks, forest and a legendary outlaw', 'Скелі, ліс і легендарний ватажок'],
  story: [
    'Near Yaremche, a forest path winds between giant mossy boulders, caves and rock walls. Locals connect every stone here with Oleksa Dovbush, the 18th-century leader of the opryshky — Carpathian outlaws who, in folk memory, took from the rich and gave to the poor. Walk it in the morning mist and the stories feel very close.',
    'Біля Яремче лісова стежка в’ється між велетенськими замшілими брилами, печерами й скельними стінами. Місцеві пов’язують тут кожен камінь з Олексою Довбушем — ватажком опришків XVIII століття, карпатських «розбійників», які, за народною пам’яттю, забирали в багатих і віддавали бідним. Пройди нею вранці в тумані — і легенди стануть зовсім близькими.'],
  fact: ['The rocky landscape is woven into mountain folklore: legends speak of hidden treasure and caves where Dovbush and his men once sheltered.', 'Цей скелястий край увесь пронизаний гірським фольклором: легенди розповідають про сховані скарби й печери, де колись ховалися Довбуш і його побратими.'],
  look: ['Winter over Yaremche and the Carpathian forests.', 'Зима над Яремче й карпатськими лісами.'],
  q: ['Do you believe some legends might be true?', 'Ти віриш, що деякі легенди можуть бути правдою?'],
  alt: ['Probiy waterfall on the Prut in Yaremche', 'Водоспад Пробій на Пруті в Яремчі'] },

/* 19 */ { slug: 'hoverla', src: 'Additional · fixed Dec 19', cat: 'nature', ll: [48.1600, 24.5000],
  dest: ['Hoverla', 'Говерла'], reg: ['Carpathians', 'Карпати'],
  t: ['The Highest Peak', 'Найвища вершина'], sub: ['2,061 metres above sea level', '2061 метр над рівнем моря'],
  story: [
    'Hoverla is the highest mountain in Ukraine, rising to 2,061 metres in the Chornohora range of the Carpathians. In summer, thousands of people climb it — first through spruce forest, then across meadows to the bare summit. In winter it turns white and serious, a climb only for the well prepared. On a clear day, the ridges roll away in every direction like waves.',
    'Говерла — найвища гора України: 2061 метр у Чорногірському хребті Карпат. Улітку на неї підіймаються тисячі людей — спершу ялиновим лісом, потім полонинами до голої вершини. Узимку вона стає білою й суворою — тільки для добре підготовлених. У ясний день хребти розходяться на всі боки, як хвилі.'],
  fact: ['One of the sources of the Prut River begins near the mountain — a stream that eventually flows into the Danube.', 'Біля гори бере початок одне з витоків Пруту — струмочок, що зрештою впадає в Дунай.'],
  look: ['Hoverla in summer, when thousands climb it.', 'Говерла влітку, коли на неї підіймаються тисячі людей.'],
  q: ['Would you climb Hoverla with me one day?', 'Піднялася б ти зі мною колись на Говерлу?'],
  alt: ['Snow-covered summit of Hoverla', 'Засніжена вершина Говерли'],
  refs: ['https://www.esu.com.ua/pdf/file/25087.pdf'] },

/* 20 */ { slug: 'synevyr-lake', src: 'Original #17', cat: 'nature', ll: [48.6170, 23.6830],
  dest: ['Synevyr', 'Синевир'], reg: ['Zakarpattia', 'Закарпаття'],
  t: ['The Mirror of the Carpathians', 'Дзеркало Карпат'], sub: ['A dark lake among spruce forests', 'Темне озеро серед смерек'],
  story: [
    'Synevyr is the largest lake in the Ukrainian Carpathians, lying almost a thousand metres up among spruce-covered mountains. Its dark, still water reflects the forest so perfectly that it is called the Sea Eye. The name is tied to a legend of Syn and Vyr — a shepherd and a count\'s daughter whose forbidden love turned into a lake of tears.',
    'Синевир — найбільше озеро Українських Карпат, на висоті майже тисячі метрів серед смерекових гір. Його темна спокійна вода так ідеально віддзеркалює ліс, що озеро називають Морським оком. Назву пов’язують із легендою про Синя й Виру — пастуха й графську доньку, чиє заборонене кохання стало озером сліз.'],
  fact: ['Nearby there is a rehabilitation centre for brown bears rescued from captivity — they live there in large forest enclosures.', 'Неподалік працює реабілітаційний центр для бурих ведмедів, урятованих із неволі, — вони живуть там у великих лісових вольєрах.'],
  look: ['A rescued brown bear in the forest enclosure.', 'Урятований бурий ведмідь у лісовому вольєрі.'],
  q: ['Which legend from your country do you love most?', 'Яка легенда твоєї країни тобі найдорожча?'],
  alt: ['Synevyr Lake with misty mountains and forest reflections', 'Озеро Синевир із туманними горами й віддзеркаленням лісу'] },

/* 21 */ { slug: 'uzhhorod-sakura', src: 'Original #18', cat: 'culture', ll: [48.6200, 22.2950],
  dest: ['Uzhhorod', 'Ужгород'], reg: ['Zakarpattia', 'Закарпаття'],
  t: ['The City of Sakura', 'Місто сакур'], sub: ['Ukraine\'s westernmost regional capital', 'Найзахідніший обласний центр України'],
  story: [
    'Every spring, Uzhhorod turns pink. Its streets are lined with Japanese cherry trees, and when they bloom the whole city goes out to walk beneath them. Along the river Uzh stretches a famous linden alley, often called the longest in Europe — a green tunnel in summer and a golden one in autumn. Uzhhorod is small, slow and very charming.',
    'Щовесни Ужгород стає рожевим. Його вулиці засаджені японськими вишнями, і коли вони цвітуть, усе місто виходить гуляти під ними. Уздовж річки Уж тягнеться славетна липова алея, яку часто називають найдовшою в Європі, — зелений тунель улітку й золотий восени. Ужгород маленький, неспішний і дуже чарівний.'],
  fact: ['The city hides dozens of tiny bronze mini-sculptures by artist Mykhailo Kolodko on its streets — finding them all is a local game.', 'Містом розкидано десятки крихітних бронзових мініскульптур художника Михайла Колодка — знайти їх усі є місцевою грою.'],
  look: ['The famous linden alley along the river Uzh.', 'Славетна липова алея вздовж річки Уж.'],
  q: ['Do you have a favourite tree or flower season?', 'У тебе є улюблене дерево чи сезон цвітіння?'],
  alt: ['Sakura in bloom in Uzhhorod', 'Цвітіння сакур в Ужгороді'] },

/* 22 */ { slug: 'lviv-coffee', src: 'Original #19', cat: 'culture', ll: [49.8420, 24.0310],
  dest: ['Lviv', 'Львів'], reg: ['Lviv region', 'Львівщина'],
  t: ['The City of Coffee', 'Місто кави'], sub: ['Cobblestones, trams and the smell of coffee', 'Бруківка, трамваї й запах кави'],
  story: [
    'In Lviv, coffee is not a drink — it is a ritual. The city has a long and fascinating coffee culture: tiny cafés in old courtyards, coffee brewed in hot sand, conversations that last for hours. Lviv is also linked to the legend of Yurii Kulchytskyi, a man from near Sambir who, after the siege of Vienna in 1683, is said to have opened one of the city\'s first coffee houses.',
    'У Львові кава — не напій, а ритуал. Місто має довгу й захопливу кавову історію: крихітні кав’ярні в старих двориках, кава на гарячому піску, розмови, що тривають годинами. Львів пов’язаний і з легендою про Юрія Кульчицького — уродженця Самбірщини, який, за переказами, після облоги Відня 1683 року відкрив одну з перших віденських кав’ярень.'],
  fact: ['Vienna has a small street named after Kulchytskyi — Kolschitzkygasse.', 'У Відні є невеличка вулиця, названа на честь Кульчицького, — Kolschitzkygasse.'],
  look: ['Coffee brewed in hot sand in an old Lviv café.', 'Кава на піску в старій львівській кав’ярні.'],
  q: ['How do you take your coffee — and with whom?', 'Яку каву ти п’єш — і з ким?'],
  alt: ['Historic Lviv street with a café in warm evening light', 'Історична львівська вуличка з кав’ярнею у теплому вечірньому світлі'] },

/* 23 */ { slug: 'lutsk-lubart-castle', src: 'Original #20', cat: 'history', ll: [50.7390, 25.3230],
  dest: ['Lutsk', 'Луцьк'], reg: ['Volyn region', 'Волинь'],
  t: ['Lubart\'s Castle', 'Замок Любарта'], sub: ['The heart of Volyn', 'Серце Волині'],
  story: [
    'Lubart\'s Castle rises in the centre of old Lutsk, its brick towers and walls still standing after more than six centuries. It is named after Prince Liubart, who ruled Volyn in the 14th century. Climb the towers and you see the river Styr curling around the old town, red roofs and church domes below.',
    'Замок Любарта височіє в центрі старого Луцька, його цегляні вежі й мури стоять уже понад шість століть. Він названий на честь князя Любарта, який правив Волинню в XIV столітті. Піднімися на вежі — і побачиш, як річка Стир огинає старе місто, а внизу червоніють дахи й блищать бані.'],
  fact: ['The castle appears on Ukraine\'s 200-hryvnia banknote. And in 1429, Lutsk hosted a famous congress of European monarchs.', 'Замок зображений на українській купюрі 200 гривень. А 1429 року в Луцьку відбувся славетний з’їзд європейських монархів.'],
  look: ['The castle on the back of the 200-hryvnia note.', 'Замок на звороті купюри 200 гривень.'],
  q: ['If you hosted a congress of kings, what would you serve?', 'Якби ти приймала з’їзд королів — чим би частувала?'],
  alt: ['Lubart\'s Castle in Lutsk', 'Замок Любарта в Луцьку'] },

/* 24 */ { slug: 'shatsk-svityaz', src: 'Additional · fixed Dec 24', cat: 'nature', ll: [51.4950, 23.8600],
  dest: ['Lake Svityaz', 'Озеро Світязь'], reg: ['Shatsk Lakes, Volyn', 'Шацькі озера, Волинь'],
  t: ['Lake Svityaz', 'Озеро Світязь'], sub: ['The deepest lake of the Shatsk region', 'Найглибше озеро Шацького поозер’я'],
  story: [
    'In the far north-west of Ukraine, among pine forests, lies a scatter of clear lakes. The largest and deepest is Svityaz. In summer its sandy shores fill with swimmers; in winter it becomes silent, steel-blue and wrapped in frost. People call it the Ukrainian Baikal — the water is that clear.',
    'На крайньому північному заході України серед соснових лісів розсипані прозорі озера. Найбільше й найглибше з них — Світязь. Улітку його піщані береги повні плавців, а взимку він стає тихим, сталево-синім і вкритим інеєм. Його називають українським Байкалом — така чиста тут вода.'],
  fact: ['Its maximum recorded depth is about 58.4 metres. Shatsk National Nature Park, which protects the lakes, was established in 1983.', 'Його найбільша зафіксована глибина — близько 58,4 метра. Шацький національний природний парк, що охороняє озера, створили 1983 року.'],
  look: ['Reeds and calm water of the Shatsk lakes.', 'Очерет і тиха вода Шацьких озер.'],
  q: ['Winter lake or summer lake — which would you choose?', 'Зимове озеро чи літнє — яке б ти обрала?'],
  alt: ['Lake Svityaz surrounded by pine forest', 'Озеро Світязь серед соснового лісу'],
  refs: ['https://ir.library.knu.ua/bitstreams/dbaeb06e-5e72-4a0c-b131-8116a9097e49/download', 'https://vikna.tv/styl-zhyttya/podorozhi/shatskij-natsionalnij-prirodnij-park-de-znahoditsya-ta-shho-tsikavogo/'] },

/* 25 */ { slug: 'ukrainian-christmas', src: 'Additional · fixed Dec 25', cat: 'tradition', ll: [50.3540, 30.5170],
  dest: ['Ukrainian Christmas', 'Українське Різдво'], reg: ['Pyrohiv folk museum, Kyiv', 'Пирогів, Київ'],
  t: ['Ukrainian Christmas', 'Українське Різдво'], sub: ['Kutia, carols and the didukh', 'Кутя, колядки й дідух'],
  story: [
    'Ukrainian Christmas is about family, warmth and very old traditions. On Christmas Eve, people wait for the first star before sitting down to twelve meatless dishes, beginning with kutia — wheat with poppy seeds, honey and nuts. In the corner stands the didukh, a sheaf of wheat that symbolises the spirit of ancestors. Then come the carols, sung from house to house.',
    'Українське Різдво — це родина, тепло й дуже давні традиції. На Святвечір чекають першої зірки, а тоді сідають до дванадцяти пісних страв, починаючи з куті — пшениці з маком, медом і горіхами. На покуті стоїть дідух — сніп пшениці, що символізує дух предків. А далі — колядки від хати до хати.'],
  fact: ['Ukraine officially moved its Christmas public holiday to December 25 in 2023.', 'Україна офіційно перенесла святковий день Різдва на 25 грудня 2023 року.'],
  look: ['Kutia and a didukh on the Christmas Eve table.', 'Кутя й дідух на святвечірньому столі.'],
  q: ['What is one Christmas tradition from your family?', 'Яка різдвяна традиція є у твоїй родині?'],
  alt: ['Didukh and a traditional Ukrainian Christmas table with candles', 'Дідух і традиційний різдвяний стіл зі свічками'],
  refs: ['https://tsn.ua/ukrayina/rizdvo-teper-bude-25-grudnya-zelenskiy-pidpisav-zakon-2379523.html'] },

/* 26 */ { slug: 'dnipro-river', src: 'Additional · fixed Dec 26', cat: 'nature', ll: [49.4400, 32.0600],
  dest: ['The Dnipro River', 'Річка Дніпро'], reg: ['Near Cherkasy', 'Біля Черкас'],
  t: ['The Dnipro River', 'Дніпро'], sub: ['The river that holds the country together', 'Річка, що тримає країну разом'],
  story: [
    'The Dnipro flows through the whole of Ukraine from north to south, through Kyiv, Cherkasy, Dnipro and Zaporizhzhia, to the Black Sea. It divides the country into "left bank" and "right bank", and at the same time connects them. Ukrainians have sung about it for centuries — wide, slow and silver at sunset.',
    'Дніпро тече через усю Україну з півночі на південь — через Київ, Черкаси, Дніпро й Запоріжжя до Чорного моря. Він ділить країну на Лівобережжя і Правобережжя — і водночас поєднує їх. Українці століттями співають про нього: широкий, неквапливий, срібний на заході сонця.'],
  fact: ['Its total length is about 2,200 kilometres, which makes it the fourth-longest river in Europe by commonly used rankings.', 'Його повна довжина — близько 2200 кілометрів: за поширеними рейтингами це четверта найдовша річка Європи.'],
  look: ['Sunset over the Dnipro.', 'Захід сонця над Дніпром.'],
  q: ['Is there a river that means something to you?', 'Чи є річка, яка щось для тебе означає?'],
  alt: ['A sailboat on the Dnipro at sunset', 'Вітрильник на Дніпрі на заході сонця'],
  refs: ['https://esu.com.ua/pdf/file/22159.pdf', 'https://nfront.org.ua/?p=42621'] },

/* 27 */ { slug: 'kyiv-arsenalna', src: 'Original #21', cat: 'architecture', ll: [50.4440, 30.5450],
  dest: ['Kyiv', 'Київ'], reg: ['Kyiv', 'Київ'],
  t: ['Arsenalna Metro Station', 'Станція метро «Арсенальна»'], sub: ['A journey deep underground', 'Подорож глибоко під землю'],
  story: [
    'Arsenalna is famous for its extraordinary depth — about 105 metres below the surface, one of the deepest metro stations in the world. It lies so deep because the city stands on high hills above the Dnipro. The ride down feels endless: you watch the lights slide past and the air gets warmer, until you finally step onto the platform.',
    '«Арсенальна» славиться неймовірною глибиною — близько 105 метрів під землею, це одна з найглибших станцій метро у світі. Вона так глибоко, бо місто стоїть на високих пагорбах над Дніпром. Спуск здається нескінченним: повз пропливають ліхтарі, повітря тепліє — і нарешті ти ступаєш на платформу.'],
  fact: ['Getting from the street to the platform takes two long escalators, one after another.', 'Щоб дістатися з вулиці на платформу, треба проїхати два довгі ескалатори поспіль.'],
  look: ['The platform, about 105 metres below the city.', 'Платформа — приблизно 105 метрів під містом.'],
  q: ['What do you think about on a long escalator ride?', 'Про що ти думаєш на довгому ескалаторі?'],
  alt: ['Escalators at Arsenalna metro station in Kyiv', 'Ескалатори станції метро «Арсенальна» в Києві'] },

/* 28 */ { slug: 'kyiv-house-with-chimaeras', src: 'Original #22', cat: 'architecture', ll: [50.4446, 30.5290],
  dest: ['Kyiv', 'Київ'], reg: ['Kyiv', 'Київ'],
  t: ['The House with Chimaeras', 'Будинок з химерами'], sub: ['An architect\'s fantastic menagerie', 'Фантастичний звіринець архітектора'],
  story: [
    'Architect Vladyslav Horodetskyi built this Art Nouveau house for himself at the start of the 20th century — and covered it with creatures: elephants, rhinos, frogs, eagles, crocodiles and mythological beasts climbing the walls. Horodetskyi was a passionate hunter, and his house became his stone safari. It stands on a steep slope, so it looks different from every side.',
    'Архітектор Владислав Городецький збудував цей модерновий будинок для себе на початку XX століття — і заселив його створіннями: слонами, носорогами, жабами, орлами, крокодилами й міфічними звірами, що дерються по стінах. Городецький був затятим мисливцем, і будинок став його кам’яним сафарі. Він стоїть на крутому схилі, тож із кожного боку виглядає по-різному.'],
  fact: ['Today it is used as a venue for official diplomatic ceremonies and events.', 'Сьогодні будинок використовують для офіційних дипломатичних церемоній і подій.'],
  look: ['A sculpture by the house, silhouetted at sunset.', 'Силует скульптури біля будинку на заході сонця.'],
  q: ['Which creature would you put on your own house?', 'Яке створіння ти б посадила на свій будинок?'],
  alt: ['Sculptural details of the House with Chimaeras in Kyiv', 'Скульптурні деталі Будинку з химерами в Києві'] },

/* 29 */ { slug: 'kyiv-st-sophia', src: 'Original #23', cat: 'architecture', ll: [50.4527, 30.5143],
  dest: ['Kyiv', 'Київ'], reg: ['Kyiv', 'Київ'],
  t: ['Saint Sophia\'s Cathedral', 'Софійський собор'], sub: ['Gold mosaics from the 11th century', 'Золоті мозаїки XI століття'],
  story: [
    'Step inside Saint Sophia\'s and the light turns golden. The cathedral was built in the 11th century, and its original mosaics and frescoes still glow on the walls — including the great Oranta, the Virgin with raised hands. It is one of Ukraine\'s most important historical and cultural landmarks, and in 1990 it became the country\'s first UNESCO World Heritage site.',
    'Заходиш до Софії — і світло стає золотим. Собор збудували в XI столітті, і його оригінальні мозаїки та фрески досі сяють на стінах — зокрема велична Оранта, Богородиця з піднятими руками. Це одна з найважливіших історичних і культурних пам’яток України, а 1990 року він став першим українським об’єктом Світової спадщини ЮНЕСКО.'],
  fact: ['The walls preserve medieval graffiti — including an inscription associated with the death of Yaroslav the Wise in 1054.', 'На стінах збереглися середньовічні графіті — серед них напис, пов’язаний зі смертю Ярослава Мудрого 1054 року.'],
  look: ['A detail of the 11th-century Eucharist mosaic.', 'Фрагмент мозаїки «Євхаристія» XI століття.'],
  q: ['If you could leave one line on a wall for 1,000 years, what would it say?', 'Якби ти могла залишити на стіні один рядок на тисячу років — що б написала?'],
  alt: ['Golden mosaics inside Saint Sophia\'s Cathedral, Kyiv', 'Золоті мозаїки Софійського собору в Києві'] },

/* 30 */ { slug: 'kyiv-st-andrews-church', src: 'Original #24', cat: 'architecture', ll: [50.4589, 30.5180],
  dest: ['Kyiv', 'Київ'], reg: ['Kyiv', 'Київ'],
  t: ['St Andrew\'s Church', 'Андріївська церква'], sub: ['A baroque jewel above Podil', 'Барокова перлина над Подолом'],
  story: [
    'Perched on a hill above the old Podil district, St Andrew\'s Church looks almost weightless: turquoise walls, white columns, golden domes. It was designed by Bartolomeo Rastrelli in the mid-18th century. Below it winds the Andriivskyi Descent, Kyiv\'s most artistic street, with painters, souvenir stalls and little museums.',
    'На пагорбі над старим Подолом Андріївська церква здається майже невагомою: бірюзові стіни, білі колони, золоті бані. Її спроєктував Бартоломео Растреллі в середині XVIII століття. Під нею в’ється Андріївський узвіз — наймистецькіша вулиця Києва з художниками, сувенірними ятками й маленькими музеями.'],
  fact: ['According to legend, the church has no bells because their ringing would awaken a sea sleeping beneath Kyiv. (It\'s a legend — but a beautiful one.)', 'За легендою, на церкві немає дзвонів, бо їхній дзвін розбудив би море, що спить під Києвом. (Це легенда — але дуже гарна.)'],
  look: ['The church above the Andriivskyi Descent.', 'Церква над Андріївським узвозом.'],
  q: ['What would you buy on the Andriivskyi Descent?', 'Що б ти купила на Андріївському узвозі?'],
  alt: ['St Andrew\'s Church on the Andriivskyi Descent, Kyiv', 'Андріївська церква на Андріївському узвозі, Київ'] },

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
    imageAlt: { en: r.alt[0], ua: r.alt[1] },
    sourceReferences: r.refs ?? [],
    discoveryStatus: 'locked',
  };
});

if (DAYS.length !== config.totalDays) console.warn(`Expected ${config.totalDays} days, got ${DAYS.length}`);
