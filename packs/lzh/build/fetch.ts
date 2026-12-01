// Shared fetch helpers for Classical Chinese corpora: pinned Wikisource downloads, Unicode Unihan 18.0.0 extraction,
// and streaming/verifying a corpus-local Chinese Wiktionary extract from kaikki.org.
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { ROOT } from "../../../scripts/core/outputs";
import { zipMember } from "../../../scripts/core/zip";
import { fold } from "../spelling";

export const UNICODE_VERSION = "18.0.0";
export const UNIHAN: { url: string; sha: string; members: Readonly<Record<string, string>> } = {
  url: `https://www.unicode.org/Public/${UNICODE_VERSION}/ucd/Unihan.zip`,
  sha: "4c93ea9c1f636451729a840978f1667a53886af37ba854fdcce109721c63d43e",
  members: {
    "Unihan_Readings.txt": "9d39995b5de714e8ce93716ed5d15eaa0792d68e407cdf8a0add2893b8f4150b",
    "Unihan_Variants.txt": "4ccfd34b08ac7b9c14353f6668ba43e3796d85c4cdce7952b635be16015aafa2",
  },
};

export const KAIKKI_CHINESE_URL = "https://kaikki.org/dictionary/Chinese/kaikki.org-dictionary-Chinese.jsonl";
export const wikisourceRawUrl = (revid: number): string =>
  `https://zh.wikisource.org/w/index.php?oldid=${revid}&action=raw`;

export const sha256 = (bytes: Uint8Array | string): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

const userAgent = (reader: string) => `ClassicsReader/1.0 (${reader}; static parallel-text reader; build-time fetch)`;

export async function fetchPinnedFile(
  reader: string,
  cacheDir: string,
  rel: string,
  url: string,
  sha: string,
  force: boolean,
): Promise<void> {
  const dest = join(cacheDir, rel);
  if (!force && await exists(dest)) {
    console.log(`cached  ${reader}/${rel}`);
    return;
  }
  const response = await fetch(url, { headers: { "User-Agent": userAgent(reader) } });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const actual = sha256(bytes);
  if (actual !== sha) throw new Error(`${url}: SHA-256 ${actual}, expected ${sha}; the source changed upstream`);
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, bytes);
  console.log(`fetched ${reader}/${rel} (${bytes.length.toLocaleString()} bytes)`);
}

export async function fetchUnihanFiles(
  reader: string,
  cacheDir: string,
  readingsRel: string,
  variantsRel: string,
  force: boolean,
): Promise<void> {
  const rPath = join(cacheDir, readingsRel);
  const vPath = join(cacheDir, variantsRel);
  if (!force && await exists(rPath) && await exists(vPath)) {
    console.log(`cached  ${reader}/${readingsRel}`);
    console.log(`cached  ${reader}/${variantsRel}`);
    return;
  }
  const response = await fetch(UNIHAN.url, { headers: { "User-Agent": userAgent(reader) } });
  if (!response.ok) throw new Error(`${UNIHAN.url}: HTTP ${response.status}`);
  const zip = new Uint8Array(await response.arrayBuffer());
  const zipSha = sha256(zip);
  if (zipSha !== UNIHAN.sha) throw new Error(`${UNIHAN.url}: SHA-256 ${zipSha}, expected ${UNIHAN.sha}`);
  const names = { "Unihan_Readings.txt": readingsRel, "Unihan_Variants.txt": variantsRel } as const;
  for (const [member, sha] of Object.entries(UNIHAN.members)) {
    const bytes = zipMember(zip, member);
    const actual = sha256(bytes);
    if (actual !== sha) throw new Error(`${UNIHAN.url}: ${member} has SHA-256 ${actual}, expected ${sha}`);
    const dest = join(cacheDir, names[member as keyof typeof names]);
    await mkdir(dirname(dest), { recursive: true });
    await Bun.write(dest, bytes);
    console.log(`fetched ${reader}/${names[member as keyof typeof names]} (${bytes.length.toLocaleString()} bytes)`);
  }
}

interface RawSense { glosses?: string[]; tags?: string[]; raw_tags?: string[]; alt_of?: { word: string }[]; form_of?: { word: string }[] }
interface RawSound { zh_pron?: string; tags?: string[] }
interface RawEntry { word: string; pos: string; senses?: RawSense[]; sounds?: RawSound[] }

const PRONUNCIATIONS = new Set(["Pinyin", "Jyutping", "Middle-Chinese", "Old-Chinese"]);

function reduceChineseEntry(entry: RawEntry): string {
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
