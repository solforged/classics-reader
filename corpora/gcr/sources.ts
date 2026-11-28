// Pinned sources for the Conservative Revolution Reader. Each file is checked against its SHA-256 on fetch and build.
//
// German texts: curated opening slices from OCR transcriptions verified against the original print editions
// (Moeller van den Bruck 1922/1931, Jünger 1961 [1930], Freyer 1930, Spengler 1965), vendored as paragraph TSVs under
// data/de/ and pinned by SHA-256 below.
//
// Lemmas and morphology: UDPipe 2 (german-gsd-ud-2.17-251125, CC BY-NC-SA 4.0), vendored per work under data/conllu/
// and pinned by SHA-256 below.
//
// Dictionary: Wiktionary's German entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/gcr/fetch.ts --kaikki` regenerates the extract from the current dump).

export const UDPIPE_MODEL = "german-gsd-ud-2.17-251125";

export const KAIKKI_URL = "https://kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl";

export const WORK_SLUGS = [
  "preussischer-stil-1",
  "drittes-reich-vorwort",
  "sizilischer-brief",
  "wirklichkeitswissenschaft-einl",
  "urfragen-flamme",
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];

/** SHA-256 of data/wiktionary.jsonl (updated after `bun corpora/gcr/fetch.ts --kaikki`). */
export const WIKTIONARY_SHA = "7b58730f722725d4e46eca00928fa93b9fc14fb72691c760819a8977a64a2bfc";

/** Vendored German source TSVs → SHA-256. */
export const SOURCE_SHA: Readonly<Record<WorkSlug, string>> = {
  "preussischer-stil-1": "73bc56afe6a3c42b8c1826115bfbfbae493e43fe7d5a9363eb7daf2405778adc",
  "drittes-reich-vorwort": "d9ed829f0ebb4784f1af5cc6f0cc5baef92f0779188958c2b1d20fef0358ec5b",
  "sizilischer-brief": "f7707bb63342a5cd5b0de8c9615ec05fbddb07506b726f6999446f3705649124",
  "wirklichkeitswissenschaft-einl": "cd0ad5d13fc0ad707df7dde13a5e6687926f39274d6a0604d683086661943859",
  "urfragen-flamme": "4fc312be2c0de15057893a30f47d3a4584684370ae5b07a66f8f6bc882116eeb",
};

/** Vendored CoNLL-U files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<WorkSlug, string>> = {
  "preussischer-stil-1": "6d2a7246cea133ee65bec11a2ab6d21ffe9dbba8b049f5979715892fd4ee0cad",
  "drittes-reich-vorwort": "94b0de71c46b6f56aecddbc1e251041c2bd28411b6984be0c68b3ad1823f76e0",
  "sizilischer-brief": "5c9ac8ab330f3d19a0fda5eb21fc5b9fe131008b7e32ef8247fc7b47bfb912ff",
  "wirklichkeitswissenschaft-einl": "466c924a01bb2a4528cd492806c28e91b50aae25be208cb3f293fc1c6a7966dd",
  "urfragen-flamme": "1339130e58242f944e081b52eb8f04d4c05667f91f80fa02f9cf56fb543f4003",
};
