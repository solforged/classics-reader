import { describe, expect, test } from "bun:test";
import { alignKyotoToPunctuated, parseLeggeWikisource, type KyotoWord } from "./kyoto";

const tok = (form: string): KyotoWord => ({
  form, lemma: form, upos: "NOUN", xpos: "n,名詞,人,人", feats: {}, gloss: "test",
});

describe("Kyoto UD alignment and Legge Wikisource parser", () => {
  test("parses Legge bilingual Wikisource blocks and skips header/title/license", () => {
    const raw = `{{header
 | title = The Great Learning
}}
{{lang|zh|'''大學'''}}

'''The Great Learning'''

{{lang|zh|大學之道，在明明德。}}

What the Great Learning teaches, is to ''illustrate'' illustrious virtue.

{{translation license
|original={{pd-old}}
}}
[[Category:Chinese Classics]]`;
    const pairs = parseLeggeWikisource(raw, "test");
    expect(pairs).toHaveLength(1);
    expect(pairs[0]!.zh).toBe("大學之道，在明明德。");
    expect(pairs[0]!.en).toEqual(["What the Great Learning teaches, is to illustrate illustrious virtue."]);
  });

  test("aligns Kyoto tokens across punctuated blocks with minor glyph variants", () => {
    const tokens = [..."大學之道在明明德在親民"].map(tok);
    const aligned = alignKyotoToPunctuated(tokens, ["大學之道，", "在明明德，在親民。"], "test");
    expect(aligned.blocks[0]!.tokens.map((t) => t.form).join("")).toBe("大學之道");
    expect(aligned.blocks[0]!.punctAfter.get(3)).toBe("，");
    expect(aligned.blocks[1]!.tokens.map((t) => t.form).join("")).toBe("在明明德在親民");
    expect(aligned.blocks[1]!.punctAfter.get(3)).toBe("，");
    expect(aligned.blocks[1]!.punctAfter.get(6)).toBe("。");
  });
});
