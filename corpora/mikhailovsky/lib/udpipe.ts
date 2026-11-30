// Tags numbered Russian paragraphs with UDPipe 2 (LINDAT's REST service) into the CoNLL-U that lib/conllu.ts reads:
// one `# unit`, `# par`, `# sent_id` and `# text` per sentence, checked to rebuild every paragraph exactly. Shared by
// the Russian Wikisource readers (Mikhailovsky, Tkachev, Klyuchevsky).
import { parseConlluUnit } from "./conllu";

const API = "https://lindat.mff.cuni.cz/services/udpipe/api/process";

async function tagParagraph(text: string, model: string): Promise<string> {
  // UD_Russian-SynTagRus was trained with ASCII quotes; guillemets (« ») stick to adjacent words and distort lemmas.
  // Capture every «, », and existing ASCII " in order, pass ASCII " to UDPipe, then restore exact originals.
  const quotes: string[] = [];
  const normalized = text.replace(/[«»"]/gu, (q) => {
    quotes.push(q);
    return '"';
  });
  const body = new URLSearchParams({ model, tokenizer: "", tagger: "", data: normalized });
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

/** Tags a unit's paragraphs and returns its CoNLL-U, after checking that it rebuilds each paragraph. */
export async function tagParagraphs(
  unit: string,
  paragraphs: readonly { n: number; text: string }[],
  model: string,
): Promise<{ conllu: string; sentences: number }> {
  const blocks: string[] = [];
  let headerMeta: string[] = [];
  for (const par of paragraphs) {
    const raw = await tagParagraph(par.text, model);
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
  const conllu = blocks.join("\n\n") + "\n";
  const parsed = parseConlluUnit(conllu, unit);
  if (parsed.length !== paragraphs.length) {
    throw new Error(`${unit}: parsed ${parsed.length} paragraphs, the source has ${paragraphs.length}`);
  }
  for (let i = 0; i < parsed.length; i++) {
    const got = parsed[i]!.text;
    const want = paragraphs[i]!.text;
    if (got !== want) {
      throw new Error(`${unit} par ${paragraphs[i]!.n}: CoNLL-U text differs from source\n  got:  ${got}\n  want: ${want}`);
    }
  }
  return { conllu, sentences: blocks.length };
}
