import { describe, expect, test } from "bun:test";
import { parseConlluUnit } from "./conllu";

describe("parseConlluUnit", () => {
  test("rebuilds Russian text with punctuation and keeps punctuation non-clickable", () => {
    const sample = [
      "# unit = s1",
      "# par = 1",
      "# sent_id = s1-p1-s1",
      "# text = «Герой» — это человек.",
      "1\t«\t«\tPUNCT\t_\t_\t2\tpunct\t_\tSpaceAfter=No",
      "2\tГерой\tгерой\tNOUN\t_\tAnimacy=Anim|Case=Nom|Gender=Masc|Number=Sing\t5\tnsubj\t_\tSpaceAfter=No",
      "3\t»\t»\tPUNCT\t_\t_\t2\tpunct\t_\t_",
      "4\t—\t—\tPUNCT\t_\t_\t5\tpunct\t_\t_",
      "5\tэто\tэто\tPART\t_\t_\t6\texpl\t_\t_",
      "6\tчеловек\tчеловек\tNOUN\t_\tAnimacy=Anim|Case=Nom|Gender=Masc|Number=Sing\t0\troot\t_\tSpaceAfter=No",
      "7\t.\t.\tPUNCT\t_\t_\t6\tpunct\t_\t_",
    ].join("\n");

    const pars = parseConlluUnit(sample, "s1");
    expect(pars).toHaveLength(1);
    expect(pars[0]!.text).toBe("«Герой» — это человек.");
    expect(pars[0]!.sentences[0]!.surfaces[0]!.words).toEqual([]);
    expect(pars[0]!.sentences[0]!.surfaces[1]!.words[0]!.lemma).toBe("герой");
  });
});
