// Builds Plato for the Ancient Greek reader (corpora/greek/build.ts) from GLAUx alone (lib/glaux-text.ts), each work
// beside the reader's own English (<work>.en.md), one Stephanus section per row.
import { join } from "node:path";
import { buildGlauxText, glauxTextLemmas, type GlauxTextCollection } from "../lib/glaux-text";
import { plato } from "./site";
import { glauxFile, type PlatoWork } from "./sources";

const PLATO: GlauxTextCollection = {
  id: "plato",
  noteKey: "tr",
  works: plato.works.map((info) => ({
    info, glaux: glauxFile(info.slug as PlatoWork), english: join(import.meta.dir, `${info.slug}.en.md`),
  })),
  // Deponents GLAUx lemmatizes in the active, a perfect of στερέω it misreads (ἐστερῆσθαι, Cri. 44b), and ἀφίημι with
  // a rough breathing. In the Ion, GLAUx garbles the lemma of ᾄδω (532d–536b) and of Ἔρεβόσδε (539a), and files two
  // adjectives under forms the dictionaries do not list.
  LEMMA_FIXES: {
    "ἀπολογέω": "ἀπολογέομαι", "προσχράω": "προσχράομαι", "εἰστερέω": "στερέω", "ἁφίημι": "ἀφίημι",
    "αἱͅδω": "ἀείδω", "ᾁδω": "ἀείδω", "γιᾁδσκω": "ἀείδω", "αιγ̔ͅδσκω": "ἀείδω", "ρίβοσδτω": "Ἔρεβος",
    "σιδήριος": "σιδήρεος", "πλάγιον": "πλάγιος",
  },
  NO_ENTRY: {},
};

export const lemmas = (): Promise<Set<string>> => glauxTextLemmas(PLATO);
export const build = () => buildGlauxText(PLATO);
