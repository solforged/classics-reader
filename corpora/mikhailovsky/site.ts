// The Mikhailovsky Reader: N. K. Mikhailovsky's «Герои и толпа» (Heroes and the Crowd, 1882), beginning with
// Section I, in Russian beside a new parallel English translation.
//
// Structure. One collection for the 1882 essay cycle ("heroes-and-the-crowd", leaving room for the 1884–1893
// follow-up essays later). The 1882 treatise is one work ("geroi-i-tolpa"), cited by continuous paragraph number
// ("Mik. HT 1" = Paragraph 1), with Mikhailovsky's original Roman-numeral section markers ("I"–"X") as heading rows.
import type { ReaderSite } from "../../src/sites/types";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

const ESSAYS_1882 = "Heroes and the Crowd (1882)";

const RUSSIAN_EDITION = "N. K. Mikhailovsky, Герои и толпа (Отечественные записки, 1882, Nos. 1, 2, 5), text from " +
  "Russian Wikisource (rev. 5769211, public domain). Morphology: UDPipe 2 (russian-syntagrus-ud-2.17-251125), machine-tagged.";
const ENGLISH_EDITION = "A new paragraph-aligned English translation drafted for this reader directly from the Russian " +
  "text, with brief historical notes. It is not a published translation.";

export const site: ReaderSite = {
  id: "mikhailovsky",
  name: "The Mikhailovsky Reader",
  shortName: "Mikhailovsky Reader",
  homeTitle: "The Mikhailovsky Reader: Nikolay Mikhailovsky’s Heroes and the Crowd in Russian and English",
  description: "Read Nikolay Mikhailovsky’s Heroes and the Crowd (Герои и толпа, 1882) in Russian beside a new English " +
    "translation, with word-by-word grammar, Russian Wiktionary entries, a socio-psychological glossary, and full-text search.",
  eyebrow: "Н. К. Михайловский · Герои и толпа",
  lede: "Nikolay Mikhailovsky’s pioneering 1882 study of mass psychology and leadership, <i>Heroes and the Crowd</i> " +
    "(<i>Герои и толпа</i>), opening with Section I paragraph by paragraph beside a new English translation. Click any " +
    "Russian word for its stressed headword, lemma, grammar, Wiktionary entry, and contextual notes.",
  credits: "Russian text: N. K. Mikhailovsky, <i>Герои и толпа</i> (1882), via Russian Wikisource (rev. 5769211, " +
    "public domain; KOI8-R accented-letter mojibake and one stray capital repaired). Lemmas and morphology: " +
    `<a href="https://lindat.mff.cuni.cz/services/udpipe/">UDPipe 2</a> (<code>russian-syntagrus-ud-2.17-251125</code>, ${BY_NC_SA}). ` +
    `Dictionary: Wiktionary’s Russian entries via <a href="https://kaikki.org/">kaikki.org</a> (${BY_SA} and GFDL), ` +
    "supplemented by a corpus glossary of Mikhailovsky’s socio-psychological and historical terms. English: a new " +
    "translation drafted for this reader directly from the Russian; not a published translation.",
  corpus: "Mikhailovsky’s Heroes and the Crowd",
  searchHint: "Stress marks, capitals, and <i>ё</i>/<i>е</i> are optional, and Latin transliteration works too: " +
    "<i>geroi</i> finds <i>герой</i>, <i>tolpa</i> finds <i>толпа</i>, <i>podrazhanie</i> finds <i>подражание</i>.",
  searchPlaceholder: "e.g. герой, толпа, podrazhanie, crowd",
  countNote: "Counts use UDPipe 2’s Russian SynTagRus lemmas. Glosses come from Wiktionary’s Russian entries and the " +
    "corpus glossary.",
  sides: [
    { id: "ru", role: "source", label: "Russian" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [{
    id: "heroes-and-the-crowd",
    title: "Heroes and the Crowd",
    subtitle: "Герои и толпа (1882)",
    intro: "First serialized in <i>Otechestvennye zapiski</i> in 1882, Nikolay Mikhailovsky’s <i>Heroes and the Crowd</i> " +
      "anticipated Gustave Le Bon and Gabriel Tarde with a trenchant socio-psychological theory of charismatic contagion, " +
      "unconscious imitation, and mass movements—yet has remained virtually untranslated into English.",
  }],
  groups: [ESSAYS_1882],
  works: [
    {
      slug: "geroi-i-tolpa",
      abbr: "Mik. HT",
      title: "Герои и толпа",
      english: "Heroes and the Crowd (§ I)",
      summary: "From the 1771 Moscow Plague Riot, Blanche of Castile, and Tolstoy’s murder of Vereshchagin, Mikhailovsky " +
        "defines the “hero” not as a moral paragon but as whoever first breaks the ice for a keyed-up crowd—and indicts " +
        "the fragmented social sciences for ignoring the mechanics of mass movements.",
      collection: "heroes-and-the-crowd",
      group: ESSAYS_1882,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: RUSSIAN_EDITION, en: ENGLISH_EDITION },
    },
  ],
  sourceNotes: {},
  notes: {
    credit: "Translator’s historical and contextual note.",
    introLabel: "About this essay",
  },
};
