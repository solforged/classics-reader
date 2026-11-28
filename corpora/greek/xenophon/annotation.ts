// Where the Perseus texts of the Anabasis or GLAUx's annotation of them need repair (corpora/greek/prose.ts
// ProseAnnotation). Every entry is keyed by section ("Xen. Anab. 1.1.1") and the build throws on one it does not use,
// and on a token with no lemma or tag that is not listed here.
import type { ProseAnnotation } from "../prose";

export const ANNOTATION: ProseAnnotation = {
  TEXT_FIXES: {},
  VARIANTS: {},
  TAG_PATCHES: {},
  // GLAUx's lemmas that are not a dictionary's headword: a form or a substantive for its word (εἴωθα, πλησίον), a
  // spelling the dictionaries list otherwise (δεκαπέντε, listed as πεντεκαίδεκα), or a verb guessed from an unusual
  // form (εἰσαείδω for εἰσῇσαν, of εἴσειμι).
  LEMMA_FIXES: {
    "οἵᾳπερ": "οἷος",
    "ὁσάσπηρ": "ὅσος",
    "ὁσόυσπηρ": "ὅσος",
    "παλτόν": "παλτός",
    "πλησίον": "πλησίος",
    "ἱππικόν": "ἱππικός",
    "ποτόν": "ποτός",
    "ἐγχειρίδιον": "ἐγχειρίδιος",
    "αὐθημερόν": "αὐθήμερος",
    "μεσόγεια": "μεσόγαιος",
    "εὐτάκτως": "εὔτακτος",
    "τοιγαροῦν": "τοιγάρ",
    "γήλοφον": "γήλοφος",
    "σκύταλος": "σκύταλον",
    "κυζικηνός": "Κυζικηνός",
    "ἕκπηχυς": "ἑξάπηχυς", // ἕξπηχυ (5.4.12)
    "εἴωθα": "ἔθω",
    "δεκαπέντε": "πεντεκαίδεκα",
    "εἰσαείδω": "εἴσειμι", // εἰσῇσαν (1.7.8, 7.3.33)
    "ἐπιπαραείδω": "ἐπιπάρειμι", // ἐπιπαρῇσαν (3.4.23)
    "ἀντιπαραείδω": "ἀντιπάρειμι", // ἀντιπαρῇσαν (4.3.17)
    "διαβάω": "διαβαίνω", // διαβαῖεν
    "ἐνθυμόω": "ἐνθυμέομαι", // ἐνθυμοῦνται (3.1.24)
    "ἐνεσθίω": "ἐμφαγεῖν", // ἐμφαγόντας, ἐμφάγοιεν
    "διαγκυλόω": "διαγκυλόομαι", // διηγκυλωμένους
    "ἀντεμπλέω": "ἀντεμπίπλημι", // ἀντεμπλήσαντες (4.5.28)
    "περισίζω": "περσίζω", // περσίζοντος, “speaking Persian” (4.5.34)
    "μαχέομαι": "μάχομαι", // μαχοῦνται
    "προίδημαι": "προοράω", // προΐδηται (6.1.8)
    "ὀρχέω": "ὀρχέομαι", // ὠρχεῖτο
    "ἐπιλίπτομαι": "ἐπιλείπω", // ἐπέλιπεν (6.4.16)
    "κατοράω": "καθοράω",
    "ἐξενίζω": "ξενίζω", // ἐξένιζε (7.6.3)
    "ἀπαχθέω": "ἀπεχθάνομαι", // ἀπηχθημένος, ἀπήχθημαι
    "προνοόω": "προνοέω", // προυνοούμην (7.7.37)
  },
  NO_ENTRY: {},
  MISSING: {},
  EXTRA: {},
  SECTION_NUMBERS: {},
  ENGLISH_SPLITS: {},
  ENGLISH_JOINS: {},
  SKIPPED: {},
};
