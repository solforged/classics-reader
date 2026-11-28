import { join } from "node:path";
import { load } from "cheerio";
import { pack } from "../../packs/fra";
import { cacheDir } from "../../scripts/core/fetch";
import { Concordance, Outputs } from "../../scripts/core/outputs";
import { align } from "./align";
import endnotes from "./data/michelet-t1-notes.json";
import { passages, site } from "./site";
import { FILE, SHA } from "./sources";
import { dict, glosses } from "./words";

const bytes = await Bun.file(join(cacheDir(site.id), FILE)).bytes();
const sha = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
if (sha !== SHA) throw new Error(`${FILE}: SHA-256 ${sha}, expected ${SHA}; check the edition before rebuilding`);
const $ = load(new TextDecoder().decode(bytes));
const works = await Promise.all(passages.map(async p => align($, p,
  await Bun.file(join(import.meta.dir, "data", `${p.slug}.json`)).json(), endnotes)));
for (const n of Object.keys(endnotes)) {
  if (!works.some(w => `michelet-${n}` in w.notes)) throw new Error(`Unattached author’s note: ${n}`);
}
const out = new Outputs(site.id);
await out.reset();
const concordance = new Concordance(site.sides, { context: 70 });
for (const work of works) {
  await out.writeWork(work);
  const counts = concordance.addWork(work.slug, work.rows, work.analyses);
  console.log(`${work.slug}: ${work.rows.length} aligned paragraphs; ${counts.parsed} glossed occurrences`);
}
await out.writeShards("lex", dict);
await concordance.write(out, lemma => glosses.get(pack.fold(lemma)) ?? "");
