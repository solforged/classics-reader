// Septuagint Manuscript Mode — Alexandrian & early Byzantine Greek Old Testament codex:
// four canonical realms (Law Alexandrian ochre, Histories library cobalt, Wisdom verdigris,
// Prophets Byzantine porphyry), four classical woodblock plates, polytonic-safe rubrics,
// and two public-domain historical manuscript folios (Vienna Genesis & Codex Vaticanus).
import histVaticanus from "../assets/manuscript/hist/hist-lxx-vaticanus.webp?url";
import histViennaGenesis from "../assets/manuscript/hist/hist-lxx-vienna-genesis.webp?url";
import lxxHistories from "../assets/manuscript/lxx-histories.webp?url";
import lxxLaw from "../assets/manuscript/lxx-law.webp?url";
import lxxProphets from "../assets/manuscript/lxx-prophets.webp?url";
import lxxWisdom from "../assets/manuscript/lxx-wisdom.webp?url";
import { esc } from "../render";
import { decorateOpeningInitial } from "./helpers";
import type { ContentsGroupSpec, EditionVisuals, HistoricalFigureSpec, PlateSpec } from "./types";

const LAW = new Set(["genesis", "exodus", "leviticus", "numbers", "deuteronomy"]);
const HISTORIES = new Set([
  "joshua", "joshua-alexandrinus", "judges", "judges-alexandrinus", "ruth",
  "1-kingdoms", "2-kingdoms", "3-kingdoms", "4-kingdoms",
  "1-chronicles", "2-chronicles", "1-esdras", "2-esdras",
  "esther", "judith", "tobit", "tobit-sinaiticus",
  "1-maccabees", "2-maccabees", "3-maccabees", "4-maccabees",
]);
const WISDOM = new Set([
  "psalms", "odes", "proverbs", "ecclesiastes", "song-of-songs",
  "job", "wisdom", "sirach", "psalms-of-solomon",
]);
const PROPHETS = new Set([
  "hosea", "amos", "micah", "joel", "obadiah", "jonah",
  "nahum", "habakkuk", "zephaniah", "haggai", "zechariah", "malachi",
  "isaiah", "jeremiah", "baruch", "lamentations", "letter-of-jeremiah", "ezekiel",
  "susanna", "susanna-theodotion", "daniel", "daniel-theodotion", "bel", "bel-theodotion",
]);

const PLATES = {
  law: {
    src: lxxLaw,
    alt: "Alexandrian classical engraving inside a palmette arch showing the Pharos lighthouse and library colonnade behind two blank stone tablets of Sinai, a seven-branched lampstand, and tied papyrus scrolls",
    rubric: "Ὁ Νόμος · The Pentateuch in Alexandria",
    blurb: "Genesis through Deuteronomy as translated in Ptolemaic Alexandria — the Greek Torah quoted throughout the New Testament and the early Church.",
  },
  histories: {
    src: lxxHistories,
    alt: "Byzantine classical engraving inside an acanthus arch showing walled Jerusalem and a colonnaded Temple above a Hellenistic royal diadem, bronze shield, and olive bough",
    rubric: "Τὰ Ἱστορικά · The Histories & Four Books of Maccabees",
    blurb: "Joshua and Judges in Rahlfs’s twin Vaticanus and Alexandrinus texts, Kingdoms, Chronicles, Esdras, Judith, Tobit, Esther, and 1–4 Maccabees.",
  },
  wisdom: {
    src: lxxWisdom,
    alt: "Alexandrian classical engraving inside a rosette arch depicting a seven-stringed Greek kithara lyre beside tied papyrus scrolls, a terracotta oil lamp, and a flowering almond branch before a sunlit colonnade",
    rubric: "Ψαλμοὶ καὶ Σοφία · Psalms, Odes & Wisdom",
    blurb: "The 151 Greek Psalms, the liturgical Odes, Proverbs, Ecclesiastes, Song of Songs, Job, Wisdom of Solomon, Sirach, and the Psalms of Solomon.",
  },
  prophets: {
    src: lxxProphets,
    alt: "Byzantine classical engraving inside a foliate arch showing an unrolled blank scroll on a marble lectern beside a flaming tripod brazier beneath outstretched eagle wings and starry celestial arcs",
    rubric: "Οἱ Προφῆται · The Twelve & Major Prophets",
    blurb: "The Twelve Minor Prophets, Isaiah, the shorter Greek Jeremiah, Baruch, Lamentations, Ezekiel, and both Old Greek and Theodotion texts of Daniel.",
  },
} as const satisfies Record<string, PlateSpec>;

const VIENNA_GENESIS_FIGURE: HistoricalFigureSpec = {
  id: "lxx-vienna-genesis",
  workSlug: "genesis",
  cite: "24.15",
  inColophon: true,
  title: "Vienna Genesis — Rebecca and Eliezer at the Well (ÖNB Cod. theol. gr. 31, fol. 7r, 6th c.)",
  summary: "6th-century Vienna Genesis purple-parchment folio with silver Greek uncials (Gen. 24)",
  caption: "One of the oldest surviving illustrated Greek biblical codices (Syria, 6th century): the Septuagint text of Genesis 24 is penned in silver uncial ink on calfskin dyed Tyrian purple above a continuous painted miniature showing Rebecca drawing water for Abraham’s servant Eliezer and his camels.",
  credit: "Österreichische Nationalbibliothek, Vienna, Cod. theol. gr. 31 (Vienna Genesis), 6th c. · Public domain via Wikimedia Commons.",
  src: histViennaGenesis,
  alt: "Sixth-century purple-parchment manuscript folio from the Vienna Genesis with silver Greek uncial lines above a painted scene of Rebecca offering water to Eliezer and camels",
  kind: "color",
};

const VATICANUS_FIGURE: HistoricalFigureSpec = {
  id: "lxx-codex-vaticanus",
  workSlug: "joshua",
  inColophon: true,
  title: "Codex Vaticanus (Biblioteca Apostolica Vaticana, MS Vat. gr. 1209, 4th c.)",
  summary: "4th-century Codex Vaticanus (B) — the primary manuscript witness behind Rahlfs’s Septuagint",
  caption: "Written in neat three-column Greek biblical majuscule on fine parchment in the mid-fourth century, Codex Vaticanus (siglum B) is one of the great uncial pandects of the Greek Bible and the foundation of Alfred Rahlfs’s Septuagint text.",
  credit: "Biblioteca Apostolica Vaticana, MS Vat. gr. 1209 (Codex Vaticanus, 4th c.) · Public domain via Wikimedia Commons.",
  src: histVaticanus,
  alt: "Fourth-century parchment opening of Codex Vaticanus displaying crisp three-column Greek uncial script without word spaces",
  kind: "color",
};

function resolveSeptuagintSection(_col?: string, slug?: string): "law" | "histories" | "wisdom" | "prophets" | "index" {
  if (slug && LAW.has(slug)) return "law";
  if (slug && HISTORIES.has(slug)) return "histories";
  if (slug && WISDOM.has(slug)) return "wisdom";
  if (slug && PROPHETS.has(slug)) return "prophets";
  return "law";
}

function septuagintPlateForWork(_col?: string, slug?: string): PlateSpec | undefined {
  if (slug && PROPHETS.has(slug)) return PLATES.prophets;
  if (slug && WISDOM.has(slug)) return PLATES.wisdom;
  if (slug && HISTORIES.has(slug)) return PLATES.histories;
  return PLATES.law;
}

function renderSeptuagintDivider(section: string): string {
  const center = section === "prophets"
    ? `<circle cx="120" cy="11" r="5.6" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.86"/>
       <path d="M120 3.8 V18.2 M112.8 11 H127.2" stroke="currentColor" stroke-width="0.95" opacity="0.78"/>
       <circle cx="120" cy="11" r="1.6" fill="currentColor" opacity="0.9"/>`
    : `<path d="M120 4.2 L125.8 11 L120 17.8 L114.2 11 Z" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.86"/>
       <circle cx="120" cy="11" r="1.6" fill="currentColor" opacity="0.9"/>
       <circle cx="105" cy="11" r="1.35" fill="currentColor" opacity="0.54"/>
       <circle cx="135" cy="11" r="1.35" fill="currentColor" opacity="0.54"/>`;
  return `<div class="ms-only ms-divider" aria-hidden="true">
    <svg viewBox="0 0 240 22" width="240" height="22">
      <line x1="8" y1="9.6" x2="96" y2="9.6" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <line x1="24" y1="12.4" x2="96" y2="12.4" stroke="currentColor" stroke-width="0.65" opacity="0.24"/>
      <line x1="144" y1="9.6" x2="232" y2="9.6" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <line x1="144" y1="12.4" x2="216" y2="12.4" stroke="currentColor" stroke-width="0.65" opacity="0.24"/>
      ${center}
    </svg>
  </div>`;
}

function renderSeptuagintTailpiece(workTitle: string): string {
  return `<div class="ms-only ms-tailpiece" aria-hidden="true">
    <svg viewBox="0 0 180 20" width="180" height="20">
      <line x1="12" y1="10" x2="68" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <path d="M90 4.6 L95.4 10 L90 15.4 L84.6 10 Z" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.82"/>
      <circle cx="90" cy="10" r="1.4" fill="currentColor" opacity="0.88"/>
      <line x1="112" y1="10" x2="168" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
    </svg>
    <span class="ms-explicit-label">ΤΕΛΟΣ · ${esc(workTitle)}</span>
  </div>`;
}

const LXX_GROUPS: readonly ContentsGroupSpec[] = [
  { id: "law", title: "The Law · Ὁ Νόμος", section: "law", match: (slug) => LAW.has(slug), plate: PLATES.law },
  { id: "histories", title: "The Histories · Τὰ Ἱστορικά", section: "histories", match: (slug) => HISTORIES.has(slug), plate: PLATES.histories },
  { id: "wisdom", title: "The Poetic & Wisdom Books · Ψαλμοὶ καὶ Σοφία", section: "wisdom", match: (slug) => WISDOM.has(slug), plate: PLATES.wisdom },
  { id: "prophets", title: "The Prophets · Οἱ Προφῆται", section: "prophets", match: (slug) => PROPHETS.has(slug), plate: PLATES.prophets },
];

let cssPromise: Promise<unknown> | undefined;

export const septuagintEdition: EditionVisuals = {
  theme: "septuagint",
  sectionAttr: "realm",
  loadCss: () => (cssPromise ??= import("../manuscript-septuagint.css")),
  resolveSection: resolveSeptuagintSection,
  plateForWork: septuagintPlateForWork,
  plateForCollection: () => PLATES.law,
  groupsForCollection: (col) => (col === "septuagint" ? LXX_GROUPS : undefined),
  figuresForWork: (slug) => {
    if (slug === "genesis") return [VIENNA_GENESIS_FIGURE];
    if (slug === "joshua") return [VATICANUS_FIGURE];
    return [];
  },
  renderDivider: renderSeptuagintDivider,
  renderTailpiece: renderSeptuagintTailpiece,
  decorateText: (textEl) => decorateOpeningInitial(textEl, {
    selector: ".prose:first-of-type, .stanza:first-of-type .l:first-child",
  }),
};
