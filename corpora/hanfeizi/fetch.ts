// Downloads the pinned Han Feizi sources (sources.ts), verifies every SHA-256, and leaves the raw Chinese Wikisource
// revisions and Unihan files under .cache/sources/hanfeizi. Also checks the vendored Wiktionary extract in
// corpora/hanfeizi/data/wiktionary.jsonl (or rewrites it from kaikki.org with --kaikki).
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { ROOT } from "../../scripts/core/outputs";
import { zipMember } from "../../scripts/core/zip";
import { fold } from "../../packs/lzh/spelling";
import { CACHE as FILES, CHAPTERS, KAIKKI_URL, UNIHAN, WIKTIONARY_SHA, wikisourceUrl } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "hanfeizi");
export const DATA = join(ROOT, "corpora", "hanfeizi", "data");
const WIKTIONARY_PATH = join(DATA, "wiktionary.jsonl");

const HEADERS = { "User-Agent": "ClassicsReader/1.0 (hanfeizi; static parallel-text reader; build-time fetch)" };
const sha256 = (bytes: Uint8Array | string): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

async function download(url: string, sha: string): Promise<Uint8Array> {
  const response = await fetch(url, { headers: HEADERS });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const actual = sha256(bytes);
  if (actual !== sha) throw new Error(`${url}: SHA-256 ${actual}, expected ${sha}; the source changed upstream`);
  return bytes;
}

async function save(rel: string, content: Uint8Array | string): Promise<void> {
  const dest = join(CACHE, rel);
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, content);
  const size = typeof content === "string" ? Buffer.byteLength(content) : content.length;
  console.log(`fetched hanfeizi/${rel} (${size.toLocaleString()} bytes)`);
}

async function cached(rel: string): Promise<boolean> {
  const hit = await exists(join(CACHE, rel));
  if (hit) console.log(`cached  hanfeizi/${rel}`);
  return hit;
}

async function fetchChapters(force: boolean): Promise<void> {
  for (const ch of CHAPTERS) {
    const rel = FILES.chapter(ch.slug);
    if (!force && await cached(rel)) continue;
    const bytes = await download(wikisourceUrl(ch.revid), ch.sha);
    await save(rel, bytes);
  }
}

async function fetchUnihan(force: boolean): Promise<void> {
  if (!force && await exists(join(CACHE, FILES.readings)) && await exists(join(CACHE, FILES.variants))) {
    console.log(`cached  hanfeizi/${FILES.readings}`);
    console.log(`cached  hanfeizi/${FILES.variants}`);
    return;
  }
  const zip = await download(UNIHAN.url, UNIHAN.sha);
  const names = { "Unihan_Readings.txt": FILES.readings, "Unihan_Variants.txt": FILES.variants } as const;
  for (const [member, sha] of Object.entries(UNIHAN.members)) {
    const bytes = zipMember(zip, member);
    const actual = sha256(bytes);
    if (actual !== sha) throw new Error(`${UNIHAN.url}: ${member} has SHA-256 ${actual}, expected ${sha}`);
    await save(names[member as keyof typeof names], bytes);
  }
}

/** Collects every folded form, lemma, and single Han character occurring in the corpus's CoNLL-U files. */
async function headwords(): Promise<Set<string>> {
  const words = new Set<string>();
  for (const ch of CHAPTERS) {
    const path = join(DATA, "conllu", `${ch.slug}.conllu`);
    if (!await exists(path)) throw new Error(`Missing ${path}; run tag.py before --kaikki`);
    for (const line of (await Bun.file(path).text()).split("\n")) {
      if (!line || line.startsWith("#")) continue;
      const [, form = "", lemma = ""] = line.split("\t");
      for (const word of [form, lemma, fold(form), fold(lemma)]) {
        if (!word || word === "_") continue;
        words.add(word);
        for (const char of word) words.add(char);
      }
    }
  }
  return words;
}

interface RawSense { glosses?: string[]; tags?: string[]; raw_tags?: string[]; alt_of?: { word: string }[]; form_of?: { word: string }[] }
interface RawSound { zh_pron?: string; tags?: string[] }
interface RawEntry { word: string; pos: string; senses?: RawSense[]; sounds?: RawSound[] }

const PRONUNCIATIONS = new Set(["Pinyin", "Jyutping", "Middle-Chinese", "Old-Chinese"]);

/** Same reduced Chinese Wiktionary shape that packs/lzh/build/wiktionary.ts reads. */
function reduce(entry: RawEntry): string {
  return JSON.stringify({
    word: entry.word,
    pos: entry.pos,
    senses: (entry.senses ?? []).map((sense) => ({
      ...(sense.glosses?.length ? { glosses: sense.glosses } : {}),
      ...(sense.tags?.length ? { tags: sense.tags } : {}),
      ...(sense.raw_tags?.length ? { raw_tags: sense.raw_tags } : {}),
      ...(sense.alt_of?.length ? { alt_of: sense.alt_of.map((a) => a.word) } : {}),
      ...(sense.form_of?.length ? { form_of: sense.form_of.map((a) => a.word) } : {}),
    })),
    sounds: (entry.sounds ?? [])
      .filter((sound) => sound.zh_pron && sound.tags?.some((tag) => PRONUNCIATIONS.has(tag)))
      .map((sound) => ({ zh_pron: sound.zh_pron, tags: sound.tags })),
  });
}

async function keepWiktionary(rewrite: boolean): Promise<void> {
  if (!rewrite) {
    if (!await exists(WIKTIONARY_PATH)) {
      throw new Error(`Missing corpora/hanfeizi/data/wiktionary.jsonl; run with --kaikki to generate it`);
    }
    const actual = sha256(await Bun.file(WIKTIONARY_PATH).bytes());
    if (WIKTIONARY_SHA && actual !== WIKTIONARY_SHA) {
      throw new Error(`corpora/hanfeizi/data/wiktionary.jsonl: SHA-256 ${actual}, expected ${WIKTIONARY_SHA}`);
    }
    console.log(`checked corpora/hanfeizi/data/wiktionary.jsonl`);
    return;
  }
  const wanted = await headwords();
  const response = await fetch(KAIKKI_URL, { headers: HEADERS });
  if (!response.ok || !response.body) throw new Error(`${KAIKKI_URL}: HTTP ${response.status}`);
  const decoder = new TextDecoder();
  const kept: string[] = [];
  let lines = 0;
  let rest = "";
  const take = (line: string) => {
    if (!line) return;
    lines++;
    const match = /"word": "((?:[^"\\]|\\.)*)"/u.exec(line);
    if (!match) return;
    const word = JSON.parse(`"${match[1]}"`) as string;
    if (!wanted.has(word) && !wanted.has(fold(word))) return;
    kept.push(reduce(JSON.parse(line) as RawEntry));
  };
  for await (const chunk of response.body) {
    const parts = (rest + decoder.decode(chunk, { stream: true })).split("\n");
    rest = parts.pop()!;
    for (const line of parts) take(line);
  }
  take(rest + decoder.decode());
  await mkdir(DATA, { recursive: true });
  const text = kept.join("\n") + "\n";
  await Bun.write(WIKTIONARY_PATH, text);
  const sha = sha256(text);
  console.log(`wrote corpora/hanfeizi/data/wiktionary.jsonl (${kept.length.toLocaleString()} / ${lines.toLocaleString()} entries, ${Buffer.byteLength(text).toLocaleString()} bytes), SHA-256 ${sha}`);
  if (sha !== WIKTIONARY_SHA) console.log(`update WIKTIONARY_SHA in corpora/hanfeizi/sources.ts`);
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchChapters(force);
  await fetchUnihan(force);
  if (!skipWikt) await keepWiktionary(kaikki);
}
