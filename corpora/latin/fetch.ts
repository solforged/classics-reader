// Downloads and checks the pinned Latin sources. With --kaikki, refreshes the shared Wiktionary extract.
import { exists, rename } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { checkedExtract, extractWiktionary, formatExtract, WIKTIONARY, WIKTIONARY_SHA } from "../../packs/lat/build/wiktionary";
import { downloadToFile, fetchPinned } from "../../scripts/core/fetch";
import { COLLECTIONS } from "./collections";
import { CACHE } from "./common";
import { KAIKKI_URL, SOURCES } from "./sources";

const sha256 = (bytes: Uint8Array | string) => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const collections = COLLECTIONS.flatMap(({ id, sources }) => Object.entries(sources).map(([rel, source]) => [join(id, rel), source] as const));
  // Wikisource's API limits the rate of requests; fetchPinned waits as it says.
  await fetchPinned({ reader: "latin", sources: { ...SOURCES, ...Object.fromEntries(collections) }, verify: true }, force);

  if (process.argv.includes("--kaikki")) {
    const lemmas = new Set<string>();
    for (const { words } of COLLECTIONS) for (const { lemma } of await words()) lemmas.add(lemma);
    // kaikki republishes the dump weekly, so it is kept in the cache unpinned and only read to rewrite the extract.
    const dump = join(CACHE, "kaikki-la.jsonl");
    if (force || !await exists(dump)) await downloadToFile(dump, KAIKKI_URL, { reader: "latin" });
    const text = formatExtract(await extractWiktionary(dump, lemmas));
    if (!text.trim()) throw new Error("No Latin entries extracted; refusing to replace the shared extract");
    await Bun.write(`${WIKTIONARY}.${process.pid}.part`, gzipSync(text, { level: 9 }));
    await rename(`${WIKTIONARY}.${process.pid}.part`, WIKTIONARY);
    const sha = sha256(text);
    console.log(`wrote ${WIKTIONARY}; SHA-256 of JSONL: ${sha}`);
    if (sha !== WIKTIONARY_SHA) console.log("review the changed tables before updating WIKTIONARY_SHA in packs/lat/build/wiktionary.ts");
  } else {
    await checkedExtract();
    console.log("checked Latin sources and the Wiktionary extract");
  }
}
