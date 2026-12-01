// Downloads the pinned Dante sources (sources.ts), checks every download's SHA-256 and leaves what the build reads in
// .cache/sources/dante: the treebank's sentences in reading order, the two Gutenberg texts, Toynbee's OCR text and
// the Wiktionary entries the treebank's lemmas need.
import { exists, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { cacheDir, download, fetchPinned, stream } from "../../scripts/core/fetch";
import { looseKey } from "../../packs/ita/spelling";
import { type RawEntry, redirects, reduceEntry, type WiktEntry } from "../../packs/ita/build/wiktionary";
import { DERIVED, FILES, KAIKKI, MIRRORS, UD_FILES, udUrl } from "./sources";

export const CACHE = cacheDir("dante");

async function save(rel: string, content: Uint8Array | string): Promise<void> {
  await mkdir(CACHE, { recursive: true });
  await Bun.write(join(CACHE, rel), content);
  console.log(`fetched dante/${rel} (${(typeof content === "string" ? Buffer.byteLength(content) : content.length).toLocaleString()} bytes)`);
}

const cached = async (rel: string): Promise<boolean> => {
  const hit = await exists(join(CACHE, rel));
  if (hit) console.log(`cached  dante/${rel}`);
  return hit;
};

const CANTICHE = ["Inferno", "Purgatorio", "Paradiso"];
const SENT_ID = /^# sent_id = OldItalian_Dante_(Inferno|Purgatorio|Paradiso)-(\d+)$/mu;

/** The sentences of the three treebank files in reading order, which their ids give. */
async function fetchTreebank(): Promise<void> {
  const sentences: { cantica: number; n: number; text: string }[] = [];
  for (const [file, sha] of Object.entries(UD_FILES)) {
    const bytes = await download(udUrl(file), { reader: "dante", sha });
    if (file === "LICENSE.txt") continue;
    for (const block of new TextDecoder().decode(bytes).split(/\n{2,}/u)) {
      if (!block.trim()) continue;
      const id = SENT_ID.exec(block);
      if (!id) throw new Error(`${file}: sentence without a Commedia sent_id: ${block.slice(0, 80)}`);
      sentences.push({ cantica: CANTICHE.indexOf(id[1]!), n: Number(id[2]), text: block.trim() });
    }
  }
  sentences.sort((a, b) => a.cantica - b.cantica || a.n - b.n);
  for (let i = 1; i < sentences.length; i++) {
    const [a, b] = [sentences[i - 1]!, sentences[i]!];
    if (a.cantica === b.cantica && a.n === b.n) throw new Error(`Sentence ${CANTICHE[a.cantica]}-${a.n} occurs twice`);
  }
  await save(DERIVED.treebank, sentences.map((s) => s.text).join("\n\n") + "\n");
}

/** Every lemma of the treebank, as looseKey() gives it, and a verb's pronominal infinitive (accorgere: accorgersi). */
async function lemmaKeys(): Promise<Set<string>> {
  const keys = new Set<string>();
  for (const line of (await Bun.file(join(CACHE, DERIVED.treebank)).text()).split("\n")) {
    if (!line || line.startsWith("#")) continue;
    const lemma = line.split("\t")[2] ?? "_";
    if (lemma === "_") continue;
    keys.add(looseKey(lemma));
    if (/[aei]re$/u.test(lemma)) keys.add(looseKey(`${lemma.slice(0, -1)}si`));
  }
  return keys;
}

/**
 * Streams the dump through the hash. Keeps the entries whose headword has a treebank lemma's loose key, and the
 * entries those name as their standard or base form (two steps: lagrima → lacrima), which the build follows.
 */
async function fetchWiktionary(): Promise<void> {
  const [url, sha] = KAIKKI;
  const wanted = await lemmaKeys();
  const decoder = new TextDecoder();
  const kept = new Map<string, WiktEntry[]>();
  /** Every entry by headword, reduced, for the redirect targets. */
  const all = new Map<string, WiktEntry[]>();
  let lines = 0;
  let rest = "";
  const take = (line: string) => {
    if (!line) return;
    lines++;
    const entry = JSON.parse(line) as RawEntry;
    const reduced = reduceEntry(entry);
    (all.get(entry.word) ?? all.set(entry.word, []).get(entry.word)!).push(reduced);
    if (wanted.has(looseKey(entry.word))) (kept.get(entry.word) ?? kept.set(entry.word, []).get(entry.word)!).push(reduced);
  };
  for await (const chunk of stream(url, { reader: "dante", sha })) {
    const parts = (rest + decoder.decode(chunk, { stream: true })).split("\n");
    rest = parts.pop()!;
    for (const line of parts) take(line);
  }
  take(rest + decoder.decode());
  let added = 0;
  for (let step = 0; step < 2; step++) {
    const next = new Set<string>();
    for (const entries of kept.values()) {
      for (const entry of entries) for (const word of redirects(entry)) if (!kept.has(word)) next.add(word);
    }
    for (const word of next) {
      const entries = all.get(word);
      if (!entries) continue;
      kept.set(word, entries);
      added++;
    }
  }
  const out = [...kept.values()].flat();
  console.log(`Wiktionary dump: ${lines.toLocaleString()} entries, ${out.length.toLocaleString()} kept (${added} headwords as redirect targets)`);
  await save(DERIVED.wiktionary, out.map((entry) => JSON.stringify(entry)).join("\n") + "\n");
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  if (force || !await cached(DERIVED.treebank)) await fetchTreebank();
  await fetchPinned({ reader: "dante", sources: FILES, mirrors: MIRRORS }, force);
  if (force || !await cached(DERIVED.wiktionary)) await fetchWiktionary();
}
