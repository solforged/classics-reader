// The three readers fetch their own pinned sources. Only --kaikki needs their combined lemma list and the live dump.
import { exists, mkdir, rename } from "node:fs/promises";
import { dirname, join } from "node:path";
import { gzipSync } from "node:zlib";
import { laslaWords } from "../packs/lat/build/lasla";
import { checkedExtract, extractWiktionary, formatExtract, WIKTIONARY, WIKTIONARY_SHA } from "../packs/lat/build/wiktionary";
import { ROOT } from "./core/outputs";
import * as aeneid from "../corpora/aeneid/sources";
import * as cicero from "../corpora/cicero/sources";
import * as horace from "../corpora/horace/sources";

const sources = { aeneid: aeneid.SOURCES, horace: horace.SOURCES, cicero: cicero.SOURCES };
type Reader = keyof typeof sources;
export const cacheFor = (id: Reader) => join(ROOT, ".cache", "sources", id);
const headers = { "User-Agent": "ClassicsReader/1.0 (Latin; build-time fetch)" };
const sha256 = (bytes: Uint8Array | string) => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

async function get(reader: Reader, rel: string, force: boolean): Promise<void> {
  const [url, sha] = sources[reader][rel]!;
  const dest = join(cacheFor(reader), rel);
  if (!force && await exists(dest)) {
    const actual = sha256(await Bun.file(dest).bytes());
    if (actual !== sha) throw new Error(`${dest}: SHA-256 ${actual}, expected ${sha}; fetch with --force to replace it`);
    return;
  }
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const actual = sha256(bytes);
  if (actual !== sha) throw new Error(`${url}: SHA-256 ${actual}, expected ${sha}; the source changed upstream`);
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, bytes);
  console.log(`fetched ${reader}/${rel} (${bytes.length.toLocaleString()} bytes)`);
}

export async function fetchLatin(reader: Reader): Promise<void> {
  const force = process.argv.includes("--force");
  for (const rel of Object.keys(sources[reader])) await get(reader, rel, force);
  if (!process.argv.includes("--kaikki")) {
    await checkedExtract();
    console.log(`checked ${reader} sources and the shared Latin Wiktionary extract`);
    return;
  }

  // Aeneid I is the reader's text. Books II–XII supply lookup statistics, not additional Wiktionary tables.
  const files = {
    aeneid: [aeneid.laslaFile(1)],
    horace: Array.from({ length: horace.BOOKS }, (_, i) => horace.laslaFile(i + 1)),
    cicero: cicero.WORKS.map(cicero.laslaFile),
  };
  const lemmas = new Set<string>();
  for (const id of Object.keys(files) as Reader[]) {
    for (const rel of files[id]) {
      if (id !== reader) await get(id, rel, force);
      for (const word of laslaWords(await Bun.file(join(cacheFor(id), rel)).text())) lemmas.add(word.lemma);
    }
  }
  const dump = join(ROOT, ".cache", "sources", "latin", "kaikki-la.jsonl");
  if (force || !await exists(dump)) {
    const url = "https://kaikki.org/dictionary/Latin/kaikki.org-dictionary-Latin.jsonl";
    const response = await fetch(url, { headers });
    if (!response.ok || !response.body) throw new Error(`${url}: HTTP ${response.status}`);
    await mkdir(dirname(dump), { recursive: true });
    await Bun.write(`${dump}.${process.pid}.part`, response);
    await rename(`${dump}.${process.pid}.part`, dump);
  }
  const text = formatExtract(await extractWiktionary(dump, lemmas));
  if (!text.trim()) throw new Error("No Latin entries extracted; refusing to replace the shared extract");
  await Bun.write(`${WIKTIONARY}.${process.pid}.part`, gzipSync(text, { level: 9 }));
  await rename(`${WIKTIONARY}.${process.pid}.part`, WIKTIONARY);
  const sha = sha256(text);
  console.log(`wrote ${WIKTIONARY}; SHA-256 of JSONL: ${sha}`);
  if (sha !== WIKTIONARY_SHA) console.log("review the changed tables before updating WIKTIONARY_SHA in packs/lat/build/wiktionary.ts");
}
