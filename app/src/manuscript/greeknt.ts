// Greek New Testament Manuscript Mode — Early uncial & Byzantine Gospel lectionary codex:
// three canonical realms (Gospels & Acts imperial porphyra & gold, Epistles Byzantine sapphire,
// Revelation Patmos crimson-indigo), three Byzantine woodblock plates, polytonic-safe rubrics,
// and three public-domain historical folios (Codex Sinaiticus & Codex Alexandrinus).
import histAlexandrinus1John from "../assets/manuscript/hist/hist-gnt-alexandrinus-1john.webp?url";
import histAlexandrinusLuke from "../assets/manuscript/hist/hist-gnt-alexandrinus-luke.webp?url";
import histSinaiticus from "../assets/manuscript/hist/hist-gnt-sinaiticus.webp?url";
import gntEpistles from "../assets/manuscript/gnt-epistles.webp?url";
import gntGospels from "../assets/manuscript/gnt-gospels.webp?url";
import gntRevelation from "../assets/manuscript/gnt-revelation.webp?url";
import { esc } from "../render";
import { decorateOpeningInitial } from "./helpers";
import type { ContentsGroupSpec, EditionVisuals, HistoricalFigureSpec, PlateSpec } from "./types";

const GOSPELS_ACTS = new Set(["matthew", "mark", "luke", "john", "acts"]);
const PAUL = new Set([
  "romans", "1-corinthians", "2-corinthians", "galatians", "ephesians",
  "philippians", "colossians", "1-thessalonians", "2-thessalonians",
  "1-timothy", "2-timothy", "titus", "philemon",
]);
const GENERAL = new Set(["hebrews", "james", "1-peter", "2-peter", "1-john", "2-john", "3-john", "jude"]);

const PLATES = {
  gospels: {
    src: gntGospels,
    alt: "Byzantine canon-table woodblock engraving framed by spiral vine columns showing an ornate flared cross rising behind an open Gospel codex on a draped altar flanked by two doves on olive boughs",
    rubric: "Τὰ Εὐαγγέλια καὶ Πράξεις · Gospels & Acts",
    blurb: "The four Gospels and the Acts of the Apostles in Tischendorf’s eighth critical edition of Koine Greek beside the 1611 King James Version.",
  },
  epistles: {
    src: gntEpistles,
    alt: "Byzantine woodblock engraving inside a vine-scroll arch showing an Aegean ship under billowed sail passing a rocky Greek headland and acropolis above tied papyrus scrolls, reed pen, and inkpot",
    rubric: "Αἱ Ἐπιστολαί · Epistles of Paul & General Epistles",
    blurb: "Paul’s letters across the Aegean and Mediterranean churches alongside Hebrews and the General Epistles of James, Peter, John, and Jude.",
  },
  revelation: {
    src: gntRevelation,
    alt: "Byzantine woodblock engraving inside a starry rounded arch showing the island of Patmos and its hilltop monastery rising from sea waves beneath seven standing liturgical oil-lampstands, seven stars, and a sealed scroll",
    rubric: "Ἀποκάλυψις Ἰωάννου · Revelation on Patmos",
    blurb: "The Apocalypse of John: the seven churches of Asia, the seven seals and trumpets, and the descent of the New Jerusalem.",
  },
} as const satisfies Record<string, PlateSpec>;

const SINAITICUS_FIGURE: HistoricalFigureSpec = {
  id: "gnt-codex-sinaiticus",
  workSlug: "matthew",
  cite: "6.9",
  inColophon: true,
  title: "Codex Sinaiticus — Matthew 6:4–32 (British Library Add MS 43725, 4th c.)",
  summary: "4th-century Codex Sinaiticus (א) — Tischendorf’s landmark discovery, showing the Lord’s Prayer",
  caption: "Discovered by Constantin von Tischendorf at St. Catherine’s Monastery on Mount Sinai (1844–1859) and made the cornerstone of his eighth critical edition (the exact Greek text of this reader), Codex Sinaiticus preserves the oldest complete New Testament in four-column biblical uncial script.",
  credit: "British Library, Add MS 43725 (Codex Sinaiticus, 4th c.) · Public domain via Wikimedia Commons.",
  src: histSinaiticus,
  alt: "Fourth-century Greek uncial manuscript columns from Codex Sinaiticus showing the Sermon on the Mount and the Lord's Prayer in Matthew 6",
  kind: "color",
};

const ALEXANDRINUS_LUKE_FIGURE: HistoricalFigureSpec = {
  id: "gnt-alexandrinus-luke",
  workSlug: "luke",
  inColophon: true,
  title: "Codex Alexandrinus — End of the Gospel of Luke (British Library Royal MS 1 D VIII, fol. 41v, 5th c.)",
  summary: "5th-century Codex Alexandrinus (A) leaf with Byzantine decorative tailpiece closing Luke",
  caption: "From the fifth-century Alexandrian pandect brought to England in 1627 as a gift from Patriarch Cyril Lucaris: crisp two-column biblical majuscule with enlarged marginal initial letters and an inked coronis tailpiece framing the colophon ΕΥΑΓΓΕΛΙΟΝ ΚΑΤΑ ΛΟΥΚΑΝ.",
  credit: "British Library, Royal MS 1 D VIII (Codex Alexandrinus), fol. 41v (5th c.) · Public domain via Wikimedia Commons.",
  src: histAlexandrinusLuke,
  alt: "Fifth-century parchment folio from Codex Alexandrinus showing two columns of Greek uncial script ending the Gospel of Luke with an ornate geometric tailpiece",
  kind: "color",
};

const ALEXANDRINUS_1JOHN_FIGURE: HistoricalFigureSpec = {
  id: "gnt-alexandrinus-1john",
  workSlug: "1-john",
  inColophon: true,
  title: "Codex Alexandrinus — Transition from 2 Peter to 1 John (Royal MS 1 D VIII, fol. 84b, 5th c.)",
  summary: "5th-century Codex Alexandrinus folio opening the First Epistle of John",
  caption: "An opening leaf of the Catholic Epistles in Codex Alexandrinus, showcasing the transition from the Second Epistle of Peter to 1 John with characteristic enlarged ekthesis initials projecting into the left margin.",
  credit: "British Library, Royal MS 1 D VIII (Codex Alexandrinus), fol. 84b (5th c.) · Public domain via Wikimedia Commons.",
  src: histAlexandrinus1John,
  alt: "Fifth-century parchment folio from Codex Alexandrinus in two columns of Greek uncial letters transitioning from 2 Peter to 1 John",
  kind: "color",
};

function resolveGreekNtSection(_col?: string, slug?: string): "gospels" | "epistles" | "revelation" | "index" {
  if (slug === "revelation") return "revelation";
  if (slug && (PAUL.has(slug) || GENERAL.has(slug))) return "epistles";
  return "gospels";
}

function greekNtPlateForWork(_col?: string, slug?: string): PlateSpec | undefined {
  if (slug === "revelation") return PLATES.revelation;
  if (slug && (PAUL.has(slug) || GENERAL.has(slug))) return PLATES.epistles;
  return PLATES.gospels;
}

function renderGreekNtDivider(section: string): string {
  const center = section === "revelation"
    ? `<circle cx="120" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="1" opacity="0.78"/>
       <path d="M120 3.6 L121.6 9.3 L127.2 11 L121.6 12.7 L120 18.4 L118.4 12.7 L112.8 11 L118.4 9.3 Z" fill="currentColor" opacity="0.88"/>`
    : `<path d="M120 3.2 L121.6 9.2 L127.8 11 L121.6 12.8 L120 18.8 L118.4 12.8 L112.2 11 L118.4 9.2 Z" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.86"/>
       <circle cx="120" cy="11" r="1.7" fill="currentColor" opacity="0.92"/>`;
  return `<div class="ms-only ms-divider" aria-hidden="true">
    <svg viewBox="0 0 240 22" width="240" height="22">
      <line x1="8" y1="9.6" x2="96" y2="9.6" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <line x1="24" y1="12.4" x2="96" y2="12.4" stroke="currentColor" stroke-width="0.65" opacity="0.24"/>
      <line x1="144" y1="9.6" x2="232" y2="9.6" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <line x1="144" y1="12.4" x2="216" y2="12.4" stroke="currentColor" stroke-width="0.65" opacity="0.24"/>
      <circle cx="105" cy="11" r="1.35" fill="currentColor" opacity="0.54"/>
      <circle cx="135" cy="11" r="1.35" fill="currentColor" opacity="0.54"/>
      ${center}
    </svg>
  </div>`;
}

function renderGreekNtTailpiece(workTitle: string): string {
  return `<div class="ms-only ms-tailpiece" aria-hidden="true">
    <svg viewBox="0 0 180 20" width="180" height="20">
      <line x1="12" y1="10" x2="68" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <path d="M90 4.2 V15.8 M84.2 10 H95.8" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" opacity="0.86"/>
      <circle cx="90" cy="10" r="1.5" fill="currentColor" opacity="0.9"/>
      <line x1="112" y1="10" x2="168" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
    </svg>
    <span class="ms-explicit-label">ΤΕΛΟΣ · ${esc(workTitle)}</span>
  </div>`;
}

const GNT_GROUPS: readonly ContentsGroupSpec[] = [
  { id: "gospels-acts", title: "Gospels & Acts · Εὐαγγέλια καὶ Πράξεις", section: "gospels", match: (slug) => GOSPELS_ACTS.has(slug), plate: PLATES.gospels },
  { id: "paul", title: "Epistles of Paul · Ἐπιστολαὶ Παύλου", section: "epistles", match: (slug) => PAUL.has(slug), plate: PLATES.epistles },
  { id: "general", title: "Hebrews & the General Epistles", section: "epistles", match: (slug) => GENERAL.has(slug) },
  { id: "revelation", title: "Revelation · Ἀποκάλυψις Ἰωάννου", section: "revelation", match: (slug) => slug === "revelation", plate: PLATES.revelation },
];

let cssPromise: Promise<unknown> | undefined;

export const greekntEdition: EditionVisuals = {
  theme: "greeknt",
  sectionAttr: "realm",
  loadCss: () => (cssPromise ??= import("../manuscript-greeknt.css")),
  resolveSection: resolveGreekNtSection,
  plateForWork: greekNtPlateForWork,
  plateForCollection: () => PLATES.gospels,
  groupsForCollection: (col) => (col === "new-testament" ? GNT_GROUPS : undefined),
  figuresForWork: (slug) => {
    if (slug === "matthew") return [SINAITICUS_FIGURE];
    if (slug === "luke") return [ALEXANDRINUS_LUKE_FIGURE];
    if (slug === "1-john") return [ALEXANDRINUS_1JOHN_FIGURE];
    return [];
  },
  renderDivider: renderGreekNtDivider,
  renderTailpiece: renderGreekNtTailpiece,
  decorateText: (textEl) => decorateOpeningInitial(textEl, {
    selector: ".prose:first-of-type, .stanza:first-of-type .l:first-child",
  }),
};
