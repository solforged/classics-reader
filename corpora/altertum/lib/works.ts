// The rows of the scholarship texts (Mommsen, Rohde, Usener, Droysen), from the German source TSVs (data/de/<work>.tsv)
// checked against UDPipe 2 CoNLL-U, paired with English and bilingual footnotes marked as {<page>-<n>}.
import { GERMAN } from "../../../packs/deu/build/reader";
import type { Work } from "../../../scripts/core/types";
import { tsvConlluWorks, type Words } from "../../../scripts/core/udpipe-reader";
import { DATA } from "../fetch";
import { site } from "../site";
import { CONLLU_SHA, WORK_SLUGS } from "../sources";

const NOTE_ID = /^\d+-(\d+|\*+)$/u;
const NOTE_MARK = /\{(\d+-(?:\d+|\*+))\}/gu;
/** Collections whose German prints a note's number bare ("62 Für die belege"), not as "1)". */
const BARE_NOTE_NUMBERS: Readonly<Record<string, true>> = { usener: true };
const COLLECTION_BY_SLUG = new Map(site.works.map((w) => [w.slug, w.collection]));

export const altertumWorks = (words: Words): Promise<Work[]> =>
  tsvConlluWorks({
    language: GERMAN,
    dataDir: DATA,
    slugs: WORK_SLUGS,
    noteId: NOTE_ID,
    noteMark: NOTE_MARK,
    formatNoteLabel: (label, slug) => (BARE_NOTE_NUMBERS[COLLECTION_BY_SLUG.get(slug)!] ? label : `${label})`),
    conlluSha: CONLLU_SHA,
  }, words);
