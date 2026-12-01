// Tags a section of Empiriomonism or a part of a Tektology chapter with UDPipe 2 (packs/rus/build/udpipe.ts) and
// writes CoNLL-U into corpora/bogdanov/data/conllu/<unit>.conllu or data/tektology/conllu/<unit>.conllu; pin the
// printed SHA-256 in sources.ts.
// Usage: bun corpora/bogdanov/tools/tag.ts 1-1-intro 1-1-s1 t1-1
import { join } from "node:path";
import { UDPIPE } from "../../../packs/rus/build/udpipe";
import { cacheDir } from "../../../scripts/core/fetch";
import { tagToFile } from "../../../scripts/core/udpipe";
import { parseFb2Essay, readFb2Zip } from "../lib/fb2";
import { SOURCES } from "../sources";
import { loadChapter, TEKTOLOGY_DATA, TEKTOLOGY_WORKS, unitId } from "../tektology";

const UNIT_SPEC: Readonly<Record<string, { essay: string; sectionKey: string }>> = {
  "1-1-intro": { essay: "Идеал познания", sectionKey: "intro" },
  "1-1-s1": { essay: "Идеал познания", sectionKey: "1" },
  "1-1-s2": { essay: "Идеал познания", sectionKey: "2" },
  "1-1-s3": { essay: "Идеал познания", sectionKey: "3" },
  "1-1-s4": { essay: "Идеал познания", sectionKey: "4" },
  "1-1-s5": { essay: "Идеал познания", sectionKey: "5" },
  "1-1-s6": { essay: "Идеал познания", sectionKey: "6" },
  "1-1-s7": { essay: "Идеал познания", sectionKey: "7" },
  "1-1-s8": { essay: "Идеал познания", sectionKey: "8" },
  "1-1-end": { essay: "Идеал познания", sectionKey: "end" },
};

const requested = process.argv.slice(2);
if (!requested.length) {
  console.error(`Usage: bun corpora/bogdanov/tools/tag.ts <unit...> (${Object.keys(UNIT_SPEC).join(", ")}, t<chapter>-<part>)`);
  process.exit(1);
}

let empiriomonism: string | undefined;

/** The unit's numbered paragraphs and the directory its CoNLL-U belongs in. */
async function resolveUnit(unit: string): Promise<{ paragraphs: { n: number; text: string }[]; outDir: string }> {
  const spec = UNIT_SPEC[unit];
  if (spec) {
    const file = "empiriomonizm.fb2.zip";
    empiriomonism ??= await readFb2Zip(join(cacheDir("bogdanov"), file), SOURCES[file]![1], file);
    const essay = parseFb2Essay(empiriomonism, spec.essay);
    const section = essay.sections.find((s) => s.key === spec.sectionKey);
    if (!section) throw new Error(`Essay "${spec.essay}" has no section "${spec.sectionKey}"`);
    return { paragraphs: section.paragraphs, outDir: join(import.meta.dir, "..", "data", "conllu") };
  }
  for (const work of TEKTOLOGY_WORKS) {
    const chapter = await loadChapter(work);
    const part = chapter.parts.findIndex((_, i) => unitId(work, i) === unit);
    if (part < 0) continue;
    const paragraphs = chapter.parts[part]!.flatMap((b) => (b.kind === "par" ? [b] : []));
    return { paragraphs, outDir: join(TEKTOLOGY_DATA, "conllu") };
  }
  throw new Error(`Unknown unit "${unit}"`);
}

for (const unit of requested) {
  const { paragraphs, outDir } = await resolveUnit(unit);
  await tagToFile(join(outDir, `${unit}.conllu`), unit, paragraphs, UDPIPE);
}
