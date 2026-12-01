// Fetch helpers for the Classical Chinese readers: the treebank's documents for a text, and the corpus's pinned Chinese
// Wiktionary extract, streamed from kaikki.org. Pinned downloads go through scripts/core/fetch.ts (fetchPinned) with the
// addresses of packs/lzh/build/sources.ts.
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { cacheDir, fetchPinned } from "../../../scripts/core/fetch";
import { ROOT } from "../../../scripts/core/outputs";
import { sha256 } from "../../../scripts/core/pins";
import { fold } from "../spelling";
import { KAIKKI_CHINESE_URL, KYOTO_FILES, kyotoUrl } from "./sources";

const userAgent = (reader: string) => `ClassicsReader/1.0 (${reader}; static parallel-text reader; build-time fetch)`;

/** The documents of a text in the treebank, and the cache file that keeps them. */
export interface KyotoExtract {
  /** Cache path of the file holding the documents, sorted by id. */
  dest: string;
  matchDoc: (id: string) => boolean;
  /** How many documents there must be. */
  count: number;
}

/** The treebank's files, as kept in a reader's cache for the extracts that are not cached yet. */
const KYOTO_DIR = "kyoto";

/**
 * Leaves each extract's documents of the treebank (UD_Classical_Chinese-Kyoto) in the reader's cache. The treebank's
 * files are downloaded, and kept in the cache, only when an extract is missing.
 */
export async function fetchKyotoDocs(reader: string, extracts: readonly KyotoExtract[], force: boolean): Promise<void> {
  const todo: KyotoExtract[] = [];
  for (const extract of extracts) {
    if (!force && await exists(join(cacheDir(reader), extract.dest))) console.log(`cached  ${reader}/${extract.dest}`);
    else todo.push(extract);
  }
  if (!todo.length) return;
  const sources = Object.entries(KYOTO_FILES).map(([file, sha]) => [join(KYOTO_DIR, file), [kyotoUrl(file), sha]] as const);
  await fetchPinned({ reader, sources: Object.fromEntries(sources) }, force);
  const docs = todo.map(() => new Map<string, string[]>());
  for (const [file] of Object.entries(KYOTO_FILES)) {
    if (file === "LICENSE.txt") continue;
    let current: string[] | undefined;
    for (const line of (await Bun.file(join(cacheDir(reader), KYOTO_DIR, file)).text()).split("\n")) {
      const id = /^# newdoc id = (\S+)$/u.exec(line)?.[1];
      if (id !== undefined) {
        const [at] = todo.flatMap((extract, i) => (extract.matchDoc(id) ? [i] : []));
        current = at === undefined ? undefined : [];
        if (current) {
          if (docs[at!]!.has(id)) throw new Error(`Treebank document ${id} occurs twice`);
          docs[at!]!.set(id, current);
        }
      }
      current?.push(line);
    }
  }
  for (const [i, extract] of todo.entries()) {
    const found = docs[i]!;
    if (found.size !== extract.count) throw new Error(`${reader}: found ${found.size} Kyoto documents for ${extract.dest}, expected ${extract.count}`);
    const ordered = [...found].sort(([a], [b]) => (a < b ? -1 : 1));
    const out = ordered.map(([, lines]) => lines.join("\n").replace(/\n+$/u, "")).join("\n\n") + "\n";
    const dest = join(cacheDir(reader), extract.dest);
    await mkdir(dirname(dest), { recursive: true });
    await Bun.write(dest, out);
    console.log(`fetched ${reader}/${extract.dest} (${Buffer.byteLength(out).toLocaleString()} bytes, ${ordered.length} docs)`);
  }
}

export interface RawSense { glosses?: string[]; tags?: string[]; raw_tags?: string[]; alt_of?: { word: string }[]; form_of?: { word: string }[] }
interface RawSound { zh_pron?: string; tags?: string[] }
export interface RawEntry { word: string; pos: string; senses?: RawSense[]; sounds?: RawSound[] }

const PRONUNCIATIONS = new Set(["Pinyin", "Jyutping", "Middle-Chinese", "Old-Chinese"]);

export function reduceChineseEntry(entry: RawEntry): string {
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

async function headwordsFromConllu(paths: readonly string[]): Promise<Set<string>> {
  const words = new Set<string>();
  for (const path of paths) {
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

/** Verifies or streams a corpus's pinned Chinese Wiktionary extract in packs/lzh/build/wiktionary.ts shape. */
export async function keepChineseWiktionary(opts: {
  reader: string;
  extractPath: string;
  sha: string;
  conlluPaths: readonly string[];
  rewrite: boolean;
}): Promise<void> {
  const relName = opts.extractPath.startsWith(ROOT) ? opts.extractPath.slice(ROOT.length + 1) : opts.extractPath;
  if (!opts.rewrite) {
    if (!await exists(opts.extractPath)) {
      throw new Error(`Missing ${relName}; run with --kaikki to generate it`);
    }
    const actual = sha256(await Bun.file(opts.extractPath).bytes());
    if (opts.sha && actual !== opts.sha) {
      throw new Error(`${relName}: SHA-256 ${actual}, expected ${opts.sha}`);
    }
    console.log(`checked ${relName}`);
    return;
  }
  const wanted = await headwordsFromConllu(opts.conlluPaths);
  const response = await fetch(KAIKKI_CHINESE_URL, { headers: { "User-Agent": userAgent(opts.reader) } });
  if (!response.ok || !response.body) throw new Error(`${KAIKKI_CHINESE_URL}: HTTP ${response.status}`);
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
    kept.push(reduceChineseEntry(JSON.parse(line) as RawEntry));
  };
  for await (const chunk of response.body) {
    const parts = (rest + decoder.decode(chunk, { stream: true })).split("\n");
    rest = parts.pop()!;
    for (const line of parts) take(line);
  }
  take(rest + decoder.decode());
  await mkdir(dirname(opts.extractPath), { recursive: true });
  const text = kept.join("\n") + "\n";
  await Bun.write(opts.extractPath, text);
  const actual = sha256(text);
  console.log(`wrote ${relName} (${kept.length.toLocaleString()} / ${lines.toLocaleString()} entries, ${Buffer.byteLength(text).toLocaleString()} bytes), SHA-256 ${actual}`);
  if (actual !== opts.sha) console.log(`update WIKTIONARY_SHA in corpora/${opts.reader}/sources.ts`);
}
