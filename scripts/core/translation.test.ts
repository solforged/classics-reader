import { describe, expect, test } from "bun:test";
import { parseTranslation } from "./translation";

describe("parseTranslation", () => {
  test("rejects emphasis in the English, which the page prints as plain text", () => {
    expect(() => parseTranslation("## 1\n\nThey clash their *framea*s.", "test")).toThrow("row 1 marks emphasis");
  });

  test("keeps emphasis in notes and the introduction, a speaker's cue, and a lacuna's asterisks", () => {
    const { intro, rows } = parseTranslation(
      "On *primordia*.\n\n## 1\n\n**Creon.** Lost … * * * here.\n\n> The *framea* is a spear.",
      "test",
    );
    expect(intro).toEqual(["On <i>primordia</i>."]);
    expect(rows).toEqual([{ id: "1", paragraphs: [{ text: "Lost … * * * here.", speaker: "Creon" }], notes: ["The <i>framea</i> is a spear."] }]);
  });
});
