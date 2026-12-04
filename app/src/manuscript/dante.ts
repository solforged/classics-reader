// Dante Trecento manuscript & 1491 Venetian woodcut edition visuals (13-plate narrative cycle + Botticelli Map of Hell).
import histBotticelliHell from "../assets/manuscript/hist/hist-dante-botticelli-hell.webp?url";
import infCocytus from "../assets/manuscript/inf-cocytus.webp?url";
import infDis from "../assets/manuscript/inf-dis.webp?url";
import infMalebolge from "../assets/manuscript/inf-malebolge.webp?url";
import infUpper from "../assets/manuscript/inf-upper.webp?url";
import infernoWoodcut from "../assets/manuscript/inferno.webp?url";
import parEagle from "../assets/manuscript/par-eagle.webp?url";
import parLadder from "../assets/manuscript/par-ladder.webp?url";
import parSpheres from "../assets/manuscript/par-spheres.webp?url";
import paradisoWoodcut from "../assets/manuscript/paradiso.webp?url";
import purgEden from "../assets/manuscript/purg-eden.webp?url";
import purgFire from "../assets/manuscript/purg-fire.webp?url";
import purgGate from "../assets/manuscript/purg-gate.webp?url";
import purgatorioWoodcut from "../assets/manuscript/purgatorio.webp?url";
import { esc } from "../render";
import { decorateOpeningInitial } from "./helpers";
import type { EditionVisuals, HistoricalFigureSpec, PlateSpec } from "./types";

/** The cantiche's plates: the headings of the collection's three groups, and the plates of the cantos that open each. */
const CANTICA_PLATES: Readonly<Record<"inferno" | "purgatorio" | "paradiso", PlateSpec>> = {
  inferno: {
    src: infernoWoodcut,
    alt: "Venetian-style woodcut of Dante at the edge of the dark forest facing the leopard, lion, and she-wolf before the flaming gate",
    rubric: "Cantica Prima · Inferno",
    blurb: "Dante, lost in a dark wood in the spring of 1300, is led by Virgil down through the nine circles of Hell, where the damned suffer according to their sins, to Lucifer at the centre of the earth.",
  },
  purgatorio: {
    src: purgatorioWoodcut,
    alt: "Venetian-style woodcut of the seven-terraced mountain of Purgatory rising from the sea beneath four bright stars",
    rubric: "Cantica Seconda · Purgatorio",
    blurb: "Virgil and Dante climb the mountain of Purgatory, where souls are cleansed of the seven deadly sins terrace by terrace, to the Earthly Paradise at its summit; there Virgil leaves Dante to Beatrice.",
  },
  paradiso: {
    src: paradisoWoodcut,
    alt: "Venetian-style woodcut of the concentric celestial spheres encircling the radiant mystic white rose",
    rubric: "Cantica Terza · Paradiso",
    blurb: "Beatrice leads Dante up through the nine heavens of the planets, the fixed stars and the Primum Mobile to the Empyrean, where Saint Bernard prays to the Virgin for his vision of God.",
  },
};

const WORK_PLATES = {
  infSelva: CANTICA_PLATES.inferno,
  infUpper: {
    src: infUpper,
    alt: "Venetian-style woodcut of Dante and Virgil watching Charon ferry souls across the Acheron toward the seven-walled castle of Limbo beneath swirling winds",
    rubric: "Inferno IV–VIII · Limbo & Upper Hell",
  },
  infDis: {
    src: infDis,
    alt: "Venetian-style woodcut of Dante and Virgil before the flaming iron towers, open burning tombs, and gnarled thorn-wood of the City of Dis",
    rubric: "Inferno IX–XVI · The City of Dis",
  },
  infMalebolge: {
    src: infMalebolge,
    alt: "Venetian-style woodcut of winged Geryon gliding above the concentric arched stone trenches of Malebolge as Dante and Virgil look down from a bridge",
    rubric: "Inferno XVII–XXX · Malebolge",
  },
  infCocytus: {
    src: infCocytus,
    alt: "Venetian-style woodcut of Dante and Virgil approaching the fractured ice of frozen Lake Cocytus ringed by towering cliffs around six-winged Lucifer",
    rubric: "Inferno XXXI–XXXIV · Frozen Cocytus",
  },
  purgShore: CANTICA_PLATES.purgatorio,
  purgGate: {
    src: purgGate,
    alt: "Venetian-style woodcut of Dante and Virgil climbing three marble steps toward the Gate of Purgatory guarded by a winged angel with two crossed keys",
    rubric: "Purgatorio IX–XVII · The Gate & Lower Cornices",
  },
  purgFire: {
    src: purgFire,
    alt: "Venetian-style woodcut of Dante and Virgil ascending a steep cliff staircase toward the purifying wall of fire beneath sun and crescent moon",
    rubric: "Purgatorio XVIII–XXVII · Upper Terraces & Wall of Fire",
  },
  purgEden: {
    src: purgEden,
    alt: "Venetian-style woodcut of the Earthly Paradise beside the stream of Lethe, with seven tall lit candlesticks trailing bands of light before a griffin-drawn triumphal chariot",
    rubric: "Purgatorio XXVIII–XXXIII · The Earthly Paradise",
  },
  parSpheres: {
    src: parSpheres,
    alt: "Venetian-style woodcut of the planetary spheres of Paradiso encircling a radiant solar crown of twelve interlocking stars framed by winged clouds",
    rubric: "Paradiso I–XIII · The Planetary Spheres",
  },
  parEagle: {
    src: parEagle,
    alt: "Venetian-style woodcut of the Imperial Eagle of Jupiter formed of clustered stars soaring within the radiant Cross of Mars",
    rubric: "Paradiso XIV–XX · Cross of Mars & Eagle of Jupiter",
  },
  parLadder: {
    src: parLadder,
    alt: "Venetian-style woodcut of the golden celestial ladder of Saturn ascending through scalloped clouds and nine fiery angelic rings toward a blazing star",
    rubric: "Paradiso XXI–XXIX · Ladder of Saturn & Fixed Stars",
  },
  parRose: CANTICA_PLATES.paradiso,
} as const satisfies Record<string, PlateSpec>;

const BOTTICELLI_HELL_BASE: Omit<HistoricalFigureSpec, "workSlug" | "cite"> = {
  id: "dante-botticelli-hell",
  inColophon: true,
  title: "Sandro Botticelli, Map of Hell (La Carta dell’Inferno, c. 1480–1495)",
  summary: "Botticelli’s Map of Hell — cross-section of the nine circles (c. 1480–1495)",
  caption: "Sandro Botticelli’s parchment cross-section of the Inferno, showing the funnel-shaped abyss descending from the dark wood and Limbo through the walls of Dis, the ten pouches of Malebolge, and the frozen pit of Cocytus at the earth’s center.",
  credit: "Sandro Botticelli, Codex Reg. lat. 1896, Biblioteca Apostolica Vaticana · Public domain via Wikimedia Commons.",
  src: histBotticelliHell,
  alt: "Sandro Botticelli's Renaissance parchment diagram showing Dante's Inferno as a vast terraced funnel descending through nine circles to Lucifer in frozen Cocytus",
  kind: "color",
};

function parseCanto(slug?: string): { cantica: "inferno" | "purgatorio" | "paradiso" | "index"; canto: number } {
  const m = /^(inferno|purgatorio|paradiso)-(\d+)$/.exec(slug ?? "");
  if (m) return { cantica: m[1] as "inferno" | "purgatorio" | "paradiso", canto: Number(m[2]) };
  return { cantica: "index", canto: 0 };
}

function resolveDanteSection(_col?: string, slug?: string): string {
  const { cantica, canto } = parseCanto(slug);
  if (cantica === "inferno" && canto >= 31) return "cocytus";
  if (cantica === "purgatorio" && canto >= 28) return "eden";
  if (cantica === "paradiso" && canto >= 30) return "empyrean";
  return cantica;
}

function dantePlateForWork(_col?: string, slug?: string): PlateSpec | undefined {
  const { cantica, canto } = parseCanto(slug);
  if (cantica === "inferno") {
    if (canto <= 3) return WORK_PLATES.infSelva;
    if (canto <= 8) return WORK_PLATES.infUpper;
    if (canto <= 16) return WORK_PLATES.infDis;
    if (canto <= 30) return WORK_PLATES.infMalebolge;
    return WORK_PLATES.infCocytus;
  }
  if (cantica === "purgatorio") {
    if (canto <= 8) return WORK_PLATES.purgShore;
    if (canto <= 17) return WORK_PLATES.purgGate;
    if (canto <= 27) return WORK_PLATES.purgFire;
    return WORK_PLATES.purgEden;
  }
  if (cantica === "paradiso") {
    if (canto <= 13) return WORK_PLATES.parSpheres;
    if (canto <= 20) return WORK_PLATES.parEagle;
    if (canto <= 29) return WORK_PLATES.parLadder;
    return WORK_PLATES.parRose;
  }
  return undefined;
}

function renderDanteDivider(key: string): string {
  let center: string;
  if (key === "cocytus") {
    // Six-pointed ice crystal for frozen Lake Cocytus (Inf. XXXI–XXXIV)
    center = `<path d="M120 3.5 V18.5 M113.5 7.25 L126.5 14.75 M126.5 7.25 L113.5 14.75" stroke="currentColor" stroke-width="1.05" opacity="0.82"/>
      <circle cx="120" cy="11" r="2.2" fill="none" stroke="currentColor" stroke-width="0.95" opacity="0.85"/>
      <circle cx="103" cy="11" r="1.25" fill="currentColor" opacity="0.5"/>
      <circle cx="137" cy="11" r="1.25" fill="currentColor" opacity="0.5"/>`;
  } else if (key === "purgatorio" || key === "eden") {
    center = `<path d="M120 3 L122.4 8.6 L128 11 L122.4 13.4 L120 19 L117.6 13.4 L112 11 L117.6 8.6 Z" fill="currentColor" opacity="0.82"/>
      <circle cx="102" cy="11" r="1.4" fill="currentColor" opacity="0.55"/>
      <circle cx="138" cy="11" r="1.4" fill="currentColor" opacity="0.55"/>`;
  } else if (key === "paradiso" || key === "empyrean") {
    center = `<circle cx="120" cy="11" r="5.2" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.82"/>
      <circle cx="120" cy="11" r="1.7" fill="currentColor" opacity="0.85"/>
      <path d="M120 3.2 V5.6 M120 16.4 V18.8 M112.2 11 H114.6 M125.4 11 H127.8" stroke="currentColor" stroke-width="1" opacity="0.72"/>
      <circle cx="103" cy="11" r="1.3" fill="currentColor" opacity="0.55"/>
      <circle cx="137" cy="11" r="1.3" fill="currentColor" opacity="0.55"/>`;
  } else {
    center = `<path d="M120 5 L125.5 11 L120 17 L114.5 11 Z" fill="none" stroke="currentColor" stroke-width="1.15" opacity="0.82"/>
      <circle cx="120" cy="11" r="1.7" fill="currentColor" opacity="0.85"/>
      <path d="M103 11 Q107 7.5 111 11 Q107 14.5 103 11 Z M129 11 Q133 7.5 137 11 Q133 14.5 129 11 Z" fill="currentColor" opacity="0.45"/>`;
  }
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

const CANTICHE = [["inferno", "Inferno"], ["purgatorio", "Purgatorio"], ["paradiso", "Paradiso"]] as const;

let cssPromise: Promise<unknown> | undefined;

export const danteEdition: EditionVisuals = {
  theme: "dante",
  sectionAttr: "cantica",
  loadCss: () => (cssPromise ??= import("../manuscript.css")),
  resolveSection: resolveDanteSection,
  plateForWork: dantePlateForWork,
  // The cantiche's plates head the collection's groups.
  plateForCollection: () => undefined,
  groupsForCollection: (col) => (col === "dante"
    ? CANTICHE.map(([cantica, title]) => ({
        id: cantica,
        title,
        section: cantica,
        match: (slug: string) => slug.startsWith(`${cantica}-`),
        plate: CANTICA_PLATES[cantica],
      }))
    : undefined),
  figuresForWork: (slug) => {
    if (slug === "inferno-11") return [{ ...BOTTICELLI_HELL_BASE, workSlug: slug, cite: "11.16" }];
    if (slug === "inferno-1") return [{ ...BOTTICELLI_HELL_BASE, workSlug: slug }];
    return [];
  },
  renderDivider: renderDanteDivider,
  renderTailpiece: renderDanteTailpiece,
  decorateText: (textEl) => decorateOpeningInitial(textEl, {
    selector: ".stanza:first-child .l:first-child",
    ornamentSvg: FILIGREE_SVG,
  }),
};
