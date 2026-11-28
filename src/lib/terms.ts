// Short definitions of the grammatical terms emitted by the language packs' describeMorph() functions
// (Navigation Plan Phase 7), plus HTML auto-linking and coverage validation.
import type { MorphLabel } from "../lang/types";

export type TermCategory =
  | "Word classes"
  | "Cases"
  | "Number, gender & person"
  | "Tense & aspect"
  | "Mood & voice"
  | "Verb forms & inflection classes"
  | "Hebrew & Aramaic stems"
  | "Determiners, pronouns & particles"
  | "Degree, state & text notes";

export interface GrammarTerm {
  id: string;
  term: string;
  category: TermCategory;
  /** Additional surface phrases emitted by packs that should link to this definition. */
  aliases?: readonly string[];
  definition: string;
}

export const TERM_CATEGORIES: readonly TermCategory[] = [
  "Word classes",
  "Cases",
  "Number, gender & person",
  "Tense & aspect",
  "Mood & voice",
  "Verb forms & inflection classes",
  "Hebrew & Aramaic stems",
  "Determiners, pronouns & particles",
  "Degree, state & text notes",
];

export const GRAMMAR_TERMS: readonly GrammarTerm[] = [
  // ── Word classes ──────────────────────────────────────────────────────────────────────────────
  {
    id: "noun",
    term: "noun",
    category: "Word classes",
    aliases: ["noun of place or direction", "noun of time"],
    definition: "A word naming a person, thing, place, quality, or idea; inflected in many languages for case, number, and state, and belonging to a grammatical gender.",
  },
  {
    id: "proper-noun",
    term: "proper noun",
    category: "Word classes",
    aliases: ["personal name", "given name", "surname", "patronymic", "state name", "place name"],
    definition: "The specific name of a person, deity, people, or place (such as Aeneas, Óðinn, or Jerusalem).",
  },
  {
    id: "gentilic",
    term: "gentilic",
    category: "Word classes",
    aliases: ["gentilic noun"],
    definition: "A noun or adjective denoting a member of a tribe, nation, or place (in Biblical Hebrew, forms such as “Israelite” or “Moabite”).",
  },
  {
    id: "adjective",
    term: "adjective",
    category: "Word classes",
    aliases: ["adjectival (stative)", "participle used as an adjective"],
    definition: "A word modifying a noun; in inflected languages it agrees with its noun in gender, number, and case, and may mark comparative or superlative degree.",
  },
  {
    id: "adverb",
    term: "adverb",
    category: "Word classes",
    aliases: ["used adverbially", "temporal", "interrogative of reason or manner"],
    definition: "A word modifying a verb, adjective, clause, or another adverb—expressing time, place, manner, degree, or negation.",
  },
  {
    id: "verb",
    term: "verb",
    category: "Word classes",
    definition: "A word expressing an action, event, or state; inflected in most languages here for person, number, tense or aspect, mood, and voice.",
  },
  {
    id: "auxiliary-verb",
    term: "auxiliary verb",
    category: "Word classes",
    aliases: ["auxiliary"],
    definition: "A verb that combines with another verb to form a compound tense, passive voice, or modal expression.",
  },
  {
    id: "copula",
    term: "copula",
    category: "Word classes",
    definition: "A linking word joining a subject to its predicate (“to be”, or in Classical Chinese a copular verb or particle).",
  },
  {
    id: "pronoun",
    term: "pronoun",
    category: "Word classes",
    definition: "A word standing in place of a noun phrase (personal, demonstrative, relative, interrogative, reflexive, or indefinite).",
  },
  {
    id: "determiner",
    term: "determiner",
    category: "Word classes",
    definition: "A word accompanying a noun to specify reference, quantity, or possession (articles, demonstratives, possessives, quantifiers).",
  },
  {
    id: "article",
    term: "article",
    category: "Word classes",
    aliases: ["definite article", "indefinite article", "with suffixed article"],
    definition: "A determiner marking definiteness or indefiniteness; in Old Norse the definite article can attach directly to the end of a noun (“suffixed article”).",
  },
  {
    id: "numeral",
    term: "numeral",
    category: "Word classes",
    aliases: ["number", "cardinal", "cardinal number", "cardinal numeral", "ordinal", "ordinal number", "ordinal numeral", "collective", "distributive", "multiplicative", "fractional", "Roman numeral"],
    definition: "A word expressing count or order: cardinal (“three”), ordinal (“third”), collective (“pair, trio”), distributive (“three each”), multiplicative (“threefold”), or fractional.",
  },
  {
    id: "preposition",
    term: "preposition",
    category: "Word classes",
    aliases: ["adposition"],
    definition: "An uninflected word placed before (or, as a postposition/adposition, after) a noun phrase to mark its spatial, temporal, or grammatical relation, often governing a particular case.",
  },
  {
    id: "conjunction",
    term: "conjunction",
    category: "Word classes",
    aliases: ["coordinating conjunction", "subordinating conjunction", "coordinating"],
    definition: "A word joining words, phrases, or clauses—either coordinating equal elements (“and”, “but”) or subordinating a dependent clause (“because”, “if”).",
  },
  {
    id: "particle",
    term: "particle",
    category: "Word classes",
    aliases: [
      "subordinating particle", "affirmative particle", "demonstrative particle", "exhortative particle",
      "genitive particle", "interrogative particle", "marking particle", "negative particle",
      "nominalizing particle", "relative particle", "sentence-final particle", "sentence-initial particle",
      "exclamatory particle", "modal particle", "filler particle", "question particle", "plural marker",
      "passive marker", "perfective particle",
    ],
    definition: "An uninflected function word signalling clause structure, emphasis, mood, negation, questions, or discourse nuance.",
  },
  {
    id: "separable-verb-particle",
    term: "separable verb particle",
    category: "Word classes",
    definition: "A particle belonging to a verb but standing apart from it in the clause, as Middle High German ûf in er stuont ûf “he stood up”.",
  },
  {
    id: "interjection",
    term: "interjection",
    category: "Word classes",
    definition: "An exclamation standing outside regular clause syntax (such as “lo!”, “alas!”, or “O!”).",
  },
  {
    id: "infinitive-marker",
    term: "infinitive marker",
    category: "Word classes",
    definition: "A particle introducing an infinitive verb (Old Norse at, Old English tō).",
  },
  {
    id: "direct-object-marker",
    term: "direct-object marker",
    category: "Word classes",
    definition: "In Biblical Hebrew, the particle אֵת (ʾēṯ) placed before a definite direct object.",
  },
  {
    id: "suffix",
    term: "suffix",
    category: "Word classes",
    definition: "A bound morpheme attached to the end of a word (such as Hebrew pronominal or directional suffixes, or Classical Chinese descriptive suffixes).",
  },
  {
    id: "classifier",
    term: "classifier",
    category: "Word classes",
    aliases: ["classifier or unit of measure"],
    definition: "A measure word or classifier quantifying a noun in Classical Chinese.",
  },
  {
    id: "indeclinable",
    term: "indeclinable",
    category: "Word classes",
    definition: "A word that does not change form for case, number, gender, or tense.",
  },
  {
    id: "foreign-word",
    term: "foreign word",
    category: "Word classes",
    aliases: ["word of another language", "Aramaic", "Old Occitan", "Greek inflection"],
    definition: "A word borrowed from or written in another language within the text (such as Aramaic passages in the Tanakh, Old Occitan in Purgatorio 26, or Greek declension endings in Latin verse).",
  },
  {
    id: "unclassified-word",
    term: "unclassified word",
    category: "Word classes",
    aliases: ["other word", "word of unknown class", "punctuation", "punctuation mark", "symbol"],
    definition: "A token whose source edition or dictionary gives a headword without assigning a standard part of speech.",
  },

  // ── Cases ─────────────────────────────────────────────────────────────────────────────────────
  {
    id: "nominative",
    term: "nominative",
    category: "Cases",
    definition: "The case of the grammatical subject of a finite verb, and of predicate nouns or adjectives agreeing with it.",
  },
  {
    id: "genitive",
    term: "genitive",
    category: "Cases",
    aliases: ["takes genitive"],
    definition: "The case primarily marking possession, origin, partitive relation (“of”), or the complement of certain verbs and prepositions.",
  },
  {
    id: "dative",
    term: "dative",
    category: "Cases",
    aliases: ["takes dative"],
    definition: "The case of the indirect object, recipient, or beneficiary (“to”, “for”), and in Greek/Old Norse/Old English also many instrumental and locative uses.",
  },
  {
    id: "accusative",
    term: "accusative",
    category: "Cases",
    aliases: ["takes accusative", "object of a verb"],
    definition: "The case of the direct object of a transitive verb, extent of space or time, motion toward, or the object of prepositions.",
  },
  {
    id: "ablative",
    term: "ablative",
    category: "Cases",
    definition: "The case of separation (“from”), instrument or means (“with”, “by”), accompaniment, and location (especially in Latin and Sanskrit).",
  },
  {
    id: "vocative",
    term: "vocative",
    category: "Cases",
    definition: "The case of direct address, used when calling upon a person or thing.",
  },
  {
    id: "locative",
    term: "locative / prepositional",
    category: "Cases",
    aliases: ["locative", "prepositional"],
    definition: "The case indicating place where or time when (“in”, “at”, “on”)—full in Sanskrit, vestigial in Latin and Greek, and in Russian used exclusively after prepositions (the prepositional case).",
  },
  {
    id: "partitive",
    term: "partitive",
    category: "Cases",
    definition: "A specialized genitive form expressing an unspecified quantity or part of a substance (such as Russian чаю “some tea”).",
  },
  {
    id: "instrumental",
    term: "instrumental",
    category: "Cases",
    definition: "The case expressing the means, instrument, or companion with which an action is performed (Sanskrit, Old English, Old Church Slavonic, and Russian).",
  },
  {
    id: "compound-member",
    term: "compound member",
    category: "Cases",
    definition: "An uninflected prior stem inside a Sanskrit compound word (such as dharma- in dharmakṣetre).",
  },

  // ── Number, gender & person ───────────────────────────────────────────────────────────────────
  {
    id: "singular",
    term: "singular",
    category: "Number, gender & person",
    definition: "Grammatical number referring to one entity.",
  },
  {
    id: "dual",
    term: "dual",
    category: "Number, gender & person",
    definition: "Grammatical number specifically referring to two entities (used in Ancient Greek, Sanskrit, Biblical Hebrew, Classical Arabic, Old Norse, and Old English pronouns).",
  },
  {
    id: "plural",
    term: "plural",
    category: "Number, gender & person",
    definition: "Grammatical number referring to more than one (or, where a dual exists, more than two) entities.",
  },
  {
    id: "masculine",
    term: "masculine",
    category: "Number, gender & person",
    definition: "One of the grammatical noun genders; adjectives, participles, and pronouns inflect to agree with masculine nouns.",
  },
  {
    id: "feminine",
    term: "feminine",
    category: "Number, gender & person",
    definition: "One of the grammatical noun genders; adjectives, participles, and pronouns inflect to agree with feminine nouns.",
  },
  {
    id: "neuter",
    term: "neuter",
    category: "Number, gender & person",
    definition: "The third grammatical noun gender in Indo-European languages such as Latin, Greek, Sanskrit, Old Norse, and Old English.",
  },
  {
    id: "animate",
    term: "animate / inanimate",
    category: "Number, gender & person",
    aliases: ["animate", "inanimate"],
    definition: "In Russian and other Slavic languages, the grammatical distinction between living beings (animate) and non-living things or concepts (inanimate), which governs whether accusative forms match the genitive or the nominative.",
  },
  {
    id: "person",
    term: "1st / 2nd / 3rd person",
    category: "Number, gender & person",
    aliases: ["1st person", "2nd person", "3rd person", "1st", "2nd", "3rd", "person"],
    definition: "Grammatical person: 1st person is the speaker (“I”, “we”), 2nd person the addressee (“you”), and 3rd person anyone or anything else (“he”, “she”, “it”, “they”).",
  },
  {
    id: "possessor",
    term: "possessor",
    category: "Number, gender & person",
    definition: "The person and number of the owner encoded in a possessive pronoun or determiner (distinct from the gender/number of the possessed noun).",
  },

  // ── Tense & aspect ────────────────────────────────────────────────────────────────────────────
  {
    id: "present",
    term: "present",
    category: "Tense & aspect",
    definition: "A tense denoting ongoing, habitual, or general-truth action in the present (and in historical narrative, vivid past events).",
  },
  {
    id: "past",
    term: "past",
    category: "Tense & aspect",
    definition: "A tense placing an action prior to the moment of speaking (used directly in Old Norse, Old English, and Sanskrit, or combined with aspect in Greek, Latin, and Italian).",
  },
  {
    id: "preterite",
    term: "preterite",
    category: "Tense & aspect",
    definition: "In Old Spanish, the simple past of a completed action (fabló “he spoke”), as against the imperfect of an ongoing or repeated one (fablava “he was speaking”).",
  },
  {
    id: "imperfect",
    term: "imperfect",
    category: "Tense & aspect",
    definition: "In Latin, Greek, Italian, and Sanskrit, an ongoing, repeated, or incomplete past action (“was doing”); in Hebrew and Arabic, the prefix conjugation (yiqtol / muḍāriʿ) expressing incomplete, ongoing, or future action.",
  },
  {
    id: "aorist",
    term: "aorist",
    category: "Tense & aspect",
    definition: "In Ancient Greek, an aspect presenting an action simply as a whole without dwelling on duration; in the indicative it normally refers to simple past time.",
  },
  {
    id: "perfect",
    term: "perfect",
    category: "Tense & aspect",
    definition: "In Greek, a completed action with a continuing resulting state; in Latin, either simple past (“did”) or present perfect (“has done”); in Hebrew and Arabic, the suffix conjugation (qatal / māḍī) for completed action.",
  },
  {
    id: "resultative",
    term: "resultative",
    category: "Tense & aspect",
    definition: "In Old Church Slavonic, the participle in -лъ (рєклъ “having said”), which forms the perfect, pluperfect and conditional with бꙑти “be”.",
  },
  {
    id: "pluperfect",
    term: "pluperfect",
    category: "Tense & aspect",
    definition: "A tense locating an action prior to another point in the past (“had done”); in Old Spanish also the simple form in -ra (pararan “they had arranged”).",
  },
  {
    id: "future",
    term: "future",
    category: "Tense & aspect",
    definition: "A tense locating an action after the moment of speaking (“will do”).",
  },
  {
    id: "future-perfect",
    term: "future perfect",
    category: "Tense & aspect",
    definition: "A tense describing an action that will already be completed before a future point (“will have done”).",
  },
  {
    id: "past-historic",
    term: "past historic",
    category: "Tense & aspect",
    definition: "The Italian simple literary past tense (passato remoto), used throughout Dante and Machiavelli for completed historical events.",
  },
  {
    id: "imperfective",
    term: "imperfective",
    category: "Tense & aspect",
    aliases: ["continuous"],
    definition: "Grammatical aspect viewing an action from inside as ongoing, habitual, or uncompleted (in Persian, the continuous forms with می or همی).",
  },
  {
    id: "perfective",
    term: "perfective",
    category: "Tense & aspect",
    definition: "Grammatical aspect viewing an action as a completed whole (or, in Classical Chinese, marking a completed change of state).",
  },
  {
    id: "prospective",
    term: "prospective",
    category: "Tense & aspect",
    definition: "Grammatical aspect marking an action about to happen or anticipated.",
  },
  {
    id: "progressive",
    term: "progressive",
    category: "Tense & aspect",
    definition: "Grammatical aspect emphasizing an action continuously in progress.",
  },
  {
    id: "wayyiqtol",
    term: "sequential imperfect (wayyiqtol)",
    category: "Tense & aspect",
    aliases: ["wayyiqtol"],
    definition: "The standard Biblical Hebrew narrative tense: the conjunction wa- prefixed to a short imperfect verb, advancing a sequence of past events (“and he said”).",
  },
  {
    id: "weqatal",
    term: "sequential perfect (weqatal)",
    category: "Tense & aspect",
    aliases: ["weqatal"],
    definition: "In Biblical Hebrew, the conjunction we- prefixed to a perfect verb, continuing future, habitual, or instructional sequences (“and you shall keep”).",
  },

  // ── Mood & voice ──────────────────────────────────────────────────────────────────────────────
  {
    id: "indicative",
    term: "indicative",
    category: "Mood & voice",
    definition: "The mood of factual statements and direct questions.",
  },
  {
    id: "subjunctive",
    term: "subjunctive",
    category: "Mood & voice",
    definition: "A mood expressing wishes, hypotheses, exhortations, doubt, indirect speech, or subordinate clauses of purpose and result.",
  },
  {
    id: "optative",
    term: "optative",
    category: "Mood & voice",
    definition: "In Ancient Greek and Sanskrit, a mood expressing wishes (“may it be”), potentiality (“would”), or polite prescriptions.",
  },
  {
    id: "imperative",
    term: "imperative",
    category: "Mood & voice",
    definition: "The mood of direct commands, entreaties, and instructions.",
  },
  {
    id: "conditional",
    term: "conditional",
    category: "Mood & voice",
    definition: "A mood expressing what would happen under a condition (Italian condizionale, Old Spanish podrié “he would be able”, and Sanskrit conditional).",
  },
  {
    id: "jussive",
    term: "jussive",
    category: "Mood & voice",
    definition: "In Classical Arabic and Biblical Hebrew, a shortened verb mood used for indirect commands (“let him go”), prohibitions, and after certain conditional/negative particles.",
  },
  {
    id: "cohortative",
    term: "cohortative",
    category: "Mood & voice",
    definition: "In Biblical Hebrew, a 1st-person lengthened imperfect expressing resolve, exhortation, or wish (“let us go”, “I will sing”).",
  },
  {
    id: "injunctive",
    term: "injunctive",
    category: "Mood & voice",
    definition: "In Sanskrit, an unaugmented past-stem verb form used especially in prohibitions with mā (“do not…”) or timeless statements.",
  },
  {
    id: "potential",
    term: "potential",
    category: "Mood & voice",
    aliases: ["potential (‘can’)"],
    definition: "Modal marking expressing capability or possibility (“can”, “may”).",
  },
  {
    id: "desiderative",
    term: "desiderative",
    category: "Mood & voice",
    aliases: ["desiderative (‘want to’)"],
    definition: "Modal or derivational marking expressing wish or desire (“wants to”).",
  },
  {
    id: "necessitative",
    term: "necessitative",
    category: "Mood & voice",
    aliases: ["necessitative (‘must’)"],
    definition: "Modal marking expressing obligation or necessity (“must”, “ought to”).",
  },
  {
    id: "active",
    term: "active",
    category: "Mood & voice",
    definition: "The voice in which the grammatical subject performs the action of the verb.",
  },
  {
    id: "middle",
    term: "middle",
    category: "Mood & voice",
    aliases: ["mediopassive"],
    definition: "A voice in Greek, Sanskrit, and Old Norse (-sk/-st) where the subject acts on itself, for its own interest, or reciprocally; often overlaps in form with the passive (mediopassive).",
  },
  {
    id: "passive",
    term: "passive",
    category: "Mood & voice",
    definition: "The voice in which the grammatical subject undergoes or receives the action of the verb.",
  },
  {
    id: "deponent",
    term: "deponent",
    category: "Mood & voice",
    definition: "A Latin (or Greek) verb that is passive or middle in form but active in meaning (such as sequor, “I follow”, or loquor, “I speak”).",
  },

  // ── Verb forms & inflection classes ───────────────────────────────────────────────────────────
  {
    id: "finite",
    term: "finite",
    category: "Verb forms & inflection classes",
    aliases: ["finite verb", "verb form"],
    definition: "A verb inflected for person and number (and tense/mood), capable of serving as the main predicate of a clause.",
  },
  {
    id: "infinitive",
    term: "infinitive",
    category: "Verb forms & inflection classes",
    definition: "A non-finite verbal noun naming the action itself (“to go”), without marking person or number.",
  },
  {
    id: "infinitive-construct",
    term: "infinitive construct",
    category: "Verb forms & inflection classes",
    definition: "In Biblical Hebrew, the verbal noun form used with prepositions and pronominal suffixes (“in order to keep”, “when he went”).",
  },
  {
    id: "infinitive-absolute",
    term: "infinitive absolute",
    category: "Verb forms & inflection classes",
    definition: "In Biblical Hebrew, an uninflected infinitive paired with a finite verb for emphasis (“you shall surely die”) or standing in for a command.",
  },
  {
    id: "participle",
    term: "participle",
    category: "Verb forms & inflection classes",
    aliases: ["active participle", "passive participle", "present participle", "past participle", "used as a modifier"],
    definition: "A verbal adjective combining verbal tense/voice with nominal gender, number, and case.",
  },
  {
    id: "adverbial-participle",
    term: "adverbial participle",
    category: "Verb forms & inflection classes",
    aliases: ["converb", "present adverbial participle", "past adverbial participle"],
    definition: "An indeclinable verbal adverb (Russian деепричастие) expressing an accompanying or prior action by the clause’s subject (“beginning”, “having posited”).",
  },
  {
    id: "gerund",
    term: "gerund",
    category: "Verb forms & inflection classes",
    definition: "A verbal noun (in Latin, oblique cases of the action like regendī “of ruling”; in Italian and Old Spanish, an adverbial verb form like andando “going”).",
  },
  {
    id: "gerundive",
    term: "gerundive",
    category: "Verb forms & inflection classes",
    definition: "A passive verbal adjective expressing necessity or fitness (“to be done”, “worthy of being done”, as in Latin Carthāgō dēlenda est and Sanskrit -tavya/-ya).",
  },
  {
    id: "supine",
    term: "supine",
    category: "Verb forms & inflection classes",
    definition: "A Latin defective verbal noun used in the accusative (-um) to express purpose after verbs of motion and in the ablative (-ū) with adjectives (“marvelous to tell”).",
  },
  {
    id: "absolutive",
    term: "absolutive",
    category: "Verb forms & inflection classes",
    definition: "In Sanskrit, an indeclinable converb (in -tvā or -ya) expressing a prior action by the same subject (“having heard”, “after doing”).",
  },
  {
    id: "verbal-noun",
    term: "verbal noun",
    category: "Verb forms & inflection classes",
    definition: "In Classical Arabic, the maṣdar: a noun derived directly from a verb stem naming the action or state itself.",
  },
  {
    id: "verbal-adjective",
    term: "verbal adjective",
    category: "Verb forms & inflection classes",
    definition: "In Ancient Greek, an adjective derived from a verb stem (in -τός “capable of being…” or -τέος “needing to be…”).",
  },
  {
    id: "declension",
    term: "declension",
    category: "Verb forms & inflection classes",
    aliases: [
      "first declension", "second declension", "third declension", "third declension, i-stem",
      "fourth declension", "fifth declension", "pronominal declension",
    ],
    definition: "An inflectional pattern for nouns, adjectives, or pronouns (in Latin, five main noun declensions plus pronominal and i-stem classes).",
  },
  {
    id: "conjugation",
    term: "conjugation",
    category: "Verb forms & inflection classes",
    aliases: [
      "first conjugation", "second conjugation", "third conjugation", "third conjugation, -iō", "fourth conjugation",
    ],
    definition: "An inflectional pattern for verbs (in Latin, four main conjugations plus third-conjugation -iō stems).",
  },
  {
    id: "strong",
    term: "strong",
    category: "Verb forms & inflection classes",
    aliases: ["strong verb"],
    definition: "In Germanic languages (Old Norse, Old English, Gothic and Middle High German): for verbs, forming the past tense by stem vowel change (ablaut); for adjectives, the indefinite declension used without a definite determiner.",
  },
  {
    id: "weak",
    term: "weak",
    category: "Verb forms & inflection classes",
    aliases: ["weak verb"],
    definition: "In Germanic languages (Old Norse, Old English, Gothic and Middle High German): for verbs, forming the past tense with a dental suffix (-ð-/-d-/-t-); for adjectives, the definite declension used with an article, demonstrative, or possessive.",
  },
  {
    id: "short-form",
    term: "short",
    category: "Verb forms & inflection classes",
    definition: "In Slavic languages (Old Church Slavonic and Russian), the short (predicative/nominal) form of an adjective or passive participle (Russian ясен “is clear”, сделан “is made”), inflecting for gender and number rather than case.",
  },
  {
    id: "long-form",
    term: "long",
    category: "Verb forms & inflection classes",
    definition: "In Old Church Slavonic, the long (compound) form of an adjective or participle (добрꙑи “the good”): the short form with the pronoun и joined to it, definite in meaning.",
  },
  {
    id: "modal-verb",
    term: "modal verb",
    category: "Verb forms & inflection classes",
    aliases: ["modal"],
    definition: "A verb taking an infinitive to express ability, permission, obligation or wish, such as Middle High German mügen “can”, suln “shall”, müezen “must” and wellen “will”.",
  },
  {
    id: "reduplicating-verb",
    term: "reduplicating verb",
    category: "Verb forms & inflection classes",
    definition: "An Old Norse strong verb (class 7) whose historical past tense was formed by repeating the initial consonant.",
  },
  {
    id: "preterite-present-verb",
    term: "preterite-present verb",
    category: "Verb forms & inflection classes",
    definition: "A Germanic verb (such as Old Norse vita “know”, skulu “shall”) whose present tense has the shape of an old strong past, with a new weak past tense.",
  },
  {
    id: "irregular",
    term: "irregular",
    category: "Verb forms & inflection classes",
    definition: "A word whose inflection departs from the regular declension or conjugation classes.",
  },
  {
    id: "periphrastic-formation",
    term: "periphrastic formation",
    category: "Verb forms & inflection classes",
    definition: "A multi-word or compounded tense stem (such as the Sanskrit periphrastic future or perfect).",
  },
  {
    id: "sigmatic-formation",
    term: "sigmatic formation",
    category: "Verb forms & inflection classes",
    definition: "A verb stem formed with an -s- suffix (such as the Sanskrit s-aorist).",
  },

  // ── Hebrew & Aramaic stems ────────────────────────────────────────────────────────────────────
  {
    id: "qal",
    term: "Qal",
    category: "Hebrew & Aramaic stems",
    aliases: ["Qal passive"],
    definition: "The basic, unaugmented active verb stem of Biblical Hebrew (Paʿal); “Qal passive” preserves its old internal passive.",
  },
  {
    id: "niphal",
    term: "Niphal",
    category: "Hebrew & Aramaic stems",
    definition: "The Biblical Hebrew stem (prefix n-) expressing passive, reflexive, middle, or ingressive senses of the Qal.",
  },
  {
    id: "piel",
    term: "Piel",
    category: "Hebrew & Aramaic stems",
    aliases: ["Polel", "Poel", "Palel", "Pilel", "Pilpel", "Pealal"],
    definition: "The Biblical Hebrew active intensive or factitive verb stem (with doubled middle radical; Polel, Poel, Palel, Pilel, Pilpel, and Pealal are its morphological variants for weak roots).",
  },
  {
    id: "pual",
    term: "Pual",
    category: "Hebrew & Aramaic stems",
    aliases: ["Polal", "Poal", "Pulal", "Polpal"],
    definition: "The passive counterpart of the Hebrew Piel stem (Polal, Poal, Pulal, and Polpal are its weak-root variants).",
  },
  {
    id: "hiphil",
    term: "Hiphil",
    category: "Hebrew & Aramaic stems",
    aliases: ["Tiphil", "Hishtaphel"],
    definition: "The Biblical Hebrew active causative verb stem (“cause to do”, “declare to be”); Tiphil and Hishtaphel are rare related stems.",
  },
  {
    id: "hophal",
    term: "Hophal",
    category: "Hebrew & Aramaic stems",
    definition: "The passive counterpart of the Hebrew Hiphil causative stem.",
  },
  {
    id: "hithpael",
    term: "Hithpael",
    category: "Hebrew & Aramaic stems",
    aliases: ["Hithpolel", "Hithpalpel", "Nithpael", "Hothpaal", "Nithpalel", "Nithpoel", "Hithpoel"],
    definition: "The Biblical Hebrew reflexive or reciprocal stem (prefix hit-; Hithpolel, Hithpalpel, Hithpoel, Nithpael, and Hothpaal are weak-root or passive variants).",
  },
  {
    id: "peal",
    term: "Peal",
    category: "Hebrew & Aramaic stems",
    aliases: ["Peil"],
    definition: "The basic active verb stem of Biblical Aramaic (corresponding to Hebrew Qal); Peil is its internal passive.",
  },
  {
    id: "pael",
    term: "Pael",
    category: "Hebrew & Aramaic stems",
    definition: "The Biblical Aramaic intensive/factitive verb stem (corresponding to Hebrew Piel).",
  },
  {
    id: "aphel",
    term: "Aphel / Haphel",
    category: "Hebrew & Aramaic stems",
    aliases: ["Aphel", "Haphel", "Hephal", "Saphel", "Shaphel", "Tiphel"],
    definition: "The Biblical Aramaic causative verb stem (corresponding to Hebrew Hiphil), with older Haphel and rare Saphel/Shaphel/Hephal/Tiphel variants.",
  },
  {
    id: "ithpeel",
    term: "Ithpeel / Ithpaal",
    category: "Hebrew & Aramaic stems",
    aliases: [
      "Ithpeel", "Hithpeel", "Ithpaal", "Hithpaal", "Ishtaphal", "Hithaphal",
      "Ithpoel", "Ithpalpal", "Ithpolel", "Ittaphal",
    ],
    definition: "The Biblical Aramaic reflexive/passive stems (prefix (h)it-), forming the passive/reflexive counterparts of Peal, Pael, and Haphel/Aphel.",
  },

  // ── Determiners, pronouns & particles ─────────────────────────────────────────────────────────
  {
    id: "personal",
    term: "personal",
    category: "Determiners, pronouns & particles",
    definition: "Referring directly to grammatical person (“I”, “you”, “he”, “she”, “we”, “they”).",
  },
  {
    id: "possessive",
    term: "possessive",
    category: "Determiners, pronouns & particles",
    definition: "Marking ownership or association (“my”, “your”, “his”, “their”).",
  },
  {
    id: "reflexive",
    term: "reflexive",
    category: "Determiners, pronouns & particles",
    definition: "Referring back to the subject of its own clause (“himself”, “herself”, “themselves”).",
  },
  {
    id: "reciprocal",
    term: "reciprocal",
    category: "Determiners, pronouns & particles",
    definition: "Expressing mutual action between participants (“one another”, “each other”).",
  },
  {
    id: "demonstrative",
    term: "demonstrative",
    category: "Determiners, pronouns & particles",
    definition: "Pointing to a specific entity in space or discourse (“this”, “that”, “these”, “those”).",
  },
  {
    id: "interrogative",
    term: "interrogative",
    category: "Determiners, pronouns & particles",
    definition: "Introducing or forming a question (“who?”, “which?”, “where?”, “why?”).",
  },
  {
    id: "relative",
    term: "relative",
    category: "Determiners, pronouns & particles",
    definition: "Introducing a relative clause modifying a preceding noun (“who”, “which”, “that”).",
  },
  {
    id: "indefinite",
    term: "indefinite",
    category: "Determiners, pronouns & particles",
    definition: "Referring to an unspecified entity (“someone”, “any”, “certain”), or a noun without a definite marker.",
  },
  {
    id: "intensive",
    term: "intensive",
    category: "Determiners, pronouns & particles",
    definition: "Emphasizing identity or contrast (“myself”, “the very same”, Latin ipse).",
  },
  {
    id: "quantifying",
    term: "quantifying / universal",
    category: "Determiners, pronouns & particles",
    aliases: ["quantifying", "universal", "quantifier", "total"],
    definition: "Expressing totality or quantity (“all”, “every”, “whole”, “each”).",
  },
  {
    id: "contrastive",
    term: "contrastive",
    category: "Determiners, pronouns & particles",
    definition: "Marking distinction or alternation (“other”, “another”, “either of two”).",
  },
  {
    id: "exclamative",
    term: "exclamative",
    category: "Determiners, pronouns & particles",
    aliases: ["exclamatory"],
    definition: "Introducing an exclamation (“what a…!”, “how…!”).",
  },
  {
    id: "negative",
    term: "negative",
    category: "Determiners, pronouns & particles",
    definition: "Negating a clause, word, or concept (“not”, “no”, “none”, “never”).",
  },
  {
    id: "affirmative",
    term: "affirmative",
    category: "Determiners, pronouns & particles",
    definition: "Asserting or confirming a statement (“surely”, “indeed”, “yes”).",
  },
  {
    id: "exhortative",
    term: "exhortative",
    category: "Determiners, pronouns & particles",
    definition: "Urging or entreating action (such as Hebrew נָא “please, now”).",
  },
  {
    id: "enclitic",
    term: "enclitic / clitic",
    category: "Determiners, pronouns & particles",
    aliases: ["enclitic", "clitic", "clitic (unstressed)"],
    definition: "An unstressed word leaning phonologically on a neighbour (enclitics attach to the preceding word, such as Latin -que “and” or Old Norse -k “I”).",
  },
  {
    id: "directional-he",
    term: "directional he",
    category: "Determiners, pronouns & particles",
    definition: "In Biblical Hebrew, the unstressed suffix -āh attached to a noun to express motion toward a place (“to Egypt”, “homeward”).",
  },
  {
    id: "paragogic",
    term: "paragogic he / nun",
    category: "Determiners, pronouns & particles",
    aliases: ["paragogic he", "paragogic nun"],
    definition: "An added final vowel or consonant (-āh or -ūn) on a Hebrew verb form, often for emphasis, rhythm, or archaic style.",
  },
  {
    id: "causative",
    term: "causative",
    category: "Determiners, pronouns & particles",
    definition: "Expressing that a subject causes someone else to perform an action.",
  },

  // ── Degree, state & text notes ────────────────────────────────────────────────────────────────
  {
    id: "comparative",
    term: "comparative",
    category: "Degree, state & text notes",
    definition: "The degree of an adjective or adverb comparing two items (“greater”, “more swiftly”), or a conjunction introducing a comparison (“than”, “as”).",
  },
  {
    id: "superlative",
    term: "superlative",
    category: "Degree, state & text notes",
    aliases: ["absolute superlative"],
    definition: "The highest degree of an adjective or adverb (“greatest”, “most swiftly”); an absolute superlative expresses a very high degree (“most noble”) without direct comparison.",
  },
  {
    id: "similative",
    term: "similative",
    category: "Degree, state & text notes",
    aliases: ["similative (‘like’)"],
    definition: "Expressing likeness or resemblance (“like”, “as if”).",
  },
  {
    id: "definite",
    term: "definite",
    category: "Degree, state & text notes",
    definition: "Marked as referring to a specific, identifiable entity (by an article, suffix, or proper name).",
  },
  {
    id: "construct",
    term: "construct state",
    category: "Degree, state & text notes",
    aliases: ["construct"],
    definition: "In Biblical Hebrew and Classical Arabic (iḍāfa), the bound form of a noun joined directly to a following genitive noun (“house-of the king”).",
  },
  {
    id: "absolute",
    term: "absolute state",
    category: "Degree, state & text notes",
    aliases: ["absolute"],
    definition: "In Biblical Hebrew and Aramaic, the standalone, unbound form of a noun (contrasting with the construct and determined states).",
  },
  {
    id: "determined",
    term: "determined state",
    category: "Degree, state & text notes",
    aliases: ["determined", "determined ending"],
    definition: "In Biblical Aramaic, the noun state marked by the suffix -āʾ (originally functioning like a definite article).",
  },
  {
    id: "ketiv-qere",
    term: "ketiv / qere",
    category: "Degree, state & text notes",
    aliases: ["ketiv", "qere", "written (ketiv) but not read", "read (qere) but not written"],
    definition: "A Masoretic textual tradition in the Hebrew Bible distinguishing what is written in the consonantal text (ketiv) from what is traditionally read aloud (qere).",
  },
  {
    id: "abbreviation",
    term: "abbreviation",
    category: "Degree, state & text notes",
    aliases: ["written as a word", "written in digits"],
    definition: "A shortened written form (such as a Roman praenomen) or notation distinguishing spelled-out numerals from digits.",
  },
  {
    id: "formal",
    term: "formal / informal",
    category: "Degree, state & text notes",
    aliases: ["formal", "informal"],
    definition: "Politeness register of a pronoun or verb (for example, German formal Sie vs. familiar du).",
  },
];

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

interface CompiledTerms {
  lookup: Map<string, GrammarTerm>;
  pattern: RegExp;
}

let compiled: CompiledTerms | undefined;

function getCompiled(): CompiledTerms {
  if (compiled) return compiled;
  const lookup = new Map<string, GrammarTerm>();
  for (const entry of GRAMMAR_TERMS) {
    const names = [entry.term, ...(entry.aliases ?? [])];
    for (const raw of names) {
      // Skip slash-combined display headings like "1st / 2nd / 3rd person"; their aliases cover each form.
      if (raw.includes(" / ")) continue;
      lookup.set(raw.toLowerCase(), entry);
    }
  }
  const keys = [...lookup.keys()].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}-])(?:${keys.map(escRe).join("|")})(?![\\p{L}\\p{N}-])`, "giu");
  compiled = { lookup, pattern };
  return compiled;
}

/** Looks up a grammatical term (or alias) case-insensitively. */
export function findGrammarTerm(phrase: string): GrammarTerm | undefined {
  return getCompiled().lookup.get(phrase.trim().toLowerCase());
}

/**
 * Escapes `text` and links every recognized grammatical term to `${termsBaseHref}#${term.id}`.
 * Preserves exact wording and capitalization while making labels clickable in word panels and lemma pages.
 */
export function linkGrammarTerms(text: string, termsBaseHref: string): string {
  if (!text) return "";
  const { lookup, pattern } = getCompiled();
  const base = termsBaseHref.replace(/\/?$/, "/");
  let out = "";
  let last = 0;
  pattern.lastIndex = 0;
  for (const m of text.matchAll(pattern)) {
    const idx = m.index!;
    const hit = m[0]!;
    const entry = lookup.get(hit.toLowerCase());
    if (!entry) continue;
    out += esc(text.slice(last, idx));
    out += `<a class="term-link" href="${esc(`${base}#${entry.id}`)}" title="${esc(entry.definition)}">${esc(hit)}</a>`;
    last = idx + hit.length;
  }
  out += esc(text.slice(last));
  return out;
}

// Plain English glue words and dynamic text patterns (not grammatical terms) excluded from coverage verification.
const GLUE_WORDS = new Set([
  "a", "an", "and", "as", "but", "by", "for", "from", "in", "is", "not", "of", "or",
  "read", "takes", "the", "this", "to", "used", "with", "written",
]);

/**
 * Checks a `describeMorph` output and returns any non-dynamic tokens not covered by `GRAMMAR_TERMS`.
 * Used by the build check (`scripts/library.ts`) and unit tests (`src/lib/terms.test.ts`) to fail the build
 * whenever a language pack emits a new grammatical label without a glossary definition.
 */
export function uncoveredGrammarTokens(label: MorphLabel, packCode?: string): string[] {
  const { pattern } = getCompiled();
  const missing: string[] = [];

  const checkText = (raw: string) => {
    // Strip known dynamic values: Hebrew ketiv literals, Old Norse "possessive of <lemma>", quoted Chinese glosses.
    const cleaned = raw
      .replace(/\bketiv\s+\S+\s+is written;\s+this qere is read\b/gu, "ketiv qere")
      .replace(/\bpossessive of \S+/gu, "possessive")
      .replace(/‘[^’]*’/gu, "");
    pattern.lastIndex = 0;
    const remainder = cleaned.replace(pattern, " ");
    for (const token of remainder.split(/[\s,.;:·()]+/u)) {
      const t = token.trim();
      if (!t || GLUE_WORDS.has(t.toLowerCase())) continue;
      missing.push(t);
    }
  };

  if (label.pos) checkText(label.pos);
  // Classical Chinese `form` carries free-text English glosses and `props` carries Kyoto semantic ontology classes;
  // check Chinese `pos` and its fixed UD feature terms separately in the pack check.
  if (packCode !== "lzh-Hant") {
    if (label.form) checkText(label.form);
    for (const p of label.props) if (p) checkText(p);
  }
  return missing;
}
