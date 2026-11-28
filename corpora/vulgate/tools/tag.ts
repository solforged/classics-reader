// Tags the Clementine verses the treebank lacks with UDPipe 2 (MODEL, sources.ts) and writes
// data/clementine/<code>.conllu (lib/clementine.ts). Run `READER=vulgate bun run fetch` first.
// Usage: bun corpora/vulgate/tools/tag.ts [CODE …]   (PROIEL's book codes; every book by default)
//
// The verses are the Douay-Rheims verses that no treebank verse fills (scripts/core/proiel-bible.ts, alignment.ts), in
// the Clementine's text as the reader prints it (lib/vpl.ts). The model is trained on PROIEL, whose text has no
// punctuation, divides -que, -ne and -ve from their word and capitalizes only names: so the tagger reads each verse
// as a line of its words alone, divided as the treebank divides them (divide), and with a capital the treebank writes
// in lower case lowered. Each analysis takes PROIEL's tags back from UDPipe's (XPOS is PROIEL's part of speech) and
// goes through the treebank's conversion (latin.ts), so the Clementine's words have the treebank's morphology; a
// lemma UDPipe gets wrong for every word is corrected (lemmas.ts) and takes the treebank's spelling. The review's
// corrections (corrections/*.json, by verse, form and its occurrence in the verse: "HEB 13.8 heri#1") then replace
// UDPipe's analyses, and the run stops if one of the books tagged leaves one unused.
// What needs a reader's eye goes to stdout: a division the treebank does not attest, a lemma other than the one the
// treebank always gives the form, a lemma the treebank lacks, and an analysis the conversion refuses (written with UPOS
// X for correction).
import { existsSync } from "node:fs";
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fold } from "../../../packs/lat/spelling";
import { formatMorph, parseMorph } from "../../../src/lib/morph";
import { treebankBooks } from "../../../scripts/core/proiel-bible";
import { parseProiel } from "../../../scripts/core/proiel";
import { proielMorph } from "../../../scripts/core/proiel-morph";
import { JOINED, PARTIAL, RENUMBER } from "../alignment";
import { BOOKS } from "../books";
import { CACHE, CLEMENTINE_DATA } from "../fetch";
import { lemmaSpellings, RULES } from "../latin";
import { formatClementine, type ClementineVerse } from "../lib/clementine";
import { clementineText, parseVpl } from "../lib/vpl";
import { CLEMENTINE, DOUAY, MODEL } from "../sources";
import { LEMMAS } from "./lemmas";

const API = "https://lindat.mff.cuni.cz/services/udpipe/api/process";

const read = (rel: string) => Bun.file(join(CACHE, rel)).text();
const text = parseProiel(await read("proiel/latin-nt.xml"));
const { books } = treebankBooks(text, RENUMBER, PARTIAL);
const douay = parseVpl(await read(DOUAY));
const clementine = parseVpl(await read(CLEMENTINE));

// The treebank as a lexicon: written words of one token and of several (nobis + cum, se + met, dixit + que, ne + c),
// as proielPieces joins them, and each form's capitals and lemmas.
const single = new Set<string>();
const several = new Map<string, string[]>();
const capitals = new Map<string, { lower: number; upper: number }>();
const lemmasOf = new Map<string, Map<string, number>>();
for (const division of text.divisions) {
  for (const { tokens } of division.sentences) {
    for (let i = 0; i < tokens.length; i++) {
      const group = [tokens[i]!];
      while (i + 1 < tokens.length && !(tokens[i]!.after ?? "") && !(tokens[i + 1]!.before ?? "")) group.push(tokens[++i]!);
      const parts = group.map((token) => token.form.toLowerCase());
      if (parts.length > 1) several.set(parts.join(""), parts);
      else single.add(parts[0]!);
    }
    for (const token of tokens) {
      const lower = token.form.toLowerCase();
      const count = capitals.get(lower) ?? { lower: 0, upper: 0 };
      if (token.form === lower) count.lower++;
      else count.upper++;
      capitals.set(lower, count);
      const lemmas = lemmasOf.get(lower) ?? new Map<string, number>();
      const lemma = token.lemma.replace(/#\d+$/u, "");
      lemmas.set(lemma, (lemmas.get(lemma) ?? 0) + 1);
      lemmasOf.set(lower, lemmas);
    }
  }
}
/**
 * The treebank's lemmas, and the lemmas by the lookup key of each spelling, so a lemma UDPipe spells otherwise
 * (saluator, exsultatio) takes the treebank's (salvator, ex(s)ultatio).
 */
const lemmaSet = new Set([...lemmasOf.values()].flatMap((lemmas) => [...lemmas.keys()]));
const treebankLemmas = new Map([...lemmaSet].flatMap((lemma) => lemmaSpellings(lemma).map((spelling) => [fold(spelling), lemma] as const)));

const report: string[] = [];

/** The review's corrections by "BOOK c.v form#n", and those used. */
const corrections = new Map<string, { lemma: string; morph: string }>();
const CORRECTIONS = join(import.meta.dir, "corrections");
for (const name of existsSync(CORRECTIONS) ? (await readdir(CORRECTIONS)).filter((file) => file.endsWith(".json")).sort() : []) {
  const list: unknown = await Bun.file(join(CORRECTIONS, name)).json();
  if (!Array.isArray(list)) throw new Error(`${name}: not a list`);
  for (const item of list) {
    const { word, lemma, morph } = item ?? {};
    if (typeof word !== "string" || typeof lemma !== "string" || typeof morph !== "string") throw new Error(`${name}: bad item ${JSON.stringify(item)}`);
    if (corrections.has(word)) throw new Error(`${name}: ${word} is corrected twice`);
    corrections.set(word, { lemma, morph });
  }
}
const used = new Set<string>();

/** Words in -que that are one word, not a host and -que, which the treebank happens not to have. */
const WHOLE: Readonly<Record<string, true>> = { namque: true };
/** Words in -que whose host the treebank happens not to have. */
const ENCLITIC: Readonly<Record<string, true>> = { solidabitque: true, suadebatque: true, supplicationesque: true };
const IPSE = /^(.+?)(ips(?:e|a|um|ius|i|o|am|os|as|orum|arum|is))$/u;

/**
 * A written word's words as the tagger reads them, as the treebank divides them: a written word the treebank writes
 * as several (vobiscum, semet, nec); a pronoun the Clementine writes with ipse (semetipsum: semet + ipsum, teipsum);
 * -que and -ve where the treebank has the host as a word of its own. An unattested -ne is left whole: the host of an
 * ablative in -one would be its nominative (acceptione, acceptio).
 */
function divide(word: string, where: string): string[] {
  const lower = word.toLowerCase();
  if (single.has(lower) || Object.hasOwn(WHOLE, lower)) return [word];
  const parts = several.get(lower);
  if (parts) {
    let at = 0;
    return parts.map((part) => word.slice(at, at += part.length));
  }
  const [, host, ipse] = IPSE.exec(word) ?? [];
  if (host && ipse && single.has(ipse.toLowerCase()) && (single.has(host.toLowerCase()) || several.has(host.toLowerCase()))) {
    return [...divide(host, where), ipse];
  }
  for (const clitic of ["que", "ve"]) {
    const stem = word.slice(0, -clitic.length);
    if (lower.endsWith(clitic) && stem.length > 1 && (single.has(stem.toLowerCase()) || Object.hasOwn(ENCLITIC, lower))) {
      report.push(`${where}: divided ${word} as ${stem} + ${clitic}, which the treebank does not attest`);
      return [stem, clitic];
    }
  }
  return [word];
}

/** PROIEL's ten morphology letters for UDPipe's features (scripts/core/proiel-morph.ts reads them back). */
function proielLetters(upos: string, feats: Record<string, string[]>): string {
  const one = (name: string) => feats[name]?.join(",") ?? "";
  const pick = (table: Record<string, string>, value: string) => table[value] ?? (value ? "x" : "-");
  const verb = upos === "VERB" || upos === "AUX";
  const verbForm = one("VerbForm");
  const finite = verbForm === "Fin";
  const tense = one("Tense");
  const aspect = one("Aspect");
  const tenseLetter = !verb || !tense ? "-"
    : tense === "Pres" ? "p" : tense === "Pqp" ? "l"
    : tense === "Fut" ? (aspect === "Perf" && finite ? "t" : "f")
    : tense === "Past" ? (aspect === "Imp" && finite ? "i" : "r") : "x";
  const mood = !verb ? "-" : finite ? pick({ Ind: "i", Sub: "s", Imp: "m" }, one("Mood"))
    : pick({ Inf: "n", Part: "p", Ger: "d", Gdv: "g", Sup: "u" }, verbForm);
  const genders = [...feats.Gender ?? []].sort().join(",");
  const gender = { "": "-", Masc: "m", Fem: "f", Neut: "n", "Fem,Masc": "p", "Masc,Neut": "o", "Fem,Neut": "r", "Fem,Masc,Neut": "q" }[genders] ?? "x";
  const kase = pick({ Nom: "n", Acc: "a", Gen: "g", Dat: "d", Abl: "b", Voc: "v", Loc: "l" }, one("Case"));
  const letters = [
    one("Person") || "-", pick({ Sing: "s", Plur: "p" }, one("Number")), tenseLetter, mood,
    verb ? pick({ Act: "a", Pass: "p" }, one("Voice")) : "-", gender, kase,
    pick({ Pos: "p", Cmp: "c", Sup: "s", Abs: "s" }, one("Degree")), "-",
  ];
  return letters.join("") + (letters.some((letter) => letter !== "-") ? "i" : "n");
}

interface Planned { verse: ClementineVerse; words: { form: string; capital: boolean }[][] }

const requested = process.argv.slice(2);
await mkdir(CLEMENTINE_DATA, { recursive: true });
for (const book of BOOKS.filter((b) => !requested.length || requested.includes(b.code))) {
  const english = douay.get(book.ebible);
  const latin = new Map((clementine.get(book.ebible) ?? []).map((v) => [`${v.chapter}.${v.verse}`, v.text]));
  if (!english) throw new Error(`The Douay-Rheims has no ${book.ebible}`);
  const rows = books.get(book.code)?.rows ?? new Map();
  const planned: Planned[] = [];
  for (const { chapter, verse } of english) {
    const id = `${chapter}.${verse}`;
    if (rows.has(id) || JOINED.includes(`${book.code} ${id}`)) continue;
    const source = latin.get(id);
    if (!source) throw new Error(`${book.code} ${id}: the Clementine has no such verse`);
    const printed = clementineText(source);
    const tokens: ClementineVerse["tokens"] = [];
    const words: Planned["words"] = [];
    let opening = true;
    for (const [, word, other, space] of printed.matchAll(/(\p{L}+)|([^\p{L}\s]+)|(\s+)/gu)) {
      if (space) {
        tokens.at(-1)!.spaceAfter = true;
        continue;
      }
      if (other) {
        tokens.push({ form: other, spaceAfter: false, words: [] });
        if (/[.?!:]/u.test(other)) opening = true;
        continue;
      }
      const parts = divide(word!, `${book.code} ${id}`);
      tokens.push({ form: word!, spaceAfter: false, words: parts.map((form) => ({ form, lemma: "", morph: "" })) });
      words.push(parts.map((form) => {
        const counts = capitals.get(form.toLowerCase());
        const lower = counts ? counts.lower > counts.upper : opening;
        return { form, capital: !lower };
      }));
      opening = false;
    }
    planned.push({ verse: { book: book.code, id, text: printed, tokens }, words });
  }
  if (!planned.length) continue;

  const input = planned.map(({ words }) => words.flat().map(({ form, capital }) => (capital ? form : form.toLowerCase())).join(" ")).join("\n");
  const response = await fetch(API, { method: "POST", body: new URLSearchParams({ model: MODEL, input: "horizontal", tagger: "", data: input }) });
  if (!response.ok) throw new Error(`UDPipe HTTP ${response.status}: ${await response.text()}`);
  const json: unknown = await response.json();
  if (!json || typeof json !== "object" || !("result" in json) || typeof json.result !== "string") throw new Error("UDPipe: no result");
  const sentences = json.result.split("\n\n")
    .map((block) => block.split("\n").filter((row) => /^\d+\t/u.test(row)).map((row) => row.split("\t")))
    .filter((rows) => rows.length);
  if (sentences.length !== planned.length) throw new Error(`${book.code}: ${planned.length} verses sent, ${sentences.length} tagged`);

  planned.forEach(({ verse }, s) => {
    const tagged = sentences[s]!;
    const seen = new Map<string, number>();
    let next = 0;
    for (const token of verse.tokens) {
      for (const word of token.words) {
        const [, , udLemma = "", upos = "", xpos = "", featText = "_"] = tagged[next++] ?? [];
        const feats = parseMorph(`${upos} ${featText === "_" ? "" : featText}`).feats;
        const given = upos === "PROPN" ? udLemma : udLemma.toLowerCase();
        const corrected = LEMMAS[given.toLowerCase()] ?? given;
        const lemma = lemmaSet.has(corrected) ? corrected : treebankLemmas.get(fold(corrected)) ?? corrected;
        const n = (seen.get(word.form) ?? 0) + 1;
        seen.set(word.form, n);
        const where = `${verse.book} ${verse.id} ${word.form}#${n}`;
        word.lemma = lemma;
        const fix = corrections.get(where);
        if (fix) {
          used.add(where);
          word.lemma = fix.lemma;
          word.morph = formatMorph(parseMorph(fix.morph));
          continue;
        }
        try {
          word.morph = proielMorph({ pos: xpos, morphology: proielLetters(upos, feats), lemma, relation: upos === "DET" ? "atr" : "" }, RULES);
        } catch (error) {
          word.morph = "X";
          report.push(`${where}: ${upos} ${xpos} ${featText} refused (${error instanceof Error ? error.message : error})`);
        }
        const known = lemmasOf.get(word.form.toLowerCase());
        const [only, count] = known?.size === 1 ? [...known][0]! : [];
        if (only !== undefined && only !== lemma) report.push(`${where}: lemma ${lemma}, the treebank's ${only} (${count})`);
        else if (!lemmaSet.has(lemma)) report.push(`${where}: lemma ${lemma} is not in the treebank`);
      }
    }
    if (next !== tagged.length) throw new Error(`${verse.book} ${verse.id}: ${tagged.length} words tagged, ${next} read`);
  });
  await Bun.write(join(CLEMENTINE_DATA, `${book.code}.conllu`), formatClementine(planned.map(({ verse }) => verse)));
  console.log(`${book.code}: ${planned.length} verses, ${planned.reduce((n, p) => n + p.words.flat().length, 0)} words`);
  const unused = [...corrections.keys()].filter((word) => word.startsWith(`${book.code} `) && !used.has(word));
  if (unused.length) throw new Error(`${book.code}: corrections of no word: ${unused.join(", ")}`);
}
console.log(report.join("\n"));
