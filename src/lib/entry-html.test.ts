import { expect, test } from "bun:test";
import { pack as oldEnglish } from "../../packs/ang";
import { pack } from "../../packs/lat";
import { pack as persian } from "../../packs/fas";
import { dictionaryHtmlFor } from "./entry-html";

test("collapsed plain homograph summaries strip formatting, truncate, then escape text", () => {
  const plain = 'a & b "quoted" ' + "x".repeat(80);
  const html = dictionaryHtmlFor(pack, { entries: { frieze: [{ head: "test", sections: [
    { classes: ["NOUN"], senses: [{ gloss: "matching sense" }] },
    { classes: ["VERB"], senses: [{ gloss: `<b>a</b>${plain.slice(1)}` }] },
  ] }] } }, { morph: "NOUN" });
  expect(html.match(/<span class="homograph-gloss">(.*?)<\/span>/)?.[1])
    .toBe(`a &amp; b &quot;quoted&quot; ${"x".repeat(80 - plain.indexOf("x"))}…`);
});

test("a Wiktionary head line drops the headword printed above it", () => {
  const html = dictionaryHtmlFor(pack, { entries: { wikt: [{ head: "arma", sections: [
    { label: "<i>noun</i> ", grammar: "arma • (árma) n pl", senses: [{ gloss: "arms" }] },
  ] }] } });
  expect(html).toContain('<div class="entry-grammar"><i>noun</i> (árma) n pl</div>');

  const interj = dictionaryHtmlFor(pack, { entries: { wikt: [{ head: "а", sections: [
    { label: "<i>interjection</i> ", grammar: "а! • (a!)", senses: [{ gloss: "ah!" }] },
  ] }] } });
  expect(interj).toContain('<div class="entry-grammar"><i>interjection</i> (a!)</div>');
});

test("a compound's parts in a running-text dictionary show all their entries, not a first gloss of the wrong sense", () => {
  const part = (...texts: string[]) => ({ entries: { steingass: texts.map((text) => ({ head: "کوه", sections: [{ text }] })) } });
  const html = dictionaryHtmlFor(persian, { entries: {}, parts: ["تیره", "کوه"] }, { parts: new Map([
    ["تیره", part("Obscure, dark")],
    ["کوه", part("A window.", "A mountain, hill")],
  ]) });
  const parts = [...html.matchAll(/<details class="compound-part"><summary>(.*?)<\/summary>(.*?)<\/details>/g)];
  expect(parts.map((m) => m[1])).toEqual(["<b>تیره</b>", "<b>کوه</b>"]);
  expect(parts[1]![2]).toContain("A mountain, hill");
});

test("Wiktionary fills a missing Old English name without repeating the primary common-word entry", () => {
  const entries = {
    bt: [{ head: "scyld", sections: [{ classes: ["NOUN", "PROPN"], senses: [{ gloss: "a shield." }] }] }],
    wikt: [
      { head: "scyld", sections: [{ label: "<i>noun</i> ", senses: [{ gloss: "alternative form of sċield" }] }] },
      { head: "Scyld", sections: [{ label: "<i>proper noun</i> ", senses: [{ gloss: "legendary ancestor of the Scyldings" }] }] },
    ],
  };
  const morph = "PROPN Case=Nom|Number=Sing";
  const html = dictionaryHtmlFor(oldEnglish, { entries }, { morph });
  const [visible, common] = html.split('<details class="common-dictionary">', 2);
  expect(visible).toContain("<h4>Wiktionary</h4>");
  expect(visible).toContain("legendary ancestor of the Scyldings");
  expect(visible).not.toContain("a shield.");
  expect(common).toContain("<h4>Bosworth–Toller</h4>");
  expect(common).toContain("a shield.");
  expect(html).not.toContain("alternative form of sċield");

  const commonReading = dictionaryHtmlFor(oldEnglish, { entries }, { morph: "NOUN" });
  expect(commonReading).toContain("a shield.");
  expect(commonReading).not.toContain("Wiktionary");

  const bt = [...entries.bt, { head: "Scyld", sections: [{ classes: ["PROPN"], senses: [{ gloss: "Danish king" }] }] }];
  const coveredName = dictionaryHtmlFor(oldEnglish, { entries: { ...entries, bt } }, { morph });
  expect(coveredName).toContain("Danish king");
  expect(coveredName).not.toContain("Wiktionary");
});
