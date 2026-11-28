// Steingass's entries for lemmas that do not find their own by spelling. The annotation spells a lemma in the standard
// way (data/ANNOTATION.md), and the scrape of Steingass spells some headwords otherwise: as he prints them (خرشید for
// خورشید, پلنک for پلنگ, هزبر for هژبر, a compound in two words), or with a typing error of the scrape's (دلبر for
// dilīr, یاقتن for yāftan), which only the transliteration beside it shows. Each lemma here names the entries, by
// their id in the pinned SQLite file, that are its own; the build stops on an alias that no lemma uses.
export const STEINGASS_ALIASES: Readonly<Record<string, readonly number[]>> = {
  "بدخواه": [8043], // بداخواه, bad-ḵẖẉāh
  "بدسگال": [8109], // بد سکال, bad-sikāl
  "پلنگ": [13065], // پلنک, palank
  "جنگ‌جوی": [18823], // جنگجو, jang-jo
  "خلعت": [23099], // خلعة, ḵẖil‘at
  "خورشید": [22402], // خرشید, ḵẖur-shed
  "درست": [24835], // درصت, durust
  "دلیر": [25800], // دلبر, dilīr
  "ژوپین": [30159, 30634], // زوپین, zūpīn; ژوبین, zhobīn
  "شبگیر": [35077], // سبگیر, shab-gīr
  "شیراوژن": [37028], // شیر اوزن, sher-avzan
  "طلایه": [16178], // تلایه, tilāya
  "کینه‌جوی": [48985], // کینه جو, kīna-jo
  "گردش": [49393], // کردش, gardish
  "گسارنده": [47114], // کسارنده, gusāranda
  "نگریستن": [64602], // نگرستن, nigaristan
  "هژبر": [67880], // هزبر, hizabr
  "یادگار": [69124], // یاد کار, yād-kār
  "یافتن": [69220], // یاقتن, yāftan
};
