// The Roman-law glossary of the Classical Scholarship Reader: Mommsen's constitutional vocabulary in the sense the
// Staatsrecht gives it, German terms in his 1887 spelling and the Latin he writes as Latin (keyed by the form UDPipe
// leaves as its lemma; lib/lemmas.ts maps inflected Latin to these heads). The English column of the reader renders
// the German terms as data/terms.tsv fixes them.
import type { Article } from "../../../src/lib/dict";

interface GlossaryItem {
  head: string;
  pos: string;
  gloss: string;
}

const ITEMS: readonly GlossaryItem[] = [
  // German terms of the Staatsrecht
  {
    head: "Staatsrecht",
    pos: "noun",
    gloss: "constitutional law: for Mommsen the systematic account of the organs of the Roman state (magistracy, citizen body, senate) as a closed legal system, as against the antiquarian ‘state antiquities’",
  },
  {
    head: "Staatsalterthümer",
    pos: "noun, plural",
    gloss: "state antiquities: the older handbook genre (Becker’s Römische Alterthümer) that described Roman public institutions descriptively; Mommsen recasts it as constitutional law",
  },
  {
    head: "Kriegsalterthümer",
    pos: "noun, plural",
    gloss: "military antiquities: the handbook account of the Roman army and warfare, kept apart from constitutional law",
  },
  {
    head: "Staatsverfassung",
    pos: "noun",
    gloss: "constitution of the state; Becker’s Römische Staatsverfassung was the volume of his handbook that the Staatsrecht replaced",
  },
  {
    head: "Kriegswesen",
    pos: "noun",
    gloss: "military affairs: the organization and conduct of war as a subject of its own",
  },
  {
    head: "Amtshandlung",
    pos: "noun",
    gloss: "official act: an act a magistrate performs by virtue of his office",
  },
  {
    head: "Alterthümer",
    pos: "noun, plural",
    gloss: "antiquities: in titles such as Handbuch der römischen Alterthümer, the systematic description of an ancient people’s institutions and life",
  },
  {
    head: "Alterthum",
    pos: "noun",
    gloss: "antiquity; plural Alterthümer, ‘antiquities’, the institutions and customs of the ancient world as a subject of study",
  },
  {
    head: "Magistratur",
    pos: "noun",
    gloss: "magistracy: the Roman office of state as a legal institution; in Mommsen the fundamental concept from which consulship, praetorship, dictatorship etc. are derived as modifications",
  },
  {
    head: "Magistrat",
    pos: "noun",
    gloss: "magistrate: the holder of a Roman office of state (magistratus), elected by the people and acting in its name",
  },
  {
    head: "magistratisch",
    pos: "adjective",
    gloss: "magisterial: belonging to the magistrate or the magistracy as such",
  },
  {
    head: "Promagistratur",
    pos: "noun",
    gloss: "promagistracy: the position of one acting in place of a magistrate (pro consule, pro praetore, pro quaestore), above all the prolonged command outside the city",
  },
  {
    head: "Amtsgewalt",
    pos: "noun",
    gloss: "magisterial power: the power inherent in a Roman office as such, comprising imperium and potestas",
  },
  {
    head: "Collegialität",
    pos: "noun",
    gloss: "collegiality: the Roman principle that an office is held by two or more colleagues each with full and equal power, each able to act alone and to block the other",
  },
  {
    head: "Competenz",
    pos: "noun",
    gloss: "competence: the sphere of business assigned to a magistrate, in contrast to the undivided magisterial power that colleagues share",
  },
  {
    head: "Intercession",
    pos: "noun",
    gloss: "intercession (intercessio): the veto by which a magistrate of equal or greater power annuls the act of another; above all the tribunes’ veto",
  },
  {
    head: "Auspicium",
    pos: "noun",
    gloss: "the auspices: the right and duty of a magistrate to ascertain the will of the gods by signs before a public act",
  },
  {
    head: "Auspicien",
    pos: "noun, plural",
    gloss: "the auspices (auspicia): signs of the gods’ will taken by the magistrate before public acts; the right to take them belongs to the magistracy itself",
  },
  {
    head: "Imperium",
    pos: "noun",
    gloss: "imperium: the supreme power of command of the higher Roman magistrates (king, consul, praetor, dictator), military and judicial, unlimited outside the city and restricted within it",
  },
  {
    head: "Principat",
    pos: "noun",
    gloss: "the Principate: the constitution of the Roman Empire from Augustus, in which the princeps held his powers as magistracies of the republican kind",
  },
  {
    head: "Consulat",
    pos: "noun",
    gloss: "consulship: the chief annual magistracy of the Republic, held by two colleagues",
  },
  {
    head: "Dictatur",
    pos: "noun",
    gloss: "dictatorship: the extraordinary single magistracy of the Republic, appointed by a consul for a set task and at most six months",
  },
  {
    head: "Censur",
    pos: "noun",
    gloss: "censorship: the magistracy that took the census of citizens and property and let the public contracts",
  },
  {
    head: "Prätor",
    pos: "noun",
    gloss: "praetor: the Roman magistrate with imperium below the consuls, above all charged with civil jurisdiction",
  },
  {
    head: "Interregnum",
    pos: "noun",
    gloss: "interregnum: the interval in which, with no king or consuls in office, interreges drawn from the patrician senators held the auspices and the power in turn for five days each",
  },
  {
    head: "Consilium",
    pos: "noun",
    gloss: "consilium: the council of advisers that a Roman magistrate convened at his discretion before deciding; its advice did not bind him",
  },
  {
    head: "Curiatgesetz",
    pos: "noun",
    gloss: "curiate law (lex curiata de imperio): the law passed in the assembly of the curiae confirming a newly entered magistrate’s imperium",
  },
  {
    head: "Antrittsact",
    pos: "noun",
    gloss: "act of entry into office: one of the formal acts by which a Roman magistrate takes up his office",
  },
  {
    head: "Stellvertretung",
    pos: "noun",
    gloss: "deputation: the exercise of a magistrate’s functions by another in his place (by mandate or by law)",
  },
  {
    head: "Gemeinde",
    pos: "noun",
    gloss: "community: Mommsen’s word for the Roman people as a state (populus Romanus), and for the self-governing towns (municipia)",
  },
  {
    head: "Gemeinwesen",
    pos: "noun",
    gloss: "commonwealth: the Roman state as a political whole (res publica)",
  },
  {
    head: "Bürgerschaft",
    pos: "noun",
    gloss: "citizen body: the whole of the Roman citizens as an organ of the state, the subject of Staatsrecht vol. 3",
  },
  {
    head: "Senatsversammlung",
    pos: "noun",
    gloss: "assembly of the senate: the senate meeting as an organ of the state",
  },
  {
    head: "Municipium",
    pos: "noun",
    gloss: "municipium: a self-governing community of Roman citizens in Italy or the provinces",
  },
  {
    head: "Provinzialstatthalter",
    pos: "noun",
    gloss: "provincial governor: the magistrate or promagistrate holding imperium in a province",
  },
  {
    head: "Kriegstribun",
    pos: "noun",
    gloss: "military tribune (tribunus militum): one of the six senior officers of a legion",
  },
  {
    head: "Centurio",
    pos: "noun",
    gloss: "centurion: the officer commanding a century of a Roman legion",
  },
  {
    head: "Geschworne",
    pos: "noun",
    gloss: "juror: in Roman procedure the private judge (iudex) or member of a jury court who gives the verdict",
  },
  {
    head: "Civilprozess",
    pos: "noun",
    gloss: "civil procedure: the Roman private lawsuit, before the magistrate (in iure) and the private judge (in iudicio)",
  },
  {
    head: "Criminalprozess",
    pos: "noun",
    gloss: "criminal procedure: the prosecution of public offences, before magistrates, the people, or the jury courts",
  },
  {
    head: "Criminalrecht",
    pos: "noun",
    gloss: "criminal law: the subject of Mommsen’s later Römisches Strafrecht (1899)",
  },
  {
    head: "Civilrecht",
    pos: "noun",
    gloss: "civil law: Roman private law (ius civile)",
  },
  {
    head: "Sacralordnung",
    pos: "noun",
    gloss: "sacral order: the religious institutions of the Roman state (priesthoods, cult, sacred law)",
  },
  {
    head: "Jurisdiction",
    pos: "noun",
    gloss: "jurisdiction (iurisdictio): the magistrate’s power to administer civil justice",
  },
  {
    head: "Commando",
    pos: "noun",
    gloss: "command: the military side of imperium",
  },
  {
    head: "commandiren",
    pos: "verb",
    gloss: "to command (an army); 1887 spelling of kommandieren",
  },
  {
    head: "tribunicisch",
    pos: "adjective",
    gloss: "tribunician: belonging to the tribunes of the plebs (tribunicia potestas)",
  },
  {
    head: "Cooperation",
    pos: "noun",
    gloss: "cooperation: in Mommsen, the joint performance of an official act by colleagues",
  },
  {
    head: "Turnus",
    pos: "noun",
    gloss: "rotation: the alternation of colleagues in the conduct of business, e.g. the consuls’ monthly turn with the fasces",
  },
  {
    head: "Designation",
    pos: "noun",
    gloss: "designation: the position of a magistrate elected but not yet in office (consul designatus)",
  },
  {
    head: "Wahlqualification",
    pos: "noun",
    gloss: "qualification for election: the legal conditions of eligibility for a Roman office",
  },
  {
    head: "Obligation",
    pos: "noun",
    gloss: "obligation (obligatio): in Roman private law the general concept of a legal bond, of which sale and hire are kinds",
  },
  {
    head: "Oberbeamte",
    pos: "noun",
    gloss: "chief magistrate: a magistrate with imperium at the head of the state (king, consul, dictator, praetor); in the plebs its tribunes",
  },
  {
    head: "Obermagistratur",
    pos: "noun",
    gloss: "chief magistracy: the highest office with imperium (kingship, consulship, dictatorship), as against the lower magistracies",
  },
  {
    head: "Beamtengewalt",
    pos: "noun",
    gloss: "magisterial power: the power of an official as such; Mommsen’s synonym for Amtsgewalt",
  },
  {
    head: "Specialcompetenz",
    pos: "noun",
    gloss: "special competence: a sphere of business assigned by law to a lower magistrate (aedile, quaestor), as against the general power of the chief magistrates",
  },
  {
    head: "Coercition",
    pos: "noun",
    gloss: "coercitio: the magistrate’s power to compel obedience by arrest, fine, flogging or death, without a trial",
  },
  {
    head: "Gemeinderath",
    pos: "noun",
    gloss: "council of the community: the senate considered as the council of the Roman community",
  },
  {
    head: "Gemeindeversammlung",
    pos: "noun",
    gloss: "assembly of the community: the Roman people assembled in its comitia",
  },
  {
    head: "Plebs",
    pos: "noun",
    gloss: "the plebs: the Roman citizens who were not patricians, organized under their own tribunes and aediles",
  },
  {
    head: "Prätur",
    pos: "noun",
    gloss: "praetorship: the magistracy of the praetors, below the consulship and with lesser imperium",
  },
  {
    head: "Königthum",
    pos: "noun",
    gloss: "kingship: the regal constitution of earliest Rome, for Mommsen the original form of the undivided magistracy",
  },
  {
    head: "Priesterthum",
    pos: "noun",
    gloss: "priesthood: a Roman priestly office (pontifex, augur, flamen); in Mommsen’s scheme the counterpart of the magistracy in the sacral sphere",
  },
  // Latin as Mommsen writes it
  {
    head: "ius",
    pos: "Latin noun",
    gloss: "law, right: ius publicum ‘public law’, the law concerning (or issuing from) the community, as against ius privatum; ius agendi cum populo, the right to transact with the people",
  },
  {
    head: "publicus",
    pos: "Latin adjective",
    gloss: "public, of the people (populus) as a state: ius publicum, res publica, lex publica",
  },
  {
    head: "magistratus",
    pos: "Latin noun",
    gloss: "magistracy, office; the magistrate: the officer elected by the people, the abstract noun to magister, ‘the one who has become greater’",
  },
  {
    head: "potestas",
    pos: "Latin noun",
    gloss: "power: in Mommsen the magisterial power of every magistrate as such, of which imperium is the higher form; par maiorve potestas, ‘equal or greater power’, which alone can block a magistrate",
  },
  {
    head: "par",
    pos: "Latin adjective",
    gloss: "equal: par potestas, the equal power of colleagues",
  },
  {
    head: "maior",
    pos: "Latin adjective",
    gloss: "greater: maior potestas, the greater power (of the consul over the praetor, say) that can forbid a lesser magistrate’s act",
  },
  // Scholars and works named in the prefaces
  {
    head: "Becker",
    pos: "proper noun",
    gloss: "Wilhelm Adolph Becker (1796–1846), classical scholar, who began the Handbuch der römischen Alterthümer; Joachim Marquardt completed it, and Mommsen’s Staatsrecht replaced its volume on the Roman constitution",
  },
  {
    head: "Beckersch",
    pos: "adjective",
    gloss: "Becker’s: of W. A. Becker (das Beckersche Handbuch, Becker’s Handbook of Roman Antiquities)",
  },
  {
    head: "Marquardt",
    pos: "proper noun",
    gloss: "Joachim Marquardt (1812–1882), who completed Becker’s Handbook and wrote its volumes on Roman state administration and private life",
  },
  {
    head: "Hofmann",
    pos: "proper noun",
    gloss: "Friedrich Hofmann, author of Der römische Senat zur Zeit der Republik (1847)",
  },
  {
    head: "Nipperdey",
    pos: "proper noun",
    gloss: "Karl Nipperdey (1821–1875), Latinist and historian of Roman law (Die leges annales der römischen Republik, 1865)",
  },
  {
    head: "Oldenberg",
    pos: "proper noun",
    gloss: "H. Oldenberg, the younger friend of Mommsen’s who compiled the subject and passage indexes of the Staatsrecht",
  },
  {
    head: "Hirschfeld",
    pos: "proper noun",
    gloss: "Otto Hirschfeld (1843–1922), epigraphist and historian of Roman imperial administration",
  },
  {
    head: "Pernice",
    pos: "proper noun",
    gloss: "Alfred Pernice (1841–1901), historian of Roman private law",
  },
  {
    head: "Wilamowitz",
    pos: "proper noun",
    gloss: "Ulrich von Wilamowitz-Moellendorff (1848–1931), classical philologist and Mommsen’s son-in-law",
  },
];

export function buildGlossary(fold: (s: string) => string): Map<string, { article: Article; gloss: string }> {
  const map = new Map<string, { article: Article; gloss: string }>();
  for (const item of ITEMS) {
    const key = fold(item.head);
    if (map.has(key)) throw new Error(`lib/glossary.ts: duplicate head ${item.head}`);
    map.set(key, {
      article: { head: item.head, sections: [{ label: `<i>${item.pos}</i> `, senses: [{ gloss: item.gloss }] }] },
      gloss: item.gloss,
    });
  }
  return map;
}
