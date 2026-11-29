// Tags Goethe's Faust I German paragraphs (aligned from GerDraCor TEI XML) with UDPipe 2 (german-gsd-ud-2.17-251125)
// and writes pinned CoNLL-U into corpora/german/goethe/data/conllu/faust-1.conllu, verifying character-for-character
// round-trip per paragraph.
// Usage: bun corpora/german/goethe/tools/tag.ts
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { cacheDir } from "../../../../scripts/core/fetch";
import { parseConlluUnit } from "../../../gcr/lib/conllu";
import { UDPIPE_MODEL } from "../../../gcr/sources";
import { alignFaust1 } from "../lib/faust1";

const API = "https://lindat.mff.cuni.cz/services/udpipe/api/process";
const QUOTE_RE = /[„“»«‹›]/gu;
const CONCURRENCY = 6;

async function tagParagraph(text: string): Promise<string> {
  const quotes: string[] = [];
  const normalized = text.replace(QUOTE_RE, (q) => {
    quotes.push(q);
    return '"';
  });
  const body = new URLSearchParams({ model: UDPIPE_MODEL, tokenizer: "", tagger: "", data: normalized });
  let lastErr: unknown;
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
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
    } catch (err) {
      lastErr = err;
      if (attempt < 5) await Bun.sleep(attempt * 1500);
    }
  }
  throw lastErr;
}

function stripSpacesAfter(misc: string): string {
  if (misc === "_") return "_";
  const parts = misc.split("|").filter((p) => !p.startsWith("SpacesAfter=") && !p.startsWith("SpacesBefore="));
  return parts.length ? parts.join("|") : "_";
}

function formatParagraphBlocks(
  unit: string,
  par: number,
  raw: string,
  includeHeader: boolean,
): { headerMeta: string[]; blocks: string[] } {
  const rawBlocks = raw.trim().split(/\n\n+/u).filter(Boolean);
  const headerMeta: string[] = [];
  const parsedSents: { textLine: string; tokenLines: string[] }[] = [];

  for (const b of rawBlocks) {
    const lines = b.split("\n");
    const tokenLines: string[] = [];
    let textLine = "";
    for (const line of lines) {
      if (line.startsWith("# generator = ") || line.startsWith("# udpipe_model")) {
        if (includeHeader && headerMeta.length < 3) headerMeta.push(line);
      } else if (line.startsWith("# text = ")) {
        textLine = line.slice("# text = ".length).trim();
      } else if (!line.startsWith("#")) {
        const cols = line.split("\t");
        cols[9] = stripSpacesAfter(cols[9]!);
        tokenLines.push(cols.join("\t"));
      }
    }
    if (!tokenLines.length) continue;
    const prev = parsedSents.at(-1);
    const prevLast = prev?.tokenLines.at(-1)?.split("\t");
    if (prev && prevLast && prevLast[9]!.includes("SpaceAfter=No")) {
      const offset = Number(prevLast[0]!);
      const shiftId = (id: string) =>
        id.includes("-")
          ? id.split("-").map((n) => String(Number(n) + offset)).join("-")
          : String(Number(id) + offset);
      const shifted = tokenLines.map((tl) => {
        const c = tl.split("\t");
        c[0] = shiftId(c[0]!);
        if (c[6] && /^\d+$/u.test(c[6]) && c[6] !== "0") c[6] = String(Number(c[6]) + offset);
        return c.join("\t");
      });
      prev.textLine += textLine;
      prev.tokenLines.push(...shifted);
    } else {
      parsedSents.push({ textLine, tokenLines });
    }
  }

  const blocks = parsedSents.map(({ textLine, tokenLines }, idx) =>
    [
      ...(includeHeader && idx === 0 ? headerMeta : []),
      `# unit = ${unit}`,
      `# par = ${par}`,
      `# sent_id = ${unit}-p${par}-s${idx + 1}`,
      `# text = ${textLine}`,
      ...tokenLines,
    ].join("\n"),
  );
  return { headerMeta, blocks };
}

const cache = cacheDir("german");
const deXml = await Bun.file(join(cache, "goethe-faust-1-de.xml")).text();
const enTxt = await Bun.file(join(cache, "goethe-faust-1-taylor.txt")).text();
const plan = alignFaust1(deXml, enTxt);

console.log(`Tagging ${plan.paragraphs.length} German paragraphs of faust-1 with UDPipe 2 (${UDPIPE_MODEL})...`);

const rawResults: string[] = new Array(plan.paragraphs.length);
let nextIdx = 0;
let done = 0;

async function worker() {
  while (nextIdx < plan.paragraphs.length) {
    const idx = nextIdx++;
    const p = plan.paragraphs[idx]!;
    rawResults[idx] = await tagParagraph(p.text);
    done++;
    if (done % 200 === 0 || done === plan.paragraphs.length) {
      console.log(`  tagged ${done}/${plan.paragraphs.length}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

const allBlocks: string[] = [];
for (let i = 0; i < plan.paragraphs.length; i++) {
  const p = plan.paragraphs[i]!;
  const { blocks } = formatParagraphBlocks("faust-1", p.par, rawResults[i]!, i === 0);
  allBlocks.push(...blocks);
}

const output = allBlocks.join("\n\n") + "\n";
const verified = parseConlluUnit(output, "faust-1");
if (verified.length !== plan.paragraphs.length) {
  throw new Error(`faust-1: parsed ${verified.length} paragraphs, plan has ${plan.paragraphs.length}`);
}
for (let i = 0; i < verified.length; i++) {
  const got = verified[i]!.text;
  const want = plan.paragraphs[i]!.text;
  if (got !== want) {
    throw new Error(`faust-1 par ${plan.paragraphs[i]!.par}: CoNLL-U text differs from source\n  got:  ${got}\n  want: ${want}`);
  }
}

const outDir = join(import.meta.dir, "..", "data", "conllu");
await mkdir(outDir, { recursive: true });
const outPath = join(outDir, "faust-1.conllu");
await Bun.write(outPath, output);
const sha = new Bun.CryptoHasher("sha256").update(output).digest("hex");
console.log(`wrote goethe/data/conllu/faust-1.conllu (${verified.length} pars, ${allBlocks.length} sentences) SHA-256 ${sha}`);
