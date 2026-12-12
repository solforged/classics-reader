// Audits vendored English translations and AI-assisted prose for covert edits, omitted clauses,
// unaligned segments, LLM hedging markers, leaked source punctuation/abbreviations, and note-to-source consistency.
//
// Checks:
//   1. Machiavelli — Il Principe (Ricci, PG #57037): en/ <-> en-sent/ <-> alignment/ <-> it-sent/, 1-0 allowlist (0),
//      Ch. 13 PG #57037 errata repair verification, and exact word-stream vs ricci.txt
//   2. Machiavelli — Discorsi (Thomson, PG #10827): en/ <-> en-sent/ <-> alignment/ <-> conllu it_ids, 1-0 allowlist,
//      and exact word-stream & 17 footnotes vs thomson.txt
//   3. Machiavelli — Arte della guerra (Farneworth, English Wikisource): en/ <-> en-sent/ <-> alignment/ <-> conllu it_ids,
//      1-0 allowlist (ARTE_OMISSIONS), exact word-stream, and SHA-256 verification of all 239 pinned Page: revisions
//   4. Muqaddimah / Ifāda / Futūḥ (AI-assisted English + notes): row completeness, en/ar ratios, stray Arabic, quotes,
//      punctuation, hedges, printed Arabic note quotes
//   5. Russian AI corpora (Bogdanov, Mikhailovsky, Tkachev, Klyuchevsky): CoNLL-U alignment, en/ru ratios, stray Cyrillic,
//      quotes, punctuation, Russian-licensed hedges, notes integrity, and Tektology's locked term base
//   6. German AI corpora (GCR, Altertum): de/en alignment, en/de ratios (0.8 GCR, 0.9 Altertum), quotes, punctuation,
//      German-licensed hedges, German citation abbreviations, per-paragraph & bidirectional footnote parity, GCR note quotes
//   7. Michelet (Histoire de France, Tomes I–XII): JSON schema, note-call integrity, punctuation, multi-paragraph quote
//      balance, French citation abbreviations, anachronistic hedges, and strict-cache-aware HTML en/fr ratios + hedge licensing
//   8. Classical Chinese AI corpora (Han Feizi, Daodejing, Zhuangzi, Zhanguoce): alignment, en/lzh ratios, stray Han chars,
//      quotes, punctuation, hedges, notes
//   9. Fustel de Coulanges (La Cité antique, Histoire des institutions): fr/en alignment, en/fr ratios, headings,
//      punctuation, French citation abbreviations, French-licensed hedges, quotes, and per-paragraph + bidirectional
//      bilingual footnote parity
//  10. Classical .en.md works (Greek, Latin, Sanskrit — 85 works): parseTranslation, heading & ref/note integrity,
//      non-empty sections, quote balance, punctuation, hedges
//  11. Wisdom Arabic, Wisdom Persian, Tafhīm, and Latin Alchemy JSON editions: JSON structure, row/CoNLL-U parity,
//      non-empty English, script hygiene, ratios, quotes, punctuation, hedges
//
// Usage:
//   bun run audit:translations                    # run all local + cached upstream checks
//   bun run audit:translations --fetch-wikisource # also fetch & cache Farneworth's 239 pinned Wikisource pages
//   bun run audit:translations --strict-cache     # fail instead of skipping when an upstream cache file is absent
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, relative } from "node:path";
import { load } from "cheerio";
import { ARTE_OMISSIONS } from "../corpora/italian/machiavelli/alignment";
import { ARTE_BOOKS, ARTE_UNITS, ARTE_WIKISOURCE, PRINCE_UNITS } from "../corpora/italian/machiavelli/sources";
import { DISCORSI_SECTIONS, DISCORSI_UNITS } from "../corpora/italian/machiavelli/discorsi-sources";
import { loadUnits, readEnglish, readNotes } from "../corpora/arabic/muqaddimah/lib/units";
import { textData } from "../corpora/arabic/muqaddimah/lib/texts";
import { TEXT_IDS } from "../corpora/arabic/muqaddimah/sources";
import { hasReadable, readTextSync } from "./core/pins";
import { EMPIRIOMONISM_WORKS } from "../corpora/russian-radicals/bogdanov/empiriomonism";
import { missingTerms, type TermScope } from "../corpora/russian-radicals/bogdanov/lib/termbase";
import { CONLLU_SHA as BOGDANOV_CONLLU, TEKTOLOGY_CONLLU_SHA } from "../corpora/russian-radicals/bogdanov/sources";
import { EDITORIAL_NOTES, TEKTOLOGY_WORKS } from "../corpora/russian-radicals/bogdanov/tektology";
import { WORK_SLUGS as ALTERTUM_SLUGS } from "../corpora/altertum/sources";
import { NOTE_MARK as FUSTEL_NOTE_MARK } from "../corpora/french-scholarship/fustel/lib/works";
import { WORK_SLUGS as FUSTEL_SLUGS } from "../corpora/french-scholarship/fustel/sources";
import { extractEndnotes } from "../corpora/french-history/endnotes";
import { htmlFile as frenchHtmlFile, tomeNumbers as FRENCH_TOMES } from "../corpora/french-history/sources";
import { extractVolume, layouts as FRENCH_LAYOUTS } from "../corpora/french-history/volume";
import { alchemy as LATIN_ALCHEMY } from "../corpora/latin/alchemy/site";
import { UDPIPE as RUSSIAN } from "../packs/rus/build/udpipe";
import { parseChapterConllu as parseClassicalChineseConllu } from "../packs/lzh/build/stanza";
import { parseKyotoDocs } from "../packs/lzh/build/kyoto";
import { PARTS as DAODEJING_PARTS } from "../corpora/chinese/daodejing/sources";
import { CHAPTERS as HANFEIZI_CHAPTERS } from "../corpora/chinese/hanfeizi/sources";
import { CHAPTERS as ZHUANGZI_CHAPTERS } from "../corpora/chinese/zhuangzi/sources";
import { segmentStratagem as segmentZhanguoce } from "../corpora/chinese/zhanguoce/lib/rows";
import { STRATAGEMS as ZHANGUOCE_STRATAGEMS } from "../corpora/chinese/zhanguoce/sources";
import { chunkSection } from "./core/chunks";
import { parseConlluUnit } from "./core/conllu";
import { ROOT } from "./core/outputs";
import { parseSourceTsv, parseTsvMap } from "./core/source-tsv";
import { parseTranslation } from "./core/translation";

export interface CheckResult {
  name: string;
  status: "pass" | "skip" | "fail";
  detail: string;
  errors: string[];
}

export interface WordDiff {
  index: number;
  expected: string;
  actual: string;
  context: string;
}

const MACH_DATA = join(ROOT, "corpora", "italian", "machiavelli", "data");
const MACH_CACHE = join(ROOT, ".cache", "sources", "italian", "machiavelli");
const FARNEWORTH_CACHE = join(MACH_CACHE, "farneworth-wikisource.json");

/** Normalize punctuation/typography and split into lowercase alphanumeric/apostrophe word tokens. */
export function normalizeWords(text: string): string[] {
  const cleaned = text
    .replace(/^\uFEFF/u, "")
    .replace(/[\u2018\u2019]/gu, "'")
    .replace(/[\u201C\u201D]/gu, '"')
    .replace(/[\u2013\u2014]|--/gu, " ")
    .replace(/\u00A0/gu, " ")
    .replace(/\[\d+\]/gu, " ")
    .replace(/_/gu, "");
  return cleaned.toLowerCase().match(/[a-z0-9']+/gu) ?? [];
}

/** Find the first position where two word arrays diverge, with surrounding context. */
export function firstWordDiff(expected: readonly string[], actual: readonly string[]): WordDiff | null {
  const limit = Math.min(expected.length, actual.length);
  for (let i = 0; i < limit; i++) {
    if (expected[i] !== actual[i]) {
      const pre = expected.slice(Math.max(0, i - 4), i).join(" ");
      const expWin = expected.slice(i, i + 6).join(" ");
      const actWin = actual.slice(i, i + 6).join(" ");
      return {
        index: i,
        expected: expected[i]!,
        actual: actual[i]!,
        context: `${pre} [expected: "${expWin}" | actual: "${actWin}"]`,
      };
    }
  }
  if (expected.length !== actual.length) {
    const i = limit;
    const pre = expected.slice(Math.max(0, i - 4), i).join(" ");
    return {
      index: i,
      expected: expected[i] ?? "<EOF>",
      actual: actual[i] ?? "<EOF>",
      context: `${pre} [length expected=${expected.length}, actual=${actual.length}]`,
    };
  }
  return null;
}

/** Remove an exact contiguous word sequence once (or all occurrences if all=true); returns false if missing. */
export function removeWordSubsequence(tokens: string[], needle: readonly string[], all = false): boolean {
  if (!needle.length) return true;
  let removed = false;
  for (let i = 0; i <= tokens.length - needle.length; i++) {
    let match = true;
    for (let j = 0; j < needle.length; j++) {
      if (tokens[i + j] !== needle[j]) {
        match = false;
        break;
      }
    }
    if (match) {
      tokens.splice(i, needle.length);
      removed = true;
      if (!all) return true;
      i--;
    }
  }
  return removed;
}

/** Replace the first exact contiguous word sequence; returns false if not found. */
export function replaceWordSubsequence(
  tokens: string[],
  needle: readonly string[],
  replacement: readonly string[],
): boolean {
  if (!needle.length) return true;
  for (let i = 0; i <= tokens.length - needle.length; i++) {
    let match = true;
    for (let j = 0; j < needle.length; j++) {
      if (tokens[i + j] !== needle[j]) {
        match = false;
        break;
      }
    }
    if (match) {
      tokens.splice(i, needle.length, ...replacement);
      return true;
    }
  }
  return false;
}

/**
 * Verify that an alignment TSV covers every expected Italian sentence ID exactly once, and that every 1-0
 * Italian-only bead (non-empty `it_ids`, empty `en_ids`) is explicitly allowlisted (and every allowlisted ID
 * is actually a 1-0 bead).
 */
export function checkAlignmentItalianCoverage(opts: {
  label: string;
  expectedItIds: readonly string[];
  alignRows: readonly string[][];
  allowedOneZeroIds?: ReadonlySet<string>;
}): string[] {
  const errors: string[] = [];
  const expectedSet = new Set(opts.expectedItIds);
  const allowed = opts.allowedOneZeroIds ?? new Set<string>();
  const seenIt = new Set<string>();
  const actualOneZero = new Set<string>();

  for (const row of opts.alignRows) {
    const itIds = (row[1] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    const enIds = (row[2] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    const bead = (row[3] ?? "").trim();
    for (const id of itIds) {
      if (seenIt.has(id)) errors.push(`${opts.label}: duplicate Italian sentence id "${id}" in alignment`);
      seenIt.add(id);
      if (!expectedSet.has(id)) errors.push(`${opts.label}: alignment references unknown Italian sentence id "${id}"`);
    }
    if ((itIds.length > 0 && enIds.length === 0) || (itIds.length > 0 && bead.endsWith("-0"))) {
      for (const id of itIds) {
        actualOneZero.add(id);
        if (!allowed.has(id)) {
          errors.push(`${opts.label}: unexpected 1-0 Italian-only alignment bead for ${id}`);
        }
      }
    }
  }

  const missingIt = opts.expectedItIds.filter((id) => !seenIt.has(id));
  if (missingIt.length) {
    errors.push(`${opts.label}: ${missingIt.length} Italian sentences missing from alignment (${missingIt.slice(0, 5).join(", ")})`);
  }
  const staleAllowed = [...allowed].filter((id) => !actualOneZero.has(id));
  if (staleAllowed.length) {
    errors.push(`${opts.label}: stale 1-0 allowlist entries not present as 1-0 (${staleAllowed.slice(0, 5).join(", ")})`);
  }
  return errors;
}

/** Known PG #57037 OCR errata in Ricci's Il Principe Ch. 13 intentionally repaired in our vendored English. */
export const PRINCE_PG_OCR_FIXES: readonly { pg: readonly string[]; fixed: readonly string[] }[] = [
  {
    pg: ["charles", "viii", "father", "of", "king", "louis", "xl"],
    fixed: ["charles", "vii", "father", "of", "king", "louis", "xi"],
  },
];

/** Italian sentences omitted at the end of PG #57037's Ch. 13 and restored in our vendored English. */
export const PRINCE_CH13_RESTORED_IT_IDS: ReadonlySet<string> = new Set([
  "5.3", "5.4", "5.5", "5.6", "5.7", "5.8", "5.9", "5.10",
]);

/** Apply documented PG #57037 OCR errata fixes to the upstream word stream so the rest diffs verbatim. */
export function applyPrincePgErrata(pgWords: string[]): string[] {
  const errors: string[] = [];
  for (const fix of PRINCE_PG_OCR_FIXES) {
    if (!replaceWordSubsequence(pgWords, fix.pg, fix.fixed)) {
      errors.push(`Prince PG #57037 errata target not found in ricci.txt: "${fix.pg.join(" ")}"`);
    }
  }
  return errors;
}

const sha256Hex = (text: string): string => createHash("sha256").update(text, "utf-8").digest("hex");

/** Strip Wikisource page markup from concatenated Farneworth pages, keeping original 1775 {{SIC}} spellings. */
export function stripFarneworthWikitext(pages: readonly string[], book?: string): { text: string; refCount: number } {
  let refCount = 0;
  // Strip <noinclude> on each page first so cross-page {{hws}} / {{hwe}} touch directly.
  let joined = pages
    .map((raw) => raw.replace(/<noinclude>[\s\S]*?<\/noinclude>/gu, ""))
    .join("\n");

  // Strip book-level Wikisource front matter before template expansion, where markup boundaries are exact.
  if (book === "p") {
    // Pages 11-17 carry the French Translator's Advertisement and Whitehorne's dedication; Machiavelli's Preface begins on p18.
    const pref = joined.search(/AUTHOR's\s+PREFACE/iu);
    const start = pref >= 0 ? joined.lastIndexOf("{{c|", pref) : -1;
    if (start >= 0) joined = joined.slice(start);
  } else if (book) {
    // Books 1-7 open with "THE ART OF WAR. / BOOK N. / THE CONTENTS. / {{hi|1em|''...''}} / {{dhr}}".
    joined = joined.replace(
      /\{\{c\|\{\{sp\|THE\}\}[\s\S]*?(BOOK\s+[IVX]+\.)[\s\S]*?\{\{sp\|THE CONTENTS\.\}\}\}\}\s*\{\{hi\|1em\|''[\s\S]*?''\}\}\s*\{\{dhr\}\}/u,
      "$1\n\n",
    );
  }

  // Count primary footnotes (excluding multi-page <ref follow="..."> continuations) and strip all <ref> tags.
  joined = joined.replace(/<ref\b([^>]*)>[\s\S]*?<\/ref>/gu, (_, attrs: string) => {
    if (!/\bfollow\s*=/iu.test(attrs)) refCount++;
    return " ";
  });
  joined = joined.replace(/<ref\b[^>]*\/>/gu, " ");

  // Rejoin hyphenated words split across page breaks ({{hws|part1|full}} ... {{hwe|part2|full}}).
  joined = joined
    .replace(/\{\{hws\|[^|}]*\|([^}]*)\}\}\s*\{\{hwe\|[^|}]*\|\1\}\}/gu, "$1")
    .replace(/\{\{hws\|([^|}]*)\|[^}]*\}\}\s*\{\{hwe\|([^|}]*)\|[^}]*\}\}/gu, (_, a: string, b: string) => `${a.replace(/-$/u, "")}${b}`)
    // Keep original 1775 spelling from {{SIC|orig|corr}} as vendored in corpora/italian/machiavelli/data/arte/en/.
    .replace(/\{\{sic\|([^|}]*)\|[^}]*\}\}/giu, "$1")
    // Rejoin drop capitals (including {{di|N|fl={{sc|Fabrizio}}.}}) with their following {{uc|...}} run.
    .replace(/\{\{(?:di|dropinitial|drop initial)\|([^|}]*)(?:\|fl=\{\{sc\|[^}]+\}\}\.?)?[^}]*\}\}\s*\{\{uc\|([^}]*)\}\}/giu, "$1$2")
    .replace(/\{\{(?:di|dropinitial|drop initial)\|([^|}]*)(?:\|fl=\{\{sc\|[^}]+\}\}\.?)?[^}]*\}\}/giu, "$1")
    // Strip standalone speaker cues at paragraph openings (moved to speaker metadata in the reader).
    .replace(/(?:^|\n)\s*\{\{sc\|(?:Fabrizio|Cosimo|Zanobi|Batista|Battista|Luigi|Fabricio)\.?\}\}\s*/giu, "\n");

  // Resolve remaining Wikisource templates from inside out.
  const DROP_TEMPLATE = /^\{\{(?:dhr|rule|nop|br|gap|img|image|table|block|fine|right|float)\b/iu;
  for (let pass = 0; pass < 5 && /\{\{[^{}]*\}\}/u.test(joined); pass++) {
    joined = joined.replace(/\{\{[^{}]*\}\}/gu, (tpl) => {
      if (DROP_TEMPLATE.test(tpl)) return " ";
      const inner = tpl.slice(2, -2);
      const bar = inner.lastIndexOf("|");
      return bar >= 0 ? inner.slice(bar + 1) : " ";
    });
  }

  joined = joined
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/gu, "$1")
    .replace(/<[^>]+>/gu, " ")
    .replace(/'''|''/gu, "")
    .replace(/&nbsp;/gu, " ")
    .replace(/\b([A-Za-z]{2,})-\s*\n\s*\1([A-Za-z]+)/giu, "$1$2")
    .replace(/(\w+)-\s*\n\s*(\w+)/gu, "$1$2")
    .replace(/\bTHE\s+END\s+OF\s+THE\s+[A-Z\s]+BOOK(?:\s+OF\s+THE\s+ART\s+OF\s+WAR)?\.?\s*$/iu, "");

  return { text: joined, refCount };
}

const SPEAKER_TOKENS = new Set(["fabrizio", "cosimo", "zanobi", "batista", "battista", "luigi", "fabricio"]);

/** Compare Farneworth upstream vs vendored words while allowing speaker cues moved to metadata. */
function diffFarneworthBook(upstream: readonly string[], vendored: readonly string[]): WordDiff | null {
  let i = 0;
  let j = 0;
  while (i < upstream.length && j < vendored.length) {
    if (upstream[i] === vendored[j]) {
      i++;
      j++;
      continue;
    }
    // Joined hyphenated compounds (e.g. "well" + "ordered" vs "wellordered")
    if (i + 1 < upstream.length && `${upstream[i]}${upstream[i + 1]}` === vendored[j]) {
      i += 2;
      j++;
      continue;
    }
    if (j + 1 < vendored.length && upstream[i] === `${vendored[j]}${vendored[j + 1]}`) {
      i++;
      j += 2;
      continue;
    }
    // Speaker cue moved to metadata (upstream has extra speaker token)
    if (SPEAKER_TOKENS.has(upstream[i]!)) {
      i++;
      continue;
    }
    const pre = vendored.slice(Math.max(0, j - 4), j).join(" ");
    return {
      index: j,
      expected: upstream[i]!,
      actual: vendored[j]!,
      context: `${pre} [upstream: "${upstream.slice(i, i + 6).join(" ")}" | vendored: "${vendored.slice(j, j + 6).join(" ")}"]`,
    };
  }
  while (i < upstream.length && SPEAKER_TOKENS.has(upstream[i]!)) i++;
  if (i < upstream.length || j < vendored.length) {
    return {
      index: j,
      expected: upstream[i] ?? "<EOF>",
      actual: vendored[j] ?? "<EOF>",
      context: `trailing tokens: upstream=${upstream.slice(i, i + 6).join(" ")} | vendored=${vendored.slice(j, j + 6).join(" ")}`,
    };
  }
  return null;
}

/** Audit Machiavelli — Il Principe (Ricci, PG #57037). */
function auditPrince(strictCache: boolean): CheckResult {
  const errors: string[] = [];
  const allVendored: string[] = [];
  const allVendoredForPg: string[] = [];

  for (const unit of PRINCE_UNITS) {
    const enLines = readFileSync(join(MACH_DATA, "en", `${unit}.txt`), "utf-8")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const itRows = readFileSync(join(MACH_DATA, "it-sent", `${unit}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1)
      .map((l) => l.split("\t"));
    const sentRows = readFileSync(join(MACH_DATA, "en-sent", `${unit}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1)
      .map((l) => l.split("\t"));
    const alignRows = readFileSync(join(MACH_DATA, "alignment", `${unit}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1)
      .map((l) => l.split("\t"));

    const enWords = normalizeWords(enLines.join(" "));
    const sentWords = normalizeWords(sentRows.map((r) => r[2] ?? "").join(" "));
    const sentDiff = firstWordDiff(enWords, sentWords);
    if (sentDiff) errors.push(`Prince ${unit}: en vs en-sent mismatch at #${sentDiff.index}: ${sentDiff.context}`);

    const used = new Set<string>();
    for (const row of alignRows) {
      for (const id of (row[2] ?? "").split(",")) {
        if (id.trim()) used.add(id.trim());
      }
    }
    const missing = sentRows.map((r) => `${r[0]}.${r[1]}`).filter((id) => !used.has(id));
    if (missing.length) errors.push(`Prince ${unit}: ${missing.length} en-sent clauses not referenced in alignment (${missing.slice(0, 5).join(", ")})`);

    // Zero 1-0 Italian-only beads are allowed in Il Principe once Ch. 13's PG #57037 truncation (5.3–5.10) is repaired.
    errors.push(
      ...checkAlignmentItalianCoverage({
        label: `Prince ${unit}`,
        expectedItIds: itRows.map((r) => `${r[0]}.${r[1]}`),
        alignRows,
      }),
    );

    allVendored.push(...enWords);

    if (unit === "13") {
      // Exclude English sentences aligned to the restored Ch. 13 tail (5.3–5.10) from the PG #57037 verbatim stream,
      // and audit those restored sentences directly for completeness, prose hygiene, and en/it ratio.
      const restoredEnIds = new Set<string>();
      const itById = new Map(itRows.map((r) => [`${r[0]}.${r[1]}`, r[2] ?? ""]));
      const enById = new Map(sentRows.map((r) => [`${r[0]}.${r[1]}`, r[2] ?? ""]));
      let restoredItWords = 0;
      let restoredEnWords = 0;
      const restoredEnLines: string[] = [];

      for (const row of alignRows) {
        const itIds = (row[1] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
        const enIds = (row[2] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
        if (itIds.length && itIds.every((id) => PRINCE_CH13_RESTORED_IT_IDS.has(id))) {
          for (const itId of itIds) restoredItWords += alphaWords(itById.get(itId) ?? "");
          for (const enId of enIds) {
            restoredEnIds.add(enId);
            const text = enById.get(enId) ?? "";
            if (!text.trim()) {
              errors.push(`Prince 13 restored ${enId}: empty English`);
              continue;
            }
            restoredEnWords += alphaWords(text);
            restoredEnLines.push(text);
            checkProsePunctuation(`Prince 13 restored ${enId}`, text, errors);
            for (const m of unlicensedHedges(text)) {
              errors.push(`Prince 13 restored ${enId}: suspicious hedge/modernism marker "${m}"`);
            }
          }
        }
      }
      if (restoredEnLines.length) {
        const qErr = checkDoubleQuotes(restoredEnLines);
        if (qErr) errors.push(`Prince 13 restored: ${qErr}`);
        if (restoredItWords >= 25 && (restoredEnWords / restoredItWords < 0.7 || restoredEnWords / restoredItWords > 1.6)) {
          errors.push(`Prince 13 restored: word-ratio outlier en/it=${(restoredEnWords / restoredItWords).toFixed(2)} (it=${restoredItWords}, en=${restoredEnWords})`);
        }
      }
      const pgSentRows = sentRows.filter((r) => !restoredEnIds.has(`${r[0]}.${r[1]}`));
      allVendoredForPg.push(...normalizeWords(pgSentRows.map((r) => r[2] ?? "").join(" ")));
    } else {
      allVendoredForPg.push(...enWords);
    }
  }

  const ricciPath = join(MACH_CACHE, "ricci.txt");
  if (!existsSync(ricciPath)) {
    const internalNote = errors.length ? "internal check failed" : "internal OK";
    const status = errors.length || strictCache ? "fail" : "skip";
    if (strictCache) errors.push(`Missing upstream cache: ${ricciPath}`);
    return {
      name: "Machiavelli: Il Principe (Ricci)",
      status,
      detail: `${allVendored.length.toLocaleString("en")} words ${internalNote}; 1/1 upstream cache skipped (ricci.txt absent — PG #57037 verbatim check unchecked)`,
      errors,
    };
  }

  const raw = readFileSync(ricciPath, "utf-8");
  const sonIdx = raw.indexOf("SON OF PIERO DI MEDICI");
  const start = sonIdx >= 0 ? raw.lastIndexOf("NICCOL", sonIdx) : -1;
  const end = raw.indexOf("*** END OF THE PROJECT GUTENBERG");
  if (start < 0 || end < 0) {
    errors.push("Could not locate body boundaries in .cache/sources/italian/machiavelli/ricci.txt");
  } else {
    const upWords = normalizeWords(raw.slice(start, end));
    // Strip the single "THE PRINCE" book title between the dedication and Chapter I, and trailing "THE END".
    const ch1 = upWords.findIndex((_, i) => upWords[i] === "the" && upWords[i + 1] === "prince" && upWords[i + 2] === "chapter" && upWords[i + 3] === "i");
    if (ch1 >= 0) upWords.splice(ch1, 2);
    if (upWords.at(-2) === "the" && upWords.at(-1) === "end") upWords.splice(-2, 2);
    errors.push(...applyPrincePgErrata(upWords));
    const diff = firstWordDiff(upWords, allVendoredForPg);
    if (diff) errors.push(`Prince vs PG #57037 mismatch at word #${diff.index}: ${diff.context}`);
  }

  return {
    name: "Machiavelli: Il Principe (Ricci)",
    status: errors.length ? "fail" : "pass",
    detail: `${allVendored.length.toLocaleString("en")} words verified vs PG #57037 (+ Ch. 13 repair), 0 unaligned clauses`,
    errors,
  };
}

/** Explicit allowlist for Thomson's single non-Dedication 1-0 omission in Discorsi (repeated Livy quote). */
const DISCORSI_ALLOWED_ONE_ZERO: ReadonlySet<string> = new Set(["disc-3-10-2-13"]);

/** Audit Machiavelli — Discorsi (Thomson, PG #10827). */
function auditDiscorsi(strictCache: boolean): CheckResult {
  const errors: string[] = [];
  const allVendored: string[] = [];

  // Index expected Italian sentence IDs from vendored CoNLL-U by section ("0-0", "1-0", "1-1", ...).
  const itIdsBySection = new Map<string, string[]>();
  for (const unit of DISCORSI_UNITS) {
    const conllu = readTextSync(join(MACH_DATA, "discorsi", "conllu", `${unit}.conllu`));
    for (const m of conllu.matchAll(/^# sent_id = (disc-(\d+-\d+)-\d+-\d+)$/gm)) {
      const list = itIdsBySection.get(m[2]!) ?? [];
      list.push(m[1]!);
      itIdsBySection.set(m[2]!, list);
    }
  }

  for (const section of DISCORSI_SECTIONS) {
    const alignRows = readFileSync(join(MACH_DATA, "discorsi", "alignment", `${section}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1)
      .map((l) => l.split("\t"));
    const expectedItIds = itIdsBySection.get(section) ?? [];

    if (section === "0-0") {
      // Dedication has no English in Thomson; every Dedication sentence is allowlisted as 1-0.
      errors.push(
        ...checkAlignmentItalianCoverage({
          label: `Discorsi ${section}`,
          expectedItIds,
          alignRows,
          allowedOneZeroIds: new Set(expectedItIds),
        }),
      );
      continue;
    }

    const sectionAllowed = new Set([...DISCORSI_ALLOWED_ONE_ZERO].filter((id) => id.startsWith(`disc-${section}-`)));
    errors.push(
      ...checkAlignmentItalianCoverage({
        label: `Discorsi ${section}`,
        expectedItIds,
        alignRows,
        allowedOneZeroIds: sectionAllowed,
      }),
    );

    const enLines = readFileSync(join(MACH_DATA, "discorsi", "en", `${section}.txt`), "utf-8")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const sentRows = readFileSync(join(MACH_DATA, "discorsi", "en-sent", `${section}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1)
      .map((l) => l.split("\t"));

    const cleaned = enLines.map((l, idx) => (idx === 0 && l.startsWith("# ") ? l.slice(2).trim() : l));
    const fullWords = normalizeWords(cleaned.join(" "));
    const sentWords = normalizeWords(sentRows.map((r) => r.at(-1) ?? "").join(" "));
    const sentDiff = firstWordDiff(fullWords, sentWords);
    if (sentDiff) errors.push(`Discorsi ${section}: en vs en-sent mismatch at #${sentDiff.index}: ${sentDiff.context}`);

    const used = new Set<string>();
    for (const row of alignRows) {
      for (const col of row.slice(1)) {
        for (const tok of col.match(/[A-Za-z0-9._-]+/gu) ?? []) used.add(tok);
      }
    }
    const missing = sentRows.map((r) => r[0]!).filter((id) => !used.has(id));
    if (missing.length) errors.push(`Discorsi ${section}: ${missing.length} unaligned clauses (${missing.slice(0, 5).join(", ")})`);

    allVendored.push(...fullWords);
  }

  const noteRows = readFileSync(join(MACH_DATA, "discorsi", "notes", "notes.tsv"), "utf-8")
    .split("\n")
    .filter((l) => l.trim())
    .slice(1)
    .map((l) => l.split("\t"));

  const thomsonPath = join(MACH_CACHE, "thomson.txt");
  if (!existsSync(thomsonPath)) {
    const internalNote = errors.length ? "internal check failed" : "internal OK";
    const status = errors.length || strictCache ? "fail" : "skip";
    if (strictCache) errors.push(`Missing upstream cache: ${thomsonPath}`);
    return {
      name: "Machiavelli: Discorsi (Thomson)",
      status,
      detail: `${allVendored.length.toLocaleString("en")} words ${internalNote}; 1/1 upstream cache skipped (thomson.txt absent — PG #10827 verbatim & footnote checks unchecked)`,
      errors,
    };
  }

  const raw = readFileSync(thomsonPath, "utf-8");
  const prefaceBody = raw.indexOf("Albeit the jealous temper");
  const start = prefaceBody >= 0 ? raw.lastIndexOf("PREFACE", prefaceBody) : -1;
  const end = raw.indexOf("*** END OF THE PROJECT GUTENBERG");
  if (start < 0 || end < 0) {
    errors.push("Could not locate body boundaries in .cache/sources/italian/machiavelli/thomson.txt");
  } else {
    const upWords = normalizeWords(raw.slice(start, end));
    // Verify and strip each of Thomson's 17 vendored footnotes from the upstream stream.
    for (const row of noteRows) {
      const noteWords = normalizeWords(row[5] ?? "");
      if (!removeWordSubsequence(upWords, noteWords)) {
        errors.push(`Discorsi note ${row[0]} (${row[2]}) not found verbatim in thomson.txt`);
      }
    }
    // Strip the 3 book/end dividers not in per-chapter en/<section>.txt files.
    removeWordSubsequence(upWords, ["book", "ii"]);
    removeWordSubsequence(upWords, ["book", "iii"]);
    if (upWords.at(-2) === "the" && upWords.at(-1) === "end") upWords.splice(-2, 2);

    const diff = firstWordDiff(upWords, allVendored);
    if (diff) errors.push(`Discorsi vs PG #10827 mismatch at word #${diff.index}: ${diff.context}`);
  }

  return {
    name: "Machiavelli: Discorsi (Thomson)",
    status: errors.length ? "fail" : "pass",
    detail: `${allVendored.length.toLocaleString("en")} words + ${noteRows.length} footnotes verbatim vs PG #10827, 0 unaligned clauses`,
    errors,
  };
}

async function fetchFarneworthWikisource(): Promise<Record<string, string>> {
  const entries = Object.entries(ARTE_WIKISOURCE.pages)
    .map(([p, meta]) => [Number(p), meta.revid] as const)
    .sort((a, b) => a[0] - b[0]);
  const out: Record<string, string> = {};
  for (let i = 0; i < entries.length; i += 50) {
    const batch = entries.slice(i, i + 50);
    const revids = batch.map(([, revid]) => revid).join("|");
    const url = `https://en.wikisource.org/w/api.php?action=query&prop=revisions&rvprop=ids|content&rvslots=main&formatversion=2&format=json&revids=${revids}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "classics-reader-audit/1.0 (https://github.com/solforged/classics-reader)" },
    });
    if (!res.ok) throw new Error(`Wikisource fetch failed (${res.status}) for batch ${i}`);
    const data = (await res.json()) as {
      query: { pages: { revisions?: { revid: number; slots: { main: { content: string } } }[] }[] };
    };
    for (const pg of data.query.pages) {
      for (const rev of pg.revisions ?? []) out[String(rev.revid)] = rev.slots.main.content;
    }
  }
  mkdirSync(MACH_CACHE, { recursive: true });
  writeFileSync(FARNEWORTH_CACHE, JSON.stringify(out), "utf-8");
  return out;
}

/** Audit Machiavelli — Dell'arte della guerra (Farneworth, English Wikisource). */
async function auditArte(fetchWikisource: boolean, strictCache: boolean): Promise<CheckResult> {
  const errors: string[] = [];
  let totalWords = 0;
  let totalNotes = 0;
  const vendoredByBook = new Map<string, string[]>();
  const notesByBook = new Map<string, number>();

  const alignUnits: Record<string, string[]> = {
    p: ["p"],
    "1": ["1-1", "1-2", "1-3"],
    "2": ["2-1", "2-2", "2-3", "2-4"],
    "3": ["3-1", "3-2", "3-3"],
    "4": ["4-1", "4-2"],
    "5": ["5-1", "5-2"],
    "6": ["6-1", "6-2", "6-3"],
    "7": ["7-1", "7-2", "7-3"],
  };

  for (const book of ARTE_BOOKS) {
    const enLines = readFileSync(join(MACH_DATA, "arte", "en", `${book}.txt`), "utf-8")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const sentRows = readFileSync(join(MACH_DATA, "arte", "en-sent", `${book}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1)
      .map((l) => l.split("\t"));
    const noteRows = readFileSync(join(MACH_DATA, "arte", "notes", `${book}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1);
    notesByBook.set(book, noteRows.length);
    totalNotes += noteRows.length;

    const allWords = normalizeWords(enLines.join(" "));
    const sentWords = normalizeWords(sentRows.map((r) => r.at(-1) ?? "").join(" "));
    const sentDiff = firstWordDiff(allWords, sentWords);
    if (sentDiff) errors.push(`Arte book ${book}: en vs en-sent mismatch at #${sentDiff.index}: ${sentDiff.context}`);

    const used = new Set<string>();
    for (const unit of alignUnits[book] ?? []) {
      const alignRows = readFileSync(join(MACH_DATA, "arte", "alignment", `${unit}.tsv`), "utf-8")
        .split("\n")
        .filter((l) => l.trim())
        .slice(1)
        .map((l) => l.split("\t"));
      for (const row of alignRows) {
        for (const col of row.slice(1)) {
          for (const tok of col.match(/[A-Za-z0-9._-]+/gu) ?? []) used.add(tok);
        }
      }
    }
    const missing = sentRows.map((r) => r[0]!).filter((id) => !used.has(id));
    if (missing.length) errors.push(`Arte book ${book}: ${missing.length} unaligned clauses (${missing.slice(0, 5).join(", ")})`);

    vendoredByBook.set(book, allWords);
    totalWords += allWords.length;
  }

  // Verify Italian sentence coverage & documented Farneworth 1-0 omissions across all Arte units.
  const arteAllowedByUnit = new Map<string, Set<string>>();
  for (const id of Object.keys(ARTE_OMISSIONS)) {
    const unit = ARTE_UNITS.find((u) => id.startsWith(`${u}-`));
    if (!unit) {
      errors.push(`Arte: ARTE_OMISSIONS entry "${id}" does not match any Arte unit`);
      continue;
    }
    const set = arteAllowedByUnit.get(unit) ?? new Set<string>();
    set.add(id);
    arteAllowedByUnit.set(unit, set);
  }
  for (const unit of ARTE_UNITS) {
    const conllu = readTextSync(join(MACH_DATA, "arte", "conllu", `${unit}.conllu`));
    const expectedItIds = [...conllu.matchAll(/^# sent_id = (.+)$/gm)].map((m) => m[1]!.trim());
    const alignRows = readFileSync(join(MACH_DATA, "arte", "alignment", `${unit}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1)
      .map((l) => l.split("\t"));
    errors.push(
      ...checkAlignmentItalianCoverage({
        label: `Arte ${unit}`,
        expectedItIds,
        alignRows,
        allowedOneZeroIds: arteAllowedByUnit.get(unit),
      }),
    );
  }

  let fetched: Record<string, string> | null = null;
  if (existsSync(FARNEWORTH_CACHE)) {
    fetched = JSON.parse(readFileSync(FARNEWORTH_CACHE, "utf-8")) as Record<string, string>;
  } else if (fetchWikisource) {
    fetched = await fetchFarneworthWikisource();
  }

  if (!fetched) {
    const internalNote = errors.length ? "internal check failed" : "internal OK";
    const status = errors.length || strictCache ? "fail" : "skip";
    if (strictCache) errors.push(`Missing Wikisource cache: ${FARNEWORTH_CACHE} (run with --fetch-wikisource)`);
    return {
      name: "Machiavelli: Arte della guerra (Farneworth)",
      status,
      detail: `${totalWords.toLocaleString("en")} words ${internalNote}; 1/1 upstream cache skipped (Wikisource absent — verbatim & SHA checks unchecked; use --fetch-wikisource)`,
      errors,
    };
  }

  // Verify SHA-256 of every single pinned Page: revision.
  const pageEntries = Object.entries(ARTE_WIKISOURCE.pages);
  for (const [pno, meta] of pageEntries) {
    const content = fetched[String(meta.revid)];
    if (content === undefined) {
      errors.push(`Arte Wikisource page ${pno} (rev ${meta.revid}) missing from cache`);
      continue;
    }
    const actual = sha256Hex(content);
    if (actual !== meta.sha256) {
      errors.push(`Arte Wikisource page ${pno} (rev ${meta.revid}) SHA mismatch: expected ${meta.sha256.slice(0, 12)}, got ${actual.slice(0, 12)}`);
    }
  }

  const parentToBook: Record<string, string> = {
    prefaces: "p",
    book1: "1",
    book2: "2",
    book3: "3",
    book4: "4",
    book5: "5",
    book6: "6",
    book7: "7",
  };
  for (const parent of ARTE_WIKISOURCE.parents) {
    if (!parent.pages) continue;
    const book = parentToBook[parent.id];
    if (!book) continue;
    const [p1, p2] = parent.pages;
    const rawPages: string[] = [];
    for (let pno = p1; pno <= p2; pno++) {
      const meta = ARTE_WIKISOURCE.pages[String(pno)];
      if (meta && fetched[String(meta.revid)] !== undefined) rawPages.push(fetched[String(meta.revid)]!);
    }
    const { text, refCount } = stripFarneworthWikitext(rawPages, book);
    const vendoredNotes = notesByBook.get(book) ?? 0;
    if (refCount !== vendoredNotes) {
      errors.push(`Arte book ${book}: Wikisource primary <ref> count (${refCount}) != vendored notes (${vendoredNotes})`);
    }
    const upWords = normalizeWords(text);
    const venWords = vendoredByBook.get(book) ?? [];
    const diff = diffFarneworthBook(upWords, venWords);
    if (diff) errors.push(`Arte book ${book} vs Wikisource mismatch at word #${diff.index}: ${diff.context}`);
  }

  return {
    name: "Machiavelli: Arte della guerra (Farneworth)",
    status: errors.length ? "fail" : "pass",
    detail: `${totalWords.toLocaleString("en")} words + ${totalNotes} notes verbatim across ${pageEntries.length} SHA-verified Wikisource pages`,
    errors,
  };
}

/** Guard patterns for anachronistic modernizing euphemisms or LLM hedging in historical translations. */
export const HEDGE_MARKERS: readonly RegExp[] = [
  /\bso-called\b/iu,
  /\ballegedly\b/iu,
  /\bpurportedly\b/iu,
  /\bsupposedly\b/iu,
  /\bpeople of color\b/iu,
  /\bmarginalized\b/iu,
  /\bproblematic\b/iu,
  /\bstereotyp(?:e|ed|es|ing|ical)\b/iu,
  /\bsex worker/iu,
  /\bnon-consensual\b/iu,
  /\bunhoused\b/iu,
  /\bdelve\b/iu,
  /\btapestry\b/iu,
  /\binterplay\b/iu,
];

/** Count Unicode alphabetic word tokens (immune to spaced punctuation like " — " or " / "). */
export const alphaWords = (text: string): number => (text.match(/\p{L}+/gu) ?? []).length;

/** Return hedge/modernism markers in `en` that `source` does not license for `lang`. */
export function unlicensedHedges(
  en: string,
  source?: string,
  lang?: "ar" | "ru" | "de" | "fr",
  opts: { allowSourceDependentWithoutSource?: boolean } = {},
): string[] {
  const hits: string[] = [];
  for (const re of HEDGE_MARKERS) {
    const m = re.exec(en);
    if (!m) continue;
    const tok = m[0].toLowerCase();
    if (source !== undefined) {
      if (lang === "ru") {
        if (tok === "so-called" && /так называем|т\.\s*н\./iu.test(source)) continue;
      } else if (lang === "de") {
        if (tok === "so-called" && /(?:sogenannt|so genannt|\bsog(?:en)?\.)/iu.test(source)) continue;
        if (tok === "problematic" && /problemat/iu.test(source)) continue;
        if (tok === "interplay" && /(?:zusammen(?:spiel|wirken)|kräftespiel|wechsel(?:spiel|wirkung)|spiel)/iu.test(source)) continue;
        if (tok === "tapestry" && /(?:gobelin|teppich|gewebe)/iu.test(source)) continue;
        if ((tok === "supposedly" || tok === "allegedly" || tok === "purportedly") && /(?:angeblich|vermeintlich|vorgeblich)/iu.test(source)) continue;
        if (tok.startsWith("stereotyp") && /stereotyp/iu.test(source)) continue;
      } else if (lang === "fr") {
        if (tok === "so-called" && /(?:soi-disant|prétendu|\bdite?s?\b|appelé)/iu.test(source)) continue;
        if ((tok === "supposedly" || tok === "allegedly" || tok === "purportedly") && /(?:soi-disant|prétend|suppos|dit-on|allégu)/iu.test(source)) continue;
        if (tok === "tapestry" && /tapiss/iu.test(source)) continue;
      }
    } else if (opts.allowSourceDependentWithoutSource) {
      if (tok === "so-called" || tok === "supposedly" || tok === "allegedly" || tok === "purportedly" || tok === "tapestry") continue;
    }
    hits.push(m[0]);
  }
  return hits;
}

/**
 * Verify balanced English curly double quotes across a sequence of paragraphs or note blocks,
 * supporting standard multi-paragraph quotation openers (a continuation paragraph opens with “ without
 * increasing nesting depth).
 */
export function checkDoubleQuotes(paragraphs: readonly string[]): string | null {
  let depth = 0;
  for (let i = 0; i < paragraphs.length; i++) {
    let s = paragraphs[i]!;
    if (depth > 0 && s.startsWith("“")) s = s.slice(1);
    for (const ch of s) {
      if (ch === "“") depth++;
      else if (ch === "”") {
        depth--;
        if (depth < 0) return `unmatched closing ” at block ${i + 1}`;
      }
    }
  }
  return depth === 0 ? null : `${depth} unclosed “ at end`;
}

/** Untranslated German citation abbreviations leaked into English prose or footnotes. */
export const GERMAN_ABBREV_RE = /(?<!\p{L})(?:S\.\s*\d|Bd\.\s*\d|Anm\.\s*\d|vgl\.\s|fg\.|u\.\s*s\.\s*w\.)/u;

/** Detect untranslated French citation abbreviations in English prose or endnotes (allowing Latin legal titulus). */
export function findFrenchCitationAbbrev(text: string): string | null {
  const direct = /(?<!\p{L})(?:[Éé]pist\.|(?:chap|liv)\.\s*(?:[IVXLCDM]+\b|\d+)|[Tt]omes?\s+(?:[IVXLCDM]+\b|\d+)|Éd\.|n°)/u.exec(text);
  if (direct) return direct[0];
  for (const m of text.matchAll(/(?<!\p{L})t\.\s*(?:[IVXLCDM]+\b|\d+)/gu)) {
    const start = m.index ?? 0;
    const ctx = text.slice(Math.max(0, start - 32), start + m[0].length + 12);
    if (/(?:l\.\s*[IVXLCDM\d]+,\s*|Cod\.|Dig\.|Capit\.)/u.test(ctx)) continue;
    return m[0];
  }
  return null;
}

/** Return punctuation hygiene errors (straight ASCII quotes/apostrophes, raw guillemets) in English prose/notes. */
export function findProsePunctuationIssues(en: string): string[] {
  const issues: string[] = [];
  if (en.includes('"')) issues.push("straight ASCII double quote in English");
  if (en.includes("'")) issues.push("straight ASCII apostrophe in English");
  if (/[«»]/u.test(en)) issues.push("raw guillemet in English");
  return issues;
}

function checkProsePunctuation(where: string, en: string, errors: string[]): void {
  for (const issue of findProsePunctuationIssues(en)) errors.push(`${where}: ${issue}`);
}

/** Read raw Arabic text per row directly from data/conllu/<unit>.conllu (# newpar id + # text lines). */
export function readMuqaddimahConlluArabic(conlluText: string): Map<string, string> {
  const rows = new Map<string, string[]>();
  let currentPid: string | null = null;
  for (const line of conlluText.split("\n")) {
    if (line.startsWith("# newpar id = ")) {
      currentPid = line.slice("# newpar id = ".length).trim();
      rows.set(currentPid, []);
    } else if (line.startsWith("# text = ") && currentPid) {
      rows.get(currentPid)!.push(line.slice("# text = ".length).trim());
    }
  }
  const out = new Map<string, string>();
  for (const [pid, texts] of rows) out.set(pid, texts.join(" "));
  return out;
}

/** Verify that every "The edition prints <Arabic>" note quotation exists verbatim in that row's Arabic. */
export function verifyMuqaddimahNoteQuotes(
  notes: ReadonlyMap<string, readonly string[]>,
  arabicByPid: ReadonlyMap<string, string>,
): string[] {
  const errors: string[] = [];
  const PRINTS_RE = /The edition (?:prints|repeats the clause) ([\u0600-\u06FF][\u0600-\u06FF\s.:()«»\-]*[\u0600-\u06FF)])/gu;
  for (const [pid, list] of notes) {
    const ar = arabicByPid.get(pid);
    if (!ar) {
      errors.push(`Note for ${pid} has no Arabic row in CoNLL-U`);
      continue;
    }
    const arNorm = ar.replace(/\s+/gu, " ");
    for (const note of list) {
      for (const match of note.matchAll(PRINTS_RE)) {
        const quoted = match[1]!.replace(/\s+/gu, " ").trim().replace(/[()]+$/u, (m) => (m.startsWith(")") && !match[1]!.includes("(") ? "" : m));
        if (!arNorm.includes(quoted)) {
          errors.push(`Note ${pid} quotes printed Arabic "${quoted}" which is not in the row's CoNLL-U Arabic`);
        }
      }
    }
  }
  return errors;
}

/** The audit's name for each text of the Arabic shelf. */
const ARABIC_TEXT_LABELS: Readonly<Record<(typeof TEXT_IDS)[number], string>> = { muqaddimah: "Muqaddimah", ifada: "Ifāda", futuh: "Futūḥ" };

/** Audit the Arabic shelf's AI-assisted English & translator's notes, text by text. */
async function auditMuqaddimah(): Promise<CheckResult> {
  const errors: string[] = [];
  let rows = 0;
  let noteCount = 0;
  let totalArWords = 0;
  let totalEnWords = 0;

  for (const text of TEXT_IDS) {
    const label = ARABIC_TEXT_LABELS[text];
    const unitsFile = await loadUnits(text);
    const arabicByPid = new Map<string, string>();
    const englishByPid = new Map<string, string>();
    for (const unit of unitsFile.units) {
      const conllu = readTextSync(join(textData(text), "conllu", `${unit.id}.conllu`));
      for (const [pid, arabic] of readMuqaddimahConlluArabic(conllu)) arabicByPid.set(pid, arabic);
      const english = await readEnglish(text, unit);
      const unitLines: string[] = [];
      for (const [pid, en] of english) {
        englishByPid.set(pid, en);
        unitLines.push(en);
        const ar = arabicByPid.get(pid) ?? "";
        const aw = ar.split(/\s+/u).filter(Boolean).length;
        const ew = en.split(/\s+/u).filter(Boolean).length;
        totalArWords += aw;
        totalEnWords += ew;
        if (aw >= 25) {
          const ratio = ew / aw;
          if (ratio < 1.15 || ratio > 2.4) {
            errors.push(`${label} ${pid}: word-ratio outlier en/ar=${ratio.toFixed(2)} (ar=${aw}, en=${ew})`);
          }
        }
        if (/\p{Script=Arabic}/u.test(en)) errors.push(`${label} ${pid}: Arabic script left in the English`);
        checkProsePunctuation(`${label} ${pid}`, en, errors);
        for (const m of unlicensedHedges(en, ar, "ar")) {
          errors.push(`${label} ${pid}: suspicious hedge/modernism marker "${m}"`);
        }
      }
      const qErr = checkDoubleQuotes(unitLines);
      if (qErr) errors.push(`${label} ${unit.id}: ${qErr}`);
    }

    const notes = await readNotes(text, new Set(englishByPid.keys()));
    for (const [pid, list] of notes) {
      noteCount += list.length;
      for (const note of list) {
        checkProsePunctuation(`${label} note ${pid}`, note, errors);
        for (const m of unlicensedHedges(note, undefined, "ar")) {
          errors.push(`${label} note ${pid}: suspicious hedge/modernism marker "${m}"`);
        }
      }
    }
    errors.push(...verifyMuqaddimahNoteQuotes(notes, arabicByPid));
    rows += englishByPid.size;
  }

  return {
    name: `Arabic shelf: ${TEXT_IDS.map((text) => ARABIC_TEXT_LABELS[text]).join(", ")} (AI-assisted English + notes)`,
    status: errors.length ? "fail" : "pass",
    detail: `${rows} rows (ar=${totalArWords.toLocaleString("en")}w, en=${totalEnWords.toLocaleString("en")}w, en/ar=${(totalEnWords / totalArWords).toFixed(2)}), ${noteCount} notes verified`,
    errors,
  };
}

const BOGDANOV_DATA = join(ROOT, "corpora", "russian-radicals", "bogdanov", "data");

/** The hedge markers in `en` that the Russian `ru` does not license (так называемый is a literal “so-called”). */
export const bogdanovHedges = (ru: string, en: string): string[] => unlicensedHedges(en, ru, "ru");

interface RussianNoteFileSpec {
  path: string;
  allowNonRowKeys?: RegExp | ((key: string, validRowKeys: ReadonlySet<string>) => boolean);
  allowSoCalledKeys?: ReadonlySet<string>;
}

interface RussianCorpusSpec {
  name: string;
  label: string;
  reader: string;
  /** Each unit's directory, its work's slug, and the term base scope its paragraphs are checked against, if any. */
  units: readonly { unit: string; dir: string; slug?: string; terms?: TermScope }[];
  chunked: boolean;
  strictCache?: boolean;
  extraKeyRe?: RegExp;
  noteFiles: readonly RussianNoteFileSpec[];
}

/** Shared offline audit for Russian CoNLL-U AI-translated corpora (Bogdanov, Mikhailovsky, Tkachev, Klyuchevsky). */
function auditRussianCorpus(spec: RussianCorpusSpec): CheckResult {
  if (spec.units.length > 0 && !spec.units.some(({ unit, dir }) => hasReadable(join(dir, "conllu", `${unit}.conllu`)))) {
    const detail = `CoNLL-U absent; run READER=${spec.reader} bun run fetch`;
    return { name: spec.name, status: spec.strictCache ? "fail" : "skip", detail, errors: spec.strictCache ? [`${spec.label}: ${detail}`] : [] };
  }
  const errors: string[] = [];
  let rows = 0;
  let ruWords = 0;
  let enWords = 0;
  let termChecks = 0;
  let noteCount = 0;
  const validRowKeys = new Set<string>();
  const ruBySlugRow = new Map<string, string>();

  for (const { unit, dir, slug, terms } of spec.units) {
    const conlluText = readTextSync(join(dir, "conllu", `${unit}.conllu`));
    const ruPars = spec.chunked
      ? new Map(chunkSection(parseConlluUnit(conlluText, unit, RUSSIAN)).map((c) => [c.id, c.text]))
      : new Map(parseConlluUnit(conlluText, unit, RUSSIAN).map((p) => [String(p.par), p.text]));
    const en = parseTsvMap(readFileSync(join(dir, "en", `${unit}.tsv`), "utf-8"), `${spec.label} en/${unit}.tsv`);
    const unitEnLines: string[] = [];

    for (const [key, text] of en) {
      if (!text.trim()) errors.push(`${spec.label} ${unit} ${key}: empty English`);
      if (!ruPars.has(key)) {
        if (spec.extraKeyRe?.test(key)) {
          if (/\p{Script=Cyrillic}/u.test(text)) errors.push(`${spec.label} ${unit} ${key}: Cyrillic left in the English`);
          checkProsePunctuation(`${spec.label} ${unit} ${key}`, text, errors);
          for (const m of unlicensedHedges(text, undefined, "ru")) {
            errors.push(`${spec.label} ${unit} ${key}: suspicious hedge/modernism marker "${m}"`);
          }
        } else {
          errors.push(`${spec.label} ${unit}: English row ${key} has no Russian paragraph`);
        }
      }
    }

    for (const [key, ru] of ruPars) {
      const slugKey = `${slug ?? unit}:${key}`;
      validRowKeys.add(slugKey);
      ruBySlugRow.set(slugKey, ru);
      const text = en.get(key);
      const where = `${spec.label} ${slug ?? unit} ${key}`;
      if (!text) {
        errors.push(`${where}: no English`);
        continue;
      }
      rows++;
      unitEnLines.push(text);
      const rw = alphaWords(ru);
      const ew = alphaWords(text);
      ruWords += rw;
      enWords += ew;
      if (rw >= 25 && (ew / rw < 0.85 || ew / rw > 1.9)) {
        errors.push(`${where}: word-ratio outlier en/ru=${(ew / rw).toFixed(2)} (ru=${rw}, en=${ew})`);
      }
      if (/\p{Script=Cyrillic}/u.test(text)) errors.push(`${where}: Cyrillic left in the English`);
      checkProsePunctuation(where, text, errors);
      for (const m of unlicensedHedges(text, ru, "ru")) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }
      if (terms && slug) {
        termChecks++;
        for (const t of missingTerms(terms, ru, text, `${slug}:${key}`)) {
          errors.push(`${where}: "${t.ru.source}" should be rendered “${t.rendering}”`);
        }
      }
    }
    const qErr = checkDoubleQuotes(unitEnLines);
    if (qErr) errors.push(`${spec.label} ${unit}: ${qErr}`);
  }

  for (const nf of spec.noteFiles) {
    if (!existsSync(nf.path)) continue;
    const notes = parseTsvMap(readFileSync(nf.path, "utf-8"), `${spec.label} notes.tsv`);
    for (const [key, text] of notes) {
      noteCount++;
      const where = `${spec.label} note ${key}`;
      if (!text.trim()) errors.push(`${where}: empty note`);
      const nonRowAllowed =
        typeof nf.allowNonRowKeys === "function"
          ? nf.allowNonRowKeys(key, validRowKeys)
          : nf.allowNonRowKeys?.test(key) ?? false;
      if (!validRowKeys.has(key) && !nonRowAllowed) {
        errors.push(`${where}: note key does not match any row`);
      }
      for (const m of unlicensedHedges(text, undefined, "ru", {
        allowSourceDependentWithoutSource: nf.allowSoCalledKeys?.has(key) ?? false,
      })) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }
      const qErr = checkDoubleQuotes([text]);
      if (qErr) errors.push(`${where}: ${qErr}`);
      // Verify unquoted/quoted Cyrillic "prints ..." claims against the anchored row's CoNLL-U Russian.
      const rowRu = ruBySlugRow.get(key);
      if (rowRu) {
        const m = /\bprints (?:the (?:OCR (?:error|slip|typo)|misprint) )?(?:“)?([\u0400-\u04FF][\u0400-\u04FF\s-]*[\u0400-\u04FF])(?:”)?/u.exec(text);
        if (m && !rowRu.includes(m[1]!) && !text.includes("in the next row")) {
          errors.push(`${where}: quotes printed Russian "${m[1]}" not found in row's CoNLL-U Russian`);
        }
      }
    }
  }

  const extras: string[] = [];
  if (termChecks) extras.push(`${termChecks} term-base rows`);
  if (noteCount) extras.push(`${noteCount} notes`);
  return {
    name: spec.name,
    status: errors.length ? "fail" : "pass",
    detail: `${rows} rows (ru=${ruWords.toLocaleString("en")}w, en=${enWords.toLocaleString("en")}w, en/ru=${(enWords / ruWords).toFixed(2)})${extras.length ? `, ${extras.join(", ")}` : ""}`,
    errors,
  };
}

const TEKTOLOGY_SLUGS: ReadonlySet<string> = new Set(TEKTOLOGY_WORKS.map((w) => w.slug));

/** Validate a non-row note key in Tektology's notes.tsv: FB2 author footnotes (excluding editorial notes) or moved/added notes. */
export function isValidTektologyNonRowNoteKey(key: string, validRowKeys: ReadonlySet<string>): boolean {
  if (/^n_?[1-9]\d*$/u.test(key)) return !EDITORIAL_NOTES.has(key);
  const m = /^(tektology-[a-z0-9-]+)-(par|note)([1-9]\d*)$/u.exec(key);
  if (!m) return false;
  const [, slug, kind, num] = m;
  if (!TEKTOLOGY_SLUGS.has(slug!)) return false;
  return kind === "par" || validRowKeys.has(`${slug}:${num}`);
}

/** Tektology footnotes whose Russian source literally prints «так называемый» (verified in FB2). */
const TEKTOLOGY_SO_CALLED_NOTES: ReadonlySet<string> = new Set(["n11", "n67"]);

/** Audit the Bogdanov edition's English against the vendored Russian CoNLL-U. */
export function auditBogdanov(strictCache = false): CheckResult {
  return auditRussianCorpus({
    name: "Bogdanov (AI-assisted English, notes & term base)",
    label: "Bogdanov",
    reader: "russian-radicals",
    chunked: false,
    strictCache,
    extraKeyRe: /^[hf]\d+$/u,
    units: [
      ...Object.keys(BOGDANOV_CONLLU).map((unit) => ({
        unit,
        dir: BOGDANOV_DATA,
        slug: EMPIRIOMONISM_WORKS.find((w) => unit.startsWith(`${w.key}-`))?.slug,
        terms: "empiriomonism" as const,
      })),
      ...Object.keys(TEKTOLOGY_CONLLU_SHA).map((unit) => ({
        unit,
        dir: join(BOGDANOV_DATA, "tektology"),
        slug: TEKTOLOGY_WORKS.find((w) => unit.startsWith(`t${w.key}-`))?.slug,
        terms: "tektology" as const,
      })),
    ],
    noteFiles: [
      { path: join(BOGDANOV_DATA, "notes.tsv"), allowNonRowKeys: /^n_[1-9]\d*$/u },
      {
        path: join(BOGDANOV_DATA, "tektology", "notes.tsv"),
        allowNonRowKeys: isValidTektologyNonRowNoteKey,
        allowSoCalledKeys: TEKTOLOGY_SO_CALLED_NOTES,
      },
    ],
  });
}

function listUnits(dir: string, ...exts: string[]): string[] {
  const names = new Set<string>();
  for (const f of readdirSync(dir)) {
    const ext = exts.find((e) => f.endsWith(e));
    if (ext) names.add(f.slice(0, -ext.length));
  }
  return [...names].sort();
}

/** `path` is the corpus directory under corpora/, e.g. "klyuchevsky" or "russian-radicals/tkachev"; its last part labels the messages. */
function auditChunkedRussian(path: string, name: string, strictCache = false, allowNonRowKeys?: RegExp): CheckResult {
  const dir = join(ROOT, "corpora", path, "data");
  return auditRussianCorpus({
    name,
    label: basename(path),
    reader: path.split("/")[0]!,
    chunked: true,
    strictCache,
    extraKeyRe: /^h\d+$/u,
    units: listUnits(join(dir, "en"), ".tsv").map((unit) => ({ unit, dir })),
    noteFiles: [{ path: join(dir, "notes.tsv"), allowNonRowKeys }],
  });
}

/** Shared German en/de ratio bounds (reused by corpora/altertum/audit.test.ts so thresholds cannot drift). */
export const GERMAN_MIN_RATIO = 0.8;
export const ALTERTUM_MIN_RATIO = 0.9;
export const ALTERTUM_MIN_RATIO_WORDS = 12;
export const GERMAN_MAX_RATIO = 2.0;

interface GermanCorpusSpec {
  id: string;
  name: string;
  minRatioWords: number;
  minRatio?: number;
  slugs: readonly string[];
  perWorkNotes?: boolean;
}

/** Shared offline audit for German de/en TSV AI-translated corpora (GCR, Altertum). */
function auditGermanCorpus(spec: GermanCorpusSpec): CheckResult {
  const errors: string[] = [];
  const dataDir = join(ROOT, "corpora", spec.id, "data");
  const minRatio = spec.minRatio ?? GERMAN_MIN_RATIO;
  let rows = 0;
  let deWords = 0;
  let enWords = 0;
  let noteCount = 0;
  const deBySlugPar = new Map<string, string>();
  const declaredNoteIds = new Set<string>();

  for (const slug of spec.slugs) {
    const src = parseSourceTsv(readFileSync(join(dataDir, "de", `${slug}.tsv`), "utf-8"), `${spec.id} de/${slug}.tsv`);
    const enMap = parseTsvMap(readFileSync(join(dataDir, "en", `${slug}.tsv`), "utf-8"), `${spec.id} en/${slug}.tsv`);
    const parKeys = new Set(src.paragraphs.map((p) => String(p.par)));
    for (const k of enMap.keys()) {
      if (!parKeys.has(k)) errors.push(`${spec.id} ${slug}: orphan English row ${k}`);
    }
    for (const rec of src.records) {
      if (rec.kind === "head") {
        checkProsePunctuation(`${spec.id} ${slug} heading ${rec.id}`, rec.en, errors);
        if (GERMAN_ABBREV_RE.test(rec.en)) errors.push(`${spec.id} ${slug} heading ${rec.id}: German abbreviation left in English`);
      }
    }

    const unitLines: string[] = [];
    const proseMarkers = new Set<string>();
    for (const p of src.paragraphs) {
      const key = String(p.par);
      const slugKey = `${slug}:${key}`;
      deBySlugPar.set(slugKey, p.text);
      for (const nid of p.noteIds) declaredNoteIds.add(nid);
      const en = enMap.get(key);
      const where = `${spec.id} ${slug}:${key}`;
      if (!en?.trim()) {
        errors.push(`${where}: missing or empty English`);
        continue;
      }
      rows++;
      unitLines.push(en);
      const parMarkers = [...en.matchAll(/\{(\d+-(?:\d+|\*+))\}/gu)].map((m) => m[1]!);
      for (const id of parMarkers) proseMarkers.add(id);
      if (spec.perWorkNotes && (parMarkers.length !== p.noteIds.length || parMarkers.some((id, idx) => id !== p.noteIds[idx]))) {
        errors.push(`${where}: English note markers {${parMarkers.join(",")}} != source noteIds [${p.noteIds.join(",")}]`);
      }
      const enClean = en.replace(/\{\d+-(?:\d+|\*+)\}/gu, "");
      const dw = alphaWords(p.text);
      const ew = alphaWords(enClean);
      deWords += dw;
      enWords += ew;
      if (dw >= spec.minRatioWords && (ew / dw < minRatio || ew / dw > GERMAN_MAX_RATIO)) {
        errors.push(`${where}: word-ratio outlier en/de=${(ew / dw).toFixed(2)} (de=${dw}, en=${ew})`);
      }
      checkProsePunctuation(where, en, errors);
      if (GERMAN_ABBREV_RE.test(en)) errors.push(`${where}: German citation abbreviation left in English`);
      for (const m of unlicensedHedges(en, p.text, "de")) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }
    }
    const qErr = checkDoubleQuotes(unitLines);
    if (qErr) errors.push(`${spec.id} ${slug}: ${qErr}`);

    if (spec.perWorkNotes) {
      const notePath = join(dataDir, "notes", `${slug}.tsv`);
      const fnKeys = new Set<string>();
      if (existsSync(notePath)) {
        const fnMap = parseTsvMap(readFileSync(notePath, "utf-8"), `${spec.id} notes/${slug}.tsv`);
        for (const [id, val] of fnMap) {
          fnKeys.add(id);
          noteCount++;
          const [deFn = "", enFn = ""] = val.split("\t");
          const where = `${spec.id} ${slug} note ${id}`;
          if (!enFn.trim()) {
            errors.push(`${where}: empty English footnote`);
            continue;
          }
          const dw = alphaWords(deFn);
          const ew = alphaWords(enFn);
          if (dw >= spec.minRatioWords && (ew / dw < minRatio || ew / dw > GERMAN_MAX_RATIO)) {
            errors.push(`${where}: word-ratio outlier en/de=${(ew / dw).toFixed(2)} (de=${dw}, en=${ew})`);
          }
          checkProsePunctuation(where, enFn, errors);
          if (GERMAN_ABBREV_RE.test(enFn)) errors.push(`${where}: German citation abbreviation left in English`);
          for (const m of unlicensedHedges(enFn, deFn, "de")) {
            errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
          }
          const fqErr = checkDoubleQuotes([enFn]);
          if (fqErr) errors.push(`${where}: ${fqErr}`);
        }
      }
      for (const id of proseMarkers) {
        if (!fnKeys.has(id)) errors.push(`${spec.id} ${slug}: prose marker {${id}} has no footnote`);
      }
      for (const id of fnKeys) {
        if (!proseMarkers.has(id)) errors.push(`${spec.id} ${slug}: footnote ${id} has no prose marker`);
      }
    }
  }

  const singleNotesPath = join(dataDir, "notes.tsv");
  if (!spec.perWorkNotes && existsSync(singleNotesPath)) {
    const notes = parseTsvMap(readFileSync(singleNotesPath, "utf-8"), `${spec.id} notes.tsv`);
    for (const id of declaredNoteIds) {
      if (!notes.has(id)) errors.push(`${spec.id}: declared noteId "${id}" missing from notes.tsv`);
    }
    for (const [key, note] of notes) {
      noteCount++;
      const where = `${spec.id} note ${key}`;
      if (!note.trim()) errors.push(`${where}: empty note`);
      if (!declaredNoteIds.has(key) && !deBySlugPar.has(key)) {
        errors.push(`${where}: note key matches neither declared noteId nor <slug>:<par>`);
      }
      checkProsePunctuation(where, note, errors);
      for (const m of unlicensedHedges(note, undefined, "de")) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }
      const qErr = checkDoubleQuotes([note]);
      if (qErr) errors.push(`${where}: ${qErr}`);
      const m = /The pinned German text prints “([^”]+)”/u.exec(note);
      if (m) {
        const de = deBySlugPar.get(key) ?? "";
        const q = m[1]!.replace(/,$/u, "");
        if (!de.includes(q)) errors.push(`${where}: printed German "${q}" not found in de/${key}`);
      }
    }
  }

  return {
    name: spec.name,
    status: errors.length ? "fail" : "pass",
    detail: `${rows} rows (de=${deWords.toLocaleString("en")}w, en=${enWords.toLocaleString("en")}w, en/de=${(enWords / deWords).toFixed(2)}), ${noteCount} notes verified`,
    errors,
  };
}

/** Audit Michelet's Histoire de France (Tomes I–XII) offline + cache-aware French alignment checks. */
export function auditFrenchHistory(
  strictCache = false,
  opts: { cacheDir?: string } = {},
): CheckResult {
  const errors: string[] = [];
  const dataDir = join(ROOT, "corpora", "french-history", "data");
  const cacheDir = opts.cacheDir ?? join(ROOT, ".cache", "sources", "french-history");
  const files = readdirSync(dataDir).filter((f) => f.startsWith("michelet-") && f.endsWith(".json")).sort();
  let rows = 0;
  let notes = 0;
  let cachedTomes = 0;
  const missingTomes: number[] = [];

  for (const tome of FRENCH_TOMES) {
    const prefix = `michelet-t${tome}-`;
    const noteFile = `${prefix}notes.json`;
    const secFiles = files.filter((f) => f.startsWith(prefix) && f !== noteFile);
    const noteObj = existsSync(join(dataDir, noteFile))
      ? (JSON.parse(readFileSync(join(dataDir, noteFile), "utf-8")) as Record<string, string[]>)
      : {};
    const definedNotes = new Set(Object.keys(noteObj));
    const uncalled = new Set(Object.keys(FRENCH_LAYOUTS[tome].uncalledNotes ?? {}));
    const calledNotes = new Set<string>();
    const draftsBySlug = new Map<string, { id: number; en: string; note?: string }[]>();

    for (const f of secFiles) {
      const slug = f.slice(0, -5);
      const list = JSON.parse(readFileSync(join(dataDir, f), "utf-8")) as { id: number; en: string; note?: string }[];
      draftsBySlug.set(slug, list);
      const seenIds = new Set<number>();
      const sectionLines: string[] = [];
      for (const row of list) {
        rows++;
        const where = `Michelet ${slug}#${row.id}`;
        if (seenIds.has(row.id)) errors.push(`${where}: duplicate row id`);
        seenIds.add(row.id);
        if (!row.en?.trim()) {
          errors.push(`${where}: empty English`);
          continue;
        }
        sectionLines.push(row.en);
        checkProsePunctuation(where, row.en, errors);
        const abbrev = findFrenchCitationAbbrev(row.en);
        if (abbrev) errors.push(`${where}: untranslated French abbreviation "${abbrev}"`);
        for (const m of unlicensedHedges(row.en, undefined, "fr", { allowSourceDependentWithoutSource: true })) {
          errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
        }
        for (const cm of row.en.matchAll(/\[(\d+)\]/gu)) {
          const n = cm[1]!;
          if (calledNotes.has(n)) errors.push(`${where}: duplicate note call [${n}] in tome ${tome}`);
          calledNotes.add(n);
          if (!definedNotes.has(n)) errors.push(`${where}: note call [${n}] missing from ${noteFile}`);
        }
        if (row.note !== undefined) {
          if (!row.note.trim()) errors.push(`${where}: empty reader note`);
          checkProsePunctuation(`${where} note`, row.note, errors);
        }
      }
      const qErr = checkDoubleQuotes(sectionLines);
      if (qErr) errors.push(`Michelet ${slug}: ${qErr}`);
    }

    for (const [n, blocks] of Object.entries(noteObj)) {
      notes++;
      const where = `Michelet t${tome} note ${n}`;
      if (!calledNotes.has(n) && !uncalled.has(n)) errors.push(`${where}: uncalled endnote`);
      if (!Array.isArray(blocks) || !blocks.length || blocks.some((b) => !b.trim())) {
        errors.push(`${where}: empty note block`);
        continue;
      }
      const proseBlocks: string[] = [];
      for (const [i, blk] of blocks.entries()) {
        if (blk.startsWith('{"rows":')) {
          // Structured table note block (rendered by corpora/french-history/note-html.ts).
          try {
            const tbl = JSON.parse(blk) as { rows?: unknown[] };
            if (!Array.isArray(tbl.rows)) errors.push(`${where}[${i}]: malformed table block`);
          } catch {
            errors.push(`${where}[${i}]: invalid JSON in table block`);
          }
          continue;
        }
        proseBlocks.push(blk);
        checkProsePunctuation(`${where}[${i}]`, blk, errors);
        const abbrev = findFrenchCitationAbbrev(blk);
        if (abbrev) errors.push(`${where}[${i}]: untranslated French abbreviation "${abbrev}"`);
        for (const m of unlicensedHedges(blk, undefined, "fr", { allowSourceDependentWithoutSource: true })) {
          errors.push(`${where}[${i}]: suspicious hedge/modernism marker "${m}"`);
        }
      }
      const qErr = checkDoubleQuotes(proseBlocks);
      if (qErr) errors.push(`${where}: ${qErr}`);
    }

    // Cache-aware French-vs-English ratio and source-licensed hedge checks.
    const htmlPath = join(cacheDir, frenchHtmlFile(tome));
    if (existsSync(htmlPath)) {
      cachedTomes++;
      const bytes = readFileSync(htmlPath);
      const charset = /<meta[^>]*charset=([\w-]+)/iu.exec(bytes.subarray(0, 1024).toString("ascii"))?.[1] ?? "utf-8";
      const $ = load(new TextDecoder(charset).decode(bytes));
      const volume = extractVolume($, tome);
      const frNotes = extractEndnotes($, tome);
      for (const sec of volume) {
        const enRows = draftsBySlug.get(sec.slug);
        if (!enRows) continue;
        if (enRows.length !== sec.rows.length) {
          errors.push(`Michelet ${sec.slug}: ${enRows.length} English rows vs ${sec.rows.length} French rows`);
          continue;
        }
        for (let i = 0; i < sec.rows.length; i++) {
          const fr = sec.rows[i]!.fr;
          const en = enRows[i]!.en;
          const fw = alphaWords(fr);
          const ew = alphaWords(en);
          if (fw >= 25 && (ew / fw < 0.65 || ew / fw > 1.85)) {
            errors.push(`Michelet ${sec.slug}#${i + 1}: word-ratio outlier en/fr=${(ew / fw).toFixed(2)} (fr=${fw}, en=${ew})`);
          }
          for (const m of unlicensedHedges(en, fr, "fr")) {
            errors.push(`Michelet ${sec.slug}#${i + 1}: unlicensed hedge/modernism marker "${m}"`);
          }
        }
      }
      for (const [n, blocks] of Object.entries(noteObj)) {
        const fr = (frNotes.get(n) ?? []).join(" ");
        const en = blocks.join(" ");
        const fw = alphaWords(fr);
        const ew = alphaWords(en);
        if (fw >= 25 && (ew / fw < 0.65 || ew / fw > 1.85)) {
          errors.push(`Michelet t${tome} note ${n}: word-ratio outlier en/fr=${(ew / fw).toFixed(2)} (fr=${fw}, en=${ew})`);
        }
        for (const m of unlicensedHedges(en, fr, "fr")) {
          errors.push(`Michelet t${tome} note ${n}: unlicensed hedge/modernism marker "${m}"`);
        }
      }
    } else {
      missingTomes.push(tome);
    }
  }

  if (missingTomes.length) {
    const offlineErrors = errors.length;
    if (strictCache) {
      errors.push(
        `Missing cached French HTML for ${missingTomes.length}/${FRENCH_TOMES.length} tomes (${missingTomes.map((t) => `t${t}`).join(", ")}) in ${cacheDir}`,
      );
    }
    const offlineNote = offlineErrors ? "offline check failed" : "offline OK";
    return {
      name: "Michelet (Histoire de France, Tomes I–XII)",
      status: errors.length ? "fail" : "skip",
      detail: `${rows.toLocaleString("en")} rows, ${notes.toLocaleString("en")} endnotes ${offlineNote}; ${missingTomes.length}/${FRENCH_TOMES.length} tomes skipped (${cachedTomes}/${FRENCH_TOMES.length} cached French HTML checked — row-count, en/fr ratio & source-licensed hedge checks unchecked)`,
      errors,
    };
  }

  return {
    name: "Michelet (Histoire de France, Tomes I–XII)",
    status: errors.length ? "fail" : "pass",
    detail: `${rows.toLocaleString("en")} rows, ${notes.toLocaleString("en")} endnotes verified (${cachedTomes}/${FRENCH_TOMES.length} tomes checked against cached French HTML)`,
    errors,
  };
}

/** Audit a Stanza-tagged Classical Chinese corpus (Han Feizi, Daodejing, Zhuangzi) with AI-assisted English & notes. */
function auditClassicalChineseCorpus(opts: {
  id: string;
  label: string;
  slugs: readonly string[];
}): CheckResult {
  const errors: string[] = [];
  const dataDir = join(ROOT, "corpora", "chinese", opts.id, "data");
  const validRows = new Set<string>();
  let totalRows = 0;
  let totalHan = 0;
  let totalEnWords = 0;

  for (const slug of opts.slugs) {
    const conllu = readTextSync(join(dataDir, "conllu", `${slug}.conllu`));
    const taggedRows = parseClassicalChineseConllu(conllu, slug);
    const enPath = join(dataDir, "en", `${slug}.tsv`);
    if (!existsSync(enPath)) {
      errors.push(`${opts.label} ${slug}: missing data/en/${slug}.tsv`);
      continue;
    }
    const enMap = parseTsvMap(readFileSync(enPath, "utf-8"), `${opts.id}/en/${slug}.tsv`);
    const expectedIds = taggedRows.map((r) => `${slug}.${r.row}`);
    for (const id of expectedIds) validRows.add(id);

    const missing = expectedIds.filter((id) => !enMap.has(id));
    const extra = [...enMap.keys()].filter((id) => !expectedIds.includes(id));
    if (missing.length) errors.push(`${opts.label} ${slug}: missing English rows (${missing.join(", ")})`);
    if (extra.length) errors.push(`${opts.label} ${slug}: extra English rows (${extra.join(", ")})`);

    const enParas: string[] = [];
    for (const row of taggedRows) {
      const id = `${slug}.${row.row}`;
      const en = enMap.get(id);
      if (!en) continue;
      totalRows++;
      enParas.push(en);
      const han = (row.text.match(/\p{Script=Han}/gu) ?? []).length;
      const ew = alphaWords(en);
      totalHan += han;
      totalEnWords += ew;
      if (han >= 30 && (ew / han < 0.55 || ew / han > 3.6)) {
        errors.push(`${opts.label} ${id}: length-ratio outlier en_words/han=${(ew / han).toFixed(2)} (han=${han}, en=${ew})`);
      }
      if (/\p{Script=Han}/u.test(en)) errors.push(`${opts.label} ${id}: stray Han character in English`);
      checkProsePunctuation(`${opts.label} ${id}`, en, errors);
      const qErr = checkDoubleQuotes([en]);
      if (qErr) errors.push(`${opts.label} ${id}: ${qErr}`);
      for (const m of unlicensedHedges(en)) errors.push(`${opts.label} ${id}: unlicensed hedge/modernism marker "${m}"`);
    }
    const chQuoteErr = checkDoubleQuotes(enParas);
    if (chQuoteErr) errors.push(`${opts.label} ${slug}: ${chQuoteErr}`);
  }

  let totalNotes = 0;
  const notesPath = join(dataDir, "notes.tsv");
  if (existsSync(notesPath)) {
    for (const line of readFileSync(notesPath, "utf-8").split("\n")) {
      if (!line.trim()) continue;
      const tab = line.indexOf("\t");
      if (tab < 1) {
        errors.push(`${opts.label} notes.tsv: malformed line ${line.slice(0, 60)}`);
        continue;
      }
      const id = line.slice(0, tab);
      const note = line.slice(tab + 1);
      totalNotes++;
      if (!validRows.has(id)) errors.push(`${opts.label} notes.tsv: orphan note key "${id}"`);
      checkProsePunctuation(`${opts.label} note ${id}`, note, errors);
      const qErr = checkDoubleQuotes([note]);
      if (qErr) errors.push(`${opts.label} note ${id}: ${qErr}`);
      for (const m of unlicensedHedges(note)) errors.push(`${opts.label} note ${id}: unlicensed hedge/modernism marker "${m}"`);
    }
  }

  const ratio = totalHan ? (totalEnWords / totalHan).toFixed(2) : "0.00";
  return {
    name: `${opts.label} (AI-assisted English + notes)`,
    status: errors.length ? "fail" : "pass",
    detail: `${totalRows} rows (${opts.slugs.length} works), ${totalNotes} notes verified (en_words/han=${ratio})`,
    errors,
  };
}

/** Audit Zhanguoce (Kyoto UD + AI-assisted English & notes). */
export function auditZhanguoce(
  strictCache = false,
  opts: { kyotoPath?: string } = {},
): CheckResult {
  const errors: string[] = [];
  const dataDir = join(ROOT, "corpora", "chinese", "zhanguoce", "data");
  const kyotoPath = opts.kyotoPath ?? join(ROOT, ".cache", "sources", "chinese", "zhanguoce", "kyoto.conllu");
  const kyotoByDoc = existsSync(kyotoPath)
    ? new Map(parseKyotoDocs(readFileSync(kyotoPath, "utf-8")).map((d) => [d.id, d]))
    : null;
  if (!kyotoByDoc && strictCache) errors.push(`Zhanguoce: missing ${kyotoPath}`);

  const validRows = new Set<string>();
  let totalRows = 0;
  let totalHan = 0;
  let totalEnWords = 0;

  for (const s of ZHANGUOCE_STRATAGEMS) {
    const enPath = join(dataDir, "en", `${s.slug}.tsv`);
    if (!existsSync(enPath)) {
      errors.push(`Zhanguoce ${s.slug}: missing data/en/${s.slug}.tsv`);
      continue;
    }
    const enMap = parseTsvMap(readFileSync(enPath, "utf-8"), `zhanguoce/en/${s.slug}.tsv`);
    const segs = kyotoByDoc ? segmentZhanguoce(kyotoByDoc.get(s.kyotoDoc)!) : null;
    if (segs) {
      const expectedIds = segs.map((seg) => `${s.slug}.${seg.index}`);
      const missing = expectedIds.filter((id) => !enMap.has(id));
      const extra = [...enMap.keys()].filter((id) => !expectedIds.includes(id));
      if (missing.length) errors.push(`Zhanguoce ${s.slug}: missing English rows (${missing.join(", ")})`);
      if (extra.length) errors.push(`Zhanguoce ${s.slug}: extra English rows (${extra.join(", ")})`);
    }
    const enParas: string[] = [];
    for (const [id, en] of enMap) {
      validRows.add(id);
      totalRows++;
      enParas.push(en);
      const ew = alphaWords(en);
      totalEnWords += ew;
      if (segs) {
        const idx = Number(id.split(".").at(-1));
        const han = segs.find((seg) => seg.index === idx)?.hanCount ?? 0;
        totalHan += han;
        if (han >= 30 && (ew / han < 0.55 || ew / han > 3.6)) {
          errors.push(`Zhanguoce ${id}: length-ratio outlier en_words/han=${(ew / han).toFixed(2)} (han=${han}, en=${ew})`);
        }
      }
      if (/\p{Script=Han}/u.test(en)) errors.push(`Zhanguoce ${id}: stray Han character in English`);
      checkProsePunctuation(`Zhanguoce ${id}`, en, errors);
      const qErr = checkDoubleQuotes([en]);
      if (qErr) errors.push(`Zhanguoce ${id}: ${qErr}`);
      for (const m of unlicensedHedges(en)) errors.push(`Zhanguoce ${id}: unlicensed hedge/modernism marker "${m}"`);
    }
    const chQuoteErr = checkDoubleQuotes(enParas);
    if (chQuoteErr) errors.push(`Zhanguoce ${s.slug}: ${chQuoteErr}`);
  }

  let totalNotes = 0;
  const notesPath = join(dataDir, "notes.tsv");
  if (existsSync(notesPath)) {
    for (const line of readFileSync(notesPath, "utf-8").split("\n")) {
      if (!line.trim()) continue;
      const tab = line.indexOf("\t");
      if (tab < 1) {
        errors.push(`Zhanguoce notes.tsv: malformed line ${line.slice(0, 60)}`);
        continue;
      }
      const id = line.slice(0, tab);
      const note = line.slice(tab + 1);
      totalNotes++;
      if (!validRows.has(id)) errors.push(`Zhanguoce notes.tsv: orphan note key "${id}"`);
      checkProsePunctuation(`Zhanguoce note ${id}`, note, errors);
      const qErr = checkDoubleQuotes([note]);
      if (qErr) errors.push(`Zhanguoce note ${id}: ${qErr}`);
      for (const m of unlicensedHedges(note)) errors.push(`Zhanguoce note ${id}: unlicensed hedge/modernism marker "${m}"`);
    }
  }

  if (!kyotoByDoc) {
    const offlineErrors = errors.length - (strictCache ? 1 : 0);
    const offlineNote = offlineErrors > 0 ? "offline check failed" : "offline OK";
    return {
      name: "Zhanguoce (AI-assisted English + notes)",
      status: errors.length ? "fail" : "skip",
      detail: `${totalRows} rows (${ZHANGUOCE_STRATAGEMS.length} stratagems), ${totalNotes} notes ${offlineNote}; 1/1 Kyoto UD cache skipped (${ZHANGUOCE_STRATAGEMS.length} stratagems unchecked for row completeness & en_words/han ratios)`,
      errors,
    };
  }

  return {
    name: "Zhanguoce (AI-assisted English + notes)",
    status: errors.length ? "fail" : "pass",
    detail: `${totalRows} rows (${ZHANGUOCE_STRATAGEMS.length} stratagems), ${totalNotes} notes verified (en_words/han=${(totalEnWords / totalHan).toFixed(2)})`,
    errors,
  };
}

/** Audit Fustel de Coulanges — La Cité antique and the Histoire des institutions (AI-assisted English + bilingual footnotes). */
export function auditFustel(): CheckResult {
  const errors: string[] = [];
  const dataDir = join(ROOT, "corpora", "french-scholarship", "fustel", "data");
  let rows = 0;
  let frWords = 0;
  let enWords = 0;
  let noteCount = 0;

  for (const slug of FUSTEL_SLUGS) {
    const src = parseSourceTsv(readFileSync(join(dataDir, "fr", `${slug}.tsv`), "utf-8"), `fustel fr/${slug}.tsv`);
    const enMap = parseTsvMap(readFileSync(join(dataDir, "en", `${slug}.tsv`), "utf-8"), `fustel en/${slug}.tsv`);
    const parKeys = new Set(src.paragraphs.map((p) => String(p.par)));
    for (const k of enMap.keys()) {
      if (!parKeys.has(k)) errors.push(`Fustel ${slug}: orphan English row ${k}`);
    }
    for (const rec of src.records) {
      if (rec.kind === "head") {
        const where = `Fustel ${slug} heading ${rec.id}`;
        checkProsePunctuation(where, rec.en, errors);
        const abbrev = findFrenchCitationAbbrev(rec.en);
        if (abbrev) errors.push(`${where}: untranslated French abbreviation "${abbrev}"`);
        for (const m of unlicensedHedges(rec.en, rec.de, "fr")) {
          errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
        }
      }
    }

    const unitLines: string[] = [];
    const proseMarkers = new Set<string>();
    for (const p of src.paragraphs) {
      const key = String(p.par);
      const where = `Fustel ${slug}:${key}`;
      const en = enMap.get(key);
      if (!en?.trim()) {
        errors.push(`${where}: missing or empty English`);
        continue;
      }
      rows++;
      unitLines.push(en);
      const parMarkers = [...en.matchAll(FUSTEL_NOTE_MARK)].map((m) => m[1]!);
      for (const id of parMarkers) proseMarkers.add(id);
      if (parMarkers.length !== p.noteIds.length || parMarkers.some((id, idx) => id !== p.noteIds[idx])) {
        errors.push(`${where}: English note markers {${parMarkers.join(",")}} != source noteIds [${p.noteIds.join(",")}]`);
      }
      const enClean = en.replace(FUSTEL_NOTE_MARK, "");
      const fw = alphaWords(p.text);
      const ew = alphaWords(enClean);
      frWords += fw;
      enWords += ew;
      if (fw >= 25 && (ew / fw < 0.6 || ew / fw > 1.85)) {
        errors.push(`${where}: word-ratio outlier en/fr=${(ew / fw).toFixed(2)} (fr=${fw}, en=${ew})`);
      }
      checkProsePunctuation(where, en, errors);
      const abbrev = findFrenchCitationAbbrev(en);
      if (abbrev) errors.push(`${where}: untranslated French abbreviation "${abbrev}"`);
      for (const m of unlicensedHedges(en, p.text, "fr")) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }
    }
    const qErr = checkDoubleQuotes(unitLines);
    if (qErr) errors.push(`Fustel ${slug}: ${qErr}`);

    const notePath = join(dataDir, "notes", `${slug}.tsv`);
    const fnKeys = new Set<string>();
    if (existsSync(notePath)) {
      const fnMap = parseTsvMap(readFileSync(notePath, "utf-8"), `fustel notes/${slug}.tsv`);
      for (const [id, val] of fnMap) {
        fnKeys.add(id);
        noteCount++;
        const cols = val.split("\t");
        const where = `Fustel ${slug} note ${id}`;
        if (cols.length !== 2) {
          errors.push(`${where}: expected 2 columns (fr\\ten), got ${cols.length}`);
          continue;
        }
        const [frFn = "", enFn = ""] = cols;
        if (!enFn.trim()) {
          errors.push(`${where}: empty English footnote`);
          continue;
        }
        const fw = alphaWords(frFn);
        const ew = alphaWords(enFn);
        if (fw >= 25 && (ew / fw < 0.6 || ew / fw > 3.2)) {
          errors.push(`${where}: word-ratio outlier en/fr=${(ew / fw).toFixed(2)} (fr=${fw}, en=${ew})`);
        }
        checkProsePunctuation(where, enFn, errors);
        const abbrev = findFrenchCitationAbbrev(enFn);
        if (abbrev) errors.push(`${where}: untranslated French abbreviation "${abbrev}"`);
        for (const m of unlicensedHedges(enFn, frFn, "fr")) {
          errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
        }
        const fqErr = checkDoubleQuotes([enFn]);
        if (fqErr) errors.push(`${where}: ${fqErr}`);
      }
    }
    for (const id of proseMarkers) {
      if (!fnKeys.has(id)) errors.push(`Fustel ${slug}: prose marker {${id}} has no footnote`);
    }
    for (const id of fnKeys) {
      if (!proseMarkers.has(id)) errors.push(`Fustel ${slug}: footnote ${id} has no prose marker`);
    }
  }

  return {
    name: "Fustel de Coulanges (La Cité antique & Histoire des institutions, AI-assisted English + footnotes)",
    status: errors.length ? "fail" : "pass",
    detail: `${rows} rows (${FUSTEL_SLUGS.length} works, fr=${frWords.toLocaleString("en")}w, en=${enWords.toLocaleString("en")}w, en/fr=${(enWords / frWords).toFixed(2)}), ${noteCount} notes verified`,
    errors,
  };
}

/** Audit a single `.en.md` translation file via `parseTranslation` plus heading, note-ref, quote, punctuation, and hedge checks. */
export function auditMarkdownTranslation(
  raw: string,
  label: string,
): { rows: number; notes: number; words: number; errors: string[] } {
  const errors: string[] = [];
  const stripped = raw.replace(/<!--[\s\S]*?-->/gu, "");
  for (const [idx, line] of stripped.split("\n").entries()) {
    const trimmed = line.trim();
    if (trimmed.startsWith("#") && !/^## \S+$/u.test(trimmed)) {
      errors.push(`${label}:${idx + 1}: malformed heading ${JSON.stringify(trimmed)}`);
    }
    if (trimmed === ">") {
      errors.push(`${label}:${idx + 1}: empty note line`);
    }
  }

  let parsed;
  try {
    parsed = parseTranslation(raw, label);
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err));
    return { rows: 0, notes: 0, words: 0, errors };
  }

  if (!parsed.rows.length) {
    errors.push(`${label}: no translated sections`);
    return { rows: 0, notes: 0, words: 0, errors };
  }

  for (const [i, intro] of parsed.intro.entries()) {
    const where = `${label} intro[${i + 1}]`;
    checkProsePunctuation(where, intro, errors);
    const iqErr = checkDoubleQuotes([intro]);
    if (iqErr) errors.push(`${where}: ${iqErr}`);
    for (const m of unlicensedHedges(intro, undefined, undefined, { allowSourceDependentWithoutSource: true })) {
      errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
    }
  }

  const allParagraphs: string[] = [];
  let noteCount = 0;
  let words = 0;
  for (const row of parsed.rows) {
    const rowRefs = new Set<string>();
    const rowNoteDefs = new Set<string>();
    for (const p of row.paragraphs) {
      const where = `${label} #${row.id}`;
      if (!p.text.trim()) {
        errors.push(`${where}: empty paragraph`);
        continue;
      }
      allParagraphs.push(p.text);
      words += alphaWords(p.text);
      checkProsePunctuation(where, p.text, errors);
      for (const m of unlicensedHedges(p.text, undefined, undefined, { allowSourceDependentWithoutSource: true })) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }
      for (const rm of p.text.matchAll(/\[(\d+)\]/gu)) rowRefs.add(rm[1]!);
    }
    for (const [ni, note] of row.notes.entries()) {
      noteCount++;
      const where = `${label} #${row.id} note[${ni + 1}]`;
      if (!note.trim()) {
        errors.push(`${where}: empty note`);
        continue;
      }
      const defMatch = /^\[(\d+)\]\s*/u.exec(note);
      if (defMatch) rowNoteDefs.add(defMatch[1]!);
      checkProsePunctuation(where, note, errors);
      const nqErr = checkDoubleQuotes([note]);
      if (nqErr) errors.push(`${where}: ${nqErr}`);
      for (const m of unlicensedHedges(note, undefined, undefined, { allowSourceDependentWithoutSource: true })) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }
    }
    for (const n of rowRefs) {
      if (!rowNoteDefs.has(n)) errors.push(`${label} #${row.id}: dangling note reference [${n}]`);
    }
    for (const n of rowNoteDefs) {
      if (!rowRefs.has(n)) errors.push(`${label} #${row.id}: unused note definition [${n}]`);
    }
  }

  const qErr = checkDoubleQuotes(allParagraphs);
  if (qErr) errors.push(`${label}: ${qErr}`);
  return { rows: parsed.rows.length, notes: noteCount, words, errors };
}

function walkEnMdFiles(dir: string, out: string[] = []): string[] {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, ent.name);
    if (ent.isDirectory()) walkEnMdFiles(full, out);
    else if (ent.name.endsWith(".en.md")) out.push(full);
  }
  return out;
}

/** Audit all `.en.md` works across Greek, Latin, and Sanskrit corpora. */
export function auditMarkdownTranslations(): CheckResult {
  const errors: string[] = [];
  const files = ["greek", "latin", "sanskrit"]
    .flatMap((c) => walkEnMdFiles(join(ROOT, "corpora", c)))
    .sort();
  let totalRows = 0;
  let totalNotes = 0;
  let totalWords = 0;

  if (!files.length) errors.push("No .en.md translation files found under corpora/{greek,latin,sanskrit}");
  for (const file of files) {
    const label = relative(ROOT, file);
    const res = auditMarkdownTranslation(readFileSync(file, "utf-8"), label);
    totalRows += res.rows;
    totalNotes += res.notes;
    totalWords += res.words;
    errors.push(...res.errors);
  }

  return {
    name: "Classical .en.md works (Greek, Latin, Sanskrit AI-assisted English + notes)",
    status: errors.length ? "fail" : "pass",
    detail: `${files.length} works, ${totalRows.toLocaleString("en")} rows (${totalWords.toLocaleString("en")}w), ${totalNotes.toLocaleString("en")} notes verified`,
    errors,
  };
}

interface WisdomRow {
  id: string;
  original?: string;
  english: string;
  kind?: string;
}

interface WisdomEditionJson {
  source?: unknown;
  links?: unknown;
  rows?: unknown;
  glossary?: unknown;
}

function validateGlossary(
  where: string,
  glossary: unknown,
  errors: string[],
): number {
  if (!glossary || typeof glossary !== "object" || Array.isArray(glossary)) {
    errors.push(`${where}: missing or malformed glossary object`);
    return 0;
  }
  let count = 0;
  for (const [surface, tuple] of Object.entries(glossary as Record<string, unknown>)) {
    count++;
    if (!Array.isArray(tuple) || tuple.length !== 3 || !tuple.every((x) => typeof x === "string" && x.trim().length > 0)) {
      errors.push(`${where} glossary "${surface}": expected [lemma, morph, gloss] non-empty strings`);
      continue;
    }
    const gloss = tuple[2] as string;
    checkProsePunctuation(`${where} glossary "${surface}"`, gloss, errors);
    const qErr = checkDoubleQuotes([gloss]);
    if (qErr) errors.push(`${where} glossary "${surface}": ${qErr}`);
  }
  return count;
}

/** Audit a wisdom JSON corpus (`corpora/arabic/wisdom` or `corpora/persian/wisdom`). */
function auditWisdomCorpus(id: "arabic/wisdom" | "persian/wisdom", name: string): CheckResult {
  const errors: string[] = [];
  const dataDir = join(ROOT, "corpora", id, "data");
  const files = readdirSync(dataDir).filter((f) => f.endsWith(".json")).sort();
  let totalRows = 0;
  let totalWords = 0;
  let totalGlossary = 0;

  if (!files.length) errors.push(`${id}: no JSON files found in ${dataDir}`);
  for (const file of files) {
    const slug = file.slice(0, -5);
    const label = `${id}/${slug}`;
    let parsed: WisdomEditionJson;
    try {
      parsed = JSON.parse(readFileSync(join(dataDir, file), "utf-8")) as WisdomEditionJson;
    } catch (err) {
      errors.push(`${label}: invalid JSON (${err instanceof Error ? err.message : String(err)})`);
      continue;
    }
    if (typeof parsed.source !== "string" || !parsed.source.trim()) errors.push(`${label}: missing source string`);
    if (!Array.isArray(parsed.links) || !parsed.links.length) errors.push(`${label}: missing links array`);
    totalGlossary += validateGlossary(label, parsed.glossary, errors);

    if (!Array.isArray(parsed.rows) || !parsed.rows.length) {
      errors.push(`${label}: missing or empty rows array`);
      continue;
    }

    let prevSection = -1;
    let prevUnit = 0;
    const enLines: string[] = [];
    for (const rawRow of parsed.rows as WisdomRow[]) {
      const idStr = typeof rawRow?.id === "string" ? rawRow.id : "";
      const where = `${label}#${idStr || "?"}`;
      const match = /^(\d+)\.([1-9]\d*)$/u.exec(idStr);
      if (!match) {
        errors.push(`${where}: malformed row id`);
      } else {
        const s = Number(match[1]);
        const u = Number(match[2]);
        if (s < prevSection || u !== (s === prevSection ? prevUnit + 1 : 1)) {
          errors.push(`${where}: out-of-sequence row id after ${prevSection}.${prevUnit}`);
        }
        prevSection = s;
        prevUnit = u;
      }
      if (rawRow.original !== undefined && (typeof rawRow.original !== "string" || !rawRow.original.trim())) {
        errors.push(`${where}: empty original text`);
      }
      if (typeof rawRow?.english !== "string" || !rawRow.english.trim()) {
        errors.push(`${where}: missing or empty English`);
        continue;
      }
      totalRows++;
      const en = rawRow.english;
      enLines.push(en);
      const ew = alphaWords(en);
      totalWords += ew;
      if (typeof rawRow.original === "string") {
        const sw = alphaWords(rawRow.original);
        if (sw >= 25 && (ew / sw < 0.7 || ew / sw > 2.5)) {
          errors.push(`${where}: word-ratio outlier en/src=${(ew / sw).toFixed(2)} (src=${sw}, en=${ew})`);
        }
      }
      if (/\p{Script=Arabic}/u.test(en)) errors.push(`${where}: Arabic/Persian script left in English`);
      checkProsePunctuation(where, en, errors);
      for (const m of unlicensedHedges(en, undefined, undefined, { allowSourceDependentWithoutSource: true })) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }
    }
    const qErr = checkDoubleQuotes(enLines);
    if (qErr) errors.push(`${label}: ${qErr}`);
  }

  return {
    name,
    status: errors.length ? "fail" : "pass",
    detail: `${files.length} works, ${totalRows} rows (${totalWords.toLocaleString("en")}w), ${totalGlossary} glossary entries verified`,
    errors,
  };
}

interface TafhimQuestion {
  topic: string;
  question: string;
  answer: string;
  englishQuestion: string;
  englishAnswer: string;
}

interface TafhimWitnessJson {
  source?: unknown;
  links?: unknown;
  questions?: unknown;
  glossary?: unknown;
}

/** Audit Tafhīm bilingual Arabic/Persian geometry Q&A JSON editions (`corpora/tafhim/data/{ar,fa}.json`). */
export function auditTafhim(): CheckResult {
  const errors: string[] = [];
  const dataDir = join(ROOT, "corpora", "tafhim", "data");
  const witnesses = new Map<string, TafhimQuestion[]>();
  let totalWords = 0;
  let totalGlossary = 0;

  for (const lang of ["ar", "fa"] as const) {
    const label = `tafhim/${lang}`;
    let parsed: TafhimWitnessJson;
    try {
      parsed = JSON.parse(readFileSync(join(dataDir, `${lang}.json`), "utf-8")) as TafhimWitnessJson;
    } catch (err) {
      errors.push(`${label}: invalid JSON (${err instanceof Error ? err.message : String(err)})`);
      continue;
    }
    if (typeof parsed.source !== "string" || !parsed.source.trim()) errors.push(`${label}: missing source string`);
    if (!Array.isArray(parsed.links) || !parsed.links.length) errors.push(`${label}: missing links array`);
    totalGlossary += validateGlossary(label, parsed.glossary, errors);

    if (!Array.isArray(parsed.questions) || !parsed.questions.length) {
      errors.push(`${label}: missing or empty questions array`);
      continue;
    }
    const qs = parsed.questions as TafhimQuestion[];
    witnesses.set(lang, qs);
    const enLines: string[] = [];
    for (const [i, q] of qs.entries()) {
      const where = `${label}#${i + 1}(${q?.topic ?? "?"})`;
      if (!q?.topic?.trim() || !q.question?.trim() || !q.answer?.trim() || !q.englishQuestion?.trim() || !q.englishAnswer?.trim()) {
        errors.push(`${where}: incomplete question/answer fields`);
        continue;
      }
      for (const [field, en, src] of [
        ["englishQuestion", q.englishQuestion, q.question],
        ["englishAnswer", q.englishAnswer, q.answer],
      ] as const) {
        const fWhere = `${where}.${field}`;
        enLines.push(en);
        const ew = alphaWords(en);
        const sw = alphaWords(src);
        totalWords += ew;
        if (sw >= 25 && (ew / sw < 0.7 || ew / sw > 2.5)) {
          errors.push(`${fWhere}: word-ratio outlier en/${lang}=${(ew / sw).toFixed(2)} (${lang}=${sw}, en=${ew})`);
        }
        if (/\p{Script=Arabic}/u.test(en)) errors.push(`${fWhere}: Arabic/Persian script left in English`);
        checkProsePunctuation(fWhere, en, errors);
        for (const m of unlicensedHedges(en, undefined, undefined, { allowSourceDependentWithoutSource: true })) {
          errors.push(`${fWhere}: suspicious hedge/modernism marker "${m}"`);
        }
      }
    }
    const qErr = checkDoubleQuotes(enLines);
    if (qErr) errors.push(`${label}: ${qErr}`);
  }

  const arQs = witnesses.get("ar");
  const faQs = witnesses.get("fa");
  if (arQs && faQs) {
    if (arQs.length !== faQs.length) {
      errors.push(`tafhim: Arabic (${arQs.length}) and Persian (${faQs.length}) question counts differ`);
    } else {
      for (let i = 0; i < arQs.length; i++) {
        if (arQs[i]!.topic !== faQs[i]!.topic) {
          errors.push(`tafhim #${i + 1}: topic mismatch ar="${arQs[i]!.topic}" vs fa="${faQs[i]!.topic}"`);
        }
      }
    }
  }

  const qCount = arQs?.length ?? 0;
  return {
    name: "Tafhīm (Arabic & Persian geometry — AI-assisted English)",
    status: errors.length ? "fail" : "pass",
    detail: `2 witnesses, ${qCount} paired questions (${totalWords.toLocaleString("en")}w), ${totalGlossary} glossary entries verified`,
    errors,
  };
}

interface AlchemyPassage {
  id: string;
  en: string;
  note?: string;
  glosses?: Record<string, string>;
}

/** Audit Latin Alchemy JSON editions and CoNLL-U passage parity (`corpora/latin/alchemy/*.json`). */
export function auditLatinAlchemy(): CheckResult {
  const errors: string[] = [];
  const dir = join(ROOT, "corpora", "latin", "alchemy");
  const slugs = LATIN_ALCHEMY.works.map((w) => w.slug);
  let totalRows = 0;
  let totalNotes = 0;
  let totalWords = 0;

  for (const slug of slugs) {
    const label = `latin/alchemy/${slug}`;
    let passages: AlchemyPassage[];
    try {
      const raw = JSON.parse(readFileSync(join(dir, `${slug}.json`), "utf-8")) as unknown;
      if (!Array.isArray(raw) || !raw.length) {
        errors.push(`${label}: expected non-empty JSON array`);
        continue;
      }
      passages = raw as AlchemyPassage[];
    } catch (err) {
      errors.push(`${label}: invalid JSON (${err instanceof Error ? err.message : String(err)})`);
      continue;
    }

    const conllu = readTextSync(join(dir, `${slug}.conllu`));
    const conlluIds = [...conllu.matchAll(/^# newpar id = (.+)$/gm)].map((m) => m[1]!.trim());
    const jsonIds = passages.map((p) => p?.id ?? "");
    if (conlluIds.length !== jsonIds.length || conlluIds.some((id, idx) => id !== jsonIds[idx])) {
      errors.push(`${label}: JSON passage ids (${jsonIds.length}) do not match CoNLL-U # newpar ids (${conlluIds.length})`);
    }

    const seenIds = new Set<string>();
    const enLines: string[] = [];
    for (const p of passages) {
      const where = `${label}#${p?.id || "?"}`;
      if (!p?.id?.trim()) errors.push(`${where}: missing passage id`);
      else if (seenIds.has(p.id)) errors.push(`${where}: duplicate passage id`);
      else seenIds.add(p.id);

      if (typeof p?.en !== "string" || !p.en.trim()) {
        errors.push(`${where}: missing or empty English`);
        continue;
      }
      totalRows++;
      enLines.push(p.en);
      totalWords += alphaWords(p.en);
      checkProsePunctuation(where, p.en, errors);
      for (const m of unlicensedHedges(p.en, undefined, undefined, { allowSourceDependentWithoutSource: true })) {
        errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      }

      if (p.note !== undefined) {
        totalNotes++;
        if (typeof p.note !== "string" || !p.note.trim()) {
          errors.push(`${where} note: empty note`);
        } else {
          checkProsePunctuation(`${where} note`, p.note, errors);
          const nqErr = checkDoubleQuotes([p.note]);
          if (nqErr) errors.push(`${where} note: ${nqErr}`);
          for (const m of unlicensedHedges(p.note, undefined, undefined, { allowSourceDependentWithoutSource: true })) {
            errors.push(`${where} note: suspicious hedge/modernism marker "${m}"`);
          }
        }
      }

      if (p.glosses !== undefined) {
        if (!p.glosses || typeof p.glosses !== "object" || Array.isArray(p.glosses)) {
          errors.push(`${where}: malformed glosses object`);
        } else {
          for (const [lemma, gloss] of Object.entries(p.glosses)) {
            if (typeof gloss !== "string" || !gloss.trim()) {
              errors.push(`${where} gloss "${lemma}": empty gloss`);
              continue;
            }
            checkProsePunctuation(`${where} gloss "${lemma}"`, gloss, errors);
            const gqErr = checkDoubleQuotes([gloss]);
            if (gqErr) errors.push(`${where} gloss "${lemma}": ${gqErr}`);
          }
        }
      }
    }
    const qErr = checkDoubleQuotes(enLines);
    if (qErr) errors.push(`${label}: ${qErr}`);
  }

  return {
    name: "Latin Alchemy (Hermetic & alchemical anthology — English + notes)",
    status: errors.length ? "fail" : "pass",
    detail: `${slugs.length} works, ${totalRows} passages (${totalWords.toLocaleString("en")}w), ${totalNotes} notes verified`,
    errors,
  };
}

export async function runAudit(opts: { fetchWikisource?: boolean; strictCache?: boolean } = {}): Promise<CheckResult[]> {
  const strict = Boolean(opts.strictCache);
  return [
    auditPrince(strict),
    auditDiscorsi(strict),
    await auditArte(Boolean(opts.fetchWikisource), strict),
    await auditMuqaddimah(),
    auditBogdanov(strict),
    auditChunkedRussian("russian-radicals/mikhailovsky", "Mikhailovsky (AI-assisted English + notes)", strict),
    auditChunkedRussian("russian-radicals/tkachev", "Tkachev (AI-assisted English + notes)", strict, /^[a-z0-9-]+:fn\d+$/u),
    auditChunkedRussian("klyuchevsky", "Klyuchevsky (AI-assisted English + notes)", strict),
    auditGermanCorpus({
      id: "gcr",
      name: "German Conservative Revolution (AI-assisted English + notes)",
      minRatioWords: 25,
      minRatio: GERMAN_MIN_RATIO,
      slugs: listUnits(join(ROOT, "corpora", "gcr", "data", "de"), ".tsv"),
    }),
    auditGermanCorpus({
      id: "altertum",
      name: "German Scholarship on Antiquity (AI-assisted English + footnotes)",
      minRatioWords: ALTERTUM_MIN_RATIO_WORDS,
      minRatio: ALTERTUM_MIN_RATIO,
      slugs: ALTERTUM_SLUGS,
      perWorkNotes: true,
    }),
    auditFrenchHistory(strict),
    auditFustel(),
    auditClassicalChineseCorpus({ id: "hanfeizi", label: "Han Feizi", slugs: HANFEIZI_CHAPTERS.map((c) => c.slug) }),
    auditClassicalChineseCorpus({ id: "daodejing", label: "Daodejing", slugs: DAODEJING_PARTS.map((p) => p.slug) }),
    auditClassicalChineseCorpus({ id: "zhuangzi", label: "Zhuangzi", slugs: ZHUANGZI_CHAPTERS.map((c) => c.slug) }),
    auditZhanguoce(strict),
    auditMarkdownTranslations(),
    auditWisdomCorpus("arabic/wisdom", "Wisdom Arabic (Ḥunayn, Medina, al-Kindī, al-Ṭabarī — AI-assisted English)"),
    auditWisdomCorpus("persian/wisdom", "Wisdom Persian (Bayhaqī Ḥasanak, Ibn Sīnā Dāneshnāma — AI-assisted English)"),
    auditTafhim(),
    auditLatinAlchemy(),
  ];
}

if (import.meta.main) {
  const args = new Set(process.argv.slice(2));
  const results = await runAudit({
    fetchWikisource: args.has("--fetch-wikisource"),
    strictCache: args.has("--strict-cache"),
  });
  let passed = 0;
  let skipped = 0;
  let failedCount = 0;
  for (const r of results) {
    const tag = r.status === "pass" ? "PASS" : r.status === "skip" ? "SKIP" : "FAIL";
    console.log(`[${tag}] ${r.name}: ${r.detail}`);
    for (const err of r.errors) console.log(`  - ${err}`);
    if (r.status === "pass") passed++;
    else if (r.status === "skip") skipped++;
    else failedCount++;
  }
  console.log(
    `\nSummary: ${passed} passed, ${skipped} skipped/partial (missing upstream cache), ${failedCount} failed` +
      (skipped ? " — run with --strict-cache to require upstream caches" : ""),
  );
  if (failedCount) process.exit(1);
}
