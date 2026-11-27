// Builds a reader of New Testament books from a PROIEL treebank (the Gothic Bible, the Codex Marianus), one work per
// book and one row per verse, beside the King James Version. The Gothic and Old Church Slavonic Readers' builds give it
// their texts, their language's tag rules and lemmas, and the places where the treebank numbers its verses otherwise
// than the King James Version. Every word's dictionary record holds Wiktionary's entries and the Greek it translates
// (packs/grc/build/equivalents.ts).
//
// Rows: the King James verses of each chapter the treebank has, from the first verse it has to the last. A gap in the
// manuscript inside that range of up to SHORT_GAP verses shows the English alone; a longer one (a lost leaf) is left
// out. The build stops unless the gaps are the ones `lacunae` lists. A treebank verse is the row of the King James verse it translates: `renumber`
// moves one the treebank numbers otherwise (Jagić's John 1:39 is the King James 1:38), and a King James verse in
// `joined` stands in the row of the verse before it, whose treebank verse translates both.
import type { Article, DictHit } from "../../src/lib/dict";
import type { LanguagePack } from "../../src/lang/types";
import { parseMorph } from "../../src/lib/morph";
import type { ReaderSite } from "../../src/sites/types";
import { DodsonLexicon, GreekEquivalents, greekNtLemmas } from "../../packs/grc/build/equivalents";
import { AnalysisTable } from "./analyses";
import { parseKjvNt, type KjvVerse } from "./kjv";
import { Concordance, Outputs, statsLine } from "./outputs";
import { parseProiel, proielPieces, type ProielToken } from "./proiel";
import { proielMorph, type ProielRules } from "./proiel-morph";
import type { Analysis, Piece, Row, SourceUnit, TextUnit, Work } from "./types";
import type { Wiktionary } from "./wiktionary";

export interface BibleBook {
  slug: string;
  /** PROIEL's code of the book, which starts its citations: "MATT". */
  code: string;
  /** The work's introduction (HTML paragraphs). */
  intro: string[];
}

export interface BibleReader {
  site: ReaderSite;
  pack: LanguagePack;
  books: readonly BibleBook[];
  /** The source text's side id in the site's `sides`. */
  side: string;
  /** Reads a cached source file. */
  read: (rel: string) => Promise<string>;
  /** Cache paths of the treebank, PROIEL's Greek New Testament, the King James Bible and Dodson's Greek lexicon. */
  files: { treebank: string; greek: string; kjv: string; dodson: string };
  rules: ProielRules;
  /** The lemma as the reader shows it, from the treebank's. */
  lemma: (lemma: string, upos: string) => string;
  wiktionary: Wiktionary;
  /** Treebank citation → King James row id ("JOHN 1.39" → "1.38"). */
  renumber: Readonly<Record<string, string>>;
  /** King James verses ("MATT 7.4") shown in the row of the verse before, whose treebank verse translates both. */
  joined: readonly string[];
  /** Per book code, the verses the treebank lacks inside the rows: "18.14", or a run of a chapter, "6.31–52". */
  lacunae: Readonly<Record<string, readonly string[]>>;
  /** Share of the tokens that are not names or foreign words whose lemma must have a Wiktionary entry or Greek. */
  minCoverage: number;
}

/** Verse ids as runs: 6.31, 6.32 … 6.52 → "6.31–52". */
function runs(ids: readonly string[]): string[] {
  const out: string[] = [];
  let start: [number, number] | undefined;
  let last: [number, number] | undefined;
  const flush = () => {
    if (start && last) out.push(start[1] === last[1] ? `${start[0]}.${start[1]}` : `${start[0]}.${start[1]}–${last[1]}`);
  };
  for (const id of ids) {
    const [c, v] = id.split(".").map(Number) as [number, number];
    if (last && c === last[0] && v === last[1] + 1) last = [c, v];
    else {
      flush();
      start = last = [c, v];
    }
  }
  flush();
  return out;
}

/** The longest gap in the manuscript whose verses show the King James English alone; longer ones are left out. */
const SHORT_GAP = 3;

const verseId = (verse: KjvVerse) => `${verse.chapter}.${verse.verse}`;
const order = (id: string) => id.split(".").map(Number) as [number, number];

export async function buildBibleReader(config: BibleReader): Promise<void> {
  const { site, pack, side, rules } = config;
  const text = parseProiel(await config.read(config.files.treebank));
  if (text.repairs.length) throw new Error(`Tokens with a space in their form: ${text.repairs.join(", ")}`);
  const kjvSource = await config.read(config.files.kjv);
  const greek = new GreekEquivalents(greekNtLemmas(await config.read(config.files.greek)));

  const labelled = new Set<string>();
  const counts = { joined: 0, names: 0, foreign: 0 };
  /** Lemma key → [lemma shown, is a name, tokens]. */
  const lemmas = new Map<string, { lemma: string; name: boolean; tokens: number }>();
  const usedRenumber = new Set<string>();
  const usedJoined = new Set<string>();

  function analysis(token: ProielToken, segment?: string): Analysis {
    const morph = proielMorph(token, rules);
    if (!labelled.has(morph)) {
      pack.describeMorph(morph); // Throws on any word class, feature or value without an English label.
      labelled.add(morph);
    }
    const upos = parseMorph(morph).upos;
    const lemma = config.lemma(token.lemma, upos);
    const key = pack.fold(lemma);
    if (upos === "PROPN") counts.names++;
    if (upos === "X") counts.foreign++;
    const entry = lemmas.get(key) ?? { lemma, name: upos === "PROPN", tokens: 0 };
    entry.tokens++;
    lemmas.set(key, entry);
    greek.add(key, token.alignment);
    return segment === undefined ? [lemma, morph, "e"] : [lemma, morph, "e", segment];
  }

  // Every token by book and row, in runs of a treebank sentence, or as the book's incipit or explicit. A verse is one
  // line: the treebank's sentences are an editor's division, and what it prints between them (". ") shows them.
  const books = new Map<string, { rows: Map<string, ProielToken[][]>; heads: Record<string, ProielToken[][]> }>();
  for (const division of text.divisions) {
    for (const sentence of division.sentences) {
      for (let start = 0; start < sentence.tokens.length;) {
        const cite = sentence.tokens[start]!.citation;
        let end = start;
        while (sentence.tokens[end]?.citation === cite) end++;
        const chunk = sentence.tokens.slice(start, end);
        start = end;
        const [, code, rest] = /^(\w+) (.+)$/u.exec(cite) ?? [];
        if (!code || !rest) throw new Error(`Unexpected citation ${cite}`);
        const book = books.get(code) ?? { rows: new Map<string, ProielToken[][]>(), heads: {} as Record<string, ProielToken[][]> };
        books.set(code, book);
        const head = /^(Incipit|Explicit)\.0$/u.exec(rest)?.[1];
        if (head) {
          (book.heads[head] ??= []).push(chunk);
          continue;
        }
        if (!/^\d+\.\d+$/u.test(rest)) throw new Error(`Unexpected citation ${cite}`);
        if (Object.hasOwn(config.renumber, cite)) usedRenumber.add(cite);
        const id = config.renumber[cite] ?? rest;
        book.rows.set(id, [...book.rows.get(id) ?? [], chunk]);
      }
    }
  }
  const strayBooks = [...books.keys()].filter((code) => !config.books.some((book) => book.code === code));
  if (strayBooks.length) throw new Error(`The treebank has books the reader does not list: ${strayBooks.join(", ")}`);

  const works: Work[] = [];
  const missingAll: string[] = [];
  let left = 0;
  for (const book of config.books) {
    const found = books.get(book.code);
    if (!found) throw new Error(`The treebank has no ${book.code}`);
    const analyses = new AnalysisTable();
    const pieces = (tokens: readonly ProielToken[]): Piece[] =>
      proielPieces(tokens, (token, segment) => analyses.add(analysis(token, segment)), counts);
    const kjv = parseKjvNt(kjvSource, book.code);
    const english = new Map(kjv.map((verse) => [verseId(verse), verse]));
    const strays = [...found.rows.keys()].filter((id) => !english.has(id));
    if (strays.length) throw new Error(`${book.code} verses without a King James verse: ${strays.join(", ")}`);

    // The range of each chapter the treebank has.
    const range = new Map<number, [number, number]>();
    for (const id of found.rows.keys()) {
      const [c, v] = order(id);
      const [lo, hi] = range.get(c) ?? [v, v];
      range.set(c, [Math.min(lo, v), Math.max(hi, v)]);
    }
    const rows: Row[] = [];
    const missing: string[] = [];
    for (const verse of kjv) {
      const id = verseId(verse);
      const unit: TextUnit = { key: `kjv-${verse.chapter}-${verse.verse}`, kind: "prose", lines: [verse.text] };
      if (config.joined.includes(`${book.code} ${id}`)) {
        usedJoined.add(`${book.code} ${id}`);
        const before = rows.at(-1);
        if (!before || found.rows.has(id)) throw new Error(`${book.code} ${id} is joined to the verse before but stands alone`);
        (before.sides.en as TextUnit[]).push(unit);
        continue;
      }
      const [lo, hi] = range.get(verse.chapter) ?? [Infinity, -Infinity];
      if (verse.verse < lo || verse.verse > hi) continue;
      const lines = found.rows.get(id);
      if (!lines) missing.push(id);
      const source: SourceUnit[] = lines
        ? [{ key: `${book.code.toLowerCase()}-${verse.chapter}-${verse.verse}`, kind: "prose", lines: [pieces(lines.flat())] }]
        : [];
      rows.push({ id, sides: { [side]: source, en: [unit] } });
    }
    // The incipit heads the first row, the explicit closes the last.
    const head = (which: string): SourceUnit[] => (found.heads[which] ?? []).map((lines, i) => ({
      key: `${book.code.toLowerCase()}-${which.toLowerCase()}-${i + 1}`, kind: "head", lines: [pieces(lines)],
    }));
    const first = rows[0];
    const last = rows.at(-1);
    if (!first || !last) throw new Error(`${book.code} has no rows`);
    first.sides[side] = [...head("Incipit"), ...first.sides[side] as SourceUnit[]];
    last.sides[side] = [...last.sides[side] as SourceUnit[], ...head("Explicit")];

    // Leave out the rows of long gaps.
    const gaps = new Set<string>();
    for (let i = 0; i < rows.length;) {
      let end = i;
      while (end < rows.length && !rows[end]!.sides[side]!.length) end++;
      if (end - i > SHORT_GAP) for (const row of rows.slice(i, end)) gaps.add(row.id);
      i = Math.max(end, i + 1);
    }
    rows.splice(0, rows.length, ...rows.filter((row) => !gaps.has(row.id)));
    left += gaps.size;

    const expected = config.lacunae[book.code] ?? [];
    if (runs(missing).join() !== expected.join()) {
      throw new Error(`${book.code} lacks ${runs(missing).join(", ") || "no verse"}; lacunae lists ${expected.join(", ") || "none"}`);
    }
    missingAll.push(...missing.map((id) => `${book.code} ${id}`));
    works.push({ slug: book.slug, rows, analyses: analyses.list, notes: {}, intro: book.intro });
  }
  if (works.map((work) => work.slug).join() !== site.works.map((work) => work.slug).join()) {
    throw new Error("The site lists other works than the books");
  }
  const unused = [
    ...Object.keys(config.renumber).filter((cite) => !usedRenumber.has(cite)),
    ...config.joined.filter((cite) => !usedJoined.has(cite)),
  ];
  if (unused.length) throw new Error(`Renumbered or joined verses that no verse used: ${unused.join(", ")}`);

  // Dictionary records: Wiktionary's entries and the Greek each lemma translates.
  const glosses = new DodsonLexicon(await config.read(config.files.dodson));
  const records = new Map<string, DictHit>();
  const coverage = { wikt: 0, greek: 0, none: 0, wiktLemmas: 0 };
  const without: string[] = [];
  for (const [key, { lemma, name, tokens }] of lemmas) {
    const entries: Record<string, Article[]> = {};
    const wikt = config.wiktionary.article(key, name);
    const equivalents = greek.articles(key, glosses);
    if (wikt) entries.wikt = wikt;
    if (equivalents) entries.greek = equivalents;
    if (Object.keys(entries).length) records.set(key, { entries });
    if (name) continue;
    if (wikt) {
      coverage.wikt += tokens;
      coverage.wiktLemmas++;
    } else if (equivalents) coverage.greek += tokens;
    else {
      coverage.none += tokens;
      without.push(`${lemma} (${tokens})`);
    }
  }
  const words = coverage.wikt + coverage.greek + coverage.none;
  if (coverage.none > (1 - config.minCoverage) * words) {
    throw new Error(`${coverage.none} of ${words} words have neither a Wiktionary entry nor Greek: ${without.join(", ")}`);
  }
  const glossFor = (lemma: string, morph: string): string => {
    const key = pack.fold(lemma);
    return config.wiktionary.gloss(key, parseMorph(morph).upos === "PROPN") || greek.gloss(key, glosses);
  };

  const outputs = new Outputs(site.id);
  await outputs.reset();
  const concordance = new Concordance(site.sides);
  for (const work of works) await outputs.writeWork(work);
  for (const work of works) console.log(statsLine(work.slug, work.rows.length, concordance.addWork(work.slug, work.rows, work.analyses)));
  await outputs.writeShards("lex", records);
  await concordance.write(outputs, glossFor);

  const percent = (n: number, of: number) => `${((100 * n) / of).toFixed(2)}%`;
  console.log(`words that are not names: ${words}; with a Wiktionary entry ${coverage.wikt} (${percent(coverage.wikt, words)}, ` +
    `${coverage.wiktLemmas} lemmas), with Greek only ${coverage.greek}, with neither ${coverage.none}` +
    `${without.length ? ` (${without.slice(0, 12).join(", ")}${without.length > 12 ? " …" : ""})` : ""}; ` +
    `names ${counts.names}, foreign words ${counts.foreign}; written forms of several words: ${counts.joined}`);
  console.log(`tokens aligned with the Greek: ${greek.aligned} of ${greek.tokens} (${percent(greek.aligned, greek.tokens)}); ` +
    `Greek lemmas shown: ${greek.greekLemmas().size}, glossed by Dodson: ${[...greek.greekLemmas()].filter((l) => glosses.gloss(l)).length}`);
  console.log(`labelled morphologies: ${labelled.size}; lemmas with a dictionary record: ${records.size} of ${lemmas.size}; ` +
    `concordance lemmas: ${concordance.size}; verses the treebank lacks inside its chapters: ${missingAll.length}, ` +
    `of them left out in gaps of more than ${SHORT_GAP}: ${left}`);
}
