// Gothic Bible Manuscript Mode — 6th-century Ostrogothic Codex Argenteus (silver & gold ink
// on Tyrian purple-dyed parchment for the Gospels) and Bobbio Ambrosian Palimpsests (Epistles),
// with Ravenna canon-table arcade engraving, script-toggle-safe opening incipit framing, and
// two public-domain Codex Argenteus folios from Uppsala University Library.
import histArgenteusJohn from "../assets/manuscript/hist/hist-got-argenteus-john.webp?url";
import histArgenteusMark from "../assets/manuscript/hist/hist-got-argenteus-mark.webp?url";
import gotArgenteus from "../assets/manuscript/got-argenteus.webp?url";
import gotEpistles from "../assets/manuscript/got-epistles.webp?url";
import { esc } from "../render";
import { decorateOpeningWord } from "./helpers";
import type { EditionVisuals, HistoricalFigureSpec, PlateSpec } from "./types";

const GOSPELS = new Set(["matthew", "mark", "luke", "john"]);

const PLATES = {
  argenteus: {
    src: gotArgenteus,
    alt: "Late-antique Ravenna triple-arch canon-table engraving with four fluted and spiral columns framing a jeweled cross above an open Gospel codex and twin peacocks beside chalices",
    rubric: "Codex Argenteus · The Silver Bible of Ravenna",
    blurb: "What survives of Bishop Wulfila’s fourth-century Gothic Gospels, copied in sixth-century Ostrogothic Italy in silver and gold ink on calfskin dyed Tyrian purple.",
  },
  epistles: {
    src: gotEpistles,
    alt: "Early-medieval monastic engraving inside a Lombardic braided-knotwork arch showing a stone scriptorium desk with an unrolled parchment palimpsest, scraping knife, quill pen, inkhorn, and tied epistle scrolls",
    rubric: "Codices Ambrosiani · The Bobbio Palimpsests",
    blurb: "Paul’s Epistles in Wulfila’s Gothic, recovered from undertexts scraped and overwritten in Latin at the monastery of Bobbio in northern Italy.",
  },
} as const satisfies Record<string, PlateSpec>;

const ARGENTEUS_MARK_FIGURE: HistoricalFigureSpec = {
  id: "got-argenteus-mark",
  workSlug: "mark",
  cite: "3.26",
  inColophon: true,
  title: "Codex Argenteus — Mark 3:26–32 (Uppsala University Library, MS DG 1, fol. 16v, 6th c.)",
  summary: "6th-century Codex Argenteus leaf (Mark 3:26–32) in silver & gold Gothic script on purple parchment",
  caption: "A folio of the Silver Bible written in Ravenna around 520 CE under Ostrogothic rule: Wulfila’s Gothic text of Mark 3:26–32 gleams in silver ink (with gold ink opening lines and sacred abbreviations) on purple-dyed vellum above the signature four-arch silver Eusebian canon arcade at the foot of the page.",
  credit: "Uppsala University Library, MS DG 1 (Codex Argenteus), fol. 16v (6th c.) · Public domain via Wikimedia Commons.",
  src: histArgenteusMark,
  alt: "Sixth-century purple-dyed parchment leaf from Codex Argenteus written in silver and gold Gothic uncial letters above a four-arch architectural arcade",
  kind: "color",
};

const ARGENTEUS_JOHN_FIGURE: HistoricalFigureSpec = {
  id: "got-argenteus-john",
  workSlug: "john",
  cite: "12.37",
  inColophon: true,
  title: "Codex Argenteus — John 12:37–43 (Uppsala University Library, MS DG 1, 6th c.)",
  summary: "Codex Argenteus purple-vellum leaf preserving John 12:37–43 in silver uncials",
  caption: "An opening of John 12 in the Codex Argenteus showing how Gothic scribes ruled single-column pages of imperial luxury, setting section openings in gold and the body of the Gospel in metallic silver over rich Tyrian purple.",
  credit: "Uppsala University Library, MS DG 1 (Codex Argenteus, 6th c.) · CC0 / Public domain via Wikimedia Commons.",
  src: histArgenteusJohn,
  alt: "Deep purple parchment leaf from the Codex Argenteus with shimmering silver Gothic letters and gilded section marks",
  kind: "color",
};

function resolveGothicSection(col?: string, slug?: string): "argenteus" | "palimpsest" {
  if (col === "epistles" || (slug && !GOSPELS.has(slug) && slug !== "gospels")) return "palimpsest";
  return "argenteus";
}

function gothicPlateForWork(col?: string, slug?: string): PlateSpec | undefined {
  return resolveGothicSection(col, slug) === "palimpsest" ? PLATES.epistles : PLATES.argenteus;
}

/** Ravenna arcade & cross divider echoing the silver canon tables of Codex Argenteus. */
function renderGothicDivider(section: string): string {
  const center = section === "argenteus"
    ? `<path d="M108 17 V10 A12 12 0 0 1 132 10 V17" fill="none" stroke="currentColor" stroke-width="1" opacity="0.72"/>
       <path d="M120 5.5 V16.5 M114.5 11 H125.5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" opacity="0.9"/>
       <circle cx="120" cy="11" r="1.5" fill="currentColor" opacity="0.92"/>`
    : `<rect x="115.8" y="6.8" width="8.4" height="8.4" transform="rotate(45 120 11)" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.82"/>
       <circle cx="120" cy="11" r="1.5" fill="currentColor" opacity="0.88"/>`;
  return `<div class="ms-only ms-divider" aria-hidden="true">
    <svg viewBox="0 0 240 22" width="240" height="22">
      <line x1="8" y1="9.8" x2="96" y2="9.8" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <line x1="24" y1="12.4" x2="96" y2="12.4" stroke="currentColor" stroke-width="0.65" opacity="0.24"/>
      <line x1="144" y1="9.8" x2="232" y2="9.8" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <line x1="144" y1="12.4" x2="216" y2="12.4" stroke="currentColor" stroke-width="0.65" opacity="0.24"/>
      ${center}
    </svg>
  </div>`;
}

function renderGothicTailpiece(workTitle: string): string {
  return `<div class="ms-only ms-tailpiece" aria-hidden="true">
    <svg viewBox="0 0 180 20" width="180" height="20">
      <line x1="12" y1="10" x2="68" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <path d="M90 4.5 V15.5 M84.5 10 H95.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" opacity="0.84"/>
      <circle cx="90" cy="10" r="1.5" fill="currentColor" opacity="0.9"/>
      <line x1="112" y1="10" x2="168" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
    </svg>
    <span class="ms-explicit-label">USTAUH · ${esc(workTitle)}</span>
  </div>`;
}

let cssPromise: Promise<unknown> | undefined;

export const gothicEdition: EditionVisuals = {
  theme: "gothic",
  sectionAttr: "realm",
  loadCss: () => (cssPromise ??= import("../manuscript-gothic.css")),
  resolveSection: resolveGothicSection,
  plateForWork: gothicPlateForWork,
  plateForCollection: (col) => gothicPlateForWork(col, col),
  figuresForWork: (slug) => {
    if (slug === "mark") return [ARGENTEUS_MARK_FIGURE];
    if (slug === "john") return [ARGENTEUS_JOHN_FIGURE];
    return [];
  },
  renderDivider: renderGothicDivider,
  renderTailpiece: renderGothicTailpiece,
  // Frame the opening word token without splitting its Text node so toggling Latin <-> Gothic script stays intact.
  decorateText: (textEl) => decorateOpeningWord(textEl, {
    selector: ".prose:first-of-type, .stanza:first-of-type .l:first-child",
  }),
};
