// Citations: "Vsp 45", "Gylf 12", "BhG 12.47", "Aen. 1.742", "Muq. 1.2.14". A work's abbreviation may already carry its
// outermost division ("BhG 12" is chapter 12, "Aen. 1" is book 1) or its outermost divisions ("Muq. 1.2" is chapter 1,
// discussion 2); the citation then continues it with a dot. A typed citation may name the work by its title instead:
// "Völuspá 45", "Aeneid 1.742".
import type { WorkInfo } from "../sites/types";

export type CiteWork = Pick<WorkInfo, "slug" | "abbr" | "levels"> & { readonly title?: string };

/** The abbreviation's trailing number ("1" in "Aen. 1", "1.2" in "Muq. 1.2"), when it names divisions. */
const abbrNumber = (abbr: string): string | undefined => abbr.match(/\s(\d+(?:\.\d+)*)$/)?.[1];

const ROMAN: readonly [number, string][] = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
  [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

export function roman(n: number): string {
  let out = "";
  for (const [value, numeral] of ROMAN) {
    for (; n >= value; n -= value) out += numeral;
  }
  return out;
}

/**
 * The title in the abbreviation's place: "Völuspá" for "Vsp". A title ending in the division its abbreviation names
 * gives that division in figures, so "Iliad, book 1" stands for "Il. 1" as "Iliad 1" and "Inferno I" for "Inf. 1" as
 * "Inferno 1". A numbered abbreviation whose title does not end in its number ("An. 1", 學而 Xué ér) has none.
 */
function titlePrefix(work: CiteWork): string | undefined {
  if (!work.title) return undefined;
  const number = abbrNumber(work.abbr);
  if (number === undefined) return work.title;
  const m = work.title.match(/^(.+?)(?:,\s*\p{L}+)?\s+([\d.]+|[IVXLCDM]+)$/u);
  if (!m) return undefined;
  const division = m[2]!;
  const same = division === number || (/^\d+$/.test(number) && division === roman(Number(number)));
  return same ? `${m[1]} ${number}` : undefined;
}

/**
 * A citation as printed: the abbreviation and a row id or numbered line. When the abbreviation ends with the
 * citation's first level ("Aen. 1" and "1.742"), that number is not repeated.
 */
export function formatCite(work: CiteWork, cite: string): string {
  const number = abbrNumber(work.abbr);
  if (number === undefined) return `${work.abbr} ${cite}`;
  if (work.levels.length > 1 && cite.startsWith(`${number}.`)) return `${work.abbr}.${cite.slice(number.length + 1)}`;
  return `${work.abbr}.${cite}`;
}

/** Lowercase, without accents, with dots, commas, colons and spaces as single spaces: "Aen. 1.157" → "aen 1 157". */
export function citeKey(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[\s.,:]+/g, " ").trim();
}

/**
 * The work and row or line a typed citation names, or undefined when it names no work. The longest abbreviation
 * that the input starts with wins, so "HHv 3" is not read as "HH" and "BhG 12" not as "BhG 1". A work is passed
 * over when the citation has more values than the work has levels: across readers, "Od 1.1" is the Odyssey
 * ("Od. 1"), not Oddrúnargrátr ("Od"), whose stanzas have one number. A title is read like an abbreviation but
 * loses a tie to one, so "Mark 1:1" is the work abbreviated "Mark", not another work titled "Mark". The returned
 * citation is "" when the input names only the work.
 */
export function resolveCite<W extends CiteWork>(input: string, works: readonly W[]): { work: W; cite: string } | undefined {
  const typed = citeKey(input);
  let best: { work: W; cite: string; length: number } | undefined;
  for (const prefixOf of [(w: W) => w.abbr, titlePrefix]) {
    for (const work of works) {
      const prefix = prefixOf(work);
      const key = prefix ? citeKey(prefix) : "";
      if (!key || (typed !== key && !typed.startsWith(`${key} `))) continue;
      if (best && key.length <= best.length) continue;
      const rest = typed.slice(key.length).split(" ").filter(Boolean);
      const outer = abbrNumber(work.abbr)?.split(".") ?? [];
      // "Aen. 1.157" cites book 1, line 157: the abbreviation supplies the outer levels the input left out.
      const parts = outer.length > 0 && rest.length > 0 && outer.length + rest.length <= work.levels.length ? [...outer, ...rest] : rest;
      if (parts.length > work.levels.length) continue;
      best = { work, cite: parts.join("."), length: key.length };
    }
  }
  return best && { work: best.work, cite: best.cite };
}
