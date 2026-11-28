import { describe, expect, test } from "bun:test";
import { assertGrammarTermsCoverage } from "../../scripts/check-terms";
import { findGrammarTerm, GRAMMAR_TERMS, linkGrammarTerms } from "./terms";

describe("Phase 7 grammar terms glossary", () => {
  test("has unique anchor ids and non-empty definitions", () => {
    const ids = new Set<string>();
    for (const entry of GRAMMAR_TERMS) {
      expect(entry.id).toMatch(/^[a-z0-9-]+$/);
      expect(ids.has(entry.id)).toBe(false);
      ids.add(entry.id);
      expect(entry.definition.trim().length).toBeGreaterThan(15);
    }
  });

  test("links morphology labels including deponent, aorist, optative, and multi-word phrases", () => {
    expect(findGrammarTerm("deponent")?.id).toBe("deponent");
    expect(linkGrammarTerms("deponent", "/terms/")).toContain('href="/terms/#deponent"');

    const linked = linkGrammarTerms("3rd person singular aorist optative middle", "/classics-reader/terms/");
    expect(linked).toContain('href="/classics-reader/terms/#person"');
    expect(linked).toContain('href="/classics-reader/terms/#singular"');
    expect(linked).toContain('href="/classics-reader/terms/#aorist"');
    expect(linked).toContain('href="/classics-reader/terms/#optative"');
    expect(linked).toContain('href="/classics-reader/terms/#middle"');

    const hebrew = linkGrammarTerms("Qal sequential imperfect (wayyiqtol), 3rd person masculine singular", "/terms/");
    expect(hebrew).toContain('href="/terms/#qal"');
    expect(hebrew).toContain('href="/terms/#wayyiqtol"');
  });

  test("covers every morphology label emitted across all language packs and built corpora", async () => {
    const report = await assertGrammarTermsCoverage();
    expect(report.packsChecked).toBeGreaterThanOrEqual(9);
    expect(report.morphsChecked).toBeGreaterThan(100);
    expect(report.missing).toEqual([]);
  });
});
