import type { Article } from "../../../src/lib/dict";
import { fold } from "../spelling";
import { repairSpelling } from "./repair";

export interface DictionaryRow {
  id: string;
  word: string;
  grammar: string;
  preverbs: string;
  meanings: string[];
}

export interface DcsDictionary {
  byId: Map<string, DictionaryRow>;
  byWord: Map<string, DictionaryRow[]>;
}

/**
 * Some DCS meanings are left in German ("allvolkstümlich", "in allen Landen bekannt"): umlauts and ß (which no English
 * gloss has, and which the export also garbles into halfwidth forms, "gr\uFFF6\uFFDFte"), German function words, or
 * German word endings mark them. Word edges are Unicode-aware: "Pādas" holds no "das".
 */
const GERMAN = /[äöüß\uFFDF-\uFFFC]|(?<!\p{L})(?:und|oder|der|das|dem|des|ein|eine|einer|eines|einem|einen|nicht|mit|von|zum|zur|sich|auf|für|bei|aus|wie|als|sehr|werden|alle|allen|aller|etwas|jemand|jemandem|jemanden)(?!\p{L})|\p{L}(?:keit|heit|lich|lichen|ungen)(?!\p{L})/u;

/** A meaning in English: not left in German. */
const englishMeaning = (sense: string): boolean => !GERMAN.test(sense);

/** Five tab-separated columns, with occasional unquoted newlines inside a field. Numeric ids start records. */
export function parseDictionary(source: string): DcsDictionary {
  const lines = source.split(/\r?\n(?=\d+\t)/u);
  if (lines.shift() !== "id\tword\tgrammar\tpreverbs\tmeanings") throw new Error("Unexpected DCS dictionary header");
  const byId = new Map<string, DictionaryRow>();
  const byWord = new Map<string, DictionaryRow[]>();
  for (const line of lines) {
    if (!line) continue;
    const cols = line.split("\t");
    if (cols.length !== 5) throw new Error(`Expected five DCS dictionary columns: ${line}`);
    const [id, word, grammar, preverbs, meanings_] = cols as [string, string, string, string, string];
    if (byId.has(id)) throw new Error(`Duplicate DCS dictionary id ${id}`);
    const meanings = meanings_.split(";").map((sense) => sense.trim()).filter((sense) => sense && englishMeaning(sense));
    const row = { id, word: repairSpelling(word), grammar, preverbs, meanings };
    byId.set(id, row);
    const key = fold(row.word);
    const group = byWord.get(key) ?? [];
    group.push(row);
    byWord.set(key, group);
  }
  return { byId, byWord };
}

const esc = (text: string) => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;").replace(/"/gu, "&quot;");

export function dictionaryArticle(row: DictionaryRow): Article | undefined {
  if (!row.meanings.length) return undefined;
  const grammar = [row.grammar, row.preverbs ? `preverbs: ${row.preverbs}` : ""].filter(Boolean).join("; ");
  return {
    head: row.word,
    sections: [{
      grammar: esc(grammar),
      // DCS meanings are short glosses of one sense each; one line reads better than a column of single words.
      senses: [{ gloss: esc(row.meanings.join("; ")) }],
    }],
  };
}
