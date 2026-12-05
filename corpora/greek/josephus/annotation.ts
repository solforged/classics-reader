// Where the Perseus texts of Josephus or GLAUx's annotation of them need repair (corpora/greek/prose.ts ProseAnnotation).
// Every entry is keyed by section ("Joseph. Ap. 1.74") and the build throws on one it does not use. Whiston's English is
// divided only at his chapters, so each section of the Greek within one takes its English from the words that open it
// (ENGLISH_SPLITS).
import type { ProseAnnotation } from "../prose";

export const ANNOTATION: ProseAnnotation = {
  TEXT_FIXES: {
    "Joseph. Ap. 1.231": [["ξ[στιγμα]ʹ", "ξϛʹ"]], // sixty-six: Perseus spells out the stigma
  },
  // Niese's numerals take a keraia (lib/prose.ts), GLAUx's do not; GLAUx reads Perseus's ξ[στιγμα] as one word.
  VARIANTS: {
    "Joseph. Ap. 1.231 νθʹ": "νθ",
    "Joseph. Ap. 1.231 ξϛʹ": "ξστιγμα",
    "Joseph. Ap. 1.243 κʹ": "κ",
  },
  TAG_PATCHES: {
    // Manetho's Egyptian words: hyk, king or captive; sos, shepherd; hak, captive. Sos takes the lemma of Ὑκσώς, whose
    // entry gives Manetho's gloss: as σώς, the dictionaries' lookup would find σῶς, safe.
    "Joseph. Ap. 1.82 σὼς": [{ lemma: "Ὑκσώς", postag: "n--------" }], // not σός, your
    "Joseph. Ap. 1.83 ϋκ": [{ lemma: "υκ", postag: "n--------" }],
    "Joseph. Ap. 1.83 ὓκ": [{ lemma: "υκ", postag: "n--------" }],
    "Joseph. Ap. 1.83 ἃκ": [{ lemma: "ἅκ", postag: "n--------" }], // not ἐκ
    // Compound numerals, which GLAUx spells with a keraia or a grave accent.
    "Joseph. Ap. 1.96 τριακονταὲξ": [{ lemma: "τριακονταέξ" }],
    "Joseph. Ap. 1.97 ἑξηκονταὲξ": [{ lemma: "ἑξηκονταέξ" }],
    "Joseph. Ap. 1.98 δεκαεννέα": [{ lemma: "δεκαεννέα" }],
    "Joseph. Ap. 1.231 ξϛʹ": [{ lemma: "ξϛʹ", postag: "m--------" }],
    "Joseph. Ap. 1.243 κʹ": [{ lemma: "εἴκοσι", postag: "m--------" }], // twenty, not the letter kappa
  },
  LEMMA_FIXES: {
    "ειἰκοσιε͂ς": "εἰκοσιείς", // εἰκοσιὲν, twenty-one
    "συμμέ-μίαμμαι": "συμμιαίνω",
  },
  NO_ENTRY: {
    "υκ": "hyk, the Egyptian word that Manetho glosses as king, and another copy as captive",
    "ἅκ": "hak, the Egyptian word that another copy of Manetho glosses as captive",
    "μῶϋ": "mou, the Egyptian word for water, from which Josephus derives the name of Moses",
    "προκατονομάζω": "name beforehand (LSJ prints it προκατονομάξω)",
    "ἐγχωρίζω": "set apart, separate, as Niese’s text reads here; the dictionaries list only ἐκχωρίζω",
    "ὁποθενδηποτοῦν": "from whatever place, from anywhere at all",
    "δεκαοκτώ": "eighteen",
    "δεκαεννέα": "nineteen",
    "τριακονταέξ": "thirty-six",
    "νθʹ": "fifty-nine, in Greek numerals",
    "ξϛʹ": "sixty-six, in Greek numerals",
    "ἑξηκονταέξ": "sixty-six",
    "ἐνενηκοντατρεῖς": "ninety-three",
  },
  MISSING: {},
  EXTRA: {},
  SECTION_NUMBERS: {},
  ENGLISH_SPLITS: {
    // Manetho on the shepherd kings (Whiston's chapter 14).
    "Joseph. Ap. 1.74": "Now this Manetho, in the second book",
    "Joseph. Ap. 1.75": "“There was a king of ours",
    "Joseph. Ap. 1.76": "So when they had gotten those that governed us",
    "Joseph. Ap. 1.77": "At length they made one of themselves king",
    "Joseph. Ap. 1.78": "and as he found in the Saite Nomos",
    "Joseph. Ap. 1.79": "Thither Salatis came in summer time",
    "Joseph. Ap. 1.80": "after him reigned another, whose name was Beon",
    "Joseph. Ap. 1.81": "after all these reigned Assis",
    "Joseph. Ap. 1.82": "This whole nation was styled HYCSOS",
    "Joseph. Ap. 1.83": "but some say that these people were Arabians",
    "Joseph. Ap. 1.84": "[But Manetho goes on]",
    "Joseph. Ap. 1.85": "After these,” he says",
    "Joseph. Ap. 1.86": "He says further, “That under a king",
    "Joseph. Ap. 1.87": "Manetho says, “That the shepherds built a wall",
    "Joseph. Ap. 1.88": "but that Thummosis the son of Alisphragmuthosis",
    "Joseph. Ap. 1.89": "and that, after this composition was made",
    "Joseph. Ap. 1.90": "but that as they were in fear of the Assyrians",
    "Joseph. Ap. 1.91": "Now Manetho, in another book of his",
    "Joseph. Ap. 1.92": "Nor was it without reason that they were called Captives",
    // The kings after the shepherds (chapter 15).
    "Joseph. Ap. 1.94": "and thus he speaks",
    "Joseph. Ap. 1.95": "after whom came Amenophis, for twenty years",
    "Joseph. Ap. 1.96": "after him was Thmosis",
    "Joseph. Ap. 1.97": "then was Acencheres, for twelve years and five months",
    "Joseph. Ap. 1.98": "after him Amenophis, for nineteen years",
    "Joseph. Ap. 1.99": "while he made an expedition against Cyprus",
    "Joseph. Ap. 1.100": "But after some considerable time, Armais",
    "Joseph. Ap. 1.101": "But then he who was set over the priests",
    "Joseph. Ap. 1.102": "The country also was called from his name",
    // Josephus's reckoning (chapter 16).
    "Joseph. Ap. 1.104": "Manetho, therefore, hears this testimony",
    "Joseph. Ap. 1.105": "but then, as to those things which Manetbo adds",
    // Manetho on the lepers and Osarsiph (chapter 26).
    "Joseph. Ap. 1.228": "I mean Manetho",
    "Joseph. Ap. 1.229": "but after this he permits himself",
    "Joseph. Ap. 1.230": "for he mentions Amenophis",
    "Joseph. Ap. 1.231": "for Tethmosis was king",
    "Joseph. Ap. 1.232": "When Manethe therefore had acknowledged",
    "Joseph. Ap. 1.233": "Manethe adds",
    "Joseph. Ap. 1.234": "that the king was pleased with this injunction",
    "Joseph. Ap. 1.235": "whom he sent to those quarries",
    "Joseph. Ap. 1.236": "but that still this Amenophis",
    "Joseph. Ap. 1.237": "After which he writes thus verbatim",
    "Joseph. Ap. 1.238": "But when these men were gotten into it",
    "Joseph. Ap. 1.239": "He then, in the first place, made this law",
    "Joseph. Ap. 1.240": "When he had made such laws as these",
    "Joseph. Ap. 1.241": "while he did himself take into his friendship",
    "Joseph. Ap. 1.242": "He also promised that he would, in the first place",
    "Joseph. Ap. 1.243": "These shepherds were all very glad of this message",
    "Joseph. Ap. 1.244": "and, in the first place, he assembled the multitude",
    "Joseph. Ap. 1.245": "he also sent his son Sethos",
    "Joseph. Ap. 1.246": "but thinking that would be to fight against the gods",
    "Joseph. Ap. 1.247": "on which account he received him",
    "Joseph. Ap. 1.248": "And this was the state of things in Ethiopia",
    "Joseph. Ap. 1.249": "for they did not only set the cities and villages on fire",
    "Joseph. Ap. 1.250": "It was also reported that the priest",
    // Josephus begins his answer (chapter 27).
    "Joseph. Ap. 1.252": "These and the like accounts are written by Manetho",
    "Joseph. Ap. 1.253": "But that. those Egyptians",
    // Manetho's tale retold and mocked (chapter 28).
    "Joseph. Ap. 1.255": "but for the heavenly gods, how could he see them",
    "Joseph. Ap. 1.256": "However, the prophet by whose means",
    "Joseph. Ap. 1.257": "and as to eighty thousand lepers",
    "Joseph. Ap. 1.258": "He says further, that “this prophet slew himself",
    "Joseph. Ap. 1.259": "nay, how came he not to contradict the king",
    "Joseph. Ap. 1.260": "The king, although he had been informed",
    "Joseph. Ap. 1.261": "whither when they were gone in crowds",
    "Joseph. Ap. 1.262": "Manetho adds also, that “this priest sent to Jerusalem",
    "Joseph. Ap. 1.263": "He says also that “the Egyptians came",
    "Joseph. Ap. 1.264": "He says further, that “the people of Jerusalem",
    "Joseph. Ap. 1.265": "and for that priest who settled their polity",
    "Joseph. Ap. 1.266": "He then says that “on the thirteenth year",
    // The improbabilities of the tale (chapter 29).
    "Joseph. Ap. 1.268": "However, had they ever so much hated him",
    "Joseph. Ap. 1.269": "Nay still, if they had resolved to fight with the men",
    "Joseph. Ap. 1.270": "Yet are we beholden to Manethe",
    "Joseph. Ap. 1.271": "But still how absurd is it to suppose",
    "Joseph. Ap. 1.272": "What friendship, I pray",
    "Joseph. Ap. 1.273": "Now had these men been in want",
    "Joseph. Ap. 1.274": "on the contrary, he saith himself",
    "Joseph. Ap. 1.275": "He then says, that “those who came from Jerusalem",
    "Joseph. Ap. 1.276": "However, “Amenophis, some time afterward",
    "Joseph. Ap. 1.277": "and as if those that had conquered it by war",
    // Moses was no leper (chapter 31).
    "Joseph. Ap. 1.280": "although it had been demonstrated out of their records",
    "Joseph. Ap. 1.281": "But now that he was not subject in his body",
    "Joseph. Ap. 1.282": "nay, more, if any one of their disease be healed",
    "Joseph. Ap. 1.283": "although it were to be expected that, on the contrary",
    "Joseph. Ap. 1.284": "Nor;was it only those leprous people",
    "Joseph. Ap. 1.285": "How can it then be supposed that Moses",
    "Joseph. Ap. 1.286": "Nor indeed is that other notion of Manetho",
    "Joseph. Ap. 1.287": "I think, therefore, I have made it sufficiently evident",
  },
  ENGLISH_JOINS: {},
  SKIPPED: {},
};
