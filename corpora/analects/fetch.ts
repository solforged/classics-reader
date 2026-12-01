// Downloads the pinned Analects sources (sources.ts), checks every download's SHA-256 and leaves what the build reads
// in .cache/sources/analects: the Analects' documents from the treebank, Legge's Gutenberg text, two Unihan files and
// the Wiktionary entries for the treebank's headwords.
import { exists, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fetchKyotoDocs, reduceChineseEntry, type RawEntry } from "../../packs/lzh/build/fetch";
import { UNIHAN_SOURCES } from "../../packs/lzh/build/sources";
import { fetchPinned } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { ANALECTS_DOC, CACHE as FILES, KAIKKI, LEGGE, LEGGE_MIRRORS } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "analects");

/** Every string the treebank uses as a form or lemma, and every character in them. */
async function headwords(): Promise<Set<string>> {
  const words = new Set<string>();
  for (const line of (await Bun.file(join(CACHE, FILES.kyoto)).text()).split("\n")) {
    if (!line || line.startsWith("#")) continue;
    const [, form = "", lemma = ""] = line.split("\t");
    for (const word of [form, lemma]) {
      words.add(word);
      for (const char of word) words.add(char);
    }
  }
  return words;
}

/** Streams the 1.2 GB dump through the hash, keeping the entries of the treebank's headwords. */
async function fetchWiktionary(): Promise<void> {
  const [url, sha] = KAIKKI;
  const wanted = await headwords();
  const response = await fetch(url, { headers: { "User-Agent": "ClassicsReader/1.0 (analects; static parallel-text reader; build-time fetch)" } });
  if (!response.ok || !response.body) throw new Error(`${url}: HTTP ${response.status}`);
  const hasher = new Bun.CryptoHasher("sha256");
  const decoder = new TextDecoder();
  const kept: string[] = [];
  let lines = 0;
  let rest = "";
  const take = (line: string) => {
    if (!line) return;
    lines++;
    const entry = JSON.parse(line) as RawEntry;
    if (wanted.has(entry.word)) kept.push(reduceChineseEntry(entry));
  };
  for await (const chunk of response.body) {
    hasher.update(chunk);
    const parts = (rest + decoder.decode(chunk, { stream: true })).split("\n");
    rest = parts.pop()!;
    for (const line of parts) take(line);
  }
  take(rest + decoder.decode());
  const actual = hasher.digest("hex");
  if (actual !== sha) throw new Error(`${url}: SHA-256 ${actual}, expected ${sha}; kaikki.org publishes a new dump about weekly`);
  console.log(`Wiktionary dump: ${lines.toLocaleString()} entries, ${kept.length.toLocaleString()} for the treebank's headwords`);
  const text = kept.join("\n") + "\n";
  await mkdir(CACHE, { recursive: true });
  await Bun.write(join(CACHE, FILES.wiktionary), text);
  console.log(`fetched analects/${FILES.wiktionary} (${Buffer.byteLength(text).toLocaleString()} bytes)`);
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchKyotoDocs("analects", [{ dest: FILES.kyoto, matchDoc: (id) => ANALECTS_DOC.test(id), count: 20 }], force);
  await fetchPinned({
    reader: "analects",
    sources: { [FILES.legge]: LEGGE, ...UNIHAN_SOURCES },
    mirrors: { [FILES.legge]: LEGGE_MIRRORS },
  }, force);
  if (force || !await exists(join(CACHE, FILES.wiktionary))) await fetchWiktionary();
  else console.log(`cached  analects/${FILES.wiktionary}`);
}
