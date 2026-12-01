// Shared helpers for Kyoto University Treebank (UD_Classical_Chinese-Kyoto) corpora:
// Mencius (KR1h0001), Great Learning (KR1d0052_043), Doctrine of the Mean (KR1d0052_032),
// and Stratagems of the Warring States (KR2e0003).
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { DictHit } from "../../../src/lib/dict";
import { parseMorph } from "../../../src/lib/morph";
import type { AnalysisTable } from "../../../scripts/core/analyses";
import type { Piece } from "../../../scripts/core/types";
import { KYOTO_FILES, kyotoUrl } from "../../../corpora/analects/sources";
import { dictionaryRecord, firstPinyin, type LemmaUse, type Lookups } from "./dictionary";
import { sha256 } from "./fetch";
import { kyotoMorph } from "./morph";
import { describeMorph, glossText } from "../morph";
import { fold } from "../spelling";

const HAN = /\p{Script=Han}/u;

export const enWikisourceRawUrl = (revid: number): string =>
  `https://en.wikisource.org/w/index.php?oldid=${revid}&action=raw`;

export interface KyotoWord {
  form: string;
  lemma: string;
  upos: string;
  xpos: string;
  feats: Record<string, string>;
  gloss: string;
}

export interface KyotoSentence {
  id: string;
  text: string;
  tokens: KyotoWord[];
}

export interface KyotoDoc {
  id: string;
  title?: KyotoSentence;
  sentences: KyotoSentence[];
  /** All body tokens (excluding title sentence and any stray PUNCT tokens). */
  tokens: KyotoWord[];
}

/** Downloads pinned UD_Classical_Chinese-Kyoto files, checks SHA-256s, and caches matching documents sorted by ID. */
export async function fetchKyotoDocs(opts: {
  reader: string;
  cacheDir: string;
  destRel: string;
  matchDoc: (id: string) => boolean;
  expectedCount?: number;
  force: boolean;
}): Promise<void> {
  const dest = join(opts.cacheDir, opts.destRel);
  if (!opts.force && await exists(dest)) {
    console.log(`cached  ${opts.reader}/${opts.destRel}`);
    return;
  }
  const docs = new Map<string, string[]>();
  const headers = { "User-Agent": `ClassicsReader/1.0 (${opts.reader}; build-time fetch)` };
  for (const [file, sha] of Object.entries(KYOTO_FILES)) {
    const url = kyotoUrl(file);
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    const actual = sha256(bytes);
    if (actual !== sha) throw new Error(`${url}: SHA-256 ${actual}, expected ${sha}`);
    if (file === "LICENSE.txt") continue;
    let current: string[] | undefined;
    for (const line of new TextDecoder().decode(bytes).split("\n")) {
      const id = /^# newdoc id = (\S+)$/u.exec(line)?.[1];
      if (id !== undefined) {
        current = opts.matchDoc(id) ? [] : undefined;
        if (current) {
          if (docs.has(id)) throw new Error(`Treebank document ${id} occurs twice`);
          docs.set(id, current);
        }
      }
      current?.push(line);
    }
  }
  if (opts.expectedCount !== undefined && docs.size !== opts.expectedCount) {
    throw new Error(`${opts.reader}: found ${docs.size} Kyoto documents, expected ${opts.expectedCount}`);
  }
  const ordered = [...docs].sort(([a], [b]) => (a < b ? -1 : 1));
  const out = ordered.map(([, lines]) => lines.join("\n").replace(/\n+$/u, "")).join("\n\n") + "\n";
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, out);
  console.log(`fetched ${opts.reader}/${opts.destRel} (${Buffer.byteLength(out).toLocaleString()} bytes, ${ordered.length} docs)`);
}

const parsePairs = (field: string): Record<string, string> => {
  const out: Record<string, string> = {};
  if (!field || field === "_") return out;
  for (const pair of field.split("|")) {
    const eq = pair.indexOf("=");
    if (eq < 1) throw new Error(`Malformed key=value pair "${pair}"`);
    out[pair.slice(0, eq)] = pair.slice(eq + 1);
  }
  return out;
};

/** Parses one or more documents extracted from UD_Classical_Chinese-Kyoto. */
export function parseKyotoDocs(source: string): KyotoDoc[] {
  const docs: KyotoDoc[] = [];
  let sent: KyotoSentence | undefined;
  let declared = "";

  const closeSent = () => {
    if (!sent) return;
    sent.text = sent.tokens.map((t) => t.form).join("");
    // Allow rare stray PUNCT tokens we skipped during parsing.
    const declaredHan = [...declared].filter((c) => HAN.test(c)).join("");
    if (sent.text !== declared && sent.text !== declaredHan) {
      throw new Error(`${sent.id}: tokens read "${sent.text}", # text says "${declared}"`);
    }
    sent = undefined;
  };

  for (const line of source.split("\n")) {
    if (!line) {
      closeSent();
      continue;
    }
    if (line.startsWith("#")) {
      const m = /^# (\S+(?: \S+)*?) = (.*)$/u.exec(line);
      if (!m) throw new Error(`Unexpected Kyoto comment: ${line}`);
      const [, key, value] = m as unknown as [string, string, string];
      if (key === "newdoc id") {
        closeSent();
        docs.push({ id: value, sentences: [], tokens: [] });
      } else if (key === "sent_id") {
        closeSent();
        const cur = docs.at(-1);
        if (!cur) throw new Error(`Sentence ${value} before # newdoc id`);
        sent = { id: value, text: "", tokens: [] };
        if (value.endsWith("_title")) cur.title = sent;
        else cur.sentences.push(sent);
      } else if (key === "text") {
        declared = value;
      }
      continue;
    }
    if (!sent) throw new Error(`Token line outside sentence: ${line}`);
    const cols = line.split("\t");
    if (cols.length !== 10) throw new Error(`${sent.id}: expected 10 columns, got ${cols.length}`);
    const [, form, lemma, upos, xpos, featsStr, , , , misc] = cols as unknown as [string, string, string, string, string, string, string, string, string, string];
    if (upos === "PUNCT") continue;
    const extra = parsePairs(misc);
    const gloss = extra.Gloss ?? "";
    const tok: KyotoWord = { form, lemma, upos, xpos, feats: parsePairs(featsStr), gloss };
    sent.tokens.push(tok);
    if (!sent.id.endsWith("_title")) docs.at(-1)!.tokens.push(tok);
  }
  closeSent();
  return docs;
}

export interface LeggePair {
  zh: string;
  en: string[];
}

/**
 * Parses James Legge's bilingual Wikisource pages (The Great Learning, Doctrine of the Mean, Works of Mencius):
 * alternating {{lang|zh|…}} Chinese paragraphs and Legge's English prose, dropping page chrome and the title pair.
 */
export function parseLeggeWikisource(raw: string, label: string): LeggePair[] {
  const body = raw
    .replace(/\{\{header[\s\S]*?\n\}\}/u, "")
    .replace(/\{\{translation license[\s\S]*?\}\}\s*\}\}/gu, "")
    .replace(/\{\{translation license[\s\S]*?\}\}/gu, "")
    .replace(/\{\{DEFAULTSORT:[^}]*\}\}/gu, "")
    .replace(/\{\{footer[^}]*\}\}/gu, "")
    .replace(/\[\[Category:[^\]]+\]\]/gu, "")
    .trim();

  const blocks = body.split(/\n\s*\n/u).map((b) => b.trim()).filter(Boolean);
  const pairs: LeggePair[] = [];
  for (const b of blocks) {
    const m = /^\{\{lang\|zh\|([\s\S]+)\}\}$/u.exec(b);
    if (m) {
      pairs.push({ zh: m[1]!.replace(/'''/gu, "").replace(/\s+/gu, "").trim(), en: [] });
    } else if (pairs.length) {
      const cleaned = b
        .replace(/'''([^']+)'''/gu, "$1")
        .replace(/''([^']+)''/gu, "$1")
        .replace(/\s+/gu, " ")
        .trim();
      if (cleaned) pairs.at(-1)!.en.push(cleaned);
    }
  }
  if (pairs.length < 2) throw new Error(`${label}: expected at least 2 zh/en blocks, got ${pairs.length}`);
  // First block is always the book/treatise title (e.g. 大學 / 梁惠王上).
  const content = pairs.slice(1);
  for (const [i, pair] of content.entries()) {
    if (!pair.en.length) throw new Error(`${label} block ${i + 1}: missing English translation`);
  }
  return content;
}

export interface AlignedBlock {
  tokens: KyotoWord[];
  /** Punctuation appearing immediately before token index i within this block. */
  punctBefore: Map<number, string>;
  /** Punctuation appearing immediately after token index i within this block. */
  punctAfter: Map<number, string>;
}

export interface AlignResult {
  blocks: AlignedBlock[];
  same: number;
  diffs: number;
  kyotoChars: number;
  punctChars: number;
}

/**
 * Aligns Kyoto UD body tokens to punctuated Chinese blocks via banded Levenshtein DP.
 * Guarantees every Kyoto token appears exactly once in order, assigns each token to its matching block,
 * and carries over punctuation marks from the punctuated edition onto the corresponding token boundaries.
 */
export function alignKyotoToPunctuated(
  tokens: readonly KyotoWord[],
  punctuatedBlocks: readonly string[],
  label: string,
): AlignResult {
  const kChars: string[] = [];
  const kTokIdx: number[] = [];
  for (let ti = 0; ti < tokens.length; ti++) {
    for (const ch of [...tokens[ti]!.form]) {
      kChars.push(fold(ch));
      kTokIdx.push(ti);
    }
  }

  const pChars: string[] = [];
  const pBlock: number[] = [];
  const pBefore: string[] = [];
  const pAfter: string[] = [];
  for (let bi = 0; bi < punctuatedBlocks.length; bi++) {
    const chars = [...punctuatedBlocks[bi]!];
    let pending = "";
    for (const ch of chars) {
      if (HAN.test(ch)) {
        pChars.push(fold(ch));
        pBlock.push(bi);
        pBefore.push(pending);
        pAfter.push("");
        pending = "";
      } else if (!/\s/u.test(ch)) {
        // Attach opening quotes/brackets to the following char; closing/stopping marks to the previous char.
        if (ch === "「" || ch === "『" || ch === "《" || ch === "（") {
          pending += ch;
        } else if (pAfter.length > 0 && pBlock[pAfter.length - 1] === bi) {
          pAfter[pAfter.length - 1] += ch;
        } else {
          pending += ch;
        }
      }
    }
    if (pending && pAfter.length > 0 && pBlock[pAfter.length - 1] === bi) {
      pAfter[pAfter.length - 1] += pending;
    }
  }

  const n = kChars.length;
  const m = pChars.length;
  const band = Math.max(120, Math.abs(n - m) + 60);
  const INF = 1e9;
  const stride = 2 * band + 1;
  // Backpointer grid: 0 = diag (match/sub), 1 = up (kyoto-only), 2 = left (punct-only)
  const bp = new Uint8Array((n + 1) * stride);
  let prev = new Int32Array(stride).fill(INF);
  let curr = new Int32Array(stride).fill(INF);
  for (let j = 0; j <= Math.min(m, band); j++) {
    prev[j + band] = j;
    bp[j + band] = 2;
  }

  for (let i = 1; i <= n; i++) {
    curr.fill(INF);
    const jLo = Math.max(0, i - band);
    const jHi = Math.min(m, i + band);
    const rowOff = i * stride;
    for (let j = jLo; j <= jHi; j++) {
      const idx = j - i + band;
      let best = INF;
      let dir = 0;
      if (j > 0) {
        const cost = kChars[i - 1] === pChars[j - 1] ? 0 : 1;
        const diag = prev[idx]! + cost;
        best = diag;
        dir = 0;
      }
      if (idx + 1 < stride) {
        const up = prev[idx + 1]! + 1;
        if (up < best) { best = up; dir = 1; }
      }
      if (j > 0 && idx - 1 >= 0) {
        const left = curr[idx - 1]! + 1;
        if (left < best) { best = left; dir = 2; }
      }
      curr[idx] = best;
      bp[rowOff + idx] = dir;
    }
    [prev, curr] = [curr, prev];
  }

  const dist = prev[m - n + band]!;
  const sim = 1 - dist / Math.max(1, n, m);
  if (sim < 0.94) {
    throw new Error(`${label}: Kyoto vs punctuated text similarity ${(sim * 100).toFixed(1)}% is below 94% (n=${n}, m=${m}, dist=${dist})`);
  }

  // Backtrace
  const charBlock = new Int32Array(n).fill(-1);
  const charBefore: string[] = Array.from({ length: n }, () => "");
  const charAfter: string[] = Array.from({ length: n }, () => "");
  let i = n;
  let j = m;
  let same = 0;
  while (i > 0 || j > 0) {
    const dir = bp[i * stride + (j - i + band)]!;
    if (i > 0 && j > 0 && dir === 0) {
      if (kChars[i - 1] === pChars[j - 1]) same++;
      charBlock[i - 1] = pBlock[j - 1]!;
      charBefore[i - 1] = pBefore[j - 1]! + charBefore[i - 1]!;
      charAfter[i - 1] = charAfter[i - 1]! + pAfter[j - 1]!;
      i--;
      j--;
    } else if (i > 0 && (j === 0 || dir === 1)) {
      i--;
    } else {
      // Punct-only char: carry its punctuation to adjacent Kyoto char so marks are not lost.
      if (i > 0) charAfter[i - 1] = pAfter[j - 1]! + charAfter[i - 1]!;
      else if (n > 0) charBefore[0] = pBefore[j - 1]! + charBefore[0]!;
      j--;
    }
  }

  // Fill any Kyoto-only chars with nearest previous (or next) block monotonically.
  let lastB = 0;
  for (let k = 0; k < n; k++) {
    if (charBlock[k]! < 0) charBlock[k] = lastB;
    else {
      if (charBlock[k]! < lastB) charBlock[k] = lastB;
      lastB = charBlock[k]!;
    }
  }

  const blocks: AlignedBlock[] = punctuatedBlocks.map(() => ({
    tokens: [],
    punctBefore: new Map(),
    punctAfter: new Map(),
  }));

  // Walk Kyoto tokens and attach each token + its first-char punctBefore + last-char punctAfter to its block.
  let charPos = 0;
  for (let ti = 0; ti < tokens.length; ti++) {
    const tok = tokens[ti]!;
    const len = [...tok.form].length;
    const bi = charBlock[charPos]!;
    const blk = blocks[bi]!;
    const localIdx = blk.tokens.length;
    blk.tokens.push(tok);
    let before = "";
    let after = "";
    for (let c = 0; c < len; c++) {
      if (c === 0 && charBefore[charPos + c]) before += charBefore[charPos + c]!;
      if (charAfter[charPos + c]) after += charAfter[charPos + c]!;
    }
    if (before) blk.punctBefore.set(localIdx, before);
    if (after) blk.punctAfter.set(localIdx, after);
    charPos += len;
  }

  return { blocks, same, diffs: dist, kyotoChars: n, punctChars: m };
}

/** Tracks observed morphologies, Kyoto glosses, and lemma uses across a Kyoto-annotated Classical Chinese corpus. */
export class KyotoCorpusState {
  readonly labelled = new Set<string>();
  readonly uses = new Map<string, LemmaUse>();

  private bump(map: Map<string, Map<string, number>>, upos: string, key: string): void {
    const counts = map.get(upos) ?? new Map<string, number>();
    counts.set(key, (counts.get(key) ?? 0) + 1);
    map.set(upos, counts);
  }

  analysisFor(token: KyotoWord, table: AnalysisTable): number {
    const lemma = fold(token.form);
    const morph = kyotoMorph(token);
    if (!this.labelled.has(morph)) {
      describeMorph(morph);
      this.labelled.add(morph);
    }
    let use = this.uses.get(lemma);
    if (!use) this.uses.set(lemma, use = { lemma, morphs: new Map(), glosses: new Map() });
    this.bump(use.morphs, token.upos, morph);
    if (token.gloss) this.bump(use.glosses, token.upos, token.gloss);
    return table.add([lemma, morph, "e"]);
  }

  blockPieces(block: AlignedBlock, table: AnalysisTable): Piece[] {
    const pieces: Piece[] = [];
    for (let i = 0; i < block.tokens.length; i++) {
      const before = block.punctBefore.get(i);
      if (before) pieces.push(before);
      const tok = block.tokens[i]!;
      pieces.push([tok.form, [this.analysisFor(tok, table)]]);
      const after = block.punctAfter.get(i);
      if (after) pieces.push(after);
    }
    return pieces;
  }

  buildDictionary(lookups: Lookups): { records: Map<string, DictHit>; coverage: { wiktionary: number; unihan: number; reading: number } } {
    const records = new Map<string, DictHit>();
    const coverage = { wiktionary: 0, unihan: 0, reading: 0 };
    for (const use of this.uses.values()) {
      const record = dictionaryRecord(use, lookups);
      records.set(fold(use.lemma), record);
      if (record.entries.wiktionary) coverage.wiktionary++;
      if (record.entries.unihan) coverage.unihan++;
      if (record.reading) coverage.reading++;
    }
    return { records, coverage };
  }

  glossFor(lemma: string, morph: string, records: ReadonlyMap<string, DictHit>): string {
    const use = this.uses.get(lemma);
    const glosses = use?.glosses.get(parseMorph(morph).upos);
    const reading = records.get(fold(lemma))?.reading;
    if (glosses?.size) {
      const [gloss] = [...glosses].sort((a, b) => b[1] - a[1])[0]!;
      return `${reading ? `${firstPinyin(reading)} · ` : ""}${glossText(gloss).text}`;
    }
    return reading ? firstPinyin(reading) : "";
  }
}
