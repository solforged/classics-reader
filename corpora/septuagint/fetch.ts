// Downloads the Septuagint edition's pinned sources (sources.ts) into .cache/sources/septuagint, and the dictionaries it
// shares with the Ancient Greek reader into that reader's cache, .cache/sources/greek. Checks the Wiktionary extract
// kept in data/; with --kaikki, rewrites it for the lemmas of the text from kaikki.org's Ancient Greek dump in the
// Ancient Greek reader's cache, streaming the dump there first if it is missing.
import { exists, mkdir, rename } from "node:fs/promises";
import { join } from "node:path";
import { extractWiktionary, formatExtract } from "../../packs/grc/build/wiktionary";
import { cacheDir, fetchPinned } from "../../scripts/core/fetch";
import { fixWord } from "./annotation";
import { BOOKS } from "./books";
import { readLxxMorph } from "./lib/lxxmorph";
import { DICTIONARIES, KAIKKI_URL, lxxMorphFile, SOURCES, WIKTIONARY_SHA } from "./sources";

export const CACHE = cacheDir("septuagint");
/** The Ancient Greek reader's cache, which holds the dictionaries and the Wiktionary dump. */
export const GREEK_CACHE = cacheDir("greek");

/** The Wiktionary extract kept in the repository, gzipped; WIKTIONARY_SHA pins its text. */
export const WIKTIONARY = join(import.meta.dir, "data", "wiktionary.jsonl.gz");
export const readWiktionary = async (): Promise<string> =>
  new TextDecoder().decode(Bun.gunzipSync(await Bun.file(WIKTIONARY).bytes()));

const sha256 = (text: string): string => new Bun.CryptoHasher("sha256").update(text).digest("hex");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchPinned({ reader: "septuagint", sources: SOURCES }, force);
  await fetchPinned({ reader: "greek", sources: DICTIONARIES }, force);
  if (process.argv.includes("--kaikki")) {
    const dump = join(GREEK_CACHE, "kaikki-grc.jsonl");
    if (force || !await exists(dump)) {
      const response = await fetch(KAIKKI_URL, { headers: { "User-Agent": "ClassicsReader/1.0 (septuagint; build-time fetch)" } });
      if (!response.ok || !response.body) throw new Error(`${KAIKKI_URL}: HTTP ${response.status}`);
      await mkdir(GREEK_CACHE, { recursive: true });
      await Bun.write(`${dump}.part`, response);
      await rename(`${dump}.part`, dump);
      console.log(`fetched greek/kaikki-grc.jsonl (${Bun.file(dump).size.toLocaleString()} bytes)`);
    }
    const lemmas = new Set<string>();
    for (const book of BOOKS) {
      for (const verse of readLxxMorph(await Bun.file(join(CACHE, lxxMorphFile(book.file))).text(), book.file)) {
        for (const word of verse.words) lemmas.add(fixWord(book.file, verse.ref, word).lemma);
      }
    }
    const text = formatExtract(await extractWiktionary(dump, lemmas));
    const gzip = Bun.gzipSync(new TextEncoder().encode(text), { level: 9 });
    await mkdir(join(import.meta.dir, "data"), { recursive: true });
    await Bun.write(WIKTIONARY, gzip);
    const sha = sha256(text);
    console.log(`wrote corpora/septuagint/data/wiktionary.jsonl.gz (${Buffer.byteLength(text).toLocaleString()} bytes, ` +
      `${gzip.length.toLocaleString()} gzipped), SHA-256 of the text ${sha}`);
    if (sha !== WIKTIONARY_SHA) console.log("the extract changed: set WIKTIONARY_SHA in corpora/septuagint/sources.ts");
  } else {
    const actual = sha256(await readWiktionary());
    if (actual !== WIKTIONARY_SHA) throw new Error(`corpora/septuagint/data/wiktionary.jsonl.gz: SHA-256 ${actual}, expected ${WIKTIONARY_SHA}`);
    console.log("checked septuagint/data/wiktionary.jsonl.gz");
  }
}
