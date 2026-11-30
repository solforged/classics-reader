// Tags sections of Mikhailovsky's «Герои и толпа» with UDPipe 2 (russian-syntagrus-ud-2.17-251125) and writes
// pinned CoNLL-U into corpora/mikhailovsky/data/conllu/<unit>.conllu.
// Usage: bun corpora/mikhailovsky/tools/tag.ts s1
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { cacheDir } from "../../../scripts/core/fetch";
import { tagParagraphs } from "../lib/udpipe";
import { parseWikiEssay } from "../lib/wiki";
import { UDPIPE_MODEL } from "../sources";

const UNIT_TO_SECTION: Readonly<Record<string, string>> = {
  s1: "1",
  s2: "2",
  s3: "3",
  s4: "4",
  s5: "5",
  s6: "6",
  s7: "7",
  s8: "8",
  s9: "9",
  s10: "10",
};

const requested = process.argv.slice(2);
if (!requested.length) {
  console.error(`Usage: bun corpora/mikhailovsky/tools/tag.ts <unit...> (${Object.keys(UNIT_TO_SECTION).join(", ")})`);
  process.exit(1);
}

const wikiPath = join(cacheDir("mikhailovsky"), "geroi-i-tolpa.wiki");
const essay = parseWikiEssay(await Bun.file(wikiPath).text());
const outDir = join(import.meta.dir, "..", "data", "conllu");
await mkdir(outDir, { recursive: true });

for (const unit of requested) {
  const sectionKey = UNIT_TO_SECTION[unit];
  if (!sectionKey) throw new Error(`Unknown unit "${unit}"`);
  const section = essay.sections.find((s) => s.key === sectionKey);
  if (!section) throw new Error(`Essay has no section "${sectionKey}"`);
  const { conllu, sentences } = await tagParagraphs(unit, section.paragraphs, UDPIPE_MODEL);
  await Bun.write(join(outDir, `${unit}.conllu`), conllu);
  const sha = new Bun.CryptoHasher("sha256").update(conllu).digest("hex");
  console.log(`wrote data/conllu/${unit}.conllu (${section.paragraphs.length} pars, ${sentences} sentences) SHA-256 ${sha}`);
}
