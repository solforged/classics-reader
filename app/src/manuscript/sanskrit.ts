// Indic tāḍapatra palm-leaf & classical woodblock plates for Rigveda, Bhagavadgītā, and Principal Upaniṣads.
import gitaAshvattha from "../assets/manuscript/gita-ashvattha.webp?url";
import gitaKurukshetra from "../assets/manuscript/gita-kurukshetra.webp?url";
import gitaVishvarupa from "../assets/manuscript/gita-vishvarupa.webp?url";
import rvAgni from "../assets/manuscript/rv-agni.webp?url";
import rvDawn from "../assets/manuscript/rv-dawn.webp?url";
import rvIndra from "../assets/manuscript/rv-indra.webp?url";
import rvSoma from "../assets/manuscript/rv-soma.webp?url";
import upChandogya from "../assets/manuscript/up-chandogya.webp?url";
import upKatha from "../assets/manuscript/up-katha.webp?url";
import upMundaka from "../assets/manuscript/up-mundaka.webp?url";
import { esc } from "../render";
import type { EditionVisuals, PlateSpec } from "./types";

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
    frame: "unframed",
  },
  mundaka: {
    src: upMundaka,
    alt: "Monochrome Indian woodblock engraving of two birds perched on a sacred pīpal tree—one tasting fruit, one watching in stillness—above a bow, arrow, and lotus pond",
    rubric: "Upaniṣad · Higher & Lower Knowledge",
    frame: "unframed",
  },
  chandogya: {
    src: upChandogya,
    alt: "Monochrome Indian woodblock engraving of an ancient banyan tree with aerial roots on a riverbank, a split fig on a lotus leaf revealing tiny seeds, and winding rivers flowing into ocean waves",
    rubric: "Sāmaveda · Chāndogya Upaniṣad (Prapāṭhakas I–VIII)",
    blurb: "Complete across all eight Prapāṭhakas: Oṃ and the Udgītha, Śāṇḍilya’s Vidyā, Satyakāma Jābāla, Uddālaka Āruṇi’s ‘Tat tvam asi’, and Indra with Prajāpati.",
    frame: "unframed",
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

let cssPromise: Promise<unknown> | undefined;
const loadSanskritCss = () => (cssPromise ??= import("../manuscript-sanskrit.css"));

export const sanskritEditions: Readonly<Record<"rigveda" | "gita" | "upanishads", EditionVisuals>> = {
  rigveda: {
    theme: "sanskrit",
    sectionAttr: "realm",
    loadCss: loadSanskritCss,
    resolveSection: (col, slug) => rigvedaRealm(col ?? slug),
    plateForWork: (col, slug) => {
      const key = rigvedaRealm(col ?? slug);
      return key === "index" ? undefined : RV_PLATES[key];
    },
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
