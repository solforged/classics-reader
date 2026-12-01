import { expect, test } from "bun:test";
import { parseEnglishBekker, parseGreek, parseGreekBekker, parseGreekChapters } from "./prose";
import { textOf } from "./text";

const linesOf = (body: string) => parseGreek(`<TEI><text><body><div type="edition">
  <div type="textpart" subtype="chapter" n="1"><div type="textpart" subtype="section" n="1">${body}</div></div>
</div></body></text></TEI>`, undefined, "test")[0]!.blocks.map((block) => (block.kind === "prose"
  ? textOf(block.text).chars.join("")
  : block.lines.map((line) => textOf(line).chars.join(""))));

test("verse broken by <lb/>: Leopold's lines run between the breaks, Schenkl's each begin at one", () => {
  expect(linesOf("<p>Βίον θερίζειν <lb/>καὶ τὸν μὲν εἶναι.</p>")).toEqual([["Βίον θερίζειν", "καὶ τὸν μὲν εἶναι."]]);
  expect(linesOf("<p>Καὶ <quote>τὰ μὲν ἐκ γαίας <lb/>τὰ δʼ ἀπʼ αἰθερίου</quote></p>")).toEqual(["Καὶ", ["τὰ μὲν ἐκ γαίας", "τὰ δʼ ἀπʼ αἰθερίου"]]);
  expect(linesOf("<p>πῶς ἡ λέγουσα <quote><lb/>μανθάνω μὲν <lb/>θυμὸς δὲ</quote></p>")).toEqual(["πῶς ἡ λέγουσα", ["μανθάνω μὲν", "θυμὸς δὲ"]]);
});

test("parseGreekBekker reads direct bekker_page divs and splits milestone-marked books", () => {
  const direct = parseGreekBekker(`<TEI><text><body><div type="edition"><div subtype="book" n="1">
    <div subtype="bekker_page" n="1252a"><p rend="align(indent)">ἐπειδὴ πᾶσαν πόλιν.</p></div>
    <div subtype="bekker_page" n="1252b"><p>φύσει μὲν οὖν.</p></div>
  </div></div></body></text></TEI>`, "1", "Pol. 1");
  expect(direct.map((s) => [s.section, s.paragraph])).toEqual([["1252a", true], ["1252b", false]]);

  const milestone = parseGreekBekker(`<TEI><text><body><div type="edition"><div subtype="book" n="2">
    <div subtype="section" n="1"><p rend="align(indent)">διττῆς δὴ <milestone unit="page" n="1103b"/>καὶ τῆς ἠθικῆς.</p></div>
  </div></div></body></text></TEI>`, "2", "EN 2", "1103a");
  expect(milestone.map((s) => [s.section, s.paragraph, s.blocks.map((b) => (b.kind === "prose" ? textOf(b.text).chars.join("") : ""))])).toEqual([
    ["1103a", true, ["διττῆς δὴ"]],
    ["1103b", false, ["καὶ τῆς ἠθικῆς."]],
  ]);
});

test("parseEnglishBekker formats virtue tables (<list rend='row'>) and notes across Bekker pages", () => {
  const pages = parseEnglishBekker(`<TEI><text><body><div type="translation"><div subtype="book" n="2">
    <div subtype="section" n="3"><p rend="align(indent)"><milestone unit="section" n="1220b"/>Table:
      <list rend="table">
        <item><list rend="row"><item>Rashness</item><item>Cowardice</item><item>Courage</item></list></item>
        <milestone unit="section" n="1221a"/>
        <item><list rend="row"><item>Shamelessness<note>A note.</note></item><item>Bashfulness</item><item>Modesty</item></list></item>
      </list>
    </p></div>
  </div></div></body></text></TEI>`, "2", "EE 2");
  expect(pages.map((p) => p.section)).toEqual(["1220b", "1221a"]);
  expect(pages[0]!.blocks[1]).toEqual({ kind: "verse", lines: ["Rashness · Cowardice · Courage"] });
  expect(pages[1]!.notes).toEqual(["A note."]);
});

test("parseGreekChapters merges subsections, adds numeral keraia, and skips trailing fragments", () => {
  const chaps = parseGreekChapters(`<TEI><text><body><div type="edition">
    <div subtype="section" n="1"><div subtype="subsection" n="1"><p>φυλαὶ <num>δ</num> ι ἦσαν.</p></div><div subtype="subsection" n="2"><p>δεύτερον.</p></div></div>
    <div subtype="section" n="frag_1"><div subtype="subsection" n="1"><p>ἀπόσπασμα.</p></div></div>
  </div></body></text></TEI>`, "Ath. Pol.");
  expect(chaps.length).toBe(1);
  expect(chaps[0]!.blocks.map((b) => (b.kind === "prose" ? textOf(b.text).chars.join("") : ""))).toEqual([
    "φυλαὶ δʹ ἦσαν.",
    "δεύτερον.",
  ]);
});
