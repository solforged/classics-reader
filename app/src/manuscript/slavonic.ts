// Codex Marianus (Old Church Slavonic) Manuscript Mode — Early Slavonic Glagolitic–Cyrillic
// Gospel book (c. 1000): cinnabar kinovar vermilion, malachite & Byzantine lapis realms,
// braided Slavonic pletenka interlace plates, Monomakh kinovar drop caps, and two public-domain
// historical manuscript folios (Codex Marianus fol. 36r & Ostromir Gospels).
import histMarianus from "../assets/manuscript/hist/hist-ocs-marianus.webp?url";
import histOstromir from "../assets/manuscript/hist/hist-ocs-ostromir.webp?url";
import ocsEvangelists from "../assets/manuscript/ocs-evangelists.webp?url";
import ocsGospels from "../assets/manuscript/ocs-gospels.webp?url";
import { esc } from "../render";
import { decorateOpeningInitial } from "./helpers";
import type { EditionVisuals, HistoricalFigureSpec, PlateSpec } from "./types";

const PLATES = {
  gospels: {
    src: ocsGospels,
    alt: "Early Slavonic engraving framed in braided pletenka knotwork depicting a Byzantine-Slavonic cross rising above an open Gospel codex flanked by two heraldic peacocks amid interlaced foliage",
    rubric: "Codex Marianus · Old Church Slavonic Four Gospels",
    blurb: "The Gospels of Matthew, Mark, Luke, and John from the Glagolitic Codex Marianus (c. 1000), transcribed into early Cyrillic in Vatroslav Jagić’s edition beside the King James Version.",
  },
  evangelists: {
    src: ocsEvangelists,
    alt: "Early Slavonic braided pletenka arched engraving showing a draped lectern with an open Gospel book beneath a hanging sanctuary lampada and cross, flanked by cypresses and waves of the Sea of Galilee",
    rubric: "Лука и Їѡаннъ · Luke & John in Codex Marianus",
    blurb: "The complete Gospel of Luke and the Gospel of John from John the Baptist’s witness to the risen Christ by the Sea of Tiberias.",
  },
} as const satisfies Record<string, PlateSpec>;

const MARIANUS_FOLIO_FIGURE: HistoricalFigureSpec = {
  id: "ocs-codex-marianus-36r",
  workSlug: "mark",
  inColophon: true,
  title: "Codex Marianus — Glagolitic Gospel Folio (Russian State Library, MS Grig. 6, fol. 36r, c. 1000)",
  summary: "Original c. 1000 Glagolitic leaf of the Codex Marianus (fol. 36r) — the manuscript behind this text",
  caption: "Discovered in 1845 by Viktor Grigorovich at the Skete of the Virgin Mary (hence ‘Marianus’) on Mount Athos: this parchment folio displays the rounded Old Church Slavonic Glagolitic script of about the year 1000, which Vatroslav Jagić transcribed into early Cyrillic in 1883.",
  credit: "Russian State Library, Moscow, MS Grig. 6 (Codex Marianus), fol. 36r (c. 1000) · Public domain via Wikimedia Commons.",
  src: histMarianus,
  alt: "Eleventh-century parchment folio from Codex Marianus written in rounded Glagolitic script with rubricated initial marks",
  kind: "color",
};

const OSTROMIR_FIGURE: HistoricalFigureSpec = {
  id: "ocs-ostromir-gospels",
  workSlug: "luke",
  inColophon: true,
  title: "Ostromir Gospels — Illuminated Slavonic Gospel Leaf (National Library of Russia, 1056–1057)",
  summary: "1056–1057 Ostromir Gospels — earliest dated East Slavic illuminated Cyrillic Gospel book",
  caption: "Copied by Deacon Gregory for Posadnik Ostromir of Novgorod (1056–1057), the Ostromir Gospels is the oldest dated manuscript in East Slavic Cyrillic bookhand (ustav), showcasing the rich cinnabar kinovar, gold leaf, and Byzantine-Slavonic enamel ornament that shaped Slavonic Gospel codices.",
  credit: "National Library of Russia, St. Petersburg, MS F.p.I.5 (Ostromir Gospels, 1056–1057) · Public domain via Wikimedia Commons.",
  src: histOstromir,
  alt: "Illuminated eleventh-century Cyrillic manuscript page from the Ostromir Gospels with ornate gold, crimson, and lapis headpiece and large decorated initial",
  kind: "color",
};

function resolveSlavonicSection(_col?: string, slug?: string): "synoptic" | "johannine" {
  if (slug === "luke" || slug === "john") return "johannine";
  return "synoptic";
}

function slavonicPlateForWork(_col?: string, slug?: string): PlateSpec | undefined {
  if (slug === "luke" || slug === "john") return PLATES.evangelists;
  return PLATES.gospels;
}

/** Braided Slavonic pletenka diamond & cross divider. */
function renderSlavonicDivider(section: string): string {
  const center = section === "johannine"
    ? `<path d="M120 3.2 V18.8 M113.2 8.2 H126.8 M115.6 15.2 L124.4 12.8" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" opacity="0.88"/>
       <circle cx="120" cy="8.2" r="1.4" fill="currentColor" opacity="0.9"/>`
    : `<rect x="115.2" y="6.2" width="9.6" height="9.6" transform="rotate(45 120 11)" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.88"/>
       <rect x="106.4" y="8" width="6" height="6" transform="rotate(45 109.4 11)" fill="none" stroke="currentColor" stroke-width="0.95" opacity="0.64"/>
       <rect x="127.6" y="8" width="6" height="6" transform="rotate(45 130.6 11)" fill="none" stroke="currentColor" stroke-width="0.95" opacity="0.64"/>
       <circle cx="120" cy="11" r="1.7" fill="currentColor" opacity="0.92"/>`;
  return `<div class="ms-only ms-divider" aria-hidden="true">
    <svg viewBox="0 0 240 22" width="240" height="22">
      <line x1="8" y1="9.6" x2="94" y2="9.6" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <line x1="22" y1="12.4" x2="94" y2="12.4" stroke="currentColor" stroke-width="0.65" opacity="0.24"/>
      <line x1="146" y1="9.6" x2="232" y2="9.6" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <line x1="146" y1="12.4" x2="218" y2="12.4" stroke="currentColor" stroke-width="0.65" opacity="0.24"/>
      ${center}
    </svg>
  </div>`;
}

function renderSlavonicTailpiece(workTitle: string): string {
  return `<div class="ms-only ms-tailpiece" aria-hidden="true">
    <svg viewBox="0 0 180 20" width="180" height="20">
      <line x1="12" y1="10" x2="68" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
      <rect x="86" y="6" width="8" height="8" transform="rotate(45 90 10)" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.84"/>
      <circle cx="90" cy="10" r="1.5" fill="currentColor" opacity="0.9"/>
      <line x1="112" y1="10" x2="168" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>
    </svg>
    <span class="ms-explicit-label"><span lang="cu">КОНЬЦЬ</span> · ${esc(workTitle)}</span>
  </div>`;
}

let cssPromise: Promise<unknown> | undefined;

export const slavonicEdition: EditionVisuals = {
  theme: "slavonic",
  sectionAttr: "realm",
  loadCss: () => (cssPromise ??= import("../manuscript-slavonic.css")),
  resolveSection: resolveSlavonicSection,
  plateForWork: slavonicPlateForWork,
  plateForCollection: () => PLATES.gospels,
  figuresForWork: (slug) => {
    if (slug === "mark") return [MARIANUS_FOLIO_FIGURE];
    if (slug === "luke") return [OSTROMIR_FIGURE];
    return [];
  },
  renderDivider: renderSlavonicDivider,
  renderTailpiece: renderSlavonicTailpiece,
  decorateText: (textEl) => decorateOpeningInitial(textEl, {
    selector: ".prose:first-of-type, .stanza:first-of-type .l:first-child",
  }),
};
