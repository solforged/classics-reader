import { describe, expect, test } from "bun:test";
import { cleanParagraphText, parseFb2Essay } from "./fb2";

describe("Bogdanov FB2 parser", () => {
  test("cleans editorial asterisks and missing ellipsis spacing", () => {
    expect(cleanParagraphText("эмпириокритицизм* в Эрнсте Махе*")).toBe("эмпириокритицизм в Эрнсте Махе");
    expect(cleanParagraphText("эмоциональные…Собственно")).toBe("эмоциональные… Собственно");
  });

  test("extracts essay subtitle, sections, paragraphs, and stripped footnote links", () => {
    const xml = `<?xml version="1.0" encoding="utf-8"?>
<FictionBook xmlns="http://www.gribuser.ru/xml/fictionbook/2.0" xmlns:l="http://www.w3.org/1999/xlink">
  <body>
    <section>
      <title><p>Книга первая</p></title>
      <section>
        <title><p>Идеал познания</p></title>
        <subtitle>(Эмпириомонизм физического и психического)</subtitle>
        <p>Наш век есть век критики.</p>
        <subtitle>I</subtitle>
        <p>Эмпириокритицизм* — форма позитивизма.<a l:href="#n_1" type="note">[1]</a></p>
      </section>
    </section>
  </body>
  <body name="notes">
    <section id="n_1"><p>Термин принадлежит Авенариусу.</p></section>
  </body>
</FictionBook>`;
    const essay = parseFb2Essay(xml, "Идеал познания");
    expect(essay.subtitle).toBe("Эмпириомонизм физического и психического");
    expect(essay.sections.map((s) => s.key)).toEqual(["intro", "1"]);
    expect(essay.sections[0]!.paragraphs).toEqual([{ n: 1, text: "Наш век есть век критики.", noteIds: [] }]);
    expect(essay.sections[1]!.heading).toBe("I");
    expect(essay.sections[1]!.paragraphs).toEqual([
      { n: 2, text: "Эмпириокритицизм — форма позитивизма.", noteIds: ["n_1"] },
    ]);
    expect(essay.notes.get("n_1")).toBe("Термин принадлежит Авенариусу.");
  });
});
