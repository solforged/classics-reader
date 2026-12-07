// The Empiriomonism collection's plan: which essays of the pinned FB2 are works, how they divide into tagging units,
// and the few transcription errors the build corrects. Read by lib/works.ts and tools/tag.ts.
//
// Only Bogdanov's own text is translated: Sadovsky's essays, the commentary, the bibliography and the name index of the
// Respublika edition (2003) stay out.
import { join } from "node:path";
import { type Fb2Essay, type Fb2Section, parseFb2Essay, readFb2Zip } from "./lib/fb2";
import { CACHE, SOURCES } from "./sources";

export interface EmpiriomonismWork {
  slug: string;
  /**
   * The work's key in its unit ids ("1-1-s1"): the book and the essay's place in it, or "c" for Book I's conclusion
   * and "p" for Book III's preface.
   */
  key: string;
  /** The essay's title in the FB2. */
  title: string;
}

export const EMPIRIOMONISM_WORKS: readonly EmpiriomonismWork[] = [
  { slug: "ideal-poznaniya", key: "1-1", title: "Идеал познания" },
  { slug: "zhizn-i-psikhika", key: "1-2", title: "Жизнь и психика" },
  { slug: "universum", key: "1-3", title: "Universum" },
  { slug: "zaklyuchenie", key: "1-c", title: "Заключение" },
  { slug: "veshch-v-sebe", key: "2-1", title: "«Вещь в себе» с точки зрения эмпириомонизма" },
  { slug: "psikhicheskii-podbor", key: "2-2", title: "Психический подбор" },
  { slug: "dve-teorii-zhizneraznosti", key: "2-3", title: "Две теории жизнеразности" },
  // The first essay so titled in the FB2: Books I and II have no preface.
  { slug: "predislovie", key: "3-p", title: "Предисловие" },
  { slug: "obshchestvennyi-podbor", key: "3-1", title: "Общественный подбор" },
  { slug: "istoricheskii-monizm", key: "3-2", title: "Исторический монизм" },
  { slug: "samopoznanie-filosofii", key: "3-3", title: "Самопознание философии" },
];

/**
 * A tagging unit: one section of an essay. "1-1-intro" = Book I, Essay 1, before § I; "1-1-s3" = its § III;
 * "1-1-end" = its closing "* * *"; in an essay divided into parts the part's id comes first: "1-2-a-s1", "2-2-a1-s2".
 */
export const unitId = (work: EmpiriomonismWork, section: Fb2Section): string =>
  `${work.key}-${section.key.replace(/(^|-)(\d+)$/u, "$1s$2")}`;

/** Transcription errors in the FB2, corrected before tagging: [paragraph, wrong, right], `wrong` occurring once. */
const FIXES: Readonly<Record<string, readonly (readonly [number, string, string])[]>> = {};

let xml: Promise<string> | undefined;

/** The essay of a work from the pinned FB2, with FIXES applied. */
export async function loadEssay(work: EmpiriomonismWork): Promise<Fb2Essay> {
  const file = "empiriomonizm.fb2.zip";
  xml ??= readFb2Zip(join(CACHE, file), SOURCES[file]![1], file);
  const essay = parseFb2Essay(await xml, work.title);
  const pars = new Map(essay.sections.flatMap((s) => s.paragraphs).map((p) => [p.n, p]));
  for (const [n, wrong, right] of FIXES[work.slug] ?? []) {
    const par = pars.get(n);
    if (!par) throw new Error(`${work.slug}: no paragraph ${n} to correct`);
    if (par.text.split(wrong).length !== 2) throw new Error(`${work.slug} ${n}: "${wrong}" does not occur exactly once`);
    par.text = par.text.replace(wrong, right);
  }
  return essay;
}
