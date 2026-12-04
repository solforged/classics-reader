// Pinned sources for Fustel de Coulanges's La Cité antique (1864 first edition, Paris: Auguste Durand).
//
// French text: extracted from the 100%-validated (4/4) French Wikisource edition of La Cité antique, 1864
// (https://fr.wikisource.org/wiki/La_Cit%C3%A9_antique,_1864, proofread against the 1864 Durand DjVu scan;
// chapter revids recorded in WIKISOURCE_REVIDS below), vendored as paragraph TSVs under data/fr/ and pinned by SHA-256.
//
// Lemmas and morphology: UDPipe 2 (french-gsd-ud-2.17-251125, CC BY-NC-SA 4.0), vendored per work under data/conllu/
// and pinned by SHA-256 below.
//
// Dictionary: Wiktionary's French entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into
// packs/fra/data/wiktionary.jsonl (`READER=fustel bun run fetch --kaikki` regenerates it from the current dump).

export const WORK_SLUGS = [
  "introduction",
  "book1-ch1",
  "book1-ch2",
  "book1-ch3",
  "book1-ch4",
  "book2-ch1",
  "book2-ch2",
  "book2-ch3",
  "book2-ch4",
  "book2-ch5",
  "book2-ch6",
  "book2-ch7",
  "book2-ch8",
  "book2-ch9",
  "book2-ch10",
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];

/** French Wikisource chapter page revision IDs for La Cité antique, 1864. */
export const WIKISOURCE_REVIDS: Readonly<Record<WorkSlug, { page: string; revid: number; pages: string }>> = {
  introduction: { page: "La_Cité_antique,_1864/Introduction", revid: 10309005, pages: "pp. 1–6" },
  "book1-ch1": { page: "La_Cité_antique,_1864/Livre_I/Chapitre_I", revid: 10581197, pages: "pp. 7–15" },
  "book1-ch2": { page: "La_Cité_antique,_1864/Livre_I/Chapitre_II", revid: 10581198, pages: "pp. 15–21" },
  "book1-ch3": { page: "La_Cité_antique,_1864/Livre_I/Chapitre_III", revid: 13644525, pages: "pp. 21–33" },
  "book1-ch4": { page: "La_Cité_antique,_1864/Livre_I/Chapitre_IV", revid: 13170652, pages: "pp. 33–40" },
  "book2-ch1": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_I", revid: 10581203, pages: "pp. 41–44" },
  "book2-ch2": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_II", revid: 10581204, pages: "pp. 44–52" },
  "book2-ch3": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_III", revid: 10581205, pages: "pp. 52–59" },
  "book2-ch4": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_IV", revid: 10581206, pages: "pp. 59–62" },
  "book2-ch5": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_V", revid: 10581207, pages: "pp. 62–67" },
  "book2-ch6": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_VI", revid: 10581209, pages: "pp. 67–84" },
  "book2-ch7": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_VII", revid: 10581210, pages: "pp. 83–101" },
  "book2-ch8": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_VIII", revid: 10581211, pages: "pp. 101–113" },
  "book2-ch9": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_IX", revid: 10581212, pages: "pp. 113–121" },
  "book2-ch10": { page: "La_Cité_antique,_1864/Livre_II/Chapitre_X", revid: 15403179, pages: "pp. 121–142" },
};

/** Vendored French source TSVs → SHA-256. */
export const SOURCE_SHA: Readonly<Record<WorkSlug, string>> = {
  introduction: "da40b997c7db658d0078e2ec9d36277c6f1381d9303446f2ab78e31cfc8ee9f9",
  "book1-ch1": "f7bd1d485edf7e1571a443e9a06b74e89786bfd86f6427c62b1b0c1d695fb29a",
  "book1-ch2": "105977eefce8ba107bac1a50808221672c120b898d90df1476ebf13995c58740",
  "book1-ch3": "c6af327e51bd2c8fd504ca3efe8afe0a0059529e72aee6bbf9c44c08b9e4df61",
  "book1-ch4": "73982f750ba9b4af5f3b71cccb449f8ccd046e2b53a706364cb445bed7a24d9b",
  "book2-ch1": "d137bbbf7acf6f0947486c837c8eceb3e0ba7825c619ba9e82c3ee37f341c2af",
  "book2-ch2": "3e76e5650dd0023ea1c2e51cddc179dd34aa094565ef6101b1dff4f5523b7064",
  "book2-ch3": "365d7e6722b3c9d06adb296bef623432465404bbd5058c9ece7196a8f33a57e9",
  "book2-ch4": "33d336e30a593ec0d6c8222d26f7f20910051c3b15d3ae049323f44fd7cf3adf",
  "book2-ch5": "d495857fdede4f45995d62150d72dc1d2ee6ab6159c01cb2d0812b1c42385488",
  "book2-ch6": "2981a22477a4c058a9cb1f66c5e7070a2828939ed095cd0104aefc5f554bae90",
  "book2-ch7": "470d7bbca301b2b8c6a1386d4c372d0e71d91a40e6e8ab903f56787545b8c68f",
  "book2-ch8": "aa9daf45337f4776ac1c4a8700577e233c6d8986a9c87bf8bac862dd88e1e81f",
  "book2-ch9": "46cb1dc412dedd0d5f2b2fd6e52c8e476d4a46e819266ea7a05436ba40d4c0aa",
  "book2-ch10": "bfc0f4d77461e2a1f04a7c47d95270044ca07272015f7ce03c66644895f67e00",
};

/** Vendored CoNLL-U files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<WorkSlug, string>> = {
  introduction: "6be54abdd70a9727a4f0c492c69210ba61c55041380ee6329ad95e8406a7066b",
  "book1-ch1": "2229b521a38f23900cf11e965d65bef21688947114b7cc3efa30747b92944bf6",
  "book1-ch2": "e9bee45775ba6d0445cad05f9bfcb516bba3b0dd629bf6273f1a4912014206c9",
  "book1-ch3": "8c866efb3415f05f742e05b28e4cd0333e6b22a9bbfc8b6e75991985b5f8f35a",
  "book1-ch4": "0abb8100ba0b0a9c83de0e226bcc92a60515778cf5d149646555373e0a0cb340",
  "book2-ch1": "e98ce2b9f2ab44ea5bf04a6b4bb85a403cb0f8129dff34c471a6690ae0cec2bb",
  "book2-ch2": "01e9891069f2a8131c7b46d48cffdfe32fc9cdf16b3cd811445fa5982779db2f",
  "book2-ch3": "bf48c6305fa9f02e4dd3b342e3896ce18a06ea552b943b26fa206ca33f28d706",
  "book2-ch4": "496a638642ac690b41b2e65bc5f5c2555647f7ab5138f71ba7d0465004eb0d35",
  "book2-ch5": "b7b717da06daea381a2730338b0f862e034b1f4ca04164a810da3696b6baf3f2",
  "book2-ch6": "7631ff4dd3ad45a1c5ec56465c849929e4d2af2e860907b6f51655954bf293b9",
  "book2-ch7": "0e3f62d1d19062e87389eba196abbc50c92d944748726bc6e733843b5bd60571",
  "book2-ch8": "d2d193f613cf3c1037b202b6df5f216d882f3f652fefccf73e83ad98427fa747",
  "book2-ch9": "ac6b840a5bf9feecafb6e629396e0f53073592d3692f905a378017145990241b",
  "book2-ch10": "779c711e504f37e1edda4f3f6a07ad1ab4959edce2361139b513213e96696314",
};
