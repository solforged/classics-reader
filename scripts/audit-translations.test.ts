import { describe, expect, test } from "bun:test";
import {
  firstWordDiff,
  normalizeWords,
  readMuqaddimahConlluArabic,
  removeWordSubsequence,
  runAudit,
  stripFarneworthWikitext,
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
});

describe("repository translation invariants", () => {
  test("vendored English and Muqaddimah invariants pass", async () => {
    const results = await runAudit();
    for (const r of results) {
      expect(r.errors, `${r.name}: ${r.errors.join("; ")}`).toEqual([]);
      expect(r.status).not.toBe("fail");
    }
  });
});
