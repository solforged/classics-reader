import { describe, expect, test } from "bun:test";
import type { Article } from "../../../src/lib/dict";
import { glossOf } from "./lane";
import { shortGloss } from "./wiktionary";

const laneArticle = (gloss: string): Article => ({ head: "test", sections: [{ senses: [{ gloss }] }] });

describe("Arabic gloss extraction", () => {
  test("Lane glossOf skips cross-references and joins split subject-pronoun italics", () => {
    expect(glossOf(laneArticle('<i>He,</i> or <i>it, entered.</i> (S, K.)'))).toBe("He, or it, entered");
    expect(glossOf(laneArticle('<i>He</i> (a ram) <i>had much wool.</i> (S.)'))).toBe("He had much wool");
    expect(glossOf(laneArticle('<i>It</i> [a camel, sheep, or merchandise, (see 1,)] <i>was driven</i> [or <i>brought</i>]'))).toBe("It was driven");
    expect(glossOf(laneArticle('[as an inf. n.] is <i>syn. with</i> <span lang="ar">قَصْدٌ</span>: <i>He pursued a right course.</i>')))
      .toBe("He pursued a right course");
    expect(glossOf(laneArticle('<i>i. q.</i> <span lang="ar">أَعْوَانُ الرَّجُلِ</span>.'))).toBe("");
  });

  test("Arabic Wiktionary shortGloss strips bracketed valence notes and nested parentheticals", () => {
    expect(shortGloss("to move [with مِنْ (min) ‘from inside’] (somewhere) to outside; to leave; to exit"))
      .toBe("to move to outside");
    expect(shortGloss("to result from [+عَنْ or مِنْ (something)]")).toBe("to result from");
    expect(shortGloss("to be (or become) open")).toBe("to be open");
  });
});
