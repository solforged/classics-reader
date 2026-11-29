// Audits vendored English translations and AI-assisted prose for covert edits, omitted clauses,
// unaligned segments, LLM hedging markers, and note-to-source consistency.
//
// Checks:
//   1. Machiavelli — Il Principe (Ricci, PG #57037): en/ <-> en-sent/ <-> alignment/ + exact word-stream vs ricci.txt
//   2. Machiavelli — Discorsi (Thomson, PG #10827): en/ <-> en-sent/ <-> alignment/ + exact word-stream & 17 footnotes vs thomson.txt
//   3. Machiavelli — Arte della guerra (Farneworth, English Wikisource): en/ <-> en-sent/ <-> alignment/ + exact word-stream
//      and SHA-256 verification of all 239 pinned Page: revisions when cached (or with --fetch-wikisource)
//   4. Muqaddimah (AI-assisted English + translator's notes): row completeness, en/ar word-ratio bounds,
//      LLM hedging/bowdlerization marker scan, and verification that every "The edition prints <Arabic>"
//      note quotation actually occurs verbatim in that row's CoNLL-U Arabic text.
//   5. Bogdanov (AI-assisted English of Empiriomonism and Tektology): row completeness against the CoNLL-U, en/ru
//      word-ratio bounds, Cyrillic left in the English, the hedging scan, and Tektology's locked term base
//      (corpora/bogdanov/lib/termbase.ts).
//
// Usage:
//   bun run audit:translations                    # run all local + cached upstream checks
//   bun run audit:translations --fetch-wikisource # also fetch & cache Farneworth's 239 pinned Wikisource pages
//   bun run audit:translations --strict-cache     # fail instead of skipping when an upstream cache file is absent
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ARTE_BOOKS, ARTE_WIKISOURCE, PRINCE_UNITS } from "../corpora/machiavelli/sources";
import { DISCORSI_SECTIONS } from "../corpora/machiavelli/discorsi-sources";
import { loadUnits, readEnglish, readNotes } from "../corpora/muqaddimah/lib/units";
import { parseConlluUnit } from "../corpora/bogdanov/lib/conllu";
import { missingTerms } from "../corpora/bogdanov/lib/termbase";
import { CONLLU_SHA as BOGDANOV_CONLLU, TEKTOLOGY_CONLLU_SHA } from "../corpora/bogdanov/sources";
import { TEKTOLOGY_WORKS } from "../corpora/bogdanov/tektology";
import { ROOT } from "./core/outputs";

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

const MACH_DATA = join(ROOT, "corpora", "machiavelli", "data");
const MACH_CACHE = join(ROOT, ".cache", "sources", "machiavelli");
const MUQ_DATA = join(ROOT, "corpora", "muqaddimah", "data");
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
    // Keep original 1775 spelling from {{SIC|orig|corr}} as vendored in corpora/machiavelli/data/arte/en/.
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

  for (const unit of PRINCE_UNITS) {
    const enLines = readFileSync(join(MACH_DATA, "en", `${unit}.txt`), "utf-8")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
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

    allVendored.push(...enWords);
  }

  const ricciPath = join(MACH_CACHE, "ricci.txt");
  if (!existsSync(ricciPath)) {
    const status = errors.length || strictCache ? "fail" : "skip";
    if (strictCache) errors.push(`Missing upstream cache: ${ricciPath}`);
    return {
      name: "Machiavelli: Il Principe (Ricci)",
      status,
      detail: `${allVendored.length.toLocaleString("en")} words internal OK; ricci.txt not cached`,
      errors,
    };
  }

  const raw = readFileSync(ricciPath, "utf-8");
  const sonIdx = raw.indexOf("SON OF PIERO DI MEDICI");
  const start = sonIdx >= 0 ? raw.lastIndexOf("NICCOL", sonIdx) : -1;
  const end = raw.indexOf("*** END OF THE PROJECT GUTENBERG");
  if (start < 0 || end < 0) {
    errors.push("Could not locate body boundaries in .cache/sources/machiavelli/ricci.txt");
  } else {
    const upWords = normalizeWords(raw.slice(start, end));
    // Strip the single "THE PRINCE" book title between the dedication and Chapter I, and trailing "THE END".
    const ch1 = upWords.findIndex((_, i) => upWords[i] === "the" && upWords[i + 1] === "prince" && upWords[i + 2] === "chapter" && upWords[i + 3] === "i");
    if (ch1 >= 0) upWords.splice(ch1, 2);
    if (upWords.at(-2) === "the" && upWords.at(-1) === "end") upWords.splice(-2, 2);
    const diff = firstWordDiff(upWords, allVendored);
    if (diff) errors.push(`Prince vs PG #57037 mismatch at word #${diff.index}: ${diff.context}`);
  }

  return {
    name: "Machiavelli: Il Principe (Ricci)",
    status: errors.length ? "fail" : "pass",
    detail: `${allVendored.length.toLocaleString("en")} words verbatim vs PG #57037, 0 unaligned clauses`,
    errors,
  };
}

/** Audit Machiavelli — Discorsi (Thomson, PG #10827). */
function auditDiscorsi(strictCache: boolean): CheckResult {
  const errors: string[] = [];
  const allVendored: string[] = [];

  for (const section of DISCORSI_SECTIONS) {
    if (section === "0-0") continue; // Dedication has no English in Thomson.
    const enLines = readFileSync(join(MACH_DATA, "discorsi", "en", `${section}.txt`), "utf-8")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const sentRows = readFileSync(join(MACH_DATA, "discorsi", "en-sent", `${section}.tsv`), "utf-8")
      .split("\n")
      .filter((l) => l.trim())
      .slice(1)
      .map((l) => l.split("\t"));
    const alignRows = readFileSync(join(MACH_DATA, "discorsi", "alignment", `${section}.tsv`), "utf-8")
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
    const status = errors.length || strictCache ? "fail" : "skip";
    if (strictCache) errors.push(`Missing upstream cache: ${thomsonPath}`);
    return {
      name: "Machiavelli: Discorsi (Thomson)",
      status,
      detail: `${allVendored.length.toLocaleString("en")} words internal OK; thomson.txt not cached`,
      errors,
    };
  }

  const raw = readFileSync(thomsonPath, "utf-8");
  const prefaceBody = raw.indexOf("Albeit the jealous temper");
  const start = prefaceBody >= 0 ? raw.lastIndexOf("PREFACE", prefaceBody) : -1;
  const end = raw.indexOf("*** END OF THE PROJECT GUTENBERG");
  if (start < 0 || end < 0) {
    errors.push("Could not locate body boundaries in .cache/sources/machiavelli/thomson.txt");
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
      const rows = readFileSync(join(MACH_DATA, "arte", "alignment", `${unit}.tsv`), "utf-8")
        .split("\n")
        .filter((l) => l.trim())
        .slice(1);
      for (const line of rows) {
        for (const tok of line.match(/[A-Za-z0-9._-]+/gu) ?? []) used.add(tok);
      }
    }
    const missing = sentRows.map((r) => r[0]!).filter((id) => !used.has(id));
    if (missing.length) errors.push(`Arte book ${book}: ${missing.length} unaligned clauses (${missing.slice(0, 5).join(", ")})`);

    vendoredByBook.set(book, allWords);
    totalWords += allWords.length;
  }

  let fetched: Record<string, string> | null = null;
  if (existsSync(FARNEWORTH_CACHE)) {
    fetched = JSON.parse(readFileSync(FARNEWORTH_CACHE, "utf-8")) as Record<string, string>;
  } else if (fetchWikisource) {
    fetched = await fetchFarneworthWikisource();
  }

  if (!fetched) {
    const status = errors.length || strictCache ? "fail" : "skip";
    if (strictCache) errors.push(`Missing Wikisource cache: ${FARNEWORTH_CACHE} (run with --fetch-wikisource)`);
    return {
      name: "Machiavelli: Arte della guerra (Farneworth)",
      status,
      detail: `${totalWords.toLocaleString("en")} words internal OK; Wikisource not cached (use --fetch-wikisource)`,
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

/** Audit Muqaddimah AI-assisted English & translator's notes. */
async function auditMuqaddimah(): Promise<CheckResult> {
  const errors: string[] = [];
  const unitsFile = await loadUnits();
  const arabicByPid = new Map<string, string>();
  const englishByPid = new Map<string, string>();

  let totalArWords = 0;
  let totalEnWords = 0;

  for (const unit of unitsFile.units) {
    const conllu = readFileSync(join(MUQ_DATA, "conllu", `${unit.id}.conllu`), "utf-8");
    for (const [pid, text] of readMuqaddimahConlluArabic(conllu)) arabicByPid.set(pid, text);
    const english = await readEnglish(unit);
    for (const [pid, text] of english) {
      englishByPid.set(pid, text);
      const ar = arabicByPid.get(pid) ?? "";
      const aw = ar.split(/\s+/u).filter(Boolean).length;
      const ew = text.split(/\s+/u).filter(Boolean).length;
      totalArWords += aw;
      totalEnWords += ew;
      if (aw >= 25) {
        const ratio = ew / aw;
        if (ratio < 1.15 || ratio > 2.4) {
          errors.push(`Muqaddimah ${pid}: word-ratio outlier en/ar=${ratio.toFixed(2)} (ar=${aw}, en=${ew})`);
        }
      }
      for (const re of HEDGE_MARKERS) {
        const m = re.exec(text);
        if (m) errors.push(`Muqaddimah ${pid}: suspicious hedge/modernism marker "${m[0]}"`);
      }
    }
  }

  const notes = await readNotes(new Set(englishByPid.keys()));
  let noteCount = 0;
  for (const [pid, list] of notes) {
    noteCount += list.length;
    for (const note of list) {
      for (const re of HEDGE_MARKERS) {
        const m = re.exec(note);
        if (m) errors.push(`Muqaddimah note ${pid}: suspicious hedge/modernism marker "${m[0]}"`);
      }
    }
  }
  errors.push(...verifyMuqaddimahNoteQuotes(notes, arabicByPid));

  return {
    name: "Muqaddimah (AI-assisted English + notes)",
    status: errors.length ? "fail" : "pass",
    detail: `${englishByPid.size} rows (ar=${totalArWords.toLocaleString("en")}w, en=${totalEnWords.toLocaleString("en")}w, en/ar=${(totalEnWords / totalArWords).toFixed(2)}), ${noteCount} notes verified`,
    errors,
  };
}

const BOGDANOV_DATA = join(ROOT, "corpora", "bogdanov", "data");

/** The hedge markers in `en` that the Russian `ru` does not license (так называемый is a literal “so-called”). */
export function bogdanovHedges(ru: string, en: string): string[] {
  return HEDGE_MARKERS.flatMap((re) => {
    const m = re.exec(en);
    if (!m) return [];
    if (/so-called/iu.test(m[0]) && /так называем/iu.test(ru)) return [];
    return [m[0]];
  });
}

/** Audit the Bogdanov edition's English against the vendored Russian CoNLL-U. */
export function auditBogdanov(): CheckResult {
  const errors: string[] = [];
  const words = (s: string): number => s.split(/\s+/u).filter(Boolean).length;
  let rows = 0;
  let ruWords = 0;
  let enWords = 0;
  let termChecks = 0;
  const units = [
    ...Object.keys(BOGDANOV_CONLLU).map((unit) => ({ unit, dir: BOGDANOV_DATA, slug: undefined })),
    ...Object.keys(TEKTOLOGY_CONLLU_SHA).map((unit) => ({
      unit,
      dir: join(BOGDANOV_DATA, "tektology"),
      slug: TEKTOLOGY_WORKS.find((w) => unit.startsWith(`t${w.key}-`))?.slug,
    })),
  ];
  for (const { unit, dir, slug } of units) {
    const ruPars = new Map(parseConlluUnit(readFileSync(join(dir, "conllu", `${unit}.conllu`), "utf-8"), unit).map((p) => [String(p.par), p.text]));
    const en = new Map<string, string>();
    for (const line of readFileSync(join(dir, "en", `${unit}.tsv`), "utf-8").split("\n")) {
      if (!line.trim()) continue;
      const tab = line.indexOf("\t");
      en.set(line.slice(0, tab), line.slice(tab + 1));
    }
    for (const key of en.keys()) {
      // Headings h1, h2, … and figures f1, f2, … (alt texts) have no Russian paragraph to pair with.
      if (!ruPars.has(key) && !/^[hf]\d+$/u.test(key)) errors.push(`Bogdanov ${unit}: English row ${key} has no Russian paragraph`);
    }
    for (const [key, ru] of ruPars) {
      const text = en.get(key);
      const where = `Bogdanov ${slug ?? unit} ${key}`;
      if (!text) {
        errors.push(`${where}: no English`);
        continue;
      }
      rows++;
      const rw = words(ru);
      const ew = words(text);
      ruWords += rw;
      enWords += ew;
      if (rw >= 25 && (ew / rw < 0.9 || ew / rw > 1.9)) {
        errors.push(`${where}: word-ratio outlier en/ru=${(ew / rw).toFixed(2)} (ru=${rw}, en=${ew})`);
      }
      if (/\p{Script=Cyrillic}/u.test(text)) errors.push(`${where}: Cyrillic left in the English`);
      for (const m of bogdanovHedges(ru, text)) errors.push(`${where}: suspicious hedge/modernism marker "${m}"`);
      if (slug) {
        termChecks++;
        for (const t of missingTerms(ru, text, `${slug}:${key}`)) {
          errors.push(`${where}: "${t.ru.source}" should be rendered “${t.rendering}”`);
        }
      }
    }
  }
  return {
    name: "Bogdanov (AI-assisted English, Tektology term base)",
    status: errors.length ? "fail" : "pass",
    detail: `${rows} rows (ru=${ruWords.toLocaleString("en")}w, en=${enWords.toLocaleString("en")}w, en/ru=${(enWords / ruWords).toFixed(2)}), ${termChecks} Tektology rows checked against the term base`,
    errors,
  };
}

export async function runAudit(opts: { fetchWikisource?: boolean; strictCache?: boolean } = {}): Promise<CheckResult[]> {
  return [
    auditPrince(Boolean(opts.strictCache)),
    auditDiscorsi(Boolean(opts.strictCache)),
    await auditArte(Boolean(opts.fetchWikisource), Boolean(opts.strictCache)),
    await auditMuqaddimah(),
    auditBogdanov(),
  ];
}

if (import.meta.main) {
  const args = new Set(process.argv.slice(2));
  const results = await runAudit({
    fetchWikisource: args.has("--fetch-wikisource"),
    strictCache: args.has("--strict-cache"),
  });
  let failed = false;
  for (const r of results) {
    const tag = r.status === "pass" ? "PASS" : r.status === "skip" ? "SKIP" : "FAIL";
    console.log(`[${tag}] ${r.name}: ${r.detail}`);
    for (const err of r.errors) console.log(`  - ${err}`);
    if (r.status === "fail") failed = true;
  }
  if (failed) process.exit(1);
}
