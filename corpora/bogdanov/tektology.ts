// The Tektology collection's plan: which chapters of the two pinned FB2 books are works, how they divide into tagging
// units, and the few transcription errors the build corrects. Read by build.ts and tools/tag.ts.
//
// Only Bogdanov's own text is translated: the 1989 edition's foreword, biographical sketch, commentary, index and
// bibliography, and the editors' notes among the footnotes, stay out (see EDITORIAL_NOTES).
import { join } from "node:path";
import { cacheDir } from "../../scripts/core/fetch";
import { decodeFb2Zip, type Fb2Block, type Fb2Chapter, parseFb2Chapter } from "./lib/fb2";
import { SOURCES } from "./sources";

export const TEKTOLOGY_DATA = join(import.meta.dir, "data", "tektology");

export interface TektologyWork {
  slug: string;
  /** Chapter number in citations ("Tekt. 1.42"). */
  chapter: number;
  /** FB2 file (a key of SOURCES) and the chapter title's opening words in it. */
  file: "tektologiya-1.fb2.zip" | "tektologiya-2.fb2.zip";
  prefix: string;
}

export const TEKTOLOGY_WORKS: readonly TektologyWork[] = [
  { slug: "tektology-1", chapter: 1, file: "tektologiya-1.fb2.zip", prefix: "Глава 1." },
];

/** A tagging unit: one part (FB2 innermost section) of a chapter, "t1-3" = Chapter 1, part 3. */
export const unitId = (work: TektologyWork, part: number): string => `t${work.chapter}-${part + 1}`;

/**
 * Transcription errors in the FB2, corrected before tagging: [paragraph, wrong, right], where `wrong` must occur exactly
 * once in the paragraph. They are stray characters and full stops, words broken at the old line ends, misread letters,
 * and the Greek and Latin words of Chapter I's etymologies, which the OCR turned to noise; those follow the readings
 * of Dudley's translation (1996) of the same text («mard», «rhag», «ταγ»). Paragraphs 42–43 break in mid-word («про-» |
 * «цессы»); the word moves into 43, so that the edition's paragraphs stay as they are.
 */
const FIXES: Readonly<Record<string, readonly (readonly [number, string, string])[]>> = {
  "tektology-1": [
    [4, "замещены. движениями", "замещены движениями"],
    [11, "гоожни", "можно"],
    [17, "котораяне", "которая не"],
    [18, "восста-новляет", "восстановляет"],
    [21, "его'поражающей", "его поражающей"],
    [42, "грани — _про;", "грани —"],
    [43, "цессм- «обмена", "процессы «обмена"],
    [46, "Но ^параллелизм", "Но параллелизм"],
    [46, "прин-пип", "принцип"],
    [49, "Q'r\\ykv[ia", "ῥήγνυμι"],
    [50, "«par»", "«rhag»"],
    [54, "мире —,связи", "мире — связи"],
    [57, "«заветы предков;", "«заветы предков»;"],
    [63, "^совокупность", "совокупность"],
    [64, "завещенные", "завещанные"],
    [65, "труда нашего усвоение", "труда на его усвоение"],
    [66, "от господства,", "от господства."],
    [79, "нормы. и", "нормы и"],
    [89, "«шага»", "«mard»"],
    [89, "«теег»", "«meer»"],
    [89, "и т. п..", "и т. п."],
    [89, "«corbeille» корзина", "«corbeille» — корзина"],
    [89, "«ёсогсе»", "«écorce»"],
    [89, "«сгой-te»", "«croûte»"],
    [89, "«rdj»", "«ταγ»"],
    [109, "Конгре-вовской", "Конгревовской"],
    [110, "не-цоступен", "недоступен"],
    [111, "тело -х-«не", "тело — «не"],
    [114, "способности.", "способности»."],
    [115, "«про-тилом»", "«протилом»"],
    [130, "может быть применение", "может быть применено"],
    [134, "дезор-ганизационных", "дезорганизационных"],
    [137, "только, финансово", "только финансово"],
    [138, "^триединая", "триединая"],
    [138, "пределы. дробных", "пределы дробных"],
    [139, "производств без", "производства без"],
    // The quotation from the first edition (1913), opened in 132, ends here: 141 begins «С тех пор».
    [140, "шаг за шагом, Было", "шаг за шагом. Было"],
    [140, "возникновению.", "возникновению»."],
    [144, "совмещает. оба", "совмещает оба"],
    [149, "вооб-ще", "вообще"],
    [150, "всеоргани-зационной", "всеорганизационной"],
  ],
};

/** Footnotes of the 1989 editors among Bogdanov's in the `n_` series; `c_` notes are all editorial commentary. */
export const EDITORIAL_NOTES: ReadonlySet<string> = new Set([]);

export const isEditorialNote = (id: string): boolean => id.startsWith("c_") || EDITORIAL_NOTES.has(id);

const xmlCache = new Map<string, string>();

async function bookXml(file: TektologyWork["file"]): Promise<string> {
  let xml = xmlCache.get(file);
  if (!xml) {
    const bytes = await Bun.file(join(cacheDir("bogdanov"), file)).bytes();
    const sha = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
    if (sha !== SOURCES[file]![1]) throw new Error(`${file}: SHA-256 ${sha}, expected ${SOURCES[file]![1]}`);
    xml = decodeFb2Zip(bytes);
    xmlCache.set(file, xml);
  }
  return xml;
}

/** The work's chapter from its pinned FB2, with FIXES applied. */
export async function loadChapter(work: TektologyWork): Promise<Fb2Chapter> {
  const chapter = parseFb2Chapter(await bookXml(work.file), work.prefix);
  const pars = new Map<number, Extract<Fb2Block, { kind: "par" }>>();
  for (const part of chapter.parts) for (const b of part) if (b.kind === "par") pars.set(b.n, b);
  for (const [n, wrong, right] of FIXES[work.slug] ?? []) {
    const par = pars.get(n);
    if (!par) throw new Error(`${work.slug}: no paragraph ${n} to correct`);
    if (par.text.split(wrong).length !== 2) throw new Error(`${work.slug} ${n}: "${wrong}" does not occur exactly once`);
    par.text = par.text.replace(wrong, right);
  }
  return chapter;
}
