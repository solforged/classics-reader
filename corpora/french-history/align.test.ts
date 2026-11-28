import { expect, test } from "bun:test";
import { load } from "cheerio";
import { sourceUnits } from "../../scripts/core/types";
import { align } from "./align";

const $ = load('<h2>Préface</h2><p>Une grande <span class="pagenum">(p. ii)</span> lumière.</p><p>Galls<a href="#footnote5">[5]</a>.</p><h3>Other</h3><p>Unrelated.</p><p><a id="footnote5"></a><b>5</b>: A &amp; B.</p>');
const p = { slug: "example", heading: "h2", count: 2, glossedThrough: 1 };
const drafts = [{ id: 1, en: "A great light.", note: "July." }, { id: 2, en: "Galls[5]." }];
const notes = { "5": "A and B." };

test("source paragraphs survive an internal page turn; original and editorial notes remain distinct", () => {
  const work = align($, p, drafts, notes);
  expect(work.rows.map(r => r.id)).toEqual(["1", "2"]);
  const lines = work.rows.map(r => sourceUnits(r, "fr")[0]!.lines[0]!.map(s => typeof s === "string" ? s : s[0]).join(""));
  expect(lines).toEqual(["Une grande lumière.", "Galls[5]."]);
  // “Galls” has a pilot gloss, but this later paragraph was not reviewed for it.
  expect(sourceUnits(work.rows[1]!, "fr")[0]!.lines).toEqual([["Galls[5]."]]);
  expect(work.notes["michelet-5"]).toContain("A &amp; B.");
  expect(work.notes["reader-1"]).toContain("July.");
});
test("rejects missing, out-of-order and unpaired material instead of sliding the translation", () => {
  expect(() => align($, p, drafts.slice(1), notes)).toThrow("expected 2");
  expect(() => align($, p, drafts.toReversed(), notes)).toThrow("§1");
  expect(() => align($, p, [drafts[0]!, { id: 2, en: "Galls." }], notes)).toThrow("note calls");
  expect(() => align($, p, drafts, {})).toThrow("note 5");
  expect(() => align($, { ...p, count: 3 }, [...drafts, { id: 3, en: "Unrelated." }], notes)).toThrow("§3");
});
