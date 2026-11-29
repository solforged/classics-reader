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
  /** The work's key in its unit ids ("t3-1", "ta1-1"): the chapter number, or "a" and a Book 1 appendix's number. */
  key: string;
  /** FB2 file (a key of SOURCES) and the opening words of the work's title in it. */
  file: "tektologiya-1.fb2.zip" | "tektologiya-2.fb2.zip";
  prefix: string;
}

export const TEKTOLOGY_WORKS: readonly TektologyWork[] = [
  { slug: "tektology-1", key: "1", file: "tektologiya-1.fb2.zip", prefix: "Глава 1." },
  // The FB2 titles this chapter "Глава 2" only; its name, Основные понятия и методы, is in site.ts.
  { slug: "tektology-2", key: "2", file: "tektologiya-1.fb2.zip", prefix: "Глава 2" },
  { slug: "tektology-3", key: "3", file: "tektologiya-1.fb2.zip", prefix: "Глава 3." },
  { slug: "tektology-4", key: "4", file: "tektologiya-1.fb2.zip", prefix: "Глава IV." },
  // Book 1's appendices, each a work of one part.
  { slug: "tektology-appendix-1", key: "a1", file: "tektologiya-1.fb2.zip", prefix: "1. Труд и потребности работника" },
  { slug: "tektology-appendix-2", key: "a2", file: "tektologiya-1.fb2.zip", prefix: "2. Организационные принципы" },
  { slug: "tektology-appendix-3", key: "a3", file: "tektologiya-1.fb2.zip", prefix: "3. Учение об аналогиях" },
  { slug: "tektology-appendix-4", key: "a4", file: "tektologiya-1.fb2.zip", prefix: "4. О критиках «Тектологии»" },
  { slug: "tektology-5", key: "5", file: "tektologiya-2.fb2.zip", prefix: "Глава V." },
];

/** A tagging unit: one part (FB2 innermost section) of a work, "t1-3" = Chapter 1, part 3, "ta1-1" = Appendix 1. */
export const unitId = (work: TektologyWork, part: number): string => `t${work.key}-${part + 1}`;

/**
 * Transcription errors in the FB2, corrected before tagging: [paragraph or note id, wrong, right], where `wrong` must
 * occur exactly once in the paragraph or note. They are stray characters and full stops, words broken at the old line
 * ends, misread letters, and the Greek and Latin words of Chapter I's etymologies, which the OCR turned to noise; those
 * follow the readings of Dudley's translation (1996) of the same text («mard», «rhag», «ταγ»). Paragraphs 42–43 break in
 * mid-word («про-» | «цессы»); the word moves into 43, so that the edition's paragraphs stay as they are. From Chapter
 * III on, each reading is collated with traumlibrary.ru's text of the same 1989 book, which also shows where the FB2 has
 * the better reading. It is a proofread copy of the same OCR, not an independent one: the two share some errors (a
 * Cyrillic «у» inside French in Appendix 3), so where they agree on what is plainly a scanning error, it is corrected
 * too. Paragraph numbers are those after SOURCE_FIXES and MOVED_NOTES.
 */
const FIXES: Readonly<Record<string, readonly (readonly [number | string, string, string])[]>> = {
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
  // 7, 9, 11 and 13: fractions and a formula the OCR misread, restored from Dudley (2¼–2½, 2½, 180/100, 180/110, 1½a).
  "tektology-2": [
    // The OCR dropped «не»; Dudley: «"inexpedient" and "less expedient" forms».
    [3, "«целесообразные» или", "«нецелесообразные» или"],
    [7, "практических_результа-тов", "практических результатов"],
    [7, "2/4—2/2", "2¼–2½"],
    [7, "дезорганизованностъ", "дезорганизованность"],
    [9, "в 2/2 раза", "в 2½ раза"],
    [9, "превышющие", "превышающие"],
    [11, "больше 1 ОП каждого из двух слагаемых в 1,8 раза, в другом — 180,", "больше каждого из двух слагаемых в 180/100, т. е. в 1,8 раза, в другом — в 180/110,"],
    [13, "а-\\-а дает практическую сумму, например, I'/za.", "а + а дает практическую сумму, например, 1½а."],
    [18, "организационнное", "организационное"],
    [18, "стала объектов", "стала объектом"],
    [21, "«сопротивления»,", "«сопротивления»"],
    [21, "противопоставленная,", "противопоставленная"],
    [22, "в природе;", "в природе:"],
    [22, "к: активностям", "к активностям"],
    [23, "организационнной", "организационной"],
    [43, "прикладывание,", "прикладывание"],
    [46, "дезорганизация, величин", "дезорганизация величин"],
    [50, "высоко-или", "высоко- или"],
    // The OCR read «существа» as noise; Dudley has «living beings».
    [52, "\"чицесяда", "существа"],
    // The algebra letters, which the OCR read as Cyrillic.
    [58, "10, х, а, в и", "10, x, a, b и"],
    [64, "тектоло-гии, надо. отвлечься", "тектологии, надо отвлечься"],
    [67, "количественные учет", "количественный учет"],
    [68, "законы явлении,", "законы явлений,"],
    [69, "оперировани, и с", "оперировании с"],
    [70, "могучемусилии", "могучем усилии"],
    // «необычного» lacks its preposition; Dudley: «beyond the ordinary level».
    [80, "выходящая необычного уровня организацио. нная", "выходящая из обычного уровня организационная"],
    [81, "uho должно", "Оно должно"],
    [92, "точка зрения, проводилась", "точка зрения проводилась"],
    [97, "архи-тектурно", "архитектурно"],
  ],
  // Collated with the traumlibrary text, which has every reading below. The Greek in 137–138, garbled in both, is the
  // dictionary form of the words Bogdanov glosses. Where both texts agree on a slip (8 «стремлений и поле сознания»,
  // 89 «цепью дезингрессии»), they are left as printed and the English follows the sense.
  "tektology-3": [
    [5, "про-изводно", "производно"],
    [9, "конъюгацион-ных", "конъюгационных"],
    [9, "тенденцией, И", "тенденцией. И"],
    [12, "усилий вух", "усилий двух"],
    [12, "известа;", "известна;"],
    [13, "активно-стей", "активностей"],
    [35, "X',", "X;"],
    [35, "смерти людей о", "смерти людей, о"],
    [52, "средство— «анализ»", "средство — «анализ»"],
    [60, "нескольких ингрессии", "нескольких ингрессий"],
    [63, "в йей", "в ней"],
    [69, "легче, однако воспринимается", "легче, однако, воспринимается"],
    [70, "активно-стей", "активностей"],
    [75, "ингрес-сию", "ингрессию"],
    [80, "ак-тивностям", "активностям"],
    [83, "тектологи-ческой", "тектологической"],
    [84, "т. е. полных дезингрессии", "т. е. полных дезингрессий"],
    [93, "устраненные дезингрессий", "устраненные дезингрессии"],
    [94, "дезорганиза-ционным", "дезорганизационным"],
    [94, "распадающая", "распадающаяся"],
    [95, "различным.? зависимости от выбора точки зрения.,", "различным в зависимости от выбора точки зрения."],
    [95, "мещан-ско-консервативная", "мещанско-консервативная"],
    [98, "«стерпится—слюбится»", "«стерпится — слюбится»"],
    [99, "тек-тологических", "тектологических"],
    [102, "всех радиации", "всех радиаций"],
    [105, "дезин-грессия", "дезингрессия"],
    [106, "не Объясняет", "не объясняет"],
    [115, "дезин-грессии", "дезингрессии"],
    [119, "дузингрессии", "дезингрессии"],
    [122, "от-дельностями", "отдельностями"],
    [122, "дезингрес-сий", "дезингрессий"],
    [128, "ком-плесами", "комплексами"],
    [129, "область полных дезингрессии", "область полных дезингрессий"],
    [130, "новых ингрессии и дезингрессии", "новых ингрессий и дезингрессий"],
    [132, "актив-ностей", "активностей"],
    [137, "«n^avav»", "«πλανᾶν»"],
    [138, "«титтсо»", "«τάττω»"],
    [138, "«техсоу»", "«τέκτων»"],
    [148, "то жр", "то же"],
    [152, "ингрессивно-связан-ных", "ингрессивно-связанных"],
    [153, "ингрес-сивной", "ингрессивной"],
    // Neighbours indistinguishable, extremes distinct: the OCR read «С >» as «О».
    [169, "А=В, В=С, О А", "А = В, В = С, С > А"],
    [170, "эво-люционно", "эволюционно"],
    [184, "тектологи-ческой", "тектологической"],
    // The subject is «условия», plural.
    [192, "найма играет", "найма играют"],
    // «был бы гибелен» agrees with «деятель», not «вещество».
    [195, "вещество, которые", "вещество, который"],
    [203, "«любовь «и", "«любовь» и"],
    [204, "центральной-для", "центральной для"],
    [206, "некоторых гипертрофии", "некоторых гипертрофий"],
    [218, "дезассими-ляции", "дезассимиляции"],
    [223, "Очерь", "Очень"],
    [224, "в Другую", "в другую"],
    [224, "неблагоприятны, для", "неблагоприятны для"],
    [225, "актив-ностей", "активностей"],
    [228, "дезас-симиляции", "дезассимиляции"],
    [237, "которых, тем самым", "которых тем самым"],
    [239, "— ив практике", "— и в практике"],
    [242, "оторваны, для", "оторваны для"],
    [242, "тек-тологических", "тектологических"],
  ],
  // Collated with the traumlibrary text, which has every reading below except the formula in 177, where both garble
  // the subscripts: the letters are the chapter's Cyrillic А and В. Its «характеристик у нашей общей формулы» (128)
  // stays out: the FB2 and gtmarket.ru's text agree on «и».
  "tektology-4": [
    [8, "некоторых эманации", "некоторых эманаций"],
    [15, "упрощение принимают; неизменно", "упрощение принимают неизменно"],
    [23, "обществавозрастает", "общества возрастает"],
    [24, "юслабление", "ослабление"],
    [24, "|более", "более"],
    [32, "устой-чивостей", "устойчивостей"],
    [33, "всяким:,", "всяким:"],
    // The block's ropes: 1500/1000 and 600/500 of what each must bear.
    [34, "будет 500, т. е. 1 /2;", "будет 1500/1000, т. е. 1½;"],
    [34, "сопротивление 1 /5;", "сопротивление 1⅕;"],
    [40, "внешним образом, в", "внешним образом в"],
    // The FB2 runs the end of note n_120 (on 44), from «не могут поэтому» to «зрительному представлению.», into the
    // middle of this sentence; data/tektology/notes.tsv translates the note whole, as traumlibrary prints it.
    [
      47,
      "иногда не могут поэтому существовать в представлении, потому что оно есть след восприятий; не могут тем самым " +
      "существовать и в понятии, т. е. «мыслиться», потому что материалом понятий служат представления. На деле, " +
      "конечно, математики «мыслят» не то, что говорят в своих словесно-противоречивых определениях, а совсем иное — " +
      "площади и линии, доступные зрению и зрительному представлению. Требуется особое",
      "иногда требуется особое",
    ],
    [53, "несвязности, того» что", "несвязности, того, что"],
    [57, "Если это» положим", "Если это, положим"],
    [57, "ооречено", "обречено"],
    [57, "материта,", "материала,"],
    [62, "для целого побуждения", "для целого побуждениям"],
    [72, "активностей-сопротив-лений", "активностей-сопротивлений"],
    [74, "стихийно природой", "стихийно — природой"],
    [75, "определенными воздействиями попадает", "определенными воздействиями, попадает"],
    [80, "тек-тологически", "тектологически"],
    [87, "Это выбор", "Этот выбор"],
    [91, "между семейной", "междусемейной"],
    [93, "тектологи-ческих", "тектологических"],
    [113, "дикарь их глухих", "дикарь из глухих"],
    [117, "текто-логии", "тектологии"],
    [119, "чет-ковидного", "четковидного"],
    [120, "актив-ностей-сопротивлений", "активностей-сопротивлений"],
    [121, "четоч-ных", "четочных"],
    [125, "четковид-ный", "четковидный"],
    [126, "«неточная»", "«четочная»"],
    [127, "холода'.", "холода."],
    [128, "слит-на", "слитна"],
    [131, "«неточность»", "«четочность»"],
    [134, "все — волны", "все волны"],
    [142, "(1013)", "(10¹³)"],
    [150, "актив-ностей", "активностей"],
    [151, "конъюга-циях", "конъюгациях"],
    [164, "Ле-Ша-телье", "Ле-Шателье"],
    [165, "'возможна", "возможна"],
    [166, "«обыватель»-во", "«обыватель» во"],
    [177, "воздействие Bi,", "воздействие В₁,"],
    [177, "не B+Bi, а", "не В + В₁, а"],
    [177, "величину Вч, т. е. B+Bi—Bs.", "величину В₂, т. е. В + В₁ — В₂."],
    [177, "прибавилось Bi—Bi,", "прибавилось В₁ — В₂,"],
  ],
  // The appendices, collated with traumlibrary, which has every reading below except 1, 5, 39 and 57 of Appendix 3 and
  // 30 of Appendix 4, scanning errors the two texts share; otherwise only typography (inner „ “ quotes, spaced dashes)
  // differs.
  "tektology-appendix-1": [
    [7, "элемецты", "элементы"],
    [13, "еди-ницами", "единицами"],
    [25, "механизме. и вот", "механизме, и вот"],
    [38, "собутЫльничество", "собутыльничество"],
    [38, "восприниматься Приблизительно", "восприниматься приблизительно"],
  ],
  "tektology-appendix-2": [
    [15, "долго, остается", "долго остается"],
    // The OCR read «D» as «0»; the chain is А—В—С—D—Е (19).
    [22, "0.2А — 0,3В — 0,5С — 0,70 —", "0,2А — 0,3В — 0,5С — 0,7D —"],
    [26, "огосу-дарственное", "огосударственное"],
  ],
  "tektology-appendix-3": [
    [1, "Nouwelle Collection", "Nouvelle Collection"],
    [3, "1'electricite", "l'electricite"],
    // As printed in 31.
    [5, "causes intantanees", "causes instantanées"],
    [9, "(ressemblances des roles)", "(ressemblances des rôles)"],
    [9, "(types des roles)", "(types des rôles)"],
    [9, "type de role.", "type de rôle."],
    [15, "равенства и фактических", "равенства их фактических"],
    [21, "почвы, (terrain)", "почвы (terrain)"],
    [31, "(instantanees)", "(instantanées)"],
    [32, "(role excitateur", "(rôle excitateur"],
    [33, "(role regulateur", "(rôle regulateur"],
    [36, "(par enchainement)", "(par enchaînement)"],
    [39, "для оплодотворение", "для оплодотворения"],
    [40, "конкретном^", "конкретном"],
    [47, "машина'", "машина"],
    [48, "signaux brides)", "signaux bridés)"],
    [48, "гальва-нометрии", "гальванометрии"],
    // The «у» is Cyrillic.
    [57, "il у aurait", "il y aurait"],
    [63, "вытекают-из", "вытекают из"],
    [66, "донауч-ного", "донаучного"],
    [66, "донаучно-го", "донаучного"],
    [70, "(philosophic Naturelle)", "(philosophie Naturelle)"],
  ],
  "tektology-appendix-4": [
    [1, "литератуpa", "литература"],
    [3, "кжниге", "к книге"],
    [9, "«Тектологию»), А у", "«Тектологию»). А у"],
    [13, "элементах-активно-стях", "элементах-активностях"],
    [15, "для них, тут", "для них тут"],
    [20, "чтобы, не", "чтобы не"],
    [30, "passium", "passim"],
    [36, "хорошб", "хорошо"],
  ],
  // Chapter V: also Cyrillic «С», «Н», «О» for the Latin of °C and the formula H₂O, the Greek α and β of 133, and
  // the fractions of 17, 131, 147 and 278.
  "tektology-5": [
    [14, "°С около", "°C около"],
    [15, "атомов Н и", "атомов H и"],
    [15, "и О.", "и O."],
    [15, "атомами Н и", "атомами H и"],
    [15, "и О,", "и O,"],
    [17, "на ^ю или»/юо и", "на 9/10 или 99/100 и"],
    [53, "связей» Частью", "связей. Частью"],
    // 82, 219 and 282 are shared with traumlibrary.
    [82, "типа как называемыми", "типа так называемыми"],
    [83, "явление дезорганиза-ционное.", "явление дезорганизационное."],
    [83, "те дезингрессий,", "те дезингрессии,"],
    [84, "Так дезингрессий растут", "Так дезингрессии растут"],
    [89, "углекислота известников,", "углекислота известняков,"],
    [89, "взаимно дезорга-низационные соотношения", "взаимно дезорганизационные соотношения"],
    [94, ", копъюгацион-ные процессы", ", конъюгационные процессы"],
    [101, "для тектологиче-ской характеристики", "для тектологической характеристики"],
    [106, "именем конъюгаци-онных процессов", "именем конъюгационных процессов"],
    [107, "с дезорганиза-ционным (", "с дезорганизационным ("],
    [108, "всякую ин-грессию генетически", "всякую ингрессию генетически"],
    [116, "предполагает конъюга-ционные процессы", "предполагает конъюгационные процессы"],
    [120, ". Сохраняться ли", ". Сохранятся ли"],
    [122, "уменьшая дезингрессий,", "уменьшая дезингрессии,"],
    [122, "сумму актив-ностей системы", "сумму активностей системы"],
    [125, "рода конъюгацион-ных процессов", "рода конъюгационных процессов"],
    [126, "к. дезорганизации", "к дезорганизации"],
    [129, "иллюстраций,", "иллюстраций."],
    [131, "оказывается 2 '/z —", "оказывается 2½—"],
    [133, "вещества а,", "вещества α,"],
    [133, "вещества р;", "вещества β;"],
    [134, "повысить наменьшее за", "повысить наименьшее за"],
    [135, "другой-только", "другой — только"],
    [147, "°С.", "°C."],
    [147, "в 2'/г раза", "в 2½ раза"],
    [150, "возможности конъ-югировать,", "возможности конъюгировать,"],
    [151, "клеток-как", "клеток — как"],
    [156, "интенсивности дезин-грессий,", "интенсивности дезингрессий,"],
    [161, "Рене Кантона)", "Рене Кэнтона)"],
    [162, "парализовать. развитие", "парализовать развитие"],
    [162, ", идущие следом", ", идущее следом"],
    [166, "ее энтро-пическое рассеяние", "ее энтропическое рассеяние"],
    [167, "выравнивание-только", "выравнивание — только"],
    [170, "конъ-югационный", "конъюгационный"],
    [174, ", суз-дальско-", ", суздальско-"],
    [175, "«конъюгации»", "«конъюгаций»"],
    [182, "одного. и", "одного и"],
    [184, "бессознательно отбрасываем", "бессознательно «отбрасываем"],
    [185, ", коиъюгируясь в", ", конъюгируясь в"],
    [186, "истинного ложного", "истинного-ложного"],
    [187, "элементов,,", "элементов,"],
    [193, "старофранцузского. с", "старофранцузского с"],
    [210, "уровне мимолетних переживаний", "уровне мимолетных переживаний"],
    [216, "Схема контр дифференциации применима", "Схема контрдифференциации применима"],
    [217, "— ив соответствии", "— и в соответствии"],
    // Shared with traumlibrary: «из» for «и» («путем их сближения с живой практикой и пропитывания элементами…»).
    [219, "практикой из пропитывания", "практикой и пропитывания"],
    [220, "той тек-тологической задачи", "той тектологической задачи"],
    [221, ". Челбвек говорит", ". Человек говорит"],
    [228, "даже большого масштаба", "даже большего масштаба"],
    [232, "внутри, этих", "внутри этих"],
    [243, "разграничивающие дезингрессий усиливаются", "разграничивающие дезингрессии усиливаются"],
    [248, "идеалов-то", "идеалов — то"],
    [248, "работниками-товарищеское", "работниками — товарищеское"],
    [250, "представители-католическое", "представители — католическое"],
    [254, "ставится дезорганиза-ционным расхождением", "ставится дезорганизационным расхождением"],
    [256, "и дезорганизацион-ный момент", "и дезорганизационный момент"],
    [258, "Это-действительная", "Это — действительная"],
    [258, ", т екто логически, действительное", ", тектологически действительное"],
    [259, "не сословие-", "не сословно-"],
    [265, "методам омо-лаживания,", "методам омолаживания,"],
    [272, "переливанию ит индивидуума", "переливанию от индивидуума"],
    [273, "Необходимое поранении может", "Необходимое поранение может"],
    [274, "общей конъюгацион-ной формуле", "общей конъюгационной формуле"],
    [277, "безвредного лимон-но-", "безвредного лимонно-"],
    [278, "потребовалось б чрезмерно", "потребовалось бы чрезмерно"],
    [278, ", 1/3 величины", ", ⅓ величины"],
    [278, "—4 1/2 фунтов", "—4½ фунтов"],
    [282, "пределы, индивидуальности", "пределы индивидуальности"],
    [282, "старого или молодого", "старого и молодого"],
    [285, "тела Необходимые факторы", "тела необходимые факторы"],
    [290, "чем контр дифференциация,", "чем контрдифференциация,"],
    [300, "«контр дифференциация»", "«контрдифференциация»"],
    [300, "к дезингрес-сии.", "к дезингрессии."],
    [300, "«контр дифференцированные»", "«контрдифференцированные»"],
    [302, "ее облеплива-ния пластическим", "ее облепливания пластическим"],
    [305, "косвенная контр дифференциация.", "косвенная контрдифференциация."],
    [310, ".1 Что", ". Что"],
    [314, "°С.", "°C."],
    [315, "химическим бирегу-лятором,", "химическим бирегулятором,"],
    [317, "°С.", "°C."],
    [318, "комбинации.,", "комбинации,"],
    [322, ", подходя щие для", ", подходящие для"],
    ["n16", "веществом а,", "веществом α,"],
    ["n16", "действие а окажется", "действие α окажется"],
    ["n24", "связь коныогационных", "связь конъюгационных"],
    ["n24", "конъюга-циям", "конъюгациям"],
    ["n30", "чего Особенно", "чего особенно"],
    ["n36", "Individualitat", "Individualität"],
    // Shared with traumlibrary.
    ["n41", "итоги первым опытом", "итоги первым опытам"],
    ["n42", "жизнеспособности .", "жизнеспособности."],
  ],
};

/**
 * Errors in the FB2's markup, repaired in its XML before parsing: [wrong, right], where `wrong` must occur exactly once in
 * the file. Book 2's OCR breaks a paragraph wherever a page ends a line, which traumlibrary has whole; it sets Chapter
 * V's subheadings as paragraphs (a)–c) in italic, the numbered illustrations 1–8 of c) as bold run-in heads); and it
 * once reads a semicolon as a note mark, linking note n22, whose text is «Missed footnotetext?».
 */
const SOURCE_FIXES: Readonly<Partial<Record<TektologyWork["file"], readonly (readonly [string, string])[]>>> = {
  "tektologiya-2.fb2.zip": [
    // Chapter V, paragraphs broken at a page end.
    ["однородных комплексов;</p><p>конечно", "однородных комплексов; конечно"],
    ["уничтожить эту неоднородность.</p><p>Между", "уничтожить эту неоднородность. Между"],
    ["различной обработке.</p><p>А это", "различной обработке. А это"],
    ["связи обеих частей:</p><p>раствор", "связи обеих частей: раствор"],
    ["мере электрические:</p><p>положительные", "мере электрические: положительные"],
    ["неустойчивости:</emphasis></p><p>порождает", "неустойчивости:</emphasis> порождает"],
    ["ослаблению других;</p><p>и будет", "ослаблению других; и будет"],
    ["ингрессии и конъюгации;</p><p>по отношению", "ингрессии и конъюгации; по отношению"],
    ["со своей женой;</p><p>а то и она", "со своей женой; а то и она"],
    ["программные и тактические;</p><p>равным", "программные и тактические; равным"],
    ["практически непереходимой.</p><p>В наше", "практически непереходимой. В наше"],
    ["ошибочно понято;</p><p>это — анархический", "ошибочно понято; это — анархический"],
    ["хотя бы очень многих.</p><p>Это болезнь", "хотя бы очень многих. Это болезнь"],
    ["строения и состава.</p><p>Есть и прямое", "строения и состава. Есть и прямое"],
    // Chapter V, § 4's subheadings.
    ["<p><emphasis>а) Образование связки</emphasis></p>", "<subtitle>a) Образование связки</subtitle>"],
    ["<p><emphasis>Ь) Механизм устранения противоречий</emphasis></p>", "<subtitle>b) Механизм устранения противоречий</subtitle>"],
    ["<p><emphasis>с) Некоторые дополнительные иллюстрации</emphasis></p>", "<subtitle>c) Некоторые дополнительные иллюстрации</subtitle>"],
    ["<p><strong>1. Расовые, национальные, племенные смешения.</strong> ", "<subtitle>1. Расовые, национальные, племенные смешения.</subtitle><p>"],
    ["<p><strong>2. Вопрос о происхождении биологической «конъюгации».</strong> ", "<subtitle>2. Вопрос о происхождении биологической «конъюгации».</subtitle><p>"],
    ["<p><strong>3. Конъюгация психических комплексов.</strong> ", "<subtitle>3. Конъюгация психических комплексов.</subtitle><p>"],
    ["<p><strong>4. Обобщение верное и неверное.</strong> ", "<subtitle>4. Обобщение верное и неверное.</subtitle><p>"],
    ["<p><strong>5. Конъюгация диалектов и языков.</strong> ", "<subtitle>5. Конъюгация диалектов и языков.</subtitle><p>"],
    ["<p><strong>6. Раздвоение и восстановление единства личности.</strong> ", "<subtitle>6. Раздвоение и восстановление единства личности.</subtitle><p>"],
    ["<p><strong>7. Антифеодальные революции.</strong> ", "<subtitle>7. Антифеодальные революции.</subtitle><p>"],
    ["<p><strong>8. Современные идеалы.</strong> ", "<subtitle>8. Современные идеалы.</subtitle><p>"],
    // Chapter V, the semicolon read as a note mark.
    ['раздражения</emphasis><a l:href="#n22" type="note">[22]</a><emphasis>,</emphasis>', "раздражения</emphasis>;"],
  ],
};

/**
 * Bogdanov's footnotes that the FB2 sets as body paragraphs: [paragraph, paragraph whose note mark it is], in the FB2's
 * numbering. Each leaves the text as note `<slug>-par<n>`, linked at the end of its paragraph, and the paragraphs after it
 * move up one, so FIXES and the English TSVs count without it. Dudley (1996) prints them as footnotes.
 */
const MOVED_NOTES: Readonly<Record<string, readonly (readonly [number, number])[]>> = {
  // «В общих чертах такое доказательство…» documents the proof promised at the end of 91.
  "tektology-2": [[94, 91]],
  // «В математическом анализе есть особый символ…» is the note on 238; traumlibrary sets it as a footnote.
  "tektology-3": [[239, 238]],
};

/**
 * Bogdanov's footnotes that the FB2 lacks altogether, from traumlibrary: [paragraph, Russian text]. Each becomes note
 * `<slug>-note<n>`, linked at the end of its paragraph.
 */
const ADDED_NOTES: Readonly<Record<string, readonly (readonly [number, string])[]>> = {
  // On «испытывают вновь выстроенный мост … заставляют сделать одно из самых трудных вычислений».
  "tektology-4": [[60, "Несовершенство языка: никто не скажет, что мост подвергается экзамену."]],
  // The source of the «ореховцы» declaration quoted in 35, a party discussion sheet of Bogdanov's own time (1921).
  "tektology-appendix-1": [[35, "Королев Л. К. К вопросу об очередных задачах партии // Дискуссионный листок. № 1. С. 15."]],
  // On «относительно 10 обнаружилось повышение жизнеспособности»: the eleventh participant of the transfusions.
  "tektology-5": [[289, "Относительно одного юноши результаты остались невыясненными по случайным причинам."]],
};

/**
 * The 1989 editors' footnotes among Bogdanov's. In Book 1 they are in the `n_` series, and the `c_` notes are all their
 * commentary; Book 2's FB2 numbers all notes in one series (`n1`, `n2`, …), which traumlibrary divides into footnotes and
 * commentary.
 */
export const EDITORIAL_NOTES: ReadonlySet<string> = new Set([
  // On «эманации» in Tekt. 3, signed «— Ред.».
  "n_114",
  // The reference for «описание прибора взято у К. А. Тимирязева» in Tekt. 4.51, to an edition of 1937.
  "n_122",
  // Chapter V: the commentary, and n20 (on Hannibal, «Согласно современным данным…»), a footnote of the editors'.
  ...["n4", "n8", "n18", "n19", "n20", "n23", "n27", "n28", "n29", "n31", "n34", "n38", "n43", "n44", "n45"],
]);

export const isEditorialNote = (id: string): boolean => id.startsWith("c_") || EDITORIAL_NOTES.has(id);

/** Book 2's FB2 runs some of the editors' commentary on into Bogdanov's footnote: it is cut from these words. */
const EDITORIAL_TAILS: Readonly<Record<string, string>> = {
  n37: "Скорость восстановления взятой у донора крови",
  n39: "Автор прав, но он не детализирует",
  n41: "См. подробнее: Богданов А. А.",
  n42: "Замечание, что «старая» кровь",
};

const xmlCache = new Map<string, string>();

async function bookXml(file: TektologyWork["file"]): Promise<string> {
  let xml = xmlCache.get(file);
  if (!xml) {
    const bytes = await Bun.file(join(cacheDir("bogdanov"), file)).bytes();
    const sha = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
    if (sha !== SOURCES[file]![1]) throw new Error(`${file}: SHA-256 ${sha}, expected ${SOURCES[file]![1]}`);
    xml = decodeFb2Zip(bytes);
    for (const [wrong, right] of SOURCE_FIXES[file] ?? []) {
      if (xml.split(wrong).length !== 2) throw new Error(`${file}: "${wrong}" does not occur exactly once`);
      xml = xml.replace(wrong, right);
    }
    xmlCache.set(file, xml);
  }
  return xml;
}

/** The work's chapter from its pinned FB2, with SOURCE_FIXES, MOVED_NOTES, EDITORIAL_TAILS, FIXES and ADDED_NOTES applied. */
export async function loadChapter(work: TektologyWork): Promise<Fb2Chapter> {
  const chapter = parseFb2Chapter(await bookXml(work.file), work.prefix);
  const notes = new Map(chapter.notes);
  // Later moves first, so that each paragraph number still refers to the FB2's numbering.
  for (const [n, target] of [...(MOVED_NOTES[work.slug] ?? [])].sort((a, b) => b[0] - a[0])) {
    const all = chapter.parts.flat().filter((b) => b.kind === "par");
    const moved = all.find((b) => b.n === n);
    const host = all.find((b) => b.n === target);
    if (!moved || !host || moved.noteIds.length) throw new Error(`${work.slug}: cannot move paragraph ${n} to a note of ${target}`);
    const id = `${work.slug}-par${n}`;
    notes.set(id, moved.text);
    host.noteIds.push(id);
    for (const part of chapter.parts) if (part.includes(moved)) part.splice(part.indexOf(moved), 1);
    for (const b of all) if (b.n > n) b.n--;
  }
  for (const [id, words] of Object.entries(EDITORIAL_TAILS)) {
    const text = notes.get(id);
    if (text === undefined) continue;
    if (text.split(words).length !== 2) throw new Error(`${id}: "${words}" does not occur exactly once`);
    notes.set(id, text.slice(0, text.indexOf(words)).trimEnd());
  }
  const pars = new Map<number, Extract<Fb2Block, { kind: "par" }>>();
  for (const part of chapter.parts) for (const b of part) if (b.kind === "par") pars.set(b.n, b);
  for (const [at, wrong, right] of FIXES[work.slug] ?? []) {
    const text = typeof at === "number" ? pars.get(at)?.text : notes.get(at);
    if (text === undefined) throw new Error(`${work.slug}: no paragraph or note ${at} to correct`);
    if (text.split(wrong).length !== 2) throw new Error(`${work.slug} ${at}: "${wrong}" does not occur exactly once`);
    if (typeof at === "number") pars.get(at)!.text = text.replace(wrong, right);
    else notes.set(at, text.replace(wrong, right));
  }
  for (const [n, text] of ADDED_NOTES[work.slug] ?? []) {
    const par = pars.get(n);
    if (!par) throw new Error(`${work.slug}: no paragraph ${n} for an added note`);
    notes.set(`${work.slug}-note${n}`, text);
    par.noteIds.push(`${work.slug}-note${n}`);
  }
  return { ...chapter, notes };
}
