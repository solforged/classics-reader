// Tags GCR German source TSVs (corpora/gcr/data/de/<work>.tsv) with UDPipe 2 (german-gsd-ud-2.17-251125) and writes
// pinned CoNLL-U into corpora/gcr/data/conllu/<work>.conllu, verifying character-for-character round-trip per paragraph.
// Usage: bun corpora/gcr/tools/tag.ts [work...]. Other German readers with the same data layout call tagWorks().
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parseConlluUnit } from "../lib/conllu";
import { parseSourceTsv } from "../lib/source";
import { UDPIPE_MODEL, WORK_SLUGS } from "../sources";

const MODEL = UDPIPE_MODEL;
const API = "https://lindat.mff.cuni.cz/services/udpipe/api/process";

// UD_German-GSD handles ASCII double quotes cleanly but can glue typographic German quotes („ “ » « ‹ ›) onto adjacent
// tokens, corrupting lemmatization. Swap them out for ASCII " during tagging and restore the exact characters in order.
const QUOTE_RE = /[„“»«‹›]/gu;

async function tagParagraph(text: string): Promise<string> {
  const quotes: string[] = [];
  const normalized = text.replace(QUOTE_RE, (q) => {
    quotes.push(q);
    return '"';
  });
  const body = new URLSearchParams({ model: MODEL, tokenizer: "", tagger: "", data: normalized });
  let lastErr: unknown;
  for (let attempt = 1; attempt <= 4; attempt++) {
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
          // Skip MWT sub-tokens when counting surface quotes (MWT line holds surface form; sub-tokens shouldn't contain ")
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
      if (attempt < 4) await Bun.sleep(attempt * 1000);
    }
  }
  throw lastErr;
}

function stripSpacesAfter(misc: string): string {
  if (misc === "_") return "_";
  const parts = misc.split("|").filter((p) => !p.startsWith("SpacesAfter=") && !p.startsWith("SpacesBefore="));
  return parts.length ? parts.join("|") : "_";
}

/** Tags <dataDir>/de/<unit>.tsv for each unit into <dataDir>/conllu/<unit>.conllu. */
export async function tagWorks(dataDir: string, units: readonly string[]): Promise<void> {
  const outDir = join(dataDir, "conllu");
  await mkdir(outDir, { recursive: true });

  for (const unit of units) {
    const srcPath = join(dataDir, "de", `${unit}.tsv`);
    const parsedSrc = parseSourceTsv(await Bun.file(srcPath).text(), `data/de/${unit}.tsv`);
    const blocks: string[] = [];
    let headerMeta: string[] = [];

    for (const par of parsedSrc.paragraphs) {
      const raw = await tagParagraph(par.text);
      const rawBlocks = raw.trim().split(/\n\n+/u).filter(Boolean);
      const parsedSents: { textLine: string; tokenLines: string[] }[] = [];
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
        // UDPipe occasionally splits a sentence without whitespace (e.g. "(usw.)." -> "...usw.)" + ".").
        // When the previous sentence's last token carries SpaceAfter=No, merge this sentence into it.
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
      let sentInPar = 0;
      for (const { textLine, tokenLines } of parsedSents) {
        sentInPar++;
        const prefix = blocks.length === 0 ? [...headerMeta] : [];
        blocks.push([
          ...prefix,
          `# unit = ${unit}`,
          `# par = ${par.par}`,
          `# sent_id = ${unit}-p${par.par}-s${sentInPar}`,
          `# text = ${textLine}`,
          ...tokenLines,
        ].join("\n"));
      }
    }

    const output = blocks.join("\n\n") + "\n";
    // Verify exact round-trip against the German source paragraphs before writing.
    const verified = parseConlluUnit(output, unit);
    if (verified.length !== parsedSrc.paragraphs.length) {
      throw new Error(`${unit}: parsed ${verified.length} paragraphs, source has ${parsedSrc.paragraphs.length}`);
    }
    for (let i = 0; i < verified.length; i++) {
      const got = verified[i]!.text;
      const want = parsedSrc.paragraphs[i]!.text;
      if (got !== want) {
        throw new Error(`${unit} par ${parsedSrc.paragraphs[i]!.par}: CoNLL-U text differs from source\n  got:  ${got}\n  want: ${want}`);
      }
    }
    const outPath = join(outDir, `${unit}.conllu`);
    await Bun.write(outPath, output);
    const sha = new Bun.CryptoHasher("sha256").update(output).digest("hex");
    console.log(`wrote data/conllu/${unit}.conllu (${verified.length} pars, ${blocks.length} sentences) SHA-256 ${sha}`);
  }
}

if (import.meta.main) {
  const requested = process.argv.slice(2);
  await tagWorks(join(import.meta.dir, "..", "data"), requested.length ? requested : WORK_SLUGS);
}
