import { expect, test } from "bun:test";
import { editorialNote } from "./lookup";

test("editorialNote trims lexicon-absence boilerplate and skips bare placeholders", () => {
  expect(editorialNote("“unrivalled”: a compound adjective neither dictionary lists")).toBe("“unrivalled”");
  expect(editorialNote("“daily” (Lyc. 10.2), which neither dictionary lists")).toBe("“daily” (Lyc. 10.2)");
  expect(editorialNote("“abbot”: the declined Byzantine title, not the indeclinable Biblical ἀββᾶ"))
    .toBe("“abbot”: the declined Byzantine title, not the indeclinable Biblical ἀββᾶ");
  expect(editorialNote("not a headword of the Middle Liddell or the LSJ")).toBe("");
  expect(editorialNote("a rare compound neither dictionary lists")).toBe("");
});
