import { describe, expect, test } from "bun:test";
import { readGlaux } from "./glaux";

const xml = (...forms: string[]): string =>
  `<treebank><sentence id="1">${forms.map((form, i) =>
    `<word id="${i + 1}" form="${form}" div_section="2.3" lemma="${/G/u.test(form) ? "G" : form}" postag="${/G/u.test(form) ? "z--------" : "n-s---nn-"}"/>`).join("")}</sentence></treebank>`;

describe("readGlaux markers", () => {
  test("a page break leaves the word it fell in whole, and alone is no token", () => {
    expect(readGlaux(xml("τGῆς", "G?", "λόγου")).map((w) => w.form)).toEqual(["τῆς", "λόγου"]);
  });

  test("as lacunae, each marker prints as … between the letters it fell in", () => {
    expect(readGlaux(xml("θεωρίαν", "G_2F", "G?πλοκα", "ἱG_6F"), { lacunae: true }).map((w) => w.form))
      .toEqual(["θεωρίαν", "…", "…", "πλοκα", "ἱ", "…"]);
  });
});
