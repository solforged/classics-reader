// The Pindar Reader: the 45 victory odes in Greek (Sandys's Loeb text as Perseus gives it, with GLAUx's automatic
// annotation of the same words) and Diane Arnson Svarlien's English, one strophe, antistrophe or epode per row.
import type { ReaderSite, WorkInfo } from "../../src/sites/types";

const GROUPS = ["Olympian Odes", "Pythian Odes", "Nemean Odes", "Isthmian Odes"] as const;

/** Each book: its name, citation abbreviation and group, then each ode's honorand (as Svarlien heads it) and summary. */
const BOOKS: readonly { name: string; abbr: string; group: (typeof GROUPS)[number]; odes: readonly (readonly [string, string])[] }[] = [
  {
    name: "Olympian", abbr: "O.", group: "Olympian Odes", odes: [
      ["For Hieron of Syracuse", "Hieron’s single-horse race, 476 BC. Water is best; Pelops, carried off by Poseidon, wins Hippodamia in the chariot race against Oenomaus, and the tale that the gods ate him is refused."],
      ["For Theron of Acragas", "Theron’s chariot race, 476 BC. Joy follows sorrow, for the daughters of Cadmus as for Theron’s forebears; the good live on after death in the Isles of the Blessed."],
      ["For Theron of Acragas", "Theron’s chariot race, 476 BC, sung at the Theoxenia: Heracles brings the olive tree from the land of the Hyperboreans to shade the course at Olympia."],
      ["For Psaumis of Camarina", "Psaumis’s chariot race, 452 BC. Zeus is invoked, and Erginus, grey-haired, wins the race in armour among the Argonauts at Lemnos."],
      ["For Psaumis of Camarina", "Psaumis’s mule-car race, perhaps 460 or 456 BC: a short prayer for the victor and his city, Camarina."],
      ["For Hagesias of Syracuse", "Hagesias’s mule-car race, 472 or 468 BC. The birth of Iamus, son of Apollo and Evadne, and the gift of prophecy to his descendants, the Iamids of Olympia."],
      ["For Diagoras of Rhodes", "Diagoras’s boxing, 464 BC. Three tales of Rhodes: Tlepolemus’s founding, the birth of Athena and the fireless sacrifice, and Helios’s island rising from the sea."],
      ["For Alcimedon of Aegina", "Alcimedon’s boys’ wrestling, 460 BC. Aeacus of Aegina helps Apollo and Poseidon build the wall of Troy."],
      ["For Epharmostus of Opus", "Epharmostus’s wrestling, 466 BC. Deucalion and Pyrrha make a people from stones; the city of Opus; Patroclus fights beside Achilles."],
      ["For Hagesidamus of Western Locri", "Hagesidamus’s boys’ boxing, 476 BC: the song owed and paid late. Heracles founds the Olympic games after punishing Augeas, and the first victors are named."],
      ["For Hagesidamus of Western Locri", "Hagesidamus’s boys’ boxing, 476 BC: a short song of praise for the victor and the Western Locrians."],
      ["For Ergoteles of Himera", "Ergoteles’s long foot race, 466 BC. Fortune, the saviour, turned his exile from Cnossus into glory at Himera."],
      ["For Xenophon of Corinth", "Xenophon’s foot race and pentathlon, 464 BC. The inventions of Corinth, and Bellerophon taming Pegasus with Athena’s golden bridle."],
      ["For Asopichus of Orchomenus", "Asopichus’s boys’ foot race, perhaps 488 BC: a hymn to the Graces of Orchomenus, and Echo sent to tell his dead father."],
    ],
  },
  {
    name: "Pythian", abbr: "P.", group: "Pythian Odes", odes: [
      ["For Hieron of Aetna", "Hieron’s chariot race, 470 BC. The golden lyre calms Zeus’s eagle; Typhon lies under Etna; the new city of Aetna, and the battles of Himera and Cumae."],
      ["For Hieron of Syracuse", "Hieron’s chariot race, perhaps 470 or 468 BC. Ixion, bound to the wheel for his assault on Hera, teaches gratitude; against slanderers and flatterers."],
      ["For Hieron of Syracuse", "For Hieron, ill, after his horse race of perhaps 474 BC. Coronis, the birth of Asclepius, and his death for raising the dead; mortals should seek what suits them."],
      ["For Arcesilas of Cyrene", "Arcesilas’s chariot race, 462 BC, the longest ode. Medea’s prophecy of Cyrene, and Jason and the Argonauts’ quest for the Golden Fleece; a plea for the exile Damophilus."],
      ["For Arcesilas of Cyrene", "Arcesilas’s chariot race, 462 BC. His charioteer Carrhotus, Battus the founder of Cyrene, and the Carneian festival of Apollo."],
      ["For Xenocrates of Acragas", "Xenocrates’s chariot race, 490 BC, for his son Thrasybulus: Antilochus dies to save his father Nestor."],
      ["For Megacles of Athens", "Megacles’s four-horse chariot race, 486 BC: a short praise of Athens and the Alcmaeonids, who rebuilt Apollo’s temple at Delphi."],
      ["For Aristomenes of Aegina", "Aristomenes’s wrestling, 446 BC, Pindar’s latest datable ode. Hesychia, goddess of peace; Amphiaraus’s prophecy of the Epigoni; man is a shadow’s dream."],
      ["For Telesicrates of Cyrene", "Telesicrates’s race in armour, 474 BC. Apollo sees the nymph Cyrene wrestling a lion and carries her to Libya; Alexidamus wins a bride in a foot race."],
      ["For Hippocleas of Thessaly", "Hippocleas’s boys’ double foot race, 498 BC, Pindar’s earliest datable ode. Perseus at the feast of the Hyperboreans."],
      ["For Thrasydaeus of Thebes", "Thrasydaeus’s foot race, 474 or 454 BC. Clytemnestra kills Agamemnon and Cassandra, and Orestes avenges his father; the middle way of life."],
      ["For Midas of Acragas", "Midas’s victory in the flute-playing contest, 490 BC. Athena invents the many-headed tune from the Gorgons’ lament when Perseus killed Medusa."],
    ],
  },
  {
    name: "Nemean", abbr: "N.", group: "Nemean Odes", odes: [
      ["For Chromius of Aetna", "Chromius’s chariot race, perhaps 476 BC. The infant Heracles strangles Hera’s snakes, and Teiresias foretells his labours and his reward."],
      ["For Timodemus of Acharnae", "Timodemus’s pancratium, perhaps 485 BC: a short ode. As the Homeridae begin with Zeus, so his first victory begins at Nemea; the Timodemids’ victories."],
      ["For Aristocleides of Aegina", "Aristocleides’s pancratium, perhaps 475 BC. The Aeacids: Peleus and Telamon, and the young Achilles reared by Chiron."],
      ["For Timasarchus of Aegina", "Timasarchus’s boys’ wrestling, perhaps 473 BC. The Aeacids: Telamon at Troy with Heracles, and Peleus, who escapes Acastus’s wife and wins Thetis."],
      ["For Pytheas of Aegina", "Pytheas’s boys’ pancratium, perhaps 483 BC. Peleus refuses Hippolyta and marries Thetis, and the Muses sing at the wedding."],
      ["For Alcimidas of Aegina", "Alcimidas’s boys’ wrestling, perhaps 465 BC. Men and gods are of one race; the victories of the Bassidae; Achilles kills Memnon."],
      ["For Sogenes of Aegina", "Sogenes’s boys’ pentathlon, perhaps 467 BC. Neoptolemus’s death at Delphi, which Pindar tells anew; Homer’s praise of Odysseus outran the truth."],
      ["For Deinias of Aegina", "Deinias’s double foot race, perhaps 459 BC. Ajax, cheated of Achilles’ arms by the wiles of Odysseus, kills himself; against envy."],
      ["For Chromius of Aetna", "Chromius’s chariot race at Sicyon, perhaps 474 BC. Adrastus and the Seven against Thebes; the earth swallows Amphiaraus."],
      ["For Theaeus of Argos", "Theaeus’s wrestling at the Heraia of Argos, perhaps 444 BC. Argos’s heroes, and Polydeuces, who shares his immortality with his dead brother Castor."],
      ["For Aristagoras of Tenedos", "Not a victory ode: Aristagoras takes office as president of the council of Tenedos, perhaps 446 BC. Mortal limits, and hopes that outrun them."],
    ],
  },
  {
    name: "Isthmian", abbr: "I.", group: "Isthmian Odes", odes: [
      ["For Herodotus of Thebes", "Herodotus’s chariot race, perhaps 458 BC. Thebes before Delos; Castor and Iolaus, the best of charioteers."],
      ["In memory of the victories of Xenocrates of Acragas", "For Thrasybulus, after his father Xenocrates’s death, perhaps 470 BC. The Muse once did not work for hire; Xenocrates’s victories and hospitality."],
      ["For Melissus of Thebes", "Melissus’s chariot race at Nemea, perhaps 474 or 473 BC: a short ode on the fortune of the house of Cleonymus."],
      ["For Melissus of Thebes", "Melissus’s pancratium, perhaps 474 or 473 BC. Four of his kinsmen died in one day of war; Homer’s praise of Ajax; Heracles, small in stature, wrestles Antaeus."],
      ["For Phylacidas of Aegina", "Phylacidas’s pancratium, perhaps 478 BC. Theia, mother of the Sun; the Aeacids at Troy, and the Aeginetan sailors at Salamis."],
      ["For Phylacidas of Aegina", "Phylacidas’s pancratium, 484 or 480 BC. Heracles prays at Telamon’s feast for a son, and Zeus’s eagle gives Ajax his name."],
      ["For Strepsiades of Thebes", "Strepsiades’s pancratium, perhaps 454 BC. The glories of Thebes; his uncle and namesake fell in war; Pegasus threw Bellerophon."],
      ["For Cleandros of Aegina", "Cleandros’s pancratium, perhaps 478 BC, just after the Persian Wars. Themis warns Zeus and Poseidon against Thetis, and she is given to Peleus; the glory of Achilles."],
    ],
  },
];

export const site: ReaderSite = {
  id: "pindar",
  name: "The Pindar Reader",
  shortName: "Pindar Reader",
  homeTitle: "The Pindar Reader: the victory odes in Greek and English",
  description: "Read Pindar’s 45 victory odes, the Olympian, Pythian, Nemean and Isthmian, in Greek with Diane Arnson Svarlien’s " +
    "English translation, word-by-word grammar from the GLAUx corpus, Liddell and Scott, and full-text search.",
  eyebrow: "Πίνδαρος · Ἐπίνικοι",
  lede: "Pindar’s odes for victors at the Olympian, Pythian, Nemean and Isthmian games, in Greek with a facing English " +
    "translation, strophe by strophe. Click any Greek word for its lemma, grammar and dictionary entries: the Middle " +
    "Liddell and the LSJ. The grammar is the GLAUx corpus’s automatic annotation, not a hand-checked treebank.",
  credits: "Greek text: Sir John Sandys’s Loeb edition (1915), public domain, via the Perseus Digital Library (encoding " +
    '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>). Greek annotation: GLAUx 2.1, Alek ' +
    'Keersmaekers, KU Leuven, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. English: Diane ' +
    "Arnson Svarlien’s translation (1990), via Perseus, " + '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. ' +
    "Dictionaries: the Middle Liddell (1889) and Liddell, Scott and Jones’s <i>Greek-English Lexicon</i> (1940), " +
    'Perseus’s editions, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.',
  corpus: "Pindar",
  searchHint: "Accents, breathings and capitals are optional: <i>αριστον</i> finds <i>ἄριστον</i>, " +
    "<i>ολυμπια</i> finds <i>Ὀλυμπίας</i>.",
  searchPlaceholder: "e.g. ἄριστον, Ὀλυμπία, water",
  countNote: "Counts use GLAUx’s automatic annotation. A written word that GLAUx divides (<i>οὐδέ</i> as <i>οὐ</i> + " +
    "<i>δέ</i>, a crasis as its two words) counts once for each of its words. Glosses come from the Middle Liddell, then the LSJ.",
  sides: [{ id: "grc", role: "source", label: "Greek" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: [{ id: "odes", title: "Victory Odes" }],
  groups: GROUPS,
  works: BOOKS.flatMap((book) => book.odes.map(([english, summary], i): WorkInfo => ({
    slug: `${book.name.toLowerCase()}-${i + 1}`,
    abbr: `${book.abbr} ${i + 1}`,
    title: `${book.name} ${i + 1}`,
    english,
    summary,
    collection: "odes",
    group: book.group,
    levels: [{ name: "Ode" }, { name: "Line" }],
    sources: {
      grc: "Sandys, Loeb Classical Library (1915); annotation: GLAUx 2.1, automatic (CC BY-SA 4.0)",
      en: "Diane Arnson Svarlien (1990), Perseus Digital Library (CC BY-SA 4.0)",
    },
  }))),
  sourceNotes: {},
  notes: {
    credit: "Diane Arnson Svarlien’s note to her translation (1990), via the Perseus Digital Library.",
    introLabel: "About this ode",
  },
};
