// Edition Manuscript Mode: tasteful historical bookcraft presentations for selected editions (Dante Trecento codex,
// Sanskrit tāḍapatra / pothī palm-leaf & woodblock plates), always one click away from clean Critical Edition.
import gitaAshvattha from "./assets/manuscript/gita-ashvattha.webp?url";
import gitaKurukshetra from "./assets/manuscript/gita-kurukshetra.webp?url";
import gitaVishvarupa from "./assets/manuscript/gita-vishvarupa.webp?url";
import infernoWoodcut from "./assets/manuscript/inferno.webp?url";
import paradisoWoodcut from "./assets/manuscript/paradiso.webp?url";
import purgatorioWoodcut from "./assets/manuscript/purgatorio.webp?url";
import rvAgni from "./assets/manuscript/rv-agni.webp?url";
import rvDawn from "./assets/manuscript/rv-dawn.webp?url";
import rvIndra from "./assets/manuscript/rv-indra.webp?url";
import rvSoma from "./assets/manuscript/rv-soma.webp?url";
import upChandogya from "./assets/manuscript/up-chandogya.webp?url";
import upKatha from "./assets/manuscript/up-katha.webp?url";
import upMundaka from "./assets/manuscript/up-mundaka.webp?url";
import { esc } from "./render";
import { getManuscriptEnabled, setManuscriptEnabled } from "./state";

type ManuscriptTheme = "dante" | "sanskrit";

interface PlateSpec {
  src: string;
  alt: string;
  rubric: string;
  blurb?: string;
}

interface EditionVisuals {
  theme: ManuscriptTheme;
  /** HTML data-* attribute used for section-level pigment shifts ("cantica" for Dante, "realm" for Sanskrit). */
  sectionAttr: "cantica" | "realm";
  /** Singular unit name shown in Reader Contents section headers (e.g. "canto", "chapter", "book"). */
  unitLabel: string;
  loadCss: () => Promise<unknown>;
  resolveSection: (collectionId?: string, workSlug?: string) => string;
  plateForWork: (collectionId?: string, workSlug?: string) => PlateSpec | undefined;
  plateForCollection: (collectionId: string) => PlateSpec | undefined;
  renderDivider: (section: string) => string;
  renderTailpiece: (workTitle: string) => string;
  decorateText?: (textEl: HTMLElement) => void;
}

// ---------------------------------------------------------------------------------------------------------------
// Dante (Trecento manuscript & 1491 Venetian woodcuts)

const DANTE_PLATES: Readonly<Record<"inferno" | "purgatorio" | "paradiso", PlateSpec>> = {
  inferno: {
    src: infernoWoodcut,
    alt: "Venetian-style woodcut of Dante at the edge of the dark forest facing the leopard, lion, and she-wolf before the flaming gate",
    rubric: "Cantica Prima · Inferno",
  },
  purgatorio: {
    src: purgatorioWoodcut,
    alt: "Venetian-style woodcut of the seven-terraced mountain of Purgatory rising from the sea beneath four bright stars",
    rubric: "Cantica Seconda · Purgatorio",
  },
  paradiso: {
    src: paradisoWoodcut,
    alt: "Venetian-style woodcut of the concentric celestial spheres encircling the radiant mystic white rose",
    rubric: "Cantica Terza · Paradiso",
  },
};

function normalizeCantica(id?: string): "inferno" | "purgatorio" | "paradiso" | "index" {
  if (id === "inferno" || id === "purgatorio" || id === "paradiso") return id;
  return "index";
}

function renderDanteDivider(key: string): string {
  const center = key === "purgatorio"
    ? `<path d="M120 3 L122.4 8.6 L128 11 L122.4 13.4 L120 19 L117.6 13.4 L112 11 L117.6 8.6 Z" fill="currentColor" opacity="0.82"/>
       <circle cx="102" cy="11" r="1.4" fill="currentColor" opacity="0.55"/>
       <circle cx="138" cy="11" r="1.4" fill="currentColor" opacity="0.55"/>`
    : key === "paradiso"
      ? `<circle cx="120" cy="11" r="5.2" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.82"/>
         <circle cx="120" cy="11" r="1.7" fill="currentColor" opacity="0.85"/>
         <path d="M120 3.2 V5.6 M120 16.4 V18.8 M112.2 11 H114.6 M125.4 11 H127.8" stroke="currentColor" stroke-width="1" opacity="0.72"/>
         <circle cx="103" cy="11" r="1.3" fill="currentColor" opacity="0.55"/>
         <circle cx="137" cy="11" r="1.3" fill="currentColor" opacity="0.55"/>`
      : `<path d="M120 5 L125.5 11 L120 17 L114.5 11 Z" fill="none" stroke="currentColor" stroke-width="1.15" opacity="0.82"/>
         <circle cx="120" cy="11" r="1.7" fill="currentColor" opacity="0.85"/>
         <path d="M103 11 Q107 7.5 111 11 Q107 14.5 103 11 Z M129 11 Q133 7.5 137 11 Q133 14.5 129 11 Z" fill="currentColor" opacity="0.45"/>`;
  return `<div class="ms-only ms-divider" aria-hidden="true">
    <svg viewBox="0 0 240 22" width="240" height="22">
      <line x1="8" y1="11" x2="94" y2="11" stroke="currentColor" stroke-width="0.9" opacity="0.38"/>
      <line x1="146" y1="11" x2="232" y2="11" stroke="currentColor" stroke-width="0.9" opacity="0.38"/>
      ${center}
    </svg>
  </div>`;
}

function renderDanteTailpiece(workTitle: string): string {
  return `<div class="ms-only ms-tailpiece" aria-hidden="true">
    <svg viewBox="0 0 180 20" width="180" height="20">
      <line x1="14" y1="10" x2="66" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.35"/>
      <path d="M90 4.5 L94.5 10 L90 15.5 L85.5 10 Z" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.72"/>
      <circle cx="90" cy="10" r="1.4" fill="currentColor" opacity="0.8"/>
      <circle cx="76" cy="10" r="1.2" fill="currentColor" opacity="0.48"/>
      <circle cx="104" cy="10" r="1.2" fill="currentColor" opacity="0.48"/>
      <line x1="114" y1="10" x2="166" y2="10" stroke="currentColor" stroke-width="0.85" opacity="0.35"/>
    </svg>
    <span class="ms-explicit-label">Explicit ${esc(workTitle)}</span>
  </div>`;
}

// Minified single-line SVG (no whitespace text nodes inside `.w` so readOriginalText stays exact).
const FILIGREE_SVG = '<svg class="ms-only ms-init-filigree" viewBox="0 0 18 80" aria-hidden="true">'
  + '<path d="M16 14 C9 14, 11 4, 5 6 C2 7, 3 12, 7 11 M16 22 C7 23, 6 32, 12 35 C7 38, 8 48, 16 49 M16 56 C9 58, 11 68, 6 73 C4 75, 7 78, 10 75" fill="none" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" opacity="0.6"/>'
  + '<circle cx="5" cy="18" r="1.2" fill="currentColor" opacity="0.48"/>'
  + '<circle cx="7" cy="42" r="1.2" fill="currentColor" opacity="0.48"/>'
  + '<circle cx="9" cy="64" r="1.15" fill="currentColor" opacity="0.44"/>'
  + "</svg>";

/**
 * Decorates the very first letter of row ord=0 inside its `.w` token so it renders as a Trecento fleuronné
 * drop-cap in Dante Manuscript mode while remaining a single plain word token for clicks and Critical mode.
 */
function decorateDanteDropCap(textEl: HTMLElement): void {
  const firstLine = textEl.querySelector<HTMLElement>('.row[data-ord="0"] .col.source .stanza:first-child .l:first-child');
  if (!firstLine || firstLine.querySelector(".ms-init")) return;

  const firstWord = firstLine.querySelector<HTMLElement>(".w");
  if (!firstWord) return;

  const prev = firstWord.previousSibling;
  if (prev && prev.nodeType === Node.TEXT_NODE && prev.textContent && /[«“‘"']/.test(prev.textContent)) {
    const qSpan = document.createElement("span");
    qSpan.className = "ms-init-punct";
    qSpan.textContent = prev.textContent;
    prev.parentNode?.replaceChild(qSpan, prev);
  }

  const walker = document.createTreeWalker(firstWord, NodeFilter.SHOW_TEXT);
  const firstText = walker.nextNode() as Text | null;
  if (!firstText || !firstText.data.length) return;

  const chars = [...firstText.data];
  const initial = chars[0]!;
  const rest = chars.slice(1).join("");

  const wrap = document.createElement("span");
  wrap.className = "ms-init";
  wrap.innerHTML = `<span class="ms-init-box"><span class="ms-init-letter">${esc(initial)}</span></span>${FILIGREE_SVG}`;

  firstText.data = rest;
  firstText.parentNode?.insertBefore(wrap, firstText);
}

// ---------------------------------------------------------------------------------------------------------------
// Sanskrit (Indic tāḍapatra palm-leaf & classical woodblock plates: Rigveda & Bhagavadgītā)

const RV_PLATES: Readonly<Record<"agni" | "indra" | "soma" | "dawn", PlateSpec>> = {
  agni: {
    src: rvAgni,
    alt: "Monochrome Indian woodblock engraving of a tiered Vedic brick fire altar with rising sacred flames, ritual ladles, and lotus buds under a crescent moon",
    rubric: "Ṛgveda · Agni & the Sacred Fire",
    blurb: "Opens with Madhucchandas’s invocation of Agni (1.1), the Indra–Vṛtra battle (1.32), the Dawn hymns to Uṣas (1.113), and Dīrghatamas’s cosmic riddle hymn (1.164).",
  },
  indra: {
    src: rvIndra,
    alt: "Monochrome Indian woodblock engraving of Indra's radiant diamond vajra above parted mountain peaks and flowing Vedic rivers entering lotus waves",
    rubric: "Ṛgveda · The Family Books (Maṇḍalas II–VII)",
    blurb: "The oldest core of the Rigveda, preserved by six priestly lineages—Gṛtsamada, Viśvāmitra, Vāmadeva, Atri, Bharadvāja, and Vasiṣṭha—from the Gāyatrī (3.62.10) to Varuṇa’s prayers (7.86).",
  },
  soma: {
    src: rvSoma,
    alt: "Monochrome Indian woodblock engraving of mountain Soma stalks and pressing stones pouring a braided stream into a carved lotus vat beneath moon and stars",
    rubric: "Ṛgveda · Maṇḍala IX · Soma Pavamāna",
    blurb: "One hundred and fourteen hymns consecrated wholly to Soma Pavamāna, pressed on stones and clarifying through the woollen filter into the wooden vats of the sacrifice.",
  },
  dawn: {
    src: rvDawn,
    alt: "Monochrome Indian woodblock engraving of a twelve-spoked solar wheel rising over primordial cosmic waters and blooming lotuses",
    rubric: "Ṛgveda · Maṇḍala X · Dawn & Cosmogony",
    blurb: "The later hymns of dialogue, lyric, and cosmological speculation—Yama and Yamī (10.10), the Gambler’s Lament (10.34), Puruṣasūkta (10.90), and Nāsadīya (10.129).",
  },
};

const GITA_PLATES: Readonly<Record<"kurukshetra" | "vishvarupa" | "ashvattha", PlateSpec>> = {
  kurukshetra: {
    src: gitaKurukshetra,
    alt: "Monochrome Indian woodblock engraving of a classical war chariot with spoked wheel, pennant, unstrung bow, and conch shell resting on the plain of Kurukṣetra",
    rubric: "Chapters 1–6 · Kurukṣetra & Karma Yoga",
    blurb: "Eighteen chapters of dialogue between Arjuna and Krishna on the field of Kurukṣetra, in Devanagari and IAST alongside Annie Besant’s English.",
  },
  vishvarupa: {
    src: gitaVishvarupa,
    alt: "Monochrome Indian woodblock engraving of a symmetrical cosmic lotus wheel surrounded by sun, crescent moon, mountains, rivers, and radiating beams",
    rubric: "Chapters 7–12 · Bhakti & the Cosmic Form",
  },
  ashvattha: {
    src: gitaAshvattha,
    alt: "Monochrome Indian woodblock engraving of the inverted cosmic Aśvattha banyan tree with roots rising into clouds and leafy branches descending over a lotus pond",
    rubric: "Chapters 13–18 · Field, Qualities & Renunciation",
  },
};

const UPANISHAD_PLATES: Readonly<Record<"katha" | "mundaka" | "chandogya", PlateSpec>> = {
  katha: {
    src: upKatha,
    alt: "Monochrome Indian woodblock engraving of a tiered Vedic brick fire altar with three calm flames on a pillared terrace beside a spoked chariot wheel under Himalayan ridges and a crescent moon",
    rubric: "Verse Upaniṣads · Kena, Kaṭha & Muṇḍaka",
    blurb: "Three concise verse Upaniṣads—from Kena’s inquiry into what impels the mind, to Naciketas before Yama in the Kaṭha, and the two birds on one tree in the Muṇḍaka.",
  },
  mundaka: {
    src: upMundaka,
    alt: "Monochrome Indian woodblock engraving of two birds perched on a sacred pīpal tree—one tasting fruit, one watching in stillness—above a bow, arrow, and lotus pond",
    rubric: "Upaniṣad · Higher & Lower Knowledge",
  },
  chandogya: {
    src: upChandogya,
    alt: "Monochrome Indian woodblock engraving of an ancient banyan tree with aerial roots on a riverbank, a split fig on a lotus leaf revealing tiny seeds, and winding rivers flowing into ocean waves",
    rubric: "Sāmaveda · Chāndogya Upaniṣad (Prapāṭhakas I–VIII)",
    blurb: "Complete across all eight Prapāṭhakas: Oṃ and the Udgītha, Śāṇḍilya’s Vidyā, Satyakāma Jābāla, Uddālaka Āruṇi’s ‘Tat tvam asi’, and Indra with Prajāpati.",
  },
};

function upanishadRealm(col?: string, slug?: string): "agni" | "dawn" | "soma" | "index" {
  if (col === "chandogya" || slug?.startsWith("chandogya-")) return "soma";
  if (slug === "kena" || slug === "mundaka") return "dawn";
  if (col === "verse-upanishads" || slug === "katha") return "agni";
  return "index";
}

function rigvedaRealm(id?: string): "agni" | "indra" | "soma" | "dawn" | "index" {
  const m = /^mandala-(\d+)$/.exec(id ?? "");
  if (!m) return "index";
  const n = Number(m[1]);
  if (n === 1 || n === 8) return "agni";
  if (n >= 2 && n <= 7) return "indra";
  if (n === 9) return "soma";
  if (n === 10) return "dawn";
  return "index";
}

function gitaRealm(workSlug?: string): "kurukshetra" | "vishvarupa" | "ashvattha" | "index" {
  const m = /^bhagavad-gita-(\d+)$/.exec(workSlug ?? "");
  if (!m) return "index";
  const ch = Number(m[1]);
  if (ch <= 6) return "kurukshetra";
  if (ch <= 12) return "vishvarupa";
  return "ashvattha";
}

/** Lotus / cakra folio divider for Sanskrit editions (no European drop-caps). */
function renderSanskritDivider(realm: string): string {
  const motif = realm === "dawn" || realm === "vishvarupa"
    ? `<circle cx="120" cy="11" r="5.8" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.85"/>
       <circle cx="120" cy="11" r="1.8" fill="currentColor" opacity="0.88"/>
       <path d="M120 2.6 V5.2 M120 16.8 V19.4 M111.6 11 H114.2 M125.8 11 H128.4 M114.1 5.1 L115.9 6.9 M124.1 15.1 L125.9 16.9 M125.9 5.1 L124.1 6.9 M115.9 15.1 L114.1 16.9" stroke="currentColor" stroke-width="0.95" opacity="0.72"/>`
    : `<path d="M120 3.5 C122.4 7, 122.4 15, 120 18.5 C117.6 15, 117.6 7, 120 3.5 Z" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.86"/>
       <path d="M111.5 11 C115 8.2, 118 8.2, 120 11 C118 13.8, 115 13.8, 111.5 11 Z M128.5 11 C125 8.2, 122 8.2, 120 11 C122 13.8, 125 13.8, 128.5 11 Z" fill="none" stroke="currentColor" stroke-width="1" opacity="0.72"/>
       <circle cx="120" cy="11" r="1.4" fill="currentColor" opacity="0.88"/>`;
  return `<div class="ms-only ms-divider" aria-hidden="true">
    <svg viewBox="0 0 240 22" width="240" height="22">
      <line x1="8" y1="9.5" x2="96" y2="9.5" stroke="currentColor" stroke-width="0.75" opacity="0.34"/>
      <line x1="20" y1="12.5" x2="96" y2="12.5" stroke="currentColor" stroke-width="0.75" opacity="0.24"/>
      <line x1="144" y1="9.5" x2="232" y2="9.5" stroke="currentColor" stroke-width="0.75" opacity="0.34"/>
      <line x1="144" y1="12.5" x2="220" y2="12.5" stroke="currentColor" stroke-width="0.75" opacity="0.24"/>
      <circle cx="104" cy="11" r="1.35" fill="currentColor" opacity="0.52"/>
      <circle cx="136" cy="11" r="1.35" fill="currentColor" opacity="0.52"/>
      ${motif}
    </svg>
  </div>`;
}

/** Traditional puṣpikā colophon tailpiece at the bottom of a Sanskrit work. */
function renderSanskritTailpiece(workTitle: string): string {
  return `<div class="ms-only ms-tailpiece" aria-hidden="true">
    <svg viewBox="0 0 200 22" width="200" height="22">
      <line x1="16" y1="11" x2="72" y2="11" stroke="currentColor" stroke-width="0.85" opacity="0.36"/>
      <line x1="80" y1="5" x2="80" y2="17" stroke="currentColor" stroke-width="1.15" opacity="0.78"/>
      <line x1="84" y1="5" x2="84" y2="17" stroke="currentColor" stroke-width="1.15" opacity="0.78"/>
      <path d="M100 5.2 L105.2 11 L100 16.8 L94.8 11 Z" fill="none" stroke="currentColor" stroke-width="1.05" opacity="0.82"/>
      <circle cx="100" cy="11" r="1.5" fill="currentColor" opacity="0.88"/>
      <line x1="116" y1="5" x2="116" y2="17" stroke="currentColor" stroke-width="1.15" opacity="0.78"/>
      <line x1="120" y1="5" x2="120" y2="17" stroke="currentColor" stroke-width="1.15" opacity="0.78"/>
      <line x1="128" y1="11" x2="184" y2="11" stroke="currentColor" stroke-width="0.85" opacity="0.36"/>
    </svg>
    <span class="ms-explicit-label">॥ iti · ${esc(workTitle)} ॥</span>
  </div>`;
}

// ---------------------------------------------------------------------------------------------------------------
// Unified Edition Registry

const cssPromises: Partial<Record<ManuscriptTheme, Promise<unknown>>> = {};
const loadDanteCss = () => (cssPromises.dante ??= import("./manuscript.css"));
const loadSanskritCss = () => (cssPromises.sanskrit ??= import("./manuscript-sanskrit.css"));

const EDITIONS: Readonly<Record<string, EditionVisuals>> = {
  dante: {
    theme: "dante",
    sectionAttr: "cantica",
    unitLabel: "canto",
    loadCss: loadDanteCss,
    resolveSection: (col, slug) => normalizeCantica(col ?? slug?.split("-")[0]),
    plateForWork: (col) => {
      const key = normalizeCantica(col);
      return key === "index" ? undefined : DANTE_PLATES[key];
    },
    plateForCollection: (col) => {
      const key = normalizeCantica(col);
      return key === "index" ? undefined : DANTE_PLATES[key];
    },
    renderDivider: renderDanteDivider,
    renderTailpiece: renderDanteTailpiece,
    decorateText: decorateDanteDropCap,
  },
  rigveda: {
    theme: "sanskrit",
    sectionAttr: "realm",
    unitLabel: "book",
    loadCss: loadSanskritCss,
    resolveSection: (col, slug) => rigvedaRealm(col ?? slug),
    plateForWork: (col, slug) => {
      const key = rigvedaRealm(col ?? slug);
      return key === "index" ? undefined : RV_PLATES[key];
    },
    // Show the 4 thematic bookplates on the 4 structural openers of #/rigveda so the Table of Maṇḍalas stays airy.
    plateForCollection: (col) => {
      if (col === "mandala-1") return RV_PLATES.agni;
      if (col === "mandala-2") return RV_PLATES.indra;
      if (col === "mandala-9") return RV_PLATES.soma;
      if (col === "mandala-10") return RV_PLATES.dawn;
      return undefined;
    },
    renderDivider: renderSanskritDivider,
    renderTailpiece: renderSanskritTailpiece,
  },
  gita: {
    theme: "sanskrit",
    sectionAttr: "realm",
    unitLabel: "chapter",
    loadCss: loadSanskritCss,
    resolveSection: (_col, slug) => gitaRealm(slug),
    plateForWork: (_col, slug) => {
      const key = gitaRealm(slug);
      return key === "index" ? undefined : GITA_PLATES[key];
    },
    plateForCollection: (col) => (col === "bhagavadgita" ? { ...GITA_PLATES.kurukshetra, rubric: "Mahābhārata · Bhīṣmaparvan" } : undefined),
    renderDivider: renderSanskritDivider,
    renderTailpiece: renderSanskritTailpiece,
  },
  upanishads: {
    theme: "sanskrit",
    sectionAttr: "realm",
    unitLabel: "text",
    loadCss: loadSanskritCss,
    resolveSection: (col, slug) => upanishadRealm(col, slug),
    plateForWork: (col, slug) => {
      if (col === "chandogya" || slug?.startsWith("chandogya-")) return UPANISHAD_PLATES.chandogya;
      if (slug === "kena" || slug === "mundaka") return UPANISHAD_PLATES.mundaka;
      if (slug === "katha") return UPANISHAD_PLATES.katha;
      return undefined;
    },
    plateForCollection: (col) => {
      if (col === "verse-upanishads") return UPANISHAD_PLATES.katha;
      if (col === "chandogya") return UPANISHAD_PLATES.chandogya;
      return undefined;
    },
    renderDivider: renderSanskritDivider,
    renderTailpiece: renderSanskritTailpiece,
  },
};

let activeReaderId: string | undefined;
let activeCollectionId: string | undefined;
let activeWorkSlug: string | undefined;

export function hasManuscript(readerId: string | undefined): boolean {
  return Boolean(readerId && Object.hasOwn(EDITIONS, readerId));
}

export function ensureManuscriptCss(readerId: string | undefined): Promise<unknown> | null {
  if (!readerId || !Object.hasOwn(EDITIONS, readerId)) return null;
  return EDITIONS[readerId]!.loadCss();
}

export function manuscriptUnitLabel(readerId: string | undefined): string {
  return (readerId && EDITIONS[readerId]?.unitLabel) || "work";
}

export function manuscriptSectionAttr(readerId: string | undefined, collectionId: string): string {
  const ed = readerId ? EDITIONS[readerId] : undefined;
  if (!ed) return "";
  const val = ed.resolveSection(collectionId, collectionId);
  return ` data-${ed.sectionAttr}="${esc(val)}"`;
}

export function applyManuscriptAttrs(
  readerId: string | undefined,
  enabled: boolean,
  collectionId?: string,
  workSlug?: string,
): void {
  const html = document.documentElement;
  activeReaderId = readerId;
  activeCollectionId = collectionId;
  activeWorkSlug = workSlug;
  const ed = readerId ? EDITIONS[readerId] : undefined;
  delete html.dataset.cantica;
  delete html.dataset.realm;
  if (ed && enabled) {
    html.dataset.manuscript = ed.theme;
    html.dataset[ed.sectionAttr] = ed.resolveSection(collectionId, workSlug);
  } else {
    delete html.dataset.manuscript;
  }
}

export function toggleManuscript(readerId: string | undefined): boolean {
  if (!hasManuscript(readerId)) return false;
  const next = !getManuscriptEnabled();
  setManuscriptEnabled(next);
  applyManuscriptAttrs(readerId ?? activeReaderId, next, activeCollectionId, activeWorkSlug);
  document.getElementById("tb-manuscript")?.setAttribute("aria-pressed", String(next));
  const menuBtn = document.getElementById("tb-menu-manuscript");
  if (menuBtn) {
    menuBtn.setAttribute("aria-pressed", String(next));
    const stateEl = menuBtn.querySelector(".tb-menu-state");
    if (stateEl) stateEl.textContent = next ? "On" : "Off";
  }
  return next;
}

export function clearManuscriptAttrs(): void {
  activeReaderId = undefined;
  activeCollectionId = undefined;
  activeWorkSlug = undefined;
  delete document.documentElement.dataset.manuscript;
  delete document.documentElement.dataset.cantica;
  delete document.documentElement.dataset.realm;
}

/** Framed bookplate vignette for a work colophon (hidden automatically when Manuscript mode is off). */
export function renderColophonPlate(readerId: string | undefined, collectionId?: string, workSlug?: string): string {
  const art = readerId ? EDITIONS[readerId]?.plateForWork(collectionId, workSlug) : undefined;
  if (!art) return "";
  return `<figure class="ms-only ms-woodcut-frame">
    <img class="ms-woodcut" src="${art.src}" alt="${esc(art.alt)}" decoding="async" />
  </figure>`;
}

/** Illuminated collection plate shown on #/<reader> above a collection's contents. */
export function renderCollectionPlate(readerId: string | undefined, collectionId: string, intro: string | undefined): string {
  const ed = readerId ? EDITIONS[readerId] : undefined;
  const art = ed?.plateForCollection(collectionId);
  if (!ed || !art) return "";
  const section = ed.resolveSection(collectionId, collectionId);
  const body = intro || art.blurb;
  return `<div class="ms-only ms-cantica-plate" data-${ed.sectionAttr}="${esc(section)}">
    <figure class="ms-woodcut-frame ms-cantica-woodcut">
      <img class="ms-woodcut" src="${art.src}" alt="${esc(art.alt)}" loading="lazy" decoding="async" />
    </figure>
    <div class="ms-cantica-note">
      <p class="ms-cantica-rubric">${esc(art.rubric)}</p>
      ${body ? `<p class="ms-cantica-intro">${esc(body)}</p>` : ""}
    </div>
  </div>`;
}

/** Subtle inline SVG folio ornament separating the colophon from the opening text. */
export function renderManuscriptDivider(readerId: string | undefined, collectionId?: string, workSlug?: string): string {
  const ed = readerId ? EDITIONS[readerId] : undefined;
  if (!ed) return "";
  return ed.renderDivider(ed.resolveSection(collectionId, workSlug));
}

/** Delicate folio explicit / puṣpikā finial at the bottom of a work. */
export function renderExplicitTailpiece(readerId: string | undefined, workTitle: string): string {
  const ed = readerId ? EDITIONS[readerId] : undefined;
  return ed ? ed.renderTailpiece(workTitle) : "";
}

/** Applies any reader-specific opening text ornament (e.g. Dante Trecento drop-cap; no-op for Devanagari). */
export function decorateManuscriptText(readerId: string | undefined, textEl: HTMLElement): void {
  if (!readerId) return;
  EDITIONS[readerId]?.decorateText?.(textEl);
}
