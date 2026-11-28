import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { pack } from "../../../packs/rus";
import { CONLLU_SHA } from "../sources";
import { parseConlluUnit } from "./conllu";

describe("Bogdanov vendored CoNLL-U units", () => {
  test("parse strictly and emit only labelled Russian UD morphologies", async () => {
    const dir = join(import.meta.dir, "..", "data", "conllu");
    let totalTokens = 0;
    for (const unit of Object.keys(CONLLU_SHA)) {
      const text = await Bun.file(join(dir, `${unit}.conllu`)).text();
      const pars = parseConlluUnit(text, unit);
      expect(pars.length).toBeGreaterThan(0);
      for (const par of pars) {
        for (const sent of par.sentences) {
          for (const surf of sent.surfaces) {
            for (const w of surf.words) {
              totalTokens++;
              const label = pack.describeMorph(w.morph);
              expect(label.pos.length).toBeGreaterThan(0);
            }
          }
        }
      }
    }
    expect(totalTokens).toBeGreaterThan(3000);
  });
});
