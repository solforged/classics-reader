// Ibn Khaldūn Muqaddimah manuscript theme — 14th-century Marinid Fez (al-Qarawiyyīn) & Mamluk Cairo
// strictly aniconic tadhhīb geometric illumination, RTL jadwāl ruling, and al-Idrīsī's rotatable world map.
import histIdrisi from "../assets/manuscript/hist/hist-muq-idrisi.webp?url";
import muqAstrolabe from "../assets/manuscript/muq-astrolabe.webp?url";
import muqBalance from "../assets/manuscript/muq-balance.webp?url";
import muqClimes from "../assets/manuscript/muq-climes.webp?url";
import muqShamsa from "../assets/manuscript/muq-shamsa.webp?url";
import muqUmran from "../assets/manuscript/muq-umran.webp?url";
import { esc } from "../render";
import type { EditionVisuals, HistoricalFigureSpec, PlateSpec } from "./types";

const PLATES = {
  shamsa: {
    src: muqShamsa,
    alt: "Monochrome Islamic geometric illumination of a 12-pointed Marinid-Andalusian royal shamsa solar rosette radiating into interlaced girih star polygons and botanical arabesques",
    rubric: "al-Muqaddima · Marinid Royal Library at al-Qarawiyyīn",
    blurb: "Ibn Khaldūn’s 1377 Author’s Preface and Introduction on the merit of history, the craft of historical criticism, and the errors of transmitters.",
    frame: "medallion",
  },
  umran: {
    src: muqUmran,
    alt: "Aniconic Islamic architectural engraving of twin Maghribi horseshoe arches framing a Fez madrasa courtyard, domes, and minarets opposite desert sand dunes and date palms beneath crescent and stars",
    rubric: "Kitāb al-ʿIbar · ʿIlm al-ʿUmrān (Book One)",
    blurb: "The foundations of the new science of human civilization: the preface to Book One and six prefatory discussions on society, the Seven Climes, climate, sustenance, and prophecy.",
  },
  climes: {
    src: muqClimes,
    alt: "Monochrome engraved circular world-map diagram encircled by an ocean wave ring, crossed by seven clime arcs, stylized mountain ranges, rivers, and corner compass rosettes",
    rubric: "Al-Aqālīm al-Sabʿa · The Inhabited Earth & Seven Climes",
  },
  balance: {
    src: muqBalance,
    alt: "Monochrome Islamic geometric and botanical plate showing an interlaced eight-pointed star framing a brass balance scale in equilibrium flanked by olive branches, palm fronds, and wheat sheaves",
    rubric: "Book One · Air, Sustenance & Human Temperament",
  },
  astrolabe: {
    src: muqAstrolabe,
    alt: "Monochrome scientific manuscript engraving of an ornate Maghribi-Andalusian brass planispheric astrolabe with pierced star-pointer rete flanked by eight-pointed stars and crescent moons",
    rubric: "Sixth Discussion · Perception of the Unseen, Dreams & Revelation",
  },
} as const satisfies Record<string, PlateSpec>;

const IDRISI_MAP_FIGURE: HistoricalFigureSpec = {
  id: "muq-idrisi-world-map",
  workSlug: "discussion-2",
  cite: "19",
  inColophon: true,
  title: "Al-Idrīsī’s Circular World Map (Nuzhat al-mushtāq, Bodleian MS. Pococke 375)",
  summary: "Al-Idrīsī’s circular world map of the Seven Climes (MS. Pococke 375, Cairo 1456)",
  caption: "Immediately following Muq. 1.2.19 (“let us draw the picture of the geography as the author of the Book of Roger drew it”), manuscripts of the Muqaddimah reproduce al-Idrīsī’s 1154 circular map. True to medieval Islamic cartography, South sits at the top (showing the Mountains of the Moon and sources of the Nile above the Mediterranean and Maghrib); use the button to rotate North-Up.",
  credit: "Copied in Cairo (1456) by ʿAlī ibn Ḥasan al-Ḥūfī al-Qāsimī, Bodleian Library, Oxford, MS. Pococke 375, fols. 3v–4r · Public domain via Wikimedia Commons.",
  src: histIdrisi,
  alt: "Al-Idrisi's illuminated circular world map from Bodleian MS Pococke 375 in lapis blue, gold, and red clime arcs, oriented south-up",
  kind: "color",
  rotatable: {
    initialLabel: "Rotate North-Up",
    rotatedLabel: "Restore South-Up (original)",
  },
};

function resolveMuqaddimahSection(col?: string, slug?: string): "history" | "climes" | "spirit" | "index" {
  if (slug === "discussion-1" || slug === "discussion-2" || slug === "discussion-3") return "climes";
  if (slug === "discussion-4" || slug === "discussion-5" || slug === "discussion-6") return "spirit";
  if (slug === "preface" || slug === "introduction" || slug === "book-one" || col === "muqaddimah") return "history";
  return "index";
}

function muqaddimahPlateForWork(_col?: string, slug?: string): PlateSpec | undefined {
  if (slug === "preface" || slug === "introduction") return PLATES.shamsa;
  if (slug === "book-one" || slug === "discussion-1") return PLATES.umran;
  if (slug === "discussion-2" || slug === "discussion-3") return PLATES.climes;
  if (slug === "discussion-4" || slug === "discussion-5") return PLATES.balance;
  if (slug === "discussion-6") return PLATES.astrolabe;
  return undefined;
}

/** Eight-pointed Maghribi rubʿ al-ḥizb geometric divider (strictly aniconic). */
function renderMuqaddimahDivider(section: string): string {
  const star = section === "climes"
    ? `<circle cx="120" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="1" opacity="0.86"/>
       <rect x="116" y="7" width="8" height="8" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.72"/>
       <rect x="116" y="7" width="8" height="8" transform="rotate(45 120 11)" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.72"/>
       <circle cx="120" cy="11" r="1.4" fill="currentColor" opacity="0.9"/>`
    : `<rect x="115.2" y="6.2" width="9.6" height="9.6" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.88"/>
       <rect x="115.2" y="6.2" width="9.6" height="9.6" transform="rotate(45 120 11)" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.88"/>
       <circle cx="120" cy="11" r="1.6" fill="currentColor" opacity="0.9"/>`;
  return `<div class="ms-only ms-divider" aria-hidden="true">
    <svg viewBox="0 0 240 22" width="240" height="22">
      <line x1="8" y1="9.6" x2="94" y2="9.6" stroke="currentColor" stroke-width="0.8" opacity="0.38"/>
      <line x1="22" y1="12.4" x2="94" y2="12.4" stroke="currentColor" stroke-width="0.7" opacity="0.25"/>
      <line x1="146" y1="9.6" x2="232" y2="9.6" stroke="currentColor" stroke-width="0.8" opacity="0.38"/>
      <line x1="146" y1="12.4" x2="218" y2="12.4" stroke="currentColor" stroke-width="0.7" opacity="0.25"/>
      <rect x="102.5" y="9.2" width="3.6" height="3.6" transform="rotate(45 104.3 11)" fill="currentColor" opacity="0.56"/>
      <rect x="133.9" y="9.2" width="3.6" height="3.6" transform="rotate(45 135.7 11)" fill="currentColor" opacity="0.56"/>
      ${star}
    </svg>
  </div>`;
}

function renderMuqaddimahTailpiece(workTitle: string): string {
  return `<div class="ms-only ms-tailpiece" aria-hidden="true">
    <svg viewBox="0 0 200 22" width="200" height="22">
      <line x1="14" y1="11" x2="76" y2="11" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <rect x="95.5" y="6.5" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1" opacity="0.82"/>
      <rect x="95.5" y="6.5" width="9" height="9" transform="rotate(45 100 11)" fill="none" stroke="currentColor" stroke-width="1" opacity="0.82"/>
      <circle cx="100" cy="11" r="1.5" fill="currentColor" opacity="0.88"/>
      <line x1="124" y1="11" x2="186" y2="11" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
    </svg>
    <span class="ms-explicit-label" lang="ar" dir="rtl">❖ ${esc(workTitle)} ❖</span>
  </div>`;
}

let cssPromise: Promise<unknown> | undefined;

export const muqaddimahEdition: EditionVisuals = {
  theme: "muqaddimah",
  sectionAttr: "realm",
  loadCss: () => (cssPromise ??= import("../manuscript-muqaddimah.css")),
  resolveSection: resolveMuqaddimahSection,
  plateForWork: muqaddimahPlateForWork,
  plateForCollection: (col) => (col === "muqaddimah" ? PLATES.shamsa : undefined),
  groupsForCollection: (col) => (col === "muqaddimah"
    ? [
        {
          id: "preface-intro",
          title: "Preface & Introduction",
          section: "history",
          match: (slug) => slug === "preface" || slug === "introduction",
          plate: PLATES.shamsa,
        },
        {
          id: "book-one",
          title: "Book One · Human Civilization",
          section: "climes",
          match: (slug) => slug !== "preface" && slug !== "introduction",
          plate: PLATES.umran,
        },
      ]
    : undefined),
  figuresForWork: (slug) => (slug === "discussion-2" ? [IDRISI_MAP_FIGURE] : []),
  renderDivider: renderMuqaddimahDivider,
  renderTailpiece: renderMuqaddimahTailpiece,
};
