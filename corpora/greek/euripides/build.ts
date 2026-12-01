// Builds Euripides for the Ancient Greek reader (corpora/greek/build.ts) from GLAUx alone (lib/glaux-text.ts), each play
// beside the reader's own English (<work>.en.md), a speech, exchange or strophe per row, each turn under its speaker.
import { join } from "node:path";
import { buildGlauxText, glauxTextLemmas, type GlauxTextCollection } from "../lib/glaux-text";
import { euripides } from "./site";
import { glauxFile, type EuripidesWork } from "./sources";

const EURIPIDES: GlauxTextCollection = {
  id: "euripides",
  noteKey: "tr",
  works: euripides.works.map((info) => ({
    info, glaux: glauxFile(info.slug as EuripidesWork), english: join(import.meta.dir, `${info.slug}.en.md`), verse: true,
  })),
  // GLAUx's lemmas the dictionaries do not list, by the lemma they list (in the Bacchae, a cry, an epic accusative,
  // an aorist of ἀνίημι, a mistyped compound, a short adjective and an epic aorist of κατακτείνω).
  LEMMA_FIXES: {
    "αὐδάομαι": "αὐδάω",
    "παραμφιΐσχω": "παραμπέχω",
    "προδέω": "προδίδωμι",
    "παρηΐδα": "παρηίς",
    "εἶ’": "εἶα",
    "εὐοἵς": "εὐοῖ",
    "γέλων": "γέλως",
    "ἀνέζομαι": "ἀνίημι",
    "συνΒακχεύω": "συμβακχεύω",
    "σωφρώ": "σώφρων",
    "κατακτ́ω": "κατακτείνω",
  },
  NO_ENTRY: {
    "παιδολέτειρα": "“child-slayer” (Med. 849): the LSJ names it only under παιδολέτις",
    "φρενοβαρής": "“heavy of heart” (Med. 1265): a compound neither dictionary lists",
    "προβάκχε": "“leader of the Bacchants” (Ba. 413, πρόβακχε): neither dictionary lists it",
    "θηραγρευτᾶς": "“hunter of beasts” (Ba. 1020): neither dictionary lists it",
  },
  // A stray mark in GLAUx's transcription after Med. 679, which Murray does not print.
  SLIPS: { "376.100495475": "G?" },
  // GLAUx writes the second child's cue at Med. 1272 in lower case and unaccented, and one of Dionysus' unaccented.
  SPEAKERS: { "παις β": "Παῖς β", "Διονυσος": "Διόνυσος" },
};

export const lemmas = (): Promise<Set<string>> => glauxTextLemmas(EURIPIDES);
export const build = () => buildGlauxText(EURIPIDES);
