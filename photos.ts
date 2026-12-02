import type { Photo } from './types';

/* Real photographs from Wikimedia Commons, chosen for each day (main + "Look closer").
   Each entry links back to its Commons page with author and licence, which the site shows as a credit.
   The site first looks for a local copy in public/destinations/<slug>.jpg / <slug>-detail.jpg
   (run scripts/download-photos.sh), then loads the image from Commons, then falls back to the placeholder. */
export const PHOTOS: Record<number, { main: Photo; detail: Photo }> = {
 "1": {
  "detail": {
   "file": "Руїни Золотих воріт у Києві 03.jpg",
   "author": "Vi Ko",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A0%D1%83%D1%97%D0%BD%D0%B8_%D0%97%D0%BE%D0%BB%D0%BE%D1%82%D0%B8%D1%85_%D0%B2%D0%BE%D1%80%D1%96%D1%82_%D1%83_%D0%9A%D0%B8%D1%94%D0%B2%D1%96_03.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A0%D1%83%D1%97%D0%BD%D0%B8_%D0%97%D0%BE%D0%BB%D0%BE%D1%82%D0%B8%D1%85_%D0%B2%D0%BE%D1%80%D1%96%D1%82_%D1%83_%D0%9A%D0%B8%D1%94%D0%B2%D1%96_03.jpg?width=1920"
  },
  "main": {
   "file": "Golden Gate Kiev 2018 G1.jpg",
   "author": "George Chernilevsky",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:Golden_Gate_Kiev_2018_G1.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Gate_Kiev_2018_G1.jpg?width=1920"
  }
 },
 "2": {
  "detail": {
   "file": "Przewalski’s horse in Chernobyl.jpg",
   "author": "Quintin Soloviev",
   "license": "CC BY 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Przewalski%E2%80%99s_horse_in_Chernobyl.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Przewalski%E2%80%99s_horse_in_Chernobyl.jpg?width=1920"
  },
  "main": {
   "file": "Horses in Chernobyl, Ukraine.jpg",
   "author": "Xopc",
   "license": "CC BY-SA 2.5",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
   "page": "https://commons.wikimedia.org/wiki/File:Horses_in_Chernobyl%2C_Ukraine.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Horses_in_Chernobyl%2C_Ukraine.jpg?width=1920"
  }
 },
 "3": {
  "detail": {
   "file": "Антонієві печери. Чернігів. Каплиця.jpg",
   "author": "Star61",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%90%D0%BD%D1%82%D0%BE%D0%BD%D1%96%D1%94%D0%B2%D1%96_%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D0%B8._%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2._%D0%9A%D0%B0%D0%BF%D0%BB%D0%B8%D1%86%D1%8F.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%90%D0%BD%D1%82%D0%BE%D0%BD%D1%96%D1%94%D0%B2%D1%96_%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D0%B8._%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2._%D0%9A%D0%B0%D0%BF%D0%BB%D0%B8%D1%86%D1%8F.jpg?width=1920"
  },
  "main": {
   "file": "2016 Спасо-Преображенський собор Чернігів.jpg",
   "author": "Nomad0212",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:2016_%D0%A1%D0%BF%D0%B0%D1%81%D0%BE-%D0%9F%D1%80%D0%B5%D0%BE%D0%B1%D1%80%D0%B0%D0%B6%D0%B5%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%81%D0%BE%D0%B1%D0%BE%D1%80_%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/2016_%D0%A1%D0%BF%D0%B0%D1%81%D0%BE-%D0%9F%D1%80%D0%B5%D0%BE%D0%B1%D1%80%D0%B0%D0%B6%D0%B5%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%81%D0%BE%D0%B1%D0%BE%D1%80_%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2.jpg?width=1920"
  }
 },
 "4": {
  "detail": {
   "file": "Display with Period Image of Derzhprom Building - Museum in Derzhprom - Kharkiv (Kharkov) - Ukraine (30095276488).jpg",
   "author": "Adam Jones",
   "license": "CC BY-SA 2.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Display_with_Period_Image_of_Derzhprom_Building_-_Museum_in_Derzhprom_-_Kharkiv_%28Kharkov%29_-_Ukraine_%2830095276488%29.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Display_with_Period_Image_of_Derzhprom_Building_-_Museum_in_Derzhprom_-_Kharkiv_%28Kharkov%29_-_Ukraine_%2830095276488%29.jpg?width=1920"
  },
  "main": {
   "file": "Держпром 133.jpg",
   "author": "Andreeva Aliona01",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%94%D0%B5%D1%80%D0%B6%D0%BF%D1%80%D0%BE%D0%BC_133.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%94%D0%B5%D1%80%D0%B6%D0%BF%D1%80%D0%BE%D0%BC_133.jpg?width=1920"
  }
 },
 "5": {
  "detail": {
   "file": "Українська глиняна іграшка-свищик у формі птаха. Опішня. Полтавщина 02.jpg",
   "author": "Мандрівниця",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B0_%D0%B3%D0%BB%D0%B8%D0%BD%D1%8F%D0%BD%D0%B0_%D1%96%D0%B3%D1%80%D0%B0%D1%88%D0%BA%D0%B0-%D1%81%D0%B2%D0%B8%D1%89%D0%B8%D0%BA_%D1%83_%D1%84%D0%BE%D1%80%D0%BC%D1%96_%D0%BF%D1%82%D0%B0%D1%85%D0%B0._%D0%9E%D0%BF%D1%96%D1%88%D0%BD%D1%8F._%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%89%D0%B8%D0%BD%D0%B0_02.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B0_%D0%B3%D0%BB%D0%B8%D0%BD%D1%8F%D0%BD%D0%B0_%D1%96%D0%B3%D1%80%D0%B0%D1%88%D0%BA%D0%B0-%D1%81%D0%B2%D0%B8%D1%89%D0%B8%D0%BA_%D1%83_%D1%84%D0%BE%D1%80%D0%BC%D1%96_%D0%BF%D1%82%D0%B0%D1%85%D0%B0._%D0%9E%D0%BF%D1%96%D1%88%D0%BD%D1%8F._%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%89%D0%B8%D0%BD%D0%B0_02.jpg?width=1920"
  },
  "main": {
   "file": "Глиняна маслянка (масельничка) з рослинами з Опішні.jpg",
   "author": "Ягайло Хмельницький",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%BB%D0%B8%D0%BD%D1%8F%D0%BD%D0%B0_%D0%BC%D0%B0%D1%81%D0%BB%D1%8F%D0%BD%D0%BA%D0%B0_%28%D0%BC%D0%B0%D1%81%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%87%D0%BA%D0%B0%29_%D0%B7_%D1%80%D0%BE%D1%81%D0%BB%D0%B8%D0%BD%D0%B0%D0%BC%D0%B8_%D0%B7_%D0%9E%D0%BF%D1%96%D1%88%D0%BD%D1%96.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%93%D0%BB%D0%B8%D0%BD%D1%8F%D0%BD%D0%B0_%D0%BC%D0%B0%D1%81%D0%BB%D1%8F%D0%BD%D0%BA%D0%B0_%28%D0%BC%D0%B0%D1%81%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%87%D0%BA%D0%B0%29_%D0%B7_%D1%80%D0%BE%D1%81%D0%BB%D0%B8%D0%BD%D0%B0%D0%BC%D0%B8_%D0%B7_%D0%9E%D0%BF%D1%96%D1%88%D0%BD%D1%96.jpg?width=1920"
  }
 },
 "6": {
  "detail": {
   "file": "Галушки полтавські 1.jpg",
   "author": "Samurai2593",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%BB%D1%83%D1%88%D0%BA%D0%B8_%D0%BF%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D1%8C%D0%BA%D1%96_1.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%93%D0%B0%D0%BB%D1%83%D1%88%D0%BA%D0%B8_%D0%BF%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D1%8C%D0%BA%D1%96_1.jpg?width=1920"
  },
  "main": {
   "file": "ГалушкиПолтава.jpg",
   "author": "Akva 1984",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%BB%D1%83%D1%88%D0%BA%D0%B8%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%93%D0%B0%D0%BB%D1%83%D1%88%D0%BA%D0%B8%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0.jpg?width=1920"
  }
 },
 "7": {
  "detail": {
   "file": "Петриківський розпис.jpg",
   "author": "QovaPhotographer",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%82%D1%80%D0%B8%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9F%D0%B5%D1%82%D1%80%D0%B8%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81.jpg?width=1920"
  },
  "main": {
   "file": "Петриківській розпис 01.jpg",
   "author": "Sunshine ND",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%82%D1%80%D0%B8%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D1%96%D0%B9_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81_01.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9F%D0%B5%D1%82%D1%80%D0%B8%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D1%96%D0%B9_%D1%80%D0%BE%D0%B7%D0%BF%D0%B8%D1%81_01.jpg?width=1920"
  }
 },
 "8": {
  "detail": {
   "file": "Korpus55.jpg",
   "author": "Segrspace",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Korpus55.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Korpus55.jpg?width=1920"
  },
  "main": {
   "file": "Dnipro-city Panorama.jpg",
   "author": "Gnesener1900",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Dnipro-city_Panorama.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Dnipro-city_Panorama.jpg?width=1920"
  }
 },
 "9": {
  "detail": {
   "file": "Zaporizhian Oak 20230401 (3).jpg",
   "author": "NikolaSkuridin",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Zaporizhian_Oak_20230401_%283%29.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Zaporizhian_Oak_20230401_%283%29.jpg?width=1920"
  },
  "main": {
   "file": "Khortytsia 2021 G7.jpg",
   "author": "George Chernilevsky",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Khortytsia_2021_G7.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Khortytsia_2021_G7.jpg?width=1920"
  }
 },
 "10": {
  "detail": {
   "file": "Olbian dolphin coins.jpg",
   "author": "Krigore",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Olbian_dolphin_coins.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Olbian_dolphin_coins.jpg?width=1920"
  },
  "main": {
   "file": "Ольвія-69d.jpg",
   "author": "Adzhygyr",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BB%D1%8C%D0%B2%D1%96%D1%8F-69d.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9E%D0%BB%D1%8C%D0%B2%D1%96%D1%8F-69d.jpg?width=1920"
  }
 },
 "11": {
  "detail": {
   "file": "Potemkin stairs, Odessa.jpg",
   "author": "DIMSFIKAS",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Potemkin_stairs%2C_Odessa.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Potemkin_stairs%2C_Odessa.jpg?width=1920"
  },
  "main": {
   "file": "Potěmkinovy schody.jpg",
   "author": "Dezidor",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:Pot%C4%9Bmkinovy_schody.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pot%C4%9Bmkinovy_schody.jpg?width=1920"
  }
 },
 "12": {
  "detail": {
   "file": "Підземна ріка Стікс (Річка підземна Ахеронт P1260704.jpg",
   "author": "Posterrr",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9F%D1%96%D0%B4%D0%B7%D0%B5%D0%BC%D0%BD%D0%B0_%D1%80%D1%96%D0%BA%D0%B0_%D0%A1%D1%82%D1%96%D0%BA%D1%81_%28%D0%A0%D1%96%D1%87%D0%BA%D0%B0_%D0%BF%D1%96%D0%B4%D0%B7%D0%B5%D0%BC%D0%BD%D0%B0_%D0%90%D1%85%D0%B5%D1%80%D0%BE%D0%BD%D1%82_P1260704.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9F%D1%96%D0%B4%D0%B7%D0%B5%D0%BC%D0%BD%D0%B0_%D1%80%D1%96%D0%BA%D0%B0_%D0%A1%D1%82%D1%96%D0%BA%D1%81_%28%D0%A0%D1%96%D1%87%D0%BA%D0%B0_%D0%BF%D1%96%D0%B4%D0%B7%D0%B5%D0%BC%D0%BD%D0%B0_%D0%90%D1%85%D0%B5%D1%80%D0%BE%D0%BD%D1%82_P1260704.jpg?width=1920"
  },
  "main": {
   "file": "Софіївка Умань.jpg",
   "author": "Наталія Герасименко",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BE%D1%84%D1%96%D1%97%D0%B2%D0%BA%D0%B0_%D0%A3%D0%BC%D0%B0%D0%BD%D1%8C.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A1%D0%BE%D1%84%D1%96%D1%97%D0%B2%D0%BA%D0%B0_%D0%A3%D0%BC%D0%B0%D0%BD%D1%8C.jpg?width=1920"
  }
 },
 "13": {
  "detail": {
   "file": "Trammirage.jpg",
   "author": "StarVal12",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Trammirage.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Trammirage.jpg?width=1920"
  },
  "main": {
   "file": "ROSHEN Fountain 2013 21.JPG",
   "author": "Center",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:ROSHEN_Fountain_2013_21.JPG",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/ROSHEN_Fountain_2013_21.JPG?width=1920"
  }
 },
 "14": {
  "detail": {
   "file": "Хотинська фортеця - мури (cropped).jpg",
   "author": "Антон Супруненко",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A5%D0%BE%D1%82%D0%B8%D0%BD%D1%81%D1%8C%D0%BA%D0%B0_%D1%84%D0%BE%D1%80%D1%82%D0%B5%D1%86%D1%8F_-_%D0%BC%D1%83%D1%80%D0%B8_%28cropped%29.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A5%D0%BE%D1%82%D0%B8%D0%BD%D1%81%D1%8C%D0%BA%D0%B0_%D1%84%D0%BE%D1%80%D1%82%D0%B5%D1%86%D1%8F_-_%D0%BC%D1%83%D1%80%D0%B8_%28cropped%29.jpg?width=1920"
  },
  "main": {
   "file": "73-250-0001 Khotyn Fortress RB 18.jpg",
   "author": "Rbrechko",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:73-250-0001_Khotyn_Fortress_RB_18.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/73-250-0001_Khotyn_Fortress_RB_18.jpg?width=1920"
  }
 },
 "15": {
  "detail": {
   "file": "Турецький мінарет, м. Кам'янець-Подільський, вул. Татарська, 20.jpg",
   "author": "Педагог Світлана",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A2%D1%83%D1%80%D0%B5%D1%86%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BC%D1%96%D0%BD%D0%B0%D1%80%D0%B5%D1%82%2C_%D0%BC._%D0%9A%D0%B0%D0%BC%27%D1%8F%D0%BD%D0%B5%D1%86%D1%8C-%D0%9F%D0%BE%D0%B4%D1%96%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9%2C_%D0%B2%D1%83%D0%BB._%D0%A2%D0%B0%D1%82%D0%B0%D1%80%D1%81%D1%8C%D0%BA%D0%B0%2C_20.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A2%D1%83%D1%80%D0%B5%D1%86%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BC%D1%96%D0%BD%D0%B0%D1%80%D0%B5%D1%82%2C_%D0%BC._%D0%9A%D0%B0%D0%BC%27%D1%8F%D0%BD%D0%B5%D1%86%D1%8C-%D0%9F%D0%BE%D0%B4%D1%96%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9%2C_%D0%B2%D1%83%D0%BB._%D0%A2%D0%B0%D1%82%D0%B0%D1%80%D1%81%D1%8C%D0%BA%D0%B0%2C_20.jpg?width=1920"
  },
  "main": {
   "file": "Стара фортеця.jpg",
   "author": "Богдан Репетило",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%B0%D1%80%D0%B0_%D1%84%D0%BE%D1%80%D1%82%D0%B5%D1%86%D1%8F.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A1%D1%82%D0%B0%D1%80%D0%B0_%D1%84%D0%BE%D1%80%D1%82%D0%B5%D1%86%D1%8F.jpg?width=1920"
  }
 },
 "16": {
  "detail": {
   "file": "Вхід у печеру Оптимістична (2).jpg",
   "author": "Педагог Світлана",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%92%D1%85%D1%96%D0%B4_%D1%83_%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D1%83_%D0%9E%D0%BF%D1%82%D0%B8%D0%BC%D1%96%D1%81%D1%82%D0%B8%D1%87%D0%BD%D0%B0_%282%29.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%92%D1%85%D1%96%D0%B4_%D1%83_%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D1%83_%D0%9E%D0%BF%D1%82%D0%B8%D0%BC%D1%96%D1%81%D1%82%D0%B8%D1%87%D0%BD%D0%B0_%282%29.jpg?width=1920"
  },
  "main": {
   "file": "Оптимістична (печера).jpg",
   "author": "Педагог Світлана",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BF%D1%82%D0%B8%D0%BC%D1%96%D1%81%D1%82%D0%B8%D1%87%D0%BD%D0%B0_%28%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D0%B0%29.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9E%D0%BF%D1%82%D0%B8%D0%BC%D1%96%D1%81%D1%82%D0%B8%D1%87%D0%BD%D0%B0_%28%D0%BF%D0%B5%D1%87%D0%B5%D1%80%D0%B0%29.jpg?width=1920"
  }
 },
 "17": {
  "detail": {
   "file": "Universitat Czernowitz.jpg",
   "author": "Cosmin Blasciuc",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Universitat_Czernowitz.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Universitat_Czernowitz.jpg?width=1920"
  },
  "main": {
   "file": "2017 - Чернівці - Резиденція митрополитів Буковини і Далмації - панорама.jpg",
   "author": "Moahim",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:2017_-_%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B2%D1%86%D1%96_-_%D0%A0%D0%B5%D0%B7%D0%B8%D0%B4%D0%B5%D0%BD%D1%86%D1%96%D1%8F_%D0%BC%D0%B8%D1%82%D1%80%D0%BE%D0%BF%D0%BE%D0%BB%D0%B8%D1%82%D1%96%D0%B2_%D0%91%D1%83%D0%BA%D0%BE%D0%B2%D0%B8%D0%BD%D0%B8_%D1%96_%D0%94%D0%B0%D0%BB%D0%BC%D0%B0%D1%86%D1%96%D1%97_-_%D0%BF%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D0%B0.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/2017_-_%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B2%D1%86%D1%96_-_%D0%A0%D0%B5%D0%B7%D0%B8%D0%B4%D0%B5%D0%BD%D1%86%D1%96%D1%8F_%D0%BC%D0%B8%D1%82%D1%80%D0%BE%D0%BF%D0%BE%D0%BB%D0%B8%D1%82%D1%96%D0%B2_%D0%91%D1%83%D0%BA%D0%BE%D0%B2%D0%B8%D0%BD%D0%B8_%D1%96_%D0%94%D0%B0%D0%BB%D0%BC%D0%B0%D1%86%D1%96%D1%97_-_%D0%BF%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D0%B0.jpg?width=1920"
  }
 },
 "18": {
  "detail": {
   "file": "Зима над Яремче.jpg",
   "author": "Nata Mostova",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B8%D0%BC%D0%B0_%D0%BD%D0%B0%D0%B4_%D0%AF%D1%80%D0%B5%D0%BC%D1%87%D0%B5.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%97%D0%B8%D0%BC%D0%B0_%D0%BD%D0%B0%D0%B4_%D0%AF%D1%80%D0%B5%D0%BC%D1%87%D0%B5.jpg?width=1920"
  },
  "main": {
   "file": "Яремче, водоспад Пробій, 20251210 04.jpg",
   "author": "Качуровська",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%AF%D1%80%D0%B5%D0%BC%D1%87%D0%B5%2C_%D0%B2%D0%BE%D0%B4%D0%BE%D1%81%D0%BF%D0%B0%D0%B4_%D0%9F%D1%80%D0%BE%D0%B1%D1%96%D0%B9%2C_20251210_04.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%AF%D1%80%D0%B5%D0%BC%D1%87%D0%B5%2C_%D0%B2%D0%BE%D0%B4%D0%BE%D1%81%D0%BF%D0%B0%D0%B4_%D0%9F%D1%80%D0%BE%D0%B1%D1%96%D0%B9%2C_20251210_04.jpg?width=1920"
  }
 },
 "19": {
  "detail": {
   "file": "Говерла 2015.JPG",
   "author": "Olexdj",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%93%D0%BE%D0%B2%D0%B5%D1%80%D0%BB%D0%B0_2015.JPG",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%93%D0%BE%D0%B2%D0%B5%D1%80%D0%BB%D0%B0_2015.JPG?width=1920"
  },
  "main": {
   "file": "Карпати взимку. Вид на г.Говерла.JPG",
   "author": "Маршавин",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D1%80%D0%BF%D0%B0%D1%82%D0%B8_%D0%B2%D0%B7%D0%B8%D0%BC%D0%BA%D1%83._%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%B3.%D0%93%D0%BE%D0%B2%D0%B5%D1%80%D0%BB%D0%B0.JPG",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9A%D0%B0%D1%80%D0%BF%D0%B0%D1%82%D0%B8_%D0%B2%D0%B7%D0%B8%D0%BC%D0%BA%D1%83._%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%B3.%D0%93%D0%BE%D0%B2%D0%B5%D1%80%D0%BB%D0%B0.JPG?width=1920"
  }
 },
 "20": {
  "detail": {
   "file": "Ursus arctos in Bear Sanctuary in Synevyr1.jpg",
   "author": "Maxim Gavrilyuk",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Ursus_arctos_in_Bear_Sanctuary_in_Synevyr1.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ursus_arctos_in_Bear_Sanctuary_in_Synevyr1.jpg?width=1920"
  },
  "main": {
   "file": "Ранкові промені на Синевирі.jpg",
   "author": "Misha Reme",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A0%D0%B0%D0%BD%D0%BA%D0%BE%D0%B2%D1%96_%D0%BF%D1%80%D0%BE%D0%BC%D0%B5%D0%BD%D1%96_%D0%BD%D0%B0_%D0%A1%D0%B8%D0%BD%D0%B5%D0%B2%D0%B8%D1%80%D1%96.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A0%D0%B0%D0%BD%D0%BA%D0%BE%D0%B2%D1%96_%D0%BF%D1%80%D0%BE%D0%BC%D0%B5%D0%BD%D1%96_%D0%BD%D0%B0_%D0%A1%D0%B8%D0%BD%D0%B5%D0%B2%D0%B8%D1%80%D1%96.jpg?width=1920"
  }
 },
 "21": {
  "detail": {
   "file": "21-101-5013 Uzhgorod Linden Alley DSC 2243.jpg",
   "author": "Haidamac",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:21-101-5013_Uzhgorod_Linden_Alley_DSC_2243.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/21-101-5013_Uzhgorod_Linden_Alley_DSC_2243.jpg?width=1920"
  },
  "main": {
   "file": "Ужгород \"Сакура навесні\" - panoramio.jpg",
   "author": "badzeluk",
   "license": "CC BY 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A3%D0%B6%D0%B3%D0%BE%D1%80%D0%BE%D0%B4_%22%D0%A1%D0%B0%D0%BA%D1%83%D1%80%D0%B0_%D0%BD%D0%B0%D0%B2%D0%B5%D1%81%D0%BD%D1%96%22_-_panoramio.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A3%D0%B6%D0%B3%D0%BE%D1%80%D0%BE%D0%B4_%22%D0%A1%D0%B0%D0%BA%D1%83%D1%80%D0%B0_%D0%BD%D0%B0%D0%B2%D0%B5%D1%81%D0%BD%D1%96%22_-_panoramio.jpg?width=1920"
  }
 },
 "22": {
  "detail": {
   "file": "Kredens Cafe, Lviv.jpg",
   "author": "Maksym Kozlenko",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Kredens_Cafe%2C_Lviv.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kredens_Cafe%2C_Lviv.jpg?width=1920"
  },
  "main": {
   "file": "Площа Ринок місто Львів.jpg",
   "author": "Шелест Костянтин",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BB%D0%BE%D1%89%D0%B0_%D0%A0%D0%B8%D0%BD%D0%BE%D0%BA_%D0%BC%D1%96%D1%81%D1%82%D0%BE_%D0%9B%D1%8C%D0%B2%D1%96%D0%B2.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9F%D0%BB%D0%BE%D1%89%D0%B0_%D0%A0%D0%B8%D0%BD%D0%BE%D0%BA_%D0%BC%D1%96%D1%81%D1%82%D0%BE_%D0%9B%D1%8C%D0%B2%D1%96%D0%B2.jpg?width=1920"
  }
 },
 "23": {
  "detail": {
   "file": "200-UAH-2021-commemorative-30yearsofIndependence-reverse.jpg",
   "author": "National Bank of Ukraine",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:200-UAH-2021-commemorative-30yearsofIndependence-reverse.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/200-UAH-2021-commemorative-30yearsofIndependence-reverse.jpg?width=1920"
  },
  "main": {
   "file": "Замок Любарта-08d.jpg",
   "author": "Adzhygyr",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D0%9B%D1%8E%D0%B1%D0%B0%D1%80%D1%82%D0%B0-08d.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D0%9B%D1%8E%D0%B1%D0%B0%D1%80%D1%82%D0%B0-08d.jpg?width=1920"
  }
 },
 "24": {
  "detail": {
   "file": "Шацькі озера 1.jpg",
   "author": "Yurii-mr",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A8%D0%B0%D1%86%D1%8C%D0%BA%D1%96_%D0%BE%D0%B7%D0%B5%D1%80%D0%B0_1.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A8%D0%B0%D1%86%D1%8C%D0%BA%D1%96_%D0%BE%D0%B7%D0%B5%D1%80%D0%B0_1.jpg?width=1920"
  },
  "main": {
   "file": "Озеро Світязь з висоти.jpg",
   "author": "Siroga Tsvyd",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%B7%D0%B5%D1%80%D0%BE_%D0%A1%D0%B2%D1%96%D1%82%D1%8F%D0%B7%D1%8C_%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9E%D0%B7%D0%B5%D1%80%D0%BE_%D0%A1%D0%B2%D1%96%D1%82%D1%8F%D0%B7%D1%8C_%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8.jpg?width=1920"
  }
 },
 "25": {
  "detail": {
   "file": "Ukrainian Orthodox Christmas in Poland - Kutia - Didukh.JPG",
   "author": "Janbies",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Ukrainian_Orthodox_Christmas_in_Poland_-_Kutia_-_Didukh.JPG",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ukrainian_Orthodox_Christmas_in_Poland_-_Kutia_-_Didukh.JPG?width=1920"
  },
  "main": {
   "file": "Український традиційний Дідух-оберіг - Ukrainian traditional Didukh-amulet.jpg",
   "author": "Ifen Igor",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%82%D1%80%D0%B0%D0%B4%D0%B8%D1%86%D1%96%D0%B9%D0%BD%D0%B8%D0%B9_%D0%94%D1%96%D0%B4%D1%83%D1%85-%D0%BE%D0%B1%D0%B5%D1%80%D1%96%D0%B3_-_Ukrainian_traditional_Didukh-amulet.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%82%D1%80%D0%B0%D0%B4%D0%B8%D1%86%D1%96%D0%B9%D0%BD%D0%B8%D0%B9_%D0%94%D1%96%D0%B4%D1%83%D1%85-%D0%BE%D0%B1%D0%B5%D1%80%D1%96%D0%B3_-_Ukrainian_traditional_Didukh-amulet.jpg?width=1920"
  }
 },
 "26": {
  "detail": {
   "file": "Захід сонця. Дніпро.JPG",
   "author": "Vika35325",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D1%85%D1%96%D0%B4_%D1%81%D0%BE%D0%BD%D1%86%D1%8F._%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE.JPG",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%97%D0%B0%D1%85%D1%96%D0%B4_%D1%81%D0%BE%D0%BD%D1%86%D1%8F._%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE.JPG?width=1920"
  },
  "main": {
   "file": "Захід сонця над р.Дніпро (1).jpg",
   "author": "Світлана Крючкова",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D1%85%D1%96%D0%B4_%D1%81%D0%BE%D0%BD%D1%86%D1%8F_%D0%BD%D0%B0%D0%B4_%D1%80.%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE_%281%29.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%97%D0%B0%D1%85%D1%96%D0%B4_%D1%81%D0%BE%D0%BD%D1%86%D1%8F_%D0%BD%D0%B0%D0%B4_%D1%80.%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE_%281%29.jpg?width=1920"
  }
 },
 "27": {
  "detail": {
   "file": "Arsenalna metro station Kiev 2010 04.jpg",
   "author": "AMY",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Arsenalna_metro_station_Kiev_2010_04.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Arsenalna_metro_station_Kiev_2010_04.jpg?width=1920"
  },
  "main": {
   "file": "Станція метро «Арсенальна» 02.jpg",
   "author": "Максим Яковчук",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%B0%D0%BD%D1%86%D1%96%D1%8F_%D0%BC%D0%B5%D1%82%D1%80%D0%BE_%C2%AB%D0%90%D1%80%D1%81%D0%B5%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%C2%BB_02.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A1%D1%82%D0%B0%D0%BD%D1%86%D1%96%D1%8F_%D0%BC%D0%B5%D1%82%D1%80%D0%BE_%C2%AB%D0%90%D1%80%D1%81%D0%B5%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%C2%BB_02.jpg?width=1920"
  }
 },
 "28": {
  "detail": {
   "file": "Силует скульптури біля Будинку з химерами в Києві на заході сонця.jpg",
   "author": "Vadiko",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B8%D0%BB%D1%83%D0%B5%D1%82_%D1%81%D0%BA%D1%83%D0%BB%D1%8C%D0%BF%D1%82%D1%83%D1%80%D0%B8_%D0%B1%D1%96%D0%BB%D1%8F_%D0%91%D1%83%D0%B4%D0%B8%D0%BD%D0%BA%D1%83_%D0%B7_%D1%85%D0%B8%D0%BC%D0%B5%D1%80%D0%B0%D0%BC%D0%B8_%D0%B2_%D0%9A%D0%B8%D1%94%D0%B2%D1%96_%D0%BD%D0%B0_%D0%B7%D0%B0%D1%85%D0%BE%D0%B4%D1%96_%D1%81%D0%BE%D0%BD%D1%86%D1%8F.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%A1%D0%B8%D0%BB%D1%83%D0%B5%D1%82_%D1%81%D0%BA%D1%83%D0%BB%D1%8C%D0%BF%D1%82%D1%83%D1%80%D0%B8_%D0%B1%D1%96%D0%BB%D1%8F_%D0%91%D1%83%D0%B4%D0%B8%D0%BD%D0%BA%D1%83_%D0%B7_%D1%85%D0%B8%D0%BC%D0%B5%D1%80%D0%B0%D0%BC%D0%B8_%D0%B2_%D0%9A%D0%B8%D1%94%D0%B2%D1%96_%D0%BD%D0%B0_%D0%B7%D0%B0%D1%85%D0%BE%D0%B4%D1%96_%D1%81%D0%BE%D0%BD%D1%86%D1%8F.jpg?width=1920"
  },
  "main": {
   "file": "House with Chimaeras-2020.jpg",
   "author": "Romankravchuk",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:House_with_Chimaeras-2020.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/House_with_Chimaeras-2020.jpg?width=1920"
  }
 },
 "29": {
  "detail": {
   "file": "Eucharist mosaic (Saint Sophia Cathedral in Kiev) detail.jpg",
   "author": "Jacek555",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Eucharist_mosaic_%28Saint_Sophia_Cathedral_in_Kiev%29_detail.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Eucharist_mosaic_%28Saint_Sophia_Cathedral_in_Kiev%29_detail.jpg?width=1920"
  },
  "main": {
   "file": "80-391-0151 Kyiv St.Sophia's Cathedral RB 18 2.jpg",
   "author": "Rbrechko",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2.jpg?width=1920"
  }
 },
 "30": {
  "detail": {
   "file": "Андріївський узвіз 4.jpg",
   "author": "ViktoriaLi",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%90%D0%BD%D0%B4%D1%80%D1%96%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%83%D0%B7%D0%B2%D1%96%D0%B7_4.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%90%D0%BD%D0%B4%D1%80%D1%96%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%83%D0%B7%D0%B2%D1%96%D0%B7_4.jpg?width=1920"
  },
  "main": {
   "file": "Андріївська церква на світанку.jpg",
   "author": "Maksym Popelnyukh",
   "license": "CC BY 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:%D0%90%D0%BD%D0%B4%D1%80%D1%96%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D1%86%D0%B5%D1%80%D0%BA%D0%B2%D0%B0_%D0%BD%D0%B0_%D1%81%D0%B2%D1%96%D1%82%D0%B0%D0%BD%D0%BA%D1%83.jpg",
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%90%D0%BD%D0%B4%D1%80%D1%96%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D1%86%D0%B5%D1%80%D0%BA%D0%B2%D0%B0_%D0%BD%D0%B0_%D1%81%D0%B2%D1%96%D1%82%D0%B0%D0%BD%D0%BA%D1%83.jpg?width=1920"
  }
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
  }
 }
};
