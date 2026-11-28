// Downloads the pinned Vulgate sources (sources.ts) into .cache/sources/vulgate and checks the Wiktionary extract kept
// in data/; with --kaikki, rewrites the extract from kaikki.org's current dump for the lemmas of the treebank and of the
// Clementine verses (data/clementine/).
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { pack } from "../../packs/lat";
import { cacheDir, fetchPinned, keepWiktionary } from "../../scripts/core/fetch";
import { parseProiel } from "../../scripts/core/proiel";
import { lemmaSpellings } from "./latin";
import { readClementine, type ClementineVerse } from "./lib/clementine";
import { CLEMENTINE_SHA, KAIKKI_URL, SEPTUAGINT_SHA, SOURCES, WIKTIONARY_SHA } from "./sources";

export const CACHE = cacheDir("vulgate");
export const WIKTIONARY = join(import.meta.dir, "data", "wiktionary.jsonl");
export const CLEMENTINE_DATA = join(import.meta.dir, "data", "clementine");
export const SEPTUAGINT = join(import.meta.dir, "data", "septuagint.json.gz");

/** The Clementine verses of data/clementine/, checked against CLEMENTINE_SHA. */
export async function clementineVerses(): Promise<ClementineVerse[]> {
  const files = (await readdir(CLEMENTINE_DATA)).filter((name) => name.endsWith(".conllu.gz")).sort();
  const texts = await Promise.all(files.map(async (name) =>
    new TextDecoder().decode(Bun.gunzipSync(await Bun.file(join(CLEMENTINE_DATA, name)).bytes()))));
  const hasher = new Bun.CryptoHasher("sha256");
  for (const text of texts) hasher.update(text);
  if (hasher.digest("hex") !== CLEMENTINE_SHA) throw new Error("data/clementine/ does not match CLEMENTINE_SHA in sources.ts");
  return texts.flatMap(readClementine);
}

/** The Old Testament beside the Septuagint (tools/septuagint.ts). */
export interface SeptuagintAlignment {
  /**
   * The Latin verses paired with a verse of the Septuagint, by sent_id ("GEN 1.1"): lxx-morph's file and verse
   * ("genesis 1:1"), and for each word of the Latin verse in order the lemma of the Greek word aligned with it, or "".
   */
  verses: Record<string, [string, string[]]>;
  /** The gloss of each Greek lemma the alignment gives, where the Middle Liddell or the LSJ has one. */
  glosses: Record<string, string>;
}

/** data/septuagint.json.gz, checked against SEPTUAGINT_SHA. */
export async function septuagintAlignment(): Promise<SeptuagintAlignment> {
  const text = new TextDecoder().decode(Bun.gunzipSync(await Bun.file(SEPTUAGINT).bytes()));
  if (new Bun.CryptoHasher("sha256").update(text).digest("hex") !== SEPTUAGINT_SHA) {
    throw new Error("data/septuagint.json.gz does not match SEPTUAGINT_SHA in sources.ts");
  }
  // Written by tools/septuagint.ts and pinned by its hash.
  return JSON.parse(text) as SeptuagintAlignment;
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchPinned({ reader: "vulgate", sources: SOURCES }, force);
  await keepWiktionary({
    reader: "vulgate", path: WIKTIONARY, sha: WIKTIONARY_SHA, url: KAIKKI_URL, language: "Latin", fold: pack.fold,
    keys: async () => {
      const text = parseProiel(await Bun.file(join(CACHE, "proiel/latin-nt.xml")).text());
      const treebank = text.divisions.flatMap((d) => d.sentences.flatMap((s) => s.tokens.map((token) => token.lemma)));
      const clementine = (await clementineVerses()).flatMap((v) => v.tokens.flatMap((t) => t.words.map((w) => w.lemma)));
      return new Set([...treebank, ...clementine].flatMap(lemmaSpellings).map(pack.fold));
    },
  }, process.argv.includes("--kaikki"), force);
}
