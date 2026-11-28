// Ancient Greek: one reader for every Greek text, each author a collection (corpora/greek/<collection>/site.ts) with
// its own edition, annotation and translation. The collections share the dictionaries, the inflection tables, the
// lexicon and search (corpora/greek/build.ts).
import type { Collection, ReaderSite } from "../../src/sites/types";
import { anna } from "./anna/site";
import { epictetus } from "./epictetus/site";
import { herodotus } from "./herodotus/site";
import { hesiod } from "./hesiod/site";
import { homer } from "./homer/site";
import { marcus } from "./marcus/site";
import { pindar } from "./pindar/site";
import { plutarch } from "./plutarch/site";
import { thucydides } from "./thucydides/site";
import { xenophon } from "./xenophon/site";

const COLLECTIONS: readonly Collection[] = [homer, hesiod, pindar, herodotus, thucydides, xenophon, plutarch, epictetus, marcus, anna];
const CC_BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';

export const site: ReaderSite = {
  id: "greek",
  name: "Ancient Greek",
  shortName: "Ancient Greek",
  homeTitle: "Ancient Greek: Homer, Hesiod, Pindar, Herodotus, Thucydides, Xenophon, Plutarch, Epictetus, Marcus Aurelius and Anna Komnene in Greek and English",
  description: "Read Homer’s Iliad and Odyssey, Hesiod’s Works and Days and Theogony, Pindar’s victory odes, " +
    "the histories of Herodotus and Thucydides, Xenophon’s Hellenica and Anabasis, Plutarch’s Parallel Lives, Epictetus’s " +
    "Discourses and Enchiridion, Marcus Aurelius’s Meditations and the opening of Anna Komnene’s Alexiad in Greek with facing English translations, word-by-word grammar, dictionaries, " +
    "and full-text search.",
  eyebrow: "Ὅμηρος · Ἡσίοδος · Πίνδαρος · Ἡρόδοτος · Θουκυδίδης · Ξενοφῶν · Πλούταρχος · Ἐπίκτητος · Μάρκος Αὐρήλιος · Ἄννα Κομνηνή",
  lede: "Greek poetry, history, biography and philosophy with facing English: the first books of Homer’s Iliad and Odyssey, " +
    "Hesiod’s Works and Days and Theogony, Pindar’s victory odes, the whole of Herodotus’s Histories and Thucydides’ " +
    "Peloponnesian War, Xenophon’s Hellenica and Anabasis, all of Plutarch’s Parallel Lives, Epictetus’s Discourses and Enchiridion as Arrian recorded them, Marcus Aurelius’s Meditations, and the prologue and first " +
    "twelve books of Anna Komnene’s Alexiad. Click any Greek word for its lemma, grammar and dictionary entries: " +
    "Autenrieth’s Homeric Dictionary for Homer’s words, the Middle Liddell and the LSJ. Homer and Hesiod use " +
    "hand-annotated Perseus treebank data; the Alexiad’s annotation is a tagger’s, not checked word by word.",
  credits: `${COLLECTIONS.map((c) => c.credits).join(" ")} Perseus’s encodings are ${CC_BY_SA}. Dictionaries: ` +
    "Autenrieth’s <i>Homeric Dictionary</i> (1891), as Perseus publishes it; the Middle Liddell (1889) and Liddell, " +
    `Scott and Jones’s <i>Greek-English Lexicon</i> (1940), Perseus’s editions, ${CC_BY_SA}.`,
  corpus: "the Greek texts",
  searchHint: "Accents, breathings and capitals are optional: <i>μηνιν</i> finds <i>μῆνιν</i>, " +
    "<i>αχιλλευς</i> finds <i>Ἀχιλλεύς</i>.",
  searchPlaceholder: "e.g. μῆνιν, Ἀχιλλεύς, wrath",
  countNote: "Counts use the Perseus Ancient Greek Dependency Treebank for Homer, its GLAUx version for Hesiod, and the collections’ own annotations for the other works. " +
    "A written word that the annotation divides (<i>οὐδέ</i> as <i>οὐ</i> + <i>δέ</i>, a crasis as its two words) counts once for each of its words. Glosses come from Autenrieth’s Homeric Dictionary for Homer’s words, " +
    "then the Middle Liddell and the LSJ.",
  sides: [{ id: "grc", role: "source", label: "Greek" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: COLLECTIONS.map((c) => c.info),
  groups: COLLECTIONS.flatMap((c) => c.groups),
  works: COLLECTIONS.flatMap((c) => c.works),
  sourceNotes: {},
};
