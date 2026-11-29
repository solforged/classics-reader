import { expect, test } from "bun:test";
import { parseDictionary } from "./dictionary";

test("restores the ü the DCS export writes as U+FFFC", () => {
  const dict = parseDictionary("id\tword\tgrammar\tpreverbs\tmeanings\n1\tvac\t2. P.\t\tto speak; verk\uFFFCnden\n");
  expect(dict.byId.get("1")?.meanings).toEqual(["to speak", "verkünden"]);
});
