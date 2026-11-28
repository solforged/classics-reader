// One reader for the Latin texts, with one collection per author.
import type { Collection, ReaderSite } from "../../src/sites/types";
import { boethius } from "./boethius/site";
import { cicero } from "./cicero/site";
import { horace } from "./horace/site";
import { vergil } from "./vergil/site";

const COLLECTIONS: readonly Collection[] = [vergil, horace, cicero, boethius];
const CC_BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const CC_BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

export const site: ReaderSite = {
  id: "latin",
  name: "Latin",
  shortName: "Latin",
  homeTitle: "Latin: Vergil, Horace, Cicero and Boethius in Latin and English",
  description: "Read Vergil’s Aeneid, Horace’s Odes, Cicero’s speeches and dialogues and Boethius’s Consolation of " +
    "Philosophy with facing English translations, word-by-word grammar, Frieze’s vocabulary, Lewis and Short, and " +
    "full-text search.",
  eyebrow: "Vergilius · Horatius · Cicero · Boethius",
  lede: "Read the twelve books of Vergil’s Aeneid, the four books of Horace’s Odes, Cicero’s speeches against " +
    "Catiline and his dialogues <i>On Old Age</i> and <i>On Friendship</i>, and the five books of Boethius’s " +
    "<i>Consolation of Philosophy</i>. Click any Latin word for its lemma, grammar and dictionary entries, including " +
    "the words joined by -que, -ne and -ve.",
  credits: COLLECTIONS.map((c) => c.credits).join(" ") +
    ` The editions are public domain; Perseus’s encodings are ${CC_BY_SA}. Latin annotation of Vergil, Horace and ` +
    `Cicero: LASLA, Université de Liège, as converted by CIRCSE (LASLA v1.0.1), ${CC_BY_NC_SA}; of Boethius: UDPipe’s ` +
    `output, ${CC_BY_NC_SA}. The Latin word data may be reused only non-commercially, with attribution and under ` +
    "the same licence. Dictionaries: Frieze’s Aeneid vocabulary " +
    `(1902), revised by Dickinson College Commentaries, and Lewis and Short (1879) via Perseus, both ${CC_BY_SA}.`,
  corpus: "the Latin texts",
  searchHint: "Macrons, case and the letters v and j are optional: <i>uirum</i> finds <i>virum</i>, " +
    "<i>iuppiter</i> finds <i>Iuppiter</i>.",
  searchPlaceholder: "e.g. arma virumque, carpe diem, friendship",
  countNote: "Counts use LASLA’s annotation, and for Boethius the hand-checked tagging in LASLA’s conventions. A word " +
    "with an enclitic (<i>virumque</i>) counts once for each of its " +
    "words, and a word broken across two lines once for each part. Where the printed text differs from LASLA’s " +
    "edition, a word counts as probable when its candidate analyses from elsewhere in the Latin texts agree on one " +
    "lemma. Glosses come from Frieze’s Aeneid vocabulary (Dickinson College Commentaries, CC BY-SA 4.0), or else " +
    "from Lewis and Short.",
  sides: [{ id: "la", role: "source", label: "Latin" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: COLLECTIONS.map((c) => c.info),
  groups: COLLECTIONS.flatMap((c) => c.groups),
  works: COLLECTIONS.flatMap((c) => c.works),
  sourceNotes: {
    a: `<span class="badge" title="The text prints a different word from LASLA’s edition here; LASLA annotates this written form this way elsewhere in the Latin texts">candidate</span>`,
  },
};
