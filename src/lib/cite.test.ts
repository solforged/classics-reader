import { describe, expect, test } from "bun:test";
import { READERS, type ReaderId } from "../sites/registry";
import type { ReaderSite } from "../sites/types";
import { citeKey, formatCite, resolveCite as resolveWork, type CiteWork } from "./cite";

const stanza = [{ name: "Stanza" }];
const works: CiteWork[] = [
  { slug: "voluspa", abbr: "Vsp", levels: stanza },
  { slug: "havamal", abbr: "Háv", levels: stanza },
  { slug: "helgakvida-hundingsbana-i", abbr: "HH", levels: stanza },
  { slug: "helgakvida-hjorvardssonar", abbr: "HHv", levels: stanza },
  { slug: "gylfaginning", abbr: "Gylf", levels: [{ name: "Chapter", list: true }] },
  { slug: "bhagavad-gita-1", abbr: "BhG 1", levels: [{ name: "Verse" }] },
  { slug: "bhagavad-gita-12", abbr: "BhG 12", levels: [{ name: "Verse" }] },
  { slug: "aeneid-1", abbr: "Aen. 1", levels: [{ name: "Book" }, { name: "Line" }] },
  { slug: "oddrunargratr", abbr: "Od", levels: stanza },
  { slug: "odyssey-1", abbr: "Od. 1", levels: [{ name: "Book" }, { name: "Line" }] },
];
const work = (slug: string) => works.find((w) => w.slug === slug)!;
const resolveCite = (input: string, list: readonly CiteWork[]) => {
  const found = resolveWork(input, list);
  return found && { slug: found.work.slug, cite: found.cite };
};

describe("formatCite", () => {
  test("joins a plain abbreviation and a row with a space", () => {
    expect(formatCite(work("voluspa"), "45")).toBe("Vsp 45");
    expect(formatCite(work("helgakvida-hjorvardssonar"), "5p2")).toBe("HHv 5p2");
  });
  test("continues an abbreviation that names a division with a dot", () => {
    expect(formatCite(work("bhagavad-gita-12"), "47")).toBe("BhG 12.47");
  });
  test("does not repeat the division the abbreviation names", () => {
    expect(formatCite(work("aeneid-1"), "1.742")).toBe("Aen. 1.742");
  });
});

describe("resolveCite", () => {
  test("reads each reader's notation", () => {
    expect(resolveCite("Vsp 45", works)).toEqual({ slug: "voluspa", cite: "45" });
    expect(resolveCite("BhG 12.47", works)).toEqual({ slug: "bhagavad-gita-12", cite: "47" });
    expect(resolveCite("Aen. 1.157", works)).toEqual({ slug: "aeneid-1", cite: "1.157" });
  });
  test("accepts spaces, colons and commas as separators and ignores case and accents", () => {
    expect(resolveCite("aen 1 157", works)).toEqual({ slug: "aeneid-1", cite: "1.157" });
    expect(resolveCite("bhg 12:47", works)).toEqual({ slug: "bhagavad-gita-12", cite: "47" });
    expect(resolveCite("hav 77", works)).toEqual({ slug: "havamal", cite: "77" });
  });
  test("prefers the longest abbreviation at a word boundary", () => {
    expect(resolveCite("HHv 3", works)).toEqual({ slug: "helgakvida-hjorvardssonar", cite: "3" });
    expect(resolveCite("HH 3", works)).toEqual({ slug: "helgakvida-hundingsbana-i", cite: "3" });
    expect(resolveCite("BhG 12 3", works)).toEqual({ slug: "bhagavad-gita-12", cite: "3" });
    expect(resolveCite("BhG 1 3", works)).toEqual({ slug: "bhagavad-gita-1", cite: "3" });
  });
  test("keeps a full citation that repeats the abbreviation's division", () => {
    expect(resolveCite("Aen. 1 1.157", works)).toEqual({ slug: "aeneid-1", cite: "1.157" });
  });
  test("passes over a work whose levels cannot hold the citation", () => {
    expect(resolveCite("Od 5", works)).toEqual({ slug: "oddrunargratr", cite: "5" });
    expect(resolveCite("Od 1.33", works)).toEqual({ slug: "odyssey-1", cite: "1.33" });
    expect(resolveCite("Od 1", works)).toEqual({ slug: "odyssey-1", cite: "" });
    expect(resolveCite("Vsp 4.5", works)).toBeUndefined();
  });
  test("names the whole work when no row follows", () => {
    expect(resolveCite("Gylf", works)).toEqual({ slug: "gylfaginning", cite: "" });
  });
  test("names no work for bare numbers, words or a partial abbreviation", () => {
    expect(resolveCite("45", works)).toBeUndefined();
    expect(resolveCite("hammer", works)).toBeUndefined();
    expect(resolveCite("Vs 45", works)).toBeUndefined();
  });
});

describe("an abbreviation that names several divisions", () => {
  const paragraph = [{ name: "Paragraph" }];
  const muq: CiteWork[] = [
    { slug: "preface", abbr: "Muq. Pr.", levels: paragraph },
    { slug: "book-one", abbr: "Muq. 1.0", levels: paragraph },
    { slug: "discussion-1", abbr: "Muq. 1.1", levels: paragraph },
    { slug: "discussion-2", abbr: "Muq. 1.2", levels: paragraph },
  ];
  test("continues the dotted number with a dot", () => {
    expect(formatCite(muq[2]!, "14")).toBe("Muq. 1.1.14");
    expect(formatCite(muq[1]!, "4")).toBe("Muq. 1.0.4");
    expect(formatCite(muq[0]!, "3")).toBe("Muq. Pr. 3");
  });
  test("reads the printed form, with any separator", () => {
    expect(resolveCite("Muq. 1.1.14", muq)).toEqual({ slug: "discussion-1", cite: "14" });
    expect(resolveCite("muq 1 2 5", muq)).toEqual({ slug: "discussion-2", cite: "5" });
    expect(resolveCite("Muq. 1.0.4", muq)).toEqual({ slug: "book-one", cite: "4" });
    expect(resolveCite("Muq. Pr. 3", muq)).toEqual({ slug: "preface", cite: "3" });
  });
  test("names the whole work when no row follows, and no work for a row it cannot hold", () => {
    expect(resolveCite("Muq. 1.2", muq)).toEqual({ slug: "discussion-2", cite: "" });
    expect(resolveCite("Muq. 1.1.14.2", muq)).toBeUndefined();
    expect(resolveCite("Muq. 1.3.1", muq)).toBeUndefined();
  });
});

describe("a title in place of the abbreviation", () => {
  const bookLine = [{ name: "Book" }, { name: "Line" }];
  const chapterVerse = [{ name: "Chapter" }, { name: "Verse" }];
  const titled: CiteWork[] = [
    { slug: "voluspa", abbr: "Vsp", title: "Völuspá", levels: stanza },
    { slug: "iliad-1", abbr: "Il. 1", title: "Iliad, book 1", levels: bookLine },
    { slug: "iliad-12", abbr: "Il. 12", title: "Iliad, book 12", levels: bookLine },
    { slug: "inferno-4", abbr: "Inf. 4", title: "Inferno IV", levels: [{ name: "Canto" }, { name: "Line" }] },
    { slug: "odes-1-7", abbr: "Carm. 1.7", title: "Odes 1.7", levels: [{ name: "Book" }, { name: "Ode" }, { name: "Line" }] },
    { slug: "in-catilinam-2", abbr: "Cat. 2", title: "In Catilinam 2", levels: [{ name: "Section" }] },
    { slug: "analects-1", abbr: "An. 1", title: "學而 Xué ér", levels: [{ name: "Chapter" }] },
    { slug: "genesis", abbr: "Gen", title: "Genesis", levels: chapterVerse },
    { slug: "nt-mark", abbr: "Mark", title: "Mark", levels: chapterVerse },
    { slug: "gothic-mark", abbr: "Got. Mk", title: "Mark", levels: chapterVerse },
  ];
  test("reads the title as the abbreviation it stands for", () => {
    expect(resolveCite("Voluspa 45", titled)).toEqual({ slug: "voluspa", cite: "45" });
    expect(resolveCite("Genesis 1:1", titled)).toEqual({ slug: "genesis", cite: "1.1" });
    expect(resolveCite("Iliad 1.1", titled)).toEqual({ slug: "iliad-1", cite: "1.1" });
    expect(resolveCite("iliad 12 5", titled)).toEqual({ slug: "iliad-12", cite: "12.5" });
    expect(resolveCite("Iliad 1", titled)).toEqual({ slug: "iliad-1", cite: "" });
    expect(resolveCite("Inferno 4.10", titled)).toEqual({ slug: "inferno-4", cite: "4.10" });
    expect(resolveCite("Odes 1.7.3", titled)).toEqual({ slug: "odes-1-7", cite: "1.7.3" });
    expect(resolveCite("In Catilinam 2 5", titled)).toEqual({ slug: "in-catilinam-2", cite: "5" });
  });
  test("still reads the abbreviation", () => {
    expect(resolveCite("Il. 1.1", titled)).toEqual({ slug: "iliad-1", cite: "1.1" });
  });
  test("prefers an abbreviation to a title of the same length", () => {
    expect(resolveCite("Mark 1:1", titled)).toEqual({ slug: "nt-mark", cite: "1.1" });
    expect(resolveCite("Mark 1:1", titled.toReversed())).toEqual({ slug: "nt-mark", cite: "1.1" });
  });
  test("gives a numbered work no title prefix when the title does not end in its number", () => {
    expect(resolveCite("Xue er 3", titled)).toBeUndefined();
    expect(resolveCite("Iliad 2.1", titled)).toBeUndefined();
    expect(resolveCite("Inferno 5.1", titled)).toBeUndefined();
  });
});

describe("cross-reader catalog citations", () => {
  test("resolves overlapping abbreviations across all registered readers by longest match", async () => {
    const allWorks: (CiteWork & { reader: ReaderId })[] = [];
    const seen = new Map<string, string>();
    for (const id of Object.keys(READERS) as ReaderId[]) {
      const { site } = (await import(`../../corpora/${id}/site.ts`)) as { site: ReaderSite };
      for (const w of site.works) {
        const key = citeKey(w.abbr);
        const other = seen.get(key);
        expect(other === undefined || other === id).toBe(true);
        seen.set(key, id);
        allWorks.push({ reader: id, slug: w.slug, abbr: w.abbr, title: w.title, levels: w.levels });
      }
    }
    expect(resolveWork("Od 1", allWorks)).toMatchObject({ work: { reader: "greek", slug: "odyssey-1" }, cite: "" });
    expect(resolveWork("Od 1.33", allWorks)).toMatchObject({ work: { reader: "greek", slug: "odyssey-1" }, cite: "1.33" });
    expect(resolveWork("Od 5", allWorks)).toMatchObject({ work: { reader: "greek", slug: "odyssey-5" }, cite: "" });
    expect(resolveWork("Od 30", allWorks)).toMatchObject({ work: { reader: "edda", slug: "oddrunargratr" }, cite: "30" });
    expect(resolveWork("Aen. 1.157", allWorks)).toMatchObject({ work: { reader: "latin", slug: "aeneid-1" }, cite: "1.157" });
    expect(resolveWork("RV 1.1.1", allWorks)).toMatchObject({ work: { reader: "rigveda", slug: "mandala-1" }, cite: "1.1" });
    expect(resolveWork("RV 10.129.1", allWorks)).toMatchObject({ work: { reader: "rigveda", slug: "mandala-10" }, cite: "129.1" });
    expect(resolveWork("rv 3:62:10", allWorks)).toMatchObject({ work: { reader: "rigveda", slug: "mandala-3" }, cite: "62.10" });
    expect(resolveWork("Kena 1.1", allWorks)).toMatchObject({ work: { reader: "upanishads", slug: "kena" }, cite: "1.1" });
    expect(resolveWork("Kaṭha 1.3.3", allWorks)).toMatchObject({ work: { reader: "upanishads", slug: "katha" }, cite: "1.3.3" });
    expect(resolveWork("Muṇḍ 3.1.1", allWorks)).toMatchObject({ work: { reader: "upanishads", slug: "mundaka" }, cite: "3.1.1" });
    expect(resolveWork("ChU 6.8.7", allWorks)).toMatchObject({ work: { reader: "upanishads", slug: "chandogya-6" }, cite: "8.7" });
    expect(resolveWork("Iliad 1.1", allWorks)).toMatchObject({ work: { reader: "greek", slug: "iliad-1" }, cite: "1.1" });
    expect(resolveWork("Genesis 1:1", allWorks)).toMatchObject({ work: { slug: "genesis" }, cite: "1.1" });
    expect(resolveWork("Beowulf 26", allWorks)).toMatchObject({ work: { reader: "oldenglish", slug: "beowulf" }, cite: "26" });
    expect(resolveWork("Inferno 1.1", allWorks)).toMatchObject({ work: { reader: "italian", slug: "inferno-1" }, cite: "1.1" });
    expect(resolveWork("Hávamál 1", allWorks)).toMatchObject({ work: { reader: "edda", slug: "havamal" }, cite: "1" });
  });
});
