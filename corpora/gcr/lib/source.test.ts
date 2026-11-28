import { describe, expect, test } from "bun:test";
import { parseSourceTsv, parseTsvMap } from "./source";

describe("GCR source TSV parser", () => {
  test("parses headings, sequential paragraphs, multi-paragraph rowIds, and note keys", () => {
    const sample = [
      "H\ts-1\tLeben und Kosmos\tLife and Cosmos",
      "P\t1\tDas organische Leben ist ein Urphänomen.",
      "P\t2\tErster Absatz.\tsb-heraklit",
      "P\t2\tZweiter Absatz.",
    ].join("\n");
    const parsed = parseSourceTsv(sample, "test.tsv");
    expect(parsed.records).toHaveLength(4);
    expect(parsed.paragraphs).toEqual([
      { kind: "par", par: 1, rowId: "1", text: "Das organische Leben ist ein Urphänomen.", noteIds: [] },
      { kind: "par", par: 2, rowId: "2", text: "Erster Absatz.", noteIds: ["sb-heraklit"] },
      { kind: "par", par: 3, rowId: "2", text: "Zweiter Absatz.", noteIds: [] },
    ]);
  });

  test("rejects duplicate keys in translation TSV maps", () => {
    expect(() => parseTsvMap("1\tFirst\n1\tSecond\n", "en.tsv")).toThrow(/duplicate key "1"/);
  });
});
