// One reader for the Latin texts, with one collection per author.
import type { Collection, ReaderSite } from "../../src/sites/types";
import { aquinas } from "./aquinas/site";
import { boethius } from "./boethius/site";
import { cicero } from "./cicero/site";
import { horace } from "./horace/site";
import { seneca } from "./seneca/site";
import { vergil } from "./vergil/site";

const COLLECTIONS: readonly Collection[] = [vergil, horace, cicero, seneca, boethius, aquinas];
const CC_BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const CC_BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

export const site: ReaderSite = {
  id: "latin",
  name: "Latin",
  shortName: "Latin",
  homeTitle: "Latin: Vergil, Horace, Cicero, Seneca, Boethius and Aquinas",
  description: "Read Vergil, Horace, Cicero, Seneca, Boethius and Aquinas with facing English translations, " +
    "word-by-word grammar, Lewis and Short, and full-text search.",
  eyebrow: "Vergilius · Horatius · Cicero · Seneca · Boethius · Thomas de Aquino",
  lede: "Read the twelve books of Vergil’s Aeneid, the four books of Horace’s Odes, Cicero’s speeches against " +
    "Catiline and his dialogues <i>On Old Age</i> and <i>On Friendship</i>, Seneca’s 124 letters to Lucilius, " +
    "Boethius’s <i>Consolation of Philosophy</i>, and Aquinas’s <i>Summa contra Gentiles</i>, selections from the " +
    "<i>Summa Theologiae</i> and two short works. Click a Latin word for available lemmas, grammar and dictionary entries.",
  credits: COLLECTIONS.map((c) => c.credits).join(" ") +
    ` Perseus’s encodings and Wikisource’s transcriptions are ${CC_BY_SA}. Latin annotation of Vergil, ` +
    `Horace, Cicero and Seneca: LASLA, Université de Liège, as converted by CIRCSE (LASLA v1.0.1), ${CC_BY_NC_SA}; of Boethius: UDPipe’s ` +
    `output, ${CC_BY_NC_SA}. Dictionaries: Frieze’s Aeneid vocabulary ` +
    `(1902), revised by Dickinson College Commentaries, and Lewis and Short (1879) via Perseus, both ${CC_BY_SA}.`,
  corpus: "the Latin texts",
  searchHint: "Macrons, case and the letters v and j are optional: <i>uirum</i> finds <i>virum</i>, " +
    "<i>iuppiter</i> finds <i>Iuppiter</i>.",
  searchPlaceholder: "e.g. arma virumque, carpe diem, friendship",
  countNote: "Counts use LASLA, Boethius’s hand-checked tags, and the Index Thomisticus Treebank for Aquinas. " +
    "Each part of an enclitic group (<i>virumque</i>) or a word broken across lines counts separately. A word " +
    "with only candidate readings counts as probable if they agree on one lemma. Glosses come from " +
    "Frieze’s Aeneid vocabulary (Dickinson College Commentaries, CC BY-SA 4.0), or else " +
    "from Lewis and Short.",
  sides: [{ id: "la", role: "source", label: "Latin" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: COLLECTIONS.map((c) => c.info),
  groups: COLLECTIONS.flatMap((c) => c.groups),
  works: COLLECTIONS.flatMap((c) => c.works),
  sourceNotes: {
    a: `<span class="badge" title="A reading attested for this written form elsewhere, not verified in this passage">candidate</span>`,
  },
};
