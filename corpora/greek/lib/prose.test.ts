import { expect, test } from "bun:test";
import { parseGreek } from "./prose";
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
