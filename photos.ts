import type { Photo } from './types';

/* Real photographs from Wikimedia Commons, chosen for each day (main + "Look closer").
   Each entry links back to its Commons page with author and licence, which the site shows as a credit.
   The site first looks for a local copy in public/destinations/<slug>.jpg / <slug>-detail.jpg
   (run scripts/download-photos.sh), then loads the image from Commons, then falls back to the placeholder. */
export const PHOTOS: Record<number, { main: Photo; detail: Photo; more?: { en: string; ua: string; photo: Photo }[] }> = {
 "1": {
  "detail": {
   "file": "Руїни Золотих воріт у Києві 03.jpg",
   "author": "Vi Ko",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A0%D1%83%D1%97%D0%BD%D0%B8_%D0%97%D0%BE%D0%BB%D0%BE%D1%82%D0%B8%D1%85_%D0%B2%D0%BE%D1%80%D1%96%D1%82_%D1%83_%D0%9A%D0%B8%D1%94%D0%B2%D1%96_03.jpg",
   "src": "destinations/kyiv-golden-gates-detail.jpg"
  },
  "main": {
   "file": "Golden Gate Kiev 2018 G1.jpg",
   "author": "George Chernilevsky",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:Golden_Gate_Kiev_2018_G1.jpg",
   "src": "destinations/kyiv-golden-gates.jpg"
  }
 },
 "2": {
  "detail": {
   "file": "Przewalski’s horse in Chernobyl.jpg",
   "author": "Quintin Soloviev",
   "license": "CC BY 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Przewalski%E2%80%99s_horse_in_Chernobyl.jpg",
   "src": "destinations/chornobyl-nature-detail.jpg"
  },
  "main": {
   "file": "Коні Пржевальського в Чорнобилі",
   "author": "Trips to Chernobyl",
   "license": "© Trips to Chernobyl",
   "licenseUrl": "",
   "page": "https://trips-to-chernobyl.com/uk/koni-przhevalskogo-v-chornobili-czikavi-fakti/",
   "src": "destinations/chornobyl-nature.jpg"
  }
 },
 "3": {
  "detail": {
   "file": "Антонієві печери. Чернігів. Каплиця.jpg",
   "author": "Star61",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%90%D0%BD%D1%82%D0%BE%D0%BD%D1%96%D1%94%D0%B2%D1%96_%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D0%B8._%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2._%D0%9A%D0%B0%D0%BF%D0%BB%D0%B8%D1%86%D1%8F.jpg",
   "src": "destinations/chernihiv-spassky-cathedral-detail.jpg"
  },
  "main": {
   "file": "Спасо-Преображенський собор, Чернігів",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/chernihiv-spassky-cathedral.jpg"
  }
 },
 "4": {
  "detail": {
   "file": "Display with Period Image of Derzhprom Building - Museum in Derzhprom - Kharkiv (Kharkov) - Ukraine (30095276488).jpg",
   "author": "Adam Jones",
   "license": "CC BY-SA 2.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Display_with_Period_Image_of_Derzhprom_Building_-_Museum_in_Derzhprom_-_Kharkiv_%28Kharkov%29_-_Ukraine_%2830095276488%29.jpg",
   "src": "destinations/kharkiv-derzhprom-detail.jpg"
  },
  "main": {
   "file": "Держпром навесні, тюльпани",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/kharkiv-derzhprom.jpg"
  }
 },
 "5": {
  "detail": {
   "file": "Опішнянські глиняні іграшки-свищики",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/opishnia-pottery-detail.jpg"
  },
  "main": {
   "file": "Глиняна маслянка (масельничка) з рослинами з Опішні.jpg",
   "author": "Ягайло Хмельницький",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%BB%D0%B8%D0%BD%D1%8F%D0%BD%D0%B0_%D0%BC%D0%B0%D1%81%D0%BB%D1%8F%D0%BD%D0%BA%D0%B0_%28%D0%BC%D0%B0%D1%81%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%87%D0%BA%D0%B0%29_%D0%B7_%D1%80%D0%BE%D1%81%D0%BB%D0%B8%D0%BD%D0%B0%D0%BC%D0%B8_%D0%B7_%D0%9E%D0%BF%D1%96%D1%88%D0%BD%D1%96.jpg",
   "src": "destinations/opishnia-pottery.jpg"
  }
 },
 "6": {
  "detail": {
   "file": "Галушки полтавські 1.jpg",
   "author": "Samurai2593",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%BB%D1%83%D1%88%D0%BA%D0%B8_%D0%BF%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D1%8C%D0%BA%D1%96_1.jpg",
   "src": "destinations/poltava-eneida-detail.jpg"
  },
  "main": {
   "file": "ГалушкиПолтава.jpg",
   "author": "Akva 1984",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%BB%D1%83%D1%88%D0%BA%D0%B8%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0.jpg",
   "src": "destinations/poltava-eneida.jpg"
  }
 },
 "7": {
  "detail": {
   "file": "Кухонні дошки, прикрашені традиційним українським декоративним розписом, відомим як Петриківський розпис. Полтава. 2025.jpg",
   "author": "Мандрівниця",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9A%D1%83%D1%85%D0%BE%D0%BD%D0%BD%D1%96_%D0%B4%D0%BE%D1%88%D0%BA%D0%B8,_%D0%BF%D1%80%D0%B8%D0%BA%D1%80%D0%B0%D1%88%D0%B5%D0%BD%D1%96_%D1%82%D1%80%D0%B0%D0%B4%D0%B8%D1%86%D1%96%D0%B9%D0%BD%D0%B8%D0%BC_%D1%83%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%BC_%D0%B4%D0%B5%D0%BA%D0%BE%D1%80%D0%B0%D1%82%D0%B8%D0%B2%D0%BD%D0%B8%D0%BC_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81%D0%BE%D0%BC,_%D0%B2%D1%96%D0%B4%D0%BE%D0%BC%D0%B8%D0%BC_%D1%8F%D0%BA_%D0%9F%D0%B5%D1%82%D1%80%D0%B8%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81._%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0._2025.jpg",
   "src": "destinations/petrykivka-painting-detail.jpg"
  },
  "main": {
   "file": "Петриківській розпис 01.jpg",
   "author": "Sunshine ND",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%82%D1%80%D0%B8%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D1%96%D0%B9_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81_01.jpg",
   "src": "destinations/petrykivka-painting.jpg"
  }
 },
 "8": {
  "detail": {
   "file": "КБ «Південне», Дніпро",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/dnipro-space-city-detail.jpg"
  },
  "main": {
   "file": "Дніпро, набережна й вітрильник",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/dnipro-space-city.jpg"
  }
 },
 "9": {
  "detail": {
   "file": "Ворота козацької фортеці, Хортиця",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/khortytsia-island-detail.jpg"
  },
  "main": {
   "file": "Козацька фортеця на Хортиці",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/khortytsia-island.jpg"
  }
 },
 "10": {
  "main": {
   "file": "Стовпи та Рожеве озеро біля селища Приозерне.jpg",
   "author": "Zeterex24",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%BE%D0%B2%D0%BF%D0%B8_%D1%82%D0%B0_%D0%A0%D0%BE%D0%B6%D0%B5%D0%B2%D0%B5_%D0%BE%D0%B7%D0%B5%D1%80%D0%BE_%D0%B1%D1%96%D0%BB%D1%8F_%D1%81%D0%B5%D0%BB%D0%B8%D1%89%D0%B0_%D0%9F%D1%80%D0%B8%D0%BE%D0%B7%D0%B5%D1%80%D0%BD%D0%B5.jpg",
   "src": "destinations/henichesk-pink-lake.jpg"
  },
  "detail": {
   "file": "Рожеве озеро, стовпи солепромислу",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/henichesk-pink-lake-detail.jpg"
  }
 },
 "11": {
  "detail": {
   "file": "Potěmkinovy schody.jpg",
   "author": "Dezidor",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:Pot%C4%9Bmkinovy_schody.jpg",
   "src": "destinations/odesa-potemkin-stairs-detail.jpg"
  },
  "main": {
   "file": "Пам'ятник Дюку де Рішельє, Одеса",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/odesa-potemkin-stairs.jpg"
  },
  "more": [
   {
    "en": "The Odesa Opera House (1887) seen from above, with the port and the sea behind it — one of the most beautiful theatres in Europe.",
    "ua": "Одеський оперний театр (1887) згори, а за ним — порт і море. Один із найкрасивіших театрів Європи.",
    "photo": {
     "file": "Одеський оперний театр",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/odesa-potemkin-stairs-more1.jpg"
    }
   }
  ]
 },
 "12": {
  "main": {
   "file": "Осіння Софіївка",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/uman-sofiyivka.jpg"
  },
  "detail": {
   "file": "Фонтан «Змія»",
   "author": "Мандри Україною (find-way.com.ua)",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/uman-sofiyivka-detail.jpg"
  },
  "more": [
   {
    "en": "Boats on the Upper Pond, with the Flora Pavilion and its fountain in the distance.",
    "ua": "Човни на Верхньому ставку, а вдалині — павільйон Флори з фонтаном.",
    "photo": {
     "file": "Верхній став і павільйон Флори",
     "author": "Alla S.",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/uman-sofiyivka-more1.jpg"
    }
   }
  ]
 },
 "13": {
  "main": {
   "file": "Трамвай у Вінниці",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/vinnytsia-fountain.jpg"
  },
  "detail": {
   "file": "ROSHEN Fountain 2015 (29).JPG",
   "author": "Visem",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:ROSHEN_Fountain_2015_(29).JPG",
   "src": "destinations/vinnytsia-fountain-detail.jpg"
  },
  "more": [
   {
    "en": "At night the fountain becomes a cinema screen: images are projected onto curtains of water — here, the Little Prince.",
    "ua": "Уночі фонтан стає кіноекраном: зображення проєктують просто на водяні завіси — тут Маленький принц.",
    "photo": {
     "file": "Маленький принц, Roshen.jpg",
     "author": "Katia Kram",
     "license": "CC BY-SA 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
     "page": "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D0%BB%D0%B5%D0%BD%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BF%D1%80%D0%B8%D0%BD%D1%86,_Roshen.jpg",
     "src": "destinations/vinnytsia-fountain-more1.jpg"
    }
   }
  ]
 },
 "14": {
  "detail": {
   "file": "Хотинська фортеця в день.jpg",
   "author": "Vladislav.kozh95",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A5%D0%BE%D1%82%D0%B8%D0%BD%D1%81%D1%8C%D0%BA%D0%B0_%D1%84%D0%BE%D1%80%D1%82%D0%B5%D1%86%D1%8F_%D0%B2_%D0%B4%D0%B5%D0%BD%D1%8C.jpg",
   "src": "destinations/khotyn-fortress-detail.jpg"
  },
  "main": {
   "file": "73-250-0001 Khotyn Fortress RB 18.jpg",
   "author": "Rbrechko",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:73-250-0001_Khotyn_Fortress_RB_18.jpg",
   "src": "destinations/khotyn-fortress.jpg"
  }
 },
 "15": {
  "detail": {
   "file": "Турецький мінарет, м.Кам'янець-Подільський, вул. Татарська, 20.jpg",
   "author": "Педагог Світлана",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A2%D1%83%D1%80%D0%B5%D1%86%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BC%D1%96%D0%BD%D0%B0%D1%80%D0%B5%D1%82,_%D0%BC.%D0%9A%D0%B0%D0%BC%27%D1%8F%D0%BD%D0%B5%D1%86%D1%8C-%D0%9F%D0%BE%D0%B4%D1%96%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9,_%D0%B2%D1%83%D0%BB._%D0%A2%D0%B0%D1%82%D0%B0%D1%80%D1%81%D1%8C%D0%BA%D0%B0,_20.jpg",
   "src": "destinations/kamianets-podilskyi-detail.jpg"
  },
  "main": {
   "file": "68-104-9007 Kamianets-Podilskyi Fortress 2 RB 24.jpg",
   "author": "Rbrechko",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:68-104-9007_Kamianets-Podilskyi_Fortress_2_RB_24.jpg",
   "src": "destinations/kamianets-podilskyi.jpg"
  },
  "more": [
   {
    "en": "The fortress towers in the low sun, with the old town on the other side of the canyon.",
    "ua": "Вежі фортеці в променях низького сонця, а за каньйоном — старе місто.",
    "photo": {
     "file": "Кам'янець-Подільська фортеця",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kamianets-podilskyi-more1.jpg"
    }
   }
  ]
 },
 "16": {
  "main": {
   "file": "Чернівецький університет згори",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/chernivtsi-university-unesco.jpg"
  },
  "detail": {
   "file": "Брама й подвір'я Резиденції",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/chernivtsi-university-unesco-detail.jpg"
  },
  "more": [
   {
    "en": "Spring at the university: a magnolia in bloom in front of the Metropolitan building.",
    "ua": "Весна в університеті: квітуча магнолія перед Митрополичим корпусом.",
    "photo": {
     "file": "Магнолія біля Митрополичого корпусу",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/chernivtsi-university-unesco-more1.jpg"
    }
   },
   {
    "en": "Old Chernivtsi: a pedestrian street in the historic centre, just a short walk from the university.",
    "ua": "Старі Чернівці: пішохідна вулиця в історичному центрі, кілька хвилин пішки від університету.",
    "photo": {
     "file": "Вулиця в центрі Чернівців",
     "author": "danlux (danlux.livejournal.com)",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/chernivtsi-university-unesco-more2.jpg"
    }
   }
  ]
 },
 "17": {
  "main": {
   "file": "Тустань восени згори",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/tustan-fortress.jpg"
  },
  "detail": {
   "file": "Стежки між скелями Тустані",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/tustan-fortress-detail.jpg"
  },
  "more": [
   {
    "en": "Summer from above: the rocks of Kamin, the walkways and the green valley of Urych.",
    "ua": "Літо згори: скелі Каменя, дерев’яні стежки й зелена долина Урича.",
    "photo": {
     "file": "Тустань улітку згори",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/tustan-fortress-more1.jpg"
    }
   }
  ]
 },
 "18": {
  "main": {
   "file": "Водоспад Пробій під мостом",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/yaremche-probiy.jpg"
  },
  "detail": {
   "file": "Водоспад \"Пробій\" у м. Яремче.jpg",
   "author": "Красноштан Василь Ігорович",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%92%D0%BE%D0%B4%D0%BE%D1%81%D0%BF%D0%B0%D0%B4_%22%D0%9F%D1%80%D0%BE%D0%B1%D1%96%D0%B9%22_%D1%83_%D0%BC._%D0%AF%D1%80%D0%B5%D0%BC%D1%87%D0%B5.jpg",
   "src": "destinations/yaremche-probiy-detail.jpg"
  },
  "more": [
   {
    "en": "Autumn in Yaremche: the footbridge above the Prut among golden and red trees.",
    "ua": "Осінь у Яремче: пішохідний міст над Прутом серед золотих і багряних дерев.",
    "photo": {
     "file": "Осінній міст над Прутом",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/yaremche-probiy-more1.jpg"
    }
   },
   {
    "en": "Winter in the mountains: a train crosses a bridge and dives into a tunnel among snowy firs.",
    "ua": "Зима в горах: поїзд перетинає міст і пірнає в тунель серед засніжених ялин.",
    "photo": {
     "file": "Зимовий поїзд у Карпатах",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/yaremche-probiy-more2.jpg"
    }
   },
   {
    "en": "Carpathian autumn from above: a pale cliff wall under a blanket of golden forest.",
    "ua": "Карпатська осінь згори: світла скельна стіна під ковдрою золотого лісу.",
    "photo": {
     "file": "Скеля в осінньому лісі",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/yaremche-probiy-more3.jpg"
    }
   }
  ]
 },
 "19": {
  "main": {
   "file": "Засніжена Говерла над полониною",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/hoverla.jpg"
  },
  "detail": {
   "file": "Піраміда Говерли восени",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/hoverla-detail.jpg"
  },
  "more": [
   {
    "en": "Hoverla after the rain, wrapped in clouds above the spruce forest.",
    "ua": "Говерла після дощу — у хмарах над ялиновим лісом.",
    "photo": {
     "file": "Говерла після дощу.jpg",
     "author": "Віталій Попков",
     "license": "CC BY-SA 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
     "page": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%BE%D0%B2%D0%B5%D1%80%D0%BB%D0%B0_%D0%BF%D1%96%D1%81%D0%BB%D1%8F_%D0%B4%D0%BE%D1%89%D1%83.jpg",
     "src": "destinations/hoverla-more1.jpg"
    }
   },
   {
    "en": "Winter twilight on the summit ridge: blue snow and the last golden light.",
    "ua": "Зимові сутінки на вершинному хребті: синій сніг і останнє золоте світло.",
    "photo": {
     "file": "Говерла взимку на заході сонця",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/hoverla-more2.jpg"
    }
   }
  ]
 },
 "20": {
  "main": {
   "file": "Синевир — дзеркало хмар",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/synevyr-lake.jpg"
  },
  "detail": {
   "file": "Скульптура Синя й Вири",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/synevyr-lake-detail.jpg"
  },
  "more": [
   {
    "en": "Autumn on Synevyr: wooden piers and golden spruces in the water.",
    "ua": "Осінь на Синевирі: дерев’яні містки й золоті смереки у воді.",
    "photo": {
     "file": "Осінній Синевир",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/synevyr-lake-more1.jpg"
    }
   },
   {
    "en": "Kolochava, open-air museum “Old Village” in the Synevyr National Nature Park.",
    "ua": "Колочава, музей-скансен «Старе село» в НПП «Синевир».",
    "photo": {
     "file": "WLE - 2018 - НПП \"Синевир\" - музей-скансен \"Старе село\".jpg",
     "author": "Moahim",
     "license": "CC BY-SA 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
     "page": "https://commons.wikimedia.org/wiki/File:WLE_-_2018_-_%D0%9D%D0%9F%D0%9F_%22%D0%A1%D0%B8%D0%BD%D0%B5%D0%B2%D0%B8%D1%80%22_-_%D0%BC%D1%83%D0%B7%D0%B5%D0%B9-%D1%81%D0%BA%D0%B0%D0%BD%D1%81%D0%B5%D0%BD_%22%D0%A1%D1%82%D0%B0%D1%80%D0%B5_%D1%81%D0%B5%D0%BB%D0%BE%22.jpg",
     "src": "destinations/synevyr-lake-more2.jpg"
    }
   }
  ]
 },
 "21": {
  "main": {
   "file": "Сакура в центрі Ужгорода",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/uzhhorod-sakura.jpg"
  },
  "detail": {
   "file": "Вулиця під сакурами",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/uzhhorod-sakura-detail.jpg"
  },
  "more": [
   {
    "en": "The pedestrian bridge over the Uzh and the colourful old-town houses.",
    "ua": "Пішохідний міст через Уж і барвисті будинки старого міста.",
    "photo": {
     "file": "Пішохідний міст в Ужгороді",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/uzhhorod-sakura-more1.jpg"
    }
   },
   {
    "en": "Old Uzhhorod from above at sunset, with the Carpathian foothills behind.",
    "ua": "Старий Ужгород згори на заході сонця, позаду — передгір’я Карпат.",
    "photo": {
     "file": "Ужгород згори",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/uzhhorod-sakura-more2.jpg"
    }
   },
   {
    "en": "Nearby, about 40 km away: Palanok castle in Mukachevo on its volcanic hill.",
    "ua": "Поруч, приблизно за 40 км: замок Паланок у Мукачеві на вулканічному пагорбі.",
    "photo": {
     "file": "Замок Паланок, Мукачево",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/uzhhorod-sakura-more3.jpg"
    }
   }
  ]
 },
 "22": {
  "main": {
   "file": "Вежі Львова в ранковому тумані",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/lviv-coffee.jpg"
  },
  "detail": {
   "file": "Площа Ринок місто Львів.jpg",
   "author": "Шелест Костянтин",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BB%D0%BE%D1%89%D0%B0_%D0%A0%D0%B8%D0%BD%D0%BE%D0%BA_%D0%BC%D1%96%D1%81%D1%82%D0%BE_%D0%9B%D1%8C%D0%B2%D1%96%D0%B2.jpg",
   "src": "destinations/lviv-coffee-detail.jpg"
  },
  "more": [
   {
    "en": "The Lviv Opera House lit up on a winter evening.",
    "ua": "Львівська опера у вечірньому світлі.",
    "photo": {
     "file": "Львівська опера ввечері",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/lviv-coffee-more1.jpg"
    }
   }
  ]
 },
 "23": {
  "main": {
   "file": "Замок Любарта 2020 гроза насувається.jpg",
   "author": "Марта Стамбульська",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D0%9B%D1%8E%D0%B1%D0%B0%D1%80%D1%82%D0%B0_2020_%D0%B3%D1%80%D0%BE%D0%B7%D0%B0_%D0%BD%D0%B0%D1%81%D1%83%D0%B2%D0%B0%D1%94%D1%82%D1%8C%D1%81%D1%8F.jpg",
   "src": "destinations/lutsk-lubart-castle.jpg"
  },
  "detail": {
   "file": "Луцьк Замок Любарта 2019-06.jpg",
   "author": "Качуровська",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9B%D1%83%D1%86%D1%8C%D0%BA_%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D0%9B%D1%8E%D0%B1%D0%B0%D1%80%D1%82%D0%B0_2019-06.jpg",
   "src": "destinations/lutsk-lubart-castle-detail.jpg"
  },
  "more": [
   {
    "en": "The castle from a tower: the courtyard, the walls and the green city around.",
    "ua": "Замок із вежі: подвір’я, мури й зелене місто довкола.",
    "photo": {
     "file": "Подвір’я замку згори",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/lutsk-lubart-castle-more1.jpg"
    }
   },
   {
    "en": "The Entry Tower of Lutsk Castle on the 200-hryvnia banknote (2021).",
    "ua": "В’їзна вежа Луцького замку на купюрі 200 гривень (2021).",
    "photo": {
     "file": "Купюра 200 гривень",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/lutsk-lubart-castle-more2.jpg"
    }
   }
  ]
 },
 "24": {
  "main": {
   "file": "Пляж на Світязі",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/shatsk-svityaz.jpg"
  },
  "detail": {
   "file": "Прозора вода Світязя",
   "author": "travels-ukraine.com",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/shatsk-svityaz-detail.jpg"
  },
  "more": [
   {
    "en": "Svityaz from above: the village on the shore and the island in the distance.",
    "ua": "Світязь з висоти: село на березі й острівець удалині.",
    "photo": {
     "file": "Озеро Світязь з висоти.jpg",
     "author": "Siroga Tsvyd",
     "license": "CC BY-SA 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
     "page": "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%B7%D0%B5%D1%80%D0%BE_%D0%A1%D0%B2%D1%96%D1%82%D1%8F%D0%B7%D1%8C_%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8.jpg",
     "src": "destinations/shatsk-svityaz-more1.jpg"
    }
   },
   {
    "en": "Sunset on the lake: an old wooden boat on the sandy shore.",
    "ua": "Захід сонця на озері: старий дерев’яний човен на піщаному березі.",
    "photo": {
     "file": "Захід сонця на Світязі",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/shatsk-svityaz-more2.jpg"
    }
   }
  ]
 },
 "25": {
  "main": {
   "file": "Круча над замерзлим Київським морем",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/kyiv-sea.jpg"
  },
  "detail": {
   "file": "Гребля Київської ГЕС згори",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/kyiv-sea-detail.jpg"
  },
  "more": [
   {
    "en": "The Kyiv Sea from the high bank: water all the way to the horizon.",
    "ua": "Київське море з високого берега: вода аж до обрію.",
    "photo": {
     "file": "Диорама на Киевское водохранилище.jpg",
     "author": "Половко Сергей Николаевич",
     "license": "CC BY-SA 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
     "page": "https://commons.wikimedia.org/wiki/File:%D0%94%D0%B8%D0%BE%D1%80%D0%B0%D0%BC%D0%B0_%D0%BD%D0%B0_%D0%9A%D0%B8%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B5_%D0%B2%D0%BE%D0%B4%D0%BE%D1%85%D1%80%D0%B0%D0%BD%D0%B8%D0%BB%D0%B8%D1%89%D0%B5.jpg",
     "src": "destinations/kyiv-sea-more1.jpg"
    }
   },
   {
    "en": "Winter: the sea freezes into a white plain under a huge sky.",
    "ua": "Зима: море замерзає в білу рівнину під величезним небом.",
    "photo": {
     "file": "Замерзле Київське море",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kyiv-sea-more2.jpg"
    }
   }
  ]
 },
 "26": {
  "main": {
   "file": "Міст через Дніпро на заході сонця",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/dnipro-river.jpg"
  },
  "detail": {
   "file": "Поділ і Дніпро згори",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/dnipro-river-detail.jpg"
  },
  "more": [
   {
    "en": "Kyiv’s green islands and beaches in the middle of the river.",
    "ua": "Зелені київські острови й пляжі посеред річки.",
    "photo": {
     "file": "Острови Дніпра в Києві",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/dnipro-river-more1.jpg"
    }
   },
   {
    "en": "Sunset over the Dnipro, framed by willows.",
    "ua": "Захід сонця над Дніпром у рамці верб.",
    "photo": {
     "file": "Захід сонця над р.Дніпро (1).jpg",
     "author": "Світлана Крючкова",
     "license": "CC BY-SA 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
     "page": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D1%85%D1%96%D0%B4_%D1%81%D0%BE%D0%BD%D1%86%D1%8F_%D0%BD%D0%B0%D0%B4_%D1%80.%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE_%281%29.jpg",
     "src": "destinations/dnipro-river-more2.jpg"
    }
   }
  ]
 },
 "27": {
  "main": {
   "file": "Тепловоз у Тунелі кохання",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/klevan-tunnel-of-love.jpg"
  },
  "detail": {
   "file": "Тунель кохання взимку",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/klevan-tunnel-of-love-detail.jpg"
  },
  "more": [
   {
    "en": "Walking the rails through the green corridor.",
    "ua": "Прогулянка рейками зеленим коридором.",
    "photo": {
     "file": "Прогулянка тунелем",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/klevan-tunnel-of-love-more1.jpg"
    }
   },
   {
    "en": "Autumn turns the tunnel gold and crimson.",
    "ua": "Осінь фарбує тунель у золото й багрянець.",
    "photo": {
     "file": "Тунель кохання восени",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/klevan-tunnel-of-love-more2.jpg"
    }
   }
  ]
 },
 "28": {
  "main": {
   "file": "Скелі Довбуша, Бубнище",
   "author": "Вандрівка · vandrivka.com.ua",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/dovbush-trails.jpg"
  },
  "detail": {
   "file": "Вказівник «Стежка Довбуша», Яремче",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/dovbush-trails-detail.jpg"
  },
  "more": [
   {
    "en": "The Dovbush Rocks: a wooden gazebo among the sandstone towers.",
    "ua": "Скелі Довбуша: дерев’яна альтанка серед пісковикових веж.",
    "photo": {
     "file": "Панорама Скель Довбуша",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/dovbush-trails-more1.jpg"
    }
   },
   {
    "en": "The trail climbs through beech and fir forest.",
    "ua": "Стежка підіймається буково-ялицевим лісом.",
    "photo": {
     "file": "Стежка в лісі",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/dovbush-trails-more2.jpg"
    }
   },
   {
    "en": "Carpathian hills where the opryshky once roamed.",
    "ua": "Карпатські пагорби, якими колись ходили опришки.",
    "photo": {
     "file": "Карпатські пагорби",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/dovbush-trails-more3.jpg"
    }
   }
  ]
 },
 "29": {
  "main": {
   "file": "Пирогово 2015 (57).jpg",
   "author": "SergKh78",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B8%D1%80%D0%BE%D0%B3%D0%BE%D0%B2%D0%BE_2015_(57).jpg",
   "src": "destinations/pyrohiv-museum.jpg"
  },
  "detail": {
   "file": "Хата в квітах",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/pyrohiv-museum-detail.jpg"
  },
  "more": [
   {
    "en": "The famous windmills of Pyrohiv on the hill.",
    "ua": "Славетні вітряки Пирогова на пагорбі.",
    "photo": {
     "file": "Вітряки Пирогова",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/pyrohiv-museum-more1.jpg"
    }
   },
   {
    "en": "Inside a house: a spinning wheel, embroidered rushnyky and a bench by the window.",
    "ua": "У хаті: прядка, вишиті рушники й лава під вікном.",
    "photo": {
     "file": "Інтер’єр хати",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/pyrohiv-museum-more2.jpg"
    }
   },
   {
    "en": "A wooden church from the Carpathian region.",
    "ua": "Дерев’яна церква з Карпатського краю.",
    "photo": {
     "file": "Дерев’яна церква",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/pyrohiv-museum-more3.jpg"
    }
   },
   {
    "en": "Spring: two old houses under thatched roofs and a lime tree between them.",
    "ua": "Весна: дві старі хати під стріхами й липа між ними.",
    "photo": {
     "file": "Хати навесні",
     "author": "Vitaliy Stelmakh · the-city.kiev.ua",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/pyrohiv-museum-more4.jpg"
    }
   },
   {
    "en": "Autumn among wooden houses, a mill and a little bridge.",
    "ua": "Осінь серед дерев’яних хат, млина й місточка.",
    "photo": {
     "file": "Осінь у музеї просто неба",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/pyrohiv-museum-more5.jpg"
    }
   }
  ]
 },
 "30": {
  "main": {
   "file": "Києво-Печерська лавра",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/kyiv-heart.jpg"
  },
  "detail": {
   "file": "Андріївська церква в тумані",
   "author": "",
   "license": "",
   "licenseUrl": "",
   "page": "",
   "src": "destinations/kyiv-heart-detail.jpg"
  },
  "more": [
   {
    "en": "Saint Sophia’s Cathedral — together with the Lavra, Ukraine’s first UNESCO site.",
    "ua": "Софійський собор — разом із Лаврою перший український об’єкт ЮНЕСКО.",
    "photo": {
     "file": "80-391-0151 Kyiv St.Sophia's Cathedral RB 18 2.jpg",
     "author": "Rbrechko",
     "license": "CC BY-SA 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
     "page": "https://commons.wikimedia.org/wiki/File:80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2.jpg",
     "src": "https://commons.wikimedia.org/wiki/Special:FilePath/80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2.jpg?width=1920"
    }
   },
   {
    "en": "The Andriivskyi Descent on a winter evening.",
    "ua": "Андріївський узвіз зимового вечора.",
    "photo": {
     "file": "Андріївський узвіз узимку",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kyiv-heart-more1.jpg"
    }
   },
   {
    "en": "The House with Chimaeras by Vladyslav Horodetskyi.",
    "ua": "Будинок з химерами Владислава Городецького.",
    "photo": {
     "file": "Будинок з химерами",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kyiv-heart-more2.jpg"
    }
   },
   {
    "en": "Independence Square and the Berehynia on her column.",
    "ua": "Майдан Незалежності й Берегиня на колоні.",
    "photo": {
     "file": "Майдан Незалежності",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kyiv-heart-more3.jpg"
    }
   },
   {
    "en": "The Motherland monument and the national flag above the Dnipro.",
    "ua": "«Мати-Батьківщина» й державний прапор над Дніпром.",
    "photo": {
     "file": "Мати-Батьківщина",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kyiv-heart-more4.jpg"
    }
   },
   {
    "en": "Sunset over the Paton Bridge.",
    "ua": "Захід сонця над мостом Патона.",
    "photo": {
     "file": "Міст Патона",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kyiv-heart-more5.jpg"
    }
   },
   {
    "en": "Spring: lilacs of the Botanical Garden around Vydubychi Monastery.",
    "ua": "Весна: бузок Ботанічного саду довкола Видубицького монастиря.",
    "photo": {
     "file": "Бузок і Видубичі",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kyiv-heart-more6.jpg"
    }
   },
   {
    "en": "The Ferris wheel on Kontraktova Square, Podil.",
    "ua": "Колесо огляду на Контрактовій площі, Поділ.",
    "photo": {
     "file": "Колесо огляду на Подолі",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/kyiv-heart-more7.jpg"
    }
   },
   {
    "en": "Arsenalna: about 105 metres below the city.",
    "ua": "«Арсенальна»: приблизно 105 метрів під містом.",
    "photo": {
     "file": "Станція метро «Арсенальна» 02.jpg",
     "author": "Максим Яковчук",
     "license": "CC BY-SA 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
     "page": "https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%B0%D0%BD%D1%86%D1%96%D1%8F_%D0%BC%D0%B5%D1%82%D1%80%D0%BE_%C2%AB%D0%90%D1%80%D1%81%D0%B5%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%C2%BB_02.jpg",
     "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A1%D1%82%D0%B0%D0%BD%D1%86%D1%96%D1%8F_%D0%BC%D0%B5%D1%82%D1%80%D0%BE_%C2%AB%D0%90%D1%80%D1%81%D0%B5%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%C2%BB_02.jpg?width=1920"
    }
   }
  ]
 },
 "31": {
  "detail": {
   "file": "Перша хода звіздарів у Полтаві 28.12.2025.jpg",
   "author": "Марися Лебідь",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%80%D1%88%D0%B0_%D1%85%D0%BE%D0%B4%D0%B0_%D0%B7%D0%B2%D1%96%D0%B7%D0%B4%D0%B0%D1%80%D1%96%D0%B2_%D1%83_%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%96_28.12.2025.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9F%D0%B5%D1%80%D1%88%D0%B0_%D1%85%D0%BE%D0%B4%D0%B0_%D0%B7%D0%B2%D1%96%D0%B7%D0%B4%D0%B0%D1%80%D1%96%D0%B2_%D1%83_%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%96_28.12.2025.jpg?width=1920"
  },
  "main": {
   "file": "Різдво в Криворівні.jpg",
   "author": "Віталій Попков",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A0%D1%96%D0%B7%D0%B4%D0%B2%D0%BE_%D0%B2_%D0%9A%D1%80%D0%B8%D0%B2%D0%BE%D1%80%D1%96%D0%B2%D0%BD%D1%96.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A0%D1%96%D0%B7%D0%B4%D0%B2%D0%BE_%D0%B2_%D0%9A%D1%80%D0%B8%D0%B2%D0%BE%D1%80%D1%96%D0%B2%D0%BD%D1%96.jpg?width=1920"
  },
  "more": [
   {
    "en": "Mykola Leontovych and the first notes of “Shchedryk”.",
    "ua": "Микола Леонтович і перші ноти «Щедрика».",
    "photo": {
     "file": "Леонтович і ноти «Щедрика»",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/shchedryk-shchedryi-vechir-more1.jpg"
    }
   },
   {
    "en": "Carollers with the Christmas star — a painting full of winter joy.",
    "ua": "Колядники з різдвяною зіркою — картина, повна зимової радості.",
    "photo": {
     "file": "Колядники",
     "author": "Anisia Vishnevskaya, 2008",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/shchedryk-shchedryi-vechir-more2.jpg"
    }
   },
   {
    "en": "Children carolling with a star, in wreaths and floral shawls.",
    "ua": "Діти колядують зі звіздою — у віночках і квітчастих хустках.",
    "photo": {
     "file": "Діти-колядники",
     "author": "",
     "license": "",
     "licenseUrl": "",
     "page": "",
     "src": "destinations/shchedryk-shchedryi-vechir-more3.jpg"
    }
   }
  ]
 }
};
