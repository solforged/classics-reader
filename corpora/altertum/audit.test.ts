// Audits the English of the Classical Scholarship Reader against the German it translates: every row and footnote has
// English of a plausible length (a dropped clause shows as a short row), and wherever a term of data/terms.tsv occurs in
// the German of a row, one of its fixed renderings occurs in the English of that row.
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { parseConlluUnit } from "../gcr/lib/conllu";
import { parseSourceTsv, parseTsvMap } from "../gcr/lib/source";
import { normalizeLemma } from "./lib/lemmas";
import { WORK_SLUGS } from "./sources";

const DATA = join(import.meta.dir, "data");
const read = (...path: string[]) => readFileSync(join(DATA, ...path), "utf8");
const words = (s: string) => s.split(/\s+/u).filter((w) => /\p{L}/u.test(w)).length;

/** German lemma (folded) → English renderings (lowercase). */
const TERMS = new Map(
  read("terms.tsv").split("\n").filter((l) => l && !l.startsWith("#")).map((line) => {
    const [de, en] = line.split("\t");
    return [pack.fold(de!), en!.split("|").map((r) => r.toLowerCase())] as const;
  }),
);

describe.each(WORK_SLUGS.map((slug) => [slug]))("%s", (slug) => {
  const source = parseSourceTsv(read("de", `${slug}.tsv`), `de/${slug}.tsv`);
  const english = parseTsvMap(read("en", `${slug}.tsv`), `en/${slug}.tsv`);
  const conllu = new Map(parseConlluUnit(read("conllu", `${slug}.conllu`), slug).map((p) => [p.par, p]));

  test("every row's English is of a plausible length", () => {
    const off = source.paragraphs.flatMap((p) => {
      const de = words(p.text);
      const en = words((english.get(String(p.par)) ?? "").replace(/\{\d+-\d+\}/gu, ""));
      // Short rows (a dateline, a sentence across a page break) vary too much to judge.
      return de >= 12 && (en < 0.9 * de || en > 2 * de) ? [`${p.rowId}: ${de} German words, ${en} English`] : [];
    });
    expect(off).toEqual([]);
  });

  test("the German terms of the termbase keep their English renderings", () => {
    const misses: string[] = [];
    for (const p of source.paragraphs) {
      const en = (english.get(String(p.par)) ?? "").toLowerCase();
      const found = new Set<string>();
      for (const sentence of conllu.get(p.par)?.sentences ?? []) {
        for (const surface of sentence.surfaces) {
          for (const w of surface.words) found.add(pack.fold(normalizeLemma(w.lemma, w.form)));
        }
      }
      for (const lemma of found) {
        const renderings = TERMS.get(lemma);
        if (renderings && !renderings.some((r) => en.includes(r))) misses.push(`${p.rowId}: ${lemma} → ${renderings.join(" | ")}`);
      }
    }
    expect(misses).toEqual([]);
  });
});
