// Pinned sources of the Sanskrit reader: each work's DCS file (text and annotation) and the DCS dictionary, from one
// commit of the Digital Corpus of Sanskrit (Oliver Hellwig, CC BY 4.0). The English of every work is the reader's own
// (<collection>/<work>.en.md). The CDSL dictionaries are shared with the other Sanskrit readers (packs/san/build/sources.ts).
import { join } from "node:path";
import { ROOT } from "../../scripts/core/outputs";

export const DCS_COMMIT = "8aeed5a1343d0e48b64eb32af8c00e8c6eb29359";
export const CACHE = join(ROOT, ".cache", "sources", "sanskrit");

const DCS = `https://raw.githubusercontent.com/OliverHellwig/sanskrit/${DCS_COMMIT}`;

/**
 * Each work's DCS file, by work slug, and the number its rows are cited under ("1" of "Megh. 1.5"), if any: DCS
 * numbers the verses of each file from 1.
 */
export const DCS_FILES: Readonly<Record<string, { file: string; part?: string }>> = {
  "meghaduta-1": { file: "Meghadūta/Meghadūta-0000-Megh, Pūrvameghaḥ-2848.conllu", part: "1" },
  "meghaduta-2": { file: "Meghadūta/Meghadūta-0001-Megh, Uttarameghaḥ-7334.conllu", part: "2" },
  "kumarasambhava-3": { file: "Kumārasaṃbhava/Kumārasaṃbhava-0002-KumSaṃ, 3-7315.conllu", part: "3" },
  "kumarasambhava-5": { file: "Kumārasaṃbhava/Kumārasaṃbhava-0004-KumSaṃ, 5-7332.conllu", part: "5" },
  "nitisataka": { file: "Śatakatraya/Śatakatraya-0000-ŚTr, 1-9676.conllu" },
  "buddhacarita-3": { file: "Buddhacarita/Buddhacarita-0002-BCar, 3-6776.conllu", part: "3" },
  "buddhacarita-13": { file: "Buddhacarita/Buddhacarita-0012-BCar, 13-6967.conllu", part: "13" },
  "mulamadhyamakakarika-24": { file: "Mūlamadhyamakārikāḥ/Mūlamadhyamakārikāḥ-0023-MMadhKār, 24-3676.conllu", part: "24" },
  "mulamadhyamakakarika-25": { file: "Mūlamadhyamakārikāḥ/Mūlamadhyamakārikāḥ-0024-MMadhKār, 25-3677.conllu", part: "25" },
  "kiratarjuniya-1": { file: "Kirātārjunīya/Kirātārjunīya-0000-Kir, 1-2265.conllu", part: "1" },
  "amarusataka": { file: "Amaruśataka/Amaruśataka-0000-AmaruŚ, 1-950.conllu" },
  "ramayana-1-1": { file: "Rāmāyaṇa/Rāmāyaṇa-0000-Rām, Bā, 1-1067.conllu", part: "1.1" },
  "ramayana-1-2": { file: "Rāmāyaṇa/Rāmāyaṇa-0001-Rām, Bā, 2-1070.conllu", part: "1.2" },
  "gitagovinda-1": { file: "Gītagovinda/Gītagovinda-0000-GītGov, 1-2479.conllu", part: "1" },
  "mahabharata-3-50": { file: "Mahābhārata/Mahābhārata-0347-MBh, 3, 50-1276.conllu", part: "3.50" },
  "mahabharata-3-51": { file: "Mahābhārata/Mahābhārata-0348-MBh, 3, 51-1278.conllu", part: "3.51" },
  "hitopadesa-0": { file: "Hitopadeśa/Hitopadeśa-0000-Hitop, 0-2243.conllu", part: "0" },
  "kathasaritsagara-1-1": { file: "Kathāsaritsāgara/Kathāsaritsāgara-0000-KSS, 1, 1-9907.conllu", part: "1.1" },
  "caurapancasika": { file: "Caurapañcaśikā/Caurapañcaśikā-0000-CauP, 1-9077.conllu" },
};

/** A work's DCS file under the cache. */
export const dcsFile = (slug: string): string => `dcs/${slug}.conllu`;

/** Cache path → URL. */
export const SOURCES: Readonly<Record<string, string>> = {
  "dictionary.csv": `${DCS}/dcs/data/conllu/lookup/dictionary.csv`,
  ...Object.fromEntries(Object.entries(DCS_FILES).map(([slug, { file }]) =>
    [dcsFile(slug), `${DCS}/dcs/data/conllu/files/${file.split("/").map(encodeURIComponent).join("/")}`])),
};
