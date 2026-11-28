import type { CheerioAPI } from "cheerio";
import { AnalysisTable } from "../../scripts/core/analyses";
import type { Work } from "../../scripts/core/types";
import { pieces } from "./words";

interface Draft { id: number; en: string; note?: string }
interface Passage { slug: string; heading: string; count: number; glossedThrough: number }

const prose = (s: string) => s.replace(/\s+/gu, " ").trim();
const esc = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Count from the French heading, not from a translation or page break. Never skip a non-prose block to find more text. */
export function align($: CheerioAPI, { slug, heading, count, glossedThrough }: Passage, drafts: Draft[], endnotes: Record<string, string>): Work {
  let node = $(heading);
  if (node.length !== 1) throw new Error(`${slug}: expected one heading, found ${node.length}`);
  if (drafts.length !== count) throw new Error(`${slug}: expected ${count} draft paragraphs, found ${drafts.length}`);

  const table = new AnalysisTable();
  const notes: Record<string, string> = {};
  const rows = drafts.map((draft, i) => {
    const id = String(i + 1);
    node = node.next();
    if (!node.is("p") || draft.id !== i + 1 || !draft.en?.trim()) throw new Error(`${slug} §${id}: missing or misaligned paragraph`);
    const p = node.clone();
    p.find(".pagenum").remove(); // Includes page turns in the middle of a sentence.
    const fr = prose(p.text());
    const calls = p.find('a[href^="#footnote"]').map((_, a) => $(a).attr("href")!.slice("#footnote".length)).get();
    const enCalls = Array.from(draft.en.matchAll(/\[(\d+)\]/gu), m => m[1]);
    if (calls.join(",") !== enCalls.join(",")) throw new Error(`${slug} §${id}: English note calls differ from French`);

    const keys: string[] = [];
    for (const n of calls) {
      const original = $(`#footnote${n}`).closest("p").clone();
      original.find("b").first().remove(); // backlink number, followed by a colon
      const body = prose(original.text()).replace(/^:\s*/u, "");
      if (!body || !endnotes[n]?.trim()) throw new Error(`${slug} §${id}: missing text of Michelet’s note ${n}`);
      const key = `michelet-${n}`;
      notes[key] = `<p><b>Michelet’s note ${n} · French</b></p><p lang="fr">${esc(body)}</p><p><b>Draft translation</b></p><p>${esc(endnotes[n]!)}</p>`;
      keys.push(key);
    }
    if (draft.note) {
      const key = `reader-${id}`;
      notes[key] = `<p><b>Reader’s note</b></p><p>${esc(draft.note)}</p>`;
      keys.push(key);
    }
    return { id, sides: {
      fr: [{ key: `fr-${id}`, kind: "prose" as const, lines: [i < glossedThrough ? pieces(fr, table) : [fr]] }],
      en: [{ key: `en-${id}`, kind: "prose" as const, lines: [draft.en], notes: keys }],
    } };
  });
  return { slug, rows, analyses: table.list, notes };
}
