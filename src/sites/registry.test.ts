import { describe, expect, test } from "bun:test";
import { PACK_CODES, READER_VIEWS, READERS, type PackId, type ReaderId } from "./registry";
import type { LanguagePack } from "../lang/types";
import type { ReaderSite } from "./types";

// Every reader's site, by id: the module paths come from READERS, so they are imported at run time.
const sites = await Promise.all((Object.keys(READERS) as ReaderId[]).map(async (id) => {
  // A site.ts exports its ReaderSite as `site`; the path is built, so the module's type is not known statically.
  const mod: { site: ReaderSite } = await import(`../../corpora/${id}/site.ts`);
  return mod.site;
}));

describe("collections", () => {
  test("no collection id is a reader view, whose route would hide the collection's page", () => {
    const clashes = sites.flatMap((s) => s.collections.filter((c) => READER_VIEWS.includes(c.id)).map((c) => `${s.id}/${c.id}`));
    expect(clashes).toEqual([]);
  });

  test("a reader's collections all name an index heading or none does", () => {
    const partial = sites.filter((s) => s.collections.some((c) => c.group) && !s.collections.every((c) => c.group));
    expect(partial.map((s) => s.id)).toEqual([]);
  });
});

test("PACK_CODES matches every language pack's code", async () => {
  for (const [id, code] of Object.entries(PACK_CODES) as [PackId, string][]) {
    const mod: { pack: LanguagePack } = await import(`../../packs/${id}/index.ts`);
    expect(mod.pack.code).toBe(code);
  }
});
