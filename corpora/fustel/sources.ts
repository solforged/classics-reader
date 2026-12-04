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
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];

/** French Wikisource chapter page revision IDs for La Cité antique, 1864. */
export const WIKISOURCE_REVIDS: Readonly<Record<WorkSlug, { page: string; revid: number; pages: string }>> = {
  introduction: { page: "La_Cité_antique,_1864/Introduction", revid: 10309005, pages: "pp. 1–6" },
  "book1-ch1": { page: "La_Cité_antique,_1864/Livre_I/Chapitre_I", revid: 10581197, pages: "pp. 7–15" },
  "book1-ch2": { page: "La_Cité_antique,_1864/Livre_I/Chapitre_II", revid: 10581198, pages: "pp. 15–21" },
  "book1-ch3": { page: "La_Cité_antique,_1864/Livre_I/Chapitre_III", revid: 13644525, pages: "pp. 21–33" },
  "book1-ch4": { page: "La_Cité_antique,_1864/Livre_I/Chapitre_IV", revid: 13170652, pages: "pp. 33–40" },
};

/** Vendored French source TSVs → SHA-256. */
export const SOURCE_SHA: Readonly<Record<WorkSlug, string>> = {
  introduction: "da40b997c7db658d0078e2ec9d36277c6f1381d9303446f2ab78e31cfc8ee9f9",
  "book1-ch1": "f7bd1d485edf7e1571a443e9a06b74e89786bfd86f6427c62b1b0c1d695fb29a",
  "book1-ch2": "105977eefce8ba107bac1a50808221672c120b898d90df1476ebf13995c58740",
  "book1-ch3": "c6af327e51bd2c8fd504ca3efe8afe0a0059529e72aee6bbf9c44c08b9e4df61",
  "book1-ch4": "73982f750ba9b4af5f3b71cccb449f8ccd046e2b53a706364cb445bed7a24d9b",
};

/** Vendored CoNLL-U files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<WorkSlug, string>> = {
  introduction: "6be54abdd70a9727a4f0c492c69210ba61c55041380ee6329ad95e8406a7066b",
  "book1-ch1": "2229b521a38f23900cf11e965d65bef21688947114b7cc3efa30747b92944bf6",
  "book1-ch2": "e9bee45775ba6d0445cad05f9bfcb516bba3b0dd629bf6273f1a4912014206c9",
  "book1-ch3": "8c866efb3415f05f742e05b28e4cd0333e6b22a9bbfc8b6e75991985b5f8f35a",
  "book1-ch4": "0abb8100ba0b0a9c83de0e226bcc92a60515778cf5d149646555373e0a0cb340",
};
