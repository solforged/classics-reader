// Pinned sources for the Horace Reader. Each file is checked against its SHA-256 after download.
//
// LASLA (Laboratoire d'Analyse Statistique des Langues Anciennes, Université de Liège), lemmatized and tagged Odes, as
// CIRCSE converted them to CoNLL-U: CC BY-NC-SA 4.0. Release v1.0.1, the commit the Aeneid Reader reads. The build also
// reads LASLA's Aeneid, whose counts match LASLA's homographs to Frieze's entries (packs/lat/build/annotate.ts).
//
// Perseus canonical-latinLit: Shorey and Laing's Latin (1919) and John Conington's English (1882), both public domain;
// Perseus's encoding is CC BY-SA 4.0.
//
// Frieze's Aeneid vocabulary (Frieze and Dennison 1902), revised by Dickinson College Commentaries, CC BY-SA 4.0, and
// Lewis and Short's Latin Dictionary (Perseus, CC BY-SA 4.0): the files the Aeneid Reader pins. Wiktionary's Latin entries (CC BY-SA 4.0), as extracted by kaikki.org, give the
// inflection tables from an extract kept in the repository (data/wiktionary.jsonl, pinned here); `bun
// corpora/horace/fetch.ts --kaikki` streams the current dump and rewrites it.
import { LASLA_COMMIT, laslaFile as aeneidFile, PERSEUS_COMMIT, SOURCES as AENEID } from "../aeneid/sources";

export { KAIKKI_URL } from "../aeneid/sources";
export { aeneidFile, LASLA_COMMIT, PERSEUS_COMMIT };

/** The four books of the Odes. */
export const BOOKS = 4;
export const AENEID_BOOKS = 12;

const LASLA_ODES: readonly string[] = [
  "8152796d3a46bb10e1bb1554cd93e36ea204b3514296349a71086138baac603a",
  "bc4a054cdaf412c9f40bf836c13762adce8ab6f84b08749eefaf9c01c8a6a691",
  "a4640cd4eb160056e51ccdf4ce06e2cff4f4b8bf31e9416a4e5788d4d56e94a9",
  "023a9eb82d617da01017d1738802df44f42b1d25ff284d03ec0a133a09770a78",
];

/** LASLA's file for a book of the Odes, under the cache. */
export const laslaFile = (book: number): string => `lasla/HorCarm${book}.conllup`;
const PERSEUS = `https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/${PERSEUS_COMMIT}/data/phi0893/phi001`;

/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "cceaa5597943aa72b4337952c8585a4d8a2ba4601601c0e6880caf0ca9b9442c";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  ...Object.fromEntries(LASLA_ODES.map((sha, i) => [
    laslaFile(i + 1),
    [`https://raw.githubusercontent.com/CIRCSE/LASLA/${LASLA_COMMIT}/conllup/Horatius_Carmina_HorCarm${i + 1}.conllup`, sha],
  ])),
  ...Object.fromEntries(Array.from({ length: AENEID_BOOKS }, (_, i) => [aeneidFile(i + 1), AENEID[aeneidFile(i + 1)]!])),
  "shorey-laing.xml": [`${PERSEUS}/phi0893.phi001.perseus-lat2.xml`, "ddac1805d6120b78db476ac94c4d88b066b1fcd7676cd520e6abd927360655dc"],
  "conington.xml": [`${PERSEUS}/phi0893.phi001.perseus-eng2.xml`, "1d8432d34c37568d2b75118a7cbee53d1b149c78db8d9532ed09049bb31a2e1c"],
  "frieze.xml": AENEID["frieze.xml"]!,
  "lewis-short.xml": AENEID["lewis-short.xml"]!,
};
