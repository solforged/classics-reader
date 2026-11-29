// Rigveda (Ṛgvedasaṃhitā): all ten Maṇḍalas (1,028 hymns, 10,552 stanzas) in Sanskrit
// (Aufrecht's Śākala Saṃhitā via VedaWeb, annotated with Oliver Hellwig's DCS) beside
// Ralph T. H. Griffith's English translation (2nd ed., 1896). Each Maṇḍala is its own
// downloadable collection.
import type { CollectionInfo, ReaderSite, WorkInfo } from "../../src/sites/types";

interface MandalaSpec {
  number: number;
  roman: string;
  english: string;
  hymns: number;
  intro: string;
  summary: string;
}

export const MANDALAS: readonly MandalaSpec[] = [
  {
    number: 1,
    roman: "I",
    english: "The Opening Collection (191 hymns)",
    hymns: 191,
    intro: "Opens with Madhucchandas’s invocation of Agni (1.1) and gathers cycles by Gotama, Kutsa, Kakṣīvat, Agastya, and Dīrghatamas—including Indra’s slaying of Vṛtra (1.32), the Dawn hymns to Uṣas (1.113), and the cosmic riddle hymn Asya Vāmasya (1.164).",
    summary: "191 hymns by Madhucchandas, Gotama, Kutsa, Agastya, and Dīrghatamas: Agni (1.1), Indra and Vṛtra (1.32), Uṣas (1.113), Viṣṇu’s three strides (1.154), and Dīrghatamas’s riddle hymn (1.164).",
  },
  {
    number: 2,
    roman: "II",
    english: "Hymns of the Gṛtsamadas (43 hymns)",
    hymns: 43,
    intro: "The shortest of the six Family Books, attributed to Gṛtsamada Śaunahotra. Opens with Agni and includes the famed refrain hymn ‘Who is Indra?’ (2.12), hymns to Bṛhaspati, Rudra (2.33), and Apāṃ Napāt (2.35).",
    summary: "43 hymns of the Gṛtsamada family: Agni (2.1), ‘Who is Indra?’ (2.12), Bṛhaspati (2.23), Rudra (2.33), and Apāṃ Napāt (2.35).",
  },
  {
    number: 3,
    roman: "III",
    english: "Hymns of the Viśvāmitras (62 hymns)",
    hymns: 62,
    intro: "Attributed to Viśvāmitra Gāthina and his descendants. Contains the dialogue between Viśvāmitra and the rivers Vipāś and Śutudrī (3.33), the hymn to Mitra (3.59), and the celebrated Gāyatrī stanza to Savitṛ (3.62.10).",
    summary: "62 hymns of the Viśvāmitra family: Agni, Indra, Viśvāmitra’s dialogue with the Rivers (3.33), Mitra (3.59), and the Gāyatrī stanza to Savitṛ (3.62.10).",
  },
  {
    number: 4,
    roman: "IV",
    english: "Hymns of the Vāmadevas (58 hymns)",
    hymns: 58,
    intro: "Attributed to Vāmadeva Gautama. Notable for dramatic hymns on Indra’s birth and deeds (4.18), the eagle stealing Soma from heaven (4.26–27), the craftsman Ṛbhus (4.33–37), and Dawn and the chariot of the sun.",
    summary: "58 hymns of the Vāmadeva family: Agni, Indra’s birth (4.18), the Falcon and Soma (4.26–27), the Ṛbhus (4.33–37), and Heaven and Earth.",
  },
  {
    number: 5,
    roman: "V",
    english: "Hymns of the Atris (87 hymns)",
    hymns: 87,
    intro: "Attributed to the Atri clan. Rich in vivid storm hymns to the Maruts (5.52–61), prayers to Mitra-Varuṇa for rain, and the majestic hymns to the rain-cloud Parjanya (5.83) and Earth (5.84).",
    summary: "87 hymns of the Atri family: Agni, Indra, the Maruts (5.52–61), Savitṛ, Parjanya the storm-god (5.83), and Pṛthivī (5.84).",
  },
  {
    number: 6,
    roman: "VI",
    english: "Hymns of the Bharadvājas (75 hymns)",
    hymns: 75,
    intro: "Attributed to Bharadvāja Bārhaspatya and his lineage. Celebrates Agni Vaiśvānara (6.9), Indra, the pastoral path-finder Pūṣan (6.53–58), the mighty river Sarasvatī (6.61), and the battle-blessing hymn (6.75).",
    summary: "75 hymns of the Bharadvāja family: Agni Vaiśvānara (6.9), Indra, Pūṣan (6.53–58), Sarasvatī (6.61), and the Armor Hymn (6.75).",
  },
  {
    number: 7,
    roman: "VII",
    english: "Hymns of the Vasiṣṭhas (104 hymns)",
    hymns: 104,
    intro: "Attributed to Vasiṣṭha Maitrāvaruṇi. Celebrates King Sudās’s victory in the Battle of the Ten Kings (7.18), the deeply personal penitential prayers to Varuṇa (7.86–89), and the playful Frog Hymn comparing frogs to chanting priests (7.103).",
    summary: "104 hymns of the Vasiṣṭha family: the Battle of the Ten Kings (7.18), Varuṇa (7.86–89), Uṣas, and the Frog Hymn (7.103).",
  },
  {
    number: 8,
    roman: "VIII",
    english: "Hymns of the Kaṇvas & Āṅgirasas (103 hymns)",
    hymns: 103,
    intro: "A collection largely by Kaṇva and Āṅgirasa poets, marked by pragātha strophic meters, vigorous praise of Indra and the Aśvins, and the eleven Vālakhilya hymns (8.49–59).",
    summary: "103 hymns mainly by Kaṇva and Āṅgirasa poets in strophic meters, celebrating Indra, the Aśvins, Agni, and the Vālakhilya group (8.49–59).",
  },
  {
    number: 9,
    roman: "IX",
    english: "Soma Pavamāna (114 hymns)",
    hymns: 114,
    intro: "Dedicated wholly to Soma Pavamāna—the sacred plant pressed on stones and clarifying in radiant streams through the sheep’s-wool filter into the wooden vats of the sacrifice.",
    summary: "114 hymns consecrated exclusively to Soma Pavamāna, the self-purifying draught of inspiration, light, and immortality.",
  },
  {
    number: 10,
    roman: "X",
    english: "The Later Hymns & Cosmogony (191 hymns)",
    hymns: 191,
    intro: "The youngest and most diverse Maṇḍala: dialogues (Yama and Yamī 10.10, Purūravas and Urvaśī 10.95), the Gambler’s Lament (10.34), wedding and funeral hymns (10.14–18, 10.85), Puruṣasūkta (10.90), Hiraṇyagarbha (10.121), Vāc (10.125), and the Creation Hymn Nāsadīya (10.129).",
    summary: "191 hymns spanning dialogue, lyric, ritual, and cosmogony: Yama and Yamī (10.10), Gambler’s Lament (10.34), Puruṣasūkta (10.90), Hiraṇyagarbha (10.121), Vāc (10.125), and Nāsadīya (10.129).",
  },
];

const CC_BY = '<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>';
const CC_BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const CC_BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

const collections: CollectionInfo[] = MANDALAS.map((m) => ({
  id: `mandala-${m.number}`,
  title: `Maṇḍala ${m.roman}`,
  subtitle: m.english,
  intro: m.intro,
}));

const works: WorkInfo[] = MANDALAS.map((m) => ({
  slug: `mandala-${m.number}`,
  abbr: `RV ${m.number}`,
  title: `Maṇḍala ${m.roman}`,
  english: m.english,
  summary: m.summary,
  collection: `mandala-${m.number}`,
  group: `Maṇḍala ${m.roman}`,
  levels: [{ name: "Hymn", list: true, opening: true }, { name: "Stanza" }],
  sources: {
    sa: "Śākala Saṃhitā (Aufrecht 1877 via VedaWeb, CC BY-NC-SA 4.0); annotation DCS (Hellwig, CC BY 4.0)",
    en: "Ralph T. H. Griffith (2nd ed., 1896, via VedaWeb, CC BY-NC-SA 4.0)",
  },
}));

export const site: ReaderSite = {
  id: "rigveda",
  name: "Rigveda",
  shortName: "Rigveda",
  eyebrow: "Ṛgvedasaṃhitā · Ten Maṇḍalas · 1,028 Hymns",
  lede: "The complete Ṛgvedasaṃhitā across all ten Maṇḍalas (1,028 hymns, 10,552 stanzas) in Sanskrit alongside Ralph T. H. Griffith’s English translation. " +
    "Click any Sanskrit word for its sandhi breakdown, lemma, Vedic grammar, and dictionary entry, or jump directly by citation (e.g. RV 1.1.1, RV 10.129.1).",
  credits: `Sanskrit morphology, lemmas and primary dictionary: Oliver Hellwig, Digital Corpus of Sanskrit (2010–2024), ${CC_BY}. ` +
    `Additional dictionaries: Arthur Anthony Macdonell, <i>A Practical Sanskrit Dictionary</i> (1893), and A. A. Macdonell &amp; A. B. Keith, ` +
    `<i>Vedic Index of Names and Subjects</i> (1912), public domain texts via Cologne Digital Sanskrit Dictionaries (${CC_BY_SA}). ` +
    `Canonical Śākala Saṃhitā stanza layout (Theodor Aufrecht, 1877), hymn addressees (${CC_BY}), and English translation ` +
    `(Ralph T. H. Griffith, <i>The Hymns of the Rigveda</i>, 2nd ed., 1896, public domain): VedaWeb (Cologne Center for eHumanities), ` +
    `text and translation encodings ${CC_BY_NC_SA}.`,
  corpus: "the Rigveda",
  searchHint: "IAST diacritics are optional: <i>agni</i>, <i>rsibhih</i> finds <i>ṛṣibhiḥ</i>, <i>nasad</i> finds <i>nāsad</i>. " +
    "Devanagari works too: <i lang=\"sa-Deva\">अग्नि</i> finds <i>agni</i>. Words joined by sandhi can be searched separately.",
  searchPlaceholder: "e.g. अग्नि, indra, soma, dawn",
  countNote: "Counts use DCS annotation aligned onto Aufrecht’s Śākala Saṃhitā stanzas. Each written token counts once for each grammatical word it contains, " +
    "including words joined by sandhi or in compounds. Glosses come from the DCS dictionary (Oliver Hellwig, CC BY 4.0).",
  sides: [
    { id: "sa", role: "source", label: "Sanskrit" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections,
  groups: collections.map((c) => c.title),
  works,
  sourceNotes: {
    a: `<span class="badge" title="Not annotated here; DCS annotates this written form this way elsewhere in the Rigveda">candidate</span>`,
  },
};
