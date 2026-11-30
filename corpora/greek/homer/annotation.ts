// Where GLAUx's annotation of Homer is incomplete or wrong, or its text differs from the printed edition. The build
// throws on a token with no lemma or tag that is not listed here, and on an entry that is never used. The tag repairs
// come from tools/review.ts: each word where GLAUx and AGDT disagree was read in its line, and GLAUx's analysis kept
// unless it is wrong. Its conventions are kept: Homer's ὁ is an article, πατρίς in πατρίδα γαῖαν a noun, a nominative
// that addresses (Ἠέλιος) a vocative.
import type { GlauxWord } from "../../../packs/grc/build/glaux";

/** A repair to one token: the fields it replaces. */
export interface Patch {
  lemma?: string;
  postag?: string;
}

/**
 * Tokens GLAUx tags wrongly, by "poem book.line printed-word": one patch per token of the printed word (null: the
 * token is fine). A tag is nine positions (packs/grc/build/agdt.ts).
 */
export const TAG_PATCHES: Readonly<Record<string, readonly (Patch | null)[]>> = {
  // Iliad 1
  "Il. 1.8 σφωε": [{ postag: "p3d---ca-" }], // dual: the two, Agamemnon and Achilles
  "Il. 1.94 ἠτίμησʼ": [{ lemma: "ἀτιμάω" }], // aorist in -ησ-, of ἀτιμάω (ἀτιμάζω makes ἠτίμασε)
  "Il. 1.103 ἀχνύμενος": [{ lemma: "ἄχνυμαι" }],
  "Il. 1.114 χερείων": [{ postag: "a-s---fnc" }], // comparative: Chryseis is not inferior to her
  "Il. 1.241 ἀχνύμενός": [{ lemma: "ἄχνυμαι" }],
  "Il. 1.280 γείνατο": [{ lemma: "γείνομαι" }], // θεὰ δέ σε γείνατο μήτηρ: bore, not became
  "Il. 1.356 ἠτίμησεν": [{ lemma: "ἀτιμάω" }],
  "Il. 1.418 αἴσῃ": [{ lemma: "αἶσα" }], // κακῇ αἴσῃ, an evil lot, not the goddess Αἶσα
  "Il. 1.507 ἠτίμησεν": [{ lemma: "ἀτιμάω" }],
  "Il. 1.576 χερείονα": [{ postag: "a-p---nnc" }], // τὰ χερείονα νικᾷ
  "Il. 1.588 ἀχνύμενός": [{ lemma: "ἄχνυμαι" }],
  // Iliad 2
  "Il. 2.8 βάσκʼ": [{ lemma: "βάσκω" }], // βάσκʼ ἴθι
  "Il. 2.143 πᾶσι": [{ postag: "a-p---md-" }], // the men, ὅσοι οὐ βουλῆς ἐπάκουσαν
  "Il. 2.165 ἀμφιελίσσας": [{ postag: "a-p---fa-" }], // the epithet of νῆας
  "Il. 2.181 ἀμφιελίσσας": [{ postag: "a-p---fa-" }],
  "Il. 2.226 πλεῖαί": [{ lemma: "πλέως" }], // the huts are full of bronze
  "Il. 2.240 ἠτίμησεν": [{ lemma: "ἀτιμάω" }],
  "Il. 2.422 πρῶτα": [{ postag: "a-p---nas" }], // πρῶτα, superlative
  "Il. 2.572 πρῶτʼ": [{ postag: "a-p---nas" }],
  "Il. 2.679 Θεσσαλοῦ": [{ postag: "n-s---mg-" }], // Thessalus, son of Heracles
  "Il. 2.702 πρώτιστον": [{ postag: "a-s---mas" }],
  "Il. 2.809 ὠΐγνυντο": [{ postag: "v3piip---" }], // the gates were opened
  "Il. 2.832 οὓς": [{ lemma: "ἑός", postag: "a-p---ma-" }], // οὐδὲ οὓς παῖδας ἔασκε: his own sons
  "Il. 2.837 Ἄσιος": [{ postag: "n-s---mn-" }], // Asius son of Hyrtacus
  "Il. 2.838 Ἄσιος": [{ postag: "n-s---mn-" }],
  // Iliad 3
  "Il. 3.49 αἰχμητάων": [{ postag: "n-p---mg-" }],
  "Il. 3.163 πρότερόν": [{ postag: "a-s---mac" }], // πρότερόν τε πόσιν: her former husband
  "Il. 3.238 γείνατο": [{ lemma: "γείνομαι" }],
  "Il. 3.248 Ἰδαῖος": [{ postag: "n-s---mn-" }], // the herald Idaeus
  "Il. 3.305 Ἴλιον": [{ postag: "n-s---fa-" }], // Ἴλιον ἠνεμόεσσαν
  "Il. 3.315 πρῶτον": [{ postag: "a-s---nas" }],
  "Il. 3.385 ἑανοῦ": [{ postag: "n-s---mg-" }], // the robe, νεκταρέου ἑανοῦ
  "Il. 3.446 ἔραμαι": [{ lemma: "ἔραμαι" }],
  // Odyssey 1
  "Od. 1.6 ἐρρύσατο": [{ lemma: "ῥύομαι" }], // he could not save his companions
  "Od. 1.34 σφῇσιν": [{ lemma: "σφός", postag: "a-p---fd-" }], // σφῇσιν ἀτασθαλίῃσιν
  "Od. 1.60 τʼ": [{ lemma: "σύ", postag: "p2s---cd-" }], // τοι: did not Odysseus please you?
  "Od. 1.87 ταλασίφρονος": [{ postag: "a-s---mg-" }], // Ὀδυσσῆος ταλασίφρονος
  "Od. 1.99 χαλκῷ": [{ lemma: "χαλκός" }], // ὀξέϊ χαλκῷ
  "Od. 1.161 πύθεται": [{ lemma: "πύθω", postag: "v3spip---" }], // the bones rot in the rain
  "Od. 1.168 φῇσιν": [{ postag: "v3spsa---" }], // εἴ πέρ τις … φῇσιν
  "Od. 1.223 ἐγείνατο": [{ lemma: "γείνομαι" }],
  "Od. 1.356 σʼ": [{ postag: "a-p---na-" }], // τὰ σʼ αὐτῆς ἔργα
  "Od. 1.424 κακκείοντες": [{ lemma: "κατακείω" }], // they went to lie down
  // Odyssey 2
  "Od. 2.53 Ἰκαρίου": [{ postag: "n-s---mg-" }], // Icarius, Penelope's father
  "Od. 2.133 Ἰκαρίῳ": [{ postag: "n-s---md-" }],
  "Od. 2.148 πνοιῇς": [{ postag: "n-p---fd-" }], // μετὰ πνοιῇς ἀνέμοιο
  "Od. 2.182 οὐδέ": [{ postag: "d--------" }, null], // οὐ, not a conjunction
  "Od. 2.206 οὐδὲ": [{ postag: "d--------" }, null],
  "Od. 2.363 φίλε": [{ postag: "a-s---mv-" }], // φίλε τέκνον: the masculine vocative
  // Odyssey 3
  "Od. 3.44 δαίτης": [{ lemma: "δαίτη" }],
  "Od. 3.184 φίλε": [{ postag: "a-s---mv-" }],
  "Od. 3.396 κακκείοντες": [{ lemma: "κατακείω" }],
  "Od. 3.472 οἰνοχοεῦντες": [{ lemma: "οἰνοχοέω" }], // -εῦντες, contracted from -έοντες
};

/**
 * GLAUx's tokens where its text differs from the printed one, by "poem book.line GLAUx-form", repaired before they
 * are aligned: the printed spelling (with the analysis it needs), or null for a token the printed text lacks.
 */
export const TOKEN_FIXES: Readonly<Record<string, (Patch & { form?: string }) | null>> = {
  "Od. 3.187 κα-": null, // GLAUx reads κοὐδέ (καὶ οὐδέ), Murray οὐδέ
  "Od. 3.187 κοὐ": { form: "οὐ" },
  "Od. 3.373 ὀφθαλμοῖς": { form: "ὀφθαλμοῖσι" },
};

/** Printed words GLAUx leaves out (its text lacks them), by "poem book.line printed-word": their analysis. */
export const MISSING: Readonly<Record<string, Required<Patch>>> = {
  "Od. 3.139 δʼ": { lemma: "δέ", postag: "b--------" }, // οἱ δʼ ἦλθον
};

/** GLAUx lemmas no dictionary here lists under that spelling, by GLAUx's lemma: the headword. Applied to every token. */
export const LEMMA_FIXES: Readonly<Record<string, string>> = {
  "μεταλέγω": "μετεῖπον", // Epic μετέειπε, as in Hesiod: the dictionaries list the aorist
  "ἀπρίατος": "ἀπριάτην", // the adverb (ἀπριάτην ἀνάποινον, Il. 1.99), which the dictionaries list under this form
  "συμφράζω": "συμφράζομαι", // the dictionaries list the middle, as in Hesiod
  "καλλιγύναικος": "καλλιγύναιξ", // a form for the lemma
  "ἐλίκωψ": "ἑλίκωψ", // the breathing
};

/** Lemmas that GLAUx files under the wrong word class wherever they stand, by lemma: the class (its tag's first letter). */
export const CLASS_FIXES: Readonly<Record<string, string>> = {
  "Ἴλιος": "n", // Troy, which GLAUx tags as an adjective
};

/** Lemmas that no dictionary here lists, with the reason; the build throws on any other, and on one that is listed. */
export const NO_ENTRY: Readonly<Record<string, string>> = {};

/** True when the token has no usable lemma or part of speech. */
export const untagged = (token: GlauxWord): boolean => !token.lemma || token.postag[0] === "-" || token.postag[0] === "x";
