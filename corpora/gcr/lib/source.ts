// Parses the pinned German source TSVs (corpora/gcr/data/de/<slug>.tsv) and parallel English TSVs (data/en/<slug>.tsv).
//
// Source TSV format (one record per line, tab-separated):
//   H\t<id>\t<de_heading>\t<en_heading>
//   P\t<row_id>\t<de_text>[\t<comma_separated_note_ids>]
//
// Each `P` record receives a 1-based sequential paragraph index `par` (1..N) that matches both the CoNLL-U `# par = N`
// annotations and the 1-based keys in `data/en/<slug>.tsv`. Consecutive `P` records sharing the same `rowId` (e.g. a
// multi-paragraph Spengler fragment) belong to a single reader Row.

export interface HeadingRecord {
  kind: "head";
  id: string;
  de: string;
  en: string;
}

export interface ParagraphRecord {
  kind: "par";
  /** 1-based sequential paragraph index within the work (matches CoNLL-U `# par` and `data/en/<slug>.tsv`). */
  par: number;
  /** Reader Row id (e.g. "1", "4.1", "27"); consecutive paragraphs with the same rowId group into one Row. */
  rowId: string;
  text: string;
  noteIds: string[];
}

export type SourceRecord = HeadingRecord | ParagraphRecord;

export interface ParsedSource {
  records: SourceRecord[];
  paragraphs: ParagraphRecord[];
}

export function parseSourceTsv(text: string, label: string): ParsedSource {
  const records: SourceRecord[] = [];
  const paragraphs: ParagraphRecord[] = [];
  let par = 0;
  for (const [idx, raw] of text.split("\n").entries()) {
    if (!raw.trim()) continue;
    const cols = raw.split("\t");
    const tag = cols[0];
    if (tag === "H") {
      if (cols.length !== 4 || !cols[1] || !cols[2] || !cols[3]) {
        throw new Error(`${label}:${idx + 1}: malformed heading line`);
      }
      records.push({ kind: "head", id: cols[1], de: cols[2], en: cols[3] });
    } else if (tag === "P") {
      if ((cols.length !== 3 && cols.length !== 4) || !cols[1] || !cols[2]) {
        throw new Error(`${label}:${idx + 1}: malformed paragraph line`);
      }
      par++;
      const noteIds = cols[3] ? cols[3].split(",").map((s) => s.trim()).filter(Boolean) : [];
      const rec: ParagraphRecord = { kind: "par", par, rowId: cols[1], text: cols[2], noteIds };
      records.push(rec);
      paragraphs.push(rec);
    } else {
      throw new Error(`${label}:${idx + 1}: unknown record type "${tag}"`);
    }
  }
  return { records, paragraphs };
}

export function parseTsvMap(text: string, label: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const [idx, line] of text.split("\n").entries()) {
    if (!line.trim()) continue;
    const tab = line.indexOf("\t");
    if (tab <= 0) throw new Error(`${label}:${idx + 1}: malformed TSV line ${JSON.stringify(line.slice(0, 60))}`);
    const key = line.slice(0, tab);
    const val = line.slice(tab + 1);
    if (map.has(key)) throw new Error(`${label}:${idx + 1}: duplicate key "${key}"`);
    map.set(key, val);
  }
  return map;
}
