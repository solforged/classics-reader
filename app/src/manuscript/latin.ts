// Latin Classical, Late-Antique & Scholastic Edition Mode — 6 authors from Vergil to Thomas Aquinas,
// 8 monochrome engraving plates, four historical realms (Augustan Pompeian red, Republic porphyry,
// Ravenna mosaic lapis, Paris scholastic rubric), and four public-domain historical manuscript figures.
import histAquinasSumma from "../assets/manuscript/hist/hist-lat-aquinas-summa.webp?url";
import histBoethiusFortune from "../assets/manuscript/hist/hist-lat-boethius-fortune.webp?url";
import histVergiliusCarthage from "../assets/manuscript/hist/hist-lat-vergilius-carthage.webp?url";
import histVergiliusDido from "../assets/manuscript/hist/hist-lat-vergilius-dido.webp?url";
import latAquinasScg from "../assets/manuscript/lat-aquinas-scg.webp?url";
import latAquinasSt from "../assets/manuscript/lat-aquinas-st.webp?url";
import latBoethius from "../assets/manuscript/lat-boethius.webp?url";
import latCicero from "../assets/manuscript/lat-cicero.webp?url";
import latHorace from "../assets/manuscript/lat-horace.webp?url";
import latSeneca from "../assets/manuscript/lat-seneca.webp?url";
import latVergilItaly from "../assets/manuscript/lat-vergil-italy.webp?url";
import latVergil from "../assets/manuscript/lat-vergil.webp?url";
import { esc } from "../render";
import { decorateOpeningInitial } from "./helpers";
import type { EditionVisuals, HistoricalFigureSpec, PlateSpec } from "./types";

const PLATES = {
  vergilVoyage: {
    src: latVergil,
    alt: "Classical Roman copperplate engraving of Trojan galleys under billowed sails crossing stormy seas from burning Troy toward the rising stone towers of Carthage beneath a laurel wreath",
    rubric: "P. Vergilius Maro · Aeneid I–VI (The Voyage & Carthage)",
    blurb: "From the burning towers of Troy across the Mediterranean to Dido’s Carthage, Sicily, and the descent to the Underworld at Cumae.",
  },
  vergilItaly: {
    src: latVergilItaly,
    alt: "Classical Roman engraving of the winding Tiber river curving past cypress hills of Latium, with a laurel bough and a wolf-emblazoned Roman shield and spear in the foreground",
    rubric: "P. Vergilius Maro · Aeneid VII–XII (Latium & the Shield of Rome)",
    blurb: "The landing at the mouth of the Tiber, King Latinus, Evander on the future hills of Rome, the shield of Vulcan, and the single combat with Turnus.",
  },
  horace: {
    src: latHorace,
    alt: "Classical Roman engraving of a terraced Sabine hillside villa framed by Italian cypresses and distant Mount Soracte, with a Roman lyre, wine amphora, and trailing ivy on a stone parapet",
    rubric: "Q. Horatius Flaccus · Carmina (Odes I–IV)",
    blurb: "All 103 lyric odes across four books: Sabine tranquility, carpe diem, civic duty, and monuments more lasting than bronze.",
  },
  cicero: {
    src: latCicero,
    alt: "Symmetrical classical Roman architectural engraving of the Forum colonnade and ship-prow Rostra flanked by laurel-bound fasces, tied oration scrolls, and a wax tablet",
    rubric: "M. Tullius Cicero · Orationes & Dialogi",
    blurb: "The four consular speeches against Catiline alongside Cicero’s philosophical dialogues On Old Age (Cato Maior) and On Friendship (Laelius).",
  },
  seneca: {
    src: latSeneca,
    alt: "Classical Roman copperplate engraving of a marble scholar's desk overlooking a sunlit portico garden, bearing tied epistle scrolls, a reed pen, inkwell, and a hemispherical Roman sundial",
    rubric: "L. Annaeus Seneca · Epistulae Morales ad Lucilium",
    blurb: "All 124 moral letters to Lucilius on time, mortality, self-command, and the daily practice of Roman Stoicism.",
  },
  boethius: {
    src: latBoethius,
    alt: "Late-antique Ravenna arched engraving showing an eight-spoked Wheel of Fortune beneath concentric celestial arcs, sun, crescent moon, and stars, flanked by an open codex and tripod lamp",
    rubric: "A. M. S. Boethius · Philosophiae Consolatio",
    blurb: "Written in prison at Pavia (c. 524 CE): five books of alternating prose and meter in which Lady Philosophy weighs fortune, providence, and true happiness.",
  },
  aquinasSt: {
    src: latAquinasSt,
    alt: "High Gothic woodblock engraving inside a trefoil-arch frame depicting a vaulted cathedral cloister and carved lectern with an open folio beneath an eight-pointed Dominican star and rose window",
    rubric: "Thomas de Aquino · Summa Theologiae",
    blurb: "The Prima Pars and the Treatise on Law (I–II, qq. 90–108), structured by medieval scholastic quaestiones, objections, and replies.",
  },
  aquinasScg: {
    src: latAquinasScg,
    alt: "High Gothic scholastic woodblock engraving of a stone desk bearing an armillary sphere, dividers, olive sprig, and unrolled manuscript scroll before starry Gothic lancet windows",
    rubric: "Thomas de Aquino · Summa contra Gentiles & Opuscula",
    blurb: "All four books of the Summa contra Gentiles alongside Thomas’s foundational metaphysical treatises De ente et essentia and De principiis naturae.",
  },
} as const satisfies Record<string, PlateSpec>;

const VERGILIUS_CARTHAGE_FIGURE: HistoricalFigureSpec = {
  id: "lat-vergilius-carthage",
  workSlug: "aeneid-1",
  cite: "1.418",
  inColophon: true,
  title: "Vergilius Vaticanus — Aeneas & Achates Overlooking Carthage (Vat. lat. 3225, fol. 13r, c. 400 CE)",
  summary: "5th-century Vergilius Vaticanus miniature of Aeneas & Achates watching Carthage rise",
  caption: "From the oldest surviving illuminated manuscript of Vergil (Rome, c. 400 CE): Aeneas and Achates look down from the rocky ridge (top left) while Tyrian builders dress ashlar blocks, haul columns by crane, and raise the arched gates of Carthage (Aen. 1.418–440).",
  credit: "Biblioteca Apostolica Vaticana, MS Vat. lat. 3225, fol. 13r (c. 400 CE) · Public domain via Wikimedia Commons.",
  src: histVergiliusCarthage,
  alt: "Late-antique Roman manuscript painting from Vergilius Vaticanus showing Aeneas and Achates on a hill watching builders construct the walls and arched gate of Carthage",
  kind: "color",
};

const VERGILIUS_DIDO_FIGURE: HistoricalFigureSpec = {
  id: "lat-vergilius-dido",
  workSlug: "aeneid-4",
  cite: "4.659",
  inColophon: true,
  title: "Vergilius Vaticanus — The Death of Dido (Vat. lat. 3225, fol. 41r, c. 400 CE)",
  summary: "5th-century Vergilius Vaticanus miniature of Dido with Roman rustic capitals",
  caption: "Illuminated folio of Aeneid Book IV (c. 400 CE), preserving five lines of Vergil’s Latin in late-antique Roman rustic capitals (DIXERAT ATQ ILLAM MEDIA INTER TALIA FERRO / CONLABSAM ASPICIUNT…) directly beneath the framed red-bordered miniature.",
  credit: "Biblioteca Apostolica Vaticana, MS Vat. lat. 3225, fol. 41r (c. 400 CE) · Public domain via Wikimedia Commons.",
  src: histVergiliusDido,
  alt: "Late-antique miniature from Vergilius Vaticanus depicting Dido reclining on her couch surrounded by grieving attendants above five lines of Roman rustic capitals",
  kind: "color",
};

const BOETHIUS_FORTUNE_FIGURE: HistoricalFigureSpec = {
  id: "lat-boethius-fortune",
  workSlug: "consolation-2",
  cite: "2.p2.3",
  inColophon: true,
  title: "Fortune Turning the Wheel — Consolation of Philosophy (Coëtivy Master, c. 1460–1470)",
  summary: "15th-century illumination of Fortune turning the Wheel (Getty MS Ludwig XV 5)",
  caption: "French illuminated miniature illustrating Book II’s central emblem: Lady Fortune turns the gilded wheel carrying mortals upward to crown and throne, then tumbling downward — the exact image Philosophy invokes in Cons. 2.p2.",
  credit: "Coëtivy Master (c. 1460–1470), J. Paul Getty Museum, MS Ludwig XV 5 · Public domain via Wikimedia Commons.",
  src: histBoethiusFortune,
  alt: "Fifteenth-century illuminated miniature showing Lady Fortune in scarlet robes turning a giant golden wheel bearing rising, crowned, and falling figures",
  kind: "color",
};

const AQUINAS_SUMMA_FIGURE: HistoricalFigureSpec = {
  id: "lat-aquinas-summa-basel",
  workSlug: "summa-theologiae-i",
  inColophon: true,
  title: "Thomas Aquinas, Summa Theologiae, Prima Pars (Basel UB, MS A I 14, fol. 112v, 15th c.)",
  summary: "15th-century two-column rubricated manuscript leaf of Summa Theologiae I (Basel A I 14)",
  caption: "A scholastic university codex of the Prima Pars from the library of Johannes de Lapide, displaying the classic two-column Gothic bookhand articulated by alternating vermilion and ultramarine pilcrows (¶) and penwork initials marking each article’s objections and replies (Ad primum, Ad secundum, Respondeo).",
  credit: "Universitätsbibliothek Basel, MS A I 14, fol. 112v · Public domain via Wikimedia Commons.",
  src: histAquinasSumma,
  alt: "Fifteenth-century parchment manuscript leaf of Aquinas's Summa Theologiae written in two columns of Gothic script with alternating red and blue rubricated initials",
  kind: "color",
};

function aeneidBookNum(slug?: string): number {
  const m = /^aeneid-(\d+)$/.exec(slug ?? "");
  return m ? Number(m[1]) : 0;
}

function resolveLatinSection(col?: string, slug?: string): "augustan" | "republic" | "ravenna" | "scholastic" | "index" {
  if (col === "aquinas" || slug?.startsWith("summa-") || slug?.startsWith("de-ente") || slug?.startsWith("de-principiis")) return "scholastic";
  if (col === "boethius" || slug?.startsWith("consolation")) return "ravenna";
  if (col === "lucretius" || col === "catullus" || col === "cicero" || col === "caesar" || col === "sallust" || col === "seneca" || col === "tacitus" || col === "juvenal" || slug?.startsWith("in-catilinam") || slug === "de-senectute" || slug === "de-amicitia" || slug?.startsWith("epistula")) return "republic";
  if (col === "vergil" || col === "horace" || col === "tibullus" || col === "propertius" || col === "ovid" || slug?.startsWith("aeneid") || slug?.startsWith("odes")) return "augustan";
  return "index";
}

function latinPlateForWork(col?: string, slug?: string): PlateSpec | undefined {
  const book = aeneidBookNum(slug);
  if (book >= 7) return PLATES.vergilItaly;
  if (book >= 1 || (col === "vergil" && slug !== "eclogues" && slug !== "georgics-4")) return PLATES.vergilVoyage;
  if (col === "horace" || slug?.startsWith("odes")) return PLATES.horace;
  if (col === "cicero" || slug?.startsWith("in-catilinam") || slug === "de-senectute" || slug === "de-amicitia") return PLATES.cicero;
  if (col === "seneca" || slug?.startsWith("epistula")) return PLATES.seneca;
  if (col === "boethius" || slug?.startsWith("consolation")) return PLATES.boethius;
  if (slug?.startsWith("summa-contra-gentiles") || slug === "de-ente-et-essentia" || slug === "de-principiis-naturae") return PLATES.aquinasScg;
  if (col === "aquinas" || slug?.startsWith("summa-theologiae")) return PLATES.aquinasSt;
  return undefined;
}

function renderLatinDivider(section: string): string {
  let center: string;
  if (section === "ravenna") {
    // Eight-spoked Wheel of Fortune & celestial ring
    center = `<circle cx="120" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.86"/>
      <path d="M120 5 V17 M114 11 H126 M115.8 6.8 L124.2 15.2 M124.2 6.8 L115.8 15.2" stroke="currentColor" stroke-width="0.8" opacity="0.72"/>
      <circle cx="120" cy="11" r="1.5" fill="currentColor" opacity="0.9"/>`;
  } else if (section === "scholastic") {
    // Eight-pointed Dominican star of St. Thomas
    center = `<path d="M120 3.2 L121.8 9.2 L127.8 11 L121.8 12.8 L120 18.8 L118.2 12.8 L112.2 11 L118.2 9.2 Z" fill="currentColor" opacity="0.84"/>
      <path d="M115.5 6.5 L124.5 15.5 M124.5 6.5 L115.5 15.5" stroke="currentColor" stroke-width="0.8" opacity="0.58"/>`;
  } else {
    // Classical Roman laurel diamond & twin cornice stars
    center = `<path d="M120 4.5 L125.5 11 L120 17.5 L114.5 11 Z" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.86"/>
      <circle cx="120" cy="11" r="1.6" fill="currentColor" opacity="0.88"/>
      <circle cx="105" cy="11" r="1.3" fill="currentColor" opacity="0.55"/>
      <circle cx="135" cy="11" r="1.3" fill="currentColor" opacity="0.55"/>`;
  }
  return `<div class="ms-only ms-divider" aria-hidden="true">
    <svg viewBox="0 0 240 22" width="240" height="22">
      <line x1="8" y1="9.8" x2="96" y2="9.8" stroke="currentColor" stroke-width="0.9" opacity="0.4"/>
      <line x1="26" y1="12.4" x2="96" y2="12.4" stroke="currentColor" stroke-width="0.6" opacity="0.22"/>
      <line x1="144" y1="9.8" x2="232" y2="9.8" stroke="currentColor" stroke-width="0.9" opacity="0.4"/>
      <line x1="144" y1="12.4" x2="214" y2="12.4" stroke="currentColor" stroke-width="0.6" opacity="0.22"/>
      ${center}
    </svg>
  </div>`;
}

function renderLatinTailpiece(workTitle: string): string {
  const isMedieval = /Consolation|Summa|De ente|De principiis/.test(workTitle);
  const label = isMedieval ? `EXPLICIT · ${workTitle}` : `FINIS · ${workTitle}`;
  return `<div class="ms-only ms-tailpiece" aria-hidden="true">
    <svg viewBox="0 0 180 20" width="180" height="20">
      <line x1="12" y1="10" x2="68" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <rect x="86" y="6" width="8" height="8" transform="rotate(45 90 10)" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.8"/>
      <circle cx="90" cy="10" r="1.4" fill="currentColor" opacity="0.86"/>
      <line x1="112" y1="10" x2="168" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
    </svg>
    <span class="ms-explicit-label">${esc(label)}</span>
  </div>`;
}

let cssPromise: Promise<unknown> | undefined;

export const latinEdition: EditionVisuals = {
  theme: "latin",
  sectionAttr: "realm",
  loadCss: () => (cssPromise ??= import("../manuscript-latin.css")),
  resolveSection: resolveLatinSection,
  plateForWork: latinPlateForWork,
  plateForCollection: (col) => latinPlateForWork(col, col),
  groupsForCollection: (col) => {
    if (col === "vergil") {
      return [
        { id: "eclogues", title: "Eclogues", section: "augustan", match: (slug) => slug === "eclogues" },
        { id: "georgics", title: "Georgics", section: "augustan", match: (slug) => slug.startsWith("georgics") },
        {
          id: "voyage",
          title: "Books I–VI · The Voyage & Carthage",
          section: "augustan",
          match: (slug) => aeneidBookNum(slug) >= 1 && aeneidBookNum(slug) <= 6,
          plate: PLATES.vergilVoyage,
        },
        {
          id: "latium",
          title: "Books VII–XII · War in Latium",
          section: "augustan",
          match: (slug) => aeneidBookNum(slug) >= 7,
          plate: PLATES.vergilItaly,
        },
      ];
    }
    if (col === "aquinas") {
      return [
        {
          id: "summa-theologiae",
          title: "Summa Theologiae",
          section: "scholastic",
          match: (slug) => slug.startsWith("summa-theologiae"),
          plate: PLATES.aquinasSt,
        },
        {
          id: "scg-opuscula",
          title: "Summa contra Gentiles & Opuscula",
          section: "scholastic",
          match: (slug) => !slug.startsWith("summa-theologiae"),
          plate: PLATES.aquinasScg,
        },
      ];
    }
    return undefined;
  },
  figuresForWork: (slug) => {
    if (slug === "aeneid-1") return [VERGILIUS_CARTHAGE_FIGURE];
    if (slug === "aeneid-4") return [VERGILIUS_DIDO_FIGURE];
    if (slug === "consolation-2") return [BOETHIUS_FORTUNE_FIGURE];
    if (slug === "summa-theologiae-i") return [AQUINAS_SUMMA_FIGURE];
    return [];
  },
  renderDivider: renderLatinDivider,
  renderTailpiece: renderLatinTailpiece,
  decorateText: (textEl) => decorateOpeningInitial(textEl, {
    selector: ".stanza:first-of-type .l:first-child, .prose:first-of-type",
  }),
};
