// Builds Lucian for the Ancient Greek reader (corpora/greek/build.ts) from GLAUx alone (lib/glaux-text.ts): the first
// book of the True Histories beside the reader's own English (<work>.en.md), a section or a few per row. GLAUx's file
// holds both books; the build takes the first.
import { join } from "node:path";
import { buildGlauxText, glauxTextLemmas, type GlauxTextCollection } from "../lib/glaux-text";
import { lucian } from "./site";
import { glauxFile } from "./sources";

const LUCIAN: GlauxTextCollection = {
  id: "lucian",
  noteKey: "tr",
  works: lucian.works.map((info) => ({
    info, glaux: glauxFile, english: join(import.meta.dir, `${info.slug}.en.md`), select: (token) => token.book === "1",
  })),
  // GLAUx's lemmas the dictionaries do not list, by the lemma they list (ἀπoβρέχω has a Latin o).
  LEMMA_FIXES: {
    "γυμνάσιος": "γυμνάσιον",
    "οἷον": "οἷος",
    "ἐνεσθίω": "ἐσθίω",
    "αὐθημερόν": "αὐθήμερος",
    "ποτόν": "ποτός",
    "ἀπoβρέχω": "ἀποβρέχω",
    "μεσόγαια": "μεσόγαιος",
  },
  NO_ENTRY: {
    "γαστροκνημία": "“calf of the leg”, where the Moon-men carry their unborn: a word neither dictionary lists",
  },
};

export const lemmas = (): Promise<Set<string>> => glauxTextLemmas(LUCIAN);
export const build = () => buildGlauxText(LUCIAN);
