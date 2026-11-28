// Tags sections of Mikhailovsky's «Герои и толпа» with UDPipe 2 (russian-syntagrus-ud-2.17-251125) and writes
// pinned CoNLL-U into corpora/mikhailovsky/data/conllu/<unit>.conllu.
// Usage: bun corpora/mikhailovsky/tools/tag.ts s1
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { cacheDir } from "../../../scripts/core/fetch";
import { parseConlluUnit } from "../lib/conllu";
import { parseWikiEssay } from "../lib/wiki";

const MODEL = "russian-syntagrus-ud-2.17-251125";
const API = "https://lindat.mff.cuni.cz/services/udpipe/api/process";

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

async function tagParagraph(text: string): Promise<string> {
  // UD_Russian-SynTagRus was trained with ASCII quotes; guillemets (« ») stick to adjacent words and distort lemmas.
  // Replace «/» with ASCII " for tagging, then restore them in exact order in both `# text` and token columns.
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

  const blocks: string[] = [];
  let headerMeta: string[] = [];
  for (const par of section.paragraphs) {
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
  // Verify exact round-trip against the parsed paragraphs before writing.
  const parsed = parseConlluUnit(output, unit);
  if (parsed.length !== section.paragraphs.length) {
    throw new Error(`${unit}: parsed ${parsed.length} paragraphs, wiki has ${section.paragraphs.length}`);
  }
  for (let i = 0; i < parsed.length; i++) {
    const got = parsed[i]!.text;
    const want = section.paragraphs[i]!.text;
    if (got !== want) {
      throw new Error(`${unit} par ${section.paragraphs[i]!.n}: CoNLL-U text differs from source\n  got:  ${got}\n  want: ${want}`);
    }
  }
  const outPath = join(outDir, `${unit}.conllu`);
  await Bun.write(outPath, output);
  const sha = new Bun.CryptoHasher("sha256").update(output).digest("hex");
  console.log(`wrote data/conllu/${unit}.conllu (${parsed.length} pars, ${blocks.length} sentences) SHA-256 ${sha}`);
}
