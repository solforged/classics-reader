// Builds the 39 books of the Hebrew Bible into generated/tanakh/. Run `READER=tanakh bun run fetch` first.
// The Hebrew is the Westminster Leningrad Codex as OSHB encodes it, one row per verse; each written word has one
// analysis per morpheme (prefixes, stem, suffixes). JPS's 1917 English, cut at the Hebrew verses, follows them one for one.
import { join } from "node:path";
import type { Article, DictHit } from "../../src/lib/dict";
import { formatMorph, parseMorph } from "../../src/lib/morph";
import { pack as hebrew } from "../../packs/hbo";
import { bdbArticle, bdbGloss, parseBdb } from "../../packs/hbo/build/bdb";
import { parseAugIndex, parseLexicalIndex } from "../../packs/hbo/build/lexicon";
import { oshbMorphemes, SUFFIX_MORPHEMES } from "../../packs/hbo/build/morph";
import { parseOshb } from "../../packs/hbo/build/oshb";
import { fold, stripAccents } from "../../packs/hbo/spelling";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { ARAMAIC_PREFIXES, EXCEPTION_KEYS, EXCEPTIONS, JPS_FIXES, LEMMA_FIXES, WORD_FIXES } from "./alignment";
import { BOOKS } from "./books";
import { CACHE } from "./fetch";
import { parseJps, type JpsBook } from "./lib/jps";
import { site } from "./site";

const read = (rel: string) => Bun.file(join(CACHE, rel)).text();
const esc = (text: string) => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

const lexicalIndex = parseLexicalIndex(await read("lexicon/LexicalIndex.xml"));
const augIndex = parseAugIndex(await read("lexicon/AugIndex.xml"));
const bdb = parseBdb(await read("lexicon/BrownDriverBriggs.xml"));

if (site.works.map((work) => work.slug).join() !== BOOKS.map((book) => book.slug).join()) throw new Error("The site's works are not the books");
const unknownFixes = Object.keys(JPS_FIXES).filter((osis) => !BOOKS.some((book) => book.osis === osis));
if (unknownFixes.length) throw new Error(`JPS fixes for unknown books: ${unknownFixes.join(", ")}`);

// ---------------------------------------------------------------- the books, verse by verse
const fixed = new Set<string>();
const used = new Set<string>();
const counts = { ketiv: 0, notRead: 0, notWritten: 0 };
const books = await Promise.all(BOOKS.map(async (book) => {
  const verses = parseOshb(await read(`oshb/${book.osis}.xml`), book.osis);
  const jps: JpsBook = parseJps(await read(`jps/${book.jps}`), book.opening, JPS_FIXES[book.osis]);
  const ids = (list: readonly { chapter: number; verse: number }[]) => list.map((v) => `${v.chapter}.${v.verse}`);
  const [hebrewIds, englishIds] = [ids(verses), ids(jps.verses)];
  if (hebrewIds.join() !== englishIds.join()) {
    const at = hebrewIds.findIndex((id, i) => id !== englishIds[i]);
    throw new Error(`${book.title}: OSHB has ${verses.length} verses and JPS ${jps.verses.length}; they differ at ${hebrewIds[at]} (JPS ${englishIds[at]})`);
  }
  const morphemes = verses.map((verse) => verse.items.map((item) => {
    if (item.kind !== "word") return [];
    const key = `${book.osis}.${verse.chapter}.${verse.verse} ${item.word.lemma} ${item.word.morph}`;
    const fix = WORD_FIXES[key];
    if (fix) {
      item.word = { ...item.word, ...fix };
      fixed.add(key);
    }
    const lemma = item.word.lemma.split("/").map((part) => {
      const fixedLemma = LEMMA_FIXES[part];
      if (fixedLemma) fixed.add(`lemma ${part}`);
      return fixedLemma ?? part;
    }).join("/");
    if (lemma !== item.word.lemma) item.word = { ...item.word, lemma };
    if (item.word.ketiv) counts.ketiv++;
    if (item.word.read === false) counts.notRead++;
    if (item.word.written === false) counts.notWritten++;
    return oshbMorphemes(item.word, EXCEPTIONS, used);
  }));
  return { book, verses, jps, morphemes };
}));
const unusedFixes = [...Object.keys(WORD_FIXES), ...Object.keys(LEMMA_FIXES).map((key) => `lemma ${key}`)].filter((key) => !fixed.has(key));
if (unusedFixes.length) throw new Error(`Unused word fixes: ${unusedFixes.join(", ")}`);
const keys = [...new Set(books.flatMap((b) => b.morphemes.flat(2).map((m) => m.lemma)))];
const unusedExceptions = [...EXCEPTION_KEYS, ...Object.keys(ARAMAIC_PREFIXES)].filter((key) => !used.has(key) && !keys.includes(key));
if (unusedExceptions.length) throw new Error(`Unused alignment exceptions: ${unusedExceptions.join(", ")}`);

// ---------------------------------------------------------------- lemmas as shown
// A lexicon key is an OSHB lemma number ("1254a"), a prefix letter ("b", "arc:b") or a suffix morpheme ("S:he"); it shows as the
// headword of its lexical-index entry. Entries that share a headword (אֵת "mark of the accusative" and "with") get a
// superscript number in the order of their Strong's numbers.
const entryOf = (key: string) => {
  const id = ARAMAIC_PREFIXES[key] ?? augIndex.get(key);
  const entry = id ? lexicalIndex.get(id) : undefined;
  if (!entry) throw new Error(`Lemma ${key} is not in the Open Scriptures lexicon`);
  return entry;
};
// Aramaic prefixes ("arc:b") after the Hebrew lemmas, so that the Hebrew בְּ is בְּ¹.
const strongOrder = (a: string, b: string) => {
  const aramaic = Number(a.startsWith("arc:")) - Number(b.startsWith("arc:"));
  if (aramaic) return aramaic;
  const [, an = "", al = ""] = /^(\d*)(.*)$/u.exec(a)!;
  const [, bn = "", bl = ""] = /^(\d*)(.*)$/u.exec(b)!;
  return Number(an) - Number(bn) || al.localeCompare(bl);
};
const headOf = (key: string) => SUFFIX_MORPHEMES[key]?.lemma ?? entryOf(key).head;
const entriesByHead = new Map<string, string[]>();
for (const key of [...keys].sort(strongOrder)) {
  const head = fold(headOf(key));
  const sharing = entriesByHead.get(head) ?? [];
  // Two keys for the same lexical-index entry are one lemma.
  if (!sharing.some((other) => !SUFFIX_MORPHEMES[key] && !SUFFIX_MORPHEMES[other] && entryOf(other).id === entryOf(key).id)) sharing.push(key);
  entriesByHead.set(head, sharing);
}
const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const shown = new Map<string, string>();
for (const key of keys) {
  const head = fold(headOf(key));
  const sharing = entriesByHead.get(head)!;
  const own = sharing.find((other) => other === key || (!SUFFIX_MORPHEMES[key] && !SUFFIX_MORPHEMES[other] && entryOf(other).id === entryOf(key).id))!;
  const number = sharing.length > 1 ? [...String(sharing.indexOf(own) + 1)].map((digit) => SUPERSCRIPT[Number(digit)]).join("") : "";
  shown.set(key, `${head}${number}`);
}
if (new Set(shown.values()).size !== new Set(keys.map((key) => SUFFIX_MORPHEMES[key] ? key : entryOf(key).id)).size) {
  throw new Error("Two lemmas share one displayed form");
}

// ---------------------------------------------------------------- the Hebrew rows
const labelled = new Set<string>();
let written = 0;
let parts = 0;
const SEGS = { maqqef: "־", "sof-pasuq": "׃", paseq: "׀", pe: "{פ}", samekh: "{ס}", reversednun: "׆" } as const;
const works: Work[] = books.map(({ book, verses, jps, morphemes }) => {
  const table = new AnalysisTable();
  const lines = verses.map((verse, v): Piece[] => {
    const line: Piece[] = [];
    const push = (piece: Piece, space: boolean) => {
      if (space && line.length) line.push(" ");
      line.push(piece);
    };
    verse.items.forEach((item, i) => {
      if (item.kind === "seg") return push(SEGS[item.type], item.space);
      const list = morphemes[v]![i]!;
      written++;
      parts += list.length;
      const ids = list.map((m, j) => {
        let morph = m.morph;
        const { ketiv, read: inReading, written: inText } = item.word;
        if (j === 0 && (ketiv || inReading === false || inText === false)) {
          const parsed = parseMorph(morph);
          const feats = { ...parsed.feats };
          if (ketiv) feats.Ketiv = [ketiv];
          if (inReading === false) feats.Masorah = ["NotRead"];
          if (inText === false) feats.Masorah = ["NotWritten"];
          morph = formatMorph({ upos: parsed.upos, feats });
        }
        if (!labelled.has(morph)) {
          hebrew.describeMorph(morph); // Throws on any word class, feature or value without an English label.
          labelled.add(morph);
        }
        const lemma = shown.get(m.lemma)!;
        return table.add(list.length > 1 ? [lemma, morph, "e", stripAccents(m.text)] : [lemma, morph, "e"]);
      });
      push([stripAccents(item.word.text.replaceAll("/", "")), ids], item.space);
    });
    // Adjacent plain pieces are one: the text between two words.
    return line.reduce<Piece[]>((out, piece) => {
      const last = out.at(-1);
      if (typeof piece === "string" && typeof last === "string") out[out.length - 1] = last + piece;
      else out.push(piece);
      return out;
    }, []);
  });
  const rows: Row[] = verses.map((verse, v) => {
    const id = `${verse.chapter}.${verse.verse}`;
    const label = String(verse.verse);
    const opens = verse.verse === 1;
    const head = { key: `c${verse.chapter}`, kind: "head" as const, label: String(verse.chapter) };
    // The heading of a book of the Psalms stands in the English only, so the outline keeps the psalm's opening words.
    const heading = jps.headings.get(verse.chapter);
    const hebrewUnits: SourceUnit[] = [
      ...(opens ? [{ ...head, lines: [] }] : []),
      { key: `hbo-${id}`, kind: "stanza", label, lines: [lines[v]!] },
    ];
    const englishUnits: TextUnit[] = [
      ...(opens ? [{ ...head, lines: heading ? [heading] : [] }] : []),
      { key: `jps-${id}`, kind: "stanza", label, lines: [jps.verses[v]!.text] },
    ];
    return { id, sides: { hbo: hebrewUnits, en: englishUnits } };
  });
  return { slug: book.slug, rows, analyses: table.list, notes: {} };
});

// ---------------------------------------------------------------- dictionary records and glosses
const records = new Map<string, DictHit>();
const glosses = new Map<string, string>();
const lexiconCounts = { bdb: 0, indexGloss: 0, noBdb: 0, pseudo: 0 };
for (const key of keys) {
  const lemma = shown.get(key)!;
  const pseudo = SUFFIX_MORPHEMES[key];
  const articles: Record<string, Article[]> = {};
  if (pseudo) {
    articles.lexicon = [{ head: lemma, sections: [{ grammar: "suffix", senses: [{ gloss: `${esc(pseudo.gloss)}. ${esc(pseudo.note)}` }] }] }];
    glosses.set(lemma, pseudo.gloss);
    lexiconCounts.pseudo++;
  } else {
    const entry = entryOf(key);
    const strong = /^\d/u.test(key) ? `Strong’s H${key}` : "";
    const gloss = entry.gloss;
    if (!gloss && !entry.bdb) throw new Error(`Lemma ${key} (${entry.head}) has neither a gloss nor a BDB entry`);
    articles.lexicon = [{
      head: lemma,
      sections: [{ grammar: esc([entry.xlit, strong].filter(Boolean).join(" · ")), senses: gloss ? [{ gloss: esc(gloss) }] : [] }],
    }];
    const element = entry.bdb ? bdb.get(entry.bdb) : undefined;
    if (entry.bdb && !element) throw new Error(`BDB entry ${entry.bdb} for ${key} is missing`);
    if (element) {
      articles.bdb = [bdbArticle(element, gloss)];
      lexiconCounts.bdb++;
      if (!element.getElementsByTagName("def").length) lexiconCounts.indexGloss++;
    } else lexiconCounts.noBdb++;
    glosses.set(lemma, (element && bdbGloss(element)) || gloss || "");
  }
  records.set(fold(lemma), { entries: articles });
}
const glossFor = (lemma: string) => glosses.get(lemma) ?? "";

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides, { context: 80 });
for (const work of works) {
  await outputs.writeWork(work);
  const stats = concordance.addWork(work.slug, work.rows, work.analyses);
  console.log(statsLine(work.slug, work.rows.length, stats));
}
await outputs.writeShards("lex", records);
await concordance.write(outputs, glossFor);
console.log(`verses: ${works.reduce((n, work) => n + work.rows.length, 0)}; written words: ${written}; morphemes: ${parts}; ` +
  `ketiv/qere words: ${counts.ketiv}, written and not read: ${counts.notRead}, read and not written: ${counts.notWritten}`);
console.log(`labelled morphologies: ${labelled.size}; lemmas: ${keys.length} (${lexiconCounts.bdb} with a BDB entry, of which ` +
  `${lexiconCounts.indexGloss} have no definition and show the lexical-index gloss; ${lexiconCounts.noBdb} without a BDB entry; ` +
  `${lexiconCounts.pseudo} suffix morphemes); concordance lemmas: ${concordance.size}`);
