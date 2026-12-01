import { describe, expect, test } from "bun:test";
import {
  alphaWords,
  checkDoubleQuotes,
  findFrenchCitationAbbrev,
  firstWordDiff,
  GERMAN_ABBREV_RE,
  normalizeWords,
  readMuqaddimahConlluArabic,
  removeWordSubsequence,
  runAudit,
  stripFarneworthWikitext,
  unlicensedHedges,
  verifyMuqaddimahNoteQuotes,
} from "./audit-translations";

describe("audit-translations helpers", () => {
  test("normalizeWords folds smart punctuation, dashes, footnote refs, and italics", () => {
    expect(normalizeWords("“He’s _not_ here,”—she said[12].")).toEqual(["he's", "not", "here", "she", "said"]);
  });

  test("firstWordDiff reports exact divergence and length mismatches", () => {
    expect(firstWordDiff(["a", "b", "c"], ["a", "b", "c"])).toBeNull();
    const diff = firstWordDiff(["a", "b", "c"], ["a", "x", "c"]);
    expect(diff?.index).toBe(1);
    expect(diff?.expected).toBe("b");
    expect(diff?.actual).toBe("x");
    expect(firstWordDiff(["a", "b"], ["a"])?.actual).toBe("<EOF>");
  });

  test("removeWordSubsequence removes an exact token span once", () => {
    const tokens = ["one", "two", "three", "two", "three"];
    expect(removeWordSubsequence(tokens, ["two", "three"])).toBe(true);
    expect(tokens).toEqual(["one", "two", "three"]);
    expect(removeWordSubsequence(tokens, ["missing"])).toBe(false);
  });

  test("stripFarneworthWikitext preserves 1775 {{SIC}} spellings, joins cross-page hws/hwe, and counts primary refs", () => {
    const p1 = "<noinclude>Header</noinclude>{{di|S}}{{uc|ince}} he {{SIC|shoud|should}} command<ref name=\"a\">Note 1</ref> {{hws|Sea|Sea-commanders}}<noinclude>com-</noinclude>";
    const p2 = "<noinclude>Header 2</noinclude>{{hwe|commanders|Sea-commanders}} well.<ref follow=\"a\">continued</ref>";
    const { text, refCount } = stripFarneworthWikitext([p1, p2]);
    expect(refCount).toBe(1);
    expect(normalizeWords(text)).toEqual(["since", "he", "shoud", "command", "sea", "commanders", "well"]);
  });

  test("verifyMuqaddimahNoteQuotes catches misquoted printed Arabic in notes", () => {
    const arabic = readMuqaddimahConlluArabic("# newpar id = row.1\n# sent_id = row.1.1\n# text = منها أن هؤلاء البهاليل\n");
    const ok = verifyMuqaddimahNoteQuotes(
      new Map([["row.1", ["The edition prints منها أن هؤلاء البهاليل; translated as printed."]]]),
      arabic,
    );
    expect(ok).toEqual([]);

    const bad = verifyMuqaddimahNoteQuotes(
      new Map([["row.1", ["The edition prints ومنها أن هؤلاء البهاليل; translated as printed."]]]),
      arabic,
    );
    expect(bad.length).toBe(1);
  });

  test("alphaWords ignores spaced punctuation and digits", () => {
    expect(alphaWords("A — B / C (1887) — Über")).toBe(4);
  });

  test("unlicensedHedges licenses literal source cognates and catches unlicensed hedges", () => {
    expect(unlicensedHedges("the so-called law", "так называемый закон", "ru")).toEqual([]);
    expect(unlicensedHedges("the so-called law", "этот закон", "ru")).toEqual(["so-called"]);
    expect(unlicensedHedges("sog. interplay and problematic tapestry", "Das sog. Zusammenspiel einer problematischen Gobelin-Kunst", "de")).toEqual([]);
    expect(unlicensedHedges("lust is supposedly a special case", "Herrschsucht sei ein Spezialfall", "de")).toEqual(["supposedly"]);
    expect(unlicensedHedges("the Bayeux Tapestry", "la tapisserie de Bayeux", "fr")).toEqual([]);
    expect(unlicensedHedges("restoring the interplay", "rétablir l'action réciproque", "fr")).toEqual(["interplay"]);
  });

  test("checkDoubleQuotes allows multi-paragraph continuation quotes and catches imbalances", () => {
    expect(checkDoubleQuotes(["He said: “First paragraph.", "“Second paragraph.”"])).toBeNull();
    expect(checkDoubleQuotes(["He said: “First.", "Second.”"])).toBeNull();
    expect(checkDoubleQuotes(["Stray close.”"])).toContain("unmatched closing");
    expect(checkDoubleQuotes(["“Never closed."])).toContain("unclosed");
  });

  test("citation abbreviation guards catch French and German leaks while keeping Latin and names", () => {
    expect(findFrenchCitationAbbrev("Michelet (t. VII, p. 12)")).toBe("t. VII");
    expect(findFrenchCitationAbbrev("Pausan., liv. X, chap. III")).toBe("liv. X");
    expect(findFrenchCitationAbbrev("Sidon., l. I, Épist. III")).toBe("Épist.");
    expect(findFrenchCitationAbbrev("Cod. Theod., l. X, t. XXXI")).toBeNull();
    expect(findFrenchCitationAbbrev("Perrens, Ét. Marcel, p. 251")).toBeNull();

    expect(GERMAN_ABBREV_RE.test("Cäsar und der Senat S. 3")).toBe(true);
    expect(GERMAN_ABBREV_RE.test("vgl. Livy 41, 10, 5 fg.")).toBe(true);
    expect(GERMAN_ABBREV_RE.test("Cäsar und der Senat p. 3")).toBe(false);
  });
});

describe("repository translation invariants", () => {
  test("vendored English and all 12 AI-translated corpora invariants pass", async () => {
    const results = await runAudit();
    expect(results.length).toBe(15);
    for (const r of results) {
      expect(r.errors, `${r.name}: ${r.errors.join("; ")}`).toEqual([]);
      expect(r.status).not.toBe("fail");
    }
  });
});
