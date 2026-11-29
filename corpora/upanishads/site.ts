// Principal Upaniṣads: Kena, Kaṭha, Muṇḍaka, and the complete eight-Prapāṭhaka Chāndogya Upaniṣad
// in Sanskrit (annotated with Oliver Hellwig's DCS) beside Friedrich Max Müller's English translation
// and scholarly footnotes (Sacred Books of the East, Vols. 1 & 15, Oxford, 1879/1884).
import type { CollectionInfo, ReaderSite, WorkInfo } from "../../src/sites/types";

interface PrapathakaSpec {
  number: number;
  roman: string;
  english: string;
  summary: string;
}

export const CHANDOGYA_PRAPATHAKAS: readonly PrapathakaSpec[] = [
  {
    number: 1,
    roman: "I",
    english: "Meditation on Oṃ & the Udgītha (13 khaṇḍas)",
    summary: "Opens with the imperishable syllable Oṃ as the essence of all beings (1.1), the contest of the Devas and Asuras over the breaths (1.2), and Uṣasti Cākrāyaṇa at the sacrifice (1.10–11).",
  },
  {
    number: 2,
    roman: "II",
    english: "The Fivefold & Sevenfold Sāman (24 khaṇḍas)",
    summary: "Contemplation of the Sāman chant interwoven in the worlds, rain, waters, seasons, and vital breaths, closing with the three branches of dharma and Oṃ as all speech (2.23).",
  },
  {
    number: 3,
    roman: "III",
    english: "The Sun as Honey & Śāṇḍilya’s Vidyā (19 khaṇḍas)",
    summary: "The Madhuvidyā (the sun as the honey of the gods, 3.1–11), Gāyatrī as all beings (3.12), Śāṇḍilya’s celebrated teaching on the Self within the heart (3.14), and the cosmic egg (3.19).",
  },
  {
    number: 4,
    roman: "IV",
    english: "Raikva, Satyakāma Jābāla & Upakosala (17 khaṇḍas)",
    summary: "King Jānaśruti and Raikva with the cart (4.1–3), Satyakāma Jābāla’s truthfulness and instruction by bull, fire, swan, and diver-bird (4.4–9), and Upakosala’s hearth-fires (4.10–15).",
  },
  {
    number: 5,
    roman: "V",
    english: "The Contest of the Senses & Vaiśvānara (24 khaṇḍas)",
    summary: "The supremacy of breath over the senses (5.1), King Pravāhaṇa Jaivali’s Doctrine of the Five Fires and the two paths after death (5.3–10), and King Aśvapati on the Universal Self (5.11–24).",
  },
  {
    number: 6,
    roman: "VI",
    english: "Uddālaka Āruṇi & Śvetaketu: Tat Tvam Asi (16 khaṇḍas)",
    summary: "Uddālaka teaches his son Śvetaketu how knowing one lump of clay makes all clay known (6.1), Being alone in the beginning (6.2), and the nine parables of ‘That art thou’—bees, rivers, banyan seed, and salt in water (6.8–16).",
  },
  {
    number: 7,
    roman: "VII",
    english: "Nārada & Sanatkumāra on the Infinite (26 khaṇḍas)",
    summary: "Nārada confesses he knows only words, not the Self; Sanatkumāra leads him step by step from name, speech, and mind to Bhūman—the Infinite where one sees nothing else (7.23–25).",
  },
  {
    number: 8,
    roman: "VIII",
    english: "The City of Brahman & Indra with Prajāpati (15 khaṇḍas)",
    summary: "The small lotus-abode within the heart holding heaven and earth (8.1), the bridge that day and night do not cross (8.4), and Indra and Virocana’s thirty-two to one hundred and one years of study with Prajāpati (8.7–12).",
  },
];

const SA_WIKI_SOURCE = "Sanskrit Wikisource (CC BY-SA 4.0); annotation DCS (Hellwig, CC BY 4.0)";
const SA_DCS_SOURCE = "Digital Corpus of Sanskrit (Hellwig, CC BY 4.0)";
const SBE1_SOURCE = "Friedrich Max Müller, Sacred Books of the East, Vol. 1 (1879, public domain)";
const SBE15_SOURCE = "Friedrich Max Müller, Sacred Books of the East, Vol. 15 (1884, public domain)";

const VERSE_WORKS: readonly WorkInfo[] = [
  {
    slug: "kena",
    title: "Kena Upaniṣad",
    english: "By Whom Directed? · Sāmaveda (Talavakāra)",
    abbr: "Kena",
    collection: "verse-upanishads",
    group: "Verse Upaniṣads",
    summary: "Four terse khaṇḍas (35 verses) asking what impels mind, breath, speech, eye, and ear—followed by the parable of Agni, Vāyu, and Indra encountering Brahman as a mysterious Yakṣa revealed by Umā Haimavatī.",
    levels: [{ name: "Khaṇḍa", list: true, opening: true }, { name: "Verse" }],
    sources: { sa: SA_WIKI_SOURCE, en: SBE1_SOURCE },
  },
  {
    slug: "katha",
    title: "Kaṭha Upaniṣad",
    english: "Naciketas & Death · Kṛṣṇa Yajurveda",
    abbr: "Kaṭha",
    collection: "verse-upanishads",
    group: "Verse Upaniṣads",
    summary: "Two adhyāyas in six vallīs (119 verses): young Naciketas waits three nights in the house of Death (Yama), wins three boons, refuses wealth for the mystery beyond death, and hears the parables of the Chariot of the Self (1.3) and the inverted Aśvattha tree (2.3).",
    levels: [{ name: "Adhyāya" }, { name: "Vallī", list: true }, { name: "Verse" }],
    sources: { sa: SA_DCS_SOURCE, en: SBE15_SOURCE },
  },
  {
    slug: "mundaka",
    title: "Muṇḍaka Upaniṣad",
    english: "Higher & Lower Knowledge · Atharvaveda",
    abbr: "Muṇḍ",
    collection: "verse-upanishads",
    group: "Verse Upaniṣads",
    summary: "Three muṇḍakas in six khaṇḍas (64 verses): Śaunaka asks Aṅgiras what, once known, makes all known—answering with the spider and its web (1.1), sparks from fire (2.1), the bow of Oṃ (2.2), Two Birds on One Tree (3.1.1), and ‘Truth alone triumphs’ (3.1.6).",
    levels: [{ name: "Muṇḍaka" }, { name: "Khaṇḍa", list: true }, { name: "Verse" }],
    sources: { sa: SA_WIKI_SOURCE, en: SBE15_SOURCE },
  },
];

const CHANDOGYA_WORKS: readonly WorkInfo[] = CHANDOGYA_PRAPATHAKAS.map((p) => ({
  slug: `chandogya-${p.number}`,
  title: `Chāndogya · Prapāṭhaka ${p.roman}`,
  english: p.english,
  abbr: `ChU ${p.number}`,
  collection: "chandogya",
  group: "Chāndogya Upaniṣad",
  summary: p.summary,
  levels: [{ name: "Khaṇḍa", list: true, opening: true }, { name: "Section" }],
  sources: { sa: SA_WIKI_SOURCE, en: SBE1_SOURCE },
}));

const collections: readonly CollectionInfo[] = [
  {
    id: "verse-upanishads",
    title: "Verse Upaniṣads",
    subtitle: "Kena, Kaṭha & Muṇḍaka (218 verses)",
    intro: "Three concise, luminous Upaniṣads—Kena, Kaṭha, and Muṇḍaka—tracing the inquiry from Vedic ritual into the imperishable Self, paired with Friedrich Max Müller’s Oxford translations and footnotes.",
  },
  {
    id: "chandogya",
    title: "Chāndogya Upaniṣad",
    subtitle: "Eight Prapāṭhakas · 154 Khaṇḍas",
    intro: "One of the two great early prose Upaniṣads (Sāmaveda), complete across all eight Prapāṭhakas—from meditation on Oṃ and Śāṇḍilya’s Vidyā to Satyakāma Jābāla, Uddālaka Āruṇi’s ‘Tat tvam asi’, and Indra’s study with Prajāpati.",
  },
];

const CC_BY = `<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>`;
const CC_BY_SA = `<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>`;

export const site: ReaderSite = {
  id: "upanishads",
  name: "Principal Upaniṣads",
  shortName: "Upaniṣads",
  eyebrow: "Kena · Kaṭha · Muṇḍaka · Chāndogya",
  lede: "Four Principal Upaniṣads—Kena, Kaṭha, Muṇḍaka, and the complete eight-Prapāṭhaka Chāndogya—in Sanskrit beside Friedrich Max Müller’s Oxford translations and scholarly footnotes. " +
    "Click any Sanskrit word for its sandhi breakdown, lemma, grammar, and dictionary entries, or jump by citation (e.g. Kena 1.1, Kaṭha 1.3.3, Muṇḍ 3.1.1, ChU 6.8.7).",
  credits:
    `Sanskrit morphology, lemmatization, Kaṭha text, and primary dictionary: Oliver Hellwig, Digital Corpus of Sanskrit (2010–2024), ${CC_BY}. ` +
    `Additional dictionary: Arthur Anthony Macdonell, <i>A Practical Sanskrit Dictionary</i> (1893), public domain text via Cologne Digital Sanskrit Dictionaries (${CC_BY_SA}). ` +
    `Sandhied Devanagari editions of Kena, Muṇḍaka, and Chāndogya: Sanskrit Wikisource (${CC_BY_SA}). ` +
    `English translation and scholarly footnotes: Friedrich Max Müller, <i>The Upanishads</i> (<i>Sacred Books of the East</i>, Vols. 1 &amp; 15, Oxford, 1879/1884, public domain), DjVu-proofread on English Wikisource.`,
  corpus: "the Principal Upaniṣads",
  searchHint: "IAST diacritics are optional: <i>atman</i> finds <i>ātman</i>, <i>brahman</i> finds <i>brahman</i>, <i>naciketas</i> finds <i>naciketas</i>. " +
    "Devanagari works too: <i lang=\"sa-Deva\">आत्मन्</i> finds <i>ātman</i>. Words joined by sandhi can be searched separately.",
  searchPlaceholder: "e.g. आत्मन्, brahman, naciketas, tat tvam asi",
  countNote: "Counts use DCS annotation (native in Kaṭha; aligned onto sandhied Sanskrit in Kena, Muṇḍaka, and Chāndogya). Each written token counts once for each grammatical word it contains, including words joined by sandhi or in compounds.",
  sides: [
    { id: "sa", role: "source", label: "Sanskrit" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  notes: {
    credit: "Friedrich Max Müller, Sacred Books of the East (1879/1884)",
    introLabel: "Introduction",
  },
  collections,
  groups: collections.map((c) => c.title),
  works: [...VERSE_WORKS, ...CHANDOGYA_WORKS],
  sourceNotes: {
    a: `<span class="badge" title="Not annotated here; DCS annotates this written form this way elsewhere in the Upaniṣads">candidate</span>`,
  },
};
