import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { load } from "cheerio";
import { pack } from "../../packs/fra";
import { cacheDir } from "../../scripts/core/fetch";
import { Concordance, Outputs } from "../../scripts/core/outputs";
import { align, extractNoteCalls } from "./align";
import { extractEndnotes } from "./endnotes";
import { englishHeadings, site } from "./site";
import { FILE, SHA } from "./sources";
import { extractVolume, volumeHeadings } from "./volume";
import { dict, glosses } from "./words";

const bytes = await Bun.file(join(cacheDir(site.id), FILE)).bytes();
const sha = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
if (sha !== SHA) throw new Error(`${FILE}: SHA-256 ${sha}, expected ${SHA}; check the edition before rebuilding`);
const $ = load(new TextDecoder().decode(bytes));
const volume = extractVolume($);
const frenchNotes = extractEndnotes($);
const noteCount = 318;
if (frenchNotes.size !== noteCount) throw new Error(`${FILE}: expected ${noteCount} French endnotes, found ${frenchNotes.size}`);
for (let n = 1; n <= noteCount; n++) {
  if (!frenchNotes.has(String(n))) throw new Error(`${FILE}: missing French endnote ${n}`);
}

const data = join(import.meta.dir, "data");
const noteFile = "michelet-t1-notes.json";
const files = (await readdir(data)).filter(file => file.endsWith(".json") && file !== noteFile);
const drafts = new Map<string, unknown>(await Promise.all(files.map(async file =>
  [file.slice(0, -5), await Bun.file(join(data, file)).json()] as const)));
const works = align({
  volume, siteSlugs: site.works.map(w => w.slug), drafts,
  frenchHeadings: volumeHeadings, englishHeadings,
  noteCalls: extractNoteCalls($), frenchNotes, englishNotes: await Bun.file(join(data, noteFile)).text(),
});
const out = new Outputs(site.id);
await out.reset();
const concordance = new Concordance(site.sides, { context: 70 });
for (const work of works) {
  await out.writeWork(work);
  const counts = concordance.addWork(work.slug, work.rows, work.analyses);
  console.log(`${work.slug}: ${work.rows.length} aligned rows; ${counts.parsed} glossed occurrences`);
}
await out.writeShards("lex", dict);
await concordance.write(out, lemma => glosses.get(pack.fold(lemma)) ?? "");
