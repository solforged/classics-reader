// Tags a section of Empiriomonism or a part of a Tektology chapter with UDPipe 2 (russian-syntagrus-ud-2.17-251125) and
// writes CoNLL-U into corpora/bogdanov/data/conllu/<unit>.conllu or data/tektology/conllu/<unit>.conllu; pin the
// printed SHA-256 in sources.ts.
// Usage: bun corpora/bogdanov/tools/tag.ts 1-1-intro 1-1-s1 t1-1
import { mkdir } from "node:fs/promises";
import { join, relative } from "node:path";
import { cacheDir } from "../../../scripts/core/fetch";
import { parseConlluUnit } from "../lib/conllu";
import { decodeFb2Zip, parseFb2Essay } from "../lib/fb2";
import { loadChapter, TEKTOLOGY_DATA, TEKTOLOGY_WORKS, unitId } from "../tektology";

const MODEL = "russian-syntagrus-ud-2.17-251125";
const API = "https://lindat.mff.cuni.cz/services/udpipe/api/process";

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

async function tagParagraph(text: string): Promise<string> {
  // UD_Russian-SynTagRus was trained with ASCII quotes; Russian guillemets (« ») stay glued to adjacent words and
  // corrupt lemmatization ("«телам»" → "«теламо"). Replace «/» with ASCII " for tagging, then restore them in order.
  const quotes: string[] = [];
  const normalized = text.replace(/[«»]/gu, (q) => {
    quotes.push(q);
    return '"';
  });
  const body = new URLSearchParams({ model: MODEL, tokenizer: "", tagger: "", data: normalized });
  const response = await fetch(API, { method: "POST", body });
  if (!response.ok) throw new Error(`UDPipe HTTP ${response.status}: ${await response.text()}`);
  const json = (await response.json()) as { result: string };
  if (!quotes.length) return json.result;
  // Restore original « / » in both `# text = ` lines and token form/lemma columns independently per sentence.
  const outLines: string[] = [];
  let textQuoteIdx = 0;
  let tokQuoteIdx = 0;
  for (const line of json.result.split("\n")) {
    if (line.startsWith("# text = ")) {
      outLines.push("# text = " + line.slice("# text = ".length).replaceAll('"', () => quotes[textQuoteIdx++]!));
    } else if (!line || line.startsWith("#")) {
      outLines.push(line);
    } else {
      const cols = line.split("\t");
      if (cols[1]!.includes('"')) {
        const start = tokQuoteIdx;
        cols[1] = cols[1]!.replaceAll('"', () => quotes[tokQuoteIdx++]!);
        let lemmaIdx = start;
        cols[2] = cols[2]!.replaceAll('"', () => quotes[lemmaIdx++]!);
      }
      outLines.push(cols.join("\t"));
    }
  }
  if (textQuoteIdx !== quotes.length || tokQuoteIdx !== quotes.length) {
    throw new Error(`Quote restore mismatch: expected ${quotes.length}, text=${textQuoteIdx}, tokens=${tokQuoteIdx}`);
  }
  return outLines.join("\n");
}

function stripSpacesAfter(misc: string): string {
  if (misc === "_") return "_";
  const parts = misc.split("|").filter((p) => !p.startsWith("SpacesAfter=") && !p.startsWith("SpacesBefore="));
  return parts.length ? parts.join("|") : "_";
}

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
    empiriomonism ??= decodeFb2Zip(await Bun.file(join(cacheDir("bogdanov"), "empiriomonizm.fb2.zip")).bytes());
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
  await mkdir(outDir, { recursive: true });
  const blocks: string[] = [];
  let headerMeta: string[] = [];
  for (const par of paragraphs) {
    const raw = await tagParagraph(par.text);
    const rawBlocks = raw.trim().split(/\n\n+/u).filter(Boolean);
    let sentInPar = 0;
    for (const b of rawBlocks) {
      const lines = b.split("\n");
      const meta: string[] = [];
      const tokenLines: string[] = [];
      let textLine = "";
      for (const line of lines) {
        if (line.startsWith("# generator = ") || line.startsWith("# udpipe_model")) {
          if (!headerMeta.length) meta.push(line);
        } else if (line.startsWith("# text = ")) {
          textLine = line.slice("# text = ".length).trim();
        } else if (!line.startsWith("#")) {
          const cols = line.split("\t");
          cols[9] = stripSpacesAfter(cols[9]!);
          tokenLines.push(cols.join("\t"));
        }
      }
      if (!tokenLines.length) continue;
      if (meta.length && !headerMeta.length) headerMeta = meta;
      sentInPar++;
      const prefix = blocks.length === 0 ? [...headerMeta] : [];
      blocks.push([
        ...prefix,
        `# unit = ${unit}`,
        `# par = ${par.n}`,
        `# sent_id = ${unit}-p${par.n}-s${sentInPar}`,
        `# text = ${textLine}`,
        ...tokenLines,
      ].join("\n"));
    }
  }
  const output = blocks.join("\n\n") + "\n";
  // Verify exact round-trip against the FB2 paragraphs before writing.
  const parsed = parseConlluUnit(output, unit);
  if (parsed.length !== paragraphs.length) {
    throw new Error(`${unit}: parsed ${parsed.length} paragraphs, FB2 has ${paragraphs.length}`);
  }
  for (let i = 0; i < parsed.length; i++) {
    const got = parsed[i]!.text;
    const want = paragraphs[i]!.text;
    if (got !== want) {
      throw new Error(`${unit} par ${paragraphs[i]!.n}: CoNLL-U text differs from FB2\n  got:  ${got}\n  want: ${want}`);
    }
  }
  const outPath = join(outDir, `${unit}.conllu`);
  await Bun.write(outPath, output);
  const sha = new Bun.CryptoHasher("sha256").update(output).digest("hex");
  console.log(`wrote ${relative(join(import.meta.dir, ".."), outPath)} (${parsed.length} pars, ${blocks.length} sentences) SHA-256 ${sha}`);
}
