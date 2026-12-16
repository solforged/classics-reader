// The reader's glossary: Mommsen's constitutional vocabulary in the sense the Staatsrecht gives it, German terms in his
// 1887 spelling and the Latin he writes as Latin (keyed by the form UDPipe leaves as its lemma; lib/lemmas.ts maps
// inflected Latin to these heads), then Rohde's terms for the novel and its forerunners and the scholars, works and
// names he cites, then Usener's terms, the abbreviations of his citations, and the gods, heroes, places and scholars he
// names, with the Lithuanian, Latvian and Old Prussian gods of his §7 and the Latin of his quotations, then Droysen's
// Greek world (peoples, places, persons and terms of the Hellenismus, from Alexander to the Diadochi). The English column
// of the reader renders the German terms as data/terms/<collection>.tsv fixes them.
import type { GlossaryItem } from "../../../scripts/core/glossary";

export const GLOSSARY: readonly GlossaryItem[] = [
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
    head: "Amt",
    pos: "noun",
    gloss: "office: a public Roman magistracy or function of state",
  },
  {
    head: "Beamte",
    pos: "noun",
    gloss: "official, magistrate: holder of a public Roman office (Mommsen alternates Beamter and Magistrat)",
  },
  {
    head: "Amtshandlung",
    pos: "noun",
    gloss: "official act: an act a magistrate performs by virtue of his office",
  },
  {
    head: "Privatalterthümer",
    pos: "noun, plural",
    gloss: "private antiquities: Roman domestic, economic, and social life as a branch of classical antiquities",
  },
  {
    head: "Militäralterthümer",
    pos: "noun, plural",
    gloss: "military antiquities: the Roman army and warfare as a branch of classical antiquities",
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
    head: "College",
    pos: "noun",
    gloss: "colleague: a fellow holder of the same Roman magistracy with equal power (1887 spelling of Kollege)",
  },
  {
    head: "Consul",
    pos: "noun",
    gloss: "consul: one of the two annually elected chief magistrates of the Roman Republic holding supreme imperium",
  },
  {
    head: "Censor",
    pos: "noun",
    gloss: "censor: Roman magistrate elected to conduct the census, review the senate roll, and let public contracts",
  },
  {
    head: "Dictator",
    pos: "noun",
    gloss: "dictator: extraordinary sole chief magistrate appointed in emergencies with supreme imperium for up to six months",
  },
  {
    head: "Aedil",
    pos: "noun",
    gloss: "aedile: Roman magistrate (plebeian or curule) charged with the care of the city, markets, grain supply, and public games",
  },
  {
    head: "Volksversammlung",
    pos: "noun",
    gloss: "assembly of the people: a formal voting assembly of the Roman citizen body (comitia)",
  },
  {
    head: "Feldherr",
    pos: "noun",
    gloss: "commander: a Roman magistrate exercising military command in the field (imperium militiae)",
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
    gloss: "the auspices (auspicium / auspicia): the right and duty of a magistrate to ascertain the will of the gods by signs before a public act",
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
  {
    head: "Volkswahl",
    pos: "noun",
    gloss: "popular election: appointment by the vote of the citizen body in its comitia; for Mommsen the defining mark of the magistratus",
  },
  {
    head: "Volksschluss",
    pos: "noun",
    gloss: "resolution of the people: a law or election voted by the comitia",
  },
  {
    head: "Amtkreis",
    pos: "noun",
    gloss: "sphere of office: the field in which a magistrate exercises his power, by subject or by place (domi or militiae)",
  },
  {
    head: "Amtsgebiet",
    pos: "noun",
    gloss: "sphere of office: the area, above all the territory (city or field), in which a magistrate’s power applies",
  },
  {
    head: "Oberamt",
    pos: "noun",
    gloss: "chief office: the magistracy with imperium (kingship, consulship, dictatorship, praetorship)",
  },
  {
    head: "oberamtlich",
    pos: "adjective",
    gloss: "of the chief office: belonging to the magistrates with imperium",
  },
  {
    head: "Unterbeamte",
    pos: "noun",
    gloss: "lower magistrate, subordinate official: an official without imperium, originally the chief magistrate’s assistant (quaestor, aedile and the like)",
  },
  {
    head: "Promagistrat",
    pos: "noun",
    gloss: "promagistrate: one who acts in place of a magistrate (pro consule, pro praetore, pro quaestore) without holding the office itself",
  },
  {
    head: "promagistratisch",
    pos: "adjective",
    gloss: "promagisterial: belonging to a promagistrate",
  },
  {
    head: "Prorogation",
    pos: "noun",
    gloss: "prorogation (prorogatio): the extension of a magistrate’s command beyond his year, by which he continues as promagistrate",
  },
  {
    head: "prorogiren",
    pos: "verb",
    gloss: "to prorogue: to extend a command beyond the term of office",
  },
  {
    head: "mandiren",
    pos: "verb",
    gloss: "to delegate (mandare): to entrust the exercise of one’s power to another, as the chief magistrate to his deputy",
  },
  {
    head: "Annuität",
    pos: "noun",
    gloss: "annual tenure: the rule that a republican magistracy lasts one year",
  },
  {
    head: "Fristerstreckung",
    pos: "noun",
    gloss: "extension of the term of office",
  },
  {
    head: "Specialgesetz",
    pos: "noun",
    gloss: "special law: a statute creating an office or conferring a power for a single case",
  },
  {
    head: "Befehlsrecht",
    pos: "noun",
    gloss: "right to give orders (right to command): the positive side of magisterial power, as against the right of prohibition",
  },
  {
    head: "Verbietungsrecht",
    pos: "noun",
    gloss: "right of prohibition: the power to forbid another magistrate’s act, the basis of intercession",
  },
  {
    head: "Imperienträger",
    pos: "noun",
    gloss: "holder of imperium: a magistrate or promagistrate with the power of command",
  },
  {
    head: "Auszugsauspicien",
    pos: "noun, plural",
    gloss: "auspices of departure: the auspices taken on the Capitol before a magistrate leaves the city as commander",
  },
  {
    head: "feldherrlich",
    pos: "adjective",
    gloss: "of the commander: belonging to the magistrate in command of an army",
  },
  {
    head: "nichtstädtisch",
    pos: "adjective",
    gloss: "non-urban: outside the city’s sphere (militiae), as against the urban (domi)",
  },
  {
    head: "consularisch",
    pos: "adjective",
    gloss: "consular: of the consul or of consular rank; consularische Gewalt, the power of a consul",
  },
  {
    head: "proprätorisch",
    pos: "adjective",
    gloss: "propraetorian: of one acting pro praetore",
  },
  {
    head: "curulisch",
    pos: "adjective",
    gloss: "curule: of the higher magistracies entitled to the curule chair (sella curulis)",
  },
  {
    head: "patricisch",
    pos: "adjective",
    gloss: "patrician: of the patriciate; patricische Magistrate, the magistrates of the whole community as against those of the plebs",
  },
  {
    head: "Quästur",
    pos: "noun",
    gloss: "quaestorship: the lowest magistracy of the community, charged with the treasury and assisting the consuls",
  },
  {
    head: "Quästor",
    pos: "noun",
    gloss: "quaestor: the magistrate who assists the consul and keeps the treasury (quaestor urbanus) or a provincial governor’s accounts",
  },
  {
    head: "Aedilität",
    pos: "noun",
    gloss: "aedileship: the office of the aediles (plebeian and curule), charged with the city’s streets, markets and games",
  },
  {
    head: "Volkstribun",
    pos: "noun",
    gloss: "tribune of the plebs (tribunus plebis): the officer of the plebs whose intercession could stop any magistrate’s act",
  },
  {
    head: "Kriegstribunat",
    pos: "noun",
    gloss: "military tribunate; Kriegstribunat consularischer Gewalt, the consular tribunate that replaced the consulship in some years",
  },
  {
    head: "Consulartribun",
    pos: "noun",
    gloss: "consular tribune: a military tribune with consular power (tribunus militum consulari potestate)",
  },
  {
    head: "Proconsul",
    pos: "noun",
    gloss: "proconsul: one who acts pro consule, usually a consul whose command has been prorogued",
  },
  {
    head: "Zwischenkönig",
    pos: "noun",
    gloss: "interrex: the magistrate who held power for five days at a time when there was neither king nor consul",
  },
  {
    head: "Reiterführer",
    pos: "noun",
    gloss: "master of the horse (magister equitum): the dictator’s subordinate",
  },
  {
    head: "Stadtpräfect",
    pos: "noun",
    gloss: "urban prefect (praefectus urbi): the deputy of the absent king or consul in the city",
  },
  {
    head: "Oberpontifex",
    pos: "noun",
    gloss: "chief pontiff (pontifex maximus)",
  },
  {
    head: "Comitien",
    pos: "noun, plural",
    gloss: "comitia: the assemblies of the Roman people, by curiae, centuries or tribes",
  },
  {
    head: "Decemvirat",
    pos: "noun",
    gloss: "decemvirate: the board of ten men (decemviri legibus scribundis) that drafted the Twelve Tables",
  },
  {
    head: "Senatsschluss",
    pos: "noun",
    gloss: "resolution of the senate (senatus consultum)",
  },
  {
    head: "Civiljurisdiction",
    pos: "noun",
    gloss: "civil jurisdiction: the magistrate’s administration of justice in private suits",
  },
  {
    head: "Fasces",
    pos: "noun, plural",
    gloss: "fasces: the bundles of rods (with axes outside the city) carried by the lictors before magistrates with imperium",
  },
  {
    head: "Amtszeichen",
    pos: "noun",
    gloss: "insignia of office: the outward marks of a magistrate (fasces, lictors, curule chair, toga praetexta)",
  },
  {
    head: "collegialisch",
    pos: "adjective",
    gloss: "collegial: of colleagues holding the same office with equal power; collegialische Intercession, the veto of one colleague against another",
  },
  {
    head: "Loos",
    pos: "noun",
    gloss: "lot (sors): the drawing of lots by which colleagues divided their spheres of business",
  },
  {
    head: "Loosung",
    pos: "noun",
    gloss: "allotment by lot (sortitio): the division of provinces or duties among colleagues by drawing lots",
  },
  {
    head: "Verloosung",
    pos: "noun",
    gloss: "allotment by lot (sortitio)",
  },
  {
    head: "loosen",
    pos: "verb",
    gloss: "to draw lots (sortiri), as colleagues did for their provinces",
  },
  {
    head: "Geschäftstheilung",
    pos: "noun",
    gloss: "division of business, division of duties: the apportioning of an office’s duties among colleagues, by lot, by agreement (comparatio) or by rotation",
  },
  {
    head: "gerirend",
    pos: "adjective",
    gloss: "acting, in charge (gerens): of the colleague who exercises the office at a given time",
  },
  {
    head: "Oberbefehl",
    pos: "noun",
    gloss: "supreme command: the command of an army held by a magistrate with imperium",
  },
  {
    head: "Oberfeldherr",
    pos: "noun",
    gloss: "commander-in-chief: the magistrate in supreme command when several commanders take the field together",
  },
  {
    head: "monarchisch",
    pos: "adjective",
    gloss: "monarchic: placing a power in a single hand, as against the collegial principle",
  },
  {
    head: "prätorisch",
    pos: "adjective",
    gloss: "praetorian: of the praetor or of praetorian rank",
  },
  {
    head: "proconsularisch",
    pos: "adjective",
    gloss: "proconsular: of one acting pro consule",
  },
  {
    head: "hauptstädtisch",
    pos: "adjective",
    gloss: "of the capital: belonging to Rome itself, as against Italy and the provinces",
  },
  {
    head: "ausserstädtisch",
    pos: "adjective",
    gloss: "outside the city: of the sphere beyond Rome, militiae",
  },
  {
    head: "überseeisch",
    pos: "adjective",
    gloss: "overseas: of the provinces beyond the sea (Sicily, Sardinia, Spain)",
  },
  {
    head: "Intercessionsrecht",
    pos: "noun",
    gloss: "right of intercession: the power of a magistrate of equal or greater power, or of a tribune, to annul another magistrate’s act",
  },
  {
    head: "Stadtpräfectur",
    pos: "noun",
    gloss: "urban prefecture: the office of the deputy left in charge of the city in the absence of king or consuls",
  },
  {
    head: "Rogation",
    pos: "noun",
    gloss: "proposal to the people (rogatio): a bill or a nomination put by a magistrate to the vote of the people",
  },
  {
    head: "Lustrum",
    pos: "noun",
    gloss: "lustrum: the purificatory sacrifice that closed the census, and the five-year period it marked",
  },
  {
    head: "Pontifex",
    pos: "noun",
    gloss: "pontiff: a member of the college of pontifices, the chief Roman priesthood",
  },
  {
    head: "Tribun",
    pos: "noun",
    gloss: "tribune: a tribune of the plebs or a military tribune, as the context shows",
  },
  {
    head: "Militärtribun",
    pos: "noun",
    gloss: "military tribune: one of the six officers of a legion",
  },
  {
    head: "Interrex",
    pos: "noun",
    gloss: "interrex: the magistrate who held power for five days at a time when there was neither king nor consul",
  },
  {
    head: "Wechselfrist",
    pos: "noun",
    gloss: "period of alternation: the fixed span (a day, a month) after which colleagues changed over in a rotation",
  },
  {
    head: "Amtführung",
    pos: "noun",
    gloss: "exercise of office: the conduct of a magistracy; Amtführung domi and militiae, its two territorial spheres",
  },
  {
    head: "Amtsbereich",
    pos: "noun",
    gloss: "sphere of office: the field, by subject or by place, in which a magistrate’s power applies",
  },
  {
    head: "Pomerium",
    pos: "noun",
    gloss: "pomerium: the sacral boundary of the city of Rome, within which the auspicium urbanum is taken and the commander may not exercise his military imperium",
  },
  {
    head: "Bannmeile",
    pos: "noun",
    gloss: "the one-mile zone: the belt up to the first milestone outside the walls that still counts as the city’s sphere (domi)",
  },
  {
    head: "Meilenstein",
    pos: "noun",
    gloss: "milestone; der erste Meilenstein, the first milestone from the gates, the limit of the urban sphere of office",
  },
  {
    head: "Mauerring",
    pos: "noun",
    gloss: "the ring of the city wall (the Servian wall)",
  },
  {
    head: "Friedensgebiet",
    pos: "noun",
    gloss: "sphere of peace: the urban sphere of office (domi), where provocatio and intercession hold",
  },
  {
    head: "Kriegsgebiet",
    pos: "noun",
    gloss: "sphere of war: the sphere of office outside the city (militiae), where the commander’s power is unrestricted",
  },
  {
    head: "Kriegsregiment",
    pos: "noun",
    gloss: "military authority: the magistrate’s rule in the sphere militiae",
  },
  {
    head: "Kriegskleid",
    pos: "noun",
    gloss: "military dress: the paludamentum, put on by the commander and his lictors on leaving the city",
  },
  {
    head: "Ruthenbündel",
    pos: "noun",
    gloss: "bundle of rods: the fasces, into which the axes are put only outside the city",
  },
  {
    head: "Provocation",
    pos: "noun",
    gloss: "provocatio: the citizen’s appeal to the people against a magistrate’s capital sentence, valid only in the urban sphere",
  },
  {
    head: "Stadtprätor",
    pos: "noun",
    gloss: "urban praetor (praetor urbanus): the praetor in charge of civil jurisdiction in Rome, who may not leave the city for more than ten days",
  },
  {
    head: "Centuriatcomitien",
    pos: "noun, plural",
    gloss: "centuriate assembly (comitia centuriata): the people assembled by centuries, in military order, outside the pomerium",
  },
  {
    head: "Dilectus",
    pos: "noun",
    gloss: "levy (dilectus): the enrolment of citizens for military service",
  },
  {
    head: "Beamtenrecht",
    pos: "noun",
    gloss: "law of the magistracy: the part of constitutional law that concerns the magistrates",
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
  {
    head: "honor",
    pos: "Latin noun",
    gloss: "honour; public office as a distinction conferred by the community, used interchangeably with magistratus",
  },
  {
    head: "minor",
    pos: "Latin adjective",
    gloss: "lesser: magistratus minores, the lower magistrates; auspicia minora, the lesser auspices",
  },
  {
    head: "provincia",
    pos: "Latin noun",
    gloss: "province: originally the sphere of business assigned to a magistrate, by lot or agreement; later also a fixed overseas territory",
  },
  {
    head: "comparatio",
    pos: "Latin noun",
    gloss: "agreement among colleagues dividing their spheres of business between them, without the lot",
  },
  {
    head: "sortitio",
    pos: "Latin noun",
    gloss: "allotment by lot of spheres of business among colleagues",
  },
  {
    head: "collega",
    pos: "Latin noun",
    gloss: "colleague: one of two or more holders of the same office with equal power",
  },
  {
    head: "ambitus",
    pos: "Latin noun",
    gloss: "canvassing for office, especially unlawful canvassing",
  },
  {
    head: "auxilium",
    pos: "Latin noun",
    gloss: "help: the protection a tribune of the plebs gave a citizen against a magistrate",
  },
  {
    head: "domi",
    pos: "Latin adverb",
    gloss: "at home: the urban sphere of office, within the city and up to the first milestone, where the magistrate’s power is limited by provocatio and intercession",
  },
  {
    head: "militiae",
    pos: "Latin adverb",
    gloss: "in the field: the sphere of office outside the city, where the commander’s imperium is unrestricted",
  },
  {
    head: "urbs",
    pos: "Latin noun",
    gloss: "the city: in constitutional law the area within the pomerium; urbs Roma propiusve urbem Romam passus mille, the city and the mile around it",
  },
  {
    head: "paludamentum",
    pos: "Latin noun",
    gloss: "the commander’s military cloak, put on when he leaves the city",
  },
  {
    head: "exercitus",
    pos: "Latin noun",
    gloss: "army: originally the citizen levy under its commander",
  },
  {
    head: "provocatio",
    pos: "Latin noun",
    gloss: "appeal to the people against a magistrate’s sentence",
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
  // Rohde’s terms for the novel and its forerunners
  {
    head: "Romandichtung",
    pos: "noun",
    gloss: "novel-writing: the novel as a kind of poetry, for Rohde a ‘prosaic poetry’ that kept the matter of poetry and gave up verse",
  },
  {
    head: "Romanlitteratur",
    pos: "noun",
    gloss: "novel literature: the Greek novels and their fragments as a body of literature",
  },
  {
    head: "Romanschreiber",
    pos: "noun",
    gloss: "novelist, writer of novels",
  },
  {
    head: "Novellistik",
    pos: "noun",
    gloss: "novella literature: the short realistic tale (the Milesian tales, Boccaccio’s kind) as a genre, which Rohde keeps apart from the novel",
  },
  {
    head: "Novellenlitteratur",
    pos: "noun",
    gloss: "novella literature: the body of short realistic tales (see Novellistik)",
  },
  {
    head: "novellistisch",
    pos: "adjective",
    gloss: "of the novella; in the manner of the novella",
  },
  {
    head: "Novellenerzählung",
    pos: "noun",
    gloss: "novella-tale: a single short tale of the novella kind",
  },
  {
    head: "Novellendichter",
    pos: "noun",
    gloss: "novella writer",
  },
  {
    head: "Litteraturgattung",
    pos: "noun",
    gloss: "literary genre (older spelling of Literaturgattung)",
  },
  {
    head: "Litteraturgeschichte",
    pos: "noun",
    gloss: "literary history (older spelling of Literaturgeschichte)",
  },
  {
    head: "litterarhistorisch",
    pos: "adjective",
    gloss: "literary-historical (older spelling of literarhistorisch)",
  },
  {
    head: "Erzählungslitteratur",
    pos: "noun",
    gloss: "narrative literature: storytelling in prose and verse as a body of literature",
  },
  {
    head: "Dichtungsgattung",
    pos: "noun",
    gloss: "genre of poetry, literary kind",
  },
  {
    head: "Liebesdichtung",
    pos: "noun",
    gloss: "love poetry; for Rohde, poetry whose matter is the story of a love",
  },
  {
    head: "Liebeserzählung",
    pos: "noun",
    gloss: "love story, erotic narrative",
  },
  {
    head: "Sagendichtung",
    pos: "noun",
    gloss: "poetry of legend: poetry whose matter is the inherited myths of gods and heroes",
  },
  {
    head: "Dichtermythen",
    pos: "noun, plural",
    gloss: "poets’ myths: the myths as the poets had shaped them, as against the popular belief behind them",
  },
  {
    head: "Götterglaube",
    pos: "noun",
    gloss: "belief in the gods",
  },
  {
    head: "Volksglaube",
    pos: "noun",
    gloss: "popular belief: the religion of the people, as against the poets’ and philosophers’ versions of it",
  },
  {
    head: "Volksphantasie",
    pos: "noun",
    gloss: "popular imagination: the collective imagination of a people, from which Rohde derives myth",
  },
  {
    head: "Ausartung",
    pos: "noun",
    gloss: "degeneration; after Schiller, the false extreme into which the naive (as realism) or the sentimental (as idealism) can fall",
  },
  {
    head: "Auctorität",
    pos: "noun",
    gloss: "authority (older spelling of Autorität)",
  },
  {
    head: "milesisch",
    pos: "adjective",
    gloss: "Milesian; die milesischen Fabeln, the Milesian tales: short erotic and comic stories named after the Milesiaka of Aristides of Miletus",
  },
  {
    head: "alexandrinisch",
    pos: "adjective",
    gloss: "Alexandrian: of the Hellenistic poets and scholars of Alexandria under the Ptolemies",
  },
  {
    head: "Dichtungsweise",
    pos: "noun",
    gloss: "manner of poetry, poetic manner",
  },
  {
    head: "Empfindungsweise",
    pos: "noun",
    gloss: "way of feeling; for Rohde the mythical way of feeling, the shared emotional relation to myth that the Hellenistic age lost",
  },
  {
    head: "Liebesabenteuer",
    pos: "noun",
    gloss: "love adventure, amorous adventure",
  },
  {
    head: "Volkssage",
    pos: "noun",
    gloss: "folk legend: a legend told among the people, not invented by a poet",
  },
  {
    head: "Liebeslegende",
    pos: "noun",
    gloss: "love legend: a local legend whose subject is a love story",
  },
  {
    head: "Liebessage",
    pos: "noun",
    gloss: "love legend: an inherited legend whose subject is a love story",
  },
  {
    head: "Ortssage",
    pos: "noun",
    gloss: "local legend, attached to one town, place or cult",
  },
  {
    head: "Ortslegende",
    pos: "noun",
    gloss: "local legend (see Ortssage)",
  },
  {
    head: "Volkslegende",
    pos: "noun",
    gloss: "folk legend (see Volkssage)",
  },
  {
    head: "Heroensage",
    pos: "noun",
    gloss: "heroic legend, legend of the heroes",
  },
  {
    head: "Sagenstoff",
    pos: "noun",
    gloss: "legendary material, the matter of legend",
  },
  {
    head: "Verwandlungssage",
    pos: "noun",
    gloss: "legend of a metamorphosis, a transformation into an animal, plant, stone or spring",
  },
  {
    head: "Metamorphosensammlung",
    pos: "noun",
    gloss: "collection of metamorphosis legends, such as Nicander’s and Parthenius’ Metamorphoses",
  },
  {
    head: "Erotiker",
    pos: "noun",
    gloss: "erotic poet: a poet of love stories, above all the Hellenistic elegists; also a writer on love (the Peripatetics’ treatises)",
  },
  {
    head: "spätgriechisch",
    pos: "adjective",
    gloss: "late Greek: of the Greek literature of the Roman empire, the age of the sophistic novels",
  },
  {
    head: "Erzählungskunst",
    pos: "noun",
    gloss: "art of narrative, storytelling as an art",
  },
  {
    head: "Erzählungsweise",
    pos: "noun",
    gloss: "manner of narration",
  },
  {
    head: "Liebesleidenschaft",
    pos: "noun",
    gloss: "passion of love",
  },
  {
    head: "Liebesempfindung",
    pos: "noun",
    gloss: "feeling of love",
  },
  {
    head: "Liebesbündniss",
    pos: "noun",
    gloss: "love union, a bond of love (older spelling of Liebesbündnis)",
  },
  {
    head: "Liebesbund",
    pos: "noun",
    gloss: "bond of love, a lovers’ union",
  },
  {
    head: "Liebesfabel",
    pos: "noun",
    gloss: "love fable: the plot of a love story",
  },
  {
    head: "Liebespoesie",
    pos: "noun",
    gloss: "love poetry",
  },
  {
    head: "Liebestragödie",
    pos: "noun",
    gloss: "love tragedy, a tragedy whose plot is a love; for Rohde, Sophocles’ Phaedra was the first",
  },
  {
    head: "Liebesnovelle",
    pos: "noun",
    gloss: "love novella, a short tale of love",
  },
  {
    head: "Liebesintrigue",
    pos: "noun",
    gloss: "love intrigue (older spelling of Liebesintrige)",
  },
  {
    head: "Liebesgöttin",
    pos: "noun",
    gloss: "goddess of love, Aphrodite",
  },
  {
    head: "Weiberliebe",
    pos: "noun",
    gloss: "love of women (as against the love of boys)",
  },
  {
    head: "Gattenwahl",
    pos: "noun",
    gloss: "choice of a husband or wife; in the legends, the bride’s choice of her husband at a feast",
  },
  {
    head: "Tragiker",
    pos: "noun",
    gloss: "tragedian, writer of tragedies",
  },
  {
    head: "Tragödiendichter",
    pos: "noun",
    gloss: "tragic poet",
  },
  {
    head: "Peripatetiker",
    pos: "noun",
    gloss: "Peripatetic, a philosopher of Aristotle’s school",
  },
  {
    head: "Lehrgedicht",
    pos: "noun",
    gloss: "didactic poem",
  },
  {
    head: "Volksüberlieferung",
    pos: "noun",
    gloss: "popular tradition",
  },
  {
    head: "Pantomimus",
    pos: "noun",
    gloss: "pantomime: the Roman imperial dance drama in which one masked dancer mimed a mythical story to song and music",
  },
  {
    head: "Traumgesicht",
    pos: "noun",
    gloss: "dream vision",
  },
  {
    head: "Stubendichtung",
    pos: "noun",
    gloss: "study poetry, poetry made at the desk (Rohde’s word for the learned Hellenistic poetry)",
  },
  {
    head: "Seelenmalerei",
    pos: "noun",
    gloss: "painting of the soul: the depiction of inner feeling",
  },
  {
    head: "althellenisch",
    pos: "adjective",
    gloss: "of old Hellas, of the Greece before Alexander",
  },
  {
    head: "unepisch",
    pos: "adjective",
    gloss: "unepic, foreign to the manner of epic",
  },
  {
    head: "Historisirung",
    pos: "noun",
    gloss: "historicizing: turning a myth into history (older spelling of Historisierung)",
  },
  {
    head: "Mannichfaltigkeit",
    pos: "noun",
    gloss: "variety, diversity (older spelling of Mannigfaltigkeit)",
  },
  {
    head: "verhängnissvoll",
    pos: "adjective",
    gloss: "fateful, disastrous (older spelling of verhängnisvoll)",
  },
  {
    head: "phantasievoll",
    pos: "adjective",
    gloss: "imaginative (older spelling of fantasievoll)",
  },
  {
    head: "Hetäre",
    pos: "noun",
    gloss: "hetaera, a Greek courtesan",
  },
  {
    head: "Königszeit",
    pos: "noun",
    gloss: "age of the kings; for Rohde, the Hellenistic monarchies after Alexander",
  },
  {
    head: "sinnreich",
    pos: "adjective",
    gloss: "ingenious, clever, full of meaning",
  },
  {
    head: "ethnographisch",
    pos: "adjective",
    gloss: "ethnographic: describing foreign peoples, their lands and customs; for Rohde, of the travellers’ and geographers’ tales of distant peoples",
  },
  {
    head: "Erdichtung",
    pos: "noun",
    gloss: "fiction, invention: something made up rather than reported",
  },
  {
    head: "erdichtet",
    pos: "adjective",
    gloss: "invented, made up, fictitious",
  },
  {
    head: "Reisedichtung",
    pos: "noun",
    gloss: "travel fiction: invented tales of journeys to distant and fabulous lands",
  },
  {
    head: "Reisefabulistik",
    pos: "noun",
    gloss: "fabulous travel-telling: the invention of wondrous tales of journeys and distant peoples",
  },
  {
    head: "Fabulistik",
    pos: "noun",
    gloss: "fable-telling: the invention of fabulous tales",
  },
  {
    head: "Reisefabulist",
    pos: "noun",
    gloss: "teller of fabulous travel tales",
  },
  {
    head: "Reiseroman",
    pos: "noun",
    gloss: "travel novel: a novel built on a fabulous journey",
  },
  {
    head: "Reisebeschreiber",
    pos: "noun",
    gloss: "writer of travel accounts",
  },
  {
    head: "Wunderbericht",
    pos: "noun",
    gloss: "report of marvels, a traveller’s account of wonders",
  },
  {
    head: "Wundererzählung",
    pos: "noun",
    gloss: "tale of marvels",
  },
  {
    head: "Märchendichtung",
    pos: "noun",
    gloss: "fairy-tale poetry; the invention of fairy tales",
  },
  {
    head: "Volksdichtung",
    pos: "noun",
    gloss: "folk poetry, popular poetry",
  },
  {
    head: "Romandichter",
    pos: "noun",
    gloss: "writer of novels, novelist",
  },
  {
    head: "Grundthema",
    pos: "noun",
    gloss: "basic theme, main subject",
  },
  {
    head: "Kunstweise",
    pos: "noun",
    gloss: "artistic manner, way of composing",
  },
  {
    head: "Phantasiewelt",
    pos: "noun",
    gloss: "world of the imagination, imaginary world",
  },
  {
    head: "Glückszustand",
    pos: "noun",
    gloss: "state of happiness, blessed condition",
  },
  {
    head: "halbmenschlich",
    pos: "adjective",
    gloss: "half-human",
  },
  {
    head: "wunderreich",
    pos: "adjective",
    gloss: "full of wonders",
  },
  {
    head: "urgriechisch",
    pos: "adjective",
    gloss: "primevally Greek, Greek from the beginning",
  },
  {
    head: "vorgriechisch",
    pos: "adjective",
    gloss: "pre-Greek",
  },
  {
    head: "parodistisch",
    pos: "adjective",
    gloss: "parodic, by way of parody",
  },
  {
    head: "mannichfaltig",
    pos: "adjective",
    gloss: "manifold, varied (older spelling of mannigfaltig)",
  },
  {
    head: "geheimnissvoll",
    pos: "adjective",
    gloss: "mysterious (older spelling of geheimnisvoll)",
  },
  {
    head: "fabulös",
    pos: "adjective",
    gloss: "fabulous, legendary; Rohde writes fabulos",
  },
  {
    head: "Pythagoreismus",
    pos: "noun",
    gloss: "Pythagoreanism, the doctrine and way of life of the Pythagoreans",
  },
  {
    head: "Erdstrecke",
    pos: "noun",
    gloss: "tract of land, stretch of the earth",
  },
  {
    head: "Erdgrenze",
    pos: "noun",
    gloss: "limit of the earth, the edge of the known world",
  },
  {
    head: "pythagoreisch",
    pos: "adjective",
    gloss: "Pythagorean",
  },
  {
    head: "Verschlingung",
    pos: "noun",
    gloss: "interweaving, entanglement (of plot threads)",
  },
  {
    head: "Naivetät",
    pos: "noun",
    gloss: "naivety, naturalness (older spelling of Naivität)",
  },
  {
    head: "Sophist",
    pos: "noun",
    gloss: "sophist: for Rohde, the travelling teacher and display orator of the Greek renaissance under the Roman empire (the ‘Second Sophistic’)",
  },
  {
    head: "Sophistik",
    pos: "noun",
    gloss: "the sophistic: the rhetorical movement of the Greek sophists of the imperial age, the ‘Second Sophistic’",
  },
  {
    head: "Rhetor",
    pos: "noun",
    gloss: "rhetor, teacher of rhetoric",
  },
  {
    head: "Rhetorenschule",
    pos: "noun",
    gloss: "school of rhetoric",
  },
  {
    head: "Beredtsamkeit",
    pos: "noun",
    gloss: "eloquence, oratory (older spelling of Beredsamkeit)",
  },
  {
    head: "Staatsberedtsamkeit",
    pos: "noun",
    gloss: "political oratory, the eloquence of the assembly and the state",
  },
  {
    head: "asianisch",
    pos: "adjective",
    gloss: "Asianic: of the florid, ornate style of oratory associated with the cities of Asia Minor, opposed to Atticism",
  },
  {
    head: "Asianer",
    pos: "noun",
    gloss: "Asianist, an orator of the Asianic style",
  },
  {
    head: "altattisch",
    pos: "adjective",
    gloss: "Old Attic: of the classical Athenian orators and their language",
  },
  {
    head: "rednerisch",
    pos: "adjective",
    gloss: "oratorical, rhetorical",
  },
  {
    head: "Redelehrer",
    pos: "noun",
    gloss: "teacher of oratory",
  },
  {
    head: "Redekünstler",
    pos: "noun",
    gloss: "artist in words, virtuoso orator",
  },
  {
    head: "Prunkrede",
    pos: "noun",
    gloss: "display speech, epideictic oration delivered for show",
  },
  {
    head: "Prunkredner",
    pos: "noun",
    gloss: "display orator",
  },
  {
    head: "epideiktisch",
    pos: "adjective",
    gloss: "epideictic: of the oratory of display and praise, as opposed to forensic and deliberative speech",
  },
  {
    head: "Declamator",
    pos: "noun",
    gloss: "declaimer, a speaker of school declamations",
  },
  {
    head: "Uebungsrede",
    pos: "noun",
    gloss: "practice speech, school declamation",
  },
  {
    head: "Improvisator",
    pos: "noun",
    gloss: "improviser, a speaker who extemporizes",
  },
  {
    head: "Kunstübung",
    pos: "noun",
    gloss: "practice of an art; artistic practice",
  },
  {
    head: "kunstmässig",
    pos: "adjective",
    gloss: "artistic, according to the rules of art (older spelling of kunstmäßig)",
  },
  {
    head: "Schreibart",
    pos: "noun",
    gloss: "style of writing",
  },
  {
    head: "Stilart",
    pos: "noun",
    gloss: "kind of style",
  },
  {
    head: "Manierist",
    pos: "noun",
    gloss: "mannerist, a writer of affected style",
  },
  {
    head: "Prosadichtung",
    pos: "noun",
    gloss: "prose poetry: imaginative literature in prose",
  },
  {
    head: "Schaustellung",
    pos: "noun",
    gloss: "exhibition, public display",
  },
  {
    head: "adelich",
    pos: "adjective",
    gloss: "noble, aristocratic (older spelling of adelig)",
  },
  {
    head: "Hellenenthum",
    pos: "noun",
    gloss: "Hellenism, Greekness, the Greek nation and its culture (older spelling of Hellenentum)",
  },
  {
    head: "Schriftwerk",
    pos: "noun",
    gloss: "written work",
  },
  {
    head: "Geschichtschreibung",
    pos: "noun",
    gloss: "historiography (older spelling of Geschichtsschreibung)",
  },
  {
    head: "Lehrstuhl",
    pos: "noun",
    gloss: "professorial chair; here an endowed chair of rhetoric",
  },
  {
    head: "Zusammenwirken",
    pos: "noun",
    gloss: "cooperation, interplay, combined effect",
  },
  {
    head: "zuströmen",
    pos: "verb",
    gloss: "to stream towards, flock to",
  },
  {
    head: "Schwelgerei",
    pos: "noun",
    gloss: "indulgence, luxurious revelling",
  },
  {
    head: "Selbstgefühl",
    pos: "noun",
    gloss: "self-esteem, sense of one’s own worth",
  },
  {
    head: "Stadtgemeinde",
    pos: "noun",
    gloss: "municipality, city community",
  },
  {
    head: "Wettspiel",
    pos: "noun",
    gloss: "contest, competitive game",
  },
  {
    head: "Lebhaftigkeit",
    pos: "noun",
    gloss: "liveliness, vivacity",
  },
  {
    head: "Beflissenheit",
    pos: "noun",
    gloss: "zeal, eagerness, assiduity",
  },
  {
    head: "Widerstreit",
    pos: "noun",
    gloss: "conflict, contention",
  },
  {
    head: "Zurüstung",
    pos: "noun",
    gloss: "preparation, equipment",
  },
  {
    head: "unorganisch",
    pos: "adjective",
    gloss: "inorganic: not grown naturally, mechanically put together",
  },
  {
    head: "ephesisch",
    pos: "adjective",
    gloss: "Ephesian, of Ephesus",
  },
  {
    head: "entgegentreten",
    pos: "verb",
    gloss: "to step up to, confront, oppose",
  },
  {
    head: "zurückschließen",
    pos: "verb",
    gloss: "to infer backwards, conclude from a later state to an earlier one",
  },
  {
    head: "Scheinkampf",
    pos: "noun",
    gloss: "mock fight, sham battle",
  },
  {
    head: "Schulsaal",
    pos: "noun",
    gloss: "schoolroom, lecture hall",
  },
  {
    head: "Traumbild",
    pos: "noun",
    gloss: "dream image, vision",
  },
  {
    head: "Kunstrede",
    pos: "noun",
    gloss: "artistic speech, a speech composed by the rules of rhetoric",
  },
  {
    head: "Prachtrede",
    pos: "noun",
    gloss: "showpiece speech, display oration",
  },
  {
    head: "Kunstreise",
    pos: "noun",
    gloss: "art tour: a sophist’s journey from city to city to give display speeches",
  },
  {
    head: "Rednerkampf",
    pos: "noun",
    gloss: "oratorical contest",
  },
  {
    head: "Gelegenheitsrede",
    pos: "noun",
    gloss: "occasional speech, a speech for a particular occasion",
  },
  {
    head: "Schulberedtsamkeit",
    pos: "noun",
    gloss: "school eloquence: the oratory of the rhetorical schools",
  },
  {
    head: "Kunstvermögen",
    pos: "noun",
    gloss: "artistic ability, skill in an art",
  },
  {
    head: "Kunstrednerei",
    pos: "noun",
    gloss: "artificial speechifying (disparaging)",
  },
  {
    head: "Redeübung",
    pos: "noun",
    gloss: "speaking exercise, practice in oratory",
  },
  {
    head: "Lehrvortrag",
    pos: "noun",
    gloss: "lecture, teaching discourse",
  },
  {
    head: "Narthexträger",
    pos: "noun",
    gloss: "narthex-bearer: one carrying the fennel wand (narthex) in Dionysiac rites, as opposed to the true bacchant",
  },
  {
    head: "Bakche",
    pos: "noun",
    gloss: "bacchant, a true votary of Dionysus",
  },
  {
    head: "autoschediastisch",
    pos: "adjective",
    gloss: "improvised, extempore (from Greek αὐτοσχέδιος)",
  },
  {
    head: "Sophistenzeit",
    pos: "noun",
    gloss: "the age of the sophists",
  },
  {
    head: "Helladarch",
    pos: "noun",
    gloss: "Helladarch, president of the Panhellenic league in the imperial age",
  },
  {
    head: "Philhellene",
    pos: "noun",
    gloss: "philhellene, a lover and patron of the Greeks",
  },
  {
    head: "Gymnosophist",
    pos: "noun",
    gloss: "gymnosophist: one of the “naked sages” of India, or in Heliodorus of Ethiopia",
  },
  {
    head: "Erkennungszeichen",
    pos: "noun",
    gloss: "token of recognition, by which a lost child or lover is recognized",
  },
  {
    head: "Grabgewölbe",
    pos: "noun",
    gloss: "burial vault",
  },
  {
    head: "Nilmündung",
    pos: "noun",
    gloss: "mouth of the Nile",
  },
  {
    head: "Keuschheitsprobe",
    pos: "noun",
    gloss: "chastity test, an ordeal proving virginity",
  },
  {
    head: "Excurs",
    pos: "noun",
    gloss: "excursus, digression",
  },
  {
    head: "Artemistempel",
    pos: "noun",
    gloss: "temple of Artemis",
  },
  {
    head: "Hauptperson",
    pos: "noun",
    gloss: "main character",
  },
  {
    head: "Wahrsagung",
    pos: "noun",
    gloss: "prophecy, soothsaying",
  },
  {
    head: "Götterleitung",
    pos: "noun",
    gloss: "guidance by the gods, divine direction of the plot",
  },
  {
    head: "Scribent",
    pos: "noun",
    gloss: "scribbler, hack writer",
  },
  {
    head: "Wiedererkennung",
    pos: "noun",
    gloss: "recognition (anagnorisis)",
  },
  {
    head: "Sumpfräuber",
    pos: "noun",
    gloss: "marsh robber: one of the herdsmen-brigands of the Nile delta",
  },
  {
    head: "Opferung",
    pos: "noun",
    gloss: "sacrifice, offering up",
  },
  {
    head: "Vorstellungsweise",
    pos: "noun",
    gloss: "way of thinking, conception",
  },
  {
    head: "neupythagoreisch",
    pos: "adjective",
    gloss: "Neopythagorean",
  },
  {
    head: "vielbewundert",
    pos: "adjective",
    gloss: "much admired",
  },
  {
    head: "Charakterzeichnung",
    pos: "noun",
    gloss: "characterization, the drawing of character",
  },
  {
    head: "Bukolen",
    pos: "noun",
    gloss: "the Boukoloi, the herdsmen-brigands of the Nile delta",
  },
  {
    head: "Neoplatonismus",
    pos: "noun",
    gloss: "Neoplatonism",
  },
  {
    head: "Abgeschmacktheit",
    pos: "noun",
    gloss: "tastelessness, absurdity",
  },
  {
    head: "Seefahrt",
    pos: "noun",
    gloss: "sea voyage",
  },
  {
    head: "Nymphengrotte",
    pos: "noun",
    gloss: "grotto of the nymphs",
  },
  {
    head: "Hirtenroman",
    pos: "noun",
    gloss: "pastoral novel",
  },
  {
    head: "Naturgefühl",
    pos: "noun",
    gloss: "feeling for nature",
  },
  {
    head: "rhodisch",
    pos: "adjective",
    gloss: "Rhodian, of Rhodes",
  },
  {
    head: "Lebensgeschichte",
    pos: "noun",
    gloss: "life story, biography",
  },
  {
    head: "Partherkrieg",
    pos: "noun",
    gloss: "Parthian war",
  },
  {
    head: "Partherkönig",
    pos: "noun",
    gloss: "king of the Parthians",
  },
  {
    head: "Redeblume",
    pos: "noun",
    gloss: "flower of speech, rhetorical ornament",
  },
  {
    head: "weiterfliehen",
    pos: "verb",
    gloss: "to flee further",
  },
  {
    head: "Romanerzählung",
    pos: "noun",
    gloss: "the narrative of a novel",
  },
  {
    head: "Darstellungsweise",
    pos: "noun",
    gloss: "manner of presentation",
  },
  {
    head: "kunstgerecht",
    pos: "adjective",
    gloss: "according to the rules of art",
  },
  {
    head: "Gerichtsrede",
    pos: "noun",
    gloss: "forensic speech",
  },
  {
    head: "Weihgeschenk",
    pos: "noun",
    gloss: "votive offering",
  },
  {
    head: "Liebeswerbung",
    pos: "noun",
    gloss: "courtship, wooing",
  },
  {
    head: "Byzantier",
    pos: "noun",
    gloss: "Byzantine, inhabitant of Byzantium",
  },
  {
    head: "Schlafpulver",
    pos: "noun",
    gloss: "sleeping powder",
  },
  {
    head: "sowenig",
    pos: "conjunction",
    gloss: "as little (as), however little",
  },
  {
    head: "sogut",
    pos: "conjunction",
    gloss: "as well (as), just as",
  },
  {
    head: "Erquickung",
    pos: "noun",
    gloss: "refreshment",
  },
  {
    head: "Praefect",
    pos: "noun",
    gloss: "prefect",
  },
  {
    head: "einschiffen",
    pos: "verb",
    gloss: "to embark; sich einschiffen: to take ship",
  },
  {
    head: "zuvörderst",
    pos: "adverb",
    gloss: "first of all",
  },
  {
    head: "Ansetzung",
    pos: "noun",
    gloss: "dating, fixing of a date",
  },
  {
    head: "unabwendlich",
    pos: "adjective",
    gloss: "inevitable (older form of unabwendbar)",
  },
  {
    head: "Inhaltsübersicht",
    pos: "noun",
    gloss: "summary of contents",
  },
  {
    head: "Seesturm",
    pos: "noun",
    gloss: "storm at sea",
  },
  {
    head: "Ungeschick",
    pos: "noun",
    gloss: "clumsiness",
  },
  {
    head: "zusammenhanglos",
    pos: "adjective",
    gloss: "incoherent, disconnected",
  },
  {
    head: "Volksbuch",
    pos: "noun",
    gloss: "chapbook, popular book",
  },
  {
    head: "unverrichtet",
    pos: "adjective",
    gloss: "unaccomplished; unverrichteter Dinge: without having achieved anything",
  },
  {
    head: "Meeresufer",
    pos: "noun",
    gloss: "seashore",
  },
  {
    head: "Schiffsraum",
    pos: "noun",
    gloss: "ship’s hold",
  },
  {
    head: "Räthselfrage",
    pos: "noun",
    gloss: "riddle",
  },
  {
    head: "Märchenkönig",
    pos: "noun",
    gloss: "fairy-tale king",
  },
  {
    head: "Apolloniusroman",
    pos: "noun",
    gloss: "the Apollonius novel, the Story of Apollonius of Tyre",
  },
  {
    head: "Gastfreund",
    pos: "noun",
    gloss: "guest-friend: a host or guest bound by hospitality",
  },
  {
    head: "Inconvenienz",
    pos: "noun",
    gloss: "impropriety, unseemliness",
  },
  {
    head: "Orakelspruch",
    pos: "noun",
    gloss: "oracle, oracular saying",
  },
  {
    head: "Tyrier",
    pos: "noun",
    gloss: "Tyrian, man of Tyre",
  },
  {
    head: "Liebesantrag",
    pos: "noun",
    gloss: "amorous proposal, declaration of love",
  },
  {
    head: "Mitgefangene",
    pos: "noun",
    gloss: "fellow prisoner",
  },
  {
    head: "Schwestersohn",
    pos: "noun",
    gloss: "sister’s son, nephew",
  },
  {
    head: "Prophetenwürde",
    pos: "noun",
    gloss: "office of prophet",
  },
  {
    head: "Isistempel",
    pos: "noun",
    gloss: "temple of Isis",
  },
  {
    head: "Kriegszug",
    pos: "noun",
    gloss: "campaign, military expedition",
  },
  {
    head: "Smaragdgrube",
    pos: "noun",
    gloss: "emerald mine",
  },
  {
    head: "aethiopisch",
    pos: "adjective",
    gloss: "Ethiopian",
  },
  {
    head: "Serer",
    pos: "noun",
    gloss: "the Seres, the silk people of the far east (the Chinese)",
  },
  {
    head: "Troglodyten",
    pos: "noun",
    gloss: "Troglodytes, cave-dwellers of the Red Sea coast",
  },
  {
    head: "Hochzeitsfest",
    pos: "noun",
    gloss: "wedding feast",
  },
  {
    head: "Mittelwesen",
    pos: "noun",
    gloss: "intermediate being between gods and men, daemon",
  },
  {
    head: "meroïtisch",
    pos: "adjective",
    gloss: "Meroitic, of Meroë",
  },
  {
    head: "kurzweg",
    pos: "adverb",
    gloss: "simply, without further ado",
  },
  {
    head: "absichtsvoll",
    pos: "adjective",
    gloss: "deliberate, intentional",
  },
  {
    head: "Gliederpuppe",
    pos: "noun",
    gloss: "jointed doll, puppet",
  },
  {
    head: "Musterhaftigkeit",
    pos: "noun",
    gloss: "exemplariness",
  },
  {
    head: "Idealgestalt",
    pos: "noun",
    gloss: "ideal figure",
  },
  {
    head: "Liebesnoth",
    pos: "noun",
    gloss: "distress of love, lovesickness",
  },
  {
    head: "Frühlicht",
    pos: "noun",
    gloss: "light of dawn",
  },
  {
    head: "nachrühmen",
    pos: "verb",
    gloss: "to say in someone’s praise, credit someone with",
  },
  {
    head: "auxomitisch",
    pos: "adjective",
    gloss: "Axumite, of the kingdom of Axum",
  },
  {
    head: "unleidlich",
    pos: "adjective",
    gloss: "unbearable",
  },
  {
    head: "Sentenz",
    pos: "noun",
    gloss: "maxim, sententia",
  },
  {
    head: "selbsterfunden",
    pos: "adjective",
    gloss: "invented by oneself",
  },
  {
    head: "Soloecismus",
    pos: "noun",
    gloss: "solecism",
  },
  {
    head: "kenntlich",
    pos: "adjective",
    gloss: "recognizable",
  },
  {
    head: "Wirkungskreis",
    pos: "noun",
    gloss: "sphere of activity",
  },
  {
    head: "Neuplatoniker",
    pos: "noun",
    gloss: "Neoplatonist",
  },
  {
    head: "Glaubensweise",
    pos: "noun",
    gloss: "manner of belief, creed",
  },
  {
    head: "Anschauungsweise",
    pos: "noun",
    gloss: "way of looking at things, outlook",
  },
  {
    head: "Festgesandtschaft",
    pos: "noun",
    gloss: "festal embassy (theoria)",
  },
  {
    head: "Sühnopfer",
    pos: "noun",
    gloss: "expiatory sacrifice",
  },
  {
    head: "Reminiscenz",
    pos: "noun",
    gloss: "reminiscence, echo of an earlier text",
  },
  {
    head: "Exercitium",
    pos: "noun",
    gloss: "exercise, school exercise",
  },
  {
    head: "fortschleppen",
    pos: "verb",
    gloss: "to drag away",
  },
  {
    head: "Gerichtssitzung",
    pos: "noun",
    gloss: "court session",
  },
  {
    head: "Weichlichkeit",
    pos: "noun",
    gloss: "softness, effeminacy",
  },
  {
    head: "Pflegeältern",
    pos: "noun",
    gloss: "foster parents (older spelling of Pflegeeltern)",
  },
  {
    head: "Hirtenflur",
    pos: "noun",
    gloss: "pasture, the shepherds’ fields",
  },
  {
    head: "Traubenernte",
    pos: "noun",
    gloss: "grape harvest, vintage",
  },
  {
    head: "Fabulist",
    pos: "noun",
    gloss: "fable-teller, storyteller",
  },
  {
    head: "Landschaftsmalerei",
    pos: "noun",
    gloss: "landscape painting",
  },
  {
    head: "Naturempfindung",
    pos: "noun",
    gloss: "feeling for nature",
  },
  {
    head: "Affectation",
    pos: "noun",
    gloss: "affectation",
  },
  {
    head: "Ethopoeie",
    pos: "noun",
    gloss: "ethopoeia: a rhetorical exercise in the speech a given character would make",
  },
  {
    head: "hirtenmässig",
    pos: "adjective",
    gloss: "shepherd-like, pastoral",
  },
  {
    head: "Carrikatur",
    pos: "noun",
    gloss: "caricature",
  },
  {
    head: "Hss",
    pos: "noun",
    gloss: "manuscripts (abbreviation of Handschriften)",
  },
  {
    head: "Trimeter",
    pos: "noun",
    gloss: "trimeter, the iambic verse of drama",
  },
  {
    head: "Parther",
    pos: "noun",
    gloss: "Parthian",
  },
  {
    head: "spätbyzantinisch",
    pos: "adjective",
    gloss: "late Byzantine",
  },
  {
    head: "Rhodier",
    pos: "noun",
    gloss: "Rhodian, man of Rhodes",
  },
  {
    head: "Elternpaar",
    pos: "noun",
    gloss: "pair of parents",
  },
  {
    head: "Räuberhaus",
    pos: "noun",
    gloss: "robbers’ house",
  },
  {
    head: "Schulmodell",
    pos: "noun",
    gloss: "school model, set pattern",
  },
  {
    head: "altbabylonisch",
    pos: "adjective",
    gloss: "Old Babylonian",
  },
  {
    head: "altspartanisch",
    pos: "adjective",
    gloss: "old Spartan",
  },
  {
    head: "heldenmüthig",
    pos: "adjective",
    gloss: "heroic",
  },
  {
    head: "innerste",
    pos: "adjective",
    gloss: "innermost",
  },
  {
    head: "kolophonisch",
    pos: "adjective",
    gloss: "Colophonian, of Colophon",
  },
  {
    head: "Mytilenäer",
    pos: "noun",
    gloss: "Mytilenean, man of Mytilene",
  },
  {
    head: "Methymnäer",
    pos: "noun",
    gloss: "Methymnean, man of Methymna",
  },
  {
    head: "Auswuchs",
    pos: "noun",
    gloss: "excrescence, outgrowth",
  },
  // Scholars, works and names Rohde cites
  {
    head: "Chassang",
    pos: "proper noun",
    gloss: "Alexis Chassang (1827–1888), French Hellenist, author of Histoire du roman et de ses rapports avec l’histoire dans l’antiquité grecque et latine (1862)",
  },
  {
    head: "Huet",
    pos: "proper noun",
    gloss: "Pierre-Daniel Huet (1630–1721), Bishop of Avranches, whose Traité de l’origine des romans (1670) derived the novel from the Orient",
  },
  {
    head: "Dunlop",
    pos: "proper noun",
    gloss: "John Colin Dunlop (1785–1842), Scottish author of The History of Fiction (1814)",
  },
  {
    head: "Koraïs",
    pos: "proper noun",
    gloss: "Adamantios Koraïs (1748–1833), Greek scholar in Paris; his edition of Heliodorus’ Aethiopica (1804) opens with a letter on the Greek novel",
  },
  {
    head: "Villemain",
    pos: "proper noun",
    gloss: "Abel-François Villemain (1790–1870), French critic and minister, author of an Essai sur les romans grecs",
  },
  {
    head: "Buttmann",
    pos: "proper noun",
    gloss: "Philipp Buttmann (1764–1829), Berlin philologist, author of Mythologus (1828–1829)",
  },
  {
    head: "Scudéry",
    pos: "proper noun",
    gloss: "Georges de Scudéry (1601–1667), under whose name his sister Madeleine (1607–1701) published the long heroic novels Artamène and Clélie",
  },
  {
    head: "Gomberville",
    pos: "proper noun",
    gloss: "Marin Le Roy de Gomberville (1600–1674), French author of heroic novels (Polexandre)",
  },
  {
    head: "Aristides",
    pos: "proper noun",
    gloss: "Aristides of Miletus (about 100 BC), author of the lost Milesiaka, the bawdy tales that gave the Milesian tales their name",
  },
  {
    head: "Milet",
    pos: "proper noun",
    gloss: "Miletus, Greek city on the coast of Asia Minor",
  },
  {
    head: "Tatius",
    pos: "proper noun",
    gloss: "Achilles Tatius, author of the Greek novel Leucippe and Clitophon",
  },
  {
    head: "Pantschatantra",
    pos: "proper noun",
    gloss: "the Panchatantra, Sanskrit collection of animal fables",
  },
  {
    head: "Sindabad",
    pos: "proper noun",
    gloss: "the Book of Sindbad, the oriental frame tale of the Seven Sages (not Sindbad the Sailor)",
  },
  {
    head: "Vetâlapantschavinçati",
    pos: "proper noun",
    gloss: "the Vetālapañcaviṃśati, ‘Twenty-five tales of the vampire’, Sanskrit story collection",
  },
  {
    head: "Gräen",
    pos: "proper noun",
    gloss: "the Graeae, sisters of the Gorgons, grey-haired from birth (Hesiod, Theogony 270–271)",
  },
  {
    head: "Aphrodite",
    pos: "proper noun",
    gloss: "Aphrodite, Greek goddess of love",
  },
  {
    head: "Hippolytus",
    pos: "proper noun",
    gloss: "Hippolytus, son of Theseus, loved by his stepmother Phaedra; Euripides’ tragedy on him",
  },
  {
    head: "Nonnus",
    pos: "proper noun",
    gloss: "Nonnus of Panopolis (5th century AD), author of the Dionysiaca, a Greek epic in 48 books",
  },
  {
    head: "Aetia",
    pos: "proper noun",
    gloss: "the Aetia (‘Causes’) of Callimachus, elegiac poem on the origins of cults, customs and names",
  },
  {
    head: "Stratonice",
    pos: "proper noun",
    gloss: "Stratonice, wife of Seleucus I, given by him to his son Antiochus, who was sick with love for her",
  },
  {
    head: "Erasistratus",
    pos: "proper noun",
    gloss: "Erasistratus of Ceos (3rd century BC), physician who diagnosed Antiochus’ love for Stratonice",
  },
  {
    head: "Kleopatra",
    pos: "proper noun",
    gloss: "Cleopatra: in Droysen Philip II’s last wife, niece of Attalus (m. 337 BC), and Alexander’s sister, wife of Alexander of Epirus; ambiguous, read by context",
  },
  {
    head: "Eros",
    pos: "proper noun",
    gloss: "Eros, the Greek god of love, son of Aphrodite",
  },
  {
    head: "Hyperboreer",
    pos: "proper noun",
    gloss: "the Hyperboreans, a fabulous blessed people ‘beyond the north wind’",
  },
  {
    head: "Tyche",
    pos: "proper noun",
    gloss: "Tyche, Fortune, the Greek goddess of chance",
  },
  {
    head: "Diadochen",
    pos: "proper noun",
    gloss: "the Diadochi, Alexander’s successors who divided his empire",
  },
  {
    head: "Thulite",
    pos: "proper noun",
    gloss: "Thulite, an inhabitant of Thule",
  },
  {
    head: "Thule",
    pos: "proper noun",
    gloss: "Thule, the island at the northern edge of the world first reported by Pytheas",
  },
  {
    head: "Pygmäen",
    pos: "proper noun",
    gloss: "the Pygmies, a fabulous dwarf people at the edges of the earth",
  },
  {
    head: "Arimaspen",
    pos: "proper noun",
    gloss: "the Arimaspians, a one-eyed people of the far north in Aristeas and Herodotus",
  },
  {
    head: "panchäisch",
    pos: "adjective",
    gloss: "Panchaean: of Panchaea, the utopian island of Euhemerus’ Sacred Record",
  },
  {
    head: "rhipäisch",
    pos: "adjective",
    gloss: "Rhipaean: of the Rhipaean mountains, a fabulous range in the far north",
  },
  {
    head: "Scythe",
    pos: "proper noun",
    gloss: "Scythian (older spelling of Skythe)",
  },
  {
    head: "Aethiope",
    pos: "proper noun",
    gloss: "Ethiopian (older spelling of Äthiopier)",
  },
  {
    head: "Byzantiner",
    pos: "proper noun",
    gloss: "Byzantine, a writer of the Byzantine age",
  },
  {
    head: "Diogenes",
    pos: "proper noun",
    gloss: "Antonius Diogenes, author of the novel The Wonders beyond Thule (1st century AD?), known from Photius’ summary",
  },
  {
    head: "Paapis",
    pos: "proper noun",
    gloss: "Paapis, the Egyptian magician who pursues Derkyllis in Antonius Diogenes’ novel",
  },
  {
    head: "Porphyrius",
    pos: "proper noun",
    gloss: "Porphyry (3rd century AD), Neoplatonist philosopher, who drew on Antonius Diogenes in his Life of Pythagoras",
  },
  {
    head: "Diodor",
    pos: "proper noun",
    gloss: "Diodorus Siculus (1st century BC), author of a universal history that preserves Euhemerus and Iambulus",
  },
  {
    head: "Antonine",
    pos: "proper noun",
    gloss: "the Antonines, the Roman emperors from Antoninus Pius to Commodus (AD 138–192)",
  },
  {
    head: "Favorinus",
    pos: "proper noun",
    gloss: "Favorinus of Arelate (c. AD 80–160), sophist and philosopher",
  },
  {
    head: "Rhodanes",
    pos: "proper noun",
    gloss: "Rhodanes, the hero of Iamblichus’ Babylonian Stories",
  },
  {
    head: "Sinonis",
    pos: "proper noun",
    gloss: "Sinonis, the heroine of Iamblichus’ Babylonian Stories",
  },
  {
    head: "Garmus",
    pos: "proper noun",
    gloss: "Garmus, king of Babylon in Iamblichus’ Babylonian Stories",
  },
  {
    head: "Damas",
    pos: "proper noun",
    gloss: "Damas, an officer of King Garmus in Iamblichus’ Babylonian Stories",
  },
  {
    head: "Habrokomes",
    pos: "proper noun",
    gloss: "Habrocomes, the hero of Xenophon of Ephesus’ Ephesian Stories",
  },
  {
    head: "Antheia",
    pos: "proper noun",
    gloss: "Anthia, the heroine of Xenophon of Ephesus’ Ephesian Stories",
  },
  {
    head: "Hippothous",
    pos: "proper noun",
    gloss: "Hippothous, the robber chief in Xenophon of Ephesus",
  },
  {
    head: "Rhode",
    pos: "proper noun",
    gloss: "Rhode, Anthia’s maid in Xenophon of Ephesus",
  },
  {
    head: "Theagenes",
    pos: "proper noun",
    gloss: "Theagenes, the hero of Heliodorus’ Ethiopian Stories",
  },
  {
    head: "Thisbe",
    pos: "proper noun",
    gloss: "Thisbe, the slave girl in Heliodorus’ Ethiopian Stories (also the Babylonian heroine of Pyramus and Thisbe)",
  },
  {
    head: "Xenophon",
    pos: "proper noun",
    gloss: "Xenophon of Ephesus, author of the Ephesian Stories; also the Athenian historian",
  },
  {
    head: "Klitophon",
    pos: "proper noun",
    gloss: "Clitophon, the narrator and hero of Achilles Tatius’ novel",
  },
  {
    head: "Melite",
    pos: "proper noun",
    gloss: "Melite, the Ephesian widow in Achilles Tatius’ novel; in Usener, Melite is also an Athenian deme, the western suburb of Athens where the temple of the goddess lay",
  },
  {
    head: "Thersander",
    pos: "proper noun",
    gloss: "Thersander, Melite’s husband in Achilles Tatius’ novel",
  },
  // Usener's terms
  {
    head: "Göttername",
    pos: "noun",
    gloss: "name of a god; in Usener’s title (Götternamen) the divine name taken as the starting point for the study of how the Greek, Roman and Lithuanian gods’ concepts came to be",
  },
  {
    head: "Gottesname",
    pos: "noun",
    gloss: "name of a god, divine name; Usener treats it as a word with a history, which was once an ordinary appellative before it became proper",
  },
  {
    head: "Gottesbegriff",
    pos: "noun",
    gloss: "concept of god: for Usener the mental image a people forms of a god, which comes before the personal figure and is carried by the name",
  },
  {
    head: "Götterbegriff",
    pos: "noun",
    gloss: "concept of the gods, the plural of Gottesbegriff: the notions of divinity that precede the individual god-figures",
  },
  {
    head: "Göttergestalt",
    pos: "noun",
    gloss: "divine figure, form of a god: the personal, imagined shape a god takes once the concept has been personified",
  },
  {
    head: "Gottesgestalt",
    pos: "noun",
    gloss: "form or figure of a god, the personal shape a divine concept assumes",
  },
  {
    head: "Heldengestalt",
    pos: "noun",
    gloss: "hero figure: the personal figure of a hero in legend",
  },
  {
    head: "Heldenmutter",
    pos: "noun",
    gloss: "mother of heroes, an epithet for a goddess (Aditi in the Rigveda is called so)",
  },
  {
    head: "Göttermutter",
    pos: "noun",
    gloss: "mother of the gods, a goddess conceived as mother of a divine family",
  },
  {
    head: "Götterpaar",
    pos: "noun",
    gloss: "divine couple, a god and his female counterpart formed from his name",
  },
  {
    head: "Götterstrom",
    pos: "noun",
    gloss: "river of the gods, a river conceived as divine (Usener’s example is the Nile)",
  },
  {
    head: "Götterland",
    pos: "noun",
    gloss: "land of the gods",
  },
  {
    head: "Wassergott",
    pos: "noun",
    gloss: "water god",
  },
  {
    head: "Himmelsgott",
    pos: "noun",
    gloss: "sky god, the god of the bright sky, whom Usener derives from the root div-/dju- (Zeus, Dius, Jupiter)",
  },
  {
    head: "Lichtgott",
    pos: "noun",
    gloss: "god of light",
  },
  {
    head: "Weidegott",
    pos: "noun",
    gloss: "god of pasture",
  },
  {
    head: "Meergott",
    pos: "noun",
    gloss: "sea god",
  },
  {
    head: "Frühlingsgott",
    pos: "noun",
    gloss: "spring god",
  },
  {
    head: "Lustrationsgott",
    pos: "noun",
    gloss: "god of lustration, a Roman god of purification (Februus)",
  },
  {
    head: "Mondgöttin",
    pos: "noun",
    gloss: "moon goddess",
  },
  {
    head: "Kindergöttin",
    pos: "noun",
    gloss: "goddess of children",
  },
  {
    head: "Entbindungsgöttin",
    pos: "noun",
    gloss: "goddess of childbirth",
  },
  {
    head: "Herdgöttin",
    pos: "noun",
    gloss: "goddess of the hearth",
  },
  {
    head: "Gnadengötter",
    pos: "noun, plural",
    gloss: "gods of grace, the Charites as divinities of favour",
  },
  {
    head: "Sondergott",
    pos: "noun",
    gloss: "special god: for Usener, a god who is the divine power of a single thing or activity and has no other function (Sondergötter, in Langer’s rendering ‘special gods’), the second stage of his development after the momentary god",
  },
  {
    head: "Augenblicksgott",
    pos: "noun",
    gloss: "momentary god: Usener’s name for the earliest kind of divine concept, a god born of a single moment’s experience and gone with it (‘momentary god’)",
  },
  {
    head: "Allerleuchter",
    pos: "noun",
    gloss: "all-illuminator: Usener’s rendering of names formed from παν- ‘all’ and a root meaning ‘shine’, such as Πασιφάη, Πάνδιος and Πάνδημος",
  },
  {
    head: "Allseher",
    pos: "noun",
    gloss: "all-seer: epithet of Zeus as πανόπτης, ‘who sees everything’",
  },
  {
    head: "Himmelswasser",
    pos: "noun, plural",
    gloss: "waters of heaven, the rain-waters",
  },
  {
    head: "Gemeinbesitz",
    pos: "noun",
    gloss: "common possession; the shared inheritance of a language family or people",
  },
  {
    head: "Gemeingriechisch",
    pos: "adjective",
    gloss: "common-Greek, belonging to all Greek dialects and not to one",
  },
  {
    head: "Gesammtbezeichnung",
    pos: "noun",
    gloss: "collective designation, a name covering a whole group",
  },
  {
    head: "Begrifflich",
    pos: "adjective",
    gloss: "conceptual, relating to a concept; Usener’s begriffliche Wucherung, ‘conceptual proliferation’, is set against formale Wucherung, ‘formal proliferation’",
  },
  {
    head: "Begriffsbildung",
    pos: "noun",
    gloss: "concept formation: the formation of religious concepts, as in the subtitle of Götternamen, Versuch einer Lehre von der religiösen Begriffsbildung",
  },
  {
    head: "Begriffssphäre",
    pos: "noun",
    gloss: "sphere of a concept",
  },
  {
    head: "Zeitbegriff",
    pos: "noun",
    gloss: "concept of time",
  },
  {
    head: "Pluralbegriff",
    pos: "noun",
    gloss: "concept of plurality",
  },
  {
    head: "Wucherung",
    pos: "noun",
    gloss: "proliferation (formale/begriffliche Wucherung: formal/conceptual proliferation): Usener’s name for the spreading of divine names and figures out of one root by new forms or new concepts",
  },
  {
    head: "Suffixwucherung",
    pos: "noun",
    gloss: "proliferation of suffixes, the growth of divine names by successive suffix-additions",
  },
  {
    head: "Beseelung",
    pos: "noun",
    gloss: "animation: the endowing of a thing or force with a soul; Usener equates it with personification",
  },
  {
    head: "Verbildlichung",
    pos: "noun",
    gloss: "visualization, giving a concept a pictorial form",
  },
  {
    head: "Namensform",
    pos: "noun",
    gloss: "name form, the shape in which a name occurs",
  },
  {
    head: "Namenbildung",
    pos: "noun",
    gloss: "name formation, the making of a name from a word",
  },
  {
    head: "Namengebung",
    pos: "noun",
    gloss: "name-giving, naming",
  },
  {
    head: "Wortprägung",
    pos: "noun",
    gloss: "coinage of a word",
  },
  {
    head: "Wortschöpfung",
    pos: "noun",
    gloss: "creation of a word",
  },
  {
    head: "Wortverdrehung",
    pos: "noun",
    gloss: "distortion of a word",
  },
  {
    head: "Wortspielerei",
    pos: "noun",
    gloss: "wordplay, punning",
  },
  {
    head: "Parallelbildung",
    pos: "noun",
    gloss: "parallel formation, a second word formed alongside the first in the same way",
  },
  {
    head: "Mythenbildung",
    pos: "noun",
    gloss: "myth formation, the making of myths",
  },
  {
    head: "Mythenforschung",
    pos: "noun",
    gloss: "study of myths",
  },
  {
    head: "Mythendeutung",
    pos: "noun",
    gloss: "interpretation of myths",
  },
  {
    head: "Mythenschatz",
    pos: "noun",
    gloss: "treasury of myths",
  },
  {
    head: "Cultusname",
    pos: "noun",
    gloss: "cult name, a name by which a god is worshipped in a particular cult",
  },
  {
    head: "Cultussitz",
    pos: "noun",
    gloss: "seat of a cult",
  },
  {
    head: "Cultuslied",
    pos: "noun",
    gloss: "cult song, a song sung in worship",
  },
  {
    head: "Vocalsteigerung",
    pos: "noun",
    gloss: "vowel gradation, ablaut: lengthening or strengthening of the root vowel",
  },
  {
    head: "Vocalismus",
    pos: "noun",
    gloss: "vocalism, the system of vowels in a word or language",
  },
  {
    head: "Lautcomplex",
    pos: "noun",
    gloss: "sound complex, a cluster of sounds",
  },
  {
    head: "Lautaffection",
    pos: "noun",
    gloss: "sound modification, assimilation or colouring of a sound",
  },
  {
    head: "Lautgeschichtlich",
    pos: "adjective",
    gloss: "relating to the history of sounds",
  },
  {
    head: "Suffixbildung",
    pos: "noun",
    gloss: "suffix formation, a word made by adding a suffix",
  },
  {
    head: "Suffixerweiterung",
    pos: "noun",
    gloss: "suffix extension, a suffix enlarged by a further suffix",
  },
  {
    head: "Suffixform",
    pos: "noun",
    gloss: "suffix form",
  },
  {
    head: "Doppelsuffix",
    pos: "noun",
    gloss: "double suffix",
  },
  {
    head: "Doppelconsonanz",
    pos: "noun",
    gloss: "double consonant",
  },
  {
    head: "Verbalwurzel",
    pos: "noun",
    gloss: "verbal root, the root of a verb",
  },
  {
    head: "Verbalstamm",
    pos: "noun",
    gloss: "verbal stem",
  },
  {
    head: "Verbalform",
    pos: "noun",
    gloss: "verbal form",
  },
  {
    head: "Nominalform",
    pos: "noun",
    gloss: "nominal form",
  },
  {
    head: "Femininform",
    pos: "noun",
    gloss: "feminine form",
  },
  {
    head: "Wurzelform",
    pos: "noun",
    gloss: "root form",
  },
  {
    head: "Pronominalstamm",
    pos: "noun",
    gloss: "pronominal stem",
  },
  {
    head: "Compositionselement",
    pos: "noun",
    gloss: "element of a compound",
  },
  {
    head: "Flexiv",
    pos: "noun",
    gloss: "inflectional ending",
  },
  {
    head: "Instrumentalis",
    pos: "noun",
    gloss: "instrumental case",
  },
  {
    head: "Genetiv",
    pos: "noun",
    gloss: "genitive",
  },
  {
    head: "Paragoge",
    pos: "noun",
    gloss: "paragoge, the addition of a sound at the end of a word",
  },
  {
    head: "Synkopieren",
    pos: "verb",
    gloss: "to syncopate, to drop a vowel inside a word",
  },
  {
    head: "Vocalisieren",
    pos: "verb",
    gloss: "to vocalize, to turn into a vowel",
  },
  {
    head: "Sibilant",
    pos: "noun",
    gloss: "sibilant, a hissing sound (s)",
  },
  {
    head: "Anlautend",
    pos: "adjective",
    gloss: "initial, word-initial (of a sound)",
  },
  {
    head: "Mittelsilbe",
    pos: "noun",
    gloss: "middle syllable",
  },
  {
    head: "Redeform",
    pos: "noun",
    gloss: "form of speech",
  },
  {
    head: "Formelement",
    pos: "noun",
    gloss: "formal element",
  },
  {
    head: "Formwechsel",
    pos: "noun",
    gloss: "change of form",
  },
  {
    head: "Formgebend",
    pos: "adjective",
    gloss: "form-giving",
  },
  {
    head: "Formenreichthum",
    pos: "noun",
    gloss: "wealth of forms",
  },
  {
    head: "Verschleifung",
    pos: "noun",
    gloss: "slurring, the running together of sounds",
  },
  {
    head: "Appellativisch",
    pos: "adjective",
    gloss: "appellative: used as a common noun and not a proper name (Usener’s Appellativa are the common nouns from which divine names grew)",
  },
  {
    head: "Adjectivum",
    pos: "noun",
    gloss: "adjective (Latin, as a grammatical term)",
  },
  {
    head: "Adjectiva",
    pos: "noun, plural",
    gloss: "adjectives (Latin, as a grammatical term)",
  },
  {
    head: "Adverbium",
    pos: "noun",
    gloss: "adverb (Latin, as a grammatical term)",
  },
  {
    head: "Praefix",
    pos: "noun",
    gloss: "prefix",
  },
  {
    head: "Praeposition",
    pos: "noun",
    gloss: "preposition",
  },
  {
    head: "Präeposition",
    pos: "noun",
    gloss: "preposition",
  },
  {
    head: "Praedicat",
    pos: "noun",
    gloss: "predicate",
  },
  {
    head: "Praedicativ",
    pos: "adjective",
    gloss: "predicative",
  },
  {
    head: "Comparativisch",
    pos: "adjective",
    gloss: "comparative in force",
  },
  {
    head: "Motion",
    pos: "noun",
    gloss: "motion: in grammar, the forming of a feminine (or masculine) counterpart of a noun or name",
  },
  {
    head: "Sprachforschung",
    pos: "noun",
    gloss: "linguistic research, the study of language",
  },
  {
    head: "Sprachgeschichte",
    pos: "noun",
    gloss: "history of language",
  },
  {
    head: "Sprachentwicklung",
    pos: "noun",
    gloss: "development of language",
  },
  {
    head: "Sprachgebilde",
    pos: "noun",
    gloss: "linguistic formation",
  },
  {
    head: "Sprachgeist",
    pos: "noun",
    gloss: "spirit of the language, genius of a language",
  },
  {
    head: "Sprachschatz",
    pos: "noun",
    gloss: "vocabulary, treasury of language",
  },
  {
    head: "Religionsgeschichte",
    pos: "noun",
    gloss: "history of religion",
  },
  {
    head: "Religionsentwicklung",
    pos: "noun",
    gloss: "development of religion",
  },
  {
    head: "Religionsphilosophie",
    pos: "noun",
    gloss: "philosophy of religion",
  },
  {
    head: "Religionsstufe",
    pos: "noun",
    gloss: "stage of religion",
  },
  {
    head: "Volksreligion",
    pos: "noun",
    gloss: "popular religion",
  },
  {
    head: "Volksbeschluss",
    pos: "noun",
    gloss: "decree of the people",
  },
  {
    head: "Vorstellungswelt",
    pos: "noun",
    gloss: "world of ideas",
  },
  {
    head: "Vorstellungskreis",
    pos: "noun",
    gloss: "circle of ideas",
  },
  {
    head: "Vorstellungsform",
    pos: "noun",
    gloss: "form of a concept or notion",
  },
  {
    head: "Glaubensvorstellung",
    pos: "noun",
    gloss: "religious belief, notion of faith",
  },
  {
    head: "Göttervorstellung",
    pos: "noun",
    gloss: "conception of gods",
  },
  {
    head: "Kronosvorstellung",
    pos: "noun",
    gloss: "the notion of Kronos",
  },
  {
    head: "Sagenkreis",
    pos: "noun",
    gloss: "cycle of legends",
  },
  {
    head: "Localsage",
    pos: "noun",
    gloss: "local legend",
  },
  {
    head: "Herculessage",
    pos: "noun",
    gloss: "the legend of Hercules",
  },
  {
    head: "Apaturiensage",
    pos: "noun",
    gloss: "the legend of the Attic festival of the Apaturia, whose hero Melanthos defeated the Boeotian king Xanthos",
  },
  {
    head: "Nelidensage",
    pos: "noun",
    gloss: "legend of the Neleids",
  },
  {
    head: "Talossage",
    pos: "noun",
    gloss: "legend of Talos",
  },
  {
    head: "Völkerfamilie",
    pos: "noun",
    gloss: "family of peoples",
  },
  {
    head: "Völkergruppe",
    pos: "noun",
    gloss: "group of peoples",
  },
  {
    head: "Frauenname",
    pos: "noun",
    gloss: "woman’s name",
  },
  {
    head: "Heroenname",
    pos: "noun",
    gloss: "hero’s name",
  },
  {
    head: "Heldenname",
    pos: "noun",
    gloss: "hero’s name",
  },
  {
    head: "Monatsname",
    pos: "noun",
    gloss: "name of a month",
  },
  {
    head: "Stadtname",
    pos: "noun",
    gloss: "name of a town",
  },
  {
    head: "Gentilname",
    pos: "noun",
    gloss: "Roman family name, the nomen gentile",
  },
  {
    head: "Zeusname",
    pos: "noun",
    gloss: "name of Zeus",
  },
  {
    head: "Doppelname",
    pos: "noun",
    gloss: "double name",
  },
  {
    head: "Triebkraft",
    pos: "noun",
    gloss: "driving force",
  },
  {
    head: "Bildungstrieb",
    pos: "noun",
    gloss: "formative impulse, the drive that shapes language and myth",
  },
  {
    head: "Bildsamkeit",
    pos: "noun",
    gloss: "plasticity, capacity to be moulded",
  },
  {
    head: "Anknüpfung",
    pos: "noun",
    gloss: "connection, the point at which one thing attaches to another",
  },
  {
    head: "Vorbestimmend",
    pos: "adjective",
    gloss: "predetermining",
  },
  {
    head: "Naturgemäss",
    pos: "adjective",
    gloss: "natural, in accordance with nature",
  },
  {
    head: "Litterärisch",
    pos: "adjective",
    gloss: "literary",
  },
  {
    head: "Vordem",
    pos: "adverb",
    gloss: "formerly, before this",
  },
  {
    head: "Nachsprechen",
    pos: "verb",
    gloss: "to repeat after someone, to echo",
  },
  {
    head: "Schnitzbild",
    pos: "noun",
    gloss: "carved image, a wooden cult statue",
  },
  {
    head: "Beischrift",
    pos: "noun",
    gloss: "inscription or caption attached to a picture or object",
  },
  {
    head: "Weihinschrift",
    pos: "noun",
    gloss: "dedicatory inscription",
  },
  {
    head: "Weihung",
    pos: "noun",
    gloss: "dedication",
  },
  {
    head: "Votivrelief",
    pos: "noun",
    gloss: "votive relief",
  },
  {
    head: "Fischerinnung",
    pos: "noun",
    gloss: "fishermen’s guild",
  },
  {
    head: "Opferkalender",
    pos: "noun",
    gloss: "sacrificial calendar",
  },
  {
    head: "Schaltmonat",
    pos: "noun",
    gloss: "intercalary month",
  },
  {
    head: "Ehebund",
    pos: "noun",
    gloss: "marriage bond",
  },
  {
    head: "Bundesschwur",
    pos: "noun",
    gloss: "oath of alliance",
  },
  {
    head: "Gründungslegende",
    pos: "noun",
    gloss: "foundation legend",
  },
  {
    head: "Pflanzstadt",
    pos: "noun",
    gloss: "colony, a city founded from a mother city",
  },
  {
    head: "Colonisation",
    pos: "noun",
    gloss: "colonization",
  },
  {
    head: "Ahnfrau",
    pos: "noun",
    gloss: "female ancestor",
  },
  {
    head: "Herrscherpaar",
    pos: "noun",
    gloss: "ruling couple",
  },
  {
    head: "Zwillingspaar",
    pos: "noun",
    gloss: "pair of twins",
  },
  {
    head: "Chorführer",
    pos: "noun",
    gloss: "leader of the chorus",
  },
  {
    head: "Chorführerin",
    pos: "noun",
    gloss: "female leader of the chorus",
  },
  {
    head: "Winkelpriester",
    pos: "noun",
    gloss: "itinerant priest, a priest of low standing",
  },
  {
    head: "Rathsschreiber",
    pos: "noun",
    gloss: "secretary of the council",
  },
  {
    head: "Hilfsarbeit",
    pos: "noun",
    gloss: "auxiliary work",
  },
  {
    head: "Ausarbeitung",
    pos: "noun",
    gloss: "elaboration",
  },
  {
    head: "Auskunftsmittel",
    pos: "noun",
    gloss: "expedient, a means of getting out of a difficulty",
  },
  {
    head: "Verweisung",
    pos: "noun",
    gloss: "reference, cross-reference",
  },
  {
    head: "Himmelsgewölbe",
    pos: "noun",
    gloss: "vault of heaven",
  },
  {
    head: "Weltachse",
    pos: "noun",
    gloss: "axis of the world",
  },
  {
    head: "Frühlingsanfang",
    pos: "noun",
    gloss: "beginning of spring",
  },
  {
    head: "Wintersanfang",
    pos: "noun",
    gloss: "beginning of winter",
  },
  {
    head: "Sonnenlauf",
    pos: "noun",
    gloss: "course of the sun",
  },
  {
    head: "Regengestirn",
    pos: "noun",
    gloss: "rain-star, a constellation bringing rain",
  },
  {
    head: "Wasserfluth",
    pos: "noun",
    gloss: "flood of water",
  },
  {
    head: "Altarfeuer",
    pos: "noun",
    gloss: "altar fire",
  },
  {
    head: "Tempelraum",
    pos: "noun",
    gloss: "temple room",
  },
  {
    head: "Erdhügel",
    pos: "noun",
    gloss: "mound of earth",
  },
  {
    head: "Berghöhe",
    pos: "noun",
    gloss: "mountain height",
  },
  {
    head: "Feldfrucht",
    pos: "noun",
    gloss: "crop of the field",
  },
  {
    head: "Baumfrucht",
    pos: "noun",
    gloss: "tree fruit",
  },
  {
    head: "Erntefest",
    pos: "noun",
    gloss: "harvest festival",
  },
  {
    head: "Samenkorn",
    pos: "noun",
    gloss: "seed grain",
  },
  {
    head: "Fischernetz",
    pos: "noun",
    gloss: "fishing net",
  },
  {
    head: "Heroldstab",
    pos: "noun",
    gloss: "herald’s staff",
  },
  {
    head: "Sphendone",
    pos: "noun",
    gloss: "sling-shaped headband, a woman’s headdress",
  },
  {
    head: "Doppelchiton",
    pos: "noun",
    gloss: "double chiton",
  },
  {
    head: "Amphora",
    pos: "noun",
    gloss: "amphora",
  },
  {
    head: "Statuette",
    pos: "noun",
    gloss: "statuette",
  },
  {
    head: "Kindheitsstufe",
    pos: "noun",
    gloss: "stage of childhood",
  },
  {
    head: "Sonderdasein",
    pos: "noun",
    gloss: "separate existence",
  },
  {
    head: "Sonderentwicklung",
    pos: "noun",
    gloss: "separate development",
  },
  {
    head: "Einzelwesen",
    pos: "noun",
    gloss: "individual being",
  },
  {
    head: "Einzelgemeinde",
    pos: "noun",
    gloss: "individual community",
  },
  {
    head: "Geistesspur",
    pos: "noun",
    gloss: "trace of the mind",
  },
  {
    head: "Aussenerscheinung",
    pos: "noun",
    gloss: "outward appearance",
  },
  {
    head: "Sinneserfahrung",
    pos: "noun",
    gloss: "sense experience",
  },
  {
    head: "Unmittelbarkeit",
    pos: "noun",
    gloss: "immediacy",
  },
  {
    head: "Lebendigkeit",
    pos: "noun",
    gloss: "vitality",
  },
  {
    head: "Lebensfrage",
    pos: "noun",
    gloss: "vital question",
  },
  {
    head: "Grundfrage",
    pos: "noun",
    gloss: "fundamental question",
  },
  {
    head: "Grundzug",
    pos: "noun",
    gloss: "basic feature",
  },
  {
    head: "Grundmauer",
    pos: "noun",
    gloss: "foundation wall",
  },
  {
    head: "Verjüngung",
    pos: "noun",
    gloss: "rejuvenation",
  },
  {
    head: "Vermengung",
    pos: "noun",
    gloss: "mixing",
  },
  {
    head: "Einerleiheit",
    pos: "noun",
    gloss: "sameness, identity",
  },
  {
    head: "Posteriorität",
    pos: "noun",
    gloss: "posteriority",
  },
  {
    head: "Hervorbildung",
    pos: "noun",
    gloss: "development, bringing forth",
  },
  {
    head: "Zeugungskraft",
    pos: "noun",
    gloss: "power of generation",
  },
  {
    head: "Erregungskraft",
    pos: "noun",
    gloss: "stimulating force",
  },
  {
    head: "Explication",
    pos: "noun",
    gloss: "explanation",
  },
  {
    head: "Protection",
    pos: "noun",
    gloss: "protection",
  },
  {
    head: "Incubation",
    pos: "noun",
    gloss: "incubation, sleeping in a temple to receive a dream",
  },
  {
    head: "Traumoffenbarung",
    pos: "noun",
    gloss: "revelation in a dream",
  },
  {
    head: "Betheuerungsformel",
    pos: "noun",
    gloss: "formula of asseveration, oath formula",
  },
  {
    head: "Datierungsformel",
    pos: "noun",
    gloss: "dating formula",
  },
  {
    head: "Kunstpoesie",
    pos: "noun",
    gloss: "art poetry, literary poetry as against folk poetry",
  },
  {
    head: "Schultradition",
    pos: "noun",
    gloss: "school tradition",
  },
  {
    head: "Periegetenweisheit",
    pos: "noun",
    gloss: "lore of the periegetes, the local guidebook authors",
  },
  {
    head: "Wunderbuch",
    pos: "noun",
    gloss: "book of wonders",
  },
  {
    head: "Schutzschrift",
    pos: "noun",
    gloss: "apology, a written defence",
  },
  {
    head: "Knabenliebe",
    pos: "noun",
    gloss: "love of boys",
  },
  {
    head: "Volksfreund",
    pos: "noun",
    gloss: "friend of the people",
  },
  {
    head: "Auguralvogel",
    pos: "noun",
    gloss: "augural bird, a bird observed for omens",
  },
  {
    head: "Vestalin",
    pos: "noun",
    gloss: "Vestal virgin",
  },
  {
    head: "Allgemeingiltig",
    pos: "adjective",
    gloss: "generally valid",
  },
  {
    head: "Vollgiltig",
    pos: "adjective",
    gloss: "fully valid",
  },
  {
    head: "Euhemeristisch",
    pos: "adjective",
    gloss: "euhemeristic: in the manner of Euhemerus, who explained gods as deified men",
  },
  {
    head: "Anapaestisch",
    pos: "adjective",
    gloss: "anapaestic",
  },
  {
    head: "Anapaest",
    pos: "noun",
    gloss: "anapaest, a metrical foot",
  },
  {
    head: "Bacchius",
    pos: "noun",
    gloss: "bacchius, a metrical foot",
  },
  {
    head: "Parodisch",
    pos: "adjective",
    gloss: "parodic",
  },
  {
    head: "Graecistisch",
    pos: "adjective",
    gloss: "of Greek studies",
  },
  {
    head: "Delphisch",
    pos: "adjective",
    gloss: "Delphic, of Delphi",
  },
  {
    head: "Boeotisch",
    pos: "adjective",
    gloss: "Boeotian",
  },
  {
    head: "Boiotisch",
    pos: "adjective",
    gloss: "Boeotian",
  },
  {
    head: "Thessalisch",
    pos: "adjective",
    gloss: "Thessalian",
  },
  {
    head: "Nordgriechisch",
    pos: "adjective",
    gloss: "North Greek",
  },
  {
    head: "Argivisch",
    pos: "adjective",
    gloss: "Argive, of Argos",
  },
  {
    head: "Phokisch",
    pos: "adjective",
    gloss: "Phocian",
  },
  {
    head: "Elisch",
    pos: "adjective",
    gloss: "Elean, of Elis",
  },
  {
    head: "Arkadisch",
    pos: "adjective",
    gloss: "Arcadian",
  },
  {
    head: "Megarisch",
    pos: "adjective",
    gloss: "Megarian",
  },
  {
    head: "Pylisch",
    pos: "adjective",
    gloss: "Pylian, of Pylos",
  },
  {
    head: "Mysisch",
    pos: "adjective",
    gloss: "Mysian",
  },
  {
    head: "Kyprisch",
    pos: "adjective",
    gloss: "Cypriot",
  },
  {
    head: "Kyrenaeisch",
    pos: "adjective",
    gloss: "Cyrenaean",
  },
  {
    head: "Phoenikisch",
    pos: "adjective",
    gloss: "Phoenician",
  },
  {
    head: "Platäisch",
    pos: "adjective",
    gloss: "of Plataea",
  },
  {
    head: "Orphisch",
    pos: "adjective",
    gloss: "Orphic",
  },
  {
    head: "Samnitisch",
    pos: "adjective",
    gloss: "Samnite",
  },
  {
    head: "Voritalisch",
    pos: "adjective",
    gloss: "pre-Italic",
  },
  {
    head: "Tartessisch",
    pos: "adjective",
    gloss: "Tartessian",
  },
  {
    head: "Gottesdienstlich",
    pos: "adjective",
    gloss: "relating to divine service",
  },
  {
    head: "Altheimisch",
    pos: "adjective",
    gloss: "ancient native",
  },
  {
    head: "Stammverwandt",
    pos: "adjective",
    gloss: "related by descent",
  },
  {
    head: "Nächstverwandt",
    pos: "adjective",
    gloss: "most closely related",
  },
  {
    head: "Grundverschieden",
    pos: "adjective",
    gloss: "fundamentally different",
  },
  {
    head: "Gleichbenannt",
    pos: "adjective",
    gloss: "bearing the same name",
  },
  {
    head: "Weittragend",
    pos: "adjective",
    gloss: "far-reaching",
  },
  {
    head: "Wesenlos",
    pos: "adjective",
    gloss: "without substance",
  },
  {
    head: "Schönblickend",
    pos: "adjective",
    gloss: "fair-looking",
  },
  {
    head: "Schiffreich",
    pos: "adjective",
    gloss: "rich in ships",
  },
  {
    head: "Langgeschwänzt",
    pos: "adjective",
    gloss: "long-tailed",
  },
  {
    head: "Halspeinlich",
    pos: "adjective",
    gloss: "involving a capital charge",
  },
  {
    head: "Rothfigurig",
    pos: "adjective",
    gloss: "red-figured (of vase painting)",
  },
  {
    head: "Unliebsam",
    pos: "adjective",
    gloss: "unwelcome",
  },
  {
    head: "Ungeläufig",
    pos: "adjective",
    gloss: "unfamiliar",
  },
  {
    head: "Füglich",
    pos: "adverb",
    gloss: "reasonably, properly",
  },
  {
    head: "Einigemale",
    pos: "adverb",
    gloss: "several times",
  },
  {
    head: "Allzusammen",
    pos: "adverb",
    gloss: "all together",
  },
  {
    head: "Ebendaraus",
    pos: "adverb",
    gloss: "from that very thing",
  },
  {
    head: "Unvermerkt",
    pos: "adjective",
    gloss: "unnoticed",
  },
  {
    head: "Verhältnissmässig",
    pos: "adjective",
    gloss: "relative, proportionate",
  },
  {
    head: "Vermuthungsweise",
    pos: "adverb",
    gloss: "by way of conjecture",
  },
  {
    head: "Irgendwelcher",
    pos: "pronoun",
    gloss: "any, any kind of",
  },
  {
    head: "Stammlande",
    pos: "noun",
    gloss: "ancestral land",
  },
  {
    head: "Heimathsinsel",
    pos: "noun",
    gloss: "home island",
  },
  {
    head: "Streiflicht",
    pos: "noun",
    gloss: "sidelight",
  },
  {
    head: "Samnit",
    pos: "noun",
    gloss: "Samnite",
  },
  {
    head: "p.",
    pos: "abbreviation",
    gloss: "page (Latin pagina), in citations such as ‘Mommsen CIL I p. 409’",
  },
  {
    head: "zb",
    pos: "abbreviation",
    gloss: "zum Beispiel, ‘for example’ (written zb. in Usener)",
  },
  {
    head: "ua",
    pos: "abbreviation",
    gloss: "unter anderem or und andere, ‘among others, and others’ (written ua.)",
  },
  {
    head: "usw",
    pos: "abbreviation",
    gloss: "und so weiter, ‘and so on’ (written usw.)",
  },
  {
    head: "usf",
    pos: "abbreviation",
    gloss: "und so fort, ‘and so on’",
  },
  {
    head: "vgl",
    pos: "abbreviation",
    gloss: "vergleiche, ‘compare’ (written vgl.)",
  },
  {
    head: "wz",
    pos: "abbreviation",
    gloss: "Wurzel, ‘root’, the Indo-European word-root (written wz.)",
  },
  {
    head: "fem",
    pos: "abbreviation",
    gloss: "Femininum, ‘feminine’ (written fem.)",
  },
  {
    head: "dor",
    pos: "abbreviation",
    gloss: "dorisch, ‘Doric’, of the Doric dialect (written dor.)",
  },
  {
    head: "griech",
    pos: "abbreviation",
    gloss: "griechisch, ‘Greek’ (written griech.)",
  },
  {
    head: "gr",
    pos: "abbreviation",
    gloss: "griechisch, ‘Greek’ (written gr.)",
  },
  {
    head: "lat",
    pos: "abbreviation",
    gloss: "lateinisch, ‘Latin’ (written lat.)",
  },
  {
    head: "nhd",
    pos: "abbreviation",
    gloss: "neuhochdeutsch, ‘modern High German’",
  },
  {
    head: "mhd",
    pos: "abbreviation",
    gloss: "mittelhochdeutsch, ‘Middle High German’",
  },
  {
    head: "ahd",
    pos: "abbreviation",
    gloss: "althochdeutsch, ‘Old High German’",
  },
  {
    head: "sskr",
    pos: "abbreviation",
    gloss: "Sanskrit",
  },
  {
    head: "lit",
    pos: "abbreviation",
    gloss: "litauisch, ‘Lithuanian’",
  },
  {
    head: "dh",
    pos: "abbreviation",
    gloss: "das heisst, ‘that is, i.e.’ (written dh.)",
  },
  {
    head: "gen",
    pos: "abbreviation",
    gloss: "Genetiv, ‘genitive’ (written gen.)",
  },
  {
    head: "abschn",
    pos: "abbreviation",
    gloss: "Abschnitt, ‘section’ (written abschn.)",
  },
  {
    head: "jahrh",
    pos: "abbreviation",
    gloss: "Jahrhundert, ‘century’ (written jahrh.)",
  },
  {
    head: "schol",
    pos: "abbreviation",
    gloss: "Scholion or Scholien, ‘scholia’, the ancient commentary notes in the margins of manuscripts (written schol.)",
  },
  {
    head: "fr",
    pos: "abbreviation",
    gloss: "Fragment, ‘fragment’, in citations of fragmentary authors (written fr.)",
  },
  {
    head: "f.",
    pos: "abbreviation",
    gloss: "folgende (Seite), ‘and the following (page)’",
  },
  {
    head: "ff",
    pos: "abbreviation",
    gloss: "folgende (Seiten), ‘and the following (pages)’",
  },
  {
    head: "s.",
    pos: "abbreviation",
    gloss: "siehe or Seite, ‘see’ or ‘page’",
  },
  {
    head: "Serv.",
    pos: "abbreviation",
    gloss: "Servius, the Latin commentator on Virgil",
  },
  {
    head: "Theokr.",
    pos: "abbreviation",
    gloss: "Theokritos, Theocritus",
  },
  {
    head: "Arist",
    pos: "abbreviation",
    gloss: "Aristoteles, Aristotle, or Aristophanes",
  },
  {
    head: "mythogr",
    pos: "abbreviation",
    gloss: "mythographus, in citations of the Vatican Mythographers",
  },
  {
    head: "evangel",
    pos: "abbreviation",
    gloss: "evangelisch, ‘Protestant’ (written evangel.)",
  },
  {
    head: "sam",
    pos: "word root",
    gloss: "Sanskrit preposition and prefix sam- ‘together, all together’, akin to Greek ἅμα; Usener traces to it the ἐν of Greek ἔνδιος and related names",
  },
  {
    head: "sem",
    pos: "word root",
    gloss: "Latin sem- ‘one’ (semel, simul, similis), the Latin form of the root sam-",
  },
  {
    head: "svar",
    pos: "word root",
    gloss: "Sanskrit root svar ‘to shine’ (swar, ‘sun, sky’), the source of Greek Σείριος and the sun-goddess Sūryā",
  },
  {
    head: "div",
    pos: "word root",
    gloss: "Sanskrit root div ‘to shine’ (also dju), the root of the names Zeus, Dius and Iuppiter, with the sense ‘sky, day’",
  },
  {
    head: "ush",
    pos: "word root",
    gloss: "Sanskrit root ush ‘to burn, shine’ (the dawn, Uṣas)",
  },
  {
    head: "II",
    pos: "numeral",
    gloss: "Roman numeral 2, used in citations as volume, book or section number (II p. 38)",
  },
  {
    head: "III",
    pos: "numeral",
    gloss: "Roman numeral 3, used in citations as volume, book or section number",
  },
  {
    head: "IV",
    pos: "numeral",
    gloss: "Roman numeral 4, used in citations as volume, book or section number",
  },
  {
    head: "VIII",
    pos: "numeral",
    gloss: "Roman numeral 8, used in citations as volume, book or section number",
  },
  {
    head: "IX",
    pos: "numeral",
    gloss: "Roman numeral 9, used in citations as volume, book or section number",
  },
  {
    head: "XII",
    pos: "numeral",
    gloss: "Roman numeral 12, used in citations as volume, book or section number",
  },
  // Gods, heroes, places and scholars Usener names
  {
    head: "Artemis",
    pos: "proper noun",
    gloss: "Artemis, Greek goddess of the hunt, wild nature and childbirth, sister of Apollo",
  },
  {
    head: "Apollon",
    pos: "proper noun",
    gloss: "Apollo, the Greek god of Delphi, of light, music and healing, brother of Artemis",
  },
  {
    head: "Hekate",
    pos: "proper noun",
    gloss: "Hecate, the Greek goddess of crossroads, night and magic, often joined with Artemis and the moon",
  },
  {
    head: "Dionysos",
    pos: "proper noun",
    gloss: "Dionysus, the Greek god of wine and ecstasy",
  },
  {
    head: "Selene",
    pos: "proper noun",
    gloss: "Selene, the Greek goddess of the moon, daughter of Hyperion and sister of Helios",
  },
  {
    head: "Helios",
    pos: "proper noun",
    gloss: "Helios, the Greek sun god, son of Hyperion and brother of Selene",
  },
  {
    head: "Hyperion",
    pos: "proper noun",
    gloss: "Hyperion, the Titan father of Helios, Selene and Eos; Usener derives the name from an older Ὕπερος ‘the one above’, extended as Latin superus was to superior",
  },
  {
    head: "Zeus",
    pos: "proper noun",
    gloss: "Zeus, the chief Greek god, god of the bright sky; for Usener the name goes back to the root div-/dju- ‘to shine’ and is cognate with Latin Iuppiter, Dius and Vedic Dyaus",
  },
  {
    head: "Hera",
    pos: "proper noun",
    gloss: "Hera, Greek goddess, wife of Zeus",
  },
  {
    head: "Athena",
    pos: "proper noun",
    gloss: "Athena, Greek goddess of wisdom and handicraft, patron of Athens",
  },
  {
    head: "Poseidon",
    pos: "proper noun",
    gloss: "Poseidon, Greek god of the sea and of earthquakes, brother of Zeus",
  },
  {
    head: "Prometheus",
    pos: "proper noun",
    gloss: "Prometheus, the Titan who stole fire for humankind",
  },
  {
    head: "Demeter",
    pos: "proper noun",
    gloss: "Demeter, Greek goddess of grain and the harvest, mother of Persephone",
  },
  {
    head: "Kronos",
    pos: "proper noun",
    gloss: "Cronus, the Titan father of Zeus; for Usener once an independent god, ‘the one who ripens and completes’, whose name lived on in Κρονίων and Κρονίδης",
  },
  {
    head: "Pandion",
    pos: "proper noun",
    gloss: "Pandion, a legendary king of Athens and eponym of the Pandionis tribe; for Usener a later form of Πάνδιος, a name of the god of light",
  },
  {
    head: "Pandia",
    pos: "proper noun",
    gloss: "Pandia, an Athenian festival of Zeus, and a name of the moon goddess, daughter of Zeus and Selene in the Homeric hymn",
  },
  {
    head: "Pasiphae",
    pos: "proper noun",
    gloss: "Pasiphae, daughter of Helios and wife of Minos; worshipped as a goddess at Thalamai in Laconia, where Pausanias took her for the moon goddess, and a name of Aphrodite in Lydus",
  },
  {
    head: "Thalamai",
    pos: "proper noun",
    gloss: "Thalamai, a town in Laconia with an oracle of Pasiphae",
  },
  {
    head: "Kallisto",
    pos: "proper noun",
    gloss: "Callisto, the Arcadian nymph loved by Zeus and turned into a bear; Artemis bore the epithet Καλλίστη",
  },
  {
    head: "Elektryone",
    pos: "proper noun",
    gloss: "Electryone, a daughter of Helios in Greek legend; Usener connects the name with ἠλέκτωρ, ‘the shining one’, the sun",
  },
  {
    head: "Semele",
    pos: "proper noun",
    gloss: "Semele, daughter of Cadmus and mother of Dionysus by Zeus",
  },
  {
    head: "Hyes",
    pos: "proper noun",
    gloss: "Hyes (Ὕης), an old name of Dionysus (and also of Zeus as rain-giver), from which Usener derives the Hyades",
  },
  {
    head: "Hyaden",
    pos: "proper noun, plural",
    gloss: "the Hyades, a group of stars in the head of Taurus and nymphs who nursed the infant Dionysus; Usener derives Ὑάς not from ὕειν ‘to rain’, as popular etymology did, but from Ὕης, an old god’s name later taken now for Dionysus, now for Zeus Ombrios",
  },
  {
    head: "Sabazios",
    pos: "proper noun",
    gloss: "Sabazius, a Thracian and Phrygian god identified by the Greeks with Dionysus or Zeus",
  },
  {
    head: "Men",
    pos: "proper noun",
    gloss: "Men, a Phrygian moon god",
  },
  {
    head: "Atlas",
    pos: "proper noun",
    gloss: "Atlas, the Titan who holds up the sky; also the father of the Pleiades",
  },
  {
    head: "Perseus",
    pos: "proper noun",
    gloss: "Perseus, Greek hero, slayer of the Gorgon Medusa",
  },
  {
    head: "Herakles",
    pos: "proper noun",
    gloss: "Heracles, the Greek hero of the Twelve Labours; in Droysen also the Tyrian Heracles, Melqart, god of Tyre, and Heracles, Alexander’s son by Barsine (c. 327–309 BC); read by context",
  },
  {
    head: "Theseus",
    pos: "proper noun",
    gloss: "Theseus, Athenian hero, slayer of the Minotaur",
  },
  {
    head: "Achilleus",
    pos: "proper noun",
    gloss: "Achilles, the Greek hero of the Iliad",
  },
  {
    head: "Patroklie",
    pos: "proper noun",
    gloss: "the Patrocleia, the part of the Iliad (books 16–18) that tells of Patroclus’ fighting and death",
  },
  {
    head: "Alkimedon",
    pos: "proper noun",
    gloss: "Alcimedon, a Myrmidon, Achilles’s and Patroclus’s charioteer in the Iliad",
  },
  {
    head: "Periphas",
    pos: "proper noun",
    gloss: "Periphas, a herald of Anchises, whose shape Apollo takes in Iliad 17",
  },
  {
    head: "Aleos",
    pos: "proper noun",
    gloss: "Aleus, mythical king of Arcadia, founder of Tegea and father of Auge, whose name Usener connects with Athena Alea",
  },
  {
    head: "Atalante",
    pos: "proper noun",
    gloss: "Atalanta, a hunter in Greek legend, daughter of Iasus or of Schoeneus; in Droysen Atalante, Perdiccas’ sister and wife of Attalus, killed in 321 BC",
  },
  {
    head: "Aigeus",
    pos: "proper noun",
    gloss: "Aegeus, legendary king of Athens, father of Theseus",
  },
  {
    head: "Neleus",
    pos: "proper noun",
    gloss: "Neleus, the legendary king of Pylos and father of Nestor; ancestor of the Neleids, whose descendants Melanthus and Codrus reached Athens",
  },
  {
    head: "Melanthus",
    pos: "proper noun",
    gloss: "Melanthus, a Neleid king of Athens, father of Codrus",
  },
  {
    head: "Kodros",
    pos: "proper noun",
    gloss: "Codrus, last legendary king of Athens, son of Melanthus",
  },
  {
    head: "Peisistratiden",
    pos: "proper noun, plural",
    gloss: "the Pisistratids, the family of the Athenian tyrant Pisistratus, who claimed Neleid descent",
  },
  {
    head: "Elis",
    pos: "proper noun",
    gloss: "Elis, region of the western Peloponnese containing Olympia",
  },
  {
    head: "Argos",
    pos: "proper noun",
    gloss: "Argos, ancient city of the Argolid in the Peloponnese; in Droysen also the legendary home of the Macedonian royal house, and Argos in Orestis",
  },
  {
    head: "Pylos",
    pos: "proper noun",
    gloss: "Pylos, Nestor’s town in the western Peloponnese",
  },
  {
    head: "Messenien",
    pos: "proper noun",
    gloss: "Messenia, the south-west Peloponnese, freed from Sparta by Epaminondas in 369 BC",
  },
  {
    head: "Megara",
    pos: "proper noun",
    gloss: "Megara, a Greek city on the Isthmus of Corinth",
  },
  {
    head: "Delphi",
    pos: "proper noun",
    gloss: "Delphi, the sanctuary of Apollo and its oracle in Phocis",
  },
  {
    head: "Olympia",
    pos: "proper noun",
    gloss: "Olympia, the sanctuary of Zeus in Elis",
  },
  {
    head: "Rhodos",
    pos: "proper noun",
    gloss: "Rhodes, the Dodecanese island off Caria, whose Kronos festival Usener cites",
  },
  {
    head: "Kreta",
    pos: "proper noun",
    gloss: "Crete, the Aegean island",
  },
  {
    head: "Thera",
    pos: "proper noun",
    gloss: "Thera (Santorini), an island of the Cyclades",
  },
  {
    head: "Seriphos",
    pos: "proper noun",
    gloss: "Seriphos, an island of the Cyclades",
  },
  {
    head: "Kalauria",
    pos: "proper noun",
    gloss: "Calauria (Poros), island off Troezen with a sanctuary of Poseidon; earlier named Eirene in the legend of Hyperboreans",
  },
  {
    head: "Kerameikos",
    pos: "proper noun",
    gloss: "the Kerameikos, the potters’ quarter and cemetery of Athens",
  },
  {
    head: "Massalia",
    pos: "proper noun",
    gloss: "Massalia (Marseilles), Greek colony of the Phocaeans in Gaul",
  },
  {
    head: "Pergamon",
    pos: "proper noun",
    gloss: "Pergamon, Hellenistic city in Asia Minor",
  },
  {
    head: "Kition",
    pos: "proper noun",
    gloss: "Kition, a Phoenician-Greek city on Cyprus",
  },
  {
    head: "Kyrene",
    pos: "proper noun",
    gloss: "Cyrene, Greek colony in Libya",
  },
  {
    head: "Sipylos",
    pos: "proper noun",
    gloss: "Sipylus, a mountain of Lydia, the home of Niobe",
  },
  {
    head: "Niobe",
    pos: "proper noun",
    gloss: "Niobe, who lost her children to Apollo and Artemis and was turned into stone on Mount Sipylus",
  },
  {
    head: "Oichalia",
    pos: "proper noun",
    gloss: "Oechalia, a legendary city, home of King Eurytus",
  },
  {
    head: "Eurytos",
    pos: "proper noun",
    gloss: "Eurytus, king of Oechalia, father of Iole",
  },
  {
    head: "Phrygien",
    pos: "proper noun",
    gloss: "Phrygia, the region of Anatolia; under the Persians a satrapy, split into Greater and Hellespontine Phrygia",
  },
  {
    head: "Kleinasien",
    pos: "proper noun",
    gloss: "Asia Minor, Anatolia",
  },
  {
    head: "Sicilien",
    pos: "proper noun",
    gloss: "Sicily, the island with its many Greek cities, Syracuse foremost",
  },
  {
    head: "Neilos",
    pos: "proper noun",
    gloss: "the Nile, which Usener treats as a river of the gods",
  },
  {
    head: "Acheloos",
    pos: "proper noun",
    gloss: "Achelous, the river god, in Greek legend father of the Sirens",
  },
  {
    head: "Olymp",
    pos: "proper noun",
    gloss: "Olympus, the mountain home of the Greek gods",
  },
  {
    head: "Endymion",
    pos: "proper noun",
    gloss: "Endymion, the shepherd loved by Selene and put into eternal sleep",
  },
  {
    head: "Hore",
    pos: "proper noun",
    gloss: "Hora, one of the Horai, goddesses of the seasons",
  },
  {
    head: "Korybanten",
    pos: "proper noun, plural",
    gloss: "the Corybantes, ecstatic attendants of the Great Mother, often confused with the Curetes and Cabiri",
  },
  {
    head: "Dioskur",
    pos: "proper noun",
    gloss: "Dioscurus, one of the Dioscuri, Castor and Polydeuces, the twin sons of Zeus",
  },
  {
    head: "Argonauten",
    pos: "proper noun, plural",
    gloss: "the Argonauts, the heroes who sailed with Jason on the Argo",
  },
  {
    head: "Orphiker",
    pos: "proper noun, plural",
    gloss: "the Orphics, followers of the Orphic mysteries",
  },
  {
    head: "Nereide",
    pos: "proper noun",
    gloss: "a Nereid, one of the sea-nymphs, daughters of Nereus",
  },
  {
    head: "Kentaure",
    pos: "proper noun",
    gloss: "Centaur, a half-human, half-horse creature",
  },
  {
    head: "Phaethon",
    pos: "proper noun",
    gloss: "Phaethon, the son of Helios who drove his father’s chariot",
  },
  {
    head: "Kirke",
    pos: "proper noun",
    gloss: "Circe, the enchantress daughter of Helios in the Odyssey",
  },
  {
    head: "Theogonie",
    pos: "noun",
    gloss: "the Theogony, Hesiod’s poem on the birth and genealogy of the gods; Usener quotes it by verse number and treats the Titan genealogy as free poetic invention",
  },
  {
    head: "Ilias",
    pos: "proper noun",
    gloss: "the Iliad, Homer’s epic of the Trojan war",
  },
  {
    head: "Odyssee",
    pos: "proper noun",
    gloss: "the Odyssey, Homer’s epic of Odysseus’s return",
  },
  {
    head: "Homer",
    pos: "proper noun",
    gloss: "Homer, the early Greek epic poet, author of the Iliad and the Odyssey",
  },
  {
    head: "Hesiodos",
    pos: "proper noun",
    gloss: "Hesiod, the early Greek poet of the Theogony and Works and Days",
  },
  {
    head: "Pindar",
    pos: "proper noun",
    gloss: "Pindar, Theban lyric poet of the early fifth century BC; Ol. = his Olympian Odes. Alexander spared his house when Thebes fell",
  },
  {
    head: "Aischylos",
    pos: "proper noun",
    gloss: "Aeschylus, the Athenian tragedian; Hiket. = his Suppliants, Eum. = his Eumenides",
  },
  {
    head: "Euripides",
    pos: "proper noun",
    gloss: "Euripides, the Athenian tragedian",
  },
  {
    head: "Sophokles",
    pos: "proper noun",
    gloss: "Sophocles, the Athenian tragedian",
  },
  {
    head: "Aristophanes",
    pos: "proper noun",
    gloss: "Aristophanes, the Athenian comic poet",
  },
  {
    head: "Simonides",
    pos: "proper noun",
    gloss: "Simonides of Ceos, Greek lyric poet",
  },
  {
    head: "Alkman",
    pos: "proper noun",
    gloss: "Alcman, the Spartan choral lyric poet",
  },
  {
    head: "Kallimachos",
    pos: "proper noun",
    gloss: "Callimachus, the Alexandrian poet and scholar",
  },
  {
    head: "Apollonios",
    pos: "proper noun",
    gloss: "Apollonius of Rhodes, author of the Argonautica",
  },
  {
    head: "Nonnos",
    pos: "proper noun",
    gloss: "Nonnus of Panopolis, author of the Dionysiaca (fifth century AD)",
  },
  {
    head: "Theokritos",
    pos: "proper noun",
    gloss: "Theocritus, the Hellenistic pastoral poet; in Droysen Theocritus of Chios, the wit who mocked Antigonus’ one eye",
  },
  {
    head: "Nikander",
    pos: "proper noun",
    gloss: "Nicander of Colophon, Hellenistic didactic poet",
  },
  {
    head: "Aratos",
    pos: "proper noun",
    gloss: "Aratus, author of the astronomical poem Phaenomena",
  },
  {
    head: "Panyasis",
    pos: "proper noun",
    gloss: "Panyassis, the epic poet of Halicarnassus",
  },
  {
    head: "Herodot",
    pos: "proper noun",
    gloss: "Herodotus, the Greek historian",
  },
  {
    head: "Pausanias",
    pos: "proper noun",
    gloss: "Pausanias, the second-century AD periegete, author of the Description of Greece; in Plato’s Symposium, the speaker who defends boy-love; in Droysen also a Macedonian king (r. c. 393 BC) and Philip’s assassin (336 BC), a young noble of Orestis",
  },
  {
    head: "Hellanikos",
    pos: "proper noun",
    gloss: "Hellanicus of Lesbos, fifth-century Greek logographer",
  },
  {
    head: "Pherekydes",
    pos: "proper noun",
    gloss: "Pherecydes, the mythographer of Athens",
  },
  {
    head: "Apollodoros",
    pos: "proper noun",
    gloss: "Apollodorus, whose Library is the standard handbook of Greek myth",
  },
  {
    head: "Hesychios",
    pos: "proper noun",
    gloss: "Hesychius of Alexandria, whose lexicon preserves many rare Greek words and glosses",
  },
  {
    head: "Themistokles",
    pos: "proper noun",
    gloss: "Themistocles, Athenian statesman of the Persian Wars",
  },
  {
    head: "Solon",
    pos: "proper noun",
    gloss: "Solon, Athenian lawgiver and poet; also Solon of Plataea, a friend of Phocion who went with him to Polysperchon (318 BC)",
  },
  {
    head: "Lykurgos",
    pos: "proper noun",
    gloss: "Lycurgus: a legendary king of Arcadia; in Droysen, the Athenian statesman and orator (c. 390–324 BC), Demosthenes’ ally against Macedon",
  },
  {
    head: "Minos",
    pos: "proper noun",
    gloss: "Minos, the legendary king of Crete",
  },
  {
    head: "Ovidius",
    pos: "proper noun",
    gloss: "Ovid, the Roman poet",
  },
  {
    head: "Martianus",
    pos: "proper noun",
    gloss: "Martianus Capella, the Latin encyclopaedist of the fifth century AD",
  },
  {
    head: "Lactant",
    pos: "proper noun",
    gloss: "Lactantius, the Christian Latin writer",
  },
  {
    head: "Maximus",
    pos: "proper noun",
    gloss: "Maximus, here Valerius Maximus or Maximus of Tyre",
  },
  {
    head: "Lydus",
    pos: "proper noun",
    gloss: "Johannes Lydus, sixth-century AD Byzantine antiquarian",
  },
  {
    head: "Lobeck",
    pos: "proper noun",
    gloss: "Christian August Lobeck (1781–1860), German classical philologist and author of Aglaophamus",
  },
  {
    head: "Mommsen",
    pos: "proper noun",
    gloss: "Theodor Mommsen (1817–1903), German historian of Rome, whose Die unteritalischen Dialekte and Römische Chronologie Usener cites",
  },
  {
    head: "Muir",
    pos: "proper noun",
    gloss: "John Muir, editor of the Original Sanskrit Texts",
  },
  {
    head: "Iuppiter",
    pos: "proper noun",
    gloss: "Jupiter, the Roman sky god and chief god; Iu-piter, ‘sky father’, from the root dju-",
  },
  {
    head: "Iuno",
    pos: "proper noun",
    gloss: "Juno, the Roman goddess, wife of Jupiter; her month is Iunius; also each woman’s guardian spirit, as the genius is a man’s (plural Iunones)",
  },
  {
    head: "Iuna",
    pos: "proper noun",
    gloss: "Iuna, the older form Usener infers from the month name Iunius and the clan name Iunia",
  },
  {
    head: "Iovis",
    pos: "proper noun",
    gloss: "Iovis, the oblique-case form of Iuppiter",
  },
  {
    head: "Ianus",
    pos: "proper noun",
    gloss: "Janus, the Roman god of gateways and beginnings",
  },
  {
    head: "Tellus",
    pos: "proper noun",
    gloss: "Tellus, the Roman goddess of the earth",
  },
  {
    head: "Maia",
    pos: "proper noun",
    gloss: "Maia, the Roman goddess of spring growth, after whom the month of May is named",
  },
  {
    head: "Maius",
    pos: "proper noun",
    gloss: "Maius, a Roman god of spring, from whom the month of May is named",
  },
  {
    head: "Pomona",
    pos: "proper noun",
    gloss: "Pomona, the Roman goddess of fruit trees; her priest was the flamen Pomonalis",
  },
  {
    head: "Pomo",
    pos: "proper noun",
    gloss: "Pomo, the male form (genitive Pomonis) beside Pomona in Roman glossaries",
  },
  {
    head: "Caca",
    pos: "proper noun",
    gloss: "Caca, a Roman goddess, sister of Cacus, honoured by the Vestals",
  },
  {
    head: "Fabulinus",
    pos: "proper noun",
    gloss: "Fabulinus, a Roman god who taught the child to speak",
  },
  {
    head: "Dius",
    pos: "proper noun",
    gloss: "Dius, a Latin name of the sky god (Dius Fidius, the god of oaths); Usener places it beside the Greek Δῖος",
  },
  {
    head: "Agni",
    pos: "proper noun",
    gloss: "Agni, the Vedic god of fire",
  },
  {
    head: "Indra",
    pos: "proper noun",
    gloss: "Indra, the Vedic king of the gods, god of thunder",
  },
  {
    head: "Sarasvatī",
    pos: "proper noun",
    gloss: "Sarasvati, the Vedic river and goddess",
  },
  {
    head: "Rigveda",
    pos: "proper noun",
    gloss: "the Rigveda, the oldest Sanskrit collection of hymns",
  },
  {
    head: "Rik",
    pos: "proper noun",
    gloss: "Rik, short for Rigveda, whose hymns (ṛc) Usener cites for divine names",
  },
  {
    head: "Rigv.",
    pos: "abbreviation",
    gloss: "Rigveda",
  },
  {
    head: "Hiket",
    pos: "abbreviation",
    gloss: "Hiketiden, Aeschylus’s Suppliants (Usener cites it as Hiket.)",
  },
  {
    head: "Eum",
    pos: "abbreviation",
    gloss: "Eumeniden, Aeschylus’s Eumenides",
  },
  {
    head: "Eurip",
    pos: "abbreviation",
    gloss: "Euripides",
  },
  {
    head: "Aisch",
    pos: "abbreviation",
    gloss: "Aischylos, Aeschylus",
  },
  {
    head: "Ol",
    pos: "abbreviation",
    gloss: "Olympische Oden, Pindar’s Olympian Odes",
  },
  {
    head: "Ol.",
    pos: "abbreviation",
    gloss: "Olympische Oden, Pindar’s Olympian Odes",
  },
  {
    head: "Paus",
    pos: "abbreviation",
    gloss: "Pausanias",
  },
  {
    head: "Hom",
    pos: "abbreviation",
    gloss: "Homer or Homerisch",
  },
  {
    head: "Cap",
    pos: "abbreviation",
    gloss: "Capella, Martianus Capella",
  },
  {
    head: "Aristarch",
    pos: "proper noun",
    gloss: "Aristarchus of Samothrace, the Alexandrian scholar of Homer",
  },
  {
    head: "Aristarche",
    pos: "proper noun, plural",
    gloss: "the Aristarcheans, followers of Aristarchus’s Homeric criticism",
  },
  {
    head: "Alexandriner",
    pos: "proper noun",
    gloss: "Alexandrian, a scholar or poet of Hellenistic Alexandria",
  },
  {
    head: "Attiker",
    pos: "proper noun",
    gloss: "Attic, an inhabitant of Attica",
  },
  {
    head: "Athener",
    pos: "proper noun",
    gloss: "an Athenian",
  },
  {
    head: "Athen",
    pos: "proper noun",
    gloss: "Athens, the leading city of Attica and head of the Greek maritime league",
  },
  {
    head: "Dorier",
    pos: "proper noun",
    gloss: "Dorian, a member of the Doric Greek people",
  },
  {
    head: "Elaphebolion",
    pos: "proper noun",
    gloss: "Elaphebolion, an Athenian month (March–April)",
  },
  {
    head: "Munichion",
    pos: "proper noun",
    gloss: "Munichion, an Athenian month (April–May)",
  },
  {
    head: "Posideon",
    pos: "proper noun",
    gloss: "Posideon, an Athenian month (December–January)",
  },
  {
    head: "Kronoshügel",
    pos: "noun",
    gloss: "Kronos Hill, the hill of Cronus at Olympia",
  },
  {
    head: "Kronosfest",
    pos: "noun",
    gloss: "the Kronia, the festival of Cronus, held in Athens and Rhodes",
  },
  {
    head: "Kronosmonat",
    pos: "noun",
    gloss: "Kronion, the month of Cronus in some Greek calendars",
  },
  {
    head: "Delier",
    pos: "proper noun",
    gloss: "Delian, a person from Delos",
  },
  {
    head: "Delphier",
    pos: "proper noun",
    gloss: "Delphian, a person from Delphi",
  },
  {
    head: "Eleer",
    pos: "proper noun",
    gloss: "Elean, a person from Elis",
  },
  {
    head: "Ionier",
    pos: "proper noun",
    gloss: "Ionian, a member of the Ionic Greek people",
  },
  {
    head: "Phrygier",
    pos: "proper noun",
    gloss: "Phrygian",
  },
  {
    head: "Arkadier",
    pos: "proper noun",
    gloss: "Arcadian",
  },
  {
    head: "Trozenier",
    pos: "proper noun",
    gloss: "person from Troezen",
  },
  {
    head: "Phokäer",
    pos: "proper noun",
    gloss: "Phocaean, a person from Phocaea, founder of Massalia",
  },
  {
    head: "Samier",
    pos: "proper noun",
    gloss: "person from Samos",
  },
  {
    head: "Osker",
    pos: "proper noun",
    gloss: "Oscan, a member of the Oscan-speaking peoples of central Italy",
  },
  {
    head: "Sabiner",
    pos: "proper noun",
    gloss: "Sabine, a member of the Sabine people of central Italy",
  },
  {
    head: "Sabus",
    pos: "proper noun",
    gloss: "Sabus, the legendary eponym of the Sabines",
  },
  // Usener §§6–8: Lithuanian, Latvian and Old Prussian gods and words
  {
    head: "dë̃vas",
    pos: "noun",
    gloss: "Lithuanian word: god; Usener writes it after a genitive, as in ‘Ganỹklos dë̃vas’, ‘god of the pasture’, and supplies it after Audros, ‘god of the storm-flood’",
  },
  {
    head: "baubis",
    pos: "proper noun",
    gloss: "Lithuanian god of cattle: Baúbis, ‘bellower’, the ‘cow and ox god’, still invoked in the first half of the 17th century (Praetorius)",
  },
  {
    head: "birbullis",
    pos: "proper noun",
    gloss: "Lithuanian god of bees: in Praetorius ‘Bicziu birbullis’, ‘bee god’, beside plain Birbullis; birbulis is ‘hummer’, an agent noun of bir̃bti, ‘to hum’",
  },
  {
    head: "Barzdùkai",
    pos: "proper noun",
    gloss: "Lithuanian plural: ‘bearded’ thumblings that bestow blessing and live in the earth under the elder; a table is laid for them in the barn (Praetorius); from barzdà, ‘beard’, so ‘little bearded men’",
  },
  {
    head: "ėratìnis",
    pos: "proper noun",
    gloss: "Lithuanian god of lambs (Praetorius): a noun made from an adjective in -ìnis marking belonging, from ėráitis, diminutive of ė́ras, ‘lamb’",
  },
  {
    head: "auszrà",
    pos: "proper noun",
    gloss: "Lithuanian: auszrà, ‘dawn’; Usener identifies it with the ‘Ausca’ of Lasicius, the goddess ‘of the rays of the sun’",
  },
  {
    head: "Bangputỹs",
    pos: "proper noun",
    gloss: "Lithuanian god, literally ‘wave-blower’ (bangà, ‘wave’, puczù, ‘to blow’), also called Bangũ dëváitis, ‘wave god’; Praetorius makes him a god of water, and elsewhere a god of storm to whom a spoon is stolen and burned",
  },
  {
    head: "Dimstipatis",
    pos: "proper noun",
    gloss: "Lithuanian god, ‘lord of the house’ (dimstis, ‘house, yard’); Rostowski, in Brückner, has him as the Lar, lord of smoke and hearth, to whom a pair of fowls is offered",
  },
  {
    head: "Aspelenie",
    pos: "proper noun",
    gloss: "Lithuanian goddess in Lasicius, ‘Aspelenie (dea) angularis’, goddess of the corner; Usener gives Mannhardt’s fuller reading Aż(u)pelene, ‘she who lives behind the hearth’, guardian of the corner between hearth and wall",
  },
  {
    head: "Budintaia",
    pos: "proper noun",
    gloss: "Lithuanian goddess in Lasicius, ‘Budintaia hominem dormientem excitat’, who wakes a sleeping person; Praetorius has Budintojis, ‘the waker’",
  },
  {
    head: "Drebkulỹs",
    pos: "proper noun",
    gloss: "Lithuanian god: in Praetorius the servant of Pykallis, to whom the power to shake the earth is ascribed and who is invoked when an earthquake is noticed in a great storm; drebù drebė́ti, ‘to tremble’, and kuliù, ‘to thresh’, give ‘one who threshes so that it trembles’",
  },
  {
    head: "eżerìnis",
    pos: "proper noun",
    gloss: "Lithuanian god of lakes (‘Ezernim lacuum deum’ in Lasicius); an adjective of éżeras, ‘pond, lake’; Usener counts the lake Eżerìnis among the deified features of the earth",
  },
  {
    head: "Auszweitis",
    pos: "proper noun",
    gloss: "Lithuanian god in Praetorius, ‘a god of the sick and the healthy’ (Bretkius has Auszweikus), derived by him from sweikas, ‘healthy’; Usener says nothing can be done with this",
  },
  {
    head: "Ausschauts",
    pos: "proper noun",
    gloss: "Name of a god in the Prussian Kirchenagende of 1530 (Ag), equated there with Aesculapius; Malecki has Auscautum, ‘god of health and sickness’",
  },
  {
    head: "Auszrìnė",
    pos: "proper noun",
    gloss: "Lithuanian word: the morning star, from auszrà, ‘dawn’ (Schleicher)",
  },
  {
    head: "Blizgulis",
    pos: "proper noun",
    gloss: "Lithuanian god of snow (Brodowski, via Schleicher); from blizgù blizgė́ti, ‘to flicker’: blizgulỹs or blizgùlis, ‘a glinting thing, flitter’, or an agent noun, ‘the sparkler, flickerer’",
  },
  {
    head: "blizgė́ti",
    pos: "verb",
    gloss: "Lithuanian verb: blizgù blizgė́ti, ‘to flicker’",
  },
  {
    head: "Birzulis",
    pos: "proper noun",
    gloss: "Lithuanian god ‘of birches, birch foliage and birch water’ (Lasicius, Praetorius); a diminutive of bérżas, ‘birch’; whether the root vowel is ir or er (berżùlis) cannot be decided",
  },
  {
    head: "bësùks",
    pos: "noun",
    gloss: "Lithuanian: a devil, the bësùks, which Usener says is nothing but bësas, ‘the evil one’",
  },
  {
    head: "birb",
    pos: "word root",
    gloss: "Lithuanian root birb-, ‘to hum, buzz’, as in bir̃bti and the bee god names Birbulis and Birbius",
  },
  {
    head: "Aitvars",
    pos: "proper noun",
    gloss: "Lithuanian: Áitvaras, áitvars, ‘incubus qui post sepes habitat’ in Lasicius; in Praetorius an elf, a flying dragon with a fiery head, among the Nadrauians also a man with huge hands and feet; a living folk belief, to whom the first of cooked or roasted food must be given",
  },
  {
    head: "dẽrintojis",
    pos: "noun",
    gloss: "Lithuanian word: ‘conciliator’; the reading Brückner reports as proposed behind Lasicius’ ‘Derfintos pacem conciliat’, whose name is corrupt, as the un-Lithuanian f shows",
  },
  {
    head: "Drebinù",
    pos: "verb",
    gloss: "Lithuanian verb form drebinù; Usener says the name Drebkulỹs comes from drebù drebė́ti, ‘to tremble’, not from drebinù",
  },
  {
    head: "ambraju",
    pos: "verb",
    gloss: "Lithuanian: ambraju, ‘I lure’, from which Praetorius derives Iszwambraitis (wiszta, ‘hen’); Usener says no such verb occurs in the dictionaries",
  },
  {
    head: "auksztėjas",
    pos: "noun",
    gloss: "Lithuanian word: auksztėjas, ‘the highest’; Usener reads Lasicius’ ‘Auxtheias Vissagistis deus omnipotens atque summus’ as this plus vis(sa)galįsis (?), ‘the almighty’, evidently a translation of Christian expressions",
  },
  {
    head: "ainjo",
    pos: "word root",
    gloss: "Lithuanian suffix -ainjo-, ‘provided with’, as in Lasicius’ ‘Ratainicza equorum deus’, from rãtas, ‘wheel’",
  },
  {
    head: "apmaines",
    pos: "noun",
    gloss: "Lithuanian: ‘exchangers’, a name of the Laumės, female night spirits who carry off children and leave changelings in their place",
  },
  {
    head: "auka",
    pos: "noun",
    gloss: "Latvian: auka, ‘storm’; H. Wissendorff finds it again in the first part of Occopirnus",
  },
  {
    head: "Dársa",
    pos: "proper noun",
    gloss: "Latvian goddess of the garden: ‘Dárſa mâte’, ‘garden mother’, invoked by women and housewives, and by those working in the garden (Einhorn)",
  },
  {
    head: "Bittes",
    pos: "proper noun",
    gloss: "Latvian goddess of bees: ‘Bittes mâte’ (Mannhardt)",
  },
  {
    head: "dzert",
    pos: "verb",
    gloss: "Latvian verb: dzert, ‘to drink, carouse’; kāzas dzert, ‘to celebrate a wedding’, bēres dzert, ‘to hold a funeral feast’",
  },
  {
    head: "deiw",
    pos: "proper noun",
    gloss: "Lithuanian: in Brodowski’s ‘Pestis dea: Giltine deiwes’, deiwes is to be emended to deivė, ‘goddess’",
  },
  {
    head: "barstukken",
    pos: "proper noun",
    gloss: "Lithuanian name in Praetorius’ spelling: the word he gives for the Bezdùkai (‘gods that live under the elder’), by his account corrupted from it",
  },
  {
    head: "bhendh",
    pos: "word root",
    gloss: "Indo-European root bhendh-, ‘to bind’ (Gothic bindan, Greek πενθερός), to which Usener refers Lithuanian beñdras, ‘partner’",
  },
  {
    head: "Natrimpe",
    pos: "proper noun",
    gloss: "Prussian: a name that stands in the Collatio episcopi Warmiensis of 1418 (Königsberg archive), which says that the heathen served ‘Patollum, Natrimpe and other shameful phantoms’; Voigt had read Pacullum Patrimpe",
  },
  {
    head: "Jauczu",
    pos: "proper noun",
    gloss: "Lithuanian: in Jauczu baubis, the ‘cow and ox god’, whose name Usener explains as ‘ox-bellower’ (jáutis ox, baubiù bellow); still invoked in the first half of the 17th century according to Praetorius",
  },
  {
    head: "Medeinis",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius, with Ragaina, a god of the woods (‘Modeina et Ragaina siluestres sunt dii’)",
  },
  {
    head: "Kurche",
    pos: "proper noun",
    gloss: "Prussian: the idol that, by the plain words of a document of 1249, was made once a year from the last ears of the harvest and worshipped as a god; Simon Grunau has Curcho as god of food and drink",
  },
  {
    head: "Gurcho",
    pos: "proper noun",
    gloss: "Prussian god of the blessing of grain according to Praetorius (also Gurklius in Bretkun); Praetorius derives the name from gurklo ‘throat’",
  },
  {
    head: "Kruminie",
    pos: "proper noun",
    gloss: "Lithuanian: in Stryikowski, ‘Kruminie pradziu warpu, the bush woman’; Usener reads Krumìnė, the bush goddess of the beginnings of the ears, from krúmas ‘bush’",
  },
  {
    head: "Kupole",
    pos: "proper noun",
    gloss: "Lithuanian and Prussian: bush of St John’s wort picked on Midsummer day and set on a pole, to whose spirit the householder prays for a good hay harvest",
  },
  {
    head: "Laima",
    pos: "proper noun",
    gloss: "Lithuanian goddess of luck, called on at childbirth; Praetorius calls her ‘a heaven goddess’",
  },
  {
    head: "Laumẽ",
    pos: "proper noun",
    gloss: "Lithuanian: Laumė, a being of folk belief on whose evening one must not spin or work; the thunderbolt is ‘the Laume’s teat’ and the rainbow ‘the Laume’s girdle’; she also appears as a water nymph",
  },
  {
    head: "Lyginczus",
    pos: "proper noun",
    gloss: "Lithuanian god in Praetorius, the ‘leveller’ (lýginti ‘make equal’), who establishes right and concord, god of law",
  },
  {
    head: "Mėletėlė",
    pos: "proper noun",
    gloss: "Lithuanian: Praetorius’ Meletelle, ‘the colour god’ invoked over the dye herbs so that they dye the smocks, properly the goddess of the blue colour; Mannhardt took it for ‘woad-aunt’ from mėlė ‘blue colour’",
  },
  {
    head: "mėlės",
    pos: "noun",
    gloss: "Lithuanian word: plural of mėlė ‘blue colour’, dyer’s woad, the plant used for blue dye",
  },
  {
    head: "Gardoaeten",
    pos: "proper noun",
    gloss: "Lithuanian: in Malecki (and Lasicius), ‘Gardoaeten deum nautarum’, god of sailors; Praetorius gives Gardoytis, better Gardoutis, to whom fishermen prayed",
  },
  {
    head: "Giltinẽ",
    pos: "proper noun",
    gloss: "Lithuanian goddess of death in Praetorius, still alive in popular consciousness and used for a sudden death",
  },
  {
    head: "Kaukuczus",
    pos: "proper noun",
    gloss: "Lithuanian: a form in Praetorius which Usener says can only be an accusative plural, of the diminutive Kaukùczei, little Kaukai, thumb-sized beings with a red spot on the head",
  },
  {
    head: "Laũkpatis",
    pos: "proper noun",
    gloss: "Lithuanian: ‘lord of the fields’; Lasicius says those about to plough or sow supplicate ‘Laukpatimo’",
  },
  {
    head: "Gyrstys",
    pos: "proper noun",
    gloss: "Lithuanian: Praetorius’ spelling of Girýstis, the forest god, Silvanus, from gìrė ‘forest’",
  },
  {
    head: "Kerpėczus",
    pos: "proper noun",
    gloss: "Lithuanian: Usener’s reading of the name of the god to whom, in Lasicius, those who gather moss in the forests sacrifice; from kérpė ‘lichen, tree moss’",
  },
  {
    head: "osztėjà",
    pos: "proper noun",
    gloss: "Lithuanian: Lasicius’ Austheia, ‘the hummer’ (feminine), goddess of bees invoked especially at swarming; Usener derives it from õszti ‘hum’",
  },
  {
    head: "Kaŕa",
    pos: "proper noun",
    gloss: "Latvian: in Kaŕa mâte, the ‘war goddess’ (Mannhardt’s Kurra mâte)",
  },
  {
    head: "Laukamaat",
    pos: "proper noun",
    gloss: "Latvian: Lauka mâte, field goddess, whom people call on, according to Einhorn, when they go out into the fields",
  },
  {
    head: "Lopemaat",
    pos: "proper noun",
    gloss: "Latvian: Lůpa mâte, cattle goddess (from lůps ‘livestock’), whom the Catholic Latvians confused with the Virgin Mary",
  },
  {
    head: "meschemat",
    pos: "proper noun",
    gloss: "Latvian: Meschamaat (Meſcha mâte), goddess of the woods, called on by hunters and sportsmen who go into the forest, according to Einhorn",
  },
  {
    head: "Ligo",
    pos: "proper noun",
    gloss: "Latvian: līgo, the refrain of the Midsummer songs sung on the evening before St John’s day; some have seen a goddess in it, but Wolter showed it was meant as an imperative call to the sun, from līgot ‘swing’",
  },
  {
    head: "līgot",
    pos: "verb",
    gloss: "Latvian: ‘swing’ (to rock oneself); Lithuanian lingůti",
  },
  {
    head: "lingůti.",
    pos: "verb",
    gloss: "Lithuanian: lingůti, ‘to swing’; compared with Latvian līgot",
  },
  {
    head: "mâte",
    pos: "noun",
    gloss: "Latvian: māte, ‘mother’, as in Lauka mâte, Lůpa mâte, Meſcha mâte",
  },
  {
    head: "mâmulite",
    pos: "noun",
    gloss: "Latvian: ‘little mother’ (diminutive of mâte), as in Szedu-mâmulite ‘flower-mother’, surname of Semes mâte, who in laments is called on as the one who closes the grave",
  },
  {
    head: "kungs",
    pos: "noun",
    gloss: "Latvian: ‘lord, master’, as in mâjas kungs ‘lord of the homestead’",
  },
  {
    head: "leetuwens",
    pos: "noun",
    gloss: "Latvian: ‘nightmare’ (the mare, an incubus); Ullmann’s Lettish lexicon gives leetõns and leetuwens in this sense, the first a contraction of the second",
  },
  {
    head: "kálvis",
    pos: "noun",
    gloss: "Lithuanian word: ‘smith’; its diminutive is kalváitis",
  },
  {
    head: "kalváitis",
    pos: "noun",
    gloss: "Lithuanian word: diminutive of kálvis ‘smith’; cited for the sun-forging god Teljawelik, whose name Usener says remains dark",
  },
  {
    head: "kuliù",
    pos: "verb",
    gloss: "Lithuanian word: ‘I thresh’ (in the name of the earthquake god, ‘one who strikes so that it quakes’)",
  },
  {
    head: "geliù",
    pos: "verb",
    gloss: "Lithuanian word: ‘I sting’, from which Usener takes the name Giltinė",
  },
  {
    head: "javìnis",
    pos: "adjective",
    gloss: "Lithuanian word: adjective of javas ‘grain-corn’, whose feminine substantivized is Javìnė, goddess of grain",
  },
  {
    head: "ìma",
    pos: "verb",
    gloss: "Lithuanian: in the curse ìma jį Magilos, which means as much as ‘the devils shall take him’",
  },
  {
    head: "kopa",
    pos: "verb",
    gloss: "Lithuanian: in Praetorius’ ‘isz marios kopa’, meaning ‘they rise out of the sea’ (isz marios = from the sea)",
  },
  {
    head: "izo",
    pos: "adverb",
    gloss: "Early modern German in an old report Usener quotes on a holy oak: ‘now’ (modern jetzt); izo recht fort = ‘even now’",
  },
  {
    head: "jaugien",
    pos: "noun",
    gloss: "Lithuanian (Praetorius’ spelling of a plural): ‘barns’, in ‘jaugien or barns’, where the grain is threshed",
  },
  {
    head: "gluckis",
    pos: "noun",
    gloss: "Simon Grunau’s spelling: ‘luck’ (Glück), in ‘a god of gluckis in battles and other matters’",
  },
  {
    head: "giret",
    pos: "verb",
    gloss: "Praetorius’ spelling: ferments, as in ‘when the beer ferments well’",
  },
  {
    head: "Nadrauer",
    pos: "proper noun",
    gloss: "the Nadrovians, a Prussian people of Nadrovia; Praetorius says they worship Gurcho, or Padrymbo, under the name Gabjauja",
  },
  {
    head: "Littawe",
    pos: "proper noun",
    gloss: "a Lithuanian: older German spelling (plural Littawen), in a source Usener quotes",
  },
  {
    head: "Kurschat",
    pos: "proper noun",
    gloss: "Friedrich Kurschat, compiler of a Lithuanian–German dictionary (Litauisch-deutsches Wörterbuch) that Usener cites",
  },
  {
    head: "Mannhardt",
    pos: "proper noun",
    gloss: "Wilhelm Mannhardt (1831–1880), German mythologist and folklorist; he edited Lasicius, De diis Samagitarum (Riga 1868) and wrote on Baltic folk belief",
  },
  {
    head: "Mh",
    pos: "abbreviation",
    gloss: "Usener’s siglum for W. Mannhardt’s edition of Lasicius, De diis Samagitarum (Riga 1868), cited by the pages of the Magazin der lettisch-litterärischen Gesellschaft",
  },
  {
    head: "Hockerlande",
    pos: "proper noun",
    gloss: "place in the Prussian passage Usener quotes about the ‘holy stone’ on which fishermen burned their first fish for Curcho",
  },
  {
    head: "Heiligenwald",
    pos: "proper noun",
    gloss: "‘Holy Wood’: a grove on the Samogitian border, in Praetorius, where nothing may be cut in honour of Puscaitis",
  },
  {
    head: "żvaigżdùkas",
    pos: "proper noun",
    gloss: "Lithuanian god of the stars: the Kirchenagende of 1530 equates Suaixtix with Sol, Brodowski has ‘star god Zwaigzdunk’s’, Praetorius ‘Szweigsdukks’, whom he calls a god of the fixed stars; Usener takes the word for a diminutive of żvaigżdě ‘star’",
  },
  {
    head: "Srutis",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, named with Miechutele as one of the ‘colorum dii’ whom people invoke in the woods when seeking colours to dye wool; Praetorius calls him god of the green colour; Usener queries a link to srutà ‘liquid manure’",
  },
  {
    head: "Púkys",
    pos: "proper noun",
    gloss: "Lithuanian god of wealth, ‘a true θεὸς κτήσιος’, imagined as a dragon- or basilisk-like being; Usener calls Spirùks, ‘ghost’, a synonym",
  },
  {
    head: "Raugupatis",
    pos: "proper noun",
    gloss: "Lithuanian god in Praetorius, ‘the god who helps the fermentation, when the beer ferments well’; Usener names him as the god invoked in brewing beer",
  },
  {
    head: "Szwaybrotto",
    pos: "proper noun",
    gloss: "Old Prussian ‘god’ in Simon Grunau, his fifth god (also Iszwambrato), the king Widowuto said to have been deified after death; Usener, following Mannhardt, takes it to be nothing but swais brati ‘his brother’ and regards the whole as Grunau’s swindle",
  },
  {
    head: "ywas",
    pos: "noun",
    gloss: "Old Prussian: Praetorius’ word for the great owl (Latin bubo), which the Prussians held sacred; Usener connects the divinity of the uhu (eagle-owl) with relics of our own superstition",
  },
  {
    head: "Patollum",
    pos: "proper noun",
    gloss: "Old Prussian idol, named in the charter of 1418 (‘colentes Patollum, Natrimpe’); Usener says the reading is Patollum, not Pacullum as Voigt read; Simon Grunau puts Patollo first in his triad of gods and calls him a ‘god of the dead’",
  },
  {
    head: "Patollen",
    pos: "proper noun",
    gloss: "place near Domnau in East Prussia where an Augustinian monastery stood from about 1385 (now Gr. Waldeck); Archivrath Joachim recalls it for the name Patollum, as Usener reports",
  },
  {
    head: "Patrimpe",
    pos: "proper noun",
    gloss: "Old Prussian: the form Voigt read in the charter of 1418 (‘Pacullum Patrimpe’), where Usener says the text has Natrimpe",
  },
  {
    head: "Pargnus",
    pos: "proper noun",
    gloss: "name for which Usener’s entry only refers the reader to Perkunas, the Lithuanian thunder god",
  },
  {
    head: "Perun",
    pos: "proper noun",
    gloss: "Slavic thunder god, named by Usener as the Slavic counterpart of the Lithuanian Perkúnas, beside Indian Parjányas and Old Norse Fjǫrgynn",
  },
  {
    head: "Pardů́tojis",
    pos: "proper noun",
    gloss: "Lithuanian god of merchants, an agent noun from pardũti ‘to sell’; Praetorius has Perdoytus, whose etymology he gives as perdout",
  },
  {
    head: "Rugczus",
    pos: "proper noun",
    gloss: "Lithuanian god of sour foods in Stryikowski (transmitted as Ruguczis); Usener explains ‘the sourer’, to rúkstu rúgau rúkti ‘to ferment, turn sour’",
  },
  {
    head: "Smik",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius (‘Smik Smik Perleuenu’), worshipped by those about to plough, to whom the first furrow of the field belongs; Usener compares the snake-charming formulas with smikszt",
  },
  {
    head: "szmýkszen",
    pos: "word root",
    gloss: "Lithuanian interjection szmýkszt, which Usener (quoting Bezzenberger) says depicts a gliding and is used of the gliding of a snake",
  },
  {
    head: "szeriñczius",
    pos: "proper noun",
    gloss: "Lithuanian god of herdsmen who feed the cattle (Praetorius: Szericzius; Lasicius: Siriczus); Usener explains ‘feeder’, to szeriù szérti ‘to feed’",
  },
  {
    head: "Tratitas",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius (‘Tratitas kirbixtu’): ‘deaster est qui scintillas tugurii rescindit’, he who cuts off the sparks of the hut; Usener traces it back to trotytojis kibirkszczũ, ‘harmer, destroyer of the sparks’",
  },
  {
    head: "tartojis",
    pos: "proper noun",
    gloss: "Lithuanian god in Praetorius (‘Tartois Kibirksztû’), ‘a god who withstands fire’; Usener explains tartojis kibirkszczũ as ‘charmer of the sparks’, from tariù tar̃ti ‘to say’",
  },
  {
    head: "żẽmėpatis",
    pos: "proper noun",
    gloss: "Lithuanian ‘earth-lord’ (fem. Żẽmpati ‘earth-lady’); in Praetorius, god of the building and dwelling place, honoured by the householder at the shortest day; Usener counts it, beside Żemyna, among the younger formations in -patis",
  },
  {
    head: "Szemepacz",
    pos: "proper noun",
    gloss: "Lithuanian: a form of Żẽmėpatis, Szemepacz(i)us in Bretkun, cited by Usener from Bezzenberger",
  },
  {
    head: "Zemepatys",
    pos: "proper noun",
    gloss: "Lithuanian: a form of Żẽmėpatis; Brodowski’s ‘Zemepatys the god of the winds’ Usener calls wrong; the catechism of 1547 has Semepates, worshipped for the cattle",
  },
  {
    head: "Zemopacios",
    pos: "proper noun",
    gloss: "Lithuanian: plural form of Żẽmėpatis in Lasicius (‘permultos Zemopacios ie. terrestres ii uenerantur’), the very many ‘earthly ones’ whom they revere",
  },
  {
    head: "żẽmė",
    pos: "noun",
    gloss: "Lithuanian word: żẽmė ‘earth’",
  },
  {
    head: "żamaitenland",
    pos: "proper noun",
    gloss: "Żamaitenland, Samogitia, the Lithuanian lowland whose conditions the ‘revisor’ examined between 1568 and 1572 and where Stryikowski was canon",
  },
  {
    head: "Zamaiten",
    pos: "proper noun",
    gloss: "Samogitians, the Lithuanian-speaking people of Samogitia, whom Usener says held longest to the old religion",
  },
  {
    head: "zamaitisch",
    pos: "adjective",
    gloss: "Samogitian, of the Samogitians (Żamaiten)",
  },
  {
    head: "Zalavonier",
    pos: "proper noun",
    gloss: "a people named by Praetorius with the Samogitians as still holding the juniper (Kaddig) sacred",
  },
  {
    head: "Ratainicza",
    pos: "proper noun",
    gloss: "Lithuanian god of horses in Lasicius (‘Ratainicza equorum deus’); Usener explains it from rãtas ‘wheel’ with the suffix -ainjo-, ‘provided with wheels’",
  },
  {
    head: "patis",
    pos: "noun",
    gloss: "Lithuanian word: patis ‘lord’, the second part of names such as Raugupatis, Żẽmėpatis and Dimstipatis; Usener explains Raugupatis as ráugo patis ‘lord of the sourdough’",
  },
  {
    head: "sutveriù",
    pos: "verb",
    gloss: "Lithuanian word: sutveriù ‘to create’; Usener says it is borrowed from Polish",
  },
  {
    head: "szermùksznė",
    pos: "noun",
    gloss: "Lithuanian word: szermùksznė ‘rowan, mountain ash’, also szermùkszlė; Usener says it too was thought animate and divine, citing Rostowski’s ‘Szermuksznis siue sorbus’",
  },
  {
    head: "sárgas",
    pos: "noun",
    gloss: "Lithuanian word: sárgas ‘watcher, guard’, from sérgmi ‘to guard’, in Laũko sárgas ‘guardian of the fields’",
  },
  {
    head: "Siliniczus",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, the helper of Kierpiczus, god of the moss growing in the woods, to whom moss-gatherers sacrifice; Usener suggests perhaps szilyninczus, to szilynas, which according to Kurschat’s dictionary denotes a heather-covered tract around Memel",
  },
  {
    head: "perẽjas",
    pos: "proper noun",
    gloss: "Lithuanian god ‘the brooder’ of poultry; Lasicius has ‘Pesseias’ lying hidden behind the hearth among new-born young of every kind; Usener suggests perhaps perẽjas, from periù perė́ti ‘to brood’",
  },
  {
    head: "żëdeklėlė",
    pos: "proper noun",
    gloss: "Lithuanian goddess of blossom (‘the blooming one’); Żëdeklė is the original form, ‘she who blooms’, agent noun from żýdziu żyděti ‘to bloom’, in the dainos Żëdeklėlė; Brodowski’s ziedkele is a corruption",
  },
  {
    head: "żýdu",
    pos: "verb",
    gloss: "Lithuanian word: żýdu, ‘I bloom’, the verb under Usener’s suggested Żydżus ‘bloomer’",
  },
  {
    head: "żëdżus",
    pos: "proper noun",
    gloss: "Lithuanian: one of Usener’s suggestions for the god of the noble family Michelouiciana in Lasicius, ‘shaper’, to żëdzu ‘I form’, or else Żydżus ‘bloomer’",
  },
  {
    head: "żëdzu",
    pos: "verb",
    gloss: "Lithuanian word: żëdzu ‘I form’, under Usener’s suggested Żëdżus ‘shaper’",
  },
  {
    head: "żelu",
    pos: "verb",
    gloss: "Lithuanian word: żelù ‘to grow green’; Praetorius derives the god Żelus from żelu ‘I grow green’, and Usener says it can be an East Lithuanian present participle, ‘the one growing green’",
  },
  {
    head: "pradziu",
    pos: "noun",
    gloss: "Lithuanian word: pradżũ, ‘of the beginnings’, in Stryikowski’s ‘Kruminie pradziu warpu’, which Usener, as Mannhardt had already seen, reads Krumìnė pradżũ varpũ, ‘the bush-goddess of the beginnings of the ears of grain’",
  },
  {
    head: "warpu",
    pos: "noun",
    gloss: "Lithuanian word: varpũ ‘of the ears of grain’, in Stryikowski’s ‘Kruminie pradziu warpu’",
  },
  {
    head: "Wisztambraitis",
    pos: "proper noun",
    gloss: "Lithuanian: Praetorius’ ‘more correct’ form of Iszwambraitis, derived by him from wiszta ‘hen’ and ambraju ‘I lure’; Usener calls the derivation arbitrary",
  },
  {
    head: "vam̃bras",
    pos: "noun",
    gloss: "Lithuanian word: vam̃bras ‘thick muzzle’; Usener says it might lie in Iszwambraitis, as might vam̃bryti ‘to keep on yapping’",
  },
  {
    head: "Szlotrazis",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, in Praetorius (Szlotrazys) the god who handles the leafy brooms used in the bath; Usener takes it as szlů́trażis ‘broom stump’",
  },
  {
    head: "szlů́trażis",
    pos: "noun",
    gloss: "Lithuanian word: szlů́trażis ‘broom stump’, Usener’s explanation of Szlotrazis",
  },
  {
    head: "Vetuszis",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius (‘Vetustis (deus peculiaris agri) Retowskii’); Usener, after Mannhardt: Vetuszis ‘the old one’",
  },
  {
    head: "Wurszkaitus",
    pos: "proper noun",
    gloss: "Lithuanian ‘god’ of milk dishes in Praetorius, to whom cakes baked over linden-wood fire were offered; Usener says Simon Grunau made him from the wurschaiten, sacrificial priests, and that the god is to be struck out",
  },
  {
    head: "Zemelukis",
    pos: "proper noun",
    gloss: "Lithuanian god in Praetorius, made equal to Żeminele; Usener’s entry sends the reader to Zemeluks",
  },
  {
    head: "Zemelukitis",
    pos: "proper noun",
    gloss: "Lithuanian god in Praetorius; Usener’s entry sends the reader to Żemyna",
  },
  {
    head: "Zemeluksztis",
    pos: "proper noun",
    gloss: "Lithuanian god named among the earth gods in Praetorius, who gives Zemeluks as ‘lord or god of the earth and of those who are buried in the earth’, with fem. Zamoluksei; Usener suggests a double diminutive of żẽmė ‘earth’",
  },
  {
    head: "Puscaito",
    pos: "proper noun",
    gloss: "Old Prussian or Lithuanian god in Praetorius, to whose honour nothing may be felled in a small grove (Heiligenwald) on the Samogitian border; Usener reads Puszáitis, from puszìs ‘pine’ with the suffix -áitis",
  },
  {
    head: "Pilwittus",
    pos: "proper noun",
    gloss: "Prussian-Lithuanian god of riches: Malecki has ‘Piluitum deum diuitiarum’, the Kirchenagende Piluuytus equated with Ceres, Praetorius Pilwittus and the Pilwitten; Usener takes Pilwit as a borrowing from West Slavic and compares German pilwiz, bilwiz",
  },
  {
    head: "Semesmâte",
    pos: "proper noun",
    gloss: "Latvian goddess name Semes mâte; Usener, from Mannhardt, gives Szedu-mâmulite ‘little flower mother’ (Sîdu m.) as her epithet and compares Lithuanian Żëdeklė",
  },
  {
    head: "Wel’a",
    pos: "proper noun",
    gloss: "Latvian: Wel’a, genitive singular in Wella mâte ‘goddess of the souls, of the departed’ (Mannhardt), which Usener reads as Wel’a m.; he compares Lithuanian ‘Vielona’",
  },
  {
    head: "Autrimpus",
    pos: "proper noun",
    gloss: "Prussian-Lithuanian god: Praetorius, after the Kirchenagende of 1530 (which equates Autrimpus with Neptune), derives the name like Padrymbe and calls him god of moisture; Malecki has ‘Antrimpum deum maris’, god of the sea; Usener finds the forms uncertain and suspects Antrimpus and Autrimpus are corrupted from Natrimpus",
  },
  {
    head: "Dvargantis",
    pos: "proper noun",
    gloss: "Lithuanian god, guardian of the farmstead: Lasicius has Dwargonth, Praetorius Dworgautis, ‘who guards the farmstead and yards’, also called Gaddinautis; the name is explained from dvãras, ‘yard, farmstead’, and ganýti, ‘to guard’",
  },
  {
    head: "dvãras",
    pos: "noun",
    gloss: "Lithuanian word: yard, farmstead, the first part of the god name Dvargantis",
  },
  {
    head: "deiváitis",
    pos: "noun",
    gloss: "Lithuanian word: diminutive of ‘god’ (Usener: ‘little god’; feminine deivàitė), used by Praetorius to designate Perkuns; so Lasicius’ Devǫitis, the special god of a region, was meant; the feminine plural deiváitės are spring and river nymphs (Brodowski)",
  },
  {
    head: "Deivės",
    pos: "noun, plural",
    gloss: "Lithuanian: deivės, singular deivė̃, originally ‘goddesses’, then ‘ghosts’",
  },
  {
    head: "dëváitė",
    pos: "noun",
    gloss: "Lithuanian: feminine of dëváitis, ‘little goddess’; Usener takes the plague goddess Diedeweytte to be this, or perhaps dìdė dëváitė, ‘the great goddess’",
  },
  {
    head: "Diedeweytte",
    pos: "proper noun",
    gloss: "Lithuanian goddess whose anger was given as the cause of the plague that raged in 1571 among the fishermen of the Curonian Lagoon, according to an official report of the Königsberg archive; Usener takes the name to be dëváitė or perhaps dìdė dëváitė, ‘the great goddess’",
  },
  {
    head: "Bezdùkai",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius ‘the gods who live under the elder’, from which the word barstukken is said to be corrupted, and whom he also counts among the forest gods; Usener suspects the word is only Praetorius’ guess for barzdùkai, or else the bësùks is meant, which is nothing but bësas, ‘the evil one’",
  },
  {
    head: "Bardczukkai",
    pos: "proper noun",
    gloss: "Lithuanian: Praetorius names the Bardczukkai among the gods of luck; Usener compares Bezdùkai and Putscaetum",
  },
  {
    head: "barzdukones",
    pos: "noun",
    gloss: "Lithuanian: special sorcerers who, according to Praetorius, know how to ‘conjure’ the Barzdùkai, the little bearded men, to stay in this or that place",
  },
  {
    head: "barzdà",
    pos: "noun",
    gloss: "Lithuanian word: beard, from which Usener derives the Barzdùkai, the ‘little bearded men’",
  },
  {
    head: "barstaú",
    pos: "verb",
    gloss: "Lithuanian: ‘to pour, scatter grain’, from which Schleicher derived the Barzdùkai; Usener rejects this derivation and takes the name from barzdà, ‘beard’",
  },
  {
    head: "Bildùkai",
    pos: "proper noun",
    gloss: "Lithuanian: poltergeists, singular bildùkas or bildżùkas, ‘the noise-maker’, from bildù bildė́ti, ‘to make a banging noise’",
  },
  {
    head: "bildù",
    pos: "verb",
    gloss: "Lithuanian: bildù bildė́ti, ‘to bang, make a rumbling noise’, the verb behind the Bildùkai, the ‘noise-makers’ or poltergeists",
  },
  {
    head: "Biczbirbins",
    pos: "proper noun",
    gloss: "Lithuanian ‘bee god’ in Praetorius, named among the cattle gods and the house gods; Mannhardt reads Biczu birbius, from bìtė, ‘bee’, and bir̃bti, ‘to hum’; Usener finds bir̃bti, ‘to hum’, unmistakable in the second part, but biczbirbius or biczu birbius, ‘hummer of the bees’, is a combination that is not Lithuanian and cannot be justified linguistically",
  },
  {
    head: "birbius",
    pos: "proper noun",
    gloss: "Lithuanian: ‘hummer’, a god of bees (Usener groups Birbulis and Birbius ‘with the bees’); Mannhardt’s reading Biczu birbius is from bìtė, ‘bee’, and bir̃bti, ‘to hum’",
  },
  {
    head: "birbiks",
    pos: "proper noun",
    gloss: "Lithuanian: Musiũ birbiks, in Brodowski (through Schleicher) ‘Beelzebub Mussu birbiks’, the ‘fly-hummer’, from musẽ, ‘fly’, and birbiù, ‘to hum’; Usener finds the combination of ideas un-Lithuanian and says one could think of a learned rendering of Beelzebub, did the recurrence of such combinations not favour the solution he indicates under Jauczu baubis",
  },
  {
    head: "bir̃bti",
    pos: "verb",
    gloss: "Lithuanian verb: to hum, buzz; the source of the god names Birbulis, Birbius and Birbiks (birbiù, ‘I hum’)",
  },
  {
    head: "Bobelis",
    pos: "proper noun",
    gloss: "Lithuanian: in Brodowski (through Schleicher) ‘Bibcziu Bobelis’, ‘garden god’, which Schleicher did not clarify; Usener notes bobelis recalls Babilos and Bubilos and asks whether bob-, bab-, bub- are mere errors for birb-, with an agent noun Birbelis, ‘hummer’, beside Birbulis",
  },
  {
    head: "Babilos",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, ‘Babilos apum (deus)’, god of bees, whom the Russians call Zosim; Stryikowski has Bubilos as god of honey, Martini Babilas; Usener suggests bob-, bab-, bub- may be a mere error for birb-",
  },
  {
    head: "bérżas",
    pos: "noun",
    gloss: "Lithuanian word: birch, the base of the god name Birzulis",
  },
  {
    head: "birżẽlis",
    pos: "noun",
    gloss: "Lithuanian: a derivative of bérżas, ‘birch’, with ir in the root, cited with bir̃żlis by Usener in discussing the vowel of Birzulis",
  },
  {
    head: "Bentis",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius who ‘brings it about that two or more set out on a journey together’; Usener connects it with beñdras, ‘partner’, and the root bhendh of Gothic bindan, and suggests an agent noun *bindis, ‘the binder, connector’; he elsewhere writes Bindis (handed down as Bentis)",
  },
  {
    head: "Bezlea",
    pos: "proper noun",
    gloss: "Lithuanian goddess in Lasicius, ‘Bezlea dea uespertina’, goddess of the evening; Brückner, following Bender and Mannhardt, suspects a miswriting of b for kr and compares Latvian krêsla, krêsls, krêsliba, ‘evening twilight’",
  },
  {
    head: "Breksta",
    pos: "proper noun",
    gloss: "Lithuanian goddess in Lasicius, ‘Breksta (dea) tenebrarum’, goddess of darkness; presumably brė́kszta, third person singular, ‘day breaks, it dawns’ (Brückner)",
  },
  {
    head: "bùdinu",
    pos: "verb",
    gloss: "Lithuanian: bùdinu, the base of the agent nouns Budintaia and Budintojis, ‘the waker’",
  },
  {
    head: "Czużė",
    pos: "proper noun",
    gloss: "Lithuanian ‘travel god’ in Brodowski (through Schleicher); Schleicher recognised it as a Slavic loanword, compare Russian čužoj, ‘foreign’",
  },
  {
    head: "Datanus",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, ‘Datanus donator est bonorum seu largitor’, giver of goods; from the root dō, Lithuanian dũti, ‘to give’, but the suffix forming the stem is obscure",
  },
  {
    head: "Derfintos",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, ‘Derfintos pacem conciliat’, who brings about peace; Brückner says the name is corrupt, as the un-Lithuanian f shows, and that one has suspected dẽrintojis, ‘conciliator’, behind it",
  },
  {
    head: "Dugnai",
    pos: "proper noun",
    gloss: "Lithuanian goddess in Lasicius, ‘Dugnai dea praeest farinae subactae’, who presides over kneaded flour; Usener asks whether it can be connected with dùgnas, ‘bottom of a vessel or river’",
  },
  {
    head: "dùgnas",
    pos: "noun",
    gloss: "Lithuanian word: bottom of a vessel or river; Usener asks whether the goddess Dugnai is connected with it, and names a Dùgnas among those invoked in making bread",
  },
  {
    head: "Dzidzis",
    pos: "proper noun",
    gloss: "Lithuanian: in Stryikowski ‘Dzidzis Lado, the great god’ (compare dìdis, ‘great’), to whom they celebrate summer festivals; Usener adds in brackets that Lado comes from Slavic Lada, which is not a goddess but a refrain in songs",
  },
  {
    head: "Dìdis",
    pos: "adjective",
    gloss: "Lithuanian word: dìdis, ‘great’, compared with Dzidzis in Stryikowski’s ‘Dzidzis Lado, the great god’",
  },
  {
    head: "ė́ras",
    pos: "noun",
    gloss: "Lithuanian word: lamb, the base of the diminutive ėráitis",
  },
  {
    head: "ėráitis",
    pos: "noun",
    gloss: "Lithuanian word: diminutive of ė́ras, ‘lamb’, dialectally pronounced ėrátis, the base of the god name Ėratìnis; with Karváitė, diminutive of kárvė, ‘cow’, it underlies the Lasicius form Kurvvaiczin Eraiczin",
  },
  {
    head: "Eraiczin",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Kurvvaiczin Eraiczin agnellorum est deus’, god of lambs; Usener thinks it should simply be written Karvaicziu ėraicziu, genitive plural of Karváitė ėráitis, diminutives of kárvė, ‘cow’, and ė́ras, ‘lamb’",
  },
  {
    head: "Ezagulis",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, whom people call at the festival of sausages, Skierstuwes: ‘come with the dead, to eat sausages with us’; Usener reads eżagulys, ‘the one lying on the field boundary’, and says Lasicius makes him identical with Vielona, god of souls",
  },
  {
    head: "eżę",
    pos: "noun",
    gloss: "Lithuanian word: field boundary, as in the snake-charming formula smikszt per eżę, ‘through the field boundary, agri liram’",
  },
  {
    head: "elkas",
    pos: "noun",
    gloss: "Lithuanian word: sacred grove (Bezzenberger), compared with Latvian elks, ‘idol’, in discussing Algis",
  },
  {
    head: "Algis",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, ‘Algis angelus est summorum deorum’, the messenger of the highest gods; Usener takes it to be Latvian elks, ‘idol’ (e and a often alternate at the start of Lithuanian words), and compares lit. elkas, ‘sacred grove’",
  },
  {
    head: "Akmo",
    pos: "proper noun",
    gloss: "Lithuanian: in Rostowski (in Brückner) ‘Akmo saxum grandius’, a larger rock; Rostowski describes stones worshipped as gods, which are evidence of a stone cult",
  },
  {
    head: "akmũ",
    pos: "noun",
    gloss: "Lithuanian word: akmũ means ‘stone’",
  },
  {
    head: "Alabathis",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, ‘Alabathis quem linum pexuri in auxilium uocant’, whom those about to comb flax call on for help",
  },
  {
    head: "Andaj",
    pos: "proper noun",
    gloss: "Name of a god in a 13th-century chronicle (Brückner), with the variants N’naděj and Andij (Russian chronicle); as Wolter conjectures, from ange-dëwe, ‘divine adder’",
  },
  {
    head: "Apidome",
    pos: "proper noun",
    gloss: "Lithuanian god in Lasicius, ‘Apidome mutati domicilii deus’, god of a change of dwelling; Mannhardt takes it as apeidama, ‘she who goes about’, from apeimi, ‘to go about’, which Usener calls inadmissible; perhaps api-dėmė, ‘surroundings’, from api-dėti, ‘to surround’",
  },
  {
    head: "Apeimi",
    pos: "verb",
    gloss: "Lithuanian: apeimi, ‘to go about’, from which Mannhardt takes apeidama in Apidome",
  },
  {
    head: "api-dėti",
    pos: "verb",
    gloss: "Lithuanian: api-dėti, ‘to surround’, from which Usener tentatively derives api-dėmė, ‘surroundings’, for the god name Apidome",
  },
  {
    head: "áudra",
    pos: "noun",
    gloss: "Lithuanian word: storm wind, storm-flood",
  },
  {
    head: "Audros",
    pos: "proper noun",
    gloss: "Lithuanian god of the storm-flood and whirlwind (Lasicius); the genitive singular of áudra, so presumably dë̃vas is to be supplied",
  },
  {
    head: "Atlaibos",
    pos: "proper noun",
    gloss: "Lithuanian: a name only mentioned by Lasicius (L 49)",
  },
  {
    head: "Austheia",
    pos: "proper noun",
    gloss: "Lithuanian goddess in Lasicius, ‘the hummer’ (feminine), goddess of bees, called on especially when they swarm; the name is osztėjà, from õszti, ‘to hum’",
  },
  {
    head: "Áużůlas",
    pos: "noun",
    gloss: "Lithuanian word: oak, personified in songs together with klewẽlis, the maple; the oak was sacred to Perkuns and also itself worshipped as divine: according to Rostowski men sacrificed a hen to an oak, women to a linden tree, ‘for crops and the safety of the household as if to gods’",
  },
  {
    head: "bangà",
    pos: "noun",
    gloss: "Lithuanian word: wave (bangũ is its genitive plural, as in Bangũ dëváitis, ‘wave god’)",
  },
  {
    head: "Bardoayts",
    pos: "proper noun",
    gloss: "Name in the Prussian Kirchenagende, equated there with Castor and Pollux; Usener places it under Gardoaeten, the god of sailors (Praetorius Gardoytis, ‘better Gardoutis’, whom fishermen invoked for luck in fishing), and compares Perdoytus",
  },
  {
    head: "Borsskayto",
    pos: "proper noun",
    gloss: "Prussian: in Simon Grunau the deified priest Brutteno is called ‘Wurschayto abir Borsskayto’; Usener says Grunau invented a god Wurschayto or Borsskayto out of the wurschaiten, the sacrificial priests",
  },
  {
    head: "Brutteno",
    pos: "proper noun",
    gloss: "Prussian: in Simon Grunau the priest Brutteno, who with King Widowuto forms a pair of brothers modelled on Moses and Aaron, both deified after their death; Usener speaks of a swindle of Grunau’s",
  },
  {
    head: "Budraicis",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius the Budraici, ‘that is blacksmiths’, among whom the pig god Krukis is religiously worshipped",
  },
  {
    head: "Ceroklis",
    pos: "proper noun",
    gloss: "Lithuanian god of hospitality, to whom Rostowski (in Brückner) says the foolish common people offered the first mouthfuls of all food and the first draughts of drink; Brückner suspects a derivation from dzert (Lithuanian gérti), ‘to drink’; Usener says Ceroklis helps one to entertain a guest so heartily that guest and host sink under the table",
  },
  {
    head: "Diwerix",
    pos: "proper noun",
    gloss: "Name of a god handed down without any indication of its meaning in the 13th-century chronicle (Brückner), also Diwirix; in itself it could mean dëverìkas, ‘little brother-in-law’, from dëverìs",
  },
  {
    head: "dëverìkas",
    pos: "noun",
    gloss: "Lithuanian word: ‘little brother-in-law’ (from dëverìs), which Usener says Diwerix could mean",
  },
  {
    head: "dëverìs",
    pos: "noun",
    gloss: "Lithuanian word: brother-in-law, the base of dëverìkas",
  },
  {
    head: "dukrýtės",
    pos: "noun, plural",
    gloss: "Lithuanian word: little daughters, as in Sáulės dukrýtės, ‘the daughters of the sun’, which are the stars",
  },
  {
    head: "Däckla",
    pos: "proper noun",
    gloss: "Latvian goddess in Einhorn: she rocked children to sleep when they were born, for that was her office, to rock and tend the little children; Usener thinks of the root dė-, ‘to suckle’, so dêkla would be ‘the nurse’",
  },
  {
    head: "darga",
    pos: "adjective",
    gloss: "Latvian: darga, ‘dear’, in the prayer of Latvian Catholics to Mary, ‘o Maringa darga, o lopu matiet baggata’, ‘O dear Mary, O rich mother of the cattle’",
  },
  {
    head: "dainos",
    pos: "noun, plural",
    gloss: "Lithuanian: dainos, the folk songs; Usener cites Rhesa’s Dainos for common sayings such as ‘Perkúnas griáuja’ (Perkúnas thunders) and the form Zëdeklėlė in the dainos",
  },
  {
    head: "beřti",
    pos: "verb",
    gloss: "Lithuanian verb: beřti, ‘to scatter, strew’ (beriù, ‘I strew’), the second part of Żemberỹs, ‘the earth-strewer’",
  },
  {
    head: "drebė́ti",
    pos: "verb",
    gloss: "Lithuanian verb: to tremble, shake (drebù drebė́ti), in Drebkulỹs",
  },
  {
    head: "*GARDINÁITIS",
    pos: "proper noun",
    gloss: "Lithuanian: a reconstructed god name, ‘keeper of house and yard’, inferred by Mannhardt from Gaddinautis (Praetorius) and Lasicius’ ‘Gardunithis custos agnellorum recens editorum’; uncertain, but if right a diminutive of gardìnis, the adjective of gar̃das, ‘fold, pen’, used as a noun",
  },
  {
    head: "brati",
    pos: "noun",
    gloss: "Old Prussian: brati, ‘brother’, in swais brati, ‘his brother’, Mannhardt’s reading of Grunau’s Szwaybrotto",
  },
  {
    head: "Gyvãtė",
    pos: "noun",
    gloss: "Lithuanian: ‘snake’, the house snake kept and fed as a household god; Lasicius has ‘Giuoitos’, black, fat, four-footed (?) snakes kept like household gods; in Russian Lithuania gyvata (Brückner), derived from gỹvas ‘living’",
  },
  {
    head: "gỹvas",
    pos: "adjective",
    gloss: "Lithuanian word: ‘living’, the base from which gyvãtė ‘snake’ is derived",
  },
  {
    head: "Girýstis",
    pos: "proper noun",
    gloss: "Lithuanian forest god, Silvanus (Girristis in Brodowski, Girstis in Praetorius); from gìrė ‘forest’, the formation matching modern ones in -ýksztis, ‘the one who is in the forest’; Mielcke’s spelling Girýstis is the more correct",
  },
  {
    head: "gìrė",
    pos: "noun",
    gloss: "Lithuanian word: ‘forest’, the base of the god name Girýstis",
  },
  {
    head: "Gondu",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius, a being whom the girls adore and invoke when the young men bring the bride to the bridegroom (‘puellae quoque quendam Gondu adorant et inuocant’); Usener finds Bezzenberger’s view, that it is the opposite of nẽganda, more likely than Brückner’s",
  },
  {
    head: "nẽganda",
    pos: "noun",
    gloss: "Lithuanian word: ‘misfortune, ill luck’ according to Nesselmann, ‘terror’ according to Kurschat; Bezzenberger takes Gondu to be its opposite",
  },
  {
    head: "Krukis",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius, ‘Krukis suum est deus’, the god of swine, religiously worshipped by the Budraici, i.e. the smiths; compare Kiaũliu krùkė",
  },
  {
    head: "Kiaũliu",
    pos: "proper noun",
    gloss: "Lithuanian: Kiaũliu krùkė, ‘the pig god’ in Praetorius, i.e. ‘pig snout’; compare Krukis and Jauczu baubis",
  },
  {
    head: "krùkė",
    pos: "noun",
    gloss: "Lithuanian: the second word of Kiaũliu krùkė, ‘the pig god’, which the German glosses ‘pig snout’",
  },
  {
    head: "Keliũ",
    pos: "proper noun",
    gloss: "Lithuanian: Keliũ dë̃vas, in Stryikowski ‘Kelu diewos’, the travel god; keliũ is the genitive plural of kẽlias ‘way’, so ‘god of the ways’",
  },
  {
    head: "kẽlias",
    pos: "noun",
    gloss: "Lithuanian word: ‘way, road’, the base of Keliũ dë̃vas and Kelukis",
  },
  {
    head: "Kelukis",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 33 ‘Kellukis, who has regard for the roads’, a diminutive of kẽlias ‘way’; Usener asks whether Kelukas is to be read",
  },
  {
    head: "Kaukai",
    pos: "proper noun",
    gloss: "Lithuanian: plural, bearded thumb-sized house goblins with a red patch ‘like a little cap’ on the head, who dwell in barns, storehouses and dwelling houses as luck-bringers and must be given a taste of every dish if one wants to keep them (Lasicius, Praetorius); diminutives Kaukýczei and Kaukùczei",
  },
  {
    head: "Kaukuczones",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 47, special sorcerers who knew how to bind the Kaukai by spell to particular places and stood in great esteem",
  },
  {
    head: "Kołki",
    pos: "proper noun",
    gloss: "Russian: a word that Brückner (Archiv 14, 187) compares with the Kaukai, together with Kołtki",
  },
  {
    head: "Kołtki",
    pos: "proper noun",
    gloss: "Russian: a word that Brückner (Archiv 14, 187) compares with the Kaukai, together with Kołki",
  },
  {
    head: "klewẽlis",
    pos: "proper noun",
    gloss: "Lithuanian: diminutive of klẽvas ‘maple’; the maple is personified in songs and treated as a deity (Mh 137)",
  },
  {
    head: "klẽvas",
    pos: "noun",
    gloss: "Lithuanian word: ‘maple’, the base of klewẽlis",
  },
  {
    head: "Gaddinautis",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 33 another name of Dworgautis, who guards the farmstead and the yard (see Dvargantis)",
  },
  {
    head: "Karvaitis",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 33 ‘a god of the calves’; a derivation from kárvė ‘cow’ denoting descent or origin, or a diminutive",
  },
  {
    head: "Karváitė",
    pos: "proper noun",
    gloss: "Lithuanian: diminutive of kárvė ‘cow’; with ėráitis (diminutive of ė́ras ‘lamb’) it underlies Lasicius’ ‘Kurvvaiczin Eraiczin agnellorum est deus’, which Usener takes to be simply Karvaicziu ėraicziu",
  },
  {
    head: "kárvė",
    pos: "noun",
    gloss: "Lithuanian word: ‘cow’",
  },
  {
    head: "Kurvaiczin",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 47 ‘Kurvvaiczin Eraiczin agnellorum est deus’, a god of lambs; probably to be written Karvaicziu ėraicziu",
  },
  {
    head: "Gabjauja",
    pos: "proper noun",
    gloss: "Lithuanian (Nadrauen): in Praetorius ‘god [rather goddess] of the barns’, still worshipped in Nadrauen in the 17th century; ‘diuitiarum (dea)’ in Brodowski; masculine Gabjaujis ‘deus horreorum’ in Schultz; according to Schleicher the name comes from gabenù ‘fetch, bring’ and gabanà ‘a load’ with an unclear suffix",
  },
  {
    head: "Gabjaugais",
    pos: "proper noun",
    gloss: "Lithuanian: the name of the sacrificial feast that the male members of the household hold for Gabjauja after all the grain has been threshed in the barns, at which a cock is slaughtered (Praetorius 64 f.)",
  },
  {
    head: "gabenù",
    pos: "verb",
    gloss: "Lithuanian verb: ‘I fetch, I bring’, from which Schleicher derives Gabjauja",
  },
  {
    head: "gabanà",
    pos: "noun",
    gloss: "Lithuanian word: ‘a load, an armful’, from which Schleicher derives Gabjauja",
  },
  {
    head: "jáuja",
    pos: "noun",
    gloss: "Lithuanian word: the ‘flax-breaking room’; in Samogitia also a barn with an oven in which the grain is dried in the straw",
  },
  {
    head: "Ganỹklos",
    pos: "proper noun",
    gloss: "Lithuanian: Ganỹklos dë̃vas (transmitted goniglis), the god of the pasture, in Stryikowski; ganỹklos is the genitive singular of ganyklà ‘pasture’",
  },
  {
    head: "ganyklà",
    pos: "noun",
    gloss: "Lithuanian word: ‘pasture’, the base of Ganỹklos dë̃vas",
  },
  {
    head: "ganýti",
    pos: "verb",
    gloss: "Lithuanian verb: ‘to guard’, from which Dvargantis is derived",
  },
  {
    head: "Gardunithis",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 47 ‘Gardunithis custos agnellorum recens editorum’, keeper of newly born lambs; see Gardináitis",
  },
  {
    head: "Gardináitis",
    pos: "proper noun",
    gloss: "Lithuanian: ‘keeper of house and farm’, a form inferred by Mannhardt from Gaddinautis and Lasicius’ Gardunithis; uncertain, but if right a diminutive of gardìnis",
  },
  {
    head: "gardìnis",
    pos: "adjective",
    gloss: "Lithuanian: substantivized adjective of gar̃das ‘fold, pen’, the base of the name Gardináitis",
  },
  {
    head: "gar̃das",
    pos: "noun",
    gloss: "Lithuanian word: ‘fold, pen’ for livestock, the base of gardìnis and Gardináitis",
  },
  {
    head: "Gardoytis",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 28 ‘Gardoytis, better Gardoutis’, to whom in his youth he heard fishermen pray for luck in fishing, in the preparation (salting and drying) and in the sale of fish; Ag has Bardoayts, equated with Castor and Pollux",
  },
  {
    head: "Gotui",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 68 ‘guarding goddess of the young cattle’; perhaps directly the same word as gů́tas ‘herd’",
  },
  {
    head: "Gothai",
    pos: "proper noun",
    gloss: "Lithuanian: Gotha (with the variants Gothai and Gothia), in Praetorius 32 the ‘goddess of increase [of the cattle], to whom the firstlings of the cattle are slaughtered’, still worshipped at the end of the 17th century; not to be separated from Gotui",
  },
  {
    head: "gů́tas",
    pos: "noun",
    gloss: "Lithuanian word: ‘herd’; gů́ta is a herd of small cattle",
  },
  {
    head: "gelbỹs",
    pos: "proper noun",
    gloss: "Lithuanian: ‘helper’, from gélbu gélbėti ‘to help’; gelbỹs dë̃vas, the ‘helping god’, stands by every person as protective spirit (Stryikowski’s ‘Gulbi dewos’)",
  },
  {
    head: "gélbu",
    pos: "verb",
    gloss: "Lithuanian verb: ‘I help’; infinitive gélbėti, the base of gelbỹs ‘helper’",
  },
  {
    head: "gélbėti",
    pos: "verb",
    gloss: "Lithuanian verb: ‘to help’, the base of gelbỹs ‘helper’",
  },
  {
    head: "Gulbi",
    pos: "proper noun",
    gloss: "Lithuanian: in Stryikowski ‘Gulbi dewos’, the protective spirit of every single person; presumably gelbỹs dë̃vas, the ‘helping god’",
  },
  {
    head: "Iszwambraitis",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 26, ‘Iszwambraitis, more correctly Wisztambraitis’, from wiszta ‘hen’ and ambraju ‘I lure’; Usener calls the interpretation arbitrary and thinks Praetorius adapted a swindle of Simon Grunau",
  },
  {
    head: "Iszwambrato",
    pos: "proper noun",
    gloss: "Prussian: the form in which Simon Grunau’s fifth god is named (also Szwaybrotto), which according to Mannhardt is nothing but swais brati ‘his brother’",
  },
  {
    head: "Iwullis",
    pos: "proper noun",
    gloss: "Lithuanian: named by Praetorius 17 among the forest gods; probably jëvùlis, a masculinized diminutive of jëvà ‘bird cherry’",
  },
  {
    head: "jëvùlis",
    pos: "proper noun",
    gloss: "Lithuanian: diminutive of jëvà ‘bird cherry’; the name Iwullis is probably this word, masculinized",
  },
  {
    head: "jëvà",
    pos: "noun",
    gloss: "Lithuanian word: ‘bird cherry’",
  },
  {
    head: "Jagaubis",
    pos: "proper noun",
    gloss: "Lithuanian: in Brodowski the fire god, glossed ugnis szventa ‘holy fire’; no etymology has been found",
  },
  {
    head: "Javìnė",
    pos: "proper noun",
    gloss: "Lithuanian: in Brodowski ‘goddess of grain, Jawinne’; the substantivized feminine of the adjective javìnis, from javas ‘grain kernel’",
  },
  {
    head: "Javas",
    pos: "noun",
    gloss: "Lithuanian word: ‘grain kernel’; javaĩ is ‘grain’; the base of Javìnė",
  },
  {
    head: "kadagỹs",
    pos: "noun",
    gloss: "Lithuanian word: ‘juniper’ (German wacholder), explaining Praetorius’ Kaddig",
  },
  {
    head: "Kirbixtu",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 49 ‘Tratitas kirbixtu deaster est qui scintillas tugurii rescindit’; Usener takes tratitas to go back to trotytojis kib., ‘harmer, destroyer of the sparks’",
  },
  {
    head: "Kibirksztû",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 32 ‘Tartois Kibirksztû, properly a charmer of sparks, a god who resists fire’",
  },
  {
    head: "kibirkszczũ",
    pos: "noun",
    gloss: "Lithuanian: ‘sparks’, in tartojis kibirkszczũ, the ‘charmer of the sparks’",
  },
  {
    head: "kérpė",
    pos: "noun",
    gloss: "Lithuanian word: ‘lichen’ (German Flechtenmoos), the base of Kerpėczus",
  },
  {
    head: "Kirnis",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 47 the god who looks after the cherry trees of a stronghold by a lake, appeased with slaughtered cocks thrown among them and lit candles stuck in them; the special protective god of a district (‘agri Plotelscii’)",
  },
  {
    head: "Klamais",
    pos: "proper noun",
    gloss: "Lithuanian: a god name that Lasicius 49 only mentions (Mh 137)",
  },
  {
    head: "Kremata",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 47 ‘Kremata porcorum et suum est deus’, god of pigs and swine, for whom fires are lit and beer is poured over them",
  },
  {
    head: "Kriksthos",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 48 ‘Kriksthos cruces in tumulis sepultorum custodit’, who guards the crosses on the burial mounds; krìksztas ‘grave cross’",
  },
  {
    head: "krìksztas",
    pos: "noun",
    gloss: "Lithuanian word: ‘grave cross’, personified as a god in Christian times (Krìksztas)",
  },
  {
    head: "Krumìnė",
    pos: "proper noun",
    gloss: "Lithuanian: Krumìnė (dëváitė) pradżũ varpũ, the ‘bush goddess of the beginnings of the ears’, feminine of krumìnis; the reading of Stryikowski’s Kruminie, as Mannhardt had already seen",
  },
  {
    head: "krumìnis",
    pos: "adjective",
    gloss: "Lithuanian: adjective of krúmas ‘bush, shrub’, whence the feminine Krumìnė",
  },
  {
    head: "krúmas",
    pos: "noun",
    gloss: "Lithuanian word: ‘bush, shrub’, the base of Krumìnė",
  },
  {
    head: "Krûmu",
    pos: "proper noun",
    gloss: "Latvian: in Krûmu mâte, ‘bush goddess’ (Mannhardt)",
  },
  {
    head: "Kurkelauk",
    pos: "proper noun",
    gloss: "Prussian place name that, with Kurkelauk, Gurkelauken, Kurkosadel, Kurkenfeld and the villages Korkaw, Kurkau and Kurkowchen, bears witness to the wide spread of the Kurche cult (Voigt)",
  },
  {
    head: "Gurkelauken",
    pos: "proper noun",
    gloss: "Prussian place name that, with Kurkelauk, Gurkelauken, Kurkosadel, Kurkenfeld and the villages Korkaw, Kurkau and Kurkowchen, bears witness to the wide spread of the Kurche cult (Voigt)",
  },
  {
    head: "Kurkosadel",
    pos: "proper noun",
    gloss: "Prussian place name that, with Kurkelauk, Gurkelauken, Kurkosadel, Kurkenfeld and the villages Korkaw, Kurkau and Kurkowchen, bears witness to the wide spread of the Kurche cult (Voigt)",
  },
  {
    head: "Kurkenfeld",
    pos: "proper noun",
    gloss: "Prussian place name that, with Kurkelauk, Gurkelauken, Kurkosadel, Kurkenfeld and the villages Korkaw, Kurkau and Kurkowchen, bears witness to the wide spread of the Kurche cult (Voigt)",
  },
  {
    head: "Korkaw",
    pos: "proper noun",
    gloss: "Prussian village whose name, with Kurkelauk, Gurkelauken, Kurkosadel and Kurkenfeld, bears witness to the wide spread of the Kurche cult (Voigt)",
  },
  {
    head: "Kurkau",
    pos: "proper noun",
    gloss: "Prussian village whose name, with Kurkelauk, Gurkelauken, Kurkosadel and Kurkenfeld, bears witness to the wide spread of the Kurche cult (Voigt)",
  },
  {
    head: "Kurkowchen",
    pos: "proper noun",
    gloss: "Prussian village whose name, with Kurkelauk, Gurkelauken, Kurkosadel and Kurkenfeld, bears witness to the wide spread of the Kurche cult (Voigt)",
  },
  {
    head: "Laimẽlė",
    pos: "proper noun",
    gloss: "Lithuanian: diminutive of Láima, the goddess of luck (Leumele in Praetorius 31, 26), the ‘goddess of birth’ invoked at delivery",
  },
  {
    head: "Lauka",
    pos: "proper noun",
    gloss: "Latvian: in Lauka mâte, goddess of the fields; Usener compares Lithuanian Laúkpatis",
  },
  {
    head: "Lasdona",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 48 ‘Lasdona auellanarum (deus)’, the god of hazelnuts; from lazdà ‘hazel rod’, either feminine lazdona or masculine lazdonas",
  },
  {
    head: "lazdà",
    pos: "noun",
    gloss: "Lithuanian word: ‘hazel rod’, the base of Lasdona",
  },
  {
    head: "Laukosargas",
    pos: "proper noun",
    gloss: "Lithuanian: in the catechism of 1547 ‘quibusdam ob rem frumentariam Laucosargus colitur’; Lauko sargas, the ‘watcher, guardian’ of the field (sárgas, from sérgmi ‘to guard’; laũko genitive of the field)",
  },
  {
    head: "laũko",
    pos: "noun",
    gloss: "Lithuanian: genitive of the word for ‘field’, in Lauko sargas, ‘guardian of the field’",
  },
  {
    head: "jů́sta",
    pos: "noun",
    gloss: "Lithuanian word: ‘girdle’; Laumẽs jů́sta, ‘the Laume’s girdle’, is the rainbow",
  },
  {
    head: "Ligiczus",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 47 the god thought to be author and preserver of concord among people; Praetorius has Lygiejus, ‘a god of concord and of right’; probably lyginczus, the ‘leveller’",
  },
  {
    head: "lýginti",
    pos: "verb",
    gloss: "Lithuanian verb: ‘to make equal’, presumably the base of Ligiczus, the ‘leveller’",
  },
  {
    head: "Lituwanis",
    pos: "proper noun",
    gloss: "Lithuanian: the god of rain in Stryikowski, i.e. lytuvonis, the ‘rain-maker’, from lytùs ‘rain’, formed like karionis ‘warrior’ from kãrias ‘war’",
  },
  {
    head: "lytùs",
    pos: "noun",
    gloss: "Lithuanian word: ‘rain’, the base of Lituwanis",
  },
  {
    head: "karionis",
    pos: "noun",
    gloss: "Lithuanian word: ‘warrior’, from kãrias ‘war’",
  },
  {
    head: "Kãrias",
    pos: "noun",
    gloss: "Lithuanian word: ‘war’",
  },
  {
    head: "Luibegeldas",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 49 the goddesses whom people address with the words ‘Vos deae transmisistis ad nos omnia semina silignea in putamine glandis’; Usener marks the name with a question mark",
  },
  {
    head: "Magila",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 31 f. Magyla, servant of the death goddess Giltinė, ‘as it were the one who stabs or torments someone, the execution’; probably from the Slavic word for grave mound, Russian mogila",
  },
  {
    head: "mogila",
    pos: "noun",
    gloss: "Russian word: ‘grave, grave mound’, from which Lithuanian Magila probably comes",
  },
  {
    head: "Markopeti",
    pos: "proper noun",
    gloss: "Lithuanian: in Praetorius 31 ‘Mar-kopeti and Mar-kopoli (others read Kaupolei)’, gods of the lords and distinguished people, said to rise out of the sea; also named among the luck gods; the name remains obscure",
  },
  {
    head: "marios",
    pos: "noun",
    gloss: "Prussian-Lithuanian: ‘sea’ in Praetorius’ derivation of Marakopullei (‘isz marios kopa’, rise out of the sea)",
  },
  {
    head: "Mějdějn",
    pos: "proper noun",
    gloss: "Lithuanian: a god name, a form of Medeinis, mentioned as a hare god in a chronicle of the 13th century (in Brückner)",
  },
  {
    head: "hasengott",
    pos: "noun",
    gloss: "German: ‘hare god’, a god of hares",
  },
  {
    head: "mẽdis",
    pos: "noun",
    gloss: "Lithuanian word: originally ‘forest’, now ‘tree’; the base of Medeinis, ‘woodman’",
  },
  {
    head: "meschons",
    pos: "noun",
    gloss: "Latvian: meschons or meschans, ‘forest devil’, from meschs ‘forest’",
  },
  {
    head: "Mescha",
    pos: "proper noun",
    gloss: "Latvian: in Meſcha mâte, the forest goddess, whom the Latvian hunter invokes",
  },
  {
    head: "Mė́nů",
    pos: "proper noun",
    gloss: "Lithuanian: ‘moon’ (also Mėnesė̃lis); in old Prussian territory the new moon is still greeted with a solemn bow",
  },
  {
    head: "Musiũ",
    pos: "proper noun",
    gloss: "Lithuanian: Musiũ birbiks, in Brodowski ‘Beelzebub Mussu birbiks’, the ‘fly buzzer’, from musẽ ‘fly’ and birbiù ‘to hum’",
  },
  {
    head: "Namiszki",
    pos: "proper noun",
    gloss: "Lithuanian: namiszki dievai, collectively ‘house gods’ (Praetorius 26), ‘those in the house’, from nãmas ‘house’",
  },
  {
    head: "nãmas",
    pos: "noun",
    gloss: "Lithuanian word: ‘house’ (East Lithuanian numas), the base of Namiszki",
  },
  {
    head: "Numeias",
    pos: "proper noun",
    gloss: "Latin transcription in Lasicius 49: ‘Numeias uocant domesticos (deos), ut est Ublanicza deus’, the household gods",
  },
  {
    head: "numiejis",
    pos: "proper noun",
    gloss: "Lithuanian: the form attested by Leskien (Bild. d. nom. 342) behind Lasicius’ Numeias, ‘domestic gods’, from numas ‘house’",
  },
  {
    head: "Occopirnus",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius’ source M, ‘Occopirnum deum caeli et terrae’ invoked at the harvest sacrifice; Occopirmus in Ag, equated with Saturnus; Praetorius derives it perhaps from oukis ‘house’ and pieriu ‘I keep’, i.e. ‘house keeper’; wholly enigmatic",
  },
  {
    head: "Oukis",
    pos: "noun",
    gloss: "Lithuanian word: ‘house’, in Praetorius’ derivation of Occopirnus",
  },
  {
    head: "Orthus",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 47 ‘Orthus lacus est piscosus, quem colunt’, a lake rich in fish that they worship",
  },
  {
    head: "õszti",
    pos: "verb",
    gloss: "Lithuanian verb: ‘to hum, to buzz’, from which osztėjà (Austheia, the bee goddess) is derived",
  },
  {
    head: "Gabie",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 51 invoked when the grain kernels not yet fully ripened on the stalk are dried at the fire; Usener marks the name with a question mark",
  },
  {
    head: "Gabwartus",
    pos: "proper noun",
    gloss: "Lithuanian: ‘Gabwartus and Gabartus’ (Gabartai in Praetorius 26), called a god of blessing by Praetorius 30, ‘fire watcher’ according to Mannhardt, whose remarks and supposed root gab ‘burn’ Usener calls incorrect",
  },
  {
    head: "Guboi",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 48 ‘Guboi ac Twerticos (peculiares dei agri) Sarakowskii’, special gods of the field of the Sarakowski",
  },
  {
    head: "gurklo",
    pos: "noun",
    gloss: "Prussian word: ‘throat’, from which Praetorius derives the name Gurcho",
  },
  {
    head: "Kaukarius",
    pos: "proper noun",
    gloss: "Lithuanian: in Brodowski ‘mountain god’, from kaukarà ‘mountain, hill’, properly ‘the one belonging to the mountain’; Praetorius names Kaukarei among the house gods, probably confusing them with the Kaukýczei, with whom Kaukarius has nothing to do",
  },
  {
    head: "kaukarà",
    pos: "noun",
    gloss: "Lithuanian word: ‘mountain, hill’, the base of Kaukarius",
  },
  {
    head: "Lado",
    pos: "proper noun",
    gloss: "Slavic: in Stryikowski ‘Dzidzis Lado, the great god, to whom they hold summer feasts’; Lado comes from Slavic Lada",
  },
  {
    head: "Lada",
    pos: "proper noun",
    gloss: "Slavic: according to Krek and Brückner not a goddess, as was formerly assumed, but a refrain in songs; the source of Lado",
  },
  {
    head: "mâjas",
    pos: "noun",
    gloss: "Latvian word: ‘homestead’, in Mâjas kungs, ‘lord of the homestead’, the protective god of the farmstead",
  },
  {
    head: "Kapu",
    pos: "proper noun",
    gloss: "Latvian: in Kapu mâte, ‘grave goddess’, invoked together with Wella mâte like Semmes mâte (Mannhardt)",
  },
  {
    head: "Jâńa",
    pos: "proper noun",
    gloss: "Latvian: in Jâńa mâte, the personification of St John’s day (Mannhardt)",
  },
  {
    head: "Jurasmaat",
    pos: "proper noun",
    gloss: "Latvian: ‘sea goddess’ (Jûras mâte), invoked by the fishermen (Einhorn 618, 584)",
  },
  {
    head: "Kurra",
    pos: "proper noun",
    gloss: "Latvian: in Kurra mâte, ‘war goddess’ (Mannhardt), that is Kaŕa mâte",
  },
  {
    head: "Leeton",
    pos: "proper noun",
    gloss: "Latvian: in Einhorn 644, the nightmare that rides horses so that they become weak and tired; Ullmann’s Latvian dictionary gives leetõns and leetuwens ‘nightmare’, and Usener explains leetons as a contraction of leetuwens",
  },
  {
    head: "Lůpa",
    pos: "proper noun",
    gloss: "Latvian: in Lůpa mâte, ‘cattle goddess’, from lůps ‘livestock’; the Lopemaat of Einhorn",
  },
  {
    head: "lůps",
    pos: "noun",
    gloss: "Latvian word: ‘livestock’ (hausvieh), the base of Lůpa mâte",
  },
  {
    head: "Maringa",
    pos: "proper noun",
    gloss: "Latvian: ‘Mary’, in the prayer ‘o Maringa darga, o lopu matiet baggata’, ‘o dear Mary, o rich mother of the cattle’, in which the Catholic Latvians mixed the Virgin with Lopemaat (Einhorn 617)",
  },
  {
    head: "Mâŕas",
    pos: "proper noun",
    gloss: "Latvian: in Mâŕas mâte, the personification of St Mary’s day",
  },
  {
    head: "Moschel",
    pos: "proper noun",
    gloss: "Latvian: in a missionary report ‘Moschel uaccarum (deum uocant)’, the cow god (Mh 166)",
  },
  {
    head: "griáuja",
    pos: "verb",
    gloss: "Lithuanian verb form: ‘thunders’, in the saying Perkúnas griáuja, ‘Perkúnas thunders’ (Rhesa)",
  },
  {
    head: "Matergabia",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius 49 the goddess to whom a woman offers the first cake taken from the kneading trough, marked with the finger and baked in the oven, which afterwards only the head of the household or his wife eats; a hearth deity, marked with a question mark by Usener",
  },
  {
    head: "gauti",
    pos: "verb",
    gloss: "Lithuanian verb: ‘to get, to receive’, from which Praetorius derives the second part of Waisgautis; Usener finds the stem formation unclear if it belongs to gáuti",
  },
  {
    head: "gérti",
    pos: "verb",
    gloss: "Lithuanian verb: ‘to carouse’ (zechen); Brückner derives Ceroklis from dzert, Lithuanian gérti",
  },
  {
    head: "naděj",
    pos: "noun",
    gloss: "Slavic: the form in N’naděj, a variant of the god name Andaj in a chronicle of the 13th century (Brückner)",
  },
  {
    head: "Ilgi",
    pos: "proper noun",
    gloss: "Lithuanian: the name of the great sacrifice offered to Żemininkas on All Souls’ Day (2 November), described by Lasicius",
  },
  {
    head: "kublanicza",
    pos: "proper noun",
    gloss: "Lithuanian: Mannhardt’s conjecture for Lasicius’ Ublanicza, i.e. kublaniczos dë̃vas, ‘god of the vessel chamber’",
  },
  {
    head: "Perkúnas",
    pos: "proper noun",
    gloss: "Lithuanian thunder god: the catechism of 1547 has ‘sunt qui Percuno uota faciant’, Malecki ‘Pargnum deum tonitruum ac tempestatum’, and Lasicius says the farmer addresses the thunder god bareheaded when it thunders; Rostowski says a perpetual fire was kept for him in the woods, and the oak was holy to him; Usener calls the figure ancient (Indic Parjányas, Old Norse Fjǫrgynn, Slavic Perun) and hence simply ‘the god’ (dë̃vas or deiváitis), the one real god of popular belief; in Latvian songs he woos the Sun’s daughter",
  },
  {
    head: "Perkuna",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Perkuna tete’, mother of lightning and thunder, who takes the tired, dusty Sun into her bath and sends her out washed and bright the next day",
  },
  {
    head: "Perkune",
    pos: "proper noun",
    gloss: "Prussian: a lake ‘Perkune dictus’ in a charter of 1374 (Voigt), given by Usener among the place-name evidence for the worship of Perkúnas",
  },
  {
    head: "Perkuiken",
    pos: "proper noun",
    gloss: "Prussian village name, cited by Usener as testimony to the widespread worship of Perkúnas (Perkuiken, that is Perkunsdorf, Perkunischken, Perkunlauken)",
  },
  {
    head: "Pikùlas",
    pos: "proper noun",
    gloss: "Lithuanian and Prussian god; the Prussian Agenda of 1530 explains Pikuls (Pikullos, Pecols) by Pluto; Usener reads the name as ‘the evil one’ (pìktas), and says that in Prussian pikulls is ‘devil’ and ‘hell’; for the Lithuanians of the 17th century he stood close to Perkúnas (Praetorius), because, in Usener’s view, Perkúnas as the one real god of popular belief had to become the evil one, Satan himself, after the introduction of Christianity",
  },
  {
    head: "pìktas",
    pos: "adjective",
    gloss: "Lithuanian word: evil; Usener takes Pikùlas to mean ‘the evil one’ from it",
  },
  {
    head: "pikulls",
    pos: "noun",
    gloss: "Old Prussian word: devil (cf. Praetorius) and hell, compared by Usener with Pikùlas",
  },
  {
    head: "peklo",
    pos: "noun",
    gloss: "Slavic word: hell; Usener thinks Prussian pikulls may be borrowed from it",
  },
  {
    head: "Pocols",
    pos: "proper noun",
    gloss: "Old Prussian god named in the Agenda of 1530 as Pocols; the Agenda equates Pecols with Pluto and Pocols with the Furies",
  },
  {
    head: "Pocclum",
    pos: "proper noun",
    gloss: "Old Prussian: in Malecki ‘Pocclum deum inferni ac tenebrarum’, god of the underworld and of darkness; Usener thinks Pocclus is a corruption of Pikùlas, like much in Malecki",
  },
  {
    head: "Poccollus",
    pos: "proper noun",
    gloss: "Old Prussian: in Malecki ‘Poccollum deum aeriorum spirituum’, god of the airy spirits; Usener says Poccollus or Pakollus is secured by many place names such as Pokolln or Pakuln, Pachollen, Pokellen, Pakullen",
  },
  {
    head: "Potrympus",
    pos: "proper noun",
    gloss: "Old Prussian god of rivers and springs (Malecki: ‘Potrympum deum fluuiorum ac fontium’), invoked in wax-pouring divination; Praetorius derives Patrymbus from the word padrymbu, spring, and says snakes were sacred to him; Usener sees in him the god of moisture and of reviving vegetation, second of Simon Grunau’s Prussian triad, whose second half of the name remains dark",
  },
  {
    head: "Padrymbo",
    pos: "proper noun",
    gloss: "Prussian: Praetorius says the Nadrauers venerate Gurcho or Padrymbo under the name Gabjauja",
  },
  {
    head: "padrymbu",
    pos: "noun",
    gloss: "Prussian word that Praetorius says is used of the season of the year when the earth opens and takes up moisture, and so becomes green and fruitful; he derives Patrymbus from it",
  },
  {
    head: "Potrimpen",
    pos: "proper noun",
    gloss: "Place near Heydekrug in which, Usener reports on Archivrath Joachim’s communication, the memory of the god Potrympus is still alive",
  },
  {
    head: "Potrempchen",
    pos: "proper noun",
    gloss: "Place near Insterburg in which, Usener reports on Archivrath Joachim’s communication, the memory of the god Potrympus is still alive",
  },
  {
    head: "Pergubrius",
    pos: "proper noun",
    gloss: "Prussian: Praetorius calls him a god of field work, and Malecki gives ‘Pergrubrium deum ueris’, a god of spring, with the sacrifice made to him on St George’s day (23 April); Usener calls the word dark",
  },
  {
    head: "perguberu",
    pos: "verb",
    gloss: "Prussian word that Praetorius says means ‘to want to work through’, from which he explains the name Pergubrius",
  },
  {
    head: "Pizius",
    pos: "proper noun",
    gloss: "Lithuanian god: in Lasicius the young men sacrifice to him when they bring home the bride; Usener derives the name from pisù, pìsti, as agent noun, ‘fututor’, and rejects the idea that Lasicius made it up, pointing to analogies even in classical antiquity",
  },
  {
    head: "pesnis",
    pos: "noun",
    gloss: "Latin form given by Usener as the older form from which penis comes (Greek πέος from *πέσος), in explaining the name Pizius",
  },
  {
    head: "Polengabia",
    pos: "proper noun",
    gloss: "Lithuanian goddess: in Lasicius ‘Polengabia diua est, cui foci lucentis administratio creditur’, the goddess entrusted with the care of the burning hearth; Usener seeks in the first part pelẽnė, ‘hearth’",
  },
  {
    head: "pelẽnė",
    pos: "noun",
    gloss: "Lithuanian word: hearth, fireplace; in Aspelenie and Polengabia",
  },
  {
    head: "Ponyke",
    pos: "proper noun",
    gloss: "Prussian-Lithuanian name under which fire was worshipped (Praetorius: ‘szwenta ponyke’, the holy mistress); women invoked her when banking the fire in the evening, and the bride at her farewell addresses the ‘holy little fire’; Usener says it is ponìkė, ‘mistress’",
  },
  {
    head: "szventa",
    pos: "adjective",
    gloss: "Lithuanian word: holy, as in Ugnìs szventà, ‘holy fire’, and szventa Ponyke, ‘the holy mistress’",
  },
  {
    head: "ugnis",
    pos: "noun",
    gloss: "Lithuanian word: fire; Ugnìs szventà, ‘holy fire’, is the hearth fire, holy to the Lithuanians as to the Greeks and Italians",
  },
  {
    head: "Ugguns",
    pos: "proper noun",
    gloss: "Latvian: Ugguns mâte, fire goddess (Mannhardt)",
  },
  {
    head: "Prigirstitis",
    pos: "proper noun",
    gloss: "Lithuanian god: in Lasicius he is thought to hear murmuring, so people are told to murmur low lest he hear a shout; Usener explains the name from prigirdżù, ‘to be able to hear’, and reads Prigirstis, an abstract in -ti- meaning ‘the ability to hear’, which he counts among the few spiritual notions deified",
  },
  {
    head: "prigirdżù",
    pos: "verb",
    gloss: "Lithuanian word: to be able to hear, to have hearing; Usener derives Prigirstitis from it",
  },
  {
    head: "Prakórimas",
    pos: "proper noun",
    gloss: "Lithuanian: in Stryikowski ‘Prokorimos’, god of honey-gathering; Usener reads it as Prakórimas, ‘breaking out of the honey’",
  },
  {
    head: "Puszáitis",
    pos: "proper noun",
    gloss: "Lithuanian god of sacred trees and groves, who is believed to dwell under the elder tree; Malecki has ‘Putscaetum’, Praetorius lists him among the earth gods and says no tree may be cut in a wood on the Samogitian border in honour of Puscaito; Usener reads the name as from puszìs, ‘spruce’, with the suffix -áitis",
  },
  {
    head: "Parstukai",
    pos: "proper noun",
    gloss: "Lithuanian: in the Lithuanian-Polish intermedium published by Brückner (A 13, 212 ff.) they are in the retinue of Puschaytis; Malecki has the Barstuccae (see Barzdùkai)",
  },
  {
    head: "pūsczià",
    pos: "noun",
    gloss: "Lithuanian word: wasteland; Praetorius wrongly ties the name Puszáitis to it",
  },
  {
    head: "puczù",
    pos: "verb",
    gloss: "Lithuanian word: to blow, as in Bangputỹs, ‘wave-blower’",
  },
  {
    head: "putis",
    pos: "noun",
    gloss: "Lithuanian word: little chicken; Usener says it is foreign to Lithuanian",
  },
  {
    head: "Swieczpuńcscynnis",
    pos: "proper noun",
    gloss: "Lithuanian: in Stryikowski ‘Swieczpuńcscynnis dewos’, god of the poultry of house and field; the form szvents Puczinis, from putis, ‘chicken’, was conjectured, but Usener says putis is foreign to Lithuanian and suggests szveñts pauksztìnis dë̃vas instead",
  },
  {
    head: "pauksztìnis",
    pos: "adjective",
    gloss: "Lithuanian word: of birds, adjective to paũksztis, ‘bird’; Usener’s conjecture for Stryikowski’s Swieczpuńcscynnis",
  },
  {
    head: "paũksztis",
    pos: "noun",
    gloss: "Lithuanian word: bird",
  },
  {
    head: "Pesseias",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Pesseias inter pullos omnis generis recens natos post focum latet’, one who lurks behind the hearth among newly hatched chicks of every kind; Usener thinks perhaps perẽjas, ‘the brooder’",
  },
  {
    head: "Pilwitus",
    pos: "proper noun",
    gloss: "Lithuanian and Prussian god of riches: Malecki’s ‘Piluitum deum diuitiarum’, Piluuytus in the Agenda, there equated with Ceres; Praetorius says the Pilwitten were like the Kaukuczus; Usener thinks the name, like German pilwiz and bilwiz, is probably a West Slavic borrowing, since a Lithuanian formation from pìlnas, ‘full’, would be pilnintas, ‘the very full’",
  },
  {
    head: "pìlnas",
    pos: "adjective",
    gloss: "Lithuanian word: full; Usener says a Lithuanian formation from it would be pilnintas, ‘the very full’, and therefore regards Pilwit as a West Slavic borrowing",
  },
  {
    head: "pardũti",
    pos: "verb",
    gloss: "Lithuanian word: to sell; Pardů́tojis is its agent noun",
  },
  {
    head: "Perdoytus",
    pos: "proper noun",
    gloss: "Prussian god: Praetorius calls him god of merchants, from ‘perdout’, to sell; Usener reads Pardů́tojis, the agent noun of pardũti, and asks whether Perdoytus and his meaning were made up by Praetorius for the sake of the etymology",
  },
  {
    head: "Skalsà",
    pos: "proper noun",
    gloss: "Lithuanian goddess of sufficient blessing (Praetorius), ‘as it were Cornucopiae’ (so Brodowski, in Schleicher); loaves are baked in her honour from the first threshed grain and part is kept in the storeroom; Usener says it is the plain common word for ‘abundance’, the Lithuanian Εὐπορία, Annona",
  },
  {
    head: "smikszen",
    pos: "interjection",
    gloss: "Lithuanian: smikszt, in the formulas used in snake charming (‘smikszt per eżę’, through the field-baulk); Usener quotes Bezzenberger that it is the present interjection szmýkszt, which pictures a gliding and is also used of the gliding of a snake",
  },
  {
    head: "Sutvaras",
    pos: "proper noun",
    gloss: "Lithuanian: in Stryikowski ‘Sotwaros’, god of every kind of cattle; Usener rejects Mannhardt’s reading as sùtvaras, ‘creator’, since such agent nouns are not usual, and asks whether the name belongs instead to tveriù, ‘to fence in’, tvorà, ‘fence’",
  },
  {
    head: "tveriù",
    pos: "verb",
    gloss: "Lithuanian word: to fence in; cf. tvorà, ‘fence’; Usener asks whether Sutvaras belongs to it",
  },
  {
    head: "Szeimės",
    pos: "proper noun",
    gloss: "Lithuanian: Szeimės dë̃vas, ‘god of the household’ (Stryikowski’s ‘Seimi dewos’), under whom the house servants stand",
  },
  {
    head: "szeimė",
    pos: "noun",
    gloss: "Lithuanian word: household; the base word of today’s szeimýna, ‘house servants’",
  },
  {
    head: "Szericzius",
    pos: "proper noun",
    gloss: "Lithuanian: ‘god of the herdsmen who feed the cattle’ (Praetorius); Lasicius has Siriczus; Usener reads szeriñczius, ‘feeder’, from szeriù szérti, ‘to feed’",
  },
  {
    head: "szeriù",
    pos: "verb",
    gloss: "Lithuanian word: to feed; Szericzius is the ‘feeder’",
  },
  {
    head: "Tawal",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Tawals deus auctor facultatum’, god of talents and abilities; Usener asks whether the name belongs to gãtãvas, ‘ready’",
  },
  {
    head: "Tartois",
    pos: "proper noun",
    gloss: "Lithuanian: Praetorius’ ‘Tartois Kibirksztû’, properly a charmer of the sparks, a god who resists fire; Usener reads tartojis kibirkszczũ, ‘speaker over the sparks’, and says Lasicius’ ‘Tratitas kirbixtu’ goes back to trotytojis, ‘harmer, destroyer of the sparks’",
  },
  {
    head: "tariù",
    pos: "verb",
    gloss: "Lithuanian word: to say; Tartojis is a ‘speaker’ from it",
  },
  {
    head: "trõtyju",
    pos: "verb",
    gloss: "Lithuanian word: to harm in body and life; Usener derives Lasicius’ Tratitas from trotytojis, ‘destroyer of the sparks’",
  },
  {
    head: "Tiklys",
    pos: "proper noun",
    gloss: "Lithuanian: ‘a god Tiklis’ whom people honour that the grain may prosper (Praetorius, Lasicius); Usener takes it as agent noun to tinkù tìkti, ‘to be fit’, użtìkti, ‘to thrive’, so ‘he who lets it thrive’",
  },
  {
    head: "Teljawelik",
    pos: "proper noun",
    gloss: "Lithuanian: in the Russian version of Malalas of 1261 (Wolter), ‘he who forged the sun for him (Perkun?), as it shines on earth, and who set the sun in the sky’; Teljawelja in another redaction (Brückner); Usener says how the name is to be explained remains dark",
  },
  {
    head: "Upìnis",
    pos: "proper noun",
    gloss: "Lithuanian: Upìnis dë̃vas, ‘god who has the rivers under his power’ (Stryikowski’s ‘Upinnis dewos’), adjective to ùpė, ‘river’",
  },
  {
    head: "Waisgautis",
    pos: "proper noun",
    gloss: "Lithuanian god of fruitfulness, honoured by men and women with a slaughtered lamb or cock (Praetorius); Lasicius has Waizganthos with a detailed description of the offering at the beginning of November for the blessing of the flax crop; Usener finds vaisà, ‘fruitfulness’, in the first part, while the second is unclear",
  },
  {
    head: "Warpulis",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Warpulis sonitum ante et post tonitru in aere facit’, a god who makes the noise in the air before and after thunder; Usener takes it as diminutive of var̃pas, ‘bell’",
  },
  {
    head: "varszkė̃",
    pos: "noun",
    gloss: "Lithuanian word: sour or thick milk; Usener derives Warszkaitis from it",
  },
  {
    head: "Wurszkaitis",
    pos: "proper noun",
    gloss: "Lithuanian: Praetorius’ ‘god of milk dishes’, for whom cakes were baked only over a linden-wood fire (after Bretkius); Usener says the god must be read Warszkaitis, from varszkė̃, ‘sour milk’, but that Praetorius and Bretkun depend on Simon Grunau, so the god is to be struck out",
  },
  {
    head: "Wurschayto",
    pos: "proper noun",
    gloss: "Prussian: Simon Grunau’s invented god ‘Wurschayto abir Borsskayto’, the deified priest Brutteno, made, says Usener, out of the wurschaiten, the sacrificial priests (Perlbach on Grunau 1, 79)",
  },
  {
    head: "Widowuto",
    pos: "proper noun",
    gloss: "Prussian: the king whom Simon Grunau, after the pattern of Moses and Aaron, sets with the priest Brutteno at the start of his history, both to be deified after death; Widowuto becomes Szwaybrotto, which Mannhardt reads as swais brati, ‘his brother’",
  },
  {
    head: "swais",
    pos: "adjective",
    gloss: "Prussian word: his; swais brati is ‘his brother’, which Mannhardt (in Perlbach) sees in Grunau’s Szwaybrotto",
  },
  {
    head: "Zallus",
    pos: "proper noun",
    gloss: "Lithuanian: ‘a god of feud’ (Praetorius), unexplained in spite of Mannhardt; Usener compares Salaus and asks whether Praetorius misunderstood żala",
  },
  {
    head: "żala",
    pos: "noun",
    gloss: "Nadravian word, according to Praetorius: feud, quarrel; the dictionaries give only ‘harm, grief’, and Usener asks whether Praetorius confused it with żalnà, ‘soldiery’, żalnė̃rius, ‘soldier’",
  },
  {
    head: "Salaus",
    pos: "proper noun",
    gloss: "Lithuanian: only named by Lasicius; Mannhardt tentatively links it with Zallus, which is just as obscure",
  },
  {
    head: "Zella",
    pos: "proper noun",
    gloss: "Latvian: Zella mâte, goddess of ways and of travelling (Mannhardt)",
  },
  {
    head: "Zerůklis",
    pos: "proper noun",
    gloss: "Latvian: ‘he in whom hope is placed’, invoked for the thriving of the crop and the cattle (Mannhardt 165); a mission report has ‘Cereklicing’, god of fields and grain, which Mannhardt reads as Zerůklischinsch, a diminutive; Usener compares Ceroklis",
  },
  {
    head: "Zemeluks",
    pos: "proper noun",
    gloss: "Lithuanian: Praetorius’ ‘Ziameluks’, lord or god of the earth and of those buried in it, also Zemeluksztis among the earth gods; with the feminine dative ‘Zamoluksei’, earth goddess, whom the dead must serve; Usener takes the name as a double diminutive of żẽmė, ‘earth’",
  },
  {
    head: "żemininkas",
    pos: "proper noun",
    gloss: "Lithuanian: Stryikowski’s ‘Zemiennik’, earth god, and in Lasicius the god to whom the great offering at All Souls’ Day (2 November), called Ilgi, is made; Usener says it may also be żeminìkas, ‘he who is connected with the earth’",
  },
  {
    head: "żemyna",
    pos: "proper noun",
    gloss: "Lithuanian: ‘terrestris (dea)’ in Lasicius, the earth goddess, with the diminutive Żemynėlė; Praetorius calls her Żempatis’ sister; her idea and cult widened to that of a goddess of blessing for field and house; the żemynelauti offering to her precedes the drinking at all sacrificial feasts, and she is offered to at baptism and in the cult of the dead",
  },
  {
    head: "żemynelauti",
    pos: "verb",
    gloss: "Lithuanian word: the offering to Żemyna that at all sacrificial feasts comes before the drinking (Praetorius)",
  },
  {
    head: "Żemberỹs",
    pos: "proper noun",
    gloss: "Lithuanian: ‘earth-strewer’, Brodowski’s ‘Pluto Sambarys’, from żẽmė, ‘earth’, and beriù, beřti, ‘to strew’; the god called on at ploughing and sowing",
  },
  {
    head: "żẽmas",
    pos: "adjective",
    gloss: "Lithuanian word: low",
  },
  {
    head: "żemáitis",
    pos: "noun",
    gloss: "Lithuanian word: Samogitian, ‘lowlander’, from żẽmas, ‘low’, with the suffix -áitis for descent or origin",
  },
  {
    head: "żemonys",
    pos: "noun",
    gloss: "Lithuanian word: farmer, countryman; Usener reads Simonaitem as żemonaitis, a diminutive of it",
  },
  {
    head: "Simonaitem",
    pos: "proper noun",
    gloss: "Lithuanian name in the Latin accusative: in Lasicius ‘Simonaitem (gens nobilis) Mikutiana (peculiarem deum colit)’, the god peculiar to a noble family; Usener reads żemonaitis, a diminutive of żemonys, ‘countryman’, or a mark of origin",
  },
  {
    head: "Sidzium",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Sidzium Michelouiciana (gens nobilis ut deum peculiarem colit)’, a noble family’s god; Usener suggests Żydżus, ‘the bloomer’, or Żëdżus, ‘former’",
  },
  {
    head: "Żëdeklė",
    pos: "proper noun",
    gloss: "Lithuanian goddess: in the dainos Zëdeklėlė, ‘the blooming one’, goddess of blossom, nomen agentis to żýdziu żyděti, ‘to bloom’, in its vowels leaning on żẽdas, ‘blossom’; Brodowski’s ziedkele is a corruption of it",
  },
  {
    head: "żýdziu",
    pos: "verb",
    gloss: "Lithuanian word: to bloom (żýdziu żyděti), from which Żëdeklė, ‘the blooming one’, comes",
  },
  {
    head: "żẽdas",
    pos: "noun",
    gloss: "Lithuanian word: blossom, on which the vowel of Żëdeklė leans",
  },
  {
    head: "żelus",
    pos: "proper noun",
    gloss: "Lithuanian: ‘Źelus’, honoured that the grass may grow well (Praetorius); Usener takes it as the East Lithuanian participle of żelù, ‘to grow green’, so ‘the greening one’; the god who lets the meadows grow green",
  },
  {
    head: "żaliukěli",
    pos: "noun",
    gloss: "Lithuanian word: ‘little greens’, a diminutive in which the suffixes stand in the reverse order to those in Zemeluks",
  },
  {
    head: "Żevoruna",
    pos: "proper noun",
    gloss: "Lithuanian: ‘the bitch’, named as a Lithuanian goddess in the Russian version of Malalas (Wolter); Wolter’s uncertain guesses link it to Żvėrìnė, the evening star, or to Żiůruna from żioróti, ‘to shine’",
  },
  {
    head: "Żvėrìnė",
    pos: "proper noun",
    gloss: "Lithuanian: the evening star (after Nesselmann, because the wolf goes out at its appearance), to which Wolter says Żvoruna ‘strikingly’ recalls",
  },
  {
    head: "żioróti",
    pos: "verb",
    gloss: "Lithuanian word: to shine radiantly, from which Wolter would derive Żiůruna",
  },
  {
    head: "Saulẽlė",
    pos: "proper noun",
    gloss: "Lithuanian: ‘sun’, diminutives (Saulẽlė, Saulùżė, Saulỹtė) of sáulė, ‘sun’",
  },
  {
    head: "sáulės",
    pos: "noun",
    gloss: "Lithuanian: genitive of sáulė, ‘sun’; Sáulės dukrýtės, ‘the daughters of the sun’, are the stars",
  },
  {
    head: "Wakarinė",
    pos: "proper noun",
    gloss: "Lithuanian: the evening star, from vãkaras, ‘evening’",
  },
  {
    head: "vãkaras",
    pos: "noun",
    gloss: "Lithuanian word: evening; Wakarinė is the evening star, and Laumiũ vákars is the ‘Laume evening’ (Thursday evening)",
  },
  {
    head: "Vielona",
    pos: "proper noun",
    gloss: "Lithuanian god of souls: in Lasicius ‘Vielona deus animarum’, to whom an offering is made when the dead are fed, with fried cakes cut a little at four opposite places, called ‘Vielonia pemixlos’, cakes pleasing to Vėlonis; Lasicius shows him to be the same as Ezagulis; Usener derives him from vė̃lės, hence Vėlonis, compare Latvian Wella mâte",
  },
  {
    head: "Vė̃lės",
    pos: "proper noun",
    gloss: "Lithuanian: in Samogitia the ghostly figures of the dead, also any ghostly beings like the laũmės; at Pilkallen it was said that vė̃lės come to exchange the child while the woman in childbed sleeps without light (Kurschat, Brückner); Usener leaves open whether they have one origin with the South Slavic Wilen",
  },
  {
    head: "Wile",
    pos: "proper noun",
    gloss: "South Slavic Wilen, the nymphs of forests, mountains and lakes; Usener leaves open whether they are of one origin with the ghostly Lithuanian Vẽlės",
  },
  {
    head: "Wella",
    pos: "proper noun",
    gloss: "Latvian: Wella mâte, goddess of the souls, of the departed (Mannhardt), invoked with Kapu mâte; Usener compares Lithuanian Vielona",
  },
  {
    head: "Pilkall",
    pos: "proper noun",
    gloss: "Place called Pilkallen, where it was said that vė̃lės come to exchange the child while the woman in childbed sleeps without light (Kurschat, Brückner)",
  },
  {
    head: "Vetustis",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Vetustis (deus peculiaris agri) Retowskii’, the special god of the Retowski field; Mannhardt takes it as Vetuszis, ‘the old one’",
  },
  {
    head: "Retowskii",
    pos: "proper noun",
    gloss: "Latin genitive of Retowski: in Lasicius ‘Vetustis (deus peculiaris agri) Retowskii’, Vetustis is the special god of the Retowski field",
  },
  {
    head: "Vilkas",
    pos: "noun",
    gloss: "Lithuanian word: wolf; the Latvians offered a goat to the wolves at a crossroads in December, at about Christmas, so that it would not harm their cattle (Einhorn)",
  },
  {
    head: "Valgìnas",
    pos: "proper noun",
    gloss: "Lithuanian god who sees to the feeding of the livestock, ‘the feeder’; Usener lists Valgina among adjectival formations that denote belonging",
  },
  {
    head: "valginu",
    pos: "verb",
    gloss: "Lithuanian word: to give to eat, to feed; Nesselmann lists it but Kurschat (under walgydinù) denies it, and Usener says Mannhardt’s ‘feeder’ for Walgina is false",
  },
  {
    head: "Szlotrazys",
    pos: "proper noun",
    gloss: "Lithuanian: Praetorius’ ‘god who handles the besoms while they still keep their perfect leaves’, used in the bath, with Lasicius’ Szlotrazis; Usener reads szlů́trażis, ‘besom stump’, and notes that whipping with a leafy birch rod belongs to the bath, which was highly valued",
  },
  {
    head: "Szulinỹs",
    pos: "proper noun",
    gloss: "Lithuanian: ‘he who presides over the well’ (Praetorius’ ‘Szullinnis’), in whose care the well was placed; szulinỹs is the common word for ‘well’",
  },
  {
    head: "szermùkszl",
    pos: "noun",
    gloss: "Lithuanian word: rowan (szermùksznė, szermùkszlė), which, Usener says with Rostowski’s ‘Szermuksznis siue sorbus’, was thought of as animate and divine",
  },
  {
    head: "Szilyniczus",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Siliniczus’, helper of Kierpiczus and ‘god of the moss growing in the forests’; Usener suggests szilyninczus, from szilynas",
  },
  {
    head: "szilynas",
    pos: "noun",
    gloss: "Lithuanian word: according to Kurschat’s dictionary, near Memel a stretch of heather land",
  },
  {
    head: "Spirùks",
    pos: "proper noun",
    gloss: "Lithuanian: ghost, synonym of Púkys (Bezzenberger); Usener says it is perhaps an agent noun to spìrti, ‘to kick out, strike with the foot’",
  },
  {
    head: "spìrti",
    pos: "verb",
    gloss: "Lithuanian word: to kick out, strike with the foot; Spirùks is perhaps an agent noun of it",
  },
  {
    head: "Rumbůta",
    pos: "proper noun",
    gloss: "Lithuanian: a tree grown together from two trunks, which was held especially holy (Praetorius); Usener thinks it probably related to rémbiu rémbėti, ‘to be sluggish’; the holy place in Nadrauen, Romove (Rummove in a charter of 1325, Rumbow 1349), was named after such an oak",
  },
  {
    head: "rémbėti",
    pos: "verb",
    gloss: "Lithuanian word: to be sluggish, of plants ‘not to grow properly’; Usener relates Rumbůta to it",
  },
  {
    head: "Ragaina",
    pos: "proper noun",
    gloss: "Lithuanian forest god: in Lasicius ‘Modeina et Ragaina siluestres sunt dii’; Usener reads rãgana, ‘witch’, and says Rãgana seems to represent the shudder of forest solitude",
  },
  {
    head: "rãgana",
    pos: "noun",
    gloss: "Lithuanian word: witch; Usener reads Lasicius’ Ragaina as this, ‘the witch’, the figure for the shudder of forest solitude",
  },
  {
    head: "rãtas",
    pos: "noun",
    gloss: "Lithuanian word: wheel; Usener explains Lasicius’ Ratainicza, god of horses, from it with the suffix -ainjo-, ‘furnished with wheels’",
  },
  {
    head: "Rekicziouum",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius a god whom the noble families Schemietiana and Kiesgaliana worship as their special god, ‘Rekicziouum (gentes nobiles) Schemietiana et Kiesgaliana (ut deum peculiarem colunt)’",
  },
  {
    head: "Schemietiana",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius a noble family (with Kiesgaliana) that worships a special god of its own",
  },
  {
    head: "Sgrunau’",
    pos: "proper noun",
    gloss: "Simon Grunau, author of a Prussian chronicle written in the Polish party interest 1517 to 1521, whose mask Toeppen tore off; Usener says his swindles did much mischief with Romove",
  },
  {
    head: "Skierstuwes",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Skierstuwes festum est farciminum’, a festival of sausages, at which Ezagulis is called to come with the dead and eat the sausages",
  },
  {
    head: "Ublanicza",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘deus, cui curae est omnis supplex’, god who cares for every suppliant, one of the household gods (Numeias); Mannhardt conjectures kublanicza, ‘god of the vessel chamber’; Usener lists him with a query as created for the helper-seeker, like Zeus ἱκέσιος",
  },
  {
    head: "Wėjopatis",
    pos: "proper noun",
    gloss: "Lithuanian god, ‘lord of the wind’ (Praetorius); compare Audros, Bangputỹs; the Latvian counterpart is Wêja mâte",
  },
  {
    head: "Wêja",
    pos: "proper noun",
    gloss: "Latvian: Wêja mâte, ‘wind-mother’ (Einhorn’s ‘Wejamaat’), the Latvian counterpart of Lithuanian Wėjopatis",
  },
  {
    head: "Semmes",
    pos: "proper noun",
    gloss: "Latvian: Semmes mâte, earth goddess (compare Lithuanian Żemyna), known only from folk songs, once as Szedu-mâmulite, otherwise invoked as closer of the grave in laments (Mannhardt)",
  },
  {
    head: "Szedu",
    pos: "proper noun",
    gloss: "Latvian: Szedu-mâmulite, ‘little flower mother’ (Sîdu mâmulite, ‘blossom mother’), an epithet of Semesmâte (Mannhardt); compare Lithuanian Zëdeklė",
  },
  {
    head: "Plukka",
    pos: "proper noun",
    gloss: "Latvian: Plukka mâte, flower goddess (Mannhardt); Usener asks whether it belongs to puķķe, ‘flower’, or to plûkát, ‘to pick’",
  },
  {
    head: "Swétas",
    pos: "proper noun",
    gloss: "Latvian: Swétas meitas, ‘holy girls’, the Latvians’ beings of the underworld (Mannhardt)",
  },
  {
    head: "Úden",
    pos: "proper noun",
    gloss: "Latvian: Údens mâte, water goddess (Mannhardt)",
  },
  {
    head: "Usching",
    pos: "proper noun",
    gloss: "Latvian-region god: a mission report of the early 17th century on the district of Dünaburg and Rositen has ‘Usching equorum deum uocant’, god of horses; Wissendorff tries to show him a god of light (Uhsin or Uhshin)",
  },
  {
    head: "Rositen",
    pos: "proper noun",
    gloss: "Place named with Dünaburg in a mission report of the early 17th century that records the god Usching",
  },
  {
    head: "Twerticos",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Twerticos (deus peculiaris agri) Sarakowskii’, a special god of the Sarakowski field, named with Guboi",
  },
  {
    head: "sérgmi",
    pos: "verb",
    gloss: "Lithuanian word: to guard, protect; sárgas, ‘guard’, belongs to it",
  },
  {
    head: "sweikas",
    pos: "adjective",
    gloss: "Lithuanian word: healthy (sweikata, ‘health’), from which Praetorius derives Auszweitis; Usener says nothing can be done with that",
  },
  {
    head: "Vissagistis",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Auxtheias Vissagistis deus omnipotens atque summus’, ‘the highest almighty’; Usener says it is plainly nothing but a translation of Christian expressions",
  },
  {
    head: "ýksztis",
    pos: "noun",
    gloss: "Lithuanian suffix: Girýstis matches present-day formations in -ýksztis, ‘he who is in the forest’",
  },
  {
    head: "pápas",
    pos: "noun",
    gloss: "Lithuanian word: teat; Laumẽs pápas, ‘the Laume’s teat’, is the thunderbolt",
  },
  {
    head: "piriu",
    pos: "verb",
    gloss: "Prussian-Lithuanian word given by Praetorius for Occopirnus: ‘I guard, preserve, provide’; Usener calls the name altogether riddling",
  },
  {
    head: "zaltones",
    pos: "noun",
    gloss: "Word in Praetorius for the special conjurers who watched the snakes held sacred to Potrympus",
  },
  {
    head: "Perleuenu",
    pos: "proper noun",
    gloss: "Lithuanian: in Lasicius ‘Smik Smik Perleuenu’, a god whom the Lithuanians venerate when about to plough in spring; the first furrow made with the plough is his, and whoever drew it may not cross it all year, or he would have the god hostile; Praetorius has snake-charm formulas with smikszt, the present-day interjection szmýkszt, which pictures a gliding",
  },
  {
    head: "Priparszas",
    pos: "proper noun",
    gloss: "Lithuanian pig god (Narbutt); Lasicius has ‘Priparscis augere nefrendes existimatur’, taken to promote the growth of piglets that have stopped suckling; Usener derives the name from pri, ‘at’, and par̃szas, ‘piglet’",
  },
  {
    head: "par̃szas",
    pos: "noun",
    gloss: "Lithuanian word: piglet (in Samogitian, pig); Priparszas is ‘at the piglet’",
  },
  // Usener §§6–8: Latin of his quotations
  {
    head: "et",
    pos: "conjunction",
    gloss: "Latin: and",
  },
  {
    head: "deus",
    pos: "noun",
    gloss: "Latin: god (accusative deum)",
  },
  {
    head: "dea",
    pos: "noun",
    gloss: "Latin: goddess",
  },
  {
    head: "est",
    pos: "verb",
    gloss: "Latin: is (esse, ‘to be’; fuit, ‘was’; erant, ‘they were’)",
  },
  {
    head: "ad",
    pos: "preposition",
    gloss: "Latin: to, towards, at",
  },
  {
    head: "cui",
    pos: "pronoun",
    gloss: "Latin: to whom, to which (dative of qui)",
  },
  {
    head: "de",
    pos: "preposition",
    gloss: "Latin: from, down from, about",
  },
  {
    head: "cum",
    pos: "preposition",
    gloss: "Latin: with; as a conjunction, when, since",
  },
  {
    head: "deinde",
    pos: "adverb",
    gloss: "Latin: then, thereafter",
  },
  {
    head: "etiam",
    pos: "adverb",
    gloss: "Latin: also, even, still",
  },
  {
    head: "autem",
    pos: "conjunction",
    gloss: "Latin: but, however, moreover",
  },
  {
    head: "ea",
    pos: "pronoun",
    gloss: "Latin: she, it, that (feminine singular or neuter plural of is)",
  },
  {
    head: "alioquin",
    pos: "adverb",
    gloss: "Latin: otherwise, in other respects",
  },
  {
    head: "colo",
    pos: "verb",
    gloss: "Latin: to till, cultivate; to worship, honour (colunt, ‘they worship’; colebant, ‘they used to worship’)",
  },
  {
    head: "celebro",
    pos: "verb",
    gloss: "Latin: to celebrate, frequent, honour",
  },
  {
    head: "cognomino",
    pos: "verb",
    gloss: "Latin: to give a surname to, to call by name",
  },
  {
    head: "equus",
    pos: "noun",
    gloss: "Latin: horse (genitive plural equorum, ‘of horses’)",
  },
  {
    head: "frumentum",
    pos: "noun",
    gloss: "Latin: grain, corn (genitive plural frumentorum)",
  },
  {
    head: "do",
    pos: "verb",
    gloss: "Latin: to give (dedit, ‘he gave’; dari, ‘to be given’)",
  },
  {
    head: "facio",
    pos: "verb",
    gloss: "Latin: to make, do (fecit, ‘he made’; facit, ‘he makes’; faciunt, ‘they make’)",
  },
  {
    head: "alo",
    pos: "verb",
    gloss: "Latin: to nourish, feed, keep up (alunt, ‘they keep up’)",
  },
  {
    head: "appello",
    pos: "verb",
    gloss: "Latin: to address, call by name (appellant, ‘they call’; appellabat, ‘he called’)",
  },
  {
    head: "aio",
    pos: "verb",
    gloss: "Latin: to say (aiebant, ‘they said’)",
  },
  {
    head: "cibus",
    pos: "noun",
    gloss: "Latin: food (accusative cibum)",
  },
  {
    head: "curo",
    pos: "verb",
    gloss: "Latin: to care for, take charge of (curat, ‘he cares for’)",
  },
  {
    head: "accendo",
    pos: "verb",
    gloss: "Latin: to kindle, light (accensos, ‘kindled’)",
  },
  {
    head: "custodio",
    pos: "verb",
    gloss: "Latin: to guard, protect (custodit, ‘he guards’)",
  },
  {
    head: "adfero",
    pos: "verb",
    gloss: "Latin: to bring to, offer (adfert, ‘he brings’)",
  },
  {
    head: "domesticus",
    pos: "adjective",
    gloss: "Latin: of the house, domestic (domestici, ‘domestic ones’)",
  },
  {
    head: "ceterus",
    pos: "adjective",
    gloss: "Latin: the rest, remaining (ceteri, ‘the others’)",
  },
  {
    head: "expello",
    pos: "verb",
    gloss: "Latin: to drive out, expel (expulsi, ‘driven out’; expellende, ‘to be driven out’)",
  },
  {
    head: "existimo",
    pos: "verb",
    gloss: "Latin: to judge, think, believe (existimatur, ‘it is thought’)",
  },
  {
    head: "excipio",
    pos: "verb",
    gloss: "Latin: to take out, receive, take up (excipit, ‘he receives’)",
  },
  {
    head: "emitto",
    pos: "verb",
    gloss: "Latin: to send out, let go (emittit, ‘he sends out’)",
  },
  {
    head: "clamo",
    pos: "verb",
    gloss: "Latin: to cry out, call (clamantem, ‘crying out’)",
  },
  {
    head: "efficio",
    pos: "verb",
    gloss: "Latin: to bring about, effect (efficiat, ‘let him bring about’)",
  },
  {
    head: "capio",
    pos: "verb",
    gloss: "Latin: to take, seize (captum, ‘taken’)",
  },
  {
    head: "dignus",
    pos: "adjective",
    gloss: "Latin: worthy (dignum, ‘worthy’, neuter)",
  },
  {
    head: "annuus",
    pos: "adjective",
    gloss: "Latin: of a year, yearly, annual (annuos, accusative plural)",
  },
  {
    head: "duco",
    pos: "verb",
    gloss: "Latin: to lead, draw, take (duxit, ‘he led’)",
  },
  {
    head: "deficio",
    pos: "verb",
    gloss: "Latin: to fail, be wanting (deficeret, ‘it should fail’)",
  },
  {
    head: "consulo",
    pos: "verb",
    gloss: "Latin: to consult, ask advice of (consulebant, ‘they consulted’)",
  },
  {
    head: "accedo",
    pos: "verb",
    gloss: "Latin: to approach, come to (accedebant, ‘they approached’)",
  },
  {
    head: "calefacio",
    pos: "verb",
    gloss: "Latin: to make warm, heat (calefaceret, ‘it should warm’)",
  },
  {
    head: "coniecto",
    pos: "verb",
    gloss: "Latin: to throw together, cast (coniectabant, ‘they threw’)",
  },
  {
    head: "aspergo",
    pos: "verb",
    gloss: "Latin: to sprinkle (aspergebant, ‘they sprinkled’)",
  },
  {
    head: "excito",
    pos: "verb",
    gloss: "Latin: to rouse, wake up (excitat, ‘he wakes’)",
  },
  {
    head: "exoro",
    pos: "verb",
    gloss: "Latin: to win over, propitiate by entreaty (exoratus, ‘prevailed upon’)",
  },
  {
    head: "fortuno",
    pos: "verb",
    gloss: "Latin: to make prosperous, bless (fortunaret, ‘he should bless’)",
  },
  {
    head: "fessus",
    pos: "adjective",
    gloss: "Latin: tired, weary (fessum, accusative)",
  },
  {
    head: "epulum",
    pos: "noun",
    gloss: "Latin: banquet, feast",
  },
  {
    head: "adiutor",
    pos: "noun",
    gloss: "Latin: helper, assistant",
  },
  {
    head: "conciliator",
    pos: "noun",
    gloss: "Latin: one who reconciles or brings together, peacemaker",
  },
  {
    head: "credo",
    pos: "verb",
    gloss: "Latin: to believe, entrust (creditur, ‘it is entrusted’)",
  },
  {
    head: "cultus",
    pos: "noun",
    gloss: "Latin: cultivation, worship, cult",
  },
  {
    head: "alius",
    pos: "adjective",
    gloss: "Latin: other, another (alie, here for aliae, feminine plural)",
  },
  {
    head: "frixus",
    pos: "adjective",
    gloss: "Latin: fried (frixae, feminine plural)",
  },
  {
    head: "figo",
    pos: "verb",
    gloss: "Latin: to fix, fasten (figunt, ‘they fasten’)",
  },
  {
    head: "demon",
    pos: "noun",
    gloss: "Latin: spirit, demon (ablative plural demonibus)",
  },
  {
    head: "diuum",
    pos: "noun",
    gloss: "Latin: of the gods (genitive plural of divus, older spelling diuum)",
  },
  {
    head: "agentis",
    pos: "noun",
    gloss: "Latin: of the doer (genitive of agens); in nomen agentis, a noun naming the doer of an action",
  },
  {
    head: "Conuector",
    pos: "noun",
    gloss: "Latin: Conuector, the carrier-in, the deity of the bringing in of the grain, one of the Roman gods of the stages of farm work that Usener lists",
  },
  {
    head: "hic",
    pos: "pronoun",
    gloss: "Latin: this (huic dative, hunc, hanc, hoc, hos accusative or other forms)",
  },
  {
    head: "ille",
    pos: "pronoun",
    gloss: "Latin: that, he (illi dative or nominative plural)",
  },
  {
    head: "omnis",
    pos: "adjective",
    gloss: "Latin: all, every (omnes nominative plural)",
  },
  {
    head: "maturus",
    pos: "adjective",
    gloss: "Latin: ripe, mature (maturae feminine plural)",
  },
  {
    head: "ops",
    pos: "noun",
    gloss: "Latin: help, aid, power (opem accusative)",
  },
  {
    head: "messis",
    pos: "noun",
    gloss: "Latin: harvest, reaping (messem accusative)",
  },
  {
    head: "lux",
    pos: "noun",
    gloss: "Latin: light (lucem accusative)",
  },
  {
    head: "materia",
    pos: "noun",
    gloss: "Latin: matter, material, timber (materiam accusative)",
  },
  {
    head: "mensis",
    pos: "noun",
    gloss: "Latin: month (mensibus ablative plural)",
  },
  {
    head: "mater",
    pos: "noun",
    gloss: "Latin: mother",
  },
  {
    head: "hortus",
    pos: "noun",
    gloss: "Latin: garden (hortorum genitive plural)",
  },
  {
    head: "mortalis",
    pos: "adjective",
    gloss: "Latin: mortal (mortales nominative plural)",
  },
  {
    head: "morior",
    pos: "verb",
    gloss: "Latin: to die (moriturum, future participle: about to die)",
  },
  {
    head: "habeo",
    pos: "verb",
    gloss: "Latin: to have, hold (habent, habuit, haberet)",
  },
  {
    head: "habito",
    pos: "verb",
    gloss: "Latin: to dwell, inhabit (habitabat, he dwelt)",
  },
  {
    head: "lateo",
    pos: "verb",
    gloss: "Latin: to lie hidden (latet, it lies hidden)",
  },
  {
    head: "licet",
    pos: "verb",
    gloss: "Latin: it is permitted; also ‘although, even if’",
  },
  {
    head: "nutrio",
    pos: "verb",
    gloss: "Latin: to nourish, rear (nutriunt, they rear)",
  },
  {
    head: "ministro",
    pos: "verb",
    gloss: "Latin: to serve, attend (ministrabant, they served)",
  },
  {
    head: "nomino",
    pos: "verb",
    gloss: "Latin: to name (nominantur, they are named)",
  },
  {
    head: "iubeo",
    pos: "verb",
    gloss: "Latin: to order, bid (iubent, they order)",
  },
  {
    head: "iniicio",
    pos: "verb",
    gloss: "Latin: to throw in, put in (inicio, iniciunt)",
  },
  {
    head: "interrogo",
    pos: "verb",
    gloss: "Latin: to ask, question (interrogati, those asked)",
  },
  {
    head: "lito",
    pos: "verb",
    gloss: "Latin: to sacrifice with favourable omens (litabatur, it was sacrificed auspiciously)",
  },
  {
    head: "ostendo",
    pos: "verb",
    gloss: "Latin: to show, display (ostentasset, he had shown)",
  },
  {
    head: "oppono",
    pos: "verb",
    gloss: "Latin: to set against, oppose (oppositis, set against)",
  },
  {
    head: "ignis",
    pos: "noun",
    gloss: "Latin: fire (ignem accusative)",
  },
  {
    head: "infensus",
    pos: "adjective",
    gloss: "Latin: hostile, angry (infensum accusative)",
  },
  {
    head: "intermedium",
    pos: "noun",
    gloss: "Latin: intermediate space, interval",
  },
  {
    head: "instrumentum",
    pos: "noun",
    gloss: "Latin: tool, instrument",
  },
  {
    head: "indigitamenta",
    pos: "noun, plural",
    gloss: "Latin: the lists of invocations of Roman gods (indigitamenta), the sacral name-lists of pontifical books",
  },
  {
    head: "haud",
    pos: "adverb",
    gloss: "Latin: not, by no means",
  },
  {
    head: "iam",
    pos: "adverb",
    gloss: "Latin: already, now",
  },
  {
    head: "olim",
    pos: "adverb",
    gloss: "Latin: once, formerly",
  },
  {
    head: "inde",
    pos: "adverb",
    gloss: "Latin: from there, thence",
  },
  {
    head: "itaque",
    pos: "conjunction",
    gloss: "Latin: and so, therefore",
  },
  {
    head: "igitur",
    pos: "conjunction",
    gloss: "Latin: therefore, then",
  },
  {
    head: "pluribus",
    pos: "adjective",
    gloss: "Latin: more, very many (dative and ablative plural of plures)",
  },
  {
    head: "ueruactum",
    pos: "noun",
    gloss: "Latin: fallow field; Usener gives it with ‘the first ploughing of the fallow field’, the work of the god Veruactor",
  },
  {
    head: "sarire",
    pos: "verb",
    gloss: "Latin: to weed, to hoe; Usener glosses it ‘weeding’ or clearing out the weeds with the hoe",
  },
  {
    head: "qui",
    pos: "pronoun",
    gloss: "Latin: who, which, that (relative pronoun); quem, quae, quos, quo are cases of it",
  },
  {
    head: "quicunque",
    pos: "pronoun",
    gloss: "Latin: whoever, whatever",
  },
  {
    head: "quis",
    pos: "pronoun",
    gloss: "Latin: who? what? (interrogative pronoun); quid ‘what’",
  },
  {
    head: "quam",
    pos: "adverb",
    gloss: "Latin: how, than, as",
  },
  {
    head: "solum",
    pos: "adverb",
    gloss: "Latin: only, alone",
  },
  {
    head: "ueneratio",
    pos: "noun",
    gloss: "Latin: veneration, worship",
  },
  {
    head: "praeest",
    pos: "verb",
    gloss: "Latin: he presides over, is in charge of (praesum)",
  },
  {
    head: "sacrificium",
    pos: "noun",
    gloss: "Latin: sacrifice",
  },
  {
    head: "religiose",
    pos: "adverb",
    gloss: "Latin: devoutly, scrupulously",
  },
  {
    head: "quando",
    pos: "adverb",
    gloss: "Latin: when",
  },
  {
    head: "postridie",
    pos: "adverb",
    gloss: "Latin: on the next day",
  },
  {
    head: "primo",
    pos: "adverb",
    gloss: "Latin: first, at first",
  },
  {
    head: "piscosus",
    pos: "adjective",
    gloss: "Latin: full of fish",
  },
  {
    head: "passim",
    pos: "adverb",
    gloss: "Latin: here and there, everywhere, throughout",
  },
  {
    head: "scilicet",
    pos: "adverb",
    gloss: "Latin: that is to say, namely",
  },
  {
    head: "rex",
    pos: "noun",
    gloss: "Latin: king",
  },
  {
    head: "paullulum",
    pos: "adverb",
    gloss: "Latin: a little, a very little",
  },
  {
    head: "praeeo",
    pos: "verb",
    gloss: "Latin: to go before; of the pontifex, to recite the formula first for the priest to repeat (praeibat ‘he dictated’)",
  },
  {
    head: "sum",
    pos: "verb",
    gloss: "Latin: to be (sunt ‘they are’)",
  },
  {
    head: "sui",
    pos: "pronoun",
    gloss: "Latin: reflexive pronoun, of himself, herself, themselves (dative sibi ‘for himself’)",
  },
  {
    head: "suus",
    pos: "adjective",
    gloss: "Latin: his own, her own, their own",
  },
  {
    head: "uoco",
    pos: "verb",
    gloss: "Latin: to call, to name (uocant ‘they call’)",
  },
  {
    head: "sol",
    pos: "noun",
    gloss: "Latin: sun (accusative solem)",
  },
  {
    head: "peculiaris",
    pos: "adjective",
    gloss: "Latin: one’s own, particular, special (deus peculiaris ‘a special god’)",
  },
  {
    head: "ueneror",
    pos: "verb",
    gloss: "Latin: to revere, to worship (uenerantur ‘they worship’)",
  },
  {
    head: "perpetuus",
    pos: "adjective",
    gloss: "Latin: continuous, lasting, perpetual",
  },
  {
    head: "sacerdos",
    pos: "noun",
    gloss: "Latin: priest",
  },
  {
    head: "pecus",
    pos: "noun",
    gloss: "Latin: cattle, livestock (genitive plural pecorum)",
  },
  {
    head: "uacca",
    pos: "noun",
    gloss: "Latin: cow (genitive plural uaccarum)",
  },
  {
    head: "sacrifico",
    pos: "verb",
    gloss: "Latin: to sacrifice (sacrificant ‘they sacrifice’)",
  },
  {
    head: "placo",
    pos: "verb",
    gloss: "Latin: to appease, to propitiate (placandi ‘of appeasing’)",
  },
  {
    head: "similiter",
    pos: "adverb",
    gloss: "Latin: in the same way, likewise",
  },
  {
    head: "seges",
    pos: "noun",
    gloss: "Latin: cornfield, standing crop (plural segetes)",
  },
  {
    head: "rusticus",
    pos: "noun",
    gloss: "Latin: countryman, peasant (plural rustici)",
  },
  {
    head: "uolo",
    pos: "verb",
    gloss: "Latin: to wish, to want (uolunt ‘they wish’)",
  },
  {
    head: "posterus",
    pos: "adjective",
    gloss: "Latin: following, next (postera die ‘on the next day’)",
  },
  {
    head: "puluerulentus",
    pos: "adjective",
    gloss: "Latin: dusty",
  },
  {
    head: "seruio",
    pos: "verb",
    gloss: "Latin: to serve (seruientes ‘serving’)",
  },
  {
    head: "superstitiosus",
    pos: "adjective",
    gloss: "Latin: superstitious",
  },
  {
    head: "ut",
    pos: "conjunction",
    gloss: "Latin: that, so that, as, when (utque is ut with the enclitic -que ‘and’)",
  },
  {
    head: "respondeo",
    pos: "verb",
    gloss: "Latin: to answer (responderunt ‘they answered’)",
  },
  {
    head: "recludo",
    pos: "verb",
    gloss: "Latin: to open; in later Latin to shut up, to confine (reclusisset ‘he had shut up’)",
  },
  {
    head: "fero",
    pos: "verb",
    gloss: "Latin: to bear, to bring, to carry (tulisse, perfect infinitive)",
  },
  {
    head: "restituo",
    pos: "verb",
    gloss: "Latin: to restore, to set up again (restituisse, perfect infinitive)",
  },
  {
    head: "recipio",
    pos: "verb",
    gloss: "Latin: to take back, to receive (recepissent ‘they had received’)",
  },
  {
    head: "tingo",
    pos: "verb",
    gloss: "Latin: to dye, to tinge (tingendam ‘to be dyed’)",
  },
  {
    head: "quaero",
    pos: "verb",
    gloss: "Latin: to seek (quaerentes ‘seeking’)",
  },
  {
    head: "portendo",
    pos: "verb",
    gloss: "Latin: to foretell, to portend",
  },
  {
    head: "suadeo",
    pos: "verb",
    gloss: "Latin: to advise, to urge",
  },
  {
    head: "soleo",
    pos: "verb",
    gloss: "Latin: to be accustomed (solent ‘they are accustomed’)",
  },
  {
    head: "permultus",
    pos: "adjective",
    gloss: "Latin: very many (accusative plural permultos)",
  },
  {
    head: "terrestris",
    pos: "adjective",
    gloss: "Latin: of the earth, earthly (plural terrestres, Lasicius’ gloss on Zemopacios)",
  },
  {
    head: "praedictus",
    pos: "adjective",
    gloss: "Latin: aforesaid, mentioned before (predicte is the spelling of praedictae)",
  },
  {
    head: "pater",
    pos: "noun",
    gloss: "Latin: father (pater familias ‘head of the household’)",
  },
  {
    head: "ager",
    pos: "noun",
    gloss: "Latin: field, land (genitive agri), as in ‘agri Plotelscii’ and ‘agri liram’",
  },
  {
    head: "agnellus",
    pos: "noun",
    gloss: "Latin: little lamb (genitive plural agnellorum), as in ‘agnellorum est deus’",
  },
  {
    head: "amicus",
    pos: "noun",
    gloss: "Latin: friend (plural amici)",
  },
  {
    head: "angelus",
    pos: "noun",
    gloss: "Latin: messenger, angel, as in ‘angelus est summorum deorum’",
  },
  {
    head: "angularis",
    pos: "adjective",
    gloss: "Latin: of the corner (‘Aspelenie (dea) angularis’)",
  },
  {
    head: "antiquus",
    pos: "adjective",
    gloss: "Latin: old, ancient (feminine antiquae), as in Monumenta Livoniae antiquae",
  },
  {
    head: "apum",
    pos: "noun",
    gloss: "Latin: of bees, genitive plural of apis, as in ‘Babilos apum (deus)’",
  },
  {
    head: "auellana",
    pos: "noun",
    gloss: "Latin: hazelnut (genitive plural auellanarum), as in ‘Lasdona auellanarum (deus)’",
  },
  {
    head: "augeo",
    pos: "verb",
    gloss: "Latin: to increase, make grow (infinitive augere)",
  },
  {
    head: "bubo",
    pos: "noun",
    gloss: "Latin: great owl, eagle owl (plural bubones); Praetorius calls the large owls the Prussians held sacred ywas in Prussian and bubones in Latin",
  },
  {
    head: "canonicus",
    pos: "noun",
    gloss: "Latin: canon; Usener calls Stryikowski a canonicus in the Żamaitenland",
  },
  {
    head: "cereus",
    pos: "noun",
    gloss: "Latin: wax candle (accusative plural cereos, with -que, ‘and’: cereosque, ‘and wax candles’)",
  },
  {
    head: "color",
    pos: "noun",
    gloss: "Latin: colour (genitive plural colorum), as in ‘colorum dii sunt’, gods of the colours for dyeing wool",
  },
  {
    head: "dico",
    pos: "verb",
    gloss: "Latin: to say, call; dictus, ‘called’, as in ‘locus quidam dictus Romow’",
  },
  {
    head: "diuinus",
    pos: "adjective",
    gloss: "Latin: divine (genitive plural feminine diuinarum), as in Varro’s Antiquitates rerum diuinarum",
  },
  {
    head: "diuitiae",
    pos: "noun, plural",
    gloss: "Latin: riches (genitive diuitiarum), as in ‘diuitiarum (dea)’ and ‘deum diuitiarum’",
  },
  {
    head: "donator",
    pos: "noun",
    gloss: "Latin: giver, as in ‘donator est bonorum’",
  },
  {
    head: "festum",
    pos: "noun",
    gloss: "Latin: festival, feast, as in ‘Skierstuwes festum est farciminum’",
  },
  {
    head: "Aesculapius",
    pos: "proper noun",
    gloss: "Latin name of the Greek god of healing, with whom the Prussian Kirchenagende of 1530 equates Ausschauts",
  },
  {
    head: "Castor",
    pos: "proper noun",
    gloss: "Latin: Castor, who with Pollux is equated with Bardoayts in the Prussian Kirchenagende of 1530",
  },
  {
    head: "Ceres",
    pos: "proper noun",
    gloss: "Ceres, Roman goddess of grain and of growth; at the field sacrifice the flamen invoked her with Tellus before the twelve special gods, and the Prussian church agenda of 1530 equates Piluuytus with her",
  },
  {
    head: "Cornucopiae",
    pos: "noun",
    gloss: "Latin: the horn of plenty (cornucopia); Brodowski calls Skalsà, goddess of sufficient blessing, ‘as it were Cornucopiae’",
  },
  {
    head: "Deliciae",
    pos: "noun, plural",
    gloss: "Latin: delights; in Usener the short title of Matthaeus Praetorius’ Deliciae Prussicae (Preussische Schaubühne), cited as P",
  },
  {
    head: "Furiae",
    pos: "proper noun",
    gloss: "Latin: the Furies, with whom the Prussian Kirchenagende equates Pocols (Pecols is equated with Pluto)",
  },
  {
    head: "lacus",
    pos: "noun",
    gloss: "Latin: lake; ‘Orthus lacus est piscosus’, Orthus is a lake rich in fish",
  },
  {
    head: "lira",
    pos: "noun",
    gloss: "Latin: furrow; in ploughing the furrows (lirae) are drawn and the ridges (porcae) thrown up",
  },
  {
    head: "muscus",
    pos: "noun",
    gloss: "Latin: moss; ‘musci in siluis nascentis’, of moss growing in the woods (Lasicius 47)",
  },
  {
    head: "nauta",
    pos: "noun",
    gloss: "Latin: sailor; ‘deum nautarum’, a god of the sailors (Malecki on Gardoaeten)",
  },
  {
    head: "nobilis",
    pos: "adjective",
    gloss: "Latin: noble; ‘gens nobilis’, a noble family, plural ‘gentes nobiles’ (Lasicius 47)",
  },
  {
    head: "indigitare",
    pos: "verb",
    gloss: "Latin verb: to invoke the gods in the prescribed formulas of the indigitamenta; the priest or magistrate who ‘indigitabat’ had to perform the invocation",
  },
  {
    head: "huiusque",
    pos: "pronoun",
    gloss: "Latin: ‘and of this’ (huius with -que), in Lasicius 47 ‘Kierpiczus huiusque adiutor Siliniczus’",
  },
  {
    head: "grandius",
    pos: "adjective",
    gloss: "Latin: bigger, larger (comparative), in Rostowski’s ‘Akmo saxum grandius’, ‘akmo, a larger stone’",
  },
  {
    head: "noctu",
    pos: "adverb",
    gloss: "Latin: by night",
  },
  {
    head: "nefrendes",
    pos: "noun",
    gloss: "Latin: in Varro’s usage, suckling pigs that have stopped sucking, as Lasicius understands them (‘Priparscis augere nefrendes existimatur’)",
  },
  {
    head: "Livonicarum",
    pos: "adjective",
    gloss: "Latin: of Livonia (genitive plural), in Scriptores rerum Livonicarum, the collection of the chief chronicles of Livonia, Estonia and Courland",
  },
  {
    head: "Livoniae",
    pos: "proper noun",
    gloss: "Latin: of Livonia (Livland), in Monumenta Livoniae antiquae, the work in which Hiärn’s report on the house-snake cult appears",
  },
  {
    head: "Monumenta",
    pos: "noun",
    gloss: "Latin: ‘monuments’, in Monumenta Livoniae antiquae, in which Hiärn’s report on the house-snake cult appears",
  },
  {
    head: "Lar",
    pos: "proper noun",
    gloss: "Latin: Lar, the Roman household god; in Rostowski ‘Larem pagani Dimstipam… fumi focique dominum colebant’, the pagans worshipped Dimstipatis as Lar, lord of smoke and hearth",
  },
  {
    head: "Neptunus",
    pos: "proper noun",
    gloss: "Latin: Neptune, the Roman god; in the Kirchenagende Autrimpus is equated with Neptunus",
  },
  {
    head: "Lethowini",
    pos: "proper noun",
    gloss: "Latin: the Lithuanians, in Peter von Dusburg’s account of the Criwe at Romow: ‘not only the aforesaid peoples, but also the Lethowini and other nations of the land of Livonia’ were governed at his nod",
  },
  {
    head: "Kiesgaliana",
    pos: "proper noun",
    gloss: "Latin: in Lasicius 47 one of the noble clans (‘gentes nobiles’) that worship Rekicziouum as their own special god",
  },
  {
    head: "Michelouiciana",
    pos: "proper noun",
    gloss: "Latin: in Lasicius 47, the noble clan (‘gens nobilis’) that worships Sidzium as its own special god",
  },
  {
    head: "Mikutiana",
    pos: "proper noun",
    gloss: "Latin: in Lasicius 47, the noble clan that worships Simonaitem as its own special god",
  },
  {
    head: "res",
    pos: "Latin noun",
    gloss: "Latin: thing, matter; genitive plural rerum, as in Antiquitates rerum diuinarum and Scriptores rerum Livonicarum",
  },
  {
    head: "tenebrae",
    pos: "Latin noun",
    gloss: "Latin: darkness, plural only; genitive plural tenebrarum, as in Lasicius’ ‘Breksta (dea) tenebrarum’, goddess of darkness",
  },
  {
    head: "templum",
    pos: "Latin noun",
    gloss: "Latin: temple; genitive templi, as in ‘sacerdotes templi’, the priests of the temple, in Jerome of Prague’s account",
  },
  {
    head: "uinculum",
    pos: "Latin noun",
    gloss: "Latin: chain, fetter; ablative plural uinculis, as in ‘Petrus in uinculis’, Peter in chains",
  },
  {
    head: "sepultus",
    pos: "Latin adjective",
    gloss: "Latin: buried; genitive plural sepultorum, ‘of the buried’, as in ‘cruces in tumulis sepultorum’",
  },
  {
    head: "uespertinus",
    pos: "Latin adjective",
    gloss: "Latin: of the evening; feminine uespertina, as in Lasicius’ ‘Bezlea dea uespertina’",
  },
  {
    head: "saxum",
    pos: "Latin noun",
    gloss: "Latin: stone, rock, as in Rostowski’s ‘Akmo saxum grandius’, a rather large stone",
  },
  {
    head: "supplex",
    pos: "Latin adjective",
    gloss: "Latin: suppliant, one who asks for help, as in ‘omnis supplex’",
  },
  {
    head: "supellex",
    pos: "Latin noun",
    gloss: "Latin: household goods, furniture; Usener says Mannhardt’s kublanicza would require supplex to be changed to supellex",
  },
  {
    head: "penus",
    pos: "Latin noun",
    gloss: "Latin: provisions, store of food, as in Plautus’ ‘annuos penus’ (Pseudolus 178)",
  },
  {
    head: "podagra",
    pos: "Latin noun",
    gloss: "Latin: gout in the foot, which Trophimus heals (with chiragra, gout in the hand)",
  },
  {
    head: "propter",
    pos: "preposition",
    gloss: "Latin: on account of, as in the 1547 catechism’s ‘propter (rem) pecuariam Semepates colitur’",
  },
  {
    head: "pari",
    pos: "Latin noun",
    gloss: "Latin: ablative of par, pair, as in Rostowski’s ‘huic oblato gallinaceorum pari litabatur’, an offering of a pair of fowls was made to him",
  },
  {
    head: "uisum",
    pos: "Latin adjective",
    gloss: "Latin: seen, as in Jerome of Prague’s report that the sun had not been seen for several months (‘non fuisse uisum solem’)",
  },
  {
    head: "Scriptores",
    pos: "Latin noun",
    gloss: "Latin: writers, authors; in Scriptores rerum Livonicarum and Scriptores rerum Prussicarum, the source collections cited by Usener",
  },
  {
    head: "Prussicae",
    pos: "Latin adjective",
    gloss: "Latin: Prussian, as in Praetorius’ Deliciae Prussicae, ‘Prussian delights’, or Preussische schaubühne",
  },
  {
    head: "Pestis",
    pos: "Latin noun",
    gloss: "Latin: plague; in Brodowski’s ‘Pestis dea: Giltine deiwes’ the word glosses the goddess of death Giltinė",
  },
  {
    head: "Russi",
    pos: "Latin noun",
    gloss: "Latin: the Russians; in Lasicius ‘hunc Russi Zosim cognominant’, the Russians call him Zosim",
  },
  {
    head: "terre",
    pos: "Latin noun",
    gloss: "Latin: medieval spelling of terrae, of the land; ‘terre pruwsie’, of the land of Prussia, in the Collatio episcopi Warmiensis of 1418",
  },
  {
    head: "pruwsie",
    pos: "Latin noun",
    gloss: "Latin: Prussiae, of Prussia, in the Collatio episcopi Warmiensis of 1418, ‘terre pruwsie’",
  },
  {
    head: "Sarakowskii",
    pos: "proper noun",
    gloss: "Latin genitive: in Lasicius ‘agri Sarakowskii’, the district of which Guboi and Twerticos are the special gods",
  },
  // Usener §§6–8: German words, sigla, abbreviations, scholars, places and saints
  {
    head: "Brückner",
    pos: "proper noun",
    gloss: "Aleksander Brückner (1856–1939), Polish Slavist; Usener cites his articles in the Archiv für slavische Philologie (A 9, A 13)",
  },
  {
    head: "d.",
    pos: "abbreviation",
    gloss: "Abbreviation of der, ‘the’, in titles such as ‘Bild. d. nom.’ (Bildung der Nomina), and of dei in ‘c. d.’ (Augustine, De civitate dei)",
  },
  {
    head: "anm",
    pos: "abbreviation",
    gloss: "Abbreviation of Anmerkung, ‘note’, a footnote or remark",
  },
  {
    head: "demin",
    pos: "abbreviation",
    gloss: "Abbreviation of deminutivum, ‘diminutive’",
  },
  {
    head: "deminutiv",
    pos: "noun",
    gloss: "Diminutive: a word form that expresses smallness or affection",
  },
  {
    head: "Altpreuss",
    pos: "abbreviation",
    gloss: "Abbreviation of Altpreussische Monatsschrift, the periodical Usener cites for reports on Prussian and Lithuanian customs",
  },
  {
    head: "Beitr",
    pos: "abbreviation",
    gloss: "Abbreviation of Beiträge, ‘contributions’; here Bezzenberger’s Beiträge zur Kunde der indogermanischen Sprachen",
  },
  {
    head: "bd",
    pos: "abbreviation",
    gloss: "Abbreviation of Band, ‘volume’",
  },
  {
    head: "ebd",
    pos: "abbreviation",
    gloss: "Abbreviation of ebenda, ‘in the same place’",
  },
  {
    head: "adj",
    pos: "abbreviation",
    gloss: "Abbreviation of Adjektiv, ‘adjective’",
  },
  {
    head: "bezw",
    pos: "abbreviation",
    gloss: "Abbreviation of beziehungsweise, ‘respectively, or rather’",
  },
  {
    head: "chron",
    pos: "abbreviation",
    gloss: "Abbreviation of Chronik, ‘chronicle’ or chronicon",
  },
  {
    head: "Einl",
    pos: "abbreviation",
    gloss: "Abbreviation of Einleitung, ‘introduction’, as in Krek, Einleitung in die slavische Litteraturgeschichte",
  },
  {
    head: "Cod.",
    pos: "abbreviation",
    gloss: "Abbreviation of Codex, ‘manuscript book’, as in Codex diplomaticus Prussicus",
  },
  {
    head: "bed",
    pos: "abbreviation",
    gloss: "Abbreviation of Bedeutung, ‘meaning’",
  },
  {
    head: "ap",
    pos: "abbreviation",
    gloss: "Abbreviation of apostolus, ‘apostle’, in the list of saints (ap. Andreas, ap. Paulus)",
  },
  {
    head: "febr",
    pos: "abbreviation",
    gloss: "Abbreviation of februarius, ‘February’, in the feast days of the saints (Agatha, 5 febr.)",
  },
  {
    head: "dec.",
    pos: "abbreviation",
    gloss: "Abbreviation of December, ‘December’, as in the feast of Barbara (4 dec.) and the decree of 6 dec. 1578",
  },
  {
    head: "arch",
    pos: "abbreviation",
    gloss: "Abbreviation of archangelus, ‘archangel’, in the list of saints (arch. Michael, arch. Raphael)",
  },
  {
    head: "Del",
    pos: "proper noun",
    gloss: "Saint Del (Deicolus, 18 January), who heals cramps in the list of saints",
  },
  {
    head: "Diario",
    pos: "proper noun",
    gloss: "Italian: diary; the Diario Romano per l’anno del signore 1894, a Roman calendar of feasts of obligation and devotion, which Usener cites",
  },
  {
    head: "aussm",
    pos: "abbreviation",
    gloss: "Contraction of aus dem, ‘out of the’, in Praetorius’ spelling (aussm meer, ‘out of the sea’)",
  },
  {
    head: "blüthenm",
    pos: "abbreviation",
    gloss: "Abbreviation of blüthenmütterchen, ‘little flower-mother’ (Mannhardt’s Sîdu m.)",
  },
  {
    head: "Bisserkeim",
    pos: "proper noun",
    gloss: "Place named with Gumbinnen in Praetorius (‘Gumbinen or Bisserkeim’), not far from which a stone in a spruce copse was held sacred",
  },
  {
    head: "archivrath",
    pos: "noun",
    gloss: "Archive councillor (Archivrat), a title of an official keeping an archive",
  },
  {
    head: "Begrenztheit",
    pos: "noun",
    gloss: "Limitedness, narrow boundedness",
  },
  {
    head: "Bewahrung",
    pos: "noun",
    gloss: "Preservation, safekeeping",
  },
  {
    head: "blüthenkolben",
    pos: "noun",
    gloss: "Flower spike, the cob-like flowering head of a plant (old spelling Blüthenkolben)",
  },
  {
    head: "begriffserneuerung",
    pos: "noun",
    gloss: "Renewal of a concept",
  },
  {
    head: "erfahrungsmäßig",
    pos: "adjective",
    gloss: "According to experience, empirical",
  },
  {
    head: "Cultushandlung",
    pos: "noun",
    gloss: "Cult act, ritual action",
  },
  {
    head: "Ackerbestellung",
    pos: "noun",
    gloss: "Tilling of the field, cultivation of the land",
  },
  {
    head: "Brachfeld",
    pos: "noun",
    gloss: "Fallow field",
  },
  {
    head: "Durchpflügung",
    pos: "noun",
    gloss: "Ploughing through, a ploughing of the field",
  },
  {
    head: "ackerbeet",
    pos: "noun",
    gloss: "Plot or bed of arable land",
  },
  {
    head: "einsäen",
    pos: "verb",
    gloss: "To sow in, to sow (seed) into the ground",
  },
  {
    head: "ausräuten",
    pos: "verb",
    gloss: "To root out, clear (here the weeds), old spelling akin to ausreuten",
  },
  {
    head: "Aufspeicherung",
    pos: "noun",
    gloss: "Storing up, laying in store",
  },
  {
    head: "ausdreschen",
    pos: "verb",
    gloss: "To thresh out",
  },
  {
    head: "Aufspriessen",
    pos: "noun",
    gloss: "Sprouting up, shooting up",
  },
  {
    head: "Baumzucht",
    pos: "noun",
    gloss: "Tree growing, cultivation of trees",
  },
  {
    head: "bienenstand",
    pos: "noun",
    gloss: "Apiary, place where bee hives stand",
  },
  {
    head: "Einzelbegriff",
    pos: "noun",
    gloss: "Single concept, individual notion",
  },
  {
    head: "dämonenartig",
    pos: "adjective",
    gloss: "Demon-like, resembling demons",
  },
  {
    head: "Ersatzgott",
    pos: "noun",
    gloss: "Substitute god, a god put in the place of another",
  },
  {
    head: "angestammt",
    pos: "adjective",
    gloss: "Inherited from one’s ancestors, ancestral",
  },
  {
    head: "bildungsweise",
    pos: "noun",
    gloss: "Manner of formation",
  },
  {
    head: "feuerherd",
    pos: "noun",
    gloss: "Hearth, fireplace",
  },
  {
    head: "bienengöttin",
    pos: "noun",
    gloss: "Bee goddess",
  },
  {
    head: "bienengott",
    pos: "noun",
    gloss: "Bee god",
  },
  {
    head: "flimmerer",
    pos: "noun",
    gloss: "One who flickers, a flickerer (the ‘flickerer’ is Usener’s rendering of Blizgulis)",
  },
  {
    head: "Bereitung",
    pos: "noun",
    gloss: "Preparation, making",
  },
  {
    head: "buschfrau",
    pos: "noun",
    gloss: "Bush woman, a woman of the thicket (Stryikowski’s ‘Kruminie pradziu warpu the bush woman’)",
  },
  {
    head: "Buschgöttin",
    pos: "noun",
    gloss: "Bush goddess, goddess of the thicket (Usener’s rendering of Krumìnė)",
  },
  {
    head: "flurenherr",
    pos: "noun",
    gloss: "Lord of the fields (rendering of Laũkpatis)",
  },
  {
    head: "Feldarbeit",
    pos: "noun",
    gloss: "Field work, work on the land",
  },
  {
    head: "erdgott",
    pos: "noun",
    gloss: "Earth god",
  },
  {
    head: "bildner",
    pos: "noun",
    gloss: "Former, shaper, creator",
  },
  {
    head: "fütterer",
    pos: "noun",
    gloss: "Feeder, one who gives fodder (szeriñczius, ‘feeder’, god of herders)",
  },
  {
    head: "belaubt",
    pos: "adjective",
    gloss: "Leafy, covered with leaves",
  },
  {
    head: "besprecher",
    pos: "noun",
    gloss: "One who casts a charm or spell, a charmer",
  },
  {
    head: "erdbestreuer",
    pos: "noun",
    gloss: "One who strews earth",
  },
  {
    head: "Erdgöttin",
    pos: "noun",
    gloss: "Earth goddess",
  },
  {
    head: "erdherr",
    pos: "noun",
    gloss: "Lord of the earth (rendering of Żẽmėpatis)",
  },
  {
    head: "einwiegen",
    pos: "verb",
    gloss: "To rock to sleep, to lull a child in its cradle",
  },
  {
    head: "Bekehrungseifer",
    pos: "noun",
    gloss: "Zeal for conversion",
  },
  {
    head: "bekehrer",
    pos: "noun",
    gloss: "Converter, one who converts others",
  },
  {
    head: "dergestalt",
    pos: "adverb",
    gloss: "In such a way, in such a manner (dergestalt dass, ‘so that’)",
  },
  {
    head: "Compilation",
    pos: "noun",
    gloss: "Compilation, a work put together from other sources",
  },
  {
    head: "dreiheit",
    pos: "noun",
    gloss: "Triad, set of three",
  },
  {
    head: "fragesteller",
    pos: "noun",
    gloss: "One who asks a question, questioner",
  },
  {
    head: "fichtenwäldchen",
    pos: "noun",
    gloss: "Little spruce wood, a copse of spruce",
  },
  {
    head: "Feuerbereitung",
    pos: "noun",
    gloss: "Making of fire",
  },
  {
    head: "Feuererzeugung",
    pos: "noun",
    gloss: "Production of fire",
  },
  {
    head: "ästig",
    pos: "adjective",
    gloss: "Knotty, branchy, having many boughs",
  },
  {
    head: "eingewachsen",
    pos: "adjective",
    gloss: "Grown into, grown fast (an ingrown bough)",
  },
  {
    head: "festiglich",
    pos: "adverb",
    gloss: "Firmly, steadfastly (old spelling)",
  },
  {
    head: "bebinden",
    pos: "verb",
    gloss: "To tie around, to bind about (bebunden, ‘hung about’)",
  },
  {
    head: "bartmännlein",
    pos: "noun",
    gloss: "Little bearded man (rendering of Barzdùkai)",
  },
  {
    head: "erdleut",
    pos: "noun",
    gloss: "Earth people, earth folk (Praetorius’ term for the Bezdùkai, who live under the elder)",
  },
  {
    head: "birkenwassers",
    pos: "noun",
    gloss: "Of birch water, the sap of the birch",
  },
  {
    head: "funkler",
    pos: "noun",
    gloss: "One who sparkles, a sparkler (Usener’s rendering of Blizgulis)",
  },
  {
    head: "aufwecker",
    pos: "noun",
    gloss: "One who wakes, waker (rendering of Budintojis)",
  },
  {
    head: "Flussnymphe",
    pos: "noun",
    gloss: "River nymph",
  },
  {
    head: "fruchtkörner",
    pos: "noun",
    gloss: "Grains of fruit, ripening grain",
  },
  {
    head: "armvoll",
    pos: "noun",
    gloss: "Armful",
  },
  {
    head: "flachsbrechstube",
    pos: "noun",
    gloss: "Room where flax is broken (Lithuanian jáuja)",
  },
  {
    head: "Feuerwächter",
    pos: "noun",
    gloss: "Fire keeper, watcher of the fire",
  },
  {
    head: "feuergott",
    pos: "noun",
    gloss: "Fire god",
  },
  {
    head: "berggott",
    pos: "noun",
    gloss: "Mountain god (rendering of Kaukarius)",
  },
  {
    head: "feldculte",
    pos: "noun",
    gloss: "Field cults, cults of the fields",
  },
  {
    head: "frauengestalt",
    pos: "noun",
    gloss: "Woman’s form, female figure",
  },
  {
    head: "farbengott",
    pos: "noun",
    gloss: "God of colours, dye god",
  },
  {
    head: "farbenkräuter",
    pos: "noun",
    gloss: "Dye herbs, plants used for colouring",
  },
  {
    head: "blaufärben",
    pos: "verb",
    gloss: "To dye blue",
  },
  {
    head: "fliegensummer",
    pos: "noun",
    gloss: "Fly-buzzer, humming fly (rendering of Musiũ birbiks)",
  },
  {
    head: "Bibelübersetzung",
    pos: "noun",
    gloss: "Translation of the Bible",
  },
  {
    head: "foliant",
    pos: "noun",
    gloss: "Large folio volume",
  },
  {
    head: "ernteopfer",
    pos: "noun",
    gloss: "Harvest offering, sacrifice at the harvest",
  },
  {
    head: "ermländisch",
    pos: "adjective",
    gloss: "Of Ermland (Warmia), the region of the bishopric of Ermland",
  },
  {
    head: "Augustinerkloster",
    pos: "noun",
    gloss: "Augustinian monastery",
  },
  {
    head: "feuererzeuger",
    pos: "noun",
    gloss: "Fire maker, one who produces fire",
  },
  {
    head: "altnord",
    pos: "abbreviation",
    gloss: "Abbreviation of altnordisch, ‘Old Norse’",
  },
  {
    head: "dorfname",
    pos: "noun",
    gloss: "Name of a village",
  },
  {
    head: "beschwörer",
    pos: "noun",
    gloss: "One who conjures or exorcises, conjurer",
  },
  {
    head: "basiliskenartiges",
    pos: "adjective",
    gloss: "Basilisk-like, resembling a basilisk",
  },
  {
    head: "Dorfschaft",
    pos: "noun",
    gloss: "Village community, the people of a village",
  },
  {
    head: "blüher",
    pos: "noun",
    gloss: "One who blossoms, bloomer",
  },
  {
    head: "ausgiebigkeit",
    pos: "noun",
    gloss: "Abundance, productiveness",
  },
  {
    head: "Ackerrain",
    pos: "noun",
    gloss: "Balk, strip of land at the edge of a field",
  },
  {
    head: "besenstumpf",
    pos: "noun",
    gloss: "Stump of a broom",
  },
  {
    head: "Birkenruthe",
    pos: "noun",
    gloss: "Birch rod, switch of birch",
  },
  {
    head: "badequast",
    pos: "noun",
    gloss: "Bath whisk, bundle of twigs used in the bath",
  },
  {
    head: "badstube",
    pos: "noun",
    gloss: "Bath house, steam bath room",
  },
  {
    head: "feldgeflügel",
    pos: "noun",
    gloss: "Field fowl, game birds of the field",
  },
  {
    head: "flachsbaus",
    pos: "noun",
    gloss: "Growing of flax (Flachsbau, in Lasicius’ report on the autumn offering)",
  },
  {
    head: "ernährerin",
    pos: "noun",
    gloss: "Female nourisher, she who feeds",
  },
  {
    head: "doppelbildung",
    pos: "noun",
    gloss: "Double formation, a word formed twice over",
  },
  {
    head: "erdichten",
    pos: "verb",
    gloss: "To invent, make up, fabricate",
  },
  {
    head: "blumenheberin",
    pos: "noun",
    gloss: "She who lifts the flowers (Schleicher’s rendering of Żëdeklėlė, which Usener rejects)",
  },
  {
    head: "blüherin",
    pos: "noun",
    gloss: "She who blooms, ‘the blossomer’",
  },
  {
    head: "Freudensprung",
    pos: "noun",
    gloss: "Leap for joy",
  },
  {
    head: "donnergott",
    pos: "noun",
    gloss: "Thunder god",
  },
  {
    head: "Erwecker",
    pos: "noun",
    gloss: "Awakener, one who wakes",
  },
  {
    head: "ausscheller",
    pos: "noun",
    gloss: "Town crier, one who proclaims by bell",
  },
  {
    head: "erdmännlein",
    pos: "noun",
    gloss: "Little earth man, earth manikin",
  },
  {
    head: "bartmännchen",
    pos: "noun",
    gloss: "Little bearded man",
  },
  {
    head: "drachenartig",
    pos: "adjective",
    gloss: "Dragon-like, resembling a dragon",
  },
  {
    head: "behüter",
    pos: "noun",
    gloss: "Guardian, one who protects",
  },
  {
    head: "federvieh",
    pos: "noun",
    gloss: "Poultry, domestic fowl",
  },
  {
    head: "brüter",
    pos: "noun",
    gloss: "Brooder, one who sits on eggs (rendering of Perẽjas)",
  },
  {
    head: "flurbehüter",
    pos: "noun",
    gloss: "Guardian of the fields",
  },
  {
    head: "flachshecheln",
    pos: "verb",
    gloss: "To hackle flax, to comb out flax fibre",
  },
  {
    head: "einwurzeln",
    pos: "verb",
    gloss: "To take root, root firmly (eingewurzelt, ‘deeply rooted’)",
  },
  {
    head: "birkenzweigen",
    pos: "noun",
    gloss: "Birch twigs, branches of birch (dative plural)",
  },
  {
    head: "bezeichnungsweise",
    pos: "noun",
    gloss: "Manner of naming, way of designating",
  },
  {
    head: "augenleiden",
    pos: "noun",
    gloss: "Eye complaint, disease of the eyes",
  },
  {
    head: "Einzelbedürfnis",
    pos: "noun",
    gloss: "Individual need, particular want",
  },
  {
    head: "anzustrebend",
    pos: "adjective",
    gloss: "To be striven for, to be aimed at",
  },
  {
    head: "feigwarzen",
    pos: "noun",
    gloss: "Fig warts, a kind of wart",
  },
  {
    head: "denkmünz",
    pos: "noun",
    gloss: "Commemorative coin, medal",
  },
  {
    head: "Behexung",
    pos: "noun",
    gloss: "Bewitching, hexing",
  },
  {
    head: "augenweh",
    pos: "noun",
    gloss: "Eye pain, ache in the eyes",
  },
  {
    head: "blutschwären",
    pos: "noun",
    gloss: "Blood boils, boils",
  },
  {
    head: "blutgeschwüre",
    pos: "noun",
    gloss: "Blood ulcers, boils",
  },
  {
    head: "definierbar",
    pos: "adjective",
    gloss: "Definable, able to be defined",
  },
  {
    head: "Insitor",
    pos: "proper noun",
    gloss: "Latin name: god invoked for the sowing of the seed",
  },
  {
    head: "Obarator",
    pos: "proper noun",
    gloss: "Latin name: god invoked for ploughing over the field after sowing",
  },
  {
    head: "Occator",
    pos: "proper noun",
    gloss: "Latin name: god invoked for harrowing the field",
  },
  {
    head: "Inporcitor",
    pos: "proper noun",
    gloss: "Latin name: god invoked for the third, final ploughing that throws up the ridges (porcae)",
  },
  {
    head: "Messor",
    pos: "proper noun",
    gloss: "Latin name: god invoked for the work of the reapers",
  },
  {
    head: "Messia",
    pos: "proper noun",
    gloss: "Latin name: goddess set beside the Messor; Tertullian (de spect. 8) names her with Tutulina among gods whose images stood in the circus",
  },
  {
    head: "Nodutis",
    pos: "proper noun",
    gloss: "Latin name: with Nodotus, the deity of the knotting of the stalks",
  },
  {
    head: "jh",
    pos: "abbreviation",
    gloss: "abbreviation of Jahrhundert, ‘century’ (XVII jh. = 17th century)",
  },
  {
    head: "lett",
    pos: "abbreviation",
    gloss: "abbreviation of lettisch, ‘Latvian’",
  },
  {
    head: "Gesch",
    pos: "abbreviation",
    gloss: "abbreviation of Geschichte, ‘history’, as in Voigt, Gesch. Preussens",
  },
  {
    head: "monatsschr",
    pos: "abbreviation",
    gloss: "abbreviation of Monatsschrift, ‘monthly journal’, in Altpreussische Monatsschrift",
  },
  {
    head: "ostlit",
    pos: "abbreviation",
    gloss: "abbreviation of ostlitauisch, ‘East Lithuanian’",
  },
  {
    head: "ie",
    pos: "abbreviation",
    gloss: "abbreviation ‘ie.’ for ‘that is’ (id est), as in ‘ie. out of the sea’",
  },
  {
    head: "i.",
    pos: "abbreviation",
    gloss: "abbreviation: ‘d. i.’ = das ist, ‘that is’; ‘i. e.’ = id est",
  },
  {
    head: "herausg",
    pos: "abbreviation",
    gloss: "abbreviation of herausgegeben, ‘edited’",
  },
  {
    head: "gen.",
    pos: "abbreviation",
    gloss: "abbreviation of Genitiv, ‘genitive’ (gen. sg., gen. plur.)",
  },
  {
    head: "Mythol",
    pos: "abbreviation",
    gloss: "abbreviation of Mythologische, ‘mythological’, in Mannhardt’s Mythologische Forschungen, and of Mythologie, ‘mythology’, in Grimm’s Deutsche Mythologie",
  },
  {
    head: "litteraturgesch",
    pos: "abbreviation",
    gloss: "abbreviation of Litteraturgeschichte, ‘history of literature’, in Krek’s Einleitung in die slavische Litteraturgeschichte",
  },
  {
    head: "nov",
    pos: "abbreviation",
    gloss: "abbreviation of novembris or November, ‘November’ (2 nov. = All Souls’ day)",
  },
  {
    head: "N.",
    pos: "abbreviation",
    gloss: "abbreviation: ‘N.’ in ‘N. Preuss. provinzialbl.’ stands for Neue (Neue Preussische Provinzialblätter); ‘n.’ in citations stands for a note or number",
  },
  {
    head: "gedd",
    pos: "abbreviation",
    gloss: "abbreviation, probably of Gedichte, ‘poems’, in the reference to Rückert’s poems",
  },
  {
    head: "Innocentes",
    pos: "proper noun",
    gloss: "Latin: the Holy Innocents, the children killed by Herod’s order, a day in the calendar of saints",
  },
  {
    head: "hex",
    pos: "noun",
    gloss: "‘witch’ (Hexe), as in rãgana ‘witch’",
  },
  {
    head: "grübelns",
    pos: "noun",
    gloss: "genitive of Grübeln: brooding, speculative pondering",
  },
  {
    head: "gebetformeln",
    pos: "noun",
    gloss: "plural of Gebetformel: prayer formulas",
  },
  {
    head: "Lateinervolk",
    pos: "noun",
    gloss: "the Latin people, the Romans as a people",
  },
  {
    head: "Gelehrtensprache",
    pos: "noun",
    gloss: "scholars’ language, the learned idiom",
  },
  {
    head: "Knotenbildung",
    pos: "noun",
    gloss: "formation of knots (of the nodes of the stalks)",
  },
  {
    head: "hauptbalken",
    pos: "noun",
    gloss: "main beam, the chief beam of a stable",
  },
  {
    head: "glaubensbilder",
    pos: "noun",
    gloss: "images of belief, religious conceptions (plural)",
  },
  {
    head: "götterglauben",
    pos: "noun",
    gloss: "belief in gods",
  },
  {
    head: "gleichmacher",
    pos: "noun",
    gloss: "leveller, one who makes things equal (the meaning of the god’s name Lyginczus)",
  },
  {
    head: "missionsbericht",
    pos: "noun",
    gloss: "missionary report",
  },
  {
    head: "Missionsthätigkeit",
    pos: "noun",
    gloss: "missionary activity (older spelling)",
  },
  {
    head: "kirchenagende",
    pos: "noun",
    gloss: "church agenda: the liturgical order of a church (the Prussian Kirchenagende of 1530)",
  },
  {
    head: "glücksgöttern",
    pos: "noun",
    gloss: "gods of luck, deities of fortune (dative plural)",
  },
  {
    head: "gespenstig",
    pos: "adjective",
    gloss: "ghostly, spectral",
  },
  {
    head: "Mystification",
    pos: "noun",
    gloss: "mystification, a hoax or deception",
  },
  {
    head: "hilfesuchend",
    pos: "adjective",
    gloss: "seeking help",
  },
  {
    head: "Landtagsschluss",
    pos: "noun",
    gloss: "conclusion of a diet (Landtag)",
  },
  {
    head: "kriegsnoth",
    pos: "noun",
    gloss: "distress of war",
  },
  {
    head: "Geschichtsforschung",
    pos: "noun",
    gloss: "historical research",
  },
  {
    head: "geschichtsdenkmale",
    pos: "noun",
    gloss: "historical monuments (plural)",
  },
  {
    head: "malzdarren",
    pos: "noun",
    gloss: "malt-kiln, in which malt is dried",
  },
  {
    head: "Herabkunft",
    pos: "noun",
    gloss: "descent, coming down (as in Kuhn’s Herabkunft des Feuers)",
  },
  {
    head: "ochsengott",
    pos: "noun",
    gloss: "ox god, god of oxen",
  },
  {
    head: "gartengott",
    pos: "noun",
    gloss: "garden god",
  },
  {
    head: "jungviehs",
    pos: "noun",
    gloss: "genitive of Jungvieh: young cattle",
  },
  {
    head: "getreidesegens",
    pos: "noun",
    gloss: "blessing of the grain, the grain harvest’s increase",
  },
  {
    head: "ochsenbrüller",
    pos: "noun",
    gloss: "ox-bellower, the meaning Usener gives for the name Jauczu baubis",
  },
  {
    head: "grabkreuz",
    pos: "noun",
    gloss: "cross on a grave",
  },
  {
    head: "kornhalmen",
    pos: "noun",
    gloss: "stalks of grain (dative plural)",
  },
  {
    head: "iglich",
    pos: "adjective",
    gloss: "each, every (older spelling of jeglicher)",
  },
  {
    head: "Himmelsgöttin",
    pos: "noun",
    gloss: "heaven goddess, goddess of the sky",
  },
  {
    head: "kindbetterin",
    pos: "noun",
    gloss: "woman in childbed",
  },
  {
    head: "insonderheit",
    pos: "adverb",
    gloss: "in particular, especially",
  },
  {
    head: "marginnen",
    pos: "noun",
    gloss: "Prussian dialect word, glossed in Usener’s quotation as ‘smocks’ (a dyed garment)",
  },
  {
    head: "hausbewahrer",
    pos: "noun",
    gloss: "house keeper, the preserver of a house (the meaning Usener draws from Praetorius’ derivation of the god’s name Occopirnus)",
  },
  {
    head: "götterdreiheit",
    pos: "noun",
    gloss: "triad of gods, trinity of gods",
  },
  {
    head: "Honigbruch",
    pos: "noun",
    gloss: "breaking out of honey, honey harvest (Prokorimos, god of the honey-break)",
  },
  {
    head: "Heimführung",
    pos: "noun",
    gloss: "bringing home, the taking home of the bride",
  },
  {
    head: "lustralgottes",
    pos: "noun",
    gloss: "genitive of ‘lustral god’: the god of purification, Apollo of the laurel twig",
  },
  {
    head: "Getreideschüttung",
    pos: "noun",
    gloss: "grain store, the place where grain is poured and kept",
  },
  {
    head: "getreydigt",
    pos: "noun",
    gloss: "old form of Getreide, grain, crops, as in ‘that their crops may turn out well’",
  },
  {
    head: "gefässkammer",
    pos: "noun",
    gloss: "vessel room, storeroom for utensils",
  },
  {
    head: "gespensterhaften",
    pos: "adjective",
    gloss: "ghostly, spectre-like",
  },
  {
    head: "milchspeisen",
    pos: "noun",
    gloss: "dishes made of milk (plural)",
  },
  {
    head: "lindenholzfeuer",
    pos: "noun",
    gloss: "fire of linden wood",
  },
  {
    head: "opferpriestern",
    pos: "noun",
    gloss: "sacrificial priests (dative plural)",
  },
  {
    head: "grünchen",
    pos: "adjective",
    gloss: "little green (a diminutive of grün, as in Lithuanian żaliukěli ‘little green’)",
  },
  {
    head: "gartengöttin",
    pos: "noun",
    gloss: "garden goddess",
  },
  {
    head: "Meeresgöttin",
    pos: "noun",
    gloss: "sea goddess",
  },
  {
    head: "Grabesgöttin",
    pos: "noun",
    gloss: "goddess of the grave",
  },
  {
    head: "Kriegsgöttin",
    pos: "noun",
    gloss: "war goddess",
  },
  {
    head: "imperativisch",
    pos: "adjective",
    gloss: "imperative, in the form of a command",
  },
  {
    head: "hausvieh",
    pos: "noun",
    gloss: "domestic animals, livestock",
  },
  {
    head: "Hofstätte",
    pos: "noun",
    gloss: "homestead, farmstead (the site of a farm)",
  },
  {
    head: "Landbesitz",
    pos: "noun",
    gloss: "landed property",
  },
  {
    head: "Marientags",
    pos: "noun",
    gloss: "Mary’s day, a feast of the Virgin Mary",
  },
  {
    head: "Lebensgebiet",
    pos: "noun",
    gloss: "sphere of life",
  },
  {
    head: "Gottesvorstellung",
    pos: "noun",
    gloss: "idea of God, conception of the deity",
  },
  {
    head: "Lichterscheinung",
    pos: "noun",
    gloss: "luminous phenomenon, appearance of light",
  },
  {
    head: "Heiligung",
    pos: "noun",
    gloss: "sanctification, making holy",
  },
  {
    head: "getreidegöttin",
    pos: "noun",
    gloss: "grain goddess, goddess of the grain",
  },
  {
    head: "Grenzbeschreibung",
    pos: "noun",
    gloss: "description of boundaries",
  },
  {
    head: "Jauchegöttin",
    pos: "noun",
    gloss: "liquid-manure goddess (Srutis, invoked for the green colour)",
  },
  {
    head: "heilgott",
    pos: "noun",
    gloss: "healing god, god of cures",
  },
  {
    head: "halsleiden",
    pos: "noun",
    gloss: "throat complaint, a disease of the neck or throat",
  },
  {
    head: "gebetformularen",
    pos: "noun",
    gloss: "prayer formulas (dative plural)",
  },
  {
    head: "Heiligenname",
    pos: "noun",
    gloss: "name of a saint",
  },
  {
    head: "indigitamentengötter",
    pos: "noun",
    gloss: "gods of the indigitamenta, the deities of the Roman lists of invocations",
  },
  {
    head: "gewissensskrupel",
    pos: "noun",
    gloss: "scruple of conscience",
  },
  {
    head: "landvolk",
    pos: "noun",
    gloss: "country people, rural folk",
  },
  {
    head: "getreidebrand",
    pos: "noun",
    gloss: "blight of the grain, smut",
  },
  {
    head: "gliedersteifheit",
    pos: "noun",
    gloss: "stiffness of the limbs",
  },
  {
    head: "Heiligenverehrung",
    pos: "noun",
    gloss: "veneration of saints",
  },
  {
    head: "kehlsucht",
    pos: "noun",
    gloss: "throat disease, quinsy (the French étranguillon)",
  },
  {
    head: "leibschneiden",
    pos: "noun",
    gloss: "colic, cutting pains in the belly",
  },
  {
    head: "nachtfrost",
    pos: "noun",
    gloss: "night frost",
  },
  {
    head: "heidekrautfläch",
    pos: "noun",
    gloss: "heather-covered area (Heidekrautfläche)",
  },
  {
    head: "Religiosität",
    pos: "noun",
    gloss: "religiosity, piety",
  },
  {
    head: "Subruncinator",
    pos: "proper noun",
    gloss: "Roman god of weeding: among the twelve gods the flamen invokes in Fabius Pictor’s list (as Usener reports it), the one for pulling out the weeds; Usener adds ‘or Subruncator?’",
  },
  {
    head: "volksbewusstsein",
    pos: "noun",
    gloss: "popular consciousness: what a whole people knows and feels",
  },
  {
    head: "tummelplatz",
    pos: "noun",
    gloss: "playground, arena: a place of busy activity",
  },
  {
    head: "Weltbauer",
    pos: "noun",
    gloss: "world-builder, builder of the world",
  },
  {
    head: "unangerufen",
    pos: "adjective",
    gloss: "uninvoked, not called upon",
  },
  {
    head: "vorzeichnen",
    pos: "verb",
    gloss: "to sketch out beforehand, prefigure",
  },
  {
    head: "vorstellungsgebilde",
    pos: "noun",
    gloss: "image formed in the mind, mental construct",
  },
  {
    head: "Veruactor",
    pos: "proper noun",
    gloss: "Roman god invoked for the first ploughing of the fallow field (ueruactum), first of the twelve gods the flamen calls on besides Tellus and Ceres, in Fabius Pictor’s list as Usener reports it",
  },
  {
    head: "Reparator",
    pos: "proper noun",
    gloss: "Roman god invoked for the second ploughing of the field, second of the twelve gods the flamen calls on in Fabius Pictor’s list",
  },
  {
    head: "zweitmalig",
    pos: "adjective",
    gloss: "done a second time, repeated",
  },
  {
    head: "Pflügung",
    pos: "noun",
    gloss: "ploughing",
  },
  {
    head: "Überpflügung",
    pos: "noun",
    gloss: "ploughing over, ploughing again after the sowing (Usener’s sense for the god Obarator)",
  },
  {
    head: "Saritor",
    pos: "proper noun",
    gloss: "Roman god invoked for hoeing the weeds (sarire), one of the twelve in Fabius Pictor’s list as Usener reports it",
  },
  {
    head: "Promitor",
    pos: "proper noun",
    gloss: "Roman god invoked for taking the grain out of the granary and barn, last of the twelve in Fabius Pictor’s list",
  },
  {
    head: "Sator",
    pos: "proper noun",
    gloss: "Roman god of sowing, named by Usener beside Insitor (Latin sator ‘sower’)",
  },
  {
    head: "Puta",
    pos: "proper noun",
    gloss: "Roman goddess who, in Usener’s account of the sphere of tree-growing, sees to the removal of the luxuriant shoots",
  },
  {
    head: "Persephone",
    pos: "proper noun",
    gloss: "Greek goddess, daughter of Demeter, queen of the dead; the Greek figure with whom Usener says the Roman Proserpina could merge",
  },
  {
    head: "Sitzbild",
    pos: "noun",
    gloss: "seated statue, image of a seated figure",
  },
  {
    head: "volksleben",
    pos: "noun",
    gloss: "popular life, the life of the common people",
  },
  {
    head: "starrheit",
    pos: "noun",
    gloss: "rigidity, stiffness",
  },
  {
    head: "unstreitig",
    pos: "adjective",
    gloss: "indisputable, beyond dispute",
  },
  {
    head: "verstandesmässig",
    pos: "adjective",
    gloss: "by the understanding, rational",
  },
  {
    head: "Sl",
    pos: "abbreviation",
    gloss: "Usener’s siglum for Schleicher’s Lituanica, in the Vienna Sitzungsberichte 1853, vol. XI, 76 ff.; the page numbers of the offprint are added in parentheses",
  },
  {
    head: "Srl",
    pos: "abbreviation",
    gloss: "Usener’s siglum for Scriptores rerum Livonicarum, a collection of the chief chronicles and historical sources of Livonia, Estonia and Courland, in exact reprints of the best editions; vol. II, Riga and Leipzig 1848",
  },
  {
    head: "Preuss",
    pos: "abbreviation",
    gloss: "Preussisch, Prussian; in Usener’s citations ‘N. Preuss. provinzialbl.’ is the periodical Neue Preussische Provinzialblätter",
  },
  {
    head: "ztschr",
    pos: "abbreviation",
    gloss: "Zeitschrift, a journal: Usener cites the Zeitschrift für Ethnologie and Kuhn’s Zeitschrift für vergleichende Sprachforschung",
  },
  {
    head: "Zeitschr",
    pos: "abbreviation",
    gloss: "Zeitschrift, a journal: Usener cites Mannhardt’s essay in the Zeitschrift für Ethnologie",
  },
  {
    head: "XVII",
    pos: "numeral",
    gloss: "Roman numeral 17, as in ‘XVII jh.’, the seventeenth century",
  },
  {
    head: "XIII",
    pos: "numeral",
    gloss: "Roman numeral 13, as in ‘XIII jh.’, the thirteenth century",
  },
  {
    head: "XVI",
    pos: "numeral",
    gloss: "Roman numeral 16, as in ‘XVI jh.’, the sixteenth century",
  },
  {
    head: "provinzialbl",
    pos: "abbreviation",
    gloss: "Provinzialblätter, ‘provincial papers’: in Usener’s citations the Neue Preussische Provinzialblätter, a periodical of Prussian regional history",
  },
  {
    head: "pl.",
    pos: "abbreviation",
    gloss: "plural",
  },
  {
    head: "sing.",
    pos: "abbreviation",
    gloss: "singular",
  },
  {
    head: "sg.",
    pos: "abbreviation",
    gloss: "singular",
  },
  {
    head: "Pr.",
    pos: "abbreviation",
    gloss: "Preussisch, Prussian, as in the Neue Preussische Provinzialblätter, Lucas David’s Preussische Chronik and the place name Pr. Eylau",
  },
  {
    head: "slavisch",
    pos: "adjective",
    gloss: "Slavic",
  },
  {
    head: "slav",
    pos: "abbreviation",
    gloss: "slavisch, Slavic",
  },
  {
    head: "westslavisch",
    pos: "adjective",
    gloss: "West Slavic",
  },
  {
    head: "südslavisch",
    pos: "adjective",
    gloss: "South Slavic",
  },
  {
    head: "Südslaven",
    pos: "noun",
    gloss: "South Slavs",
  },
  {
    head: "poln",
    pos: "abbreviation",
    gloss: "polnisch, Polish",
  },
  {
    head: "żam",
    pos: "abbreviation",
    gloss: "żamaitisch, Samogitian, as in ‘żam. schwein’, the Samogitian word for pig",
  },
  {
    head: "schr",
    pos: "abbreviation",
    gloss: "schrift: in ‘Altpreuss. monatsschr.’, the Altpreussische Monatsschrift, a periodical",
  },
  {
    head: "Sitzungsberr",
    pos: "abbreviation",
    gloss: "Sitzungsberichte, proceedings of an academy: Usener cites those of the Vienna academy (Schleicher) and of the Berlin academy (Weinhold)",
  },
  {
    head: "Sitzungsbericht",
    pos: "noun",
    gloss: "proceedings, report of a session of an academy",
  },
  {
    head: "weibl",
    pos: "abbreviation",
    gloss: "weiblich, feminine",
  },
  {
    head: "südl",
    pos: "abbreviation",
    gloss: "südlich, southern",
  },
  {
    head: "urspr",
    pos: "abbreviation",
    gloss: "ursprünglich, original, originally",
  },
  {
    head: "praes",
    pos: "abbreviation",
    gloss: "praesens, present tense",
  },
  {
    head: "rer",
    pos: "abbreviation",
    gloss: "rerum, genitive plural of Latin res: in Scriptores rerum Prussicarum, the collection of sources for Prussian history",
  },
  {
    head: "sept",
    pos: "abbreviation",
    gloss: "September, as in ‘27 sept.’",
  },
  {
    head: "tis",
    pos: "word root",
    gloss: "Lithuanian noun suffix -tis; Usener says the second part of Waisgautis, if it belongs to gáuti ‘to get’, would require assuming ‘an abstract noun in -tis’",
  },
  {
    head: "Töppen",
    pos: "proper noun",
    gloss: "Max Toeppen, historian of Prussia: Usener says he tore the mask from Simon Grunau’s Prussian chronicle, and cites his article in the Neue Preussische Provinzialblätter 1846 on the oak cult",
  },
  {
    head: "säurer",
    pos: "noun",
    gloss: "‘the sourer’, one who makes things sour; Usener’s explanation of the god Rugczus, god of sour foods, from rúkstu ‘to ferment, turn sour’",
  },
  {
    head: "volksüberlieferungen",
    pos: "noun",
    gloss: "popular traditions, the traditions of the common people",
  },
  {
    head: "Volksvorstellung",
    pos: "noun",
    gloss: "popular conception, idea held among the people",
  },
  {
    head: "steincultus",
    pos: "noun",
    gloss: "stone worship, cult of stones",
  },
  {
    head: "summerin",
    pos: "noun",
    gloss: "she who hums, the hummer (feminine): Usener’s German rendering of Lasicius’ Austheia (Osztėjà), the goddess of bees invoked at the swarming",
  },
  {
    head: "umb",
    pos: "preposition",
    gloss: "um, around, about; old spelling of um in the older German sources Usener quotes (an official report of 1657; Einhorn on the Letts)",
  },
  {
    head: "wellenbläser",
    pos: "noun",
    gloss: "wave-blower, one who blows up the waves",
  },
  {
    head: "Wurzelsilbe",
    pos: "noun",
    gloss: "root syllable",
  },
  {
    head: "schneegott",
    pos: "noun",
    gloss: "snow god",
  },
  {
    head: "unlitauisch",
    pos: "adjective",
    gloss: "not Lithuanian, un-Lithuanian",
  },
  {
    head: "segensgott",
    pos: "noun",
    gloss: "god of blessing, god who gives increase",
  },
  {
    head: "substantiviert",
    pos: "adjective",
    gloss: "made into a noun, turned into a substantive",
  },
  {
    head: "schutzgeist",
    pos: "noun",
    gloss: "guardian spirit",
  },
  {
    head: "schweinegott",
    pos: "noun",
    gloss: "pig god, god of swine",
  },
  {
    head: "Stammbildung",
    pos: "noun",
    gloss: "stem formation",
  },
  {
    head: "sterngott",
    pos: "noun",
    gloss: "star god",
  },
  {
    head: "unerklärt",
    pos: "adjective",
    gloss: "unexplained",
  },
  {
    head: "völkerstamms",
    pos: "noun",
    gloss: "tribe, stock of peoples",
  },
  {
    head: "waidelotten",
    pos: "noun",
    gloss: "Waidelotte, a pagan Prussian priest: Usener says that as late as 1520, in a time of great distress of war, a waidelotte performed a bull sacrifice in full publicity",
  },
  {
    head: "stieropfer",
    pos: "noun",
    gloss: "bull sacrifice",
  },
  {
    head: "sendschreiben",
    pos: "noun",
    gloss: "open letter, epistle (Usener: Jan Malecki’s short letter to Georg Sabinus, first printed 1551)",
  },
  {
    head: "revisor",
    pos: "noun",
    gloss: "inspector, one who audits conditions",
  },
  {
    head: "Parteiinteresse",
    pos: "noun",
    gloss: "partisan interest, self-interest of a party",
  },
  {
    head: "Preussenbischof",
    pos: "noun",
    gloss: "bishop of Prussia: Usener says the chronicle of Christian, the first bishop of Prussia, is an invention",
  },
  {
    head: "Todesjahr",
    pos: "noun",
    gloss: "year of death",
  },
  {
    head: "quellenmässig",
    pos: "adjective",
    gloss: "based on the sources",
  },
  {
    head: "separatabdruck",
    pos: "noun",
    gloss: "offprint, separately printed copy of an article",
  },
  {
    head: "Seitenzahl",
    pos: "noun",
    gloss: "page number",
  },
  {
    head: "sonderdruck",
    pos: "noun",
    gloss: "offprint",
  },
  {
    head: "umhergehn",
    pos: "verb",
    gloss: "to walk about (umhergehen)",
  },
  {
    head: "weiberschleyer",
    pos: "noun",
    gloss: "women’s veil (older spelling of Weiberschleier)",
  },
  {
    head: "wellengott",
    pos: "noun",
    gloss: "wave god",
  },
  {
    head: "verbinder",
    pos: "noun",
    gloss: "one who joins or binds, connector",
  },
  {
    head: "tiefstufe",
    pos: "noun",
    gloss: "low grade, reduced grade of a vowel in Indo-European ablaut",
  },
  {
    head: "Vocalfärbung",
    pos: "noun",
    gloss: "vowel colouring, change of vowel quality",
  },
  {
    head: "stammbildend",
    pos: "adjective",
    gloss: "stem-forming",
  },
  {
    head: "wege.",
    pos: "noun",
    gloss: "ways, roads (plural of Weg); Usener explains Keliũ dë̃vas as ‘god of the ways’, keliũ being the genitive plural of kẽlias ‘way’",
  },
  {
    head: "thorwege",
    pos: "noun",
    gloss: "gateway (older spelling of Torweg)",
  },
  {
    head: "pusch",
    pos: "noun",
    gloss: "bush, bunch: Praetorius’ word for the bunch of St John’s wort set on a long pole, ‘this bush they also call kupole’",
  },
  {
    head: "tauffeier",
    pos: "noun",
    gloss: "baptismal celebration",
  },
  {
    head: "verwechslerinnen",
    pos: "noun",
    gloss: "women who confuse one thing with another",
  },
  {
    head: "plattlich",
    pos: "adjective",
    gloss: "somewhat flat (Praetorius: the Laumes’ hands and feet turn out ‘somewhat flat’)",
  },
  {
    head: "regengott",
    pos: "noun",
    gloss: "rain god",
  },
  {
    head: "waldfrau",
    pos: "noun",
    gloss: "forest woman, woodland spirit",
  },
  {
    head: "Verneigung",
    pos: "noun",
    gloss: "bow, reverence",
  },
  {
    head: "todtin",
    pos: "noun",
    gloss: "the dead (older spelling of Toten): Grunau calls Patollo a ‘god of the dead’",
  },
  {
    head: "Regenbeschwörung",
    pos: "noun",
    gloss: "rain conjuring, charm to make it rain",
  },
  {
    head: "provincialstatuten",
    pos: "noun",
    gloss: "provincial statutes, laws of a province",
  },
  {
    head: "vorjahrszeit",
    pos: "noun",
    gloss: "season of the preceding year",
  },
  {
    head: "Schulzenstab",
    pos: "noun",
    gloss: "village mayor’s staff, as a message sent from neighbour to neighbour",
  },
  {
    head: "Schlangenbeschwörungen",
    pos: "noun",
    gloss: "snake charming, snake charms",
  },
  {
    head: "zauberbesen",
    pos: "noun",
    gloss: "magic broom",
  },
  {
    head: "schädiger",
    pos: "noun",
    gloss: "one who harms",
  },
  {
    head: "wohlgefällig",
    pos: "adjective",
    gloss: "pleasing, agreeable",
  },
  {
    head: "wohnstätte",
    pos: "noun",
    gloss: "dwelling place",
  },
  {
    head: "Segensgottheit",
    pos: "noun",
    gloss: "deity of blessing, god who gives increase",
  },
  {
    head: "sterngöttin",
    pos: "noun",
    gloss: "star goddess",
  },
  {
    head: "regierer",
    pos: "noun",
    gloss: "ruler, governor",
  },
  {
    head: "superintendent",
    pos: "noun",
    gloss: "superintendent, a Protestant church official overseeing a district",
  },
  {
    head: "trauermahlzeit",
    pos: "noun",
    gloss: "funeral meal",
  },
  {
    head: "säugerin",
    pos: "noun",
    gloss: "she who suckles, wet nurse",
  },
  {
    head: "todtenbein",
    pos: "noun",
    gloss: "bone of a dead person (older spelling of Totenbein)",
  },
  {
    head: "sonnwendtags",
    pos: "noun",
    gloss: "on the day of the solstice",
  },
  {
    head: "waldgöttin",
    pos: "noun",
    gloss: "forest goddess",
  },
  {
    head: "wiltschützen",
    pos: "noun",
    gloss: "game hunters, ‘wild shooters’, who invoke the forest goddess Meschamaat before going into the woods (quoted from Usener’s source E)",
  },
  {
    head: "windmutter",
    pos: "noun",
    gloss: "wind mother",
  },
  {
    head: "sonnenschmid",
    pos: "noun",
    gloss: "sun smith",
  },
  {
    head: "zwerghaft",
    pos: "adjective",
    gloss: "dwarf-like, dwarfish",
  },
  {
    head: "Viehgattung",
    pos: "noun",
    gloss: "kind of cattle",
  },
  {
    head: "Stammgott",
    pos: "noun",
    gloss: "tribal god",
  },
  {
    head: "thiercultus",
    pos: "noun",
    gloss: "animal worship",
  },
  {
    head: "segensgeist",
    pos: "noun",
    gloss: "spirit of blessing",
  },
  {
    head: "speiseopfer",
    pos: "noun",
    gloss: "food offering",
  },
  {
    head: "todesvogel",
    pos: "noun",
    gloss: "bird of death",
  },
  {
    head: "Verwandlungsform",
    pos: "noun",
    gloss: "form of transformation",
  },
  {
    head: "Viehstand",
    pos: "noun",
    gloss: "livestock, stock of cattle",
  },
  {
    head: "Vogesen",
    pos: "proper noun",
    gloss: "the Vosges, mountain range in eastern France",
  },
  {
    head: "Praetorius",
    pos: "proper noun",
    gloss: "Matthäus Prätorius (about 1635 to 1707), author of the Deliciae Prussicae, Usener’s siglum P",
  },
  {
    head: "vorüberziehen",
    pos: "verb",
    gloss: "to pass by",
  },
  {
    head: "wirkungsgebiet",
    pos: "noun",
    gloss: "field of activity, sphere of operation",
  },
  {
    head: "vorarbeiten",
    pos: "noun",
    gloss: "preliminary work, groundwork",
  },
  {
    head: "schulterschmerzen",
    pos: "noun",
    gloss: "shoulder pains",
  },
  {
    head: "sturmesnoth",
    pos: "noun",
    gloss: "peril of a storm",
  },
  {
    head: "Wundarzt",
    pos: "noun",
    gloss: "surgeon",
  },
  {
    head: "Theatiner",
    pos: "noun",
    gloss: "Theatine, member of a Roman Catholic order of clerks regular founded in the sixteenth century; Usener names Andreas the Theatiner",
  },
  {
    head: "Schlagfluss",
    pos: "noun",
    gloss: "stroke, apoplexy",
  },
  {
    head: "steinleiden",
    pos: "noun",
    gloss: "stone disease, the pain of kidney or bladder stones",
  },
  {
    head: "Schutzgottheit",
    pos: "noun",
    gloss: "protective deity, tutelary god",
  },
  {
    head: "Götterwelt",
    pos: "noun",
    gloss: "world of the gods, the gods as a whole",
  },
  {
    head: "Verehrungsweise",
    pos: "noun",
    gloss: "manner of worship",
  },
  {
    head: "Wurschaite",
    pos: "noun",
    gloss: "Wurschaite, a pagan Prussian sacrificial priest, as Usener says after Perlbach’s edition of Simon Grunau",
  },
  {
    head: "Waldgott",
    pos: "noun",
    gloss: "forest god",
  },
  {
    head: "Sonderabdruck",
    pos: "noun",
    gloss: "offprint, separate printing of an article",
  },
  {
    head: "Wiederabdruck",
    pos: "noun",
    gloss: "reprint",
  },
  {
    head: "Viehgott",
    pos: "noun",
    gloss: "cattle god, god of livestock",
  },
  {
    head: "Schwägerchen",
    pos: "noun",
    gloss: "little brother-in-law (Usener’s gloss on dëverìkas, from dëverìs)",
  },
  {
    head: "Schweineschnauze",
    pos: "noun",
    gloss: "pig’s snout",
  },
  {
    head: "Wassernymphe",
    pos: "noun",
    gloss: "water nymph",
  },
  {
    head: "Staatsarchiv",
    pos: "noun",
    gloss: "state archive",
  },
  {
    head: "Sonnenmythos",
    pos: "noun",
    gloss: "sun myth",
  },
  {
    head: "Verszeile",
    pos: "noun",
    gloss: "line of verse",
  },
  {
    head: "Windherr",
    pos: "noun",
    gloss: "wind lord, lord of the winds",
  },
  {
    head: "Wegegott",
    pos: "noun",
    gloss: "god of the roads",
  },
  {
    head: "Bubona",
    pos: "proper noun",
    gloss: "Roman goddess: Usener assumes of Bubona the same as of Epona, that in every stable a niche in the main beam bore her little seated image",
  },
  {
    head: "Epona",
    pos: "proper noun",
    gloss: "Roman goddess worshipped throughout Italy: in all stables a niche was made in the main beam that carried the little seated image of the goddess",
  },
  {
    head: "besem",
    pos: "noun",
    gloss: "Old German form of Besen, ‘brooms’: Praetorius’ god Szlotrazys is the one ‘who handles the besem’, which still keep their full leaves and are used in the bath",
  },
  {
    head: "Brodowski",
    pos: "proper noun",
    gloss: "A source Usener cites, through Schleicher’s Lituanica (Sl), for Lithuanian god names such as Blizgulis, ‘snow god’, Czużė, ‘travel god’, and Javìnė",
  },
  {
    head: "Bezzenberger",
    pos: "proper noun",
    gloss: "A. Bezzenberger, scholar of Lithuanian whom Usener cites for his Lithuanian studies (Lit. forsch., Beiträge) and who reprinted 16th-century Lithuanian and Latvian prints (Göttingen 1874); Usener counts him among the few who treated the god names scientifically",
  },
  {
    head: "Benfeys",
    pos: "proper noun",
    gloss: "Benfey’s journal Orient und Occident, cited for an article by Bühler in the comparison of the thunder god (Indian Parjányas, Old Norse Fjǫrgynn, Slavic Perun)",
  },
  {
    head: "Bretkun",
    pos: "proper noun",
    gloss: "A source whom Usener cites for variant forms of god names (Gurklius for Gurcho, Auszweikus for Auszweitis; Praetorius also has the form Bretkius)",
  },
  {
    head: "Dusburg",
    pos: "proper noun",
    gloss: "Peter von Dusburg, who published the first Prussian chronicle in 1326; he names no gods but gives a short, apt description of the Old Prussian religion, which Usener calls the only real source on Romove",
  },
  {
    head: "Ambrosch",
    pos: "proper noun",
    gloss: "A scholar of Roman religion: Usener says the material on the Roman gods of single acts is so excellently collected and sifted by Ambrosch and Preller that it suffices to illustrate the known facts by one example",
  },
  {
    head: "Antiquitat",
    pos: "proper noun",
    gloss: "Varro’s Antiquitates rerum diuinarum, ‘Antiquities of divine things’: its book XIV used the lists of Roman gods for every occasion, and the Latin church fathers used the compilation for their polemic against paganism",
  },
  {
    head: "fluropfer",
    pos: "noun",
    gloss: "German: field sacrifice, at which, according to Fabius Pictor, the flamen had to invoke Tellus, Ceres and twelve gods",
  },
  {
    head: "Fabius",
    pos: "proper noun",
    gloss: "Fabius Pictor, early Roman writer, on whose statement the flamen at the field sacrifice had to invoke Tellus, Ceres and twelve gods of single acts of the farmer",
  },
  {
    head: "Fabricius",
    pos: "proper noun",
    gloss: "Writer (1611) who describes an old sacrifice to Perkuns for conjuring rain that lasted until his time (Scriptores rerum Livonicarum 2, 441)",
  },
  {
    head: "Bielenstein",
    pos: "proper noun",
    gloss: "A. Bielenstein, who added supplements to Mannhardt’s edition of Lasicius, De diis Samagitarum (Riga 1868)",
  },
  {
    head: "Ehst",
    pos: "proper noun",
    gloss: "Ehst-, old spelling of Estonian: in ‘Liv-, Ehst- und Kurland’ (Livonia, Estonia and Courland) in the title of the Scriptores rerum Livonicarum (Srl)",
  },
  {
    head: "alf",
    pos: "noun",
    gloss: "Praetorius’ word for the Áitvaras: an elf, a flying dragon with a fiery head",
  },
  {
    head: "Babrios",
    pos: "proper noun",
    gloss: "Babrius, Greek fable writer, cited by Usener (fable 48) for the heaps of stones in honour of Hermes that recall Rostowski’s description of stone worship",
  },
  {
    head: "Bojargallen",
    pos: "proper noun",
    gloss: "Place in Prussia: in an official report of 1657 a holy oak stood between Bojargallen and Rudschen, to which Lithuanians made pilgrimages for evil eyes, lame limbs and similar ills",
  },
  {
    head: "Domnau",
    pos: "proper noun",
    gloss: "Place in Prussia: near Domnau lay Patollen (Potollen), where the Augustinian monastery of the Holy Trinity was founded about 1385 by the bishop of Ermland",
  },
  {
    head: "Dünaburg",
    pos: "proper noun",
    gloss: "Dünaburg (Daugavpils): a mission report of the early 17th century concerned the region around Dünaburg and Rositen, where Usching was called a god of horses",
  },
  {
    head: "Eylau",
    pos: "proper noun",
    gloss: "Eylau (Pr. Eylau), a place in old Prussian territory where, Usener learned by chance, the new moon is still greeted by a solemn bow",
  },
  {
    head: "Fjǫrgynn",
    pos: "proper noun",
    gloss: "Old Norse Fjǫrgynn, named by Usener with Indian Parjányas and Slavic Perun as the ancient god figure that corresponds to the Lithuanian Perkúnas",
  },
  {
    head: "Brahmaṇaspati",
    pos: "proper noun",
    gloss: "Sanskrit Brahmaṇaspati, named with Prajāpati and others as later products of reflection, formed with -pati, ‘lord’",
  },
  {
    head: "Benderschen",
    pos: "adjective",
    gloss: "Bender’s (adjective): of Jos. Bender, whose reading patollum Natrimpe of the 1418 document the archivist Joachim confirmed as ‘unquestionable’",
  },
  {
    head: "EWolter",
    pos: "proper noun",
    gloss: "E. Wolter, whose article in the Archiv für slavische Philologie 7 showed that līgo was an imperative call to the sun, which leaps for joy on the morning of the solstice",
  },
  {
    head: "Christag",
    pos: "noun",
    gloss: "Old spelling of Christtag, ‘Christmas’: Einhorn says the Letts sacrificed a goat to the wolves in December, ‘about our Christag’",
  },
  {
    head: "Allerseelentag",
    pos: "noun",
    gloss: "German: All Souls’ Day (2 November), when the great sacrifice called Ilgi was made to Żemininkas",
  },
  {
    head: "Erdherrin",
    pos: "noun",
    gloss: "German: ‘mistress of the earth’, Usener’s rendering of the feminine Żẽmpati",
  },
  {
    head: "feldgöttinen",
    pos: "noun",
    gloss: "German: field goddesses (feldgöttin), as Laukamaat (Lauka mâte) is called",
  },
  {
    head: "blumengöttin",
    pos: "noun",
    gloss: "German: flower goddess, as Plukka mâte is called",
  },
  {
    head: "blumenmütterchen",
    pos: "noun",
    gloss: "German: ‘little flower mother’, the meaning of Szedu-mâmulite, a name of Semes mâte",
  },
  {
    head: "Feuergöttin",
    pos: "noun",
    gloss: "German: fire goddess, as Ugguns mâte is called",
  },
  {
    head: "fichtenmann",
    pos: "noun",
    gloss: "German: ‘fir-tree man’, Usener’s rendering of Puszáitis, a protecting god of sacred groves and trees",
  },
  {
    head: "Akad",
    pos: "abbreviation",
    gloss: "Abbreviation of Akademie, ‘academy’, as in Sitzungsberichte der Berliner Akademie",
  },
  {
    head: "Berl",
    pos: "abbreviation",
    gloss: "Abbreviation of Berliner, ‘of Berlin’, in Sitzungsberr. d. Berl. akad.; Usener cites Weinhold there",
  },
  {
    head: "apr",
    pos: "abbreviation",
    gloss: "Abbreviation of April, as in St George’s day (23 apr.)",
  },
  {
    head: "femin",
    pos: "abbreviation",
    gloss: "Abbreviation of femininum, ‘feminine’",
  },
  {
    head: "abir",
    pos: "conjunction",
    gloss: "In Simon Grunau’s ‘Wurschayto abir Borsskayto’, the name under which the priest Brutteno is deified, the word joining the two names; an old form of German aber, here ‘or’",
  },
  {
    head: "čužoj",
    pos: "adjective",
    gloss: "Russian: čužoj, ‘foreign, strange’, to which Schleicher compared the Slavic loanword Czużė",
  },
  {
    head: "Boué",
    pos: "proper noun",
    gloss: "A. L. Boué (de Villiers), author of La Normandie superstitieuse (Paris–Rouen, 1869 or 70?), from which Usener takes saints of Norman folk belief; he says Boué reports such things ‘with frivolous pleasure’",
  },
  {
    head: "chiragra",
    pos: "noun",
    gloss: "Gout of the hand (Greek-Latin chiragra): Trophimus heals podagra and chiragra",
  },
  {
    head: "Frémi",
    pos: "proper noun",
    gloss: "Christian saint of Normandy folk belief: St Firminus split into several functions, among them s. Frémi le piquant, le mordant, l’engelé, le frémillant or frétillant (the stinging, biting, frostbitten, quivering or wriggling)",
  },
  {
    head: "Firminus",
    pos: "proper noun",
    gloss: "Christian saint, Firminus: in Normandy the people split him into several functions, s. Frémi le piquant, le mordant, l’engelé, le frémillant or frétillant, and s. Accroupi",
  },
  {
    head: "Accroupi",
    pos: "proper noun",
    gloss: "Christian saint of Normandy folk belief, one of the figures into which the people split St Firminus: s. Accroupi heals haemorrhoids",
  },
  {
    head: "Antonius",
    pos: "proper noun",
    gloss: "Antonius, Roman name (Anthony): in Rohde the novelist Antonius Diogenes; in Usener’s lists of saints St Anthony, protector of cattle and above all of pigs, invoked against sores and St Anthony’s fire, and Anthony of Padua, who helps find lost things",
  },
  {
    head: "Augustinus",
    pos: "proper noun",
    gloss: "Augustine of Hippo, Church Father and saint; in Usener’s lists of saints named in the litanies, and in the Vosges invoked against warts",
  },
  {
    head: "Barnabas",
    pos: "proper noun",
    gloss: "Christian saint, apostle Barnabas: in the Vosges (11 June) he is invoked in storms",
  },
  {
    head: "Benedictus",
    pos: "proper noun",
    gloss: "Christian saint, Benedict: in the Vosges (21 March) his medals protect against bewitchment and the devil’s influence, but this is now out of use",
  },
  {
    head: "Fabianus",
    pos: "proper noun",
    gloss: "Christian saint, Fabian: in the Vosges (28 June) he protects from the snares of sorcerers and evil spirits",
  },
  {
    head: "Cosmas",
    pos: "proper noun",
    gloss: "Christian saint, with Damianus patron saint of physicians (Lasicius); in the Vosges (27 Sept) patron of doctors and surgeons, healing chiefly dislocations and broken bones",
  },
  {
    head: "Damianus",
    pos: "proper noun",
    gloss: "Christian saint, with Cosmas patron saint of physicians (Lasicius); in the Vosges (27 Sept) patron of doctors and surgeons, healing chiefly dislocations and broken bones",
  },
  {
    head: "Blasius",
    pos: "proper noun",
    gloss: "Christian saint, Blasius: helps against throat ailments (Lasicius, Roman calendar, 3 Feb); in the Vosges also against the inflammatory effects of poison, la puce maligne, rabies and plague, and protects cattle, especially from throat-sickness (l’étranguillon)",
  },
  {
    head: "Ambrosius",
    pos: "proper noun",
    gloss: "Ambrose of Milan, Church Father and saint, named in the litanies of the Roman Church",
  },
  {
    head: "Anastasia",
    pos: "proper noun",
    gloss: "Christian saint, Anastasia, named in Usener’s list of saints invoked in the litanies of the Roman Church",
  },
  {
    head: "Bartholomaeus",
    pos: "proper noun",
    gloss: "Christian saint, the apostle Bartholomew, named in Usener’s list of saints invoked in the litanies of the Roman Church",
  },
  {
    head: "Bernardus",
    pos: "proper noun",
    gloss: "Christian saint, Bernard, named in Usener’s list of saints invoked in the litanies of the Roman Church",
  },
  {
    head: "Caecilia",
    pos: "proper noun",
    gloss: "Christian saint, Cecilia, named in Usener’s list of saints invoked in the litanies of the Roman Church",
  },
  {
    head: "Afra",
    pos: "proper noun",
    gloss: "Christian saint, Afra: in Lasicius she looks after prostitutes",
  },
  {
    head: "Crispinus",
    pos: "proper noun",
    gloss: "Christian saint, Crispin: patron of cobblers (Lasicius)",
  },
  {
    head: "Erasmus",
    pos: "proper noun",
    gloss: "Christian saint, Erasmus: helps against bellyache (Lasicius)",
  },
  {
    head: "Eulogius",
    pos: "proper noun",
    gloss: "Christian saint, Eulogius: patron of smiths and protector of horses (Lasicius)",
  },
  {
    head: "Eustachius",
    pos: "proper noun",
    gloss: "Christian saint, Eustace: patron of hunters (Lasicius)",
  },
  {
    head: "Florianus",
    pos: "proper noun",
    gloss: "Christian saint, Florian: helps in a fire (Lasicius)",
  },
  {
    head: "Abdon",
    pos: "proper noun",
    gloss: "Christian saint, Abdon (30 July): drives away fleas in the Vosges",
  },
  {
    head: "Anianus",
    pos: "proper noun",
    gloss: "Christian saint, Anianus (17 Nov): helps against scabs in the Vosges",
  },
  {
    head: "Deicolus",
    pos: "proper noun",
    gloss: "Christian saint, Deicolus, called Del in the Vosges (18 Jan): heals cramps",
  },
  {
    head: "Eligius",
    pos: "proper noun",
    gloss: "Christian saint, Eligius (1 Dec): patron of farriers, heals horses in the Vosges",
  },
  {
    head: "Eutropius",
    pos: "proper noun",
    gloss: "Christian saint, Eutropius (30 April): heals dropsy in the Vosges",
  },
  {
    head: "Florentius",
    pos: "proper noun",
    gloss: "Christian saint, Florentius (31 Aug): helps against stomach cramps and colic in the Vosges",
  },
  {
    head: "Bonosa",
    pos: "proper noun",
    gloss: "Christian saint, Bonosa (15 July): in the Roman calendar helps against smallpox",
  },
  {
    head: "Emigdius",
    pos: "proper noun",
    gloss: "Christian saint, Emigdius (9 Aug): in the Roman calendar protects against earthquakes",
  },
  {
    head: "Leskien",
    pos: "proper noun",
    gloss: "Leskien: scholar whose book ‘Bildung der nomina’ (formation of nouns) Usener cites for Lithuanian word formation",
  },
  {
    head: "Grunau",
    pos: "proper noun",
    gloss: "Simon Grunau, author of a Prussian chronicle written 1517 to 1521 in Polish party interest, whose mask M. Toeppen tore off; Usener counts it among the forgeries and notes that he invented gods such as Wurschayto and Szwaybrotto",
  },
  {
    head: "Malecki",
    pos: "proper noun",
    gloss: "Jan Malecki (Meletius or Menecius), pastor in Lyck from 1537 to at least 1567, whose short letter to Georg Sabinus was first printed in 1551; Usener’s siglum M cites him in Scriptores rerum Livonicarum II 389 f. and in Lasicius p. 53 f.",
  },
  {
    head: "Laskowski",
    pos: "proper noun",
    gloss: "Jakob Laskowski, a Polish nobleman who between 1568 and 1572 inspected the conditions in the Żamaitenland as ‘revisor’ and later, at Lasicki’s wish, wrote up his notes on the gods there; the richest reports come from him; Usener’s siglum L",
  },
  {
    head: "L’s",
    pos: "abbreviation",
    gloss: "Usener’s siglum L in the possessive: Laskowski’s report in Lasicius, De diis Samagitarum",
  },
  {
    head: "Lasicius",
    pos: "proper noun",
    gloss: "Jan Lasicki, the Polish statesman who went over to the Reformed church, whose De diis Samagitarum libellus (first print Basel 1615) contains Laskowski’s report on the Żamaiten gods; in §8 Usener summarizes its list of the saints invoked by the Catholic people",
  },
  {
    head: "Guagnini",
    pos: "proper noun",
    gloss: "Guagnini: the ‘literary freebooter’ through whom Lasicki could use some of Stryikowski",
  },
  {
    head: "Lyck",
    pos: "proper noun",
    gloss: "Lyck: the town where Jan Malecki was pastor from 1537 to at least 1567",
  },
  {
    head: "Mitau",
    pos: "proper noun",
    gloss: "Mitau: the town where Paul Einhorn was pastor and superintendent in the first half of the 17th century",
  },
  {
    head: "Gumbinen",
    pos: "proper noun",
    gloss: "Gumbinen: a Prussian place near which, with Bisserkeim, a rather high stone in a pine wood was held holy, and money, clothes and wool were offered on it (Praetorius)",
  },
  {
    head: "Heydekrug",
    pos: "proper noun",
    gloss: "Heydekrug: a Prussian place near which the village name Potrimpen keeps the memory of the god Potrimpus alive",
  },
  {
    head: "Insterburg",
    pos: "proper noun",
    gloss: "Insterburg: a Prussian place near which the village name Potrempchen keeps the memory of the god Potrimpus alive",
  },
  {
    head: "Nadrauen",
    pos: "proper noun",
    gloss: "Nadrauen (Nadrowia): the Old Prussian region in which Gabjauja was still worshipped in the 17th century, and in which Peter von Dusburg places Romow",
  },
  {
    head: "Nesselmann",
    pos: "proper noun",
    gloss: "Nesselmann: scholar cited by Usener for the meanings of Lithuanian words, for instance nẽganda and valginu",
  },
  {
    head: "Mielcke",
    pos: "proper noun",
    gloss: "Mielcke: a source whose spellings of Lithuanian god names Usener cites, for instance Girýstis, Melletėlė and Żembarys",
  },
  {
    head: "JVoigt",
    pos: "proper noun",
    gloss: "Joh. Voigt, author of the Geschichte Preussens; in the Collatio of 1418 he read ‘Pacullum Patrimpe’, but the correct reading is Patollum Natrimpe",
  },
  {
    head: "Jagić",
    pos: "proper noun",
    gloss: "V. Jagić, editor of the Archiv für slavische philologie (Berlin, 1876 ff.), which Usener cites as A",
  },
  {
    head: "Krek",
    pos: "proper noun",
    gloss: "Krek: scholar whose Einleitung in die slavische Litteraturgeschichte Usener cites for Lada being a refrain in songs",
  },
  {
    head: "Narbutt",
    pos: "proper noun",
    gloss: "Narbutt: author of a Mitologia Litewska, which Usener leaves out of account",
  },
  {
    head: "JGrimm",
    pos: "proper noun",
    gloss: "J. Grimm: Jacob Grimm, whose Kleinere Schriften Usener cites on the antiquity of the god Perkuns",
  },
  {
    head: "HWIssendorff",
    pos: "proper noun",
    gloss: "H. Wissendorff, who wrote on Latvian mythology in the Revue des traditions populaires (1892, 1893); he tries to show Usching a light god",
  },
  {
    head: "Hiärn",
    pos: "proper noun",
    gloss: "Hiärn: author cited for the cult of the house snake in the Monumenta Livoniae antiquae 1, 37",
  },
  {
    head: "Malalas",
    pos: "proper noun",
    gloss: "Malalas: the chronicle of Malalas, cited in its Russian adaptation of 1261 (Wolter) for the Lithuanian god names Teljawelik and Żevoruna",
  },
  {
    head: "Lituanica",
    pos: "proper noun",
    gloss: "Lituanica: Schleicher’s work in the Wiener sitzungsberichte 1853, vol. XI, 76 ff., cited as Sl",
  },
  {
    head: "Ioh",
    pos: "abbreviation",
    gloss: "Ioh.: abbreviation of Iohannes, as in ‘Ioh. Lasicii Poloni de diis Samagitarum libellus’",
  },
  {
    head: "Math",
    pos: "abbreviation",
    gloss: "Math.: abbreviated first name of Stryikowski, ‘Math. Stryikowski’, canonicus in the Żamaitenland, whose Polish chronicle appeared in 1582",
  },
  {
    head: "Liv",
    pos: "abbreviation",
    gloss: "Liv.: abbreviation of Livland (Livonia), as in the title Scriptores rerum Livonicarum, which collects chronicles from ‘Liv-, Ehst- und Kurland’ (Livonia, Estonia and Courland)",
  },
  {
    head: "Leipz",
    pos: "abbreviation",
    gloss: "Leipz.: abbreviation of Leipzig, in ‘Riga u. Leipz. 1848’, the place of publication of Scriptores rerum Livonicarum II",
  },
  {
    head: "Indogerm",
    pos: "abbreviation",
    gloss: "Indogerm.: abbreviation of Indogermanische, as in Hirt, Indogerm. forsch. (Indogermanische Forschungen) 1, 480 f.",
  },
  {
    head: "königsb",
    pos: "abbreviation",
    gloss: "königsb.: abbreviation of königsberger, ‘of Königsberg’, as in ‘königsb. archivs’, the Königsberg archive",
  },
  {
    head: "Lit.-d.",
    pos: "abbreviation",
    gloss: "Lit.-d.: abbreviation of litauisch-deutsch, as in Kurschat’s Lit.-d. wtb., the Lithuanian–German dictionary",
  },
  {
    head: "livländisch",
    pos: "adjective",
    gloss: "German: Livonian, of Livland",
  },
  {
    head: "gottchen",
    pos: "noun",
    gloss: "German: ‘little god’; the Lithuanian diminutive deiváitis, ‘little god’, served to denote Perkuns",
  },
  {
    head: "haselruthe",
    pos: "noun",
    gloss: "German: hazel rod",
  },
  {
    head: "gartenmutter",
    pos: "noun",
    gloss: "German: ‘garden mother’, the Latvian garden goddess Dárſa mâte (‘Daarsa maat, garden mother’)",
  },
  {
    head: "Georgstage",
    pos: "noun",
    gloss: "German: St George’s day (23 April), on which the sacrifice to Pergubrius is offered",
  },
  {
    head: "getrayds",
    pos: "noun",
    gloss: "German (old spelling): grain, as in Brodowski’s ‘Zemes pati, goddess of grain’",
  },
  {
    head: "Laumeabend",
    pos: "noun",
    gloss: "German: ‘Laume evening’, Thursday evening, Laumiũ vákars, when the Laumės appear and one must not spin or work",
  },
  {
    head: "liebesgram",
    pos: "noun",
    gloss: "German: lovesickness; St Sabina heals all pains, especially lovesickness",
  },
  {
    head: "Nodotus",
    pos: "proper noun",
    gloss: "Roman god (indigitamenta) of the formation of knots on the stalks of grain, with Nodutis",
  },
  {
    head: "Hostilina",
    pos: "proper noun",
    gloss: "Roman god (indigitamenta) of the even growth of the ears",
  },
  {
    head: "Lactans",
    pos: "proper noun",
    gloss: "Roman god (indigitamenta) of the formation of the grains while they are still milky (lactescentia frumenta), also called Lacturnus",
  },
  {
    head: "Mellonia",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) of honey and the beehive",
  },
  {
    head: "Numa",
    pos: "proper noun",
    gloss: "Numa, the early Roman king, since whom, according to Pliny, nat. hist. 18, 8, Seia and Segetia were worshipped",
  },
  {
    head: "Grassmann",
    pos: "proper noun",
    gloss: "Grassmann: scholar who took the Roman indigitamenta gods for feeble afterbirths of a folk religion stunted in its development",
  },
  {
    head: "Iohannes",
    pos: "proper noun",
    gloss: "John: St John the Baptist or St John the Evangelist; in Usener’s lists of saints the Evangelist protects against poisoning, the Baptist (24 June) heals eye ailments and guards the herds, and John and Paul protect the seed",
  },
  {
    head: "Laurentius",
    pos: "proper noun",
    gloss: "Christian saint Lawrence, who helps against shoulder pains (Lasicius) and heals burns (Vosges, 10 August)",
  },
  {
    head: "Matthaeus",
    pos: "proper noun",
    gloss: "Christian saint Matthew the apostle; also the first name of Matthaeus Praetorius (lived about 1635 to 1707), author of the Deliciae Prussicae",
  },
  {
    head: "Gregorius",
    pos: "proper noun",
    gloss: "Christian saint Gregory, patron saint of the pupils (Lasicius)",
  },
  {
    head: "Martinus",
    pos: "proper noun",
    gloss: "Christian saint Martin, who preserves from want and poverty (Lasicius)",
  },
  {
    head: "Gervasius",
    pos: "proper noun",
    gloss: "Christian martyr Gervasius, named with Protasius among the saints invoked in the litanies of the Roman Church",
  },
  {
    head: "Ioseph",
    pos: "proper noun",
    gloss: "Christian saint Joseph, named among the saints invoked in the litanies of the Roman Church",
  },
  {
    head: "Languit",
    pos: "proper noun",
    gloss: "In the Vosges, a popular ‘saint’ placed beside St Vitus, together with Mort",
  },
  {
    head: "Mort",
    pos: "proper noun",
    gloss: "In the Vosges, a popular ‘saint’ placed beside St Vitus, together with Languit",
  },
  {
    head: "Gallus",
    pos: "proper noun",
    gloss: "Gallus, Latin name: in Rohde the elegiac poet Cornelius Gallus; in Lasicius’ list of saints St Gall, who protects the geese",
  },
  {
    head: "Georgius",
    pos: "proper noun",
    gloss: "Christian saint George, invoked to protect the cattle at the first driving out (Praetorius)",
  },
  {
    head: "Gertrudis",
    pos: "proper noun",
    gloss: "Christian saint Gertrude, who drives the mice from the distaff (Lasicius)",
  },
  {
    head: "Goar",
    pos: "proper noun",
    gloss: "Christian saint Goar, patron of the potters (Lasicius)",
  },
  {
    head: "Gutmannus",
    pos: "proper noun",
    gloss: "Christian saint Gutmannus, of the tailors (Lasicius)",
  },
  {
    head: "Ita",
    pos: "proper noun",
    gloss: "Christian saint Ita, who helps against headache (Lasicius)",
  },
  {
    head: "Jodocus",
    pos: "proper noun",
    gloss: "Christian saint Jodocus, who helps against grain blight (Lasicius)",
  },
  {
    head: "Margarita",
    pos: "proper noun",
    gloss: "Christian saint Margaret, who helps in childbirth (Lasicius)",
  },
  {
    head: "Otilia",
    pos: "proper noun",
    gloss: "Christian saint Odilia, who helps with eye ailments (Lasicius)",
  },
  {
    head: "Hilarius",
    pos: "proper noun",
    gloss: "Christian saint Hilary (14 January), who protects the cattle and keeps them from contagion (Vosges)",
  },
  {
    head: "Hubertus",
    pos: "proper noun",
    gloss: "Christian saint Hubert (3 November), patron of the hunters, who heals the bite of mad dogs (Vosges)",
  },
  {
    head: "Idoux",
    pos: "proper noun",
    gloss: "Christian saint Hildulfus (3 September), in popular speech Idoux, patron of fools and idiots (Vosges)",
  },
  {
    head: "Ivo",
    pos: "proper noun",
    gloss: "Christian saint Ivo (19 May), patron of the advocates (Vosges)",
  },
  {
    head: "Lambertus",
    pos: "proper noun",
    gloss: "Christian saint Lambert (17 September), who prevents the frost from harming the millet (Vosges)",
  },
  {
    head: "liens",
    pos: "noun",
    gloss: "French: ‘bonds’, in Pierre-ès-liens, Petrus in uinculis (1 August), who spellbinds the thieves and forces them to return the stolen goods (Vosges)",
  },
  {
    head: "Guérin",
    pos: "proper noun",
    gloss: "Quirinus in popular speech (4 June), Christian saint who protects the herds from contagious diseases and heals rabies (Vosges)",
  },
  {
    head: "Golbert",
    pos: "proper noun",
    gloss: "Valbertus in popular speech (2 May), Christian saint who heals a kind of gout and swellings (Vosges)",
  },
  {
    head: "Liborius",
    pos: "proper noun",
    gloss: "Christian saint Liborius (23 July), who relieves stone ailments (Roman church calendar)",
  },
  {
    head: "Maurus",
    pos: "proper noun",
    gloss: "Christian saint Maurus (15 January), who heals hip pain and rheumatism (Roman church calendar)",
  },
  {
    head: "Plotelscii",
    pos: "proper noun",
    gloss: "Latin genitive: in Lasicius ‘agri Plotelscii’, the district of which Kirnis is the special protecting god",
  },
  {
    head: "Pollux",
    pos: "proper noun",
    gloss: "Pollux, one of the divine twins Castor and Pollux, with whom the Prussian Agenda of 1530 equates Bardoayts",
  },
  {
    head: "Saturnus",
    pos: "proper noun",
    gloss: "Saturn, the Roman god, whom the Prussian Agenda of 1530 equates with Occopirmus",
  },
  {
    head: "Silvanus",
    pos: "proper noun",
    gloss: "Silvanus, the Roman god of woods; Usener gives Girýstis, the Lithuanian forest god, as Silvanus",
  },
  {
    head: "Stryikowski",
    pos: "proper noun",
    gloss: "Math. Stryikowski, a canon in Żamaitenland, whose Polish chronicle appeared in 1582; Usener cites it for many Lithuanian god names, by the pages of Mannhardt’s edition (Mh 106)",
  },
  {
    head: "Rostowski",
    pos: "proper noun",
    gloss: "The Jesuit Rostowski, who has from the acts of his order reports on Lithuanian cults (oak and linden offerings, the Lar Dimstipa, the sacred fire of Perkuns); Usener cites him through Brückner (A 9, 33. 35)",
  },
  {
    head: "Veckenstedt",
    pos: "proper noun",
    gloss: "Edmund Veckenstedt, editor of Die Mythen, Sagen und Legenden der Żamaiten (2 vols., Heidelberg 1883); Usener notes that he learned how hard it is to get reliable reports of folk tradition from half-educated informants, and cites Bezzenberger’s explanations printed in the book (2, 241. 254)",
  },
  {
    head: "Wolter",
    pos: "proper noun",
    gloss: "E. Wolter, whose articles in the Archiv für slavische Philologie Usener cites for the Russian Malalas version with Lithuanian gods (A 9, 638) and for the Latvian līgo call to the sun (A 7, 629 ff.)",
  },
  {
    head: "Schleicher",
    pos: "proper noun",
    gloss: "Schleicher, whom Usener names among those who treated Lithuanian god names scientifically and with deeper knowledge of the language; his Berichte aus Litauen (Sb) and Lituanica (Sl) appeared in the Vienna Sitzungsberichte",
  },
  {
    head: "Pierson",
    pos: "proper noun",
    gloss: "W. Pierson, who made the extract from Praetorius’ manuscript, Deliciae Prussicae oder Preussische schaubühne (Berlin 1871), that Usener cites as P",
  },
  {
    head: "Perlbach",
    pos: "proper noun",
    gloss: "Perlbach, who with others edited Simon Grunau’s Preussische Chronik (Leipzig 1876 ff.); Usener cites his notes to Grunau",
  },
  {
    head: "Schwenck",
    pos: "proper noun",
    gloss: "Schwenck, named by Usener with Töppen and Bender among those who discussed the Lithuanian god names mostly in a dilettantish way",
  },
  {
    head: "Solmsen",
    pos: "proper noun",
    gloss: "Felix Solmsen, Usener’s colleague, who readily gave him linguistic help for his Lithuanian list",
  },
  {
    head: "Rhesa",
    pos: "proper noun",
    gloss: "Rhesa, whose edition of the Dainos (p. 316) Usener cites for popular sayings such as ‘Perkúnas griáuja’, Perkúnas thunders",
  },
  {
    head: "Weinhold",
    pos: "proper noun",
    gloss: "Weinhold, whose paper in the Sitzungsberichte of the Berlin Academy 1891, p. 549, Usener cites for the kriwũlė, the crooked staff with which a village is summoned",
  },
  {
    head: "Rückert",
    pos: "proper noun",
    gloss: "Rückert, whose Gedichte (book III, section 7) have ‘mother sun’ speak to her escaped children, the seven planets",
  },
  {
    head: "Wissendorff",
    pos: "proper noun",
    gloss: "H. Wissendorff, who in the Revue des traditions populaires 1893 finds Latvian auka ‘storm’ in the first element of the god name Occopirmus",
  },
  {
    head: "Ullmann",
    pos: "proper noun",
    gloss: "Ullmann, compiler of a Latvian lexicon, which Usener cites for leetõns and leetuwens, ‘nightmare demon’",
  },
  {
    head: "Sauvé",
    pos: "proper noun",
    gloss: "L. F. Sauvé, author of Le folk-lore des Hautes-Vosges (Paris 1889), the source of Usener’s list of saints in the French Vosges",
  },
  {
    head: "Preller",
    pos: "proper noun",
    gloss: "Ludwig Preller, German classical scholar, author of the Römische Mythologie (revised by H. Jordan) that Usener cites",
  },
  {
    head: "Pictor",
    pos: "proper noun",
    gloss: "Fabius Pictor, on whose authority twelve gods besides Tellus and Ceres were to be invoked by the flamen at the field sacrifice",
  },
  {
    head: "Varro",
    pos: "proper noun",
    gloss: "Marcus Terentius Varro, Roman scholar, whose Antiquitates rerum diuinarum drew on the pontifical indigitamenta",
  },
  {
    head: "varronisch",
    pos: "adjective",
    gloss: "German: Varronian, from Varro; ‘die Varronische überlieferung’ is the tradition through Varro that supplements the list of gods",
  },
  {
    head: "Polentz",
    pos: "proper noun",
    gloss: "Georg Polentz, one of the two bishops who in the preface to the Prussian Kirchenagende of 1530 name gods compared with Roman ones",
  },
  {
    head: "Speratus",
    pos: "proper noun",
    gloss: "Paulus Speratus, one of the two bishops who in the preface to the Prussian church agenda (order of service) of 1530 name gods compared with Roman ones",
  },
  {
    head: "Sabinus",
    pos: "proper noun",
    gloss: "Georg Sabinus, to whom Malecki’s short letter, first printed in 1551, is addressed",
  },
  {
    head: "Sim",
    pos: "abbreviation",
    gloss: "Abbreviation of Simon, in ‘Sim. Grunau’, Simon Grunau",
  },
  {
    head: "Scrr.",
    pos: "abbreviation",
    gloss: "Abbreviation of Scriptores (‘writers’), as in Scrr. rer. Pruss., the Scriptores rerum Prussicarum",
  },
  {
    head: "Pruss",
    pos: "abbreviation",
    gloss: "Abbreviation of Prussicarum, ‘Prussian’, in Scrr. rer. Pruss., Scriptores rerum Prussicarum",
  },
  {
    head: "Pyth.",
    pos: "abbreviation",
    gloss: "Abbreviation of Pindar’s Pythian Odes, which Usener cites (Pyth. 4, 213) for πότνια ὀξυτάτων βελέων",
  },
  {
    head: "Thuk.",
    pos: "abbreviation",
    gloss: "Abbreviation of Thukydides (Thucydides), cited (1, 136) for the suppliant who puts himself under the protection of the gods of the hearth",
  },
  {
    head: "Pseud",
    pos: "abbreviation",
    gloss: "Abbreviation of Pseudolus, the comedy of Plautus, cited (178, 190) for ‘annuos penus’ and ‘frumentum’",
  },
  {
    head: "Plautus",
    pos: "proper noun",
    gloss: "Plautus, Roman comic poet",
  },
  {
    head: "Parjányas",
    pos: "proper noun",
    gloss: "Indic name of the thunder god, which Usener sets beside Old Norse Fjǫrgynn and Slavic Perun as kin of Perkúnas",
  },
  {
    head: "Prajāpati",
    pos: "proper noun",
    gloss: "Sanskrit divine name, which Usener names with Brahmaṇaspati as a late product of reflection, like the Lithuanian compounds in -patis",
  },
  {
    head: "Rigaer",
    pos: "adjective",
    gloss: "German: of Riga; the Riga provincial statutes of 1428 attest the Latvian worship of the thunder god (‘a tonitruo quod deum suum appellant’)",
  },
  {
    head: "Rudschen",
    pos: "proper noun",
    gloss: "Place named in an official report of 1657 about a holy oak ‘between Bojargallen and Rudschen’, to which Lithuanians made pilgrimages",
  },
  {
    head: "Zosim",
    pos: "proper noun",
    gloss: "Name by which, according to Lasicius, the Russians call the bee god Babilos",
  },
  {
    head: "Wehlau",
    pos: "proper noun",
    gloss: "Place near which, according to the archivist Dr. Joachim (quoted by Usener), lies the village Podollen",
  },
  {
    head: "Podollen",
    pos: "proper noun",
    gloss: "Village near Wehlau, cited by Usener beside the place name Patollen, Potollen near Domnau, in connection with the god Patollum",
  },
  {
    head: "Samogitien",
    pos: "proper noun",
    gloss: "German name of Samogitia, the Lithuanian lowland of the Żamaiten (Usener’s ‘Samogitien’), where the vė̃lės are ghostly figures of the dead",
  },
  {
    head: "żamaitenlands",
    pos: "proper noun",
    gloss: "Genitive of Żamaitenland, Samogitia (Usener’s spelling), whose conditions Laskowski examined as ‘revisor’ between 1568 and 1572",
  },
  {
    head: "sturmwind",
    pos: "noun",
    gloss: "German: storm wind; áudra is ‘storm wind, storm flood’",
  },
  {
    head: "reisegott",
    pos: "noun",
    gloss: "German: god of travel, as Brodowski’s Czużė is called",
  },
  {
    head: "todesgöttin",
    pos: "noun",
    gloss: "German: goddess of death, as Giltinė is called",
  },
  {
    head: "viehgöttin",
    pos: "noun",
    gloss: "German: cattle goddess, as Lůpa mâte, the Latvian ‘Lopemaat’, is called",
  },
  {
    head: "waldkulte",
    pos: "noun",
    gloss: "German: forest cults; ‘Feld- u. waldkulte’ is cited after Mh 163 for the grove consecrated to Mâjas kungs",
  },
  {
    head: "taufact",
    pos: "noun",
    gloss: "German: baptism, the act of baptism (modern Taufakt), at which Żemyna is offered to (Praetorius)",
  },
  {
    head: "todtencult",
    pos: "noun",
    gloss: "German: cult of the dead (modern Totenkult), in which Żemyna is offered to (Praetorius)",
  },
  {
    head: "stäupung",
    pos: "noun",
    gloss: "German: flogging, whipping; in the bath, with a leafy birch rod",
  },
  {
    head: "provinzialblätter",
    pos: "noun",
    gloss: "German: provincial papers; ‘N. Preuss. provinzialblätter’ is the Neue Preussische Provinzialblätter, cited (1846) for the official report on the plague goddess Diedeweytte",
  },
  {
    head: "Padua",
    pos: "proper noun",
    gloss: "Italian city: Antonius von Padua (13 June) helps find lost things again (Vosges, after Sauvé)",
  },
  {
    head: "Vallombrosa",
    pos: "proper noun",
    gloss: "Vallombrosa: Torellus, ‘hermit of Vallombrosa’ (16 March), protects women in childbirth (Roman calendar)",
  },
  {
    head: "Romanum",
    pos: "adjective",
    gloss: "Latin: Roman; in ‘Martyrologium Romanum’, the Roman martyrology, to which Usener cannot trace the Norman saint Pâti",
  },
  {
    head: "Sebastianus",
    pos: "proper noun",
    gloss: "Christian saint: in Lasicius drives away the plague; in the Vosges (20 Jan) patron of marksmen and protector of cattle, hardly named now; in the Roman calendar (20 Jan) protects against the plague",
  },
  {
    head: "Vincentius",
    pos: "proper noun",
    gloss: "Christian saint: in Lasicius brings back what is lost; also in the litany list of saints",
  },
  {
    head: "Urbanus",
    pos: "proper noun",
    gloss: "Christian saint: in Lasicius cares for wine; in the Vosges (25 May) protects against hoarfrost and night frost, his name now almost forgotten",
  },
  {
    head: "Valentinus",
    pos: "proper noun",
    gloss: "Christian saint: in Lasicius heals epilepsy; in the Vosges (14 Feb) the saint of lovers",
  },
  {
    head: "Protasius",
    pos: "proper noun",
    gloss: "Christian saint: martyr named with Gervasius in the litany list of saints",
  },
  {
    head: "Thaddaeus",
    pos: "proper noun",
    gloss: "Christian saint: apostle in the litany list of saints",
  },
  {
    head: "Vit",
    pos: "proper noun",
    gloss: "Christian saint: Vitus, to whom in the Vosges people have set Languit and Mort at his side",
  },
  {
    head: "Pâti",
    pos: "proper noun",
    gloss: "Christian saint of Normandy: s. Pâti heals rheumatism; Usener cannot trace him to a saint of the Martyrologium Romanum",
  },
  {
    head: "Pelagius",
    pos: "proper noun",
    gloss: "Christian saint: in Lasicius protects the cattle",
  },
  {
    head: "Petronella",
    pos: "proper noun",
    gloss: "Christian saint: in Lasicius helps against fever",
  },
  {
    head: "Romanus",
    pos: "proper noun",
    gloss: "Christian saint: in Lasicius heals the possessed",
  },
  {
    head: "Vendelinus",
    pos: "proper noun",
    gloss: "Christian saint: in Lasicius cares for the sheep",
  },
  {
    head: "Prix",
    pos: "proper noun",
    gloss: "Christian saint: in the Vosges s. Prix (24 Jan) is, like Lambertus, favourable to millet",
  },
  {
    head: "Theobald",
    pos: "proper noun",
    gloss: "Christian saint: in the Vosges Theobald (Thibaud, 1 July) heals ‘the rose’, an ailment",
  },
  {
    head: "Valbertus",
    pos: "proper noun",
    gloss: "Christian saint: in the Vosges Valbertus (called Golbert, 2 May) heals a kind of gout and swellings",
  },
  {
    head: "Romana",
    pos: "proper noun",
    gloss: "Christian saint: Francisca Romana (9 March) heals inflammations of the breast (Roman calendar)",
  },
  {
    head: "Piccolomini",
    pos: "proper noun",
    gloss: "Christian saint: Joachim Piccolomini (16 April) stills cramps (Roman calendar)",
  },
  {
    head: "Torellus",
    pos: "proper noun",
    gloss: "Christian saint: Torellus, hermit of Vallombrosa (16 March), protects women in childbirth (Roman calendar)",
  },
  {
    head: "Trophimus",
    pos: "proper noun",
    gloss: "Christian saint: Trophimus (29 Dec) heals podagra and chiragra (Roman calendar)",
  },
  {
    head: "Quirinus",
    pos: "proper noun",
    gloss: "Christian saint: in the Vosges Quirinus (in popular speech Guérin, 4 June) protects the herds from infectious diseases and heals rabies",
  },
  {
    head: "Proserpina",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) of the germination and breaking forth of the seed; Usener says she must have been more than a shadowy name in older times if she could fuse with Greek Persephone",
  },
  {
    head: "Seia",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) of the sown grain under the earth; Pliny names her with Segetia among the gods honoured since Numa whose images stood in the circus",
  },
  {
    head: "Segetia",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta), named by Pliny with Seia among the gods honoured since Numa whose images stood in the circus; a coin of Salonina shows her standing in a temple",
  },
  {
    head: "Segesta",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) of the growth of the seed",
  },
  {
    head: "Volutina",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) of the development of the still closed flower spikes of the grain",
  },
  {
    head: "Patelena",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) of the opening of the flower spikes and the sprouting of the ear",
  },
  {
    head: "Pomonus",
    pos: "proper noun",
    gloss: "Roman god (indigitamenta) of tree culture, with Pomona, who had a sanctuary near Rome and a special flamen",
  },
  {
    head: "Runcina",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta), named beside the Subruncinator, the god of the grubbing out of weeds",
  },
  {
    head: "Sterculinius",
    pos: "proper noun",
    gloss: "Roman god (indigitamenta) of the manuring of the field (Servius: ‘a stercoratione Sterculinius’), also called Sterces, Stercutus, Sterculus or Sterculius",
  },
  {
    head: "Terensis",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) of the threshing on the threshing floor, perhaps once paired with a god Terentius; Arnobius has an old corruption ‘noduterensis’ from Nodutus Terensis (Usener’s note)",
  },
  {
    head: "Tutulina",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) of the keeping of the stored grain, also Tutilina; Tertullian names Tutulina with Messia as an addition to the gods in the circus",
  },
  {
    head: "Salonina",
    pos: "proper noun",
    gloss: "Salonina, on whose coin Segetia is shown standing in a temple",
  },
  {
    head: "porcae",
    pos: "noun, plural",
    gloss: "Latin: field ridges, the raised beds of the ploughed field, thrown up at the third and final ploughing, when the furrows (lirae) are drawn",
  },
  {
    head: "Potollen",
    pos: "proper noun",
    gloss: "Place name Patollen, Potollen near Domnau, where an Augustinian monastery of the Holy Trinity, founded by the Bishop of Ermland about 1385, once stood; the name occurs until 1465 and the place is now called Gr. Waldeck; Archivrath Joachim recalls it for the god Patollum",
  },
  {
    head: "Wassergöttin",
    pos: "noun",
    gloss: "German: water goddess, as Údens mâte is called",
  },
  {
    head: "Silvius",
    pos: "proper noun",
    gloss: "Aeneas Silvius, who at Basel had Jerome of Prague tell him of the Lithuanian pagans in his Historia de Europa (c. XXVI); he reports the serpent cult",
  },
  // Usener §§9–14: Greek gods, heroes, persons and places
  {
    head: "Erechtheus",
    pos: "proper noun",
    gloss: "Attic hero and god, worshipped on the Acropolis with Athena; the Erechtheion is named after him. The name is analysed as ‘breaker’ (stem ἐρεκ-, ‘break, tear apart’); he is later merged with Poseidon, and the epithet ‘earth-born’ is given to him in Herodotus",
  },
  {
    head: "Charis",
    pos: "proper noun",
    gloss: "Greek Charis (plural Charites, German Chariten): the Graces, goddesses of grace and festive joy, imagined in twos or threes; in Hesiod’s Theogony they are named Aglaia, Euphrosyne and Thalia, and the old Attic pair is Auxo and Hegemone",
  },
  {
    head: "Kurotrophos",
    pos: "proper noun",
    gloss: "Greek ‘nurse of boys and children’ (κουροτρόφος), a goddess of Athenian cult who received sacrifice with Athena Polias and Pandrosos; she is also a type in art, a seated or standing woman holding a child",
  },
  {
    head: "Pandrosos",
    pos: "proper noun",
    gloss: "Attic goddess, one of the three daughters of Kekrops with Aglauros and Herse; her name means ‘all-bedewing’, a goddess of the spring rain that brings growth, and her temple was the Pandroseion on the Acropolis",
  },
  {
    head: "Erichthonios",
    pos: "proper noun",
    gloss: "Attic hero, the child born from the earth whom Athena hid in a chest entrusted to the daughters of Kekrops; the name is read as ἐρικ-χθον-, ‘earth-tearer’",
  },
  {
    head: "Aglauros",
    pos: "proper noun",
    gloss: "Attic heroine, one of the three daughters of Kekrops; in the tradition from Philochoros she gave her life for the fatherland in the war of Eumolpos against Erechtheus, and her sanctuary lay below the north slope of the Acropolis, where the ephebes swore their oath (Agraulos is the variant spelling)",
  },
  {
    head: "Aigina",
    pos: "proper noun",
    gloss: "Aigina, island in the Saronic Gulf; the cult of Damia and Auxesia was brought there from Epidauros according to Herodotus’ account",
  },
  {
    head: "Thallo",
    pos: "proper noun",
    gloss: "Attic goddess, one of the two Horai honoured at Athens with Karpo, goddess of sprouting fruit; her name is synonymous with Thalia",
  },
  {
    head: "Auxesia",
    pos: "proper noun",
    gloss: "Greek goddess of growth, paired with Damia (Spartan Damoia) in the cult of the Peloponnese and Aigina",
  },
  {
    head: "Hegemone",
    pos: "proper noun",
    gloss: "Greek ‘the leader’: one of the old Attic Charites, paired with Auxo and named with them in the ephebes’ oath",
  },
  {
    head: "Herse",
    pos: "proper noun",
    gloss: "Attic heroine, one of the three daughters of Kekrops with Aglauros and Pandrosos, who were given the chest with Erichthonios to keep",
  },
  {
    head: "Kalligeneia",
    pos: "proper noun",
    gloss: "Greek goddess of birth invoked at the Thesmophoria, whose name is the title of the third day of that festival (τὰ Καλλιγένεια); ancient scholars guessed variously Ge or Demeter behind it",
  },
  {
    head: "Kekrops",
    pos: "proper noun",
    gloss: "Legendary snake-footed, earth-born first king of Athens and founder of the Kekropia, the Acropolis; father of Aglauros, Herse and Pandrosos, with a shrine (Kekropion) beside the Pandroseion; Usener links the name to καρπός ‘fruit’",
  },
  {
    head: "Polias",
    pos: "proper noun",
    gloss: "Greek ‘of the city’, in Athena Polias: Athena as the protecting goddess of the Athenian citadel, whose old temple on the Acropolis adjoined the Pandroseion with the sacred olive tree",
  },
  {
    head: "Auxo",
    pos: "proper noun",
    gloss: "Attic goddess of growth, one of the old Attic Charites with Hegemone, who embodies the same idea as Auxesia; named with Thallo and Hegemone in the ephebes’ oath",
  },
  {
    head: "Damia",
    pos: "proper noun",
    gloss: "Greek goddess of the Peloponnese and Aigina, paired with Auxesia (Spartan form Damoia); in the passage a goddess of the light of heaven",
  },
  {
    head: "Epidaurier",
    pos: "noun",
    gloss: "The Epidaurians, people of Epidauros, who in Herodotus’ story set up the images of Damia and Auxesia on the advice of the Delphic oracle",
  },
  {
    head: "Karpo",
    pos: "proper noun",
    gloss: "Attic goddess, one of the two Horai with Thallo; her name means ‘fruit’, the goddess of ripening fruit",
  },
  {
    head: "Opaon",
    pos: "proper noun",
    gloss: "God of Cyprus honoured at Amargetti near Paphos, mostly as Opaon Melanthios; the name is derived from ὀπώρα, ὀπός ‘juice’, so ‘the ripener of fruit’",
  },
  {
    head: "Aglaïa",
    pos: "proper noun",
    gloss: "Greek ‘the bright’ (of shimmering splendour), one of the three Charites in Hesiod, a goddess of heavenly light",
  },
  {
    head: "Diomedes",
    pos: "proper noun",
    gloss: "Greek hero’s name; here the hero whose temple at Salamis on Cyprus stood in one sacred precinct with those of Athene and Agraulos, where a human sacrifice was made until the time of Tiberius",
  },
  {
    head: "Eirene",
    pos: "proper noun",
    gloss: "Greek goddess Peace, daughter of Zeus and Themis in Hesiod’s Theogony, shown by Kephisodotos as a kindly maternal goddess",
  },
  {
    head: "Erechtheion",
    pos: "noun",
    gloss: "The Erechtheion, the old temple of Athena Polias on the Acropolis of Athens, named after Erechtheus",
  },
  {
    head: "Plutarch",
    pos: "proper noun",
    gloss: "Plutarch, Greek biographer and essayist (about AD 46 – after 119)",
  },
  {
    head: "Themis",
    pos: "proper noun",
    gloss: "Greek goddess of right and custom, mother with Zeus of Eirene in Hesiod’s Theogony",
  },
  {
    head: "Thesmophorien",
    pos: "noun",
    gloss: "The Thesmophoria, Greek festival of Demeter celebrated by women; at Athens its third day was named Kalligeneia",
  },
  {
    head: "Boedromion",
    pos: "proper noun",
    gloss: "Attic month (about September–October), in which the great Eleusinia were held",
  },
  {
    head: "Butes",
    pos: "proper noun",
    gloss: "Attic hero, brother of Erechtheus and forefather of the Eteobutadai, with an altar in the Erechtheion and his own priest; ‘cattle-herder’",
  },
  {
    head: "Dionysostheater",
    pos: "noun",
    gloss: "The theatre of Dionysos at Athens, below the south slope of the Acropolis",
  },
  {
    head: "Eleusinien",
    pos: "proper noun",
    gloss: "The great Eleusinia, the festival of Demeter at Eleusis held in the month Boedromion, with the jeering at the bridge (γεφυρισμοί)",
  },
  {
    head: "Lakedaimon",
    pos: "proper noun",
    gloss: "Lakedaimon, the land of Sparta in Laconia",
  },
  {
    head: "Mnesilochos",
    pos: "proper noun",
    gloss: "Character in Aristophanes’ Thesmophoriazusae, who calls on the Genetyllides",
  },
  {
    head: "Selinus",
    pos: "proper noun",
    gloss: "Selinus, name of Greek towns, the best known on the south coast of Sicily; the old dedication to Maleates that Usener cites (IGA 57) comes from the Selinus in Laconia",
  },
  {
    head: "Taletitas",
    pos: "proper noun",
    gloss: "Epithet of Zeus at Sparta (Zeus Taletitas), tied to the peak Taleton on Taygetos",
  },
  {
    head: "Triptolemos",
    pos: "proper noun",
    gloss: "Hero of the Attic Demeter myth and also a god, as his temple and priesthood show",
  },
  {
    head: "Zeuxippe",
    pos: "proper noun",
    gloss: "Attic heroine, mother of Butes, whose name means ‘she who yokes horses’",
  },
  {
    head: "Zeuxippos",
    pos: "proper noun",
    gloss: "Name in an Attic relief inscription (CIA II 1573), ‘he who yokes horses’",
  },
  {
    head: "Aigineten",
    pos: "noun",
    gloss: "The people of Aigina (Aiginetans); in Usener (after Herodotus) they carry off the sacred images of Damia and Auxesia after their revolt and set them up at Oia",
  },
  {
    head: "Aigleïs",
    pos: "proper noun",
    gloss: "One of the daughters of Hyakinthos sacrificed to ward off a plague",
  },
  {
    head: "Akrai",
    pos: "proper noun",
    gloss: "Akrai, Sicilian town founded by Syracuse, the source of a dedicatory inscription naming Kalligeneia",
  },
  {
    head: "Akraiphia",
    pos: "proper noun",
    gloss: "Akraiphia, Boeotian town where Zeus was worshipped as Opōreus (Ὀπωρεύς)",
  },
  {
    head: "Alkiphron",
    pos: "proper noun",
    gloss: "Alkiphron, Greek writer of fictitious letters, who has the hetaira Glykera swear by Kalligeneia",
  },
  {
    head: "Amargetti",
    pos: "proper noun",
    gloss: "Village on Cyprus near Paphos, where the remains of a small sanctuary of Opaon were found",
  },
  {
    head: "Amynandriden",
    pos: "proper noun",
    gloss: "Attic clan from which the priests of Kekrops were taken down to the imperial period",
  },
  {
    head: "Anthesterien",
    pos: "proper noun",
    gloss: "The Anthesteria, Athenian spring festival of Dionysos, at which the Horai appear in the god’s retinue",
  },
  {
    head: "Antimachos",
    pos: "proper noun",
    gloss: "Greek poet, who called the Charites daughters of Helios and Aigle",
  },
  {
    head: "Aphrodisios",
    pos: "proper noun",
    gloss: "Name of a month at Salamis on Cyprus (23 September to 23 October), in which a human sacrifice was made",
  },
  {
    head: "Athenaios",
    pos: "proper noun",
    gloss: "Athenaios, Greek writer (Deipnosophistai); here he preserves the anecdote that puts verses addressed to Kourotrophos in Sophokles’ mouth as he courted Theoris",
  },
  {
    head: "Brimo",
    pos: "proper noun",
    gloss: "Greek goddess, named with Artemis and Hekate among those who claim the title Kurotrophos",
  },
  {
    head: "Brizo",
    pos: "proper noun",
    gloss: "Goddess of Delos, ‘the sleeper’, goddess of sleep, to whom women of Delos brought small boats of food and prayed for dream revelations",
  },
  {
    head: "Chloe",
    pos: "proper noun",
    gloss: "Epithet of Demeter in the pair ‘Demeter Chloe and Kore’, to whom Isidotos dedicated a Kurotrophos",
  },
  {
    head: "Errephorien",
    pos: "proper noun",
    gloss: "The Errephoria (also Arrephoria), Athenian festival of Athena in the month Skirophorion at which Pandrosos was honoured",
  },
  {
    head: "Erysichthon",
    pos: "proper noun",
    gloss: "Figure of the Dorian Triopas story, read as ‘earth-tearer’ and closely related to Erichthonios",
  },
  {
    head: "Eteobutaden",
    pos: "proper noun",
    gloss: "The Eteobutadai, Attic priestly clan, descendants of Butes",
  },
  {
    head: "Eumolpos",
    pos: "proper noun",
    gloss: "Legendary figure of Eleusis, who fought a war against Erechtheus",
  },
  {
    head: "Euphorion",
    pos: "proper noun",
    gloss: "Euphorion, Greek poet of the 3rd century BC; Usener notes he already knew the type of the naked Charites",
  },
  {
    head: "Euphrosyne",
    pos: "proper noun",
    gloss: "One of the three Charites in Hesiod, the middle one, goddess of joy and festivity",
  },
  {
    head: "Gaieochos",
    pos: "proper noun",
    gloss: "Epithet of Poseidon, ‘earth-holder’, in ‘priest of Poseidon Gaieochos and of Erechtheus’",
  },
  {
    head: "Genetyllis",
    pos: "proper noun",
    gloss: "Attic goddess of birth (plural Genetyllides), set by Usener beside Kalligeneia",
  },
  {
    head: "Hesperide",
    pos: "proper noun",
    gloss: "One of the Hesperides, nymphs of the western garden; one of them is named Aigle",
  },
  {
    head: "Hestia",
    pos: "proper noun",
    gloss: "Greek goddess of the hearth, guessed by ancient commentators to be the Kurotrophos",
  },
  {
    head: "Hyakinthos",
    pos: "proper noun",
    gloss: "Mythical hero, whose daughters were sacrificed to ward off a plague; one of them was named Aigleïs",
  },
  {
    head: "Iphigeneia",
    pos: "proper noun",
    gloss: "Greek heroine, daughter of Agamemnon, who in places was worshipped as a goddess",
  },
  {
    head: "Isidotos",
    pos: "proper noun",
    gloss: "Dedicator of a Kurotrophos to Demeter Chloe and Kore in later times",
  },
  {
    head: "Kekropia",
    pos: "proper noun",
    gloss: "The Kekropia, the Acropolis of Athens, founded by Kekrops",
  },
  {
    head: "Kephisodotos",
    pos: "proper noun",
    gloss: "Athenian sculptor, maker of the statue of Eirene of which a copy stands in the Glyptothek at Munich",
  },
  {
    head: "Kleta",
    pos: "proper noun",
    gloss: "One of the two Spartan names of the old pair of goddesses (Phaenna and Kleta) in Alkman, as in Athens Auxo and Hegemone",
  },
  {
    head: "Klymene",
    pos: "proper noun",
    gloss: "Mother, with Helios, of one of the Aigles",
  },
  {
    head: "Kolias",
    pos: "proper noun",
    gloss: "Kolias, cape on the coast of Attica, in the epithet of Aphrodite Kolias, in whose temple images of the Genetyllides stood",
  },
  {
    head: "Lecho",
    pos: "proper noun",
    gloss: "Spartan goddess, ‘woman in childbed’, to whom two dedications survive",
  },
  {
    head: "Malea",
    pos: "proper noun",
    gloss: "Cape Malea, the Laconian headland",
  },
  {
    head: "Maleates",
    pos: "proper noun",
    gloss: "God honoured at Selinus and in the ritual of the Athenian Asklepios temple, next to Apollon; an apple-tree god",
  },
  {
    head: "Melanthos",
    pos: "proper noun",
    gloss: "Melanthos, taken by the reporter of the Cyprus inscriptions to be the place of the sanctuary and the source of the epithet Melanthios",
  },
  {
    head: "Minyer",
    pos: "noun",
    gloss: "The Minyans, the old people of Orchomenos in Boeotia, whose protectors the Charites are in Pindar",
  },
  {
    head: "Oia",
    pos: "proper noun",
    gloss: "Oia, place in the middle of the island of Aigina, where the stolen images were set up",
  },
  {
    head: "Okeaniden",
    pos: "proper noun",
    gloss: "The Oceanids, daughters of Okeanos, who claim the epithet Kurotrophos",
  },
  {
    head: "Pandroseion",
    pos: "proper noun",
    gloss: "The Pandroseion, the temple of Pandrosos on the Acropolis next to the Erechtheion",
  },
  {
    head: "Panopeus",
    pos: "proper noun",
    gloss: "Father of Aigle, ‘all-seer’",
  },
  {
    head: "Paphos",
    pos: "proper noun",
    gloss: "Paphos, city of Cyprus",
  },
  {
    head: "Pedio",
    pos: "proper noun",
    gloss: "Field goddess Pedio, to whom dedications (Πεδιοῖ) in a Sicilian Chalcidian colony were made",
  },
  {
    head: "Peisistratos",
    pos: "proper noun",
    gloss: "Peisistratos, tyrant of Athens in the sixth century BC",
  },
  {
    head: "Phaenna",
    pos: "proper noun",
    gloss: "One of the two Spartan names of the old pair of goddesses (Phaenna and Kleta) in Alkman",
  },
  {
    head: "Phaleron",
    pos: "proper noun",
    gloss: "Phaleron, harbour town of Athens, where Opaon occurs as a human name",
  },
  {
    head: "Phaon",
    pos: "proper noun",
    gloss: "Title figure of a play by the comic poet Plato, in which the Kurotrophos prescribes the offerings women must bring to gain access to him",
  },
  {
    head: "Philochoros",
    pos: "proper noun",
    gloss: "Athenian historian, whose account of the war between Eumolpos and Erechtheus is mentioned",
  },
  {
    head: "Piraeus",
    pos: "proper noun",
    gloss: "Piraeus, the harbour of Athens",
  },
  {
    head: "Praxiteles",
    pos: "proper noun",
    gloss: "Athenian sculptor, who established the complete nakedness of Aphrodite",
  },
  {
    head: "Skirophorion",
    pos: "proper noun",
    gloss: "Attic month (about June–July), in which the Errephoria were held",
  },
  {
    head: "Taleton",
    pos: "proper noun",
    gloss: "Peak of Taygetos, sacred to Helios according to Pausanias",
  },
  {
    head: "Taygetos",
    pos: "proper noun",
    gloss: "The Taygetos mountain range in Laconia",
  },
  {
    head: "Thalia",
    pos: "proper noun",
    gloss: "Greek ‘the blooming’ (Thaleia, Thalia), one of the three Charites in Hesiod and name of a Muse, equivalent to Thallo",
  },
  {
    head: "Theophrast",
    pos: "proper noun",
    gloss: "Theophrastos, Greek philosopher, pupil of Aristotle, author of the Characters",
  },
  {
    head: "Theoris",
    pos: "proper noun",
    gloss: "Hetaira Theoris, whom Sophokles in old age courted",
  },
  {
    head: "Thesmophoriazusen",
    pos: "noun",
    gloss: "Aristophanes’ comedy Thesmophoriazusae (Women at the Thesmophoria)",
  },
  {
    head: "Thesmophorion",
    pos: "noun",
    gloss: "The Thesmophorion, sanctuary of Demeter Thesmophoros",
  },
  {
    head: "Kekropstöchter",
    pos: "noun",
    gloss: "Daughters of Kekrops: Aglauros, Herse and Pandrosos, to whom Erichthonios was entrusted in a closed chest",
  },
  {
    head: "Unteritalien",
    pos: "proper noun",
    gloss: "Southern Italy, the region of the Greek colonies there",
  },
  {
    head: "Horen",
    pos: "noun",
    gloss: "The Horai (Hours, Seasons), goddesses of the seasons and the ripening of the field, closely related to the Charites; the Athenians honoured two, Thallo and Karpo",
  },
  {
    head: "Phokaia",
    pos: "proper noun",
    gloss: "Phokaia, Ionian city of Asia Minor, whose cult had the goddesses Gennaides",
  },
  {
    head: "Lukian",
    pos: "proper noun",
    gloss: "Lukian (Lucian), Greek satirist; his dialogues of courtesans (Hetairikoi Dialogoi) are cited",
  },
  {
    head: "Hygieia",
    pos: "proper noun",
    gloss: "Greek goddess Hygieia, ‘Health’, worshipped with Asklepios and counted among his daughters",
  },
  {
    head: "Cheiron",
    pos: "proper noun",
    gloss: "Greek centaur Cheiron, teacher of heroes such as Achilleus and Iason and of Asklepios, and reputed first physician; called son of Kronos",
  },
  {
    head: "Iatros",
    pos: "proper noun",
    gloss: "Greek ‘physician’ (iatros): the healing hero-god worshipped at Athens and elsewhere in Attica, with a temple and priesthood there",
  },
  {
    head: "Medeia",
    pos: "proper noun",
    gloss: "Greek sorceress Medeia, daughter of Aietes, brought from Colchis by Iason as his wife; mother of Medeios or Medos",
  },
  {
    head: "Iaso",
    pos: "proper noun",
    gloss: "Greek goddess of healing, daughter of Asklepios (in Aristophanes’ Amphiaraos a daughter of Amphiaraos); the female counterpart of Iason",
  },
  {
    head: "Panakeia",
    pos: "proper noun",
    gloss: "Greek goddess Panakeia, a daughter of Asklepios, worshipped with Iaso and Hygieia; also honoured on the island of Kalymna",
  },
  {
    head: "Aigle",
    pos: "proper noun",
    gloss: "Greek Aigle, ‘radiance’, counted among the daughters of Asklepios; in Epidauros regarded as his mother",
  },
  {
    head: "Iason",
    pos: "proper noun",
    gloss: "Greek hero Iason, leader of the Argonauts, pupil of Cheiron like Asklepios; son of Aison and Polymede, husband of Medeia",
  },
  {
    head: "Paian",
    pos: "proper noun",
    gloss: "Greek healing god Paian (epic Paieon), averter of evils and physician; later combined with Apollon and Asklepios",
  },
  {
    head: "Medeios",
    pos: "proper noun",
    gloss: "Greek Medeios, son of Medeia and Iason, raised by Cheiron according to Hesiod’s Theogony",
  },
  {
    head: "Epione",
    pos: "proper noun",
    gloss: "Greek goddess Epione, wife of Asklepios at Epidauros",
  },
  {
    head: "Akeso",
    pos: "proper noun",
    gloss: "Greek goddess Akeso, a daughter of Asklepios, ‘the healer’, counted with Iaso and Panakeia",
  },
  {
    head: "Aristeides",
    pos: "proper noun",
    gloss: "Aelius Aristides, Greek orator, cited for his praise of Asklepios, Hygieia and Asklepios’ sons Machaon and Podaleirios",
  },
  {
    head: "Idas",
    pos: "proper noun",
    gloss: "Greek Idas, one of the brothers of Herakles whose altars stood at Olympia; some assign his altar to Akesidas",
  },
  {
    head: "Akesidas",
    pos: "proper noun",
    gloss: "Greek Akesidas, ‘son of the healer’, the name some gave to the Olympian brother of Herakles that Pausanias calls Idas",
  },
  {
    head: "Amphiaraos",
    pos: "proper noun",
    gloss: "Greek seer-hero Amphiaraos, whose sanctuary at Oropos was a place of healing by incubation, with Iaso, Hygieia and Panakeia in his circle",
  },
  {
    head: "Asklepieion",
    pos: "proper noun",
    gloss: "Greek Asklepieion, a sanctuary of Asklepios, here especially the one at Athens",
  },
  {
    head: "Eleusis",
    pos: "proper noun",
    gloss: "Eleusis, the Attic town of the Eleusinian festival and cult",
  },
  {
    head: "Epimedes",
    pos: "proper noun",
    gloss: "Greek Epimedes, one of the Elean brothers of Herakles, ‘skilled in herbs and magic’",
  },
  {
    head: "Hermippos",
    pos: "proper noun",
    gloss: "Hermippos, Athenian comic poet who named Iaso, Panakeia and Aigle as daughters of Asklepios",
  },
  {
    head: "Iasos",
    pos: "proper noun",
    gloss: "Greek Iasos (also Iasios), one of the Elean brothers of Herakles, whose name points to ἰᾶσθαι, ‘to heal’; also a town in Caria",
  },
  {
    head: "Machaon",
    pos: "proper noun",
    gloss: "Greek hero Machaon, son of Asklepios and a physician of the epic",
  },
  {
    head: "Medos",
    pos: "proper noun",
    gloss: "Greek Medos, son of Medeia, who becomes king of the Medes",
  },
  {
    head: "Trikka",
    pos: "proper noun",
    gloss: "Trikka, the Thessalian town of an early cult of Asklepios",
  },
  {
    head: "Paionios",
    pos: "proper noun",
    gloss: "Greek Paionios (also Paionaios), one of the brothers of Herakles whose altars stood at Olympia; a derivative of Paieon",
  },
  {
    head: "Alkon",
    pos: "proper noun",
    gloss: "Greek hero Alkon, taught with Asklepios by Cheiron; son of Erechtheus, father of Phaleros",
  },
  {
    head: "Antiocheia",
    pos: "proper noun",
    gloss: "Antiocheia (Antioch), name of several cities: the one where Domitian built a public bath with a statue of Medea, and another in Caria",
  },
  {
    head: "Aristarchos",
    pos: "proper noun",
    gloss: "Aristarchos, Alexandrian scholar of Homer, who rejected readings that joined Apollon and Paieon",
  },
  {
    head: "Aristomachos",
    pos: "proper noun",
    gloss: "Greek hero name, borne by a healing hero worshipped at Marathon, also given to a brother of Adrastos and worked into the legends of the Heraklid migration; Usener reads it as ‘best kneader’",
  },
  {
    head: "Autolykos",
    pos: "proper noun",
    gloss: "Greek Autolykos, father of Polymede and so grandfather of Iason",
  },
  {
    head: "Diod",
    pos: "proper noun",
    gloss: "Greek historian Diodorus Siculus, cited by book and chapter",
  },
  {
    head: "Epios",
    pos: "proper noun",
    gloss: "Greek Epios, whose name derives from ἤπιος, ‘gentle’; an ancestor of a family of physicians, also Euepios",
  },
  {
    head: "Hesiod",
    pos: "proper noun",
    gloss: "Hesiod, early Greek epic poet (Theogony, fragments)",
  },
  {
    head: "Ianiskos",
    pos: "proper noun",
    gloss: "Greek Ianiskos, a son of Asklepios added at unknown sanctuaries to Machaon and Podaleirios",
  },
  {
    head: "Iasis",
    pos: "proper noun",
    gloss: "Greek Iasis, one of the four nymphs of a healing spring near the Elean village Herakleia",
  },
  {
    head: "Ionien",
    pos: "proper noun",
    gloss: "Ionia, the Ionian cities and region of the Aegean coast and islands",
  },
  {
    head: "Kalliphaeia",
    pos: "proper noun",
    gloss: "Greek Kalliphaeia, one of the nymphs of a healing spring near the Elean village Herakleia",
  },
  {
    head: "Krates",
    pos: "proper noun",
    gloss: "Krates, in Usener the ancient Homeric scholar (Krates of Mallos) who, against Aristarchos, accepted a reading of Odyssey δ 231 that makes Apollon and Paian one",
  },
  {
    head: "Kureten",
    pos: "proper noun",
    gloss: "the Kuretes, named in one passage as the Idaean Dactyls to whom Rhea entrusts the infant Zeus",
  },
  {
    head: "Lampetia",
    pos: "proper noun",
    gloss: "Greek Lampetia, keeper of the Sun’s cattle in the Odyssey; named by Hermippos as mother of Asklepios’ children",
  },
  {
    head: "Lebadeia",
    pos: "proper noun",
    gloss: "Lebadeia, the Boeotian town with the cult of Trophonios and his cave",
  },
  {
    head: "Nikophanes",
    pos: "proper noun",
    gloss: "Nikophanes, Greek painter, pupil of Pausias",
  },
  {
    head: "Pacuvius",
    pos: "proper noun",
    gloss: "Pacuvius, Roman tragic poet, author of a Medus",
  },
  {
    head: "Paros",
    pos: "proper noun",
    gloss: "Paros, Aegean island",
  },
  {
    head: "Podaleirios",
    pos: "proper noun",
    gloss: "Greek hero Podaleirios, son of Asklepios and a physician of the epic",
  },
  {
    head: "Polymede",
    pos: "proper noun",
    gloss: "Greek Polymede, daughter of Autolykos, mother of Iason; hangs herself when Aison is forced to suicide",
  },
  {
    head: "Rhea",
    pos: "proper noun",
    gloss: "Greek goddess Rhea, mother of Zeus, who entrusts the infant Zeus to the Idaean Daktyls",
  },
  {
    head: "Sekyon",
    pos: "proper noun",
    gloss: "Sekyon (Sikyon), a Peloponnesian cult place",
  },
  {
    head: "Synallaxis",
    pos: "proper noun",
    gloss: "Greek Synallaxis, one of the four nymphs of a healing spring near the Elean village Herakleia; ‘exchanging suffering for health’",
  },
  {
    head: "Tanagra",
    pos: "proper noun",
    gloss: "Tanagra, town in Boeotia",
  },
  {
    head: "Telesphoros",
    pos: "proper noun",
    gloss: "Greek Telesphoros, the small hooded boy figure at Asklepios’ shrines, taken from Pergamon by Athens and Epidauros; a god bringing the final healing",
  },
  {
    head: "Thestios",
    pos: "proper noun",
    gloss: "Greek Thestios, husband of Megamede",
  },
  {
    head: "Trophonios",
    pos: "proper noun",
    gloss: "Greek hero Trophonios, whose cave oracle was at Lebadeia; brother of Agamedes",
  },
  {
    head: "Abonoteichos",
    pos: "proper noun",
    gloss: "Abonoteichos, the town where the impostor Alexander gave his snake-god, the rejuvenated Asklepios, the name Glykon",
  },
  {
    head: "Adrastos",
    pos: "proper noun",
    gloss: "Greek legendary hero Adrastos, to whose brother the name Aristomachos is given",
  },
  {
    head: "Agamedes",
    pos: "proper noun",
    gloss: "Greek Agamedes, brother of Trophonios, to whom a ram was sacrificed before descending into Trophonios’ cave",
  },
  {
    head: "Agamēde",
    pos: "proper noun",
    gloss: "Greek Agamēde, ‘blonde’ daughter of Augeias and wife of Mulios, who knew as many healing drugs as the earth grows",
  },
  {
    head: "Aietes",
    pos: "proper noun",
    gloss: "Greek Aietes, father of Medeia by Idyia or Hekate",
  },
  {
    head: "Aison",
    pos: "proper noun",
    gloss: "Greek Aison, father of Iason and husband of Polymede, forced by Pelias to suicide",
  },
  {
    head: "Akesis",
    pos: "proper noun",
    gloss: "Greek Akesis, honoured by the Epidaurians, whom Pausanias equates with Telesphoros and Euhamerion",
  },
  {
    head: "Alexanor",
    pos: "proper noun",
    gloss: "Greek Alexanor, at Titane on the Asopos, son of Machaon, said to have founded the Asklepios shrine there",
  },
  {
    head: "Alexenor",
    pos: "proper noun",
    gloss: "Greek Alexenor, added at unknown cult places to Machaon and Podaleirios as a son of Asklepios",
  },
  {
    head: "Amphiaraeion",
    pos: "proper noun",
    gloss: "the Amphiaraeion, the sanctuary of Amphiaraos at Oropos, where healing by incubation was practised",
  },
  {
    head: "Ariphron",
    pos: "proper noun",
    gloss: "Ariphron of Sikyon, who praised Hygieia as the oldest of the gods",
  },
  {
    head: "Arsinoos",
    pos: "proper noun",
    gloss: "Greek Arsinoos of Tenedos, father of Hekamede",
  },
  {
    head: "Asopos",
    pos: "proper noun",
    gloss: "the Asopos, the river by which Titane lay",
  },
  {
    head: "Astyphilos",
    pos: "proper noun",
    gloss: "Astyphilos, Athenian archon in 420, the year Asklepios received a sanctuary in Athens",
  },
  {
    head: "Augeias",
    pos: "proper noun",
    gloss: "Greek Augeias, father of Agamēde",
  },
  {
    head: "Darron",
    pos: "proper noun",
    gloss: "Darron, the Macedonian daemon of the fresh feeling of health",
  },
  {
    head: "Demetrias",
    pos: "proper noun",
    gloss: "Demetrias, a town on the Pelion, where a family worshipped Cheiron as ancestor",
  },
  {
    head: "Domitian",
    pos: "proper noun",
    gloss: "the Roman emperor Domitian, who built a public bath at Antiocheia",
  },
  {
    head: "Ennius",
    pos: "proper noun",
    gloss: "Ennius, early Roman poet, named with Pacuvius",
  },
  {
    head: "Epio",
    pos: "proper noun",
    gloss: "Greek Epio, a daughter of Asklepios in Herondas’ prayer, named with Panake and Iaso",
  },
  {
    head: "Eryximachos",
    pos: "proper noun",
    gloss: "Greek Eryximachos, a physician, son of Akumenos",
  },
  {
    head: "Euenor",
    pos: "proper noun",
    gloss: "Euenor of Akarnania, a physician active at Athens about 231",
  },
  {
    head: "Euepios",
    pos: "proper noun",
    gloss: "Greek Euepios, an ancestor of a family of physicians",
  },
  {
    head: "Euphronios",
    pos: "proper noun",
    gloss: "Euphronios, whose inscription shows that Hygieia was worshipped at Athens before the Peloponnesian War",
  },
  {
    head: "Eurōstos",
    pos: "proper noun",
    gloss: "Eurōstos, a healing daemon at the Bosporos",
  },
  {
    head: "Eusus",
    pos: "proper noun",
    gloss: "Eusus, a healing figure of unknown origin",
  },
  {
    head: "Hekamede",
    pos: "proper noun",
    gloss: "Greek Hekamede, daughter of Arsinoos of Tenedos in the Iliad",
  },
  {
    head: "Hermione",
    pos: "proper noun",
    gloss: "Hermione, here the town in the Argolid, where Usener notes the personal name Akestor",
  },
  {
    head: "Herondas",
    pos: "proper noun",
    gloss: "Herondas, Greek poet of mimiambs, with a prayer at Kos to Asklepios and Hygieia",
  },
  {
    head: "Iatrokles",
    pos: "proper noun",
    gloss: "Greek personal name Iatrokles; Usener cites the oligarch of that name as documentary proof of an old physician-god cult beside Asklepios",
  },
  {
    head: "Ibykos",
    pos: "proper noun",
    gloss: "Ibykos, Greek lyric poet, who with Simonides told that Achilleus was taken to the Elysian field",
  },
  {
    head: "Idomeneus",
    pos: "proper noun",
    gloss: "Greek hero Idomeneus, whose wife Mede is seduced and killed by Leukos",
  },
  {
    head: "Idyia",
    pos: "proper noun",
    gloss: "Greek Idyia, mother of Medeia, also called Hekate",
  },
  {
    head: "Iolkos",
    pos: "proper noun",
    gloss: "Iolkos, Thessalian city of the Argonaut legends",
  },
  {
    head: "Ionides",
    pos: "proper noun",
    gloss: "the Ionides (Ionides or Ioniades), the four healing nymphs near Herakleia in Elis",
  },
  {
    head: "Ioniskos",
    pos: "proper noun",
    gloss: "Greek name Ioniskos; Ianiskos is taken in the passage to be a form of or a mistake for it, a diminutive of Ion",
  },
  {
    head: "Justinus",
    pos: "proper noun",
    gloss: "Justinus, Justin Martyr, the Christian apologist, under whose name a tradition is preserved that Apollon went to Cheiron’s school; in a note also Justin the Roman historian, cited for the name Medeios",
  },
  {
    head: "Kinaithon",
    pos: "proper noun",
    gloss: "Kinaithon, Peloponnesian poet who did not link Medeios to later events of Medeia",
  },
  {
    head: "Kolcherland",
    pos: "proper noun",
    gloss: "the Kolcherland, Colchis, Medeia’s homeland",
  },
  {
    head: "Kynegetikos",
    pos: "proper noun",
    gloss: "Kynegetikos, the treatise on hunting by Xenophon, whose introduction lists Cheiron’s pupils",
  },
  {
    head: "Leukos",
    pos: "proper noun",
    gloss: "Greek Leukos, who seduces and kills Mede, wife of Idomeneus",
  },
  {
    head: "Likymnios",
    pos: "proper noun",
    gloss: "Greek Likymnios, who put Hygieia in relation to Apollon",
  },
  {
    head: "Lysias",
    pos: "proper noun",
    gloss: "Lysias, Athenian orator, in whose speech 12 an oligarch Iatrokles of 411 is named",
  },
  {
    head: "Makedonios",
    pos: "proper noun",
    gloss: "Makedonios, author of a paean naming Asklepios’ daughters",
  },
  {
    head: "Megamede",
    pos: "proper noun",
    gloss: "Greek Megamede, wife of Thestios",
  },
  {
    head: "Mende",
    pos: "proper noun",
    gloss: "Mende, a town in Thrace, home of a famous sculptor",
  },
  {
    head: "Metapont",
    pos: "proper noun",
    gloss: "Metapont (Metapontum), Greek city in southern Italy; Usener cites its well-known coins to explain Apollo’s laurel branch",
  },
  {
    head: "Mulios",
    pos: "proper noun",
    gloss: "Greek Mulios, husband of Agamēde",
  },
  {
    head: "Oresinios",
    pos: "proper noun",
    gloss: "Oresinios, a name found for the Eleusinian ‘hero physician’",
  },
  {
    head: "Paionia",
    pos: "proper noun",
    gloss: "Paionia, epithet of Athena at Oropos",
  },
  {
    head: "Pausias",
    pos: "proper noun",
    gloss: "Pausias, Greek painter, teacher of Nikophanes",
  },
  {
    head: "Pelias",
    pos: "proper noun",
    gloss: "Greek Pelias, who sent Iason on the Argonaut expedition and forced Aison to suicide",
  },
  {
    head: "Perimēde",
    pos: "proper noun",
    gloss: "Greek Perimēde, ‘blonde’ sorceress whom Theokritos names with Kirke and Medeia",
  },
  {
    head: "Pergamener",
    pos: "proper noun",
    gloss: "inhabitants of Pergamon (in Usener: worshippers of Telesphoros)",
  },
  {
    head: "Phaleros",
    pos: "proper noun",
    gloss: "Greek Phaleros, son of Alkon; also Phalerum, the Attic deme and harbour (Demetrius of Phalerum)",
  },
  {
    head: "Philyride",
    pos: "proper noun",
    gloss: "Philyrides, ‘son of Philyra’, Cheiron",
  },
  {
    head: "Propertius",
    pos: "proper noun",
    gloss: "Propertius, Roman elegiac poet, who sets Perimede beside Medeia as a famous sorceress",
  },
  {
    head: "Pyrros",
    pos: "proper noun",
    gloss: "Pyrros, sculptor of the statue of Athena Hygieia",
  },
  {
    head: "Statius",
    pos: "proper noun",
    gloss: "Statius, Roman poet, who calls Asklepios mitis deus",
  },
  {
    head: "Tauromenion",
    pos: "proper noun",
    gloss: "Tauromenion, Greek city in Sicily",
  },
  {
    head: "Telemachos",
    pos: "proper noun",
    gloss: "Telemachos of Acharnai, who in 420 won Asklepios his cult site in Athens and built temple and altar",
  },
  {
    head: "Telephos",
    pos: "proper noun",
    gloss: "Greek hero Telephos, to whom Achilleus renders a medical service",
  },
  {
    head: "Tenos",
    pos: "proper noun",
    gloss: "Tenos, Aegean island with a Poseidon Iatros",
  },
  {
    head: "Zenodotos",
    pos: "proper noun",
    gloss: "Zenodotos of Mallos, who wrote a dialogue Paionie on the dispute over Paian and Apollon",
  },
  {
    head: "Gargettos",
    pos: "proper noun",
    gloss: "Greek Gargettos, father of Ion",
  },
  {
    head: "Lenaeen",
    pos: "proper noun",
    gloss: "the Lenaia, an Athenian festival at which Aristophanes’ Amphiaraos was staged in 414",
  },
  {
    head: "Eleusinion",
    pos: "proper noun",
    gloss: "the Eleusinion, the Athenian sanctuary of the Eleusinian gods",
  },
  {
    head: "Euhamerion",
    pos: "proper noun",
    gloss: "Greek Euhamerion, venerated as a god beside Asklepios at Titane; gave good, healthy days",
  },
  {
    head: "Panake",
    pos: "proper noun",
    gloss: "Greek Panake, daughter of Asklepios at Kos, named in Herondas’ prayer",
  },
  {
    head: "Pegaia",
    pos: "proper noun",
    gloss: "Greek Pegaia, one of the four nymphs of a healing spring near Herakleia",
  },
  {
    head: "Kyrenaïs",
    pos: "proper noun",
    gloss: "the Kyrenaïs, Kyrenaika, the Greek region of Kyrene in North Africa, with the city Barke",
  },
  {
    head: "Lukianos",
    pos: "proper noun",
    gloss: "Lukianos (Lucian of Samosata), Greek satirist, cited for his Toxaris",
  },
  {
    head: "Daktylen",
    pos: "proper noun",
    gloss: "the Idaean Daktyloi, Idaean figures to whom Rhea entrusts the infant Zeus, named in the passage as the same as the Kuretes",
  },
  {
    head: "Sosipolis",
    pos: "proper noun",
    gloss: "Greek cult figure whose name means ‘saviour of the city’: a special god of the Eleans at Olympia, whose sanctuary lay at the foot of the Kronos hill and who was pictured as a boy; at Magnesia on the Maeander a Zeus Sosipolis; at Gela a goddess shown on coins; also used as a personal name and as the name of an Athenian warship",
  },
  {
    head: "Euangelos",
    pos: "proper noun",
    gloss: "Greek god ‘bringer of good news’, once worshipped by all the Ionians and honoured in the month Euangelios; in the Ionian tradition he sank to a plain hero (at Miletus ancestor of the priestly family of the Euangelidai, at Ephesos the new name of the shepherd Pixodaros); also a man’s name and a cult name of Hermes",
  },
  {
    head: "Smyrna",
    pos: "proper noun",
    gloss: "Smyrna, Greek city on the west coast of Asia Minor (modern Izmir)",
  },
  {
    head: "Erythrai",
    pos: "proper noun",
    gloss: "Erythrai, Greek city of Ionia on the west coast of Asia Minor",
  },
  {
    head: "Phylakos",
    pos: "proper noun",
    gloss: "Greek hero ‘guardian’: at Delphi a hero with his own sanctuary beside the temple of Athena Pronaia, who was said to have helped the Delphians against the Persians; in Thessalian saga son of Deion and Diomede and father of Iphiklos",
  },
  {
    head: "Eileithyia",
    pos: "proper noun",
    gloss: "Greek goddess of childbirth; at Olympia she had an altar (Eileithyia Olympia) in the forecourt of the sanctuary of Sosipolis",
  },
  {
    head: "Eunostos",
    pos: "proper noun",
    gloss: "Greek hero of Tanagra in Boiotia, whose sanctuary no woman might enter; also named as a daimon and as a goddess Eunostos, in the context of the gods of the mill",
  },
  {
    head: "Nostos",
    pos: "proper noun",
    gloss: "Greek daimon Nostos, named together with Eunostos among the small gods of the mill",
  },
  {
    head: "Euphemos",
    pos: "proper noun",
    gloss: "Greek Dorian hero whose name goes with εὐφημεῖν, the ritual silence at a holy act; in §14 taken to be at bottom the Attic Hesychos, and named among the heroes of saga",
  },
  {
    head: "Kibyratis",
    pos: "proper noun",
    gloss: "the Kibyratis, the district around Kibyra in the south-west of Asia Minor, the source of inscriptions to Sozon and to the Horophylax",
  },
  {
    head: "Phytios",
    pos: "proper noun",
    gloss: "Greek hero of Aitolian saga (so Hekataios), son of Orestheus and ancestor of Oineus; also a cult name of Zeus and Helios and a personal name, current at Rhegion down to the sixth century BC",
  },
  {
    head: "Sozon",
    pos: "proper noun",
    gloss: "Greek ‘saving’ god (Σώζων) peculiar to inner Asia Minor, worshipped in Pisidia, Phrygia, Karia, Pamphylia, the Kibyratis, Milyas and Lykia, and shown on votive reliefs as a rider; his name was probably coined in Hellenistic times; also used as a personal name",
  },
  {
    head: "Achaia",
    pos: "proper noun",
    gloss: "Achaia, region on the north coast of the Peloponnese",
  },
  {
    head: "Euangeliden",
    pos: "proper noun",
    gloss: "the Euangeliden, the priestly family at the Branchidai sanctuary at Miletus, who traced their descent from Euangelos",
  },
  {
    head: "Euhodos",
    pos: "proper noun",
    gloss: "Greek hero and cult name ‘of the good road’: a statue of the ‘hero Euhodos’ was dedicated at Apollonopolis in Egypt by a Cretan, Pheidon, for success on his journey; Pan was also worshipped there as Euhodos",
  },
  {
    head: "Gela",
    pos: "proper noun",
    gloss: "Gela, Greek city on the south coast of Sicily, whose coins show the river-god Gelas and Sosipolis",
  },
  {
    head: "Gelas",
    pos: "proper noun",
    gloss: "the Gelas, river at Gela in Sicily, shown on the city’s coins as a bull-bodied river-god",
  },
  {
    head: "Hesychos",
    pos: "proper noun",
    gloss: "Attic hero Hesychos, ancestor of the Hesychiden, to whom a ram was offered before every sacrifice to the Semnai (‘Venerable Ones’); in §14 a cult god of holy silence, identified with the Dorian Euphemos",
  },
  {
    head: "Hesychiden",
    pos: "proper noun",
    gloss: "the Hesychiden, old Athenian noble family who tended the cult of the Semnai at the Areopag and traced themselves back to the hero Hesychos",
  },
  {
    head: "Phytalmios",
    pos: "proper noun",
    gloss: "Greek cult name (from the root φυ ‘grow’) of Zeus and Dionysos, and of Poseidon beside Phytalios",
  },
  {
    head: "Phytalios",
    pos: "proper noun",
    gloss: "Greek cult name of Poseidon (from the root φυ ‘grow’), beside Phytalmios",
  },
  {
    head: "Phytalos",
    pos: "proper noun",
    gloss: "Phytalos of Attic saga, who received Demeter hospitably at his house on the Kephissos and was given the fig tree in return; ancestor of the Phytaliden",
  },
  {
    head: "Phytaliden",
    pos: "proper noun",
    gloss: "the Phytaliden, the Attic family descended from Phytalos",
  },
  {
    head: "Stephanephoros",
    pos: "proper noun",
    gloss: "Greek ‘wreath-bearer’: a hero whose heroon Antiphon mentions in a speech on boundary regulations at Athens, later linked with Attic coinage; also in Attic tribal saga; in §14 a special god in the narrowest sense, invoked by those who sought or held the honour of the wreath",
  },
  {
    head: "Myiakores",
    pos: "proper noun",
    gloss: "Elean god ‘gnat-sweeper’ (Mückenfeger), expressly called a god: when sacrifice had been made to him no gnat was left; the city of Elis took over the cult of Zeus Apomyios",
  },
  {
    head: "Agoraios",
    pos: "adjective",
    gloss: "Greek cult name ‘of the market’, as in Hermes Agoraios at Pharai in Achaia, before whose image an enquirer whispered his question and then listened for the first chance word",
  },
  {
    head: "Aitolien",
    pos: "proper noun",
    gloss: "Aitolia, region of central Greece north of the Gulf of Corinth",
  },
  {
    head: "Aliphera",
    pos: "proper noun",
    gloss: "Aliphera, town in Arkadia where the ‘gnat-hunter’ Myiagros received the first sacrifice at the town’s main festival",
  },
  {
    head: "Alpheios",
    pos: "proper noun",
    gloss: "the Alpheios, river of the Peloponnese that runs past Olympia",
  },
  {
    head: "Amorgos",
    pos: "proper noun",
    gloss: "Amorgos, Aegean island with a sanctuary of Apollon Prophylax",
  },
  {
    head: "Amyklai",
    pos: "proper noun",
    gloss: "Amyklai, town in Lakonia with a temple of Alexandra",
  },
  {
    head: "Anaxenor",
    pos: "proper noun",
    gloss: "Anaxenor, citharode high in the favour of Mark Antony, whose home city Magnesia on the Maeander honoured him with the priesthood of Zeus Sosipolis",
  },
  {
    head: "Apollonopolis",
    pos: "proper noun",
    gloss: "Apollonopolis, a Greek-named town in Egypt, where a Cretan, Pheidon, dedicated a statue of the hero Euhodos",
  },
  {
    head: "Harmodios",
    pos: "proper noun",
    gloss: "Harmodios, the tyrannicide, who with Aristogeiton had bronze statues at Athens; near them stood an altar of Eudanemos",
  },
  {
    head: "Atthis",
    pos: "proper noun",
    gloss: "Greek local history of Attica; Hellanikos’ Atthis is cited for the presence of a Stephanephoros in Attic tribal saga",
  },
  {
    head: "Boioter",
    pos: "proper noun",
    gloss: "the Boiotians, inhabitants of Boiotia",
  },
  {
    head: "Branchidenheiligthum",
    pos: "proper noun",
    gloss: "the sanctuary of the Branchidai at Miletus, whose priestly family were the Euangelidai",
  },
  {
    head: "Branchos",
    pos: "proper noun",
    gloss: "Branchos, in the Milesian story the man who took Euangelos as his adopted son",
  },
  {
    head: "Deïon",
    pos: "proper noun",
    gloss: "Deion, father of Phylakos by Diomede",
  },
  {
    head: "Diomede",
    pos: "proper noun",
    gloss: "Diomede, mother of Phylakos by Deion (not the Homeric hero Diomedes)",
  },
  {
    head: "Dionysiasten",
    pos: "proper noun",
    gloss: "the Dionysiasten, a cult association of Dionysos at Athens made up solely of Attic citizens, which paid a priest of the god who had deserved well of it the honour of a hero",
  },
  {
    head: "Erethymios",
    pos: "proper noun",
    gloss: "cult name of Apollon (also Erythibios) with a prominent place in the cult of Rhodes, shown on the net-covered navel stone of the Delphic god, whose list of priests survives on inscriptions; Hesychios attests an Apollon Erethymios and a festival Erethymia as Lykian",
  },
  {
    head: "Eurymedon",
    pos: "proper noun",
    gloss: "the Eurymedon, river in Pamphylia (south Asia Minor) where Kimon won his victory; the altar of Pheme at Athens is said to have been set up after it; in Droysen also Eurymedon, the hierophant who accused Aristotle of impiety (323 BC); read by context",
  },
  {
    head: "Kimon",
    pos: "proper noun",
    gloss: "Kimon, Athenian statesman and general, remembered for his victory at the Eurymedon",
  },
  {
    head: "Harpokrates",
    pos: "proper noun",
    gloss: "Harpokrates, the Greek form of the Egyptian child-god Horus, who in Imperial times was made a god of silence",
  },
  {
    head: "Hegesandros",
    pos: "proper noun",
    gloss: "Hegesandros, Greek author known through Athenaeus; Usener cites him (Athen. IV 173f) for the cult of Zeus Eilapinastes and Splanchnotomos on Cyprus",
  },
  {
    head: "Heraklesbrüder",
    pos: "proper noun",
    gloss: "the brothers of Herakles, whose altars at Elis show that the saga of the boy Zeus and the armed dance of the Kureten was known there",
  },
  {
    head: "Hermos",
    pos: "proper noun",
    gloss: "the Hermos, river of Lydia in western Asia Minor, where Demeter was worshipped as Erysibe",
  },
  {
    head: "Hierapytna",
    pos: "proper noun",
    gloss: "Hierapytna, town in south-east Crete, whose month name Himalios attests a great festival of the mill goddess",
  },
  {
    head: "Himalia",
    pos: "proper noun",
    gloss: "Himalia, nymph of Rhodes, a beloved of Zeus; related to the Dorian female daimon Himalis of the mill",
  },
  {
    head: "Humann",
    pos: "proper noun",
    gloss: "Carl Humann, German engineer and excavator, who led the Berlin museums’ excavations in the market-place of Magnesia on the Maeander",
  },
  {
    head: "Iphiklos",
    pos: "proper noun",
    gloss: "Iphiklos, son of Phylakos in saga, whose herd of cattle Melampus drove off",
  },
  {
    head: "Kameiros",
    pos: "proper noun",
    gloss: "Kameiros, one of the old cities of Rhodes, where Mylas ‘one of the Telchines’ was said to have founded the cult of the Mylantian gods",
  },
  {
    head: "Karneades",
    pos: "proper noun",
    gloss: "Karneades, Greek philosopher of the Academy; in §14 a syllogism of his is the evidence that the Epimylios and the Epiklibanios were also cult names of Artemis",
  },
  {
    head: "Karystos",
    pos: "proper noun",
    gloss: "Karystos, town on Euboia, home of the captive girl who bore Euangelos",
  },
  {
    head: "Kassandra",
    pos: "proper noun",
    gloss: "Kassandra, the Trojan prophetess of epic saga, with whom Alexandra was confused",
  },
  {
    head: "Keos",
    pos: "proper noun",
    gloss: "Keos, Aegean island, where Apollon Smintheus was worshipped",
  },
  {
    head: "Keraon",
    pos: "proper noun",
    gloss: "Spartan hero ‘wine-mixer’ (Κεράων), set up beside Matton at the common meals and in a street of Sparta",
  },
  {
    head: "Matton",
    pos: "proper noun",
    gloss: "Spartan hero ‘bread-kneader’ (Μάττων), set up beside Keraon at the common meals and in a street of Sparta",
  },
  {
    head: "Kerasos",
    pos: "proper noun",
    gloss: "Greek hero said to have first mixed water into wine; an older form of Keraon",
  },
  {
    head: "Khodscha",
    pos: "proper noun",
    gloss: "Khodscha-tach, ‘the old stone’: a rock in the border land between Pamphylia and Phrygia covered with votive reliefs of the rider god Sozon",
  },
  {
    head: "Klaikophoros",
    pos: "proper noun",
    gloss: "Greek hero ‘key-bearer’ (Κλαικοφόρος), named on an architrave block from the Asklepieion at Epidauros; Usener supposes that the priests responsible for locking the temple prayed to him",
  },
  {
    head: "Kledon",
    pos: "proper noun",
    gloss: "Greek divine ‘omen of speech’ (κληδών), the chance word heard at a turning point: the Kledones had a sanctuary before Smyrna and altars of Kledon are mentioned by Aristeides",
  },
  {
    head: "Lykophron",
    pos: "proper noun",
    gloss: "Lykophron, Hellenistic poet of Chalkis and author of the obscure poem Alexandra (cited as Alex.)",
  },
  {
    head: "Maeander",
    pos: "proper noun",
    gloss: "the Maeander, river of western Asia Minor, on which Magnesia lay",
  },
  {
    head: "Mandros",
    pos: "proper noun",
    gloss: "Mandros, Asia Minor counterpart of the Dalmatian Medaurus, who left many traces in old personal names and was isolated from them by Letronne",
  },
  {
    head: "Melampus",
    pos: "proper noun",
    gloss: "Melampus, legendary seer, who in saga drives off the cattle of Iphiklos",
  },
  {
    head: "Mimnermos",
    pos: "proper noun",
    gloss: "Mimnermos, early Greek elegiac poet, said to have mentioned the hero Daites in the Troad",
  },
  {
    head: "Mylas",
    pos: "proper noun",
    gloss: "Mylas, said at Kameiros on Rhodes to have been one of the Telchines and the inventor of mills, who founded the cult of the Mylantian gods",
  },
  {
    head: "Myrine",
    pos: "proper noun",
    gloss: "Myrine, Greek town where, according to Hesychios, a hero Teichophylax (‘wall-guard’) was worshipped",
  },
  {
    head: "Neuilion",
    pos: "proper noun",
    gloss: "Neuilion (New Ilion), Greek town in the Troad, whose Smintheia were athletic prize games",
  },
  {
    head: "Oineus",
    pos: "proper noun",
    gloss: "Oineus, hero of Aitolian saga, a descendant of Phytios",
  },
  {
    head: "Oita",
    pos: "proper noun",
    gloss: "Oita (Oeta), mountain in central Greece, where Herakles Kornopion checks the locusts",
  },
  {
    head: "Orestheus",
    pos: "proper noun",
    gloss: "Orestheus, son of Deukalion and king in Aitolia, whose bitch bore a vine cutting that grew into a vine; hence he named his own son Phytios",
  },
  {
    head: "Ormelion",
    pos: "proper noun",
    gloss: "Ormelion (δῆμος Ὀρμηλέων), a place in the Kibyratis, tentatively identified with Tefeny",
  },
  {
    head: "Orthopolis",
    pos: "proper noun",
    gloss: "Orthopolis, hero of Sikyonian local saga, reared by Demeter herself in the form of a strange nurse; the god who sets up and upholds the community",
  },
  {
    head: "Pallas",
    pos: "proper noun",
    gloss: "Pallas, a cult name of Athena (Pallas Athene; Pallas Tritogeneia)",
  },
  {
    head: "Pandionis",
    pos: "proper noun",
    gloss: "Pandionis, one of the Attic tribes (phylai); one of its demes was called Angele",
  },
  {
    head: "Phaistos",
    pos: "proper noun",
    gloss: "Phaistos, Greek town in Crete, where Phytia was a cult name of Leto",
  },
  {
    head: "Pharai",
    pos: "proper noun",
    gloss: "Pharai, town in Achaia where an oracle was consulted at the image of Hermes Agoraios (Pausanias VII 22)",
  },
  {
    head: "Pheidon",
    pos: "proper noun",
    gloss: "Pheidon, a Cretan who dedicated at Apollonopolis in Egypt a statue of the ‘hero Euhodos’",
  },
  {
    head: "Phemia",
    pos: "proper noun",
    gloss: "Phemia, cult name of Athena at Erythrai, where Zeus Phemios and Athena Phemia had a common priest",
  },
  {
    head: "Phemios",
    pos: "proper noun",
    gloss: "Phemios, cult name of Zeus at Erythrai, where Zeus Phemios and Athena Phemia had a common priest",
  },
  {
    head: "Phthiotis",
    pos: "proper noun",
    gloss: "Phthiotis, region of southern Thessaly, in which lay the town Phylake",
  },
  {
    head: "Phylake",
    pos: "proper noun",
    gloss: "Phylake, a town in the Phthiotis linked with the hero Phylakos; also the female form Phylake, a cult name of Hekate",
  },
  {
    head: "Pronaia",
    pos: "proper noun",
    gloss: "Pronaia, cult name of Athena at Delphi, whose temple stood beside the sanctuary of Phylakos",
  },
  {
    head: "Rhegion",
    pos: "proper noun",
    gloss: "Rhegion (Rhegium), Greek city in southern Italy",
  },
  {
    head: "Skolos",
    pos: "proper noun",
    gloss: "Skolos, town in Boiotia, where Demeter was worshipped as Megalartos and Megalomazos",
  },
  {
    head: "Sminthios",
    pos: "proper noun",
    gloss: "Greek cult name of Apollon, ‘mouse-god’ (Σμίνθιος), who drives off the field mice and was worshipped on the coast of the Aiolis, in the Troad and on Tenedos, Lesbos and Keos; the name is also found as a place name",
  },
  {
    head: "Soter",
    pos: "proper noun",
    gloss: "Greek Σωτήρ ‘saviour’, title of gods and of Hellenistic kings; in Usener the cult name of Zeus, worshipped in the market-place at Athens and other cities",
  },
  {
    head: "Stheneboia",
    pos: "proper noun",
    gloss: "Stheneboia, tragedy of Euripides, in which the Athenian rule that fallen crumbs belong ‘to the heroes’ was neatly used and then taken up by comic poets",
  },
  {
    head: "Stratonikeia",
    pos: "proper noun",
    gloss: "Stratonikeia, city in Karia, where an altar-shaped column dedicated to the highest Zeus and the good messenger was found",
  },
  {
    head: "Taraxippos",
    pos: "proper noun",
    gloss: "Taraxippos, ‘horse-terrifier’, the daimon whom charioteers tried to appease at Olympia and on the Isthmos, there taken for Poseidon, on the Isthmos for Glaukos son of Sisyphos",
  },
  {
    head: "Tefeny",
    pos: "proper noun",
    gloss: "Tefeny, place in south-west Asia Minor, possibly ancient Ormelion, with votive reliefs of the rider god and an inscription to a Horophylax",
  },
  {
    head: "Telchine",
    pos: "proper noun",
    gloss: "one of the Telchines, mythical beings of Rhodes; Mylas, inventor of the mills, was said to be one",
  },
  {
    head: "Telesidromos",
    pos: "proper noun",
    gloss: "Telesidromos, a figure worshipped at Eleusis (CIA 5), as god or as hero",
  },
  {
    head: "Themisonion",
    pos: "proper noun",
    gloss: "Themisonion, city in Phrygia, whose coins show a bust of Sozon with a radiate head",
  },
  {
    head: "Theron",
    pos: "proper noun",
    gloss: "Greek man’s name; in §11 Theron of Akragas, praised by Pindar as ‘pillar for Akragas’",
  },
  {
    head: "Tmolos",
    pos: "proper noun",
    gloss: "Tmolos, mountain range of Lydia in western Asia Minor",
  },
  {
    head: "Tritogeneia",
    pos: "proper noun",
    gloss: "Tritogeneia, cult name of Athena (Pallas Tritogeneia)",
  },
  {
    head: "Chrysippos",
    pos: "proper noun",
    gloss: "Greek philosopher of the Stoic school (third century BC), cited in §14 for the bogey Alphito of his time and, via Seneca, in a note",
  },
  {
    head: "tanagräisch",
    pos: "adjective",
    gloss: "of Tanagra, the town in Boiotia; the Tanagraean hero Eunostos",
  },
  {
    head: "Leto",
    pos: "proper noun",
    gloss: "Greek goddess, mother of the divine twins (Apollon and Artemis), who bore them on Delos; in a story from Aristotle she came from the land of the Hyperboreans to Delos as a she-wolf, escorted by wolves, to escape Hera’s persecutions",
  },
  {
    head: "Dike",
    pos: "proper noun",
    gloss: "Greek goddess of right and justice (δίκη, also the common word for ‘justice, judgment’); thought of as Zeus’s daughter or his assessor, she ‘sees everything’ and ‘brings everything to light’",
  },
  {
    head: "Diomedie",
    pos: "proper noun",
    gloss: "the ‘Diomedy’: the Iliad’s book of Diomedes (cited as Ε), taken as a separate poem; its poet alone makes Lycia the homeland of Pandaros",
  },
  {
    head: "Hyperboreerland",
    pos: "proper noun",
    gloss: "land of the Hyperboreans, the mythical land from which Leto, the singer Olen and Apollon were said to come to Delos and Delphi; for Usener a synonym of Lycia as the land of light",
  },
  {
    head: "Argolis",
    pos: "proper noun",
    gloss: "the Argolid, the region of the north-eastern Peloponnese around Argos",
  },
  {
    head: "Deukalion",
    pos: "proper noun",
    gloss: "Greek hero of the great flood, said to have landed on Parnassos, at the place below its highest peak, and ruled there; father of Orestheus, who ruled in Aitolia",
  },
  {
    head: "Glaukos",
    pos: "proper noun",
    gloss: "Greek mythical name: the figure of Lycian legend named with Sarpedon, and Glaukos, Sisyphos’ son, torn apart by his own horses, whom charioteers at the Isthmos sought to appease as the daemon Taraxippos",
  },
  {
    head: "Gymnasion",
    pos: "noun",
    gloss: "Greek gymnasion, gymnasium: the public place for athletic exercise and training",
  },
  {
    head: "Heroon",
    pos: "noun",
    gloss: "Greek heroon: a hero’s shrine; the ‘heroon of Lykos’ in Aristophanes’ Wasps is probably only a shrine with the hero’s image",
  },
  {
    head: "Heliast",
    pos: "noun",
    gloss: "Athenian juror (heliast), member of the popular court; Lykos is the patron saint of the Attic heliasts",
  },
  {
    head: "Kyknos",
    pos: "proper noun",
    gloss: "Greek figure, son of Ares, overcome by Herakles in the story told by Hesiod’s Shield and Stesichoros and painted on vases; in the Cypria, a son of Poseidon set against Achilleus",
  },
  {
    head: "Aressohn",
    pos: "noun",
    gloss: "son of Ares, as Kyknos is called",
  },
  {
    head: "Aisepos",
    pos: "proper noun",
    gloss: "river of north-western Asia Minor; Zeleia, the home of Pandaros, lay on it",
  },
  {
    head: "Amarynkeus",
    pos: "proper noun",
    gloss: "Greek hero of the Epeians, father of Diores",
  },
  {
    head: "Epeier",
    pos: "proper noun",
    gloss: "the Epeians, a people of the Homeric epic (in Elis)",
  },
  {
    head: "Amyklas",
    pos: "proper noun",
    gloss: "Greek mythical figure of Sparta (the Spartan name Ἀμύκλας), father of Kynortas; compared with Amykos",
  },
  {
    head: "Amykos",
    pos: "proper noun",
    gloss: "king of the Bebrykes in the Argonaut legend; his opposition to Lykos, the Mariandynian, is also woven into the traditions of Herakles",
  },
  {
    head: "Bebrykerkönig",
    pos: "noun",
    gloss: "king of the Bebrykes: the title of Amykos in the Argonaut legend",
  },
  {
    head: "Andania",
    pos: "proper noun",
    gloss: "town in Messenia, where the mysteries of Demeter flourished",
  },
  {
    head: "Antiope",
    pos: "proper noun",
    gloss: "heroine of Boeotian legend, daughter of Nykteus",
  },
  {
    head: "Antiphon",
    pos: "proper noun",
    gloss: "Antiphon, Attic orator, cited by Usener (speech 5) for his explanation of why courts trying bloodshed were held under the open sky",
  },
  {
    head: "Attalerthron",
    pos: "proper noun",
    gloss: "the throne of the Attalids, the kings of Pergamon; Aristonikos was its pretender",
  },
  {
    head: "Bellerophon",
    pos: "proper noun",
    gloss: "Greek hero; Usener names his mission to Lycia among the legends into which Lycia is woven",
  },
  {
    head: "Bithyner",
    pos: "proper noun",
    gloss: "a Bithynian; the Bithynians were a people of north-western Asia Minor, closely related to the Greeks according to the text, whose judges sat facing the sun",
  },
  {
    head: "bithynisch",
    pos: "adjective",
    gloss: "Bithynian, of Bithynia in north-western Asia Minor",
  },
  {
    head: "Boio",
    pos: "proper noun",
    gloss: "Greek poetess; in her poem the singer Olen came from the land of the Hyperboreans to Delphi and became the first prophet of Phoibos",
  },
  {
    head: "Chimaireus",
    pos: "proper noun",
    gloss: "a daemon of Trojan soil, paired with Lykos; at the god’s bidding Menelaos was to win both over for the Spartans",
  },
  {
    head: "Chryses",
    pos: "proper noun",
    gloss: "the old priest of the Iliad, whose prayer runs ‘may the Danaans pay for my tears’ (Α 42)",
  },
  {
    head: "Danaiden",
    pos: "proper noun",
    gloss: "the Danaids, the daughters of Danaos",
  },
  {
    head: "Danaos",
    pos: "proper noun",
    gloss: "mythical Greek king, father of the Danaids; his legend points the way to the origin of the name Danaoi",
  },
  {
    head: "Gymnopaidia",
    pos: "proper noun",
    gloss: "Spartan festival, whose founding in Sparta (666) made full nakedness prevail",
  },
  {
    head: "Hagnon",
    pos: "proper noun",
    gloss: "an author cited for the view that Apollon was born in Lycia",
  },
  {
    head: "Herakliden",
    pos: "proper noun",
    gloss: "the Herakleidai, descendants of Herakles; a branch of them was named after Lykormas",
  },
  {
    head: "Hyperboreerin",
    pos: "noun",
    gloss: "a Hyperborean woman, such as Laodike",
  },
  {
    head: "Isaios",
    pos: "proper noun",
    gloss: "Isaios, Attic orator, cited as a writer in the midst of court life who attests the sacrifice of the juror’s fee to Lykos",
  },
  {
    head: "Ithome",
    pos: "proper noun",
    gloss: "mountain and citadel in Messenia, with a spring from which water was brought daily to the temple of Zeus Ithomatas",
  },
  {
    head: "Ithomatas",
    pos: "proper noun",
    gloss: "Zeus Ithomatas, Zeus of Mount Ithome in Messenia, to whose temple water was brought daily from the spring of the citadel Ithome",
  },
  {
    head: "Kynortas",
    pos: "proper noun",
    gloss: "mythical king of Sparta, son of Amyklas and father of Perieres",
  },
  {
    head: "Kyprische",
    pos: "proper noun",
    gloss: "the Cypria, the ‘Cyprian epic’ of the Trojan cycle, in which Kyknos faces Achilleus as Poseidon’s son",
  },
  {
    head: "Kappadokier",
    pos: "noun",
    gloss: "a Cappadocian, person from Cappadocia in Asia Minor, as the saint Kanides is called",
  },
  {
    head: "Kanides",
    pos: "proper noun",
    gloss: "Christian saint from Cappadocia (feast 10 June), so devout as an infant that he refused his mother’s left breast",
  },
  {
    head: "Elpidios",
    pos: "proper noun",
    gloss: "Christian hermit, whose holiness showed in that for 25 years he never saw the sun once past midday, nor the stars rising in the west",
  },
  {
    head: "Julianus",
    pos: "proper noun",
    gloss: "Julian, called the Apostate, Roman emperor who returned to the gods of Greece",
  },
  {
    head: "Epiphanios",
    pos: "proper noun",
    gloss: "Epiphanios of Salamis, Greek Church Father, cited for the rule, in force before the end of the 4th century, that the Eucharist on Sundays and feast days fell in the first half of the day",
  },
  {
    head: "komen",
    pos: "noun",
    gloss: "Greek: plural of kome (κώμη, ‘village’); the old village communities from which Sparta, and Megara, were formed",
  },
  {
    head: "Lykeion",
    pos: "proper noun",
    gloss: "the Lykeion, a consecrated tract of great extent outside the walls of Athens, with plentiful trees even in Sulla’s time, later with a gymnasion; the citizen levy mustered and drilled there and the polemarch had his office there; Epidauros also had a gymnasion of this name, and a Lykeion in Thessaly belonged to the Peleus saga",
  },
  {
    head: "Lykaon",
    pos: "proper noun",
    gloss: "Lykaon, legendary ancestor of the Arcadians, in whose story the horror of eating human flesh at the expiatory sacrifice to Zeus Lykaios takes shape; his surviving son is Nyktimos, and Pandaros is called his son",
  },
  {
    head: "Lykier",
    pos: "noun",
    gloss: "the Lycians, people of Lykia; in the Athenian legend the Termilai got the name Lykier from Lykos",
  },
  {
    head: "Lykeios",
    pos: "proper noun",
    gloss: "Lykeios, cult title of Apollon at Athens, where his statue stood in the gymnasion of the Lykeion; Usener argues that the god was named after the Lykeion, not the Lykeion after the god",
  },
  {
    head: "Pandaros",
    pos: "proper noun",
    gloss: "Pandaros, the archer of the Iliad who leads the troops of Zeleia, dear to Apollon; the text takes him as mythologically equivalent to Pandion and names Lykaon as his father",
  },
  {
    head: "Lykaion",
    pos: "proper noun",
    gloss: "the Lykaion, mountain in Arcadia, on whose southern slope lay Lykosura, the city that Pausanias calls the oldest under the sun",
  },
  {
    head: "Ortygia",
    pos: "proper noun",
    gloss: "Ortygia, the earlier name of Delos, the island where Leto bore the divine twins; the text says the name means ‘rising of the light’, not ‘quail island’",
  },
  {
    head: "Sarpedon",
    pos: "proper noun",
    gloss: "Sarpedon, figure of the Lycian sagas (named with Glaukos and Bellerophon); in the Athenian legend Lykos came to Sarpedon’s land of the Termilai; the name also occurs in the cult titles Apollon Sarpedonios and Artemis Sarpedonia",
  },
  {
    head: "Lykomedes",
    pos: "proper noun",
    gloss: "Lykomedes, Greek personal name; in Usener the Lykomedes of Skyros who in one tradition threw Theseus from a rock and killed him; Usener calls the name merely a further formation from Lykos",
  },
  {
    head: "Maleatas",
    pos: "proper noun",
    gloss: "Maleatas, title of Apollon at Epidauros, whose temple stood on Mount Kynortion south-east of the sanctuary of Asklepios; Usener counts Maleatas among the Greek special gods",
  },
  {
    head: "Pan",
    pos: "proper noun",
    gloss: "Pan, Greek god, worshipped in Arcadia as Lykaios",
  },
  {
    head: "Perikles",
    pos: "proper noun",
    gloss: "Perikles, Athenian statesman, under whose leadership the gymnasion at the Lykeion was built",
  },
  {
    head: "Polybios",
    pos: "proper noun",
    gloss: "Polybios, Greek historian; in §12 his father is named as bearing the name Lykortas",
  },
  {
    head: "Lykaios",
    pos: "proper noun",
    gloss: "Lykaios, title of Zeus, worshipped on a bare mountain peak that only the god and his priest could enter, with human sacrifice into imperial times",
  },
  {
    head: "Lykaithos",
    pos: "proper noun",
    gloss: "Lykaithos, mythical king of Corinth and a favourite personal name on Kos and Rhodes; the text glosses it ‘he who makes the light burn’",
  },
  {
    head: "Lykios",
    pos: "proper noun",
    gloss: "Lykios, title of Apollon, beside Lykeios; the Rhodian Lykos is said to have founded the sanctuary of Apollon Lykios on the Xanthos",
  },
  {
    head: "Lykopolis",
    pos: "proper noun",
    gloss: "Lykopolis, Egyptian city in the Thebais, named because of its sun cult",
  },
  {
    head: "Lykormas",
    pos: "proper noun",
    gloss: "Lykormas, name of the same meaning as Kynortas; a branch of the Herakleidai was named after him",
  },
  {
    head: "Lykortas",
    pos: "proper noun",
    gloss: "Lykortas, a personal name the text glosses ‘he who lets the light rise’; Polybios’ father bore it, and it occurs in Arcadian legend",
  },
  {
    head: "Makedonier",
    pos: "noun",
    gloss: "Macedonians; the text calls them the intermediate link between the Thracian-Bithynian peoples and the historical Greeks",
  },
  {
    head: "Mariandyner",
    pos: "noun",
    gloss: "the Mariandynians, a people of north-western Asia Minor; in the Argonaut saga their Lykos is set against the Bebrykian king Amykos",
  },
  {
    head: "Menestheus",
    pos: "proper noun",
    gloss: "Menestheus, Greek personal name; in Usener §12 a grandson of Erechtheus who in one tradition stirred up unrest at Athens, whereupon Theseus cursed the Athenians and left for Skyros",
  },
  {
    head: "Nykteus",
    pos: "proper noun",
    gloss: "Nykteus, in the Boeotian saga the elder brother of Lykos and father of Antiope",
  },
  {
    head: "Nyktimos",
    pos: "proper noun",
    gloss: "Nyktimos, in the Arcadian saga the surviving son of Lykaon",
  },
  {
    head: "Olympos",
    pos: "proper noun",
    gloss: "Mount Olympos, where Zeus is enthroned on the bright height above the wreath of clouds",
  },
  {
    head: "Olēn",
    pos: "proper noun",
    gloss: "Olēn, mythical singer to whom the Delians traced their old cult songs; held to be a Lycian, and by the poem of Boio the first prophet of Phoibos at Delphi",
  },
  {
    head: "Palladion",
    pos: "proper noun",
    gloss: "the Palladion at Athens, where a law court stood under the protection of Zeus",
  },
  {
    head: "Pandareos",
    pos: "proper noun",
    gloss: "Pandareos, a mythical figure whom the text, with Pandaros, takes as mythologically equivalent to Pandion",
  },
  {
    head: "Peleussage",
    pos: "noun",
    gloss: "the Peleus saga; the Thessalian Lykeion is tied to it, and Ovid’s version places the spot where the wolf turned to stone on the border of Lokris and Phokis",
  },
  {
    head: "Perieres",
    pos: "proper noun",
    gloss: "Perieres, son of the mythical Spartan king Kynortas",
  },
  {
    head: "Pheneos",
    pos: "proper noun",
    gloss: "Pheneos, town in the north of Arcadia, near which lay Lykuria",
  },
  {
    head: "Philokleon",
    pos: "proper noun",
    gloss: "Philokleon, the juror (heliast) of Aristophanes’ Wasps, who prays to the hero Lykos",
  },
  {
    head: "Phlya",
    pos: "proper noun",
    gloss: "Phlya, Attic deme, cult seat of the priestly clan of the Lykomidai",
  },
  {
    head: "Phoibos",
    pos: "proper noun",
    gloss: "Phoibos, Greek name of Apollon",
  },
  {
    head: "Phokerland",
    pos: "proper noun",
    gloss: "Phokis, the land of the Phokians; in the text the mythical king Lykoros ruled there at the time of the great flood",
  },
  {
    head: "Pythagoreer",
    pos: "noun",
    gloss: "the Pythagoreans, followers of Pythagoras",
  },
  {
    head: "Semos",
    pos: "proper noun",
    gloss: "Semos, Greek writer who, like Apollodoros, knew the opinion that Apollon was born in Lykia",
  },
  {
    head: "Stesichoros",
    pos: "proper noun",
    gloss: "Stesichoros, Greek lyric poet; with Hesiod he gave the saga of Kyknos and Herakles its poetic form",
  },
  {
    head: "Teos",
    pos: "proper noun",
    gloss: "Teos, Greek city on the coast of Asia Minor; the inscription CIG 3064 names the Zoriadai of Teos",
  },
  {
    head: "Termilen",
    pos: "proper noun",
    gloss: "the Termilai, the people of the land to which Lykos came to Sarpedon; from him they were afterwards called Lykians",
  },
  {
    head: "Thebais",
    pos: "proper noun",
    gloss: "the Thebais, the region of Upper Egypt around Thebes, where Lykopolis lay",
  },
  {
    head: "Trozen",
    pos: "proper noun",
    gloss: "Troizen, city in the Argolid, where Artemis was worshipped as Lykeia",
  },
  {
    head: "Ostrakismos",
    pos: "noun",
    gloss: "ostracism, the Athenian vote of banishment by potsherds; the text says later tradition made Theseus its first victim",
  },
  {
    head: "Despoina",
    pos: "proper noun",
    gloss: "Greek goddess whose name means ‘mistress’; in Arkadia (Lykosura) a goddess distinct from Kore or Persephone, regarded as Demeter’s daughter; in Attic belief Kore is called Despoina",
  },
  {
    head: "Basileia",
    pos: "proper noun",
    gloss: "Greek ‘queen’ (βασίλεια): the maiden Pisthetairos wins as bride in Aristophanes’ Birds; a goddess of cult, and the name of games at Lebadeia",
  },
  {
    head: "Alalkomenai",
    pos: "proper noun",
    gloss: "Boiotian city near which stood a temple of Athena (the Alalkomeneion); also the plural goddesses Ἀλαλκόμεναι whose sanctuary Usener infers behind the place name",
  },
  {
    head: "Soteira",
    pos: "proper noun",
    gloss: "Greek Σώτειρα ‘saviour’ (feminine): in Arkadia the name of Kore or Persephone; also used of Artemis",
  },
  {
    head: "Briseus",
    pos: "proper noun",
    gloss: "Greek Βρισεύς, cult epithet of Dionysos (Dionysos Briseus); its feminine counterpart is Briseïs",
  },
  {
    head: "Briseïs",
    pos: "proper noun",
    gloss: "Greek Briseïs, the girl of the Iliad; Usener once took her as the feminine counterpart of Briseus, Wilamowitz takes her as ‘the girl of Bresa’",
  },
  {
    head: "Kyzikos",
    pos: "proper noun",
    gloss: "Greek city on the Propontis; its cult kept an Apollon Iasonios and an Athena Iasonia; in Book Two the free city that Arrhidaeus besieged in vain (319 BC)",
  },
  {
    head: "Lykosura",
    pos: "proper noun",
    gloss: "Arkadian city on the slopes of Mount Lykaion, called ‘the oldest city under the sun’ by Pausanias; site of the temple and statue group of Despoina",
  },
  {
    head: "Menelaos",
    pos: "proper noun",
    gloss: "Greek hero, king of Sparta; in the Iliad Hera Argeia and Athena Alalkomeneis are his protecting goddesses",
  },
  {
    head: "Alalkomeneus",
    pos: "proper noun",
    gloss: "Boiotian legendary figure, the first man, who was said to have raised Athena; also a cult epithet of Zeus",
  },
  {
    head: "Areopag",
    pos: "proper noun",
    gloss: "the Areopagos, the hill at Athens where the Semnai were worshipped",
  },
  {
    head: "Argeia",
    pos: "proper noun",
    gloss: "Greek ‘Argive’, epithet of Hera (Hera Argeia), with a temple at Sparta and cult also on Kos and among the Veneti",
  },
  {
    head: "Argeïschen",
    pos: "proper noun",
    gloss: "Greek: Argive, of Argos (in ‘the Argive Hera’)",
  },
  {
    head: "Basile",
    pos: "proper noun",
    gloss: "in Usener, the Attic goddess Βασίλη ‘queen’, sharing a sanctuary with Neleus in Athens; shown being carried off by Echelos on a relief",
  },
  {
    head: "Empedokles",
    pos: "proper noun",
    gloss: "Greek philosopher and poet of Akragas, famed as a wind-stopper (Κωλυσανέμας, Ἀλεξανέμας) and who spoke of ‘queen Kypris’",
  },
  {
    head: "Erinys",
    pos: "proper noun",
    gloss: "Greek avenging goddess, an epithet of Demeter (Demeter Erinys at Thelpusa); in Aischylos πότνια is her epithet",
  },
  {
    head: "Erinyen",
    pos: "proper noun",
    gloss: "the Erinyes, Greek avenging goddesses",
  },
  {
    head: "Eumeniden",
    pos: "proper noun",
    gloss: "the Eumenides, Greek goddesses; Usener finds behind them and the two Eleusinian deities the single concept of the Potniai",
  },
  {
    head: "Kandaules",
    pos: "proper noun",
    gloss: "Lydian name Κανδαύλης, equated by ancient grammarians with Hermes and Herakles; for the Lydians a god, meaning the same as Κυνάγχης ‘dog-throttler’",
  },
  {
    head: "Kaphyai",
    pos: "proper noun",
    gloss: "Arkadian town, near which lay the place Kondylea",
  },
  {
    head: "Ogyges",
    pos: "proper noun",
    gloss: "Greek legendary figure, father of Alalkomenia, Thelxinoia and Aulis",
  },
  {
    head: "Phigalia",
    pos: "proper noun",
    gloss: "Arkadian town with a ‘black’ Demeter, whose horse’s head was ringed by snakes",
  },
  {
    head: "Phlius",
    pos: "proper noun",
    gloss: "Greek city in the northeastern Peloponnese",
  },
  {
    head: "Phlias",
    pos: "proper noun",
    gloss: "Greek hero, son of Dionysos and Chthonophyle, also called Phlius, eponym of the city of Phlius",
  },
  {
    head: "Phlye",
    pos: "proper noun",
    gloss: "Attic deme, whose eponym was Phlyos",
  },
  {
    head: "Phlyos",
    pos: "proper noun",
    gloss: "Attic hero, son of Ge and father of Kelainos, eponym of the deme Phlye",
  },
  {
    head: "Phoronis",
    pos: "proper noun",
    gloss: "early Greek epic poem (Φορωνίς), which spoke of ‘the Olympian queen, the Argive Hera’",
  },
  {
    head: "Tychon",
    pos: "proper noun",
    gloss: "Greek Τύχων, god of the vineyards related to Priapos; as Hermes Tychon known in Ionia",
  },
  {
    head: "Amaia",
    pos: "proper noun",
    gloss: "Greek Ἀμαία, a special goddess named in a proverb with Azesia",
  },
  {
    head: "Azesia",
    pos: "proper noun",
    gloss: "Greek Ἀζησία ‘ripener’, a harvest goddess named in a proverb with Amaia",
  },
  {
    head: "Anaphe",
    pos: "proper noun",
    gloss: "Greek island in the Aegean",
  },
  {
    head: "Anytos",
    pos: "proper noun",
    gloss: "Titan at Lykosura, shown armed beside Despoina and called her educator",
  },
  {
    head: "Ariadne",
    pos: "proper noun",
    gloss: "Cretan heroine, whom Theseus was unfaithful to",
  },
  {
    head: "Aristarcho",
    pos: "proper noun",
    gloss: "Aristarchos, the Alexandrian Homeric scholar whose Homeric syntax and view of ἀλαλκ- Usener cites",
  },
  {
    head: "Artaki",
    pos: "proper noun",
    gloss: "town in Mysia where a stone with a relief of Hermes was found",
  },
  {
    head: "Aspalis",
    pos: "proper noun",
    gloss: "Greek heroine who hanged herself after Tartaros violated her; her body vanished and a statue was found instead",
  },
  {
    head: "Asteris",
    pos: "proper noun",
    gloss: "small Greek island near Ithaka",
  },
  {
    head: "Athenaïs",
    pos: "proper noun",
    gloss: "Greek legendary figure, named as wife of Alalkomeneus",
  },
  {
    head: "Bendis",
    pos: "proper noun",
    gloss: "goddess of the pre-Greek tribes in the north of the Balkan peninsula, whom Usener equates with Artemis",
  },
  {
    head: "Blaste",
    pos: "proper noun",
    gloss: "Greek goddess of growth, worshipped with Kurotrophos at the same place in Athens",
  },
  {
    head: "Bresa",
    pos: "proper noun",
    gloss: "Greek place name; Wilamowitz takes Briseïs as ‘the girl of Bresa’",
  },
  {
    head: "Byzantion",
    pos: "proper noun",
    gloss: "Greek city on the Bosporus, later Constantinople",
  },
  {
    head: "Chthonophyle",
    pos: "proper noun",
    gloss: "Greek heroine, mother by Dionysos of Phlias",
  },
  {
    head: "Deurioper",
    pos: "proper noun",
    gloss: "the Deuriopes, a people of an Illyrian region",
  },
  {
    head: "Diodoros",
    pos: "proper noun",
    gloss: "Diodoros of Sicily, Greek historian (1st century BC); Usener here cites his euhemeristic myth of Basileia",
  },
  {
    head: "Echelo",
    pos: "proper noun",
    gloss: "Echelos, Greek hero who carries off Basile on a relief",
  },
  {
    head: "Euopis",
    pos: "proper noun",
    gloss: "Greek heroine who hanged herself; with Phaidra and Polymede, one of those whose name Usener takes as proof that the hanging motif rests on the idea of the dying moon",
  },
  {
    head: "Phaidra",
    pos: "proper noun",
    gloss: "Greek heroine Phaedra, grouped by Usener with Euopis and Polymede",
  },
  {
    head: "Haliartos",
    pos: "proper noun",
    gloss: "Boiotian town, in whose territory lay a sanctuary of the Praxidikai",
  },
  {
    head: "Heliaden",
    pos: "proper noun",
    gloss: "the Heliades, ‘daughters of the sun’ of Greek myth",
  },
  {
    head: "Herodianos",
    pos: "proper noun",
    gloss: "Herodianos, Greek grammarian, cited for the Brisēides",
  },
  {
    head: "Hipponax",
    pos: "proper noun",
    gloss: "Greek iambic poet (6th century BC); Usener quotes his invocation of Hermes as Μαίης παῖς ‘child of Maia’ and Κυνάγχης",
  },
  {
    head: "Ilissos",
    pos: "proper noun",
    gloss: "river of Athens; a sanctuary lay between the theatre of Dionysos and the Ilissos",
  },
  {
    head: "Ismenos",
    pos: "proper noun",
    gloss: "river of Boiotia (Thebes)",
  },
  {
    head: "Ithaka",
    pos: "proper noun",
    gloss: "Greek island, home of Odysseus",
  },
  {
    head: "Kaystros",
    pos: "proper noun",
    gloss: "river of Asia Minor; at its mouth stood a sanctuary of Basileus",
  },
  {
    head: "Knidos",
    pos: "proper noun",
    gloss: "Greek city in Asia Minor, with a sanctuary of Demeter from which a curse tablet survives",
  },
  {
    head: "Kondylea",
    pos: "proper noun",
    gloss: "place near Kaphyai in Arkadia, with a sanctuary of Artemis Kondyleatis",
  },
  {
    head: "Kondyleatis",
    pos: "proper noun",
    gloss: "Greek: Artemis Kondyleatis, Artemis of Kondylea in Arkadia",
  },
  {
    head: "Kondylitis",
    pos: "proper noun",
    gloss: "Greek: Artemis Kondylitis, worshipped at Methymna on Lesbos",
  },
  {
    head: "Kratinos",
    pos: "proper noun",
    gloss: "Greek comic poet, in whose plays Basileia played a role",
  },
  {
    head: "Kynaitha",
    pos: "proper noun",
    gloss: "Arkadian city",
  },
  {
    head: "Kynortion",
    pos: "proper noun",
    gloss: "Greek mountain, named with Kynaitha and Kynthos",
  },
  {
    head: "Kynthos",
    pos: "proper noun",
    gloss: "mountain on Delos",
  },
  {
    head: "Lokris",
    pos: "proper noun",
    gloss: "Greek region (Lokris) in central Greece",
  },
  {
    head: "Mistra",
    pos: "proper noun",
    gloss: "place near Sparta where a temple law was found",
  },
  {
    head: "Mykonos",
    pos: "proper noun",
    gloss: "Greek island in the Aegean",
  },
  {
    head: "Olbia",
    pos: "proper noun",
    gloss: "Greek city on the Black Sea, with a cult of Zeus Basileus",
  },
  {
    head: "Othrys",
    pos: "proper noun",
    gloss: "mountain range in Thessaly",
  },
  {
    head: "Pasikrateia",
    pos: "proper noun",
    gloss: "name in an inscription of Selinus, which Usener takes as a renewal or variation of the concept Despoina",
  },
  {
    head: "Pediakrates",
    pos: "proper noun",
    gloss: "Sicilian name, recalled by Usener beside Pasikrateia",
  },
  {
    head: "Peitho",
    pos: "proper noun",
    gloss: "Greek goddess Peitho, Persuasion, who has her own cult and in art her own figure",
  },
  {
    head: "Perserlande",
    pos: "proper noun",
    gloss: "the land of the Persians, Persia",
  },
  {
    head: "Phanai",
    pos: "proper noun",
    gloss: "promontory on Chios, linked to Apollon Phanaios",
  },
  {
    head: "Phersephatta",
    pos: "proper noun",
    gloss: "Greek form of the name Persephone, used in Aristophanes’ Thesmophoriazusae",
  },
  {
    head: "Philemon",
    pos: "proper noun",
    gloss: "Greek comic poet of the New Comedy; Usener notes that he still distinguished the Semnai from the Eumenides",
  },
  {
    head: "Pindaros",
    pos: "proper noun",
    gloss: "Pindar, Greek lyric poet",
  },
  {
    head: "Pisthetairos",
    pos: "proper noun",
    gloss: "hero of Aristophanes’ Birds, who founds the bird kingdom",
  },
  {
    head: "Pluton",
    pos: "proper noun",
    gloss: "Greek god Pluton, lord of the underworld",
  },
  {
    head: "Potniai",
    pos: "proper noun",
    gloss: "Greek Πότνιαι, the Potniai (‘ladies’), title of Demeter and Kore, also of the Erinyes; with shifted accent Ποτνιαί, a cult site of Demeter and Kore in Boiotia",
  },
  {
    head: "Praxinoa",
    pos: "proper noun",
    gloss: "Syracusan woman in Theokritos who swears by the πότνια",
  },
  {
    head: "Priapos",
    pos: "proper noun",
    gloss: "Greek god Priapos, ithyphallic god of fertility and gardens",
  },
  {
    head: "Skytobrachion",
    pos: "proper noun",
    gloss: "Dionysios Skytobrachion, Greek mythographer, whose account of Basileia Usener cites",
  },
  {
    head: "Staphylos",
    pos: "proper noun",
    gloss: "Greek hero connected with Dionysos Eustaphylos",
  },
  {
    head: "Strabon",
    pos: "proper noun",
    gloss: "Strabo, Greek geographer",
  },
  {
    head: "Taureas",
    pos: "proper noun",
    gloss: "man whose wrestling school Plato locates opposite the sanctuary of Basile",
  },
  {
    head: "Taygeton",
    pos: "proper noun",
    gloss: "mountain range in Lakonia",
  },
  {
    head: "Tempe",
    pos: "proper noun",
    gloss: "valley in Thessaly, near which lay the place Lytai",
  },
  {
    head: "Thelpusa",
    pos: "proper noun",
    gloss: "Arkadian town with a cult of Demeter Erinys",
  },
  {
    head: "Thelxinoia",
    pos: "proper noun",
    gloss: "one of the three Praxidikai (oath goddesses), held to be a daughter of Ogyges",
  },
  {
    head: "Theodoros",
    pos: "proper noun",
    gloss: "Theodorus, Greek personal name: in Usener the man who dedicated a lance-head to Basileus; in Droysen the father of Archelaus, satrap of Mesopotamia",
  },
  {
    head: "Tilphosischen",
    pos: "proper noun",
    gloss: "Greek: of the Tilphossion, a mountain in Boiotia",
  },
  {
    head: "Trephonios",
    pos: "proper noun",
    gloss: "Greek hero with an oracle at Lebadeia",
  },
  {
    head: "Triton",
    pos: "proper noun",
    gloss: "stream in Boiotia near Alalkomenai, tied to Athena’s birth story",
  },
  {
    head: "Veji",
    pos: "proper noun",
    gloss: "ancient city north of Rome, where Iuno regina was worshipped",
  },
  {
    head: "Lanuvium",
    pos: "proper noun",
    gloss: "Latin town where Iuno regina was worshipped",
  },
  {
    head: "Veneter",
    pos: "proper noun",
    gloss: "the Veneti, a people with a cult of Hera Argeia and Diomedes in a sacred grove",
  },
  {
    head: "Veneterland",
    pos: "proper noun",
    gloss: "the land of the Veneti, where Hera Argeia was worshipped in a sacred grove",
  },
  {
    head: "Zakynthos",
    pos: "proper noun",
    gloss: "Greek island in the Ionian sea",
  },
  {
    head: "Tartaro",
    pos: "proper noun",
    gloss: "Tartaros, in the legend of Aspalis the man who violated her",
  },
  {
    head: "Lebadeer",
    pos: "noun",
    gloss: "the people of Lebadeia in Boiotia, who gave their city to Zeus Basileus",
  },
  {
    head: "Lydier",
    pos: "noun",
    gloss: "the Lydians, people of Lydia in Asia Minor",
  },
  {
    head: "Syrakusanerin",
    pos: "noun",
    gloss: "woman of Syracuse (Praxinoa in Theokritos)",
  },
  {
    head: "Tarentinern",
    pos: "noun",
    gloss: "Tarentines, the people of Taras (Tarentum), for whom Aphrodite was queen",
  },
  {
    head: "Thurischer",
    pos: "adjective",
    gloss: "of Thurii, a Greek city in southern Italy; gold leaves in Thurian graves address Persephone as queen",
  },
  {
    head: "Kreterin",
    pos: "noun",
    gloss: "Cretan woman (Ariadne, the Cretan)",
  },
  {
    head: "Marser",
    pos: "noun",
    gloss: "the Marsi, an Italic people, among whom Iouia regena was worshipped",
  },
  {
    head: "Basileus",
    pos: "proper noun",
    gloss: "Greek βασιλεύς ‘king’: Zeus Basileus had cults on Paros, in Erythrai, Olbia and above all Lebadeia; traces of a god worshipped simply as ‘Basileus’ are scant",
  },
  {
    head: "Alalkomene",
    pos: "proper noun",
    gloss: "Greek Ἀλαλκομένη, name of Athena as a warding-off goddess",
  },
  {
    head: "Alalkomeneia",
    pos: "proper noun",
    gloss: "Greek Ἀλαλκομένεια, name in ‘spring of the Alalkomeneia’ near Mantineia in Arkadia",
  },
  {
    head: "Alalkomeneïs",
    pos: "proper noun",
    gloss: "Greek Ἀλαλκομενηίς, feminine counterpart of the masculine Alalkomeneus, an epithet of Hera and Athena",
  },
  {
    head: "Alalkomenia",
    pos: "proper noun",
    gloss: "Greek Ἀλαλκομενία, a daughter of Ogyges; also a name form used of Athena",
  },
  {
    head: "Alalkomenion",
    pos: "proper noun",
    gloss: "Greek Ἀλαλκομένειον: an Attic mountain said to bear this name; also the temple of Athena near Alalkomenai",
  },
  {
    head: "Aioler",
    pos: "proper noun, plural",
    gloss: "the Aiolians (Aeolians), one of the main Greek peoples, in Thessaly, Boiotia, Lesbos and Aiolis in Asia Minor",
  },
  {
    head: "Theo",
    pos: "proper noun",
    gloss: "the beginning of a name, Theo…, the rest broken off: the donor of a dedication from Akrai",
  },
  // Usener §§9–14: Latin and other non-Greek words, Roman gods and western places
  {
    head: "Abeona",
    pos: "proper noun",
    gloss: "Roman god of the indigitamenta, ‘of going away’, a guardian of the departing child; named in the text as a parallel to Hegemone",
  },
  {
    head: "Adeona",
    pos: "proper noun",
    gloss: "Roman god of the indigitamenta, ‘of coming to’, a guardian of the returning child; named in the text as a parallel to Hegemone",
  },
  {
    head: "Domiduca",
    pos: "proper noun",
    gloss: "Roman god of the indigitamenta, ‘she who leads home’; named in the text as a parallel to Hegemone",
  },
  {
    head: "Iterduca",
    pos: "proper noun",
    gloss: "Roman god of the indigitamenta, ‘she who leads on the way’; named in the text as a parallel to Hegemone",
  },
  {
    head: "Annona",
    pos: "proper noun",
    gloss: "Latin: Annona, the produce of the year, personified as a Roman goddess; named in the text as a parallel to Opora",
  },
  {
    head: "Aquileia",
    pos: "proper noun",
    gloss: "Aquileia, Roman city in north-eastern Italy, where an altar to Zeus Thales was set up",
  },
  {
    head: "Capitolinus",
    pos: "adjective",
    gloss: "Latin: of the Capitol; Juppiter Capitolinus, Jupiter of the Capitoline hill in Rome",
  },
  {
    head: "Constantine",
    pos: "proper noun",
    gloss: "Constantine, province of French Algeria in North Africa (ancient Numidia), where monuments of the goddess Nutrix were found",
  },
  {
    head: "Tiberius",
    pos: "proper noun",
    gloss: "Tiberius, Roman emperor (AD 14–37)",
  },
  {
    head: "Nutrix",
    pos: "noun",
    gloss: "Latin: nurse (dative Nutrici), the goddess Nutrix of Roman Africa, worshipped in dedications and with sacrifice",
  },
  {
    head: "Ouicula",
    pos: "noun",
    gloss: "Latin: ouicula (ovicula), a little sheep, offered to Nutrix",
  },
  {
    head: "arare",
    pos: "verb",
    gloss: "Latin: to plough; cognate with Greek ἐρέσσειν ‘to row’",
  },
  {
    head: "aratrum",
    pos: "noun",
    gloss: "Latin: plough; the counterpart of Greek ἄροτρον",
  },
  {
    head: "aritra",
    pos: "noun",
    gloss: "Vedic Sanskrit: aritra, ‘ship’ and ‘oar’, the Vedic counterpart of Greek ἄροτρον and Latin aratrum",
  },
  {
    head: "carp",
    pos: "word root",
    gloss: "Latin stem carp- of carpere, ‘to pluck’, cited as cognate of Greek καρπός ‘fruit’ and German Herbst",
  },
  {
    head: "caterua",
    pos: "noun",
    gloss: "Latin: caterua (caterva), literally a band or troop; here the name of a rite in which members of a community wound one another by throwing stones",
  },
  {
    head: "dominus",
    pos: "noun",
    gloss: "Latin: lord, master (as in dominus Saturnus)",
  },
  {
    head: "genetrix",
    pos: "noun",
    gloss: "Latin: she who bears, mother; corresponds to Greek Genetyllis",
  },
  {
    head: "nixi",
    pos: "adjective",
    gloss: "Latin: nixi (in di nixi), the ‘kneeling’ gods of childbirth, named after the kneeling posture of women in labour",
  },
  {
    head: "sap",
    pos: "word root",
    gloss: "Latin stem sap-; in Usener cited as cognate of Greek ὀπός ‘juice’ and German Saft",
  },
  {
    head: "hari",
    pos: "adjective",
    gloss: "Vedic Sanskrit: hari, ‘fire-coloured, tawny’; the two tawny horses (hárī) of Indra",
  },
  {
    head: "haritas",
    pos: "noun",
    gloss: "Vedic Sanskrit: haritas, the name of the sun-horses, corresponding to Greek Charites",
  },
  {
    head: "Veda",
    pos: "proper noun",
    gloss: "The Veda, the oldest sacred texts of India",
  },
  {
    head: "mĕderi",
    pos: "verb",
    gloss: "Latin: to heal, to treat (medeor)",
  },
  {
    head: "mĕdicus",
    pos: "noun",
    gloss: "Latin: physician, healing (medicus)",
  },
  {
    head: "medica",
    pos: "adjective",
    gloss: "Latin: healing (feminine of medicus), as in Minerua medica",
  },
  {
    head: "mitis",
    pos: "adjective",
    gloss: "Latin: mild, gentle",
  },
  {
    head: "Meditrina",
    pos: "proper noun",
    gloss: "Roman goddess dea Meditrina, whose name is related to medeor, ‘to heal’",
  },
  {
    head: "Minerua",
    pos: "proper noun",
    gloss: "Latin spelling of Minerva, Roman goddess; Minerua medica ‘the healing Minerva’",
  },
  {
    head: "mād",
    pos: "word root",
    gloss: "Zend and Greek word root mād- ‘to treat medically’, with long vowel (Latin has măd-)",
  },
  {
    head: "mādh",
    pos: "verb",
    gloss: "Zend: to treat medically (mādha ‘wisdom, medicine’)",
  },
  {
    head: "pavjavan",
    pos: "proper noun",
    gloss: "reconstructed base form (Grundform) from which the name Paian is derived, from the root pu",
  },
  {
    head: "Mercurius",
    pos: "proper noun",
    gloss: "Latin: Mercury, the Roman god, identified with Hermes; Mercurius nuntius is the messenger shown leading Vibia to the banquet of the blessed in a catacomb painting",
  },
  {
    head: "Crassus",
    pos: "proper noun",
    gloss: "Crassus, Roman family name; Marcus Licinius Crassus, who heard a fig-seller’s cry as an omen when he set out on the war against the Parthians",
  },
  {
    head: "Flaccus",
    pos: "proper noun",
    gloss: "Latin family name Flaccus; in §14 Gessius Flaccus, strategos of Smyrna, who dedicated a gift to Herakles Hoplophylax",
  },
  {
    head: "Gessius",
    pos: "proper noun",
    gloss: "Roman family name; Gessius Flaccus, strategos of Smyrna, who dedicated a gift to Herakles Hoplophylax",
  },
  {
    head: "Vibia",
    pos: "proper noun",
    gloss: "Roman woman’s name; the Vibia of a wall painting in a pagan hypogeum of the catacombs of Praetextatus, led to the banquet of the blessed by the bonus angelus",
  },
  {
    head: "Praetextatus",
    pos: "proper noun",
    gloss: "Praetextatus: the catacombs of St Praetextatus at Rome, with a wall painting from a pagan hypogeum",
  },
  {
    head: "Quirinalis",
    pos: "adjective",
    gloss: "Latin: of Quirinus; the flamen Quirinalis is the priest of Quirinus, who offers the dog sacrifice of 25 April to Robigus",
  },
  {
    head: "Robigus",
    pos: "proper noun",
    gloss: "Roman god of grain rust (mildew), also worshipped as a goddess Robigo; the flamen Quirinalis offers her the dog sacrifice of 25 April",
  },
  {
    head: "Cauneas",
    pos: "proper noun",
    gloss: "the cry of a fig-seller before Crassus’ Parthian expedition, heard as caue ne eas ‘beware, do not go’, an omen (κληδών)",
  },
  {
    head: "Tusculum",
    pos: "proper noun",
    gloss: "Tusculum, ancient town in Latium near Rome; a stone found there bears a dedication to Pheme Euangelos (IGSI 1120)",
  },
  {
    head: "Vitruvius",
    pos: "proper noun",
    gloss: "Vitruvius, Roman architect and author of De architectura; Usener cites him (X 7) for the Ephesian story of the shepherd Pixodaros renamed Euangelos",
  },
  {
    head: "Peregrinus",
    pos: "proper noun",
    gloss: "Peregrinus Proteus, the Cynic philosopher mocked by Lucian, who spread the word that after death he would become a ‘night-watch daimon’",
  },
  {
    head: "Brahma",
    pos: "proper noun",
    gloss: "Brahma, god of Indian religion, later the creator god of Hinduism; Usener sets Brahmaṇaspati, later Brahma, beside Hesychos as a god formed out of the ritual itself",
  },
  {
    head: "Lambaese",
    pos: "proper noun",
    gloss: "Lambaese (Lambaesis), Roman military town in Numidia (North Africa), source of a dedicatory inscription to Medaurus",
  },
  {
    head: "Delmatien",
    pos: "proper noun",
    gloss: "Delmatien (Dalmatia), Roman province on the east coast of the Adriatic",
  },
  {
    head: "Medaurus",
    pos: "proper noun",
    gloss: "Medaurus, a god worshipped in Dalmatia, whose figure a dedicatory inscription from Lambaese describes; set beside Sozon and Mandros as a parallel",
  },
  {
    head: "Asur",
    pos: "noun",
    gloss: "Indian: the Asuras, the general name of the evil demons; in the Atharvaveda the Dānavás are equated with them",
  },
  {
    head: "Dānu",
    pos: "proper noun",
    gloss: "Indian: in the hymns of the Rigveda a name for the demon fought by Indra, set beside Vṛtra or Ahi or standing alone; in Old Bactrian (the Yashts) dānu means ‘enemies’",
  },
  {
    head: "Dānavá",
    pos: "proper noun",
    gloss: "Indian: patronymic form of Dānu, in the Rigveda a name of the demon fought by Indra, once (I 32, 9) identified with Vṛtra",
  },
  {
    head: "Dānavás",
    pos: "proper noun",
    gloss: "Indian: plural of Dānavá; absent from the Rigveda, but found twice in the Atharvaveda, where it already means the Asuras, the evil demons; Usener sets it beside Greek Δαναοί",
  },
  {
    head: "Ahi",
    pos: "proper noun",
    gloss: "Indian: a name, beside Vṛtra, for the demon fought by Indra in the hymns of the Rigveda, with which Dānu is set",
  },
  {
    head: "Atharvaveda",
    pos: "proper noun",
    gloss: "the Atharvaveda, one of the four Vedas, the Indian sacred collections; cited for the plural Dānavás",
  },
  {
    head: "Dyaush",
    pos: "proper noun",
    gloss: "Indian: the Vedic sky god, Dyaush-pitar (‘father Dyaush’), who became Greek Ζεὺς πατήρ and Roman Iuppiter, father of gods and men",
  },
  {
    head: "kun",
    pos: "word root",
    gloss: "the root form kun beside kvan, to which Usener refers the Greek compounds in κυν-; he sets them beside those in λυκο- as equivalent in value",
  },
  {
    head: "leuc",
    pos: "word root",
    gloss: "Latin: the old stem form leuc- (lovc-) of lux, ‘light’, as in Loucetius and Leucesius",
  },
  {
    head: "Leucesius",
    pos: "proper noun",
    gloss: "Latin: a name built on the stem leuc- of lux, ‘light’, listed with Loucetius among the words for Iuppiter and Mars",
  },
  {
    head: "cardo",
    pos: "noun",
    gloss: "Latin: hinge, pivot; the north–south line of the Roman land survey, which cuts the east–west line (decumanus); Usener’s ‘hinge-line’",
  },
  {
    head: "decumanus",
    pos: "noun",
    gloss: "Latin: the east–west line of the Roman land survey, cut by the cardo",
  },
  {
    head: "compitum",
    pos: "noun",
    gloss: "Latin: crossroads, the place where roads cross; the public square of a settlement",
  },
  {
    head: "discrimen",
    pos: "noun",
    gloss: "Latin: dividing line, point of separation; Usener calls it the ‘cutting point’ of crossing lines",
  },
  {
    head: "inuictus",
    pos: "adjective",
    gloss: "Latin: unconquered (invictus); Sol inuictus, the ‘Unconquered Sun’ of the Roman emperor cult",
  },
  {
    head: "iou",
    pos: "word root",
    gloss: "Latin: the old form of the first element of iudex (iou-dex), ‘one who shows the law’, a judge",
  },
  {
    head: "horae",
    pos: "noun",
    gloss: "Latin: hours (plural of hora); horae canonicae, the canonical hours of the Church’s daily prayer, seven in the breviary",
  },
  {
    head: "canonicae",
    pos: "adjective",
    gloss: "Latin: canonical (feminine plural of canonicus), as in horae canonicae, the canonical hours",
  },
  {
    head: "citoyen",
    pos: "noun",
    gloss: "French: citizen (as in ‘citoyen Dupuis’)",
  },
  {
    head: "Loucetius",
    pos: "proper noun",
    gloss: "Latin: Loucetius, title of Iuppiter and Mars, named in §12 among the Latin words from the stem lovc- (leuc-) ‘shine’",
  },
  {
    head: "Lucretilis",
    pos: "proper noun",
    gloss: "Latin name, listed with Lucretius as dependent on Lŭceres, i.e. on the short stem luc-, unlike the lengthened stem lovc- (leuc-) of the other Latin words for light",
  },
  {
    head: "Lucretius",
    pos: "proper noun",
    gloss: "Latin family name Lucretius; Usener lists it with Lucretilis as dependent on Lŭceres and so on the short stem luc- ‘shine’",
  },
  {
    head: "Lŭceres",
    pos: "proper noun",
    gloss: "Latin: the Luceres, one of the three old tribes of Rome (with Ramnes and Tities); in §12 the Latin form of the stem luc- with short u",
  },
  {
    head: "Martius",
    pos: "adjective",
    gloss: "Latin: of Mars; in campus Martius, the ‘Field of Mars’ at Rome, the assembly and drill ground outside the city wall, which §12 compares with the Lykeion at Athens",
  },
  {
    head: "Soranus",
    pos: "proper noun",
    gloss: "Latin: Soranus, a name; Usener compares it with Sol and takes it as probably of the same root and formation as Olēn",
  },
  {
    head: "Tities",
    pos: "proper noun",
    gloss: "Latin: Tities (also Titii), one of the three old tribes of Rome (with Ramnes and Luceres)",
  },
  {
    head: "lovc-",
    pos: "word root",
    gloss: "the lengthened stem form lovc- (leuc-) of the root luk ‘shine’, which the Italic languages use in lux, lucere, lumen, lucus, Luna and Mars Loucetius",
  },
  {
    head: "luk",
    pos: "word root",
    gloss: "luk ‘shine’, the root whose initial l the European languages share against Aryan ruk",
  },
  {
    head: "ruk",
    pos: "word root",
    gloss: "the Aryan (Indo-Iranian) form of the root ‘shine’, where the European languages have luk with initial l",
  },
  {
    head: "lucere",
    pos: "verb",
    gloss: "Latin: to shine, be light",
  },
  {
    head: "lucus",
    pos: "noun",
    gloss: "Latin: sacred grove, wood",
  },
  {
    head: "lumen",
    pos: "noun",
    gloss: "Latin: light",
  },
  {
    head: "lukabant",
    pos: "word root",
    gloss: "the reconstructed stem lukabant- (in lukabant-jo-), from which the text derives the name of the hill Lykabettos, in whose shadow the summer solstice was observed",
  },
  {
    head: "tempestas",
    pos: "noun",
    gloss: "Latin: period of time, season; weather, storm; the text gives it as a further formation from tempus",
  },
  {
    head: "pitar",
    pos: "noun",
    gloss: "Sanskrit: father, in the Vedic Dyaush-pitar (‘father heaven’), the counterpart of Zeus pater and Iuppiter",
  },
  {
    head: "vrakas",
    pos: "word root",
    gloss: "the ‘wolf’ word that §12 gives as the source of Greek λύκος ‘wolf’, the sense that popular etymology put in place of the old light-word",
  },
  {
    head: "Vṛtra",
    pos: "proper noun",
    gloss: "Vṛtra, the demon fought by Indra in the Rigveda, named in the hymns alongside Dānu and Ahi",
  },
  {
    head: "Vylkana",
    pos: "proper noun",
    gloss: "Bulgarian: the beautiful Vylkana (the name means ‘she-wolf’) of a poem, beloved of the sun god, let down to earth before her delivery",
  },
  {
    head: "Çatapathabrāhmana",
    pos: "proper noun",
    gloss: "the Śatapatha Brāhmaṇa, a Vedic prose text on the ritual; §12 cites it for the shortened vowel in danu",
  },
  {
    head: "Dianae",
    pos: "proper noun",
    gloss: "Latin: dative of Diana, as in an inscription ‘Dianae reginae’",
  },
  {
    head: "reginae",
    pos: "noun",
    gloss: "Latin: to the queen (dative of regina), as in ‘Dianae reginae’",
  },
  {
    head: "regena",
    pos: "noun",
    gloss: "Italic dialect form of Latin regina ‘queen’, in Iouia regena, which Usener here places among the Marsi",
  },
  {
    head: "Iouia",
    pos: "proper noun",
    gloss: "Italic goddess, the feminine counterpart of Iouis; Usener here cites Iouia regena among the Marsi",
  },
  {
    head: "caeli",
    pos: "noun",
    gloss: "Latin: of heaven (genitive of caelum), as in regina caeli",
  },
  {
    head: "caelorum",
    pos: "noun",
    gloss: "Latin: of the heavens (genitive plural of caelum), as in regina caelorum",
  },
  {
    head: "mundi",
    pos: "noun",
    gloss: "Latin: of the world (genitive of mundus), as in regina mundi",
  },
  {
    head: "candere",
    pos: "verb",
    gloss: "Latin: to glow, shine white",
  },
  {
    head: "cista",
    pos: "noun",
    gloss: "Latin: chest, box; the mystery chest held by Despoina’s statue",
  },
  {
    head: "fu",
    pos: "word root",
    gloss: "Latin root fu- ‘to be, grow’, in fuam and futuo, beside Greek φύω",
  },
  {
    head: "futuo",
    pos: "verb",
    gloss: "Latin: I have sexual intercourse (with), cited under the root fu-",
  },
  {
    head: "era",
    pos: "noun",
    gloss: "Latin: mistress, lady of the house",
  },
  {
    head: "opes",
    pos: "noun",
    gloss: "Latin: means, resources, wealth (plural of ops)",
  },
  {
    head: "optimus",
    pos: "adjective",
    gloss: "Latin: best, as in Iuppiter optimus maximus",
  },
  {
    head: "quiritar",
    pos: "verb",
    gloss: "Latin quiritare: to cry out, wail loudly; Usener sets it beside the German for ‘to raise a hue and cry’",
  },
  {
    head: "stringere",
    pos: "verb",
    gloss: "Latin: to draw tight, bind; Usener uses it (alongside ‘to lace, tie’) for the conjectured basic meaning of the root δυλ- behind δοῦλος",
  },
  {
    head: "schematologia",
    pos: "noun",
    gloss: "Greek-derived Latin term for the study of figures (schemata) of speech, as in schematologia Aristarchea",
  },
  {
    head: "Aristarchea",
    pos: "adjective",
    gloss: "Latin: Aristarchean, of Aristarchos, in schematologia Aristarchea",
  },
  {
    head: "Cnidi",
    pos: "proper noun",
    gloss: "Latin: of Cnidus (Knidos), in Horace’s ‘O Venus regina Cnidi Paphique’",
  },
  {
    head: "Paphique",
    pos: "proper noun",
    gloss: "Latin: and of Paphos, in Horace’s ‘O Venus regina Cnidi Paphique’",
  },
  {
    head: "Marnā",
    pos: "proper noun",
    gloss: "Aramaic ‘our lord’, the title of the god of Gaza",
  },
  {
    head: "Sūryā",
    pos: "proper noun",
    gloss: "Vedic goddess, daughter of the sun god Savitar and bride of Soma",
  },
  {
    head: "Soma",
    pos: "proper noun",
    gloss: "Vedic god, bridegroom of Sūryā",
  },
  {
    head: "Domna",
    pos: "proper noun",
    gloss: "Domna, woman’s name; in Usener a saint of the Christian calendar (26 December) in whom he sees the Mother of the gods, called domina ‘mistress’, living on; elsewhere the empress Julia Domna",
  },
  {
    head: "ustae",
    pos: "noun",
    gloss: "Latin: the end of Aug(ustae), ‘august’, an epithet of the goddess Nutrix in the dedications Nutrici Aug(ustae)",
  },
  {
    head: "danu",
    pos: "noun",
    gloss: "Sanskrit: dānu, the base word of Dānava (the Dānavas, demons of the Veda); from the Śatapatha Brāhmaṇa on it is used with short a",
  },
  // Usener §§9–14: German words, sigla, abbreviations and scholars
  {
    head: "hesiodisch",
    pos: "adjective",
    gloss: "Hesiodic, of or in the style of Hesiod",
  },
  {
    head: "Sagenbildung",
    pos: "noun",
    gloss: "Formation of legend or myth",
  },
  {
    head: "cultusnamen",
    pos: "noun",
    gloss: "Cult names, names under which a god is worshipped",
  },
  {
    head: "epheben",
    pos: "noun",
    gloss: "Ephebes, young Athenian men of military age who took an oath and made sacrifices",
  },
  {
    head: "Alterthümlichkeit",
    pos: "noun",
    gloss: "Antiquity, archaic character",
  },
  {
    head: "Burggöttin",
    pos: "noun",
    gloss: "Goddess of the citadel, the protectress of a fortress",
  },
  {
    head: "CIGS",
    pos: "abbreviation",
    gloss: "Corpus Inscriptionum Graecarum Graeciae Septentrionalis, the corpus of Greek inscriptions of ‘northern Greece’; vol. I covers the Megarid and Boeotia",
  },
  {
    head: "COMüller",
    pos: "proper noun",
    gloss: "Run-together initials of C. O. Müller (Karl Otfried Müller), German classical scholar",
  },
  {
    head: "epidaurischen",
    pos: "adjective",
    gloss: "Epidaurian, of Epidauros",
  },
  {
    head: "erdaufreisser",
    pos: "noun",
    gloss: "One who tears up the earth, an earth-ripper",
  },
  {
    head: "schollenbrecher",
    pos: "noun",
    gloss: "Clod-breaker, one who breaks up the clods of the field",
  },
  {
    head: "schwurgöttinnen",
    pos: "noun",
    gloss: "Goddesses of oaths, called upon as witnesses to an oath",
  },
  {
    head: "segensgöttinnen",
    pos: "noun",
    gloss: "Goddesses of blessing, giving growth and abundance",
  },
  {
    head: "sondergöttern",
    pos: "noun",
    gloss: "Special gods, gods each limited to one narrow sphere of life",
  },
  {
    head: "sondergöttinnen",
    pos: "noun",
    gloss: "Special goddesses, each limited to one narrow sphere of life",
  },
  {
    head: "statuetten",
    pos: "noun",
    gloss: "Statuettes, small statues",
  },
  {
    head: "terracotta",
    pos: "noun",
    gloss: "Terracotta, fired clay",
  },
  {
    head: "umschau",
    pos: "noun",
    gloss: "Looking round, survey (umschau halten, to look about)",
  },
  {
    head: "vWilamowitz",
    pos: "proper noun",
    gloss: "Run-together initials of U. von Wilamowitz-Moellendorff, German classical scholar",
  },
  {
    head: "Ölbaumholz",
    pos: "noun",
    gloss: "Olive-wood",
  },
  {
    head: "Madonna",
    pos: "noun",
    gloss: "The Madonna, the Virgin Mary, as in the image of the Madonna with the Christ child",
  },
  {
    head: "ausmarsch",
    pos: "noun",
    gloss: "Marching out, departure of troops",
  },
  {
    head: "diadochenzeit",
    pos: "noun",
    gloss: "The age of the Diadochi, the successors of Alexander the Great",
  },
  {
    head: "gedankenkreis",
    pos: "noun",
    gloss: "Circle of ideas, range of thought",
  },
  {
    head: "gottesbegriffs",
    pos: "noun",
    gloss: "Genitive of Gottesbegriff: of the concept of a god",
  },
  {
    head: "hetär",
    pos: "noun",
    gloss: "Hetaira, courtesan",
  },
  {
    head: "Sondergestaltung",
    pos: "noun",
    gloss: "Special formation, a separate form of a god",
  },
  {
    head: "Reliefinschrift",
    pos: "noun",
    gloss: "Inscription on a relief",
  },
  {
    head: "Inschriftenfund",
    pos: "noun",
    gloss: "Find of inscriptions",
  },
  {
    head: "Herleitung",
    pos: "noun",
    gloss: "Derivation, tracing a word to its origin",
  },
  {
    head: "Umarbeitung",
    pos: "noun",
    gloss: "Revision, reworking of a text",
  },
  {
    head: "Umsprung",
    pos: "noun",
    gloss: "Jump or change of place; metathesis of a sound",
  },
  {
    head: "Verpflanzung",
    pos: "noun",
    gloss: "Transplantation, carrying a cult to another place",
  },
  {
    head: "verpflanzen",
    pos: "verb",
    gloss: "To transplant, to carry a cult to another place",
  },
  {
    head: "Wandbild",
    pos: "noun",
    gloss: "Wall painting",
  },
  {
    head: "Wollstoff",
    pos: "noun",
    gloss: "Woollen cloth",
  },
  {
    head: "adverbiums",
    pos: "noun",
    gloss: "Genitive of Adverbium: of the adverb",
  },
  {
    head: "alexandrinischer",
    pos: "adjective",
    gloss: "Alexandrian, of the Hellenistic period of Alexandria",
  },
  {
    head: "allbenetzend",
    pos: "adjective",
    gloss: "All-wetting, all-moistening",
  },
  {
    head: "allbeträufelnd",
    pos: "adjective",
    gloss: "All-bedewing, all-sprinkling",
  },
  {
    head: "altattischer",
    pos: "adjective",
    gloss: "Old Attic, of early Athens",
  },
  {
    head: "apfelbaumgott",
    pos: "noun",
    gloss: "God of the apple tree",
  },
  {
    head: "aufstrahlen",
    pos: "verb",
    gloss: "To shine forth, to beam",
  },
  {
    head: "bürgereid",
    pos: "noun",
    gloss: "Oath of a citizen",
  },
  {
    head: "consonanz",
    pos: "noun",
    gloss: "Consonance, a sequence of consonants",
  },
  {
    head: "cultusbereich",
    pos: "noun",
    gloss: "Sphere of a cult, the area where a god is worshipped",
  },
  {
    head: "cultusbräuchen",
    pos: "noun",
    gloss: "Cult practices",
  },
  {
    head: "cultusstätt",
    pos: "noun",
    gloss: "Cult site, place of worship",
  },
  {
    head: "dh.",
    pos: "abbreviation",
    gloss: "das heisst, ‘that is’",
  },
  {
    head: "dithyrambos",
    pos: "noun",
    gloss: "Dithyramb, a choral hymn in honour of Dionysos",
  },
  {
    head: "einzelnamen",
    pos: "noun",
    gloss: "Individual names",
  },
  {
    head: "entbindungsgöttinnen",
    pos: "noun",
    gloss: "Goddesses of childbirth",
  },
  {
    head: "ephebeneid",
    pos: "noun",
    gloss: "Oath of the ephebes",
  },
  {
    head: "erdgeboren",
    pos: "adjective",
    gloss: "Earth-born",
  },
  {
    head: "erdschollen",
    pos: "noun",
    gloss: "Clods of earth",
  },
  {
    head: "erglänzen",
    pos: "verb",
    gloss: "To begin to gleam, to shine",
  },
  {
    head: "erntegott",
    pos: "noun",
    gloss: "God of the harvest",
  },
  {
    head: "erstgenannt",
    pos: "adjective",
    gloss: "First-named",
  },
  {
    head: "eröffnungsgebet",
    pos: "noun",
    gloss: "Opening prayer",
  },
  {
    head: "ethnikon",
    pos: "noun",
    gloss: "Ethnikon, a word naming a people or place of origin",
  },
  {
    head: "fetischmässig",
    pos: "adjective",
    gloss: "Fetish-like",
  },
  {
    head: "feuerfarbig",
    pos: "adjective",
    gloss: "Fire-coloured",
  },
  {
    head: "flurgöttin",
    pos: "noun",
    gloss: "Goddess of the fields",
  },
  {
    head: "frauennamen",
    pos: "noun",
    gloss: "Women’s names",
  },
  {
    head: "frühlingsregens",
    pos: "noun",
    gloss: "Genitive of Frühlingsregen: of the spring rain",
  },
  {
    head: "geburtsgöttinnen",
    pos: "noun",
    gloss: "Goddesses of birth",
  },
  {
    head: "geheimcultus",
    pos: "noun",
    gloss: "Secret cult",
  },
  {
    head: "glyptothek",
    pos: "noun",
    gloss: "Glyptothek, a museum of sculpture, here at Munich",
  },
  {
    head: "gutlandig",
    pos: "adjective",
    gloss: "Having good land",
  },
  {
    head: "götterbegriffen",
    pos: "noun",
    gloss: "Dative plural of Götterbegriff: concepts of gods",
  },
  {
    head: "herabgefallen",
    pos: "adjective",
    gloss: "Fallen down",
  },
  {
    head: "hetärengesprächen",
    pos: "noun",
    gloss: "Dialogues of courtesans; Lukian’s Hetairikoi Dialogoi",
  },
  {
    head: "indigamentengötter",
    pos: "noun",
    gloss: "Gods of the Roman indigitamenta, the lists of invocations",
  },
  {
    head: "interlinearglosse",
    pos: "noun",
    gloss: "Interlinear gloss, a note written between the lines of a text",
  },
  {
    head: "lebensinteressen",
    pos: "noun",
    gloss: "Interests of life, vital interests",
  },
  {
    head: "legendarisch",
    pos: "adjective",
    gloss: "Legendary",
  },
  {
    head: "masculinisch",
    pos: "adjective",
    gloss: "Masculine",
  },
  {
    head: "meereswellen",
    pos: "noun",
    gloss: "Waves of the sea",
  },
  {
    head: "metökenstande",
    pos: "noun",
    gloss: "Dative of Metökenstand: the status of metic, a resident alien",
  },
  {
    head: "naturcultus",
    pos: "noun",
    gloss: "Nature cult",
  },
  {
    head: "naturwidrig",
    pos: "adjective",
    gloss: "Contrary to nature, unnatural",
  },
  {
    head: "nektarisch",
    pos: "adjective",
    gloss: "Nectar-like, of nectar",
  },
  {
    head: "niedergtossen",
    pos: "verb",
    gloss: "Past participle ‘niedergestossen’: struck down, thrust down",
  },
  {
    head: "opferritual",
    pos: "noun",
    gloss: "Sacrificial ritual",
  },
  {
    head: "orchomenisch",
    pos: "adjective",
    gloss: "Of Orchomenos",
  },
  {
    head: "ortsüblich",
    pos: "adjective",
    gloss: "Customary in a place, local",
  },
  {
    head: "paphisch",
    pos: "adjective",
    gloss: "Of Paphos",
  },
  {
    head: "parad",
    pos: "abbreviation",
    gloss: "Abbreviated title of a work of Antigonos, cited as ‘parad. 12’",
  },
  {
    head: "purpurgekleideten",
    pos: "adjective",
    gloss: "Dressed in purple",
  },
  {
    head: "rebensegens",
    pos: "noun",
    gloss: "Genitive of Rebensegen: of the blessing of the vine",
  },
  {
    head: "redupliciert",
    pos: "adjective",
    gloss: "Reduplicated, formed with a doubled syllable",
  },
  {
    head: "reinigungsritus",
    pos: "noun",
    gloss: "Rite of purification",
  },
  {
    head: "rinderhirt",
    pos: "noun",
    gloss: "Cattle herd, cowherd",
  },
  {
    head: "rinderzuchen",
    pos: "noun",
    gloss: "Cattle-breeding",
  },
  {
    head: "rindsopfer",
    pos: "noun",
    gloss: "Sacrifice of an ox",
  },
  {
    head: "sacralkalender",
    pos: "noun",
    gloss: "Sacral calendar, calendar of religious festivals and sacrifices",
  },
  {
    head: "sangeskundig",
    pos: "adjective",
    gloss: "Skilled in song",
  },
  {
    head: "schimpflieder",
    pos: "noun",
    gloss: "Songs of abuse, lampoons",
  },
  {
    head: "schläferin",
    pos: "noun",
    gloss: "Female sleeper",
  },
  {
    head: "schlangenfüssigen",
    pos: "adjective",
    gloss: "Snake-footed",
  },
  {
    head: "spelttragend",
    pos: "adjective",
    gloss: "Bearing spelt, wheat-bearing",
  },
  {
    head: "sprachwidrig",
    pos: "adjective",
    gloss: "Contrary to the usage of the language",
  },
  {
    head: "sprossend",
    pos: "adjective",
    gloss: "Sprouting",
  },
  {
    head: "städtebund",
    pos: "noun",
    gloss: "League of cities",
  },
  {
    head: "umschaffen",
    pos: "verb",
    gloss: "To recreate, to remake",
  },
  {
    head: "unvorgreiflich",
    pos: "adjective",
    gloss: "Not prejudging, not anticipating a decision",
  },
  {
    head: "vorstehn",
    pos: "verb",
    gloss: "To preside over, to take charge of",
  },
  {
    head: "votivbilder",
    pos: "noun",
    gloss: "Votive images, images dedicated to a god",
  },
  {
    head: "weiberchör",
    pos: "noun",
    gloss: "Choruses of women",
  },
  {
    head: "weihinschriften",
    pos: "noun",
    gloss: "Dedicatory inscriptions",
  },
  {
    head: "weinbeer",
    pos: "noun",
    gloss: "Wine grape",
  },
  {
    head: "widerspruchsvoll",
    pos: "adjective",
    gloss: "Full of contradiction",
  },
  {
    head: "wunderzeichen",
    pos: "noun",
    gloss: "Wonders, miraculous signs",
  },
  {
    head: "Welcker",
    pos: "proper noun",
    gloss: "F. G. Welcker (1784–1868), German classical philologist and archaeologist",
  },
  {
    head: "Fritzsche",
    pos: "proper noun",
    gloss: "Fritzsche, German scholar and commentator on Aristophanes; here cited, with Welcker, for seeing Demeter in the goddess addressed in the verses Athenaeus preserves",
  },
  {
    head: "Meineke",
    pos: "proper noun",
    gloss: "August Meineke (1790–1870), German classical philologist and editor of the Greek comic poets",
  },
  {
    head: "Lehrs",
    pos: "proper noun",
    gloss: "Karl Lehrs (1802–1878), German classical philologist",
  },
  {
    head: "Hogarth",
    pos: "proper noun",
    gloss: "Hogarth, the reporter of the excavation at Amargetti in the Journal of Hellenic Studies (1888)",
  },
  {
    head: "CIL",
    pos: "abbreviation",
    gloss: "Corpus Inscriptionum Latinarum, collection of Latin inscriptions",
  },
  {
    head: "Bakch",
    pos: "abbreviation",
    gloss: "Abbreviation of Euripides’ tragedy Bakchen (Bacchae)",
  },
  {
    head: "Begriffsverwandschaft",
    pos: "noun",
    gloss: "Kinship of concept, relatedness of ideas",
  },
  {
    head: "Beschützerin",
    pos: "noun",
    gloss: "Protectress, female protector",
  },
  {
    head: "Burgherrin",
    pos: "noun",
    gloss: "Lady of the citadel",
  },
  {
    head: "Charitenpaar",
    pos: "noun",
    gloss: "Pair of Charites",
  },
  {
    head: "Christusknaben",
    pos: "noun",
    gloss: "Christ child (dative of Christusknabe)",
  },
  {
    head: "Consonantenverbindung",
    pos: "noun",
    gloss: "Combination of consonants",
  },
  {
    head: "Demetercult",
    pos: "noun",
    gloss: "Cult of Demeter",
  },
  {
    head: "Demetersage",
    pos: "noun",
    gloss: "Legend of Demeter",
  },
  {
    head: "Ehegöttin",
    pos: "noun",
    gloss: "Goddess of marriage",
  },
  {
    head: "Einzelgottheiten",
    pos: "noun",
    gloss: "Individual deities",
  },
  {
    head: "Flurengöttin",
    pos: "noun",
    gloss: "Goddess of the fields",
  },
  {
    head: "Frauenliste",
    pos: "noun",
    gloss: "List of women",
  },
  {
    head: "Freudebringerin",
    pos: "noun",
    gloss: "Bringer of joy (female)",
  },
  {
    head: "Führerschaft",
    pos: "noun",
    gloss: "Leadership",
  },
  {
    head: "Gebetformel",
    pos: "noun",
    gloss: "Formula of prayer",
  },
  {
    head: "Gräberstadt",
    pos: "noun",
    gloss: "City of the dead, necropolis",
  },
  {
    head: "Hochzeitsbad",
    pos: "noun",
    gloss: "Wedding bath",
  },
  {
    head: "Höhengott",
    pos: "noun",
    gloss: "God of the height, a mountain god",
  },
  {
    head: "Logographie",
    pos: "noun",
    gloss: "Logography, the writing of early prose chronicles",
  },
  {
    head: "Maasstabe",
    pos: "noun",
    gloss: "Scale (dative of Maßstab)",
  },
  {
    head: "Pflanzenwuchses",
    pos: "noun",
    gloss: "Genitive of Pflanzenwuchs: of the growth of plants",
  },
  {
    head: "Reigentanz",
    pos: "noun",
    gloss: "Round dance",
  },
  {
    head: "Saturnuspriester",
    pos: "noun",
    gloss: "Priest of Saturn",
  },
  {
    head: "Schlangenfuss",
    pos: "noun",
    gloss: "Snake’s foot, snake-leg",
  },
  {
    head: "Schutzherrin",
    pos: "noun",
    gloss: "Female protector",
  },
  {
    head: "Sonnenross",
    pos: "noun",
    gloss: "Horse of the sun",
  },
  {
    head: "sonnenrossen",
    pos: "noun",
    gloss: "Horses of the sun",
  },
  {
    head: "Traumgöttin",
    pos: "noun",
    gloss: "Goddess of dreams",
  },
  {
    head: "Triopassage",
    pos: "noun",
    gloss: "Triopas legend (the story of Triopas)",
  },
  {
    head: "dreizahl",
    pos: "noun",
    gloss: "Threefold number, the number three",
  },
  {
    head: "Asklepiostempels",
    pos: "noun",
    gloss: "Genitive of Asklepiostempel: of the temple of Asklepios",
  },
  {
    head: "entgelen",
    pos: "noun",
    gloss: "Compensation, return (as in ‘in return for’)",
  },
  {
    head: "gecehen",
    pos: "verb",
    gloss: "Past participle ‘gewichen’ of weichen: given way, yielded",
  },
  {
    head: "Cultusstätte",
    pos: "noun",
    gloss: "cult site, place of worship",
  },
  {
    head: "epidaurisch",
    pos: "adjective",
    gloss: "of Epidauros, Epidaurian",
  },
  {
    head: "heilkräftig",
    pos: "adjective",
    gloss: "having healing power, curative",
  },
  {
    head: "Argonautensage",
    pos: "noun",
    gloss: "the legend of the Argonauts",
  },
  {
    head: "Argonautenfahrt",
    pos: "noun",
    gloss: "the voyage of the Argonauts",
  },
  {
    head: "einweben",
    pos: "verb",
    gloss: "to weave into, work in",
  },
  {
    head: "seitenstücken",
    pos: "noun",
    gloss: "counterpart, parallel (Seitenstück)",
  },
  {
    head: "Asklepiaden",
    pos: "noun",
    gloss: "the Asklepiadai, the sons and descendants of Asklepios",
  },
  {
    head: "Asklepiostöchter",
    pos: "noun",
    gloss: "daughters of Asklepios",
  },
  {
    head: "Cultussprache",
    pos: "noun",
    gloss: "language of cult",
  },
  {
    head: "cultusorte",
    pos: "noun",
    gloss: "places of cult",
  },
  {
    head: "daemon",
    pos: "noun",
    gloss: "daemon, a lesser divine being",
  },
  {
    head: "gesammtnam",
    pos: "noun",
    gloss: "collective name (Gesammtname, ‘name of all together’)",
  },
  {
    head: "Göttersohn",
    pos: "noun",
    gloss: "son of a god",
  },
  {
    head: "heroengestalten",
    pos: "noun",
    gloss: "hero figures",
  },
  {
    head: "heroenopfer",
    pos: "noun",
    gloss: "sacrifice to a hero",
  },
  {
    head: "idaeischen",
    pos: "adjective",
    gloss: "of Mount Ida, Idaean",
  },
  {
    head: "herausgesponnen",
    pos: "adjective",
    gloss: "spun out, drawn out (of something)",
  },
  {
    head: "kräuterkundig",
    pos: "adjective",
    gloss: "skilled in herbs",
  },
  {
    head: "pompejanisch",
    pos: "adjective",
    gloss: "of Pompeii, Pompeian",
  },
  {
    head: "vorauusetzen",
    pos: "verb",
    gloss: "to presuppose, assume (vorauszusetzen)",
  },
  {
    head: "Anreihung",
    pos: "noun",
    gloss: "adding to a series, enrolment in a list",
  },
  {
    head: "Ausdichtung",
    pos: "noun",
    gloss: "poetic elaboration",
  },
  {
    head: "Begriffschatz",
    pos: "noun",
    gloss: "stock of concepts",
  },
  {
    head: "Berufstitel",
    pos: "noun",
    gloss: "professional title",
  },
  {
    head: "Durcharbeitung",
    pos: "noun",
    gloss: "thorough working-through",
  },
  {
    head: "Dürftigkeit",
    pos: "noun",
    gloss: "poverty, scantiness",
  },
  {
    head: "Götterarzt",
    pos: "noun",
    gloss: "physician of the gods",
  },
  {
    head: "Griechenvolk",
    pos: "noun",
    gloss: "the Greek people",
  },
  {
    head: "Hauptaltar",
    pos: "noun",
    gloss: "main altar",
  },
  {
    head: "Heraklidenwanderung",
    pos: "noun",
    gloss: "the Migration of the Herakleidai, the Heraklids",
  },
  {
    head: "Kneter",
    pos: "noun",
    gloss: "kneader, one who kneads (here a masseur)",
  },
  {
    head: "Leibesschaden",
    pos: "noun",
    gloss: "bodily harm, injury",
  },
  {
    head: "Pestzeit",
    pos: "noun",
    gloss: "time of plague",
  },
  {
    head: "Silbenmessung",
    pos: "noun",
    gloss: "scansion, measure of syllables",
  },
  {
    head: "Stammsag",
    pos: "noun",
    gloss: "legend of descent, tribal legend (Stammsage)",
  },
  {
    head: "Tempusbildung",
    pos: "noun",
    gloss: "formation of tenses",
  },
  {
    head: "Tochterverhältniss",
    pos: "noun",
    gloss: "relation of daughter to a parent",
  },
  {
    head: "Asklepioscult",
    pos: "noun",
    gloss: "the cult of Asklepios",
  },
  {
    head: "Asklepiosdienst",
    pos: "noun",
    gloss: "worship of Asklepios",
  },
  {
    head: "Asklepiosheiligthümer",
    pos: "noun",
    gloss: "sanctuaries of Asklepios",
  },
  {
    head: "Asklepiossage",
    pos: "noun",
    gloss: "the legend of Asklepios",
  },
  {
    head: "Asklepiostempeln",
    pos: "noun",
    gloss: "temples of Asklepios",
  },
  {
    head: "Dionysostempel",
    pos: "noun",
    gloss: "temple of Dionysos",
  },
  {
    head: "Medeasage",
    pos: "noun",
    gloss: "the legend of Medea",
  },
  {
    head: "Acharner",
    pos: "noun",
    gloss: "man of Acharnai, Acharnian",
  },
  {
    head: "Sekyonier",
    pos: "noun",
    gloss: "man of Sekyon (Sikyon)",
  },
  {
    head: "Reliefbild",
    pos: "noun",
    gloss: "relief picture",
  },
  {
    head: "weihgeschenke",
    pos: "noun",
    gloss: "votive offerings",
  },
  {
    head: "weihreliefs",
    pos: "noun",
    gloss: "votive reliefs",
  },
  {
    head: "Archon",
    pos: "noun; proper noun",
    gloss: "archon, Athenian chief magistrate, who gave his name to the year; in Droysen also Archon of Pella, son of Cleinias, satrap of Babylonia from 323 BC; read by context",
  },
  {
    head: "absegelnd",
    pos: "adjective",
    gloss: "sailing away",
  },
  {
    head: "actenstücks",
    pos: "noun",
    gloss: "document, record (Actenstück)",
  },
  {
    head: "allmälich",
    pos: "adverb",
    gloss: "gradually",
  },
  {
    head: "begriffsverwandte",
    pos: "adjective",
    gloss: "related in concept",
  },
  {
    head: "bestkneter",
    pos: "noun",
    gloss: "best kneader (a hero of massage)",
  },
  {
    head: "blosgelegt",
    pos: "adjective",
    gloss: "laid bare, uncovered",
  },
  {
    head: "bringende",
    pos: "adjective",
    gloss: "bringing",
  },
  {
    head: "cultusnam",
    pos: "noun",
    gloss: "cult name (Cultusname)",
  },
  {
    head: "drehn",
    pos: "verb",
    gloss: "to turn, twist (drehen)",
  },
  {
    head: "ebensowohl",
    pos: "adverb",
    gloss: "just as well, equally",
  },
  {
    head: "eberjagd",
    pos: "noun",
    gloss: "boar hunt",
  },
  {
    head: "einliegen",
    pos: "verb",
    gloss: "to lie in (a temple), as in incubation",
  },
  {
    head: "elementarunterricht",
    pos: "noun",
    gloss: "elementary teaching",
  },
  {
    head: "elfenbeinern",
    pos: "adjective",
    gloss: "made of ivory",
  },
  {
    head: "elysisch",
    pos: "adjective",
    gloss: "Elysian, of Elysium",
  },
  {
    head: "ep.",
    pos: "abbreviation",
    gloss: "abbreviation: here episch, epic (form); in citations elsewhere also epistula (letter) or epitome",
  },
  {
    head: "fortreissen",
    pos: "verb",
    gloss: "to carry away, sweep along",
  },
  {
    head: "gehaltlos",
    pos: "adjective",
    gloss: "without content, empty",
  },
  {
    head: "gesammtbewusstsein",
    pos: "noun",
    gloss: "collective consciousness, shared awareness",
  },
  {
    head: "geschmelzen",
    pos: "verb",
    gloss: "to melt (umgeschmolzen, melted down)",
  },
  {
    head: "hebgsitiegen",
    pos: "verb",
    gloss: "to descend (herabgestiegen, descended)",
  },
  {
    head: "heilgöttin",
    pos: "noun",
    gloss: "goddess of healing",
  },
  {
    head: "herabstieg",
    pos: "noun",
    gloss: "descended, came down (past tense of herabsteigen)",
  },
  {
    head: "hereinziehen",
    pos: "verb",
    gloss: "to draw in, bring in (hereingezogen)",
  },
  {
    head: "heroe",
    pos: "noun",
    gloss: "hero (Heroe, Heros)",
  },
  {
    head: "hesiodeisch",
    pos: "adjective",
    gloss: "Hesiodic, of Hesiod",
  },
  {
    head: "hingewachsen",
    pos: "adjective",
    gloss: "added, accrued (hinzugewachsen, grown in addition)",
  },
  {
    head: "hinüberführen",
    pos: "verb",
    gloss: "to lead across",
  },
  {
    head: "knabeestalen",
    pos: "noun",
    gloss: "boy’s shape (Knabengestalt)",
  },
  {
    head: "koisch",
    pos: "adjective",
    gloss: "of Kos, Koan",
  },
  {
    head: "kunstgewandt",
    pos: "adjective",
    gloss: "skilled in art",
  },
  {
    head: "lebensfrisch",
    pos: "adjective",
    gloss: "fresh with life",
  },
  {
    head: "obenan",
    pos: "adverb",
    gloss: "at the top, foremost",
  },
  {
    head: "oropisch",
    pos: "adjective",
    gloss: "of Oropos, Oropian",
  },
  {
    head: "paeanen",
    pos: "noun",
    gloss: "paeans, hymns (plural of paean)",
  },
  {
    head: "participial",
    pos: "adjective",
    gloss: "participial, of a participle",
  },
  {
    head: "participialbildungen",
    pos: "noun",
    gloss: "participial formations",
  },
  {
    head: "priessn",
    pos: "verb",
    gloss: "to praise (priesen, praised)",
  },
  {
    head: "rvorgebilden",
    pos: "verb",
    gloss: "to develop, form (hervorgebildet)",
  },
  {
    head: "rythmengeschlecht",
    pos: "noun",
    gloss: "rhythmic kind, class of rhythm",
  },
  {
    head: "schlangengott",
    pos: "noun",
    gloss: "snake-god",
  },
  {
    head: "schmerzmildernd",
    pos: "adjective",
    gloss: "soothing pain",
  },
  {
    head: "solonisch",
    pos: "adjective",
    gloss: "Solonian, of Solon",
  },
  {
    head: "sonnenrinder",
    pos: "noun",
    gloss: "cattle of the Sun",
  },
  {
    head: "tergeschieben",
    pos: "verb",
    gloss: "to foist, substitute (untergeschoben)",
  },
  {
    head: "unausgiebig",
    pos: "adjective",
    gloss: "unproductive, scanty",
  },
  {
    head: "versprengt",
    pos: "adjective",
    gloss: "scattered, stray (versprengte)",
  },
  {
    head: "vorangehn",
    pos: "verb",
    gloss: "to go ahead, advance",
  },
  {
    head: "wehtagen",
    pos: "noun",
    gloss: "days of pain (wehtage)",
  },
  {
    head: "zarthandig",
    pos: "adjective",
    gloss: "gentle-handed",
  },
  {
    head: "zauberkundig",
    pos: "adjective",
    gloss: "skilled in magic",
  },
  {
    head: "zubenennen",
    pos: "verb",
    gloss: "to assign by name to, call something that of (a person); also to give a surname or epithet to (zubenannt)",
  },
  {
    head: "zugesellen",
    pos: "verb",
    gloss: "to join to, associate with",
  },
  {
    head: "übelabwehr",
    pos: "noun",
    gloss: "warding off of evil",
  },
  {
    head: "übelabwehrer",
    pos: "noun",
    gloss: "averter of evils",
  },
  {
    head: "übelabwendend",
    pos: "adjective",
    gloss: "warding off evil",
  },
  {
    head: "übersehn",
    pos: "verb",
    gloss: "to survey, overlook (übersehen)",
  },
  {
    head: "Marksch",
    pos: "abbreviation",
    gloss: "abbreviated name of the editor of the Hesiod fragments, cited as ‘fr. 220 Marksch.’",
  },
  {
    head: "Tox.",
    pos: "abbreviation",
    gloss: "Toxaris, the work by Lukian (Lucian)",
  },
  {
    head: "Trach",
    pos: "abbreviation",
    gloss: "Trachiniai, the play by Sophokles",
  },
  {
    head: "Nem.",
    pos: "abbreviation",
    gloss: "Nemean odes of Pindar",
  },
  {
    head: "IGA",
    pos: "abbreviation",
    gloss: "Inscriptiones Graecae antiquissimae, the collection of the oldest Greek inscriptions",
  },
  {
    head: "Körte",
    pos: "proper noun",
    gloss: "scholar Körte, cited for the founding of Asklepios’ cult in Athens and for views on Hygieia’s home",
  },
  {
    head: "FKöpps",
    pos: "proper noun",
    gloss: "scholar F. Köpp, cited for a judgment on Hygieia and Epidauros",
  },
  {
    head: "Jziehen",
    pos: "proper noun",
    gloss: "scholar J. Ziehen, cited for identifying the hooded boy figure of Telesphoros",
  },
  {
    head: "Helbig",
    pos: "proper noun",
    gloss: "archaeologist Wolfgang Helbig, author of a catalogue of Campanian wall-paintings; Usener cites a Pompeian painting by its number",
  },
  {
    head: "Pictet",
    pos: "proper noun",
    gloss: "scholar Pictet, cited for Latin medeor and Zend mādh",
  },
  {
    head: "mauerwerk",
    pos: "noun",
    gloss: "masonry, stonework",
  },
  {
    head: "mundstücn",
    pos: "noun",
    gloss: "mouthpiece (Mundstück)",
  },
  {
    head: "massag",
    pos: "noun",
    gloss: "massage, kneading (Massage)",
  },
  {
    head: "flügelthüren",
    pos: "noun",
    gloss: "double doors (Flügeltüren)",
  },
  {
    head: "sohnschaft",
    pos: "noun",
    gloss: "sonship, relation of son to father",
  },
  {
    head: "heilkraft",
    pos: "noun",
    gloss: "healing power",
  },
  {
    head: "kehrvers",
    pos: "noun",
    gloss: "refrain",
  },
  {
    head: "hymnus",
    pos: "noun",
    gloss: "hymn",
  },
  {
    head: "volksnamen",
    pos: "noun",
    gloss: "name of a people (Volksname)",
  },
  {
    head: "Rückwirkung",
    pos: "noun",
    gloss: "repercussion, reaction back upon, influence working back on its source",
  },
  {
    head: "Lorbeerzweig",
    pos: "noun",
    gloss: "laurel branch",
  },
  {
    head: "heimathsortes",
    pos: "noun",
    gloss: "of the home town (Heimatort, place of origin)",
  },
  {
    head: "kindesverhältniss",
    pos: "noun",
    gloss: "relation of child to a parent",
  },
  {
    head: "Paean",
    pos: "noun",
    gloss: "paean, a hymn of praise, here an Asklepios hymn",
  },
  {
    head: "heilkunst",
    pos: "noun",
    gloss: "the art of healing, medicine",
  },
  {
    head: "Kaibel",
    pos: "proper noun",
    gloss: "Georg Kaibel (1849–1901), German classical philologist, editor of the Greek epigrams (Epigrammata Graeca) and of the inscriptions of Sicily and Italy (IGSI)",
  },
  {
    head: "Loeschcke",
    pos: "proper noun",
    gloss: "Georg Loeschcke, classical archaeologist, author of Vermuthungen zur griech. Kunstgeschichte und zur Topographie Athens (Dorpat 1884); Usener’s colleague",
  },
  {
    head: "Imhoof",
    pos: "proper noun",
    gloss: "Imhoof-Blumer, the numismatist cited for Greek coins (Die Flügelgestalten der Athena und Nike, Vienna 1871; Monnaies grecques); he took the head on the coins of Gela for Nike",
  },
  {
    head: "Robert",
    pos: "proper noun",
    gloss: "Robert, surname; Carl Robert, German classical scholar and archaeologist, who tried to show where the temple of Sosipolis stood at Olympia",
  },
  {
    head: "Roscher",
    pos: "proper noun",
    gloss: "W. H. Roscher, German classical scholar, who observed that many names of so-called heroes point to inventions, trades and activities",
  },
  {
    head: "Ramsay",
    pos: "proper noun",
    gloss: "W. M. Ramsay, British scholar and explorer of Asia Minor, who observed many similar rock reliefs of the rider god near Tefeny",
  },
  {
    head: "Collignon",
    pos: "proper noun",
    gloss: "Collignon, the scholar who found the rock Khodscha-tach covered with votive reliefs of the rider god on the border of Pamphylia and Phrygia",
  },
  {
    head: "Letronne",
    pos: "proper noun",
    gloss: "Jean-Antoine Letronne, French scholar of antiquity and inscriptions, who isolated Mandros from older personal names",
  },
  {
    head: "Schubring",
    pos: "proper noun",
    gloss: "Schubring, scholar cited for the Sosipolis coins of Gela (Berliner Blätter für Münz-, Siegel- und Wappenkunde 6), who thought of Persephone as the goddess shown",
  },
  {
    head: "Robertson",
    pos: "proper noun",
    gloss: "William Robertson Smith (1846–1894), Scottish scholar of Semitic religion, named in §14 as a scholar confused by the Spencerian theory",
  },
  {
    head: "Smith",
    pos: "proper noun",
    gloss: "surname; in §14 William Robertson Smith (see Robertson); in the notes to §11 a Smith who published inscriptions in the Journal of Hellenic Studies",
  },
  {
    head: "ABrinkmann",
    pos: "proper noun",
    gloss: "A. Brinkmann, a scholar whom Usener hopes will report on the later history of Sozon in Christian times",
  },
  {
    head: "Spencersche",
    pos: "adjective",
    gloss: "‘of Spencer’: the Spencersche theorie, the theory of the English philosopher Herbert Spencer, which Usener says can cause confusion in the heads of specialists",
  },
  {
    head: "Apollod",
    pos: "abbreviation",
    gloss: "Apollod.: Apollodoros, the author of the Greek mythological handbook (Bibliotheke), cited by book and chapter",
  },
  {
    head: "Chr",
    pos: "abbreviation",
    gloss: "Chr.: Christus, as in v. Chr. ‘BC’ and n. Chr. ‘AD’; also the abbreviated first name of a scholar (Chr. Petersen)",
  },
  {
    head: "IGSI",
    pos: "abbreviation",
    gloss: "Inscriptiones Graecae Siciliae et Italiae, the corpus of Greek inscriptions of Sicily and Italy edited by G. Kaibel (1890)",
  },
  {
    head: "K.",
    pos: "abbreviation",
    gloss: "K.: in a citation of Galen, the edition of Kühn; also the initial of a forename (K. Keil)",
  },
  {
    head: "Symp",
    pos: "abbreviation",
    gloss: "Symp.: Symposion, as in Plato’s dialogue (202e f., on daimons as mediators between gods and men) and Xenophon’s",
  },
  {
    head: "ebend.",
    pos: "abbreviation",
    gloss: "ebend.: ebendaselbst, ‘in the same place’ (ibid.)",
  },
  {
    head: "epigr",
    pos: "abbreviation",
    gloss: "epigr.: Epigrammata, as in Kaibel’s Epigrammata Graeca ex lapidibus conlecta (1878), cited by epigram number; in ‘Ephem. epigr.’ it is epigraphica (the journal Ephemeris epigraphica)",
  },
  {
    head: "Mäusegott",
    pos: "noun",
    gloss: "‘mouse-god’: Usener’s name for Sminthios (Apollon Σμίνθιος), the god who drives off field mice",
  },
  {
    head: "Mückenfeger",
    pos: "noun",
    gloss: "‘gnat-sweeper’: Usener’s rendering of the Elean god Myiakores",
  },
  {
    head: "Mückenjäger",
    pos: "noun",
    gloss: "‘gnat-hunter’: Usener’s rendering of Μυίαγρος, called a hero by Pausanias, who received the first sacrifice at the main festival of Aliphera in Arkadia",
  },
  {
    head: "Fliegenabwehrer",
    pos: "noun",
    gloss: "‘fly-averter’: Usener’s rendering of the cult name Apomyios of Zeus, whom Herakles was said to have first worshipped so",
  },
  {
    head: "Kranzträger",
    pos: "noun",
    gloss: "‘wreath-bearer’: Usener’s rendering of the hero Stephanephoros",
  },
  {
    head: "Speiser",
    pos: "noun",
    gloss: "‘one who feeds or dines’: agent noun of speisen; Usener’s rendering of the name Δειπνεύς of a hero worshipped in Achaia",
  },
  {
    head: "Weinmischer",
    pos: "noun",
    gloss: "‘wine-mixer’: Usener’s rendering of the hero Keraon",
  },
  {
    head: "Brodkneter",
    pos: "noun",
    gloss: "‘bread-kneader’: Usener’s rendering of the hero Matton",
  },
  {
    head: "Molterer",
    pos: "noun",
    gloss: "miller (one paid with a share of the grist); in §14 Eunostos is called ‘the good miller’, among the gods of the mill",
  },
  {
    head: "achäisch",
    pos: "adjective",
    gloss: "Achaean, of the Achaeans",
  },
  {
    head: "aitolisch",
    pos: "adjective",
    gloss: "Aitolian, of Aitolia",
  },
  {
    head: "beischreiben",
    pos: "verb",
    gloss: "to write beside, inscribe next to (a name beside a figure on a coin)",
  },
  {
    head: "herabsinken",
    pos: "verb",
    gloss: "to sink down; of a god, to sink to the rank of a hero or daimon",
  },
  {
    head: "Vertreiber",
    pos: "noun",
    gloss: "one who drives away, expeller",
  },
  {
    head: "Beisitzer",
    pos: "noun",
    gloss: "one who sits beside another; assessor, associate",
  },
  {
    head: "Dienerschaft",
    pos: "noun",
    gloss: "servanthood, the position of a servant (here of Ossa as messenger of Zeus)",
  },
  {
    head: "Gattungsbegriff",
    pos: "noun",
    gloss: "generic concept, concept of a whole kind",
  },
  {
    head: "Geburtsstunde",
    pos: "noun",
    gloss: "hour of birth",
  },
  {
    head: "Grenzwächter",
    pos: "noun",
    gloss: "guard of a boundary or frontier",
  },
  {
    head: "Heroisierung",
    pos: "noun",
    gloss: "heroization, raising of a dead man to the rank of hero",
  },
  {
    head: "lichtreich",
    pos: "noun",
    gloss: "Lichtreich: the realm of light, the abode of the blessed; as an adjective, rich in light",
  },
  {
    head: "Strafgeld",
    pos: "noun",
    gloss: "fine, money paid as a penalty",
  },
  {
    head: "Waffentanz",
    pos: "noun",
    gloss: "dance in arms, war dance",
  },
  {
    head: "beimischen",
    pos: "verb",
    gloss: "to mix in, add to a mixture",
  },
  {
    head: "hereintragen",
    pos: "verb",
    gloss: "to carry in; to read something into a text",
  },
  {
    head: "zusammenwerfen",
    pos: "verb",
    gloss: "to throw together; to confuse two things as one",
  },
  {
    head: "Ahnengeist",
    pos: "noun",
    gloss: "spirit of an ancestor",
  },
  {
    head: "Ahnenreihe",
    pos: "noun",
    gloss: "line of ancestors",
  },
  {
    head: "altarförmig",
    pos: "adjective",
    gloss: "altar-shaped",
  },
  {
    head: "andachtsvoll",
    pos: "adjective",
    gloss: "full of devotion, devout",
  },
  {
    head: "archidamisch",
    pos: "adjective",
    gloss: "Archidamian, of Archidamos: the Archidamian War is the first part of the Peloponnesian War, led on the Spartan side by King Archidamos",
  },
  {
    head: "Bauerngott",
    pos: "noun",
    gloss: "god of the peasants and the country",
  },
  {
    head: "Begriffsbezeichnung",
    pos: "noun",
    gloss: "designation of a concept, name for a notion",
  },
  {
    head: "Beschwörungsformel",
    pos: "noun",
    gloss: "incantation, spell formula",
  },
  {
    head: "beseeltheit",
    pos: "noun",
    gloss: "Beseeltheit: the state of being animate, endowed with a soul",
  },
  {
    head: "Bohnenmarkt",
    pos: "noun",
    gloss: "bean market",
  },
  {
    head: "Brustbild",
    pos: "noun",
    gloss: "bust, portrait showing head and breast",
  },
  {
    head: "Chlamys",
    pos: "noun",
    gloss: "Greek short cloak fastened at the shoulder (χλαμύς)",
  },
  {
    head: "Cultusgott",
    pos: "noun",
    gloss: "cult god: a god who receives worship in a cult; also a god formed out of the ritual itself, embodying an act or requirement of worship (Hesychos, who brings the holy silence at sacrifice)",
  },
  {
    head: "Cultusgenossenschaft",
    pos: "noun",
    gloss: "cult association, a body of worshippers of one god",
  },
  {
    head: "daimon",
    pos: "noun",
    gloss: "Greek δαίμων: a divine being; in §14 the most general term for a divine being that, without being a god (θεός), shares in the divine attributes of immortality and superior power",
  },
  {
    head: "Doppelaxt",
    pos: "noun",
    gloss: "double axe, an axe with a blade on each side",
  },
  {
    head: "Doppelbeil",
    pos: "noun",
    gloss: "double axe, an axe with a blade on each side",
  },
  {
    head: "Einzelbenennung",
    pos: "noun",
    gloss: "individual naming, separate name for a single thing",
  },
  {
    head: "Erzbild",
    pos: "noun",
    gloss: "bronze statue",
  },
  {
    head: "Fachgenosse",
    pos: "noun",
    gloss: "colleague in the same field",
  },
  {
    head: "Familienmahl",
    pos: "noun",
    gloss: "family meal",
  },
  {
    head: "Fliegengott",
    pos: "noun",
    gloss: "fly-god, god who keeps off flies",
  },
  {
    head: "geloisch",
    pos: "adjective",
    gloss: "of Gela, Geloan",
  },
  {
    head: "Geschichtlichkeit",
    pos: "noun",
    gloss: "historicity, historical reality",
  },
  {
    head: "Geschlechtsreihe",
    pos: "noun",
    gloss: "line of descent, genealogical series",
  },
  {
    head: "glanzbehaftet",
    pos: "adjective",
    gloss: "‘endowed with radiance’: Usener’s gloss of ἥρως in §14, where he sets Sanskrit svar-vat beside it",
  },
  {
    head: "Götterberg",
    pos: "noun",
    gloss: "mountain of the gods",
  },
  {
    head: "Götterbildchen",
    pos: "noun",
    gloss: "little image of a god",
  },
  {
    head: "Götterkreis",
    pos: "noun",
    gloss: "circle of gods, the gods of a pantheon",
  },
  {
    head: "Göttersage",
    pos: "noun",
    gloss: "legend of the gods",
  },
  {
    head: "Göttertyp",
    pos: "noun",
    gloss: "type of a god, figure of a god as shown on coins",
  },
  {
    head: "Götterverehrung",
    pos: "noun",
    gloss: "worship of the gods",
  },
  {
    head: "Grenzregulierung",
    pos: "noun",
    gloss: "regulation of boundaries",
  },
  {
    head: "Gräberverletzung",
    pos: "noun",
    gloss: "violation of graves",
  },
  {
    head: "Handstellung",
    pos: "noun",
    gloss: "position of the hands",
  },
  {
    head: "Hauptfest",
    pos: "noun",
    gloss: "main festival",
  },
  {
    head: "Heroencult",
    pos: "noun",
    gloss: "hero cult",
  },
  {
    head: "Heroenthum",
    pos: "noun",
    gloss: "heroship; the character or rank of a hero",
  },
  {
    head: "Hirtengott",
    pos: "noun",
    gloss: "god of herdsmen, pastoral god",
  },
  {
    head: "Hochsommerzeit",
    pos: "noun",
    gloss: "time of high summer",
  },
  {
    head: "Hundeopfer",
    pos: "noun",
    gloss: "sacrifice of a dog",
  },
  {
    head: "Hypogaeum",
    pos: "noun",
    gloss: "hypogeum, underground burial chamber",
  },
  {
    head: "Inschriftsäule",
    pos: "noun",
    gloss: "column bearing an inscription",
  },
  {
    head: "Kadmostochter",
    pos: "noun",
    gloss: "daughter of Kadmos (here Semele)",
  },
  {
    head: "Kriegsausrüstung",
    pos: "noun",
    gloss: "military equipment, arms",
  },
  {
    head: "Kyniker",
    pos: "noun",
    gloss: "Cynic, a follower of the Cynic school of philosophy",
  },
  {
    head: "Landbevölkerung",
    pos: "noun",
    gloss: "rural population, country people",
  },
  {
    head: "landesüblich",
    pos: "adjective",
    gloss: "customary in the land",
  },
  {
    head: "Landplage",
    pos: "noun",
    gloss: "plague afflicting a whole country",
  },
  {
    head: "Lebenssorge",
    pos: "noun",
    gloss: "care for life and livelihood",
  },
  {
    head: "Löwenfell",
    pos: "noun",
    gloss: "lion’s skin",
  },
  {
    head: "magnesisch",
    pos: "adjective",
    gloss: "of Magnesia, Magnesian",
  },
  {
    head: "Marktgrenze",
    pos: "noun",
    gloss: "boundary of the market-place",
  },
  {
    head: "marmelstein",
    pos: "noun",
    gloss: "older word for marble (Marmor)",
  },
  {
    head: "Menschendämon",
    pos: "noun",
    gloss: "‘man-daimon’ (ἀνθρωποδαίμων): a newly coined term for the position between man and god",
  },
  {
    head: "Mittelstellung",
    pos: "noun",
    gloss: "intermediate position",
  },
  {
    head: "Modetheorie",
    pos: "noun",
    gloss: "fashionable theory",
  },
  {
    head: "Mühlengöttin",
    pos: "noun",
    gloss: "goddess of the mill",
  },
  {
    head: "Nabelstein",
    pos: "noun",
    gloss: "navel stone (Greek omphalos); here that of the Delphic god, covered by a net",
  },
  {
    head: "Namenschatz",
    pos: "noun",
    gloss: "treasury of names, the whole stock of names",
  },
  {
    head: "Nebenschoss",
    pos: "noun",
    gloss: "side shoot, offshoot; in Usener, a secondary formation beside a divine name (e.g. the feminine Φυλάκη beside Phylakos)",
  },
  {
    head: "netzüberspannt",
    pos: "adjective",
    gloss: "covered over with a net",
  },
  {
    head: "nächstliegend",
    pos: "adjective",
    gloss: "nearest at hand, most obvious",
  },
  {
    head: "Opferschmaus",
    pos: "noun",
    gloss: "sacrificial feast",
  },
  {
    head: "phyle",
    pos: "noun",
    gloss: "Greek φυλή: tribe, one of the divisions of the citizen body of a Greek city",
  },
  {
    head: "Rebensteckling",
    pos: "noun",
    gloss: "vine cutting",
  },
  {
    head: "Rebkäfer",
    pos: "noun",
    gloss: "vine beetle",
  },
  {
    head: "Reitergott",
    pos: "noun",
    gloss: "rider god, a god shown on horseback",
  },
  {
    head: "Schickung",
    pos: "noun",
    gloss: "dispensation, something sent by fate or a god",
  },
  {
    head: "Schifferkneipe",
    pos: "noun",
    gloss: "sailors’ tavern",
  },
  {
    head: "schifffahrthemmend",
    pos: "adjective",
    gloss: "hindering shipping",
  },
  {
    head: "Schulhaupt",
    pos: "noun",
    gloss: "head of a school (of philosophy)",
  },
  {
    head: "Seelengeleiter",
    pos: "noun",
    gloss: "guide of souls (Greek psychopompos), a title of Hermes",
  },
  {
    head: "Seitengässchen",
    pos: "noun",
    gloss: "little side alley",
  },
  {
    head: "sekyonisch",
    pos: "adjective",
    gloss: "of Sikyon (Sekyon), Sikyonian",
  },
  {
    head: "Sibyllenorakel",
    pos: "noun",
    gloss: "oracle of a Sibyl; the Sibylline oracle to which the followers of Peregrinus appealed",
  },
  {
    head: "Siegesgöttin",
    pos: "noun",
    gloss: "goddess of victory",
  },
  {
    head: "Skolion",
    pos: "noun",
    gloss: "skolion, a Greek drinking song",
  },
  {
    head: "smyrnäisch",
    pos: "adjective",
    gloss: "of Smyrna, Smyrnaean",
  },
  {
    head: "stadtaufrichtend",
    pos: "adjective",
    gloss: "setting up the city, raising it upright",
  },
  {
    head: "stadtbeschirmend",
    pos: "adjective",
    gloss: "protecting the city",
  },
  {
    head: "Stammsage",
    pos: "noun",
    gloss: "tribal legend, saga of a tribe",
  },
  {
    head: "standweise",
    pos: "noun",
    gloss: "the way in which a thing stands, its fixed condition",
  },
  {
    head: "stierleibig",
    pos: "adjective",
    gloss: "bull-bodied",
  },
  {
    head: "Strahlenkrone",
    pos: "noun",
    gloss: "crown of rays",
  },
  {
    head: "städtegründend",
    pos: "adjective",
    gloss: "founding cities",
  },
  {
    head: "Tempeljahrbuch",
    pos: "noun",
    gloss: "temple chronicle, a yearly record kept at a temple",
  },
  {
    head: "Tempelsatzung",
    pos: "noun",
    gloss: "temple statute, the sacred law of a temple",
  },
  {
    head: "Tempelverschluss",
    pos: "noun",
    gloss: "locking of a temple",
  },
  {
    head: "Tempelwächter",
    pos: "noun",
    gloss: "temple guard",
  },
  {
    head: "Teufelsvieh",
    pos: "noun",
    gloss: "‘devil’s cattle’: pests, vermin (here the locusts)",
  },
  {
    head: "Thauschwestern",
    pos: "noun",
    gloss: "‘dew sisters’: the daughters of Kekrops (Aglauros, Herse, Pandrosos), the Attic dew goddesses treated in §9",
  },
  {
    head: "traubenreich",
    pos: "adjective",
    gloss: "rich in grapes",
  },
  {
    head: "Uebelabwehr",
    pos: "noun",
    gloss: "warding off of evil",
  },
  {
    head: "Umprägung",
    pos: "noun",
    gloss: "recoining, remodelling into a new form",
  },
  {
    head: "unausbleiblich",
    pos: "adjective",
    gloss: "unfailing, inevitable",
  },
  {
    head: "unbedeckt",
    pos: "adjective",
    gloss: "uncovered",
  },
  {
    head: "vernehmbar",
    pos: "adjective",
    gloss: "audible, perceptible",
  },
  {
    head: "Votivbild",
    pos: "noun",
    gloss: "votive picture, offering in the form of a picture or relief",
  },
  {
    head: "Votivtafel",
    pos: "noun",
    gloss: "votive tablet",
  },
  {
    head: "Wegegöttin",
    pos: "noun",
    gloss: "goddess of roads",
  },
  {
    head: "Weinbergsarbeit",
    pos: "noun",
    gloss: "work in the vineyard",
  },
  {
    head: "Weltalter",
    pos: "noun",
    gloss: "age of the world, one of the ages of the world in Hesiod’s myth",
  },
  {
    head: "Werthunterschied",
    pos: "noun",
    gloss: "difference in value",
  },
  {
    head: "Zeusknabe",
    pos: "noun",
    gloss: "the boy Zeus",
  },
  {
    head: "zusammengeschlungen",
    pos: "adjective",
    gloss: "twisted together, knotted together",
  },
  {
    head: "Feigenhändler",
    pos: "noun",
    gloss: "fig-seller",
  },
  {
    head: "Kleinbasel",
    pos: "proper noun",
    gloss: "Kleinbasel, the part of Basel on the right bank of the Rhine",
  },
  {
    head: "Galliereinfall",
    pos: "noun",
    gloss: "invasion of the Gauls (Gauls = Galli); at Delphi the hero Phylakos was said to have intervened in it",
  },
  {
    head: "Gebälkstück",
    pos: "noun",
    gloss: "block of an entablature, architrave block",
  },
  {
    head: "Prägeperiode",
    pos: "noun",
    gloss: "period of coinage, a phase of a city’s minting",
  },
  {
    head: "Tetradrachme",
    pos: "noun",
    gloss: "tetradrachm, a Greek silver coin of four drachmas",
  },
  {
    head: "Specialforscher",
    pos: "noun",
    gloss: "specialist researcher (modern spelling Spezialforscher)",
  },
  {
    head: "Wagenlenker",
    pos: "noun",
    gloss: "charioteer",
  },
  {
    head: "herausgeschält",
    pos: "verb",
    gloss: "peeled out, isolated (past participle of herausschälen)",
  },
  {
    head: "Breisig",
    pos: "proper noun",
    gloss: "town on the Rhine; its village law says the judge shall sit in the morning every Monday to hold court",
  },
  {
    head: "Gottschee",
    pos: "proper noun",
    gloss: "a German-speaking language island (Sprachinsel) in Carniola, where the sun is said to go ‘to follow God’ rather than to set",
  },
  {
    head: "Krain",
    pos: "proper noun",
    gloss: "Carniola, the region in the south-eastern Alps, now in Slovenia, with the German language island of Gottschee",
  },
  {
    head: "Dupuis",
    pos: "proper noun",
    gloss: "Charles-François Dupuis, French author of Origine de tous les cultes ou religion universelle (Paris, year III); Usener names him among those who too hastily generalised a feature of Oriental religions",
  },
  {
    head: "Dieterich",
    pos: "proper noun",
    gloss: "Albrecht Dieterich (1866–1908), German classical scholar, author of Nekyia, which Usener cites for the Orphic poem behind Plato’s eschatological pictures",
  },
  {
    head: "Hölderlin",
    pos: "proper noun",
    gloss: "Friedrich Hölderlin (1770–1843), German poet, who dreamed himself back to the gods of Greece",
  },
  {
    head: "El.",
    pos: "abbreviation",
    gloss: "Elektra, the tragedy of Sophokles or Euripides cited by title (Soph. El., Eur. El.); in ‘Johannes El.’ Eleemon, ‘the Almsgiver’ (Leontios’ Life of St John the Almsgiver)",
  },
  {
    head: "Hipp",
    pos: "abbreviation",
    gloss: "Hippolytos, the tragedy of Euripides cited by title (Eur. Hipp.)",
  },
  {
    head: "Joh.",
    pos: "abbreviation",
    gloss: "Johannes (John), as in the first epistle of John, or Johann as a given name",
  },
  {
    head: "Abendseite",
    pos: "noun",
    gloss: "evening side, the west side",
  },
  {
    head: "Allgemeingültigkeit",
    pos: "noun",
    gloss: "general validity",
  },
  {
    head: "Amtssitz",
    pos: "noun",
    gloss: "official seat of an office-holder",
  },
  {
    head: "Angellinie",
    pos: "noun",
    gloss: "hinge line: the north–south line (Latin cardo), which cuts the east–west line",
  },
  {
    head: "Augenpaar",
    pos: "noun",
    gloss: "pair of eyes, as in the ‘shining pair of eyes’ of Zeus",
  },
  {
    head: "Auguralwesen",
    pos: "noun",
    gloss: "augury: the whole practice of the augurs, which rested on the crossing of the lines of the sky",
  },
  {
    head: "Baumwuchs",
    pos: "noun",
    gloss: "growth of trees, stand of trees",
  },
  {
    head: "Beisitzerin",
    pos: "noun",
    gloss: "female assessor: she who sits beside a ruler or judge, as Dike beside Zeus",
  },
  {
    head: "Bergesgipfel",
    pos: "noun",
    gloss: "mountain summit",
  },
  {
    head: "Bergeshöhe",
    pos: "noun",
    gloss: "mountain height",
  },
  {
    head: "Blutgericht",
    pos: "noun",
    gloss: "court of blood: a court for capital cases",
  },
  {
    head: "Bärengestirn",
    pos: "noun",
    gloss: "the constellation of the Bear",
  },
  {
    head: "Breviergebet",
    pos: "noun",
    gloss: "prayer of the breviary: the Church’s fixed daily prayers",
  },
  {
    head: "Centralfeuer",
    pos: "noun",
    gloss: "central fire: the fire at the centre of the universe in the Pythagorean system",
  },
  {
    head: "Dachsparren",
    pos: "noun",
    gloss: "rafter",
  },
  {
    head: "Dittographie",
    pos: "noun",
    gloss: "dittography: the accidental double writing of a passage in a text",
  },
  {
    head: "Doppelung",
    pos: "noun",
    gloss: "doubling, duplication",
  },
  {
    head: "Dreiobolenstück",
    pos: "noun",
    gloss: "three-obol piece: a coin; the juror’s daily fee in Athens",
  },
  {
    head: "Durchschnittsstand",
    pos: "noun",
    gloss: "average level",
  },
  {
    head: "Eigenthumsanspruch",
    pos: "noun",
    gloss: "claim of ownership",
  },
  {
    head: "Erlegung",
    pos: "noun",
    gloss: "slaying, killing",
  },
  {
    head: "Fastnachtschwank",
    pos: "noun",
    gloss: "carnival farce",
  },
  {
    head: "Felsgipfel",
    pos: "noun",
    gloss: "rocky summit",
  },
  {
    head: "Felskuppe",
    pos: "noun",
    gloss: "rounded rocky hilltop",
  },
  {
    head: "Flucher",
    pos: "noun",
    gloss: "one who curses or swears",
  },
  {
    head: "Formenschönheit",
    pos: "noun",
    gloss: "beauty of form",
  },
  {
    head: "Fronhof",
    pos: "noun",
    gloss: "the lord’s manorial farm, to which a dependent might flee",
  },
  {
    head: "Frühstunde",
    pos: "noun",
    gloss: "early hour of the morning",
  },
  {
    head: "Gaukelspiel",
    pos: "noun",
    gloss: "juggler’s trick, trickery",
  },
  {
    head: "Geburtstätte",
    pos: "noun",
    gloss: "place of birth",
  },
  {
    head: "Geläufigkeit",
    pos: "noun",
    gloss: "familiarity, currency",
  },
  {
    head: "Gerichtshaus",
    pos: "noun",
    gloss: "court house",
  },
  {
    head: "Gerichtsleben",
    pos: "noun",
    gloss: "court life: the life of the courts",
  },
  {
    head: "Gerichtsordnung",
    pos: "noun",
    gloss: "order of the court: the way a court is arranged and conducted",
  },
  {
    head: "Gerichtspflege",
    pos: "noun",
    gloss: "administration of justice",
  },
  {
    head: "Gerichtstag",
    pos: "noun",
    gloss: "court day, a day on which a court sits",
  },
  {
    head: "Gestirndienst",
    pos: "noun",
    gloss: "worship of the stars",
  },
  {
    head: "Gotteslästerer",
    pos: "noun",
    gloss: "blasphemer",
  },
  {
    head: "Grundanschauung",
    pos: "noun",
    gloss: "basic view, fundamental conception",
  },
  {
    head: "Grundgedanke",
    pos: "noun",
    gloss: "basic idea",
  },
  {
    head: "Grundtheiler",
    pos: "noun",
    gloss: "land divider: that which divides up the land, as the streets divide the whole parish",
  },
  {
    head: "Grundvorstellung",
    pos: "noun",
    gloss: "basic idea, fundamental notion",
  },
  {
    head: "Göttergeschlecht",
    pos: "noun",
    gloss: "race of gods",
  },
  {
    head: "Götteropfer",
    pos: "noun",
    gloss: "sacrifice to the gods",
  },
  {
    head: "Halbtod",
    pos: "noun",
    gloss: "half-death, as of sleep",
  },
  {
    head: "Hegungsformel",
    pos: "noun",
    gloss: "formula of the Hegung, the formal opening of a court session; reservations were put into it to cover verdicts spoken after midday",
  },
  {
    head: "Heiligenschrein",
    pos: "noun",
    gloss: "saint’s shrine",
  },
  {
    head: "Heimathstätte",
    pos: "noun",
    gloss: "home place, the place of origin",
  },
  {
    head: "Herrenmahl",
    pos: "noun",
    gloss: "the Lord’s Supper, the Christian Eucharist",
  },
  {
    head: "Herrscherantlitz",
    pos: "noun",
    gloss: "countenance of the ruler",
  },
  {
    head: "Herrschersitz",
    pos: "noun",
    gloss: "seat of the ruler",
  },
  {
    head: "Herrscherstab",
    pos: "noun",
    gloss: "ruler’s staff, sceptre",
  },
  {
    head: "Hilfsgenosse",
    pos: "noun",
    gloss: "ally, auxiliary",
  },
  {
    head: "Himmelsabschnitt",
    pos: "noun",
    gloss: "section of the sky, as the east",
  },
  {
    head: "Himmelslinie",
    pos: "noun",
    gloss: "line of the sky, such as the east–west and north–south lines",
  },
  {
    head: "Himmelsseite",
    pos: "noun",
    gloss: "quarter of the sky, direction of the compass",
  },
  {
    head: "Hochton",
    pos: "noun",
    gloss: "main stress, the high-pitched accent of a syllable",
  },
  {
    head: "Hufspur",
    pos: "noun",
    gloss: "hoof track",
  },
  {
    head: "Hundeschwanz",
    pos: "noun",
    gloss: "dog’s tail",
  },
  {
    head: "Kaisercultus",
    pos: "noun",
    gloss: "emperor worship",
  },
  {
    head: "Kaufmannsmärchen",
    pos: "noun",
    gloss: "merchant’s tale, a traveller’s story of trade",
  },
  {
    head: "Kreuzhieb",
    pos: "noun",
    gloss: "crosswise cut, as with a sword",
  },
  {
    head: "Kreuzungspunkt",
    pos: "noun",
    gloss: "crossing point",
  },
  {
    head: "Landesviertel",
    pos: "noun",
    gloss: "quarter of a country",
  },
  {
    head: "Landrecht",
    pos: "noun",
    gloss: "land law: the law of a territory",
  },
  {
    head: "Leibesbürde",
    pos: "noun",
    gloss: "burden of the body, pregnancy",
  },
  {
    head: "Lichtaufgang",
    pos: "noun",
    gloss: "rising of the light, sunrise; the place of the sun’s rising",
  },
  {
    head: "Lichtberg",
    pos: "noun",
    gloss: "mountain of light",
  },
  {
    head: "Lichtbringer",
    pos: "noun",
    gloss: "bringer of light",
  },
  {
    head: "Lichterzeuger",
    pos: "noun",
    gloss: "begetter of light",
  },
  {
    head: "Lichtgang",
    pos: "noun",
    gloss: "course of light: the year, as in Greek λυκάβας",
  },
  {
    head: "Lichtglanz",
    pos: "noun",
    gloss: "radiance of light",
  },
  {
    head: "Lichtland",
    pos: "noun",
    gloss: "land of light",
  },
  {
    head: "Lichtwart",
    pos: "noun",
    gloss: "light-watch: a mountain height or promontory thought of as a look-out of the light",
  },
  {
    head: "Liedersang",
    pos: "noun",
    gloss: "singing of songs",
  },
  {
    head: "altheilig",
    pos: "adjective",
    gloss: "ancient and holy",
  },
  {
    head: "apostelschüler",
    pos: "noun",
    gloss: "disciple of the apostles",
  },
  {
    head: "ausgedichtet",
    pos: "adjective",
    gloss: "elaborated in poetry, embellished by poets",
  },
  {
    head: "ausgestaltet",
    pos: "adjective",
    gloss: "shaped out, elaborated",
  },
  {
    head: "bogenkundig",
    pos: "adjective",
    gloss: "skilled with the bow",
  },
  {
    head: "dingpflichtig",
    pos: "adjective",
    gloss: "obliged to attend the court or assembly (Ding)",
  },
  {
    head: "durchmustern",
    pos: "verb",
    gloss: "to go through, review",
  },
  {
    head: "ehrfurchtsvoll",
    pos: "adjective",
    gloss: "reverent, full of awe",
  },
  {
    head: "gefriedet",
    pos: "adjective",
    gloss: "enclosed and protected, of a sacred precinct",
  },
  {
    head: "gegensätzlich",
    pos: "adjective",
    gloss: "opposed, contrasting",
  },
  {
    head: "goldreich",
    pos: "adjective",
    gloss: "rich in gold",
  },
  {
    head: "habsburgisch",
    pos: "adjective",
    gloss: "Habsburg, of the Habsburg dynasty",
  },
  {
    head: "hereinblicken",
    pos: "verb",
    gloss: "to look in",
  },
  {
    head: "herausgefühlt",
    pos: "verb",
    gloss: "sensed, felt out: participle of herausfühlen, to sense intuitively",
  },
  {
    head: "hinwenden",
    pos: "verb",
    gloss: "to turn toward",
  },
  {
    head: "Servius",
    pos: "proper noun",
    gloss: "Servius, Latin commentator on Vergil; Usener cites him in §12 for an explanation of the name Lycia",
  },
  {
    head: "Sulla",
    pos: "proper noun",
    gloss: "Sulla, Roman general and dictator (died 78 BC); Usener notes that the Lykeion at Athens still had many trees in his time",
  },
  {
    head: "Sachsenspiegel",
    pos: "noun",
    gloss: "the Sachsenspiegel (‘Saxon Mirror’), medieval German law-book, cited for the old noon limit of court sessions",
  },
  {
    head: "Schwabenspiegel",
    pos: "noun",
    gloss: "the Schwabenspiegel (‘Swabian Mirror’), medieval German law-book, cited for the old noon limit of court sessions",
  },
  {
    head: "Thomaskirche",
    pos: "noun",
    gloss: "the Thomaskirche, the church of St Thomas at Leipzig, on whose north side stood the ‘little house of fools’ where swearers and blasphemers were exposed",
  },
  {
    head: "Matth.",
    pos: "abbreviation",
    gloss: "Matthäus: the Gospel of Matthew",
  },
  {
    head: "Malach",
    pos: "abbreviation",
    gloss: "Malachi, the Old Testament book of the prophet Malachi (Malach. 4, 2: ‘sun of righteousness’)",
  },
  {
    head: "Troad",
    pos: "abbreviation",
    gloss: "Troades: Euripides’ tragedy The Trojan Women",
  },
  {
    head: "Wesp",
    pos: "abbreviation",
    gloss: "Wespen: Aristophanes’ comedy The Wasps",
  },
  {
    head: "plur",
    pos: "abbreviation",
    gloss: "plural",
  },
  {
    head: "uncz",
    pos: "preposition",
    gloss: "old German spelling of ‘until’ (Middle High German unz), as in the quoted law ‘from the time the sun rises until the middle of the day’",
  },
  {
    head: "Tageshimmel",
    pos: "noun",
    gloss: "the sky of the day, the bright heaven of daytime",
  },
  {
    head: "Schneidung",
    pos: "noun",
    gloss: "cutting, intersection; of the crossing of the east–west line (decumanus) by the line called cardo",
  },
  {
    head: "Mittagshöhe",
    pos: "noun",
    gloss: "the height of noon, the sun at its highest",
  },
  {
    head: "Sonnenlehen",
    pos: "noun",
    gloss: "‘sun fief’, land held as a gift of the sun",
  },
  {
    head: "Mittelglied",
    pos: "noun",
    gloss: "intermediate link",
  },
  {
    head: "Mitternachtseite",
    pos: "noun",
    gloss: "the north side (‘midnight side’)",
  },
  {
    head: "Mordacht",
    pos: "noun",
    gloss: "outlawry for murder, declared by the lay judge in the old criminal court",
  },
  {
    head: "Morgenzeit",
    pos: "noun",
    gloss: "morning time, the hours of the day before noon",
  },
  {
    head: "Mutterbrust",
    pos: "noun",
    gloss: "mother’s breast",
  },
  {
    head: "Nutzanwendung",
    pos: "noun",
    gloss: "practical application, moral drawn from a text",
  },
  {
    head: "Observanz",
    pos: "noun",
    gloss: "observance, established practice",
  },
  {
    head: "Opfervorschrift",
    pos: "noun",
    gloss: "rule for sacrifice",
  },
  {
    head: "Personenstand",
    pos: "noun",
    gloss: "personal status",
  },
  {
    head: "Psalmengesang",
    pos: "noun",
    gloss: "psalm-singing",
  },
  {
    head: "Psalmist",
    pos: "noun",
    gloss: "psalmist, the author of a psalm",
  },
  {
    head: "Raumvorstellung",
    pos: "noun",
    gloss: "idea of space, spatial conception",
  },
  {
    head: "Raumverhältnis",
    pos: "noun",
    gloss: "spatial relation",
  },
  {
    head: "Rechtsgültigkeit",
    pos: "noun",
    gloss: "legal validity",
  },
  {
    head: "Rechtssatzung",
    pos: "noun",
    gloss: "legal ordinance, statute",
  },
  {
    head: "Richtersold",
    pos: "noun",
    gloss: "judges’ pay, the pay for sitting on a jury",
  },
  {
    head: "Richtstätte",
    pos: "noun",
    gloss: "place of execution",
  },
  {
    head: "Satyrtanz",
    pos: "noun",
    gloss: "satyr dance",
  },
  {
    head: "Schrecknis",
    pos: "noun",
    gloss: "terror, horror",
  },
  {
    head: "Senatssitzung",
    pos: "noun",
    gloss: "session of the senate",
  },
  {
    head: "Sprachinsel",
    pos: "noun",
    gloss: "language island, a small area where a language is spoken surrounded by speakers of another",
  },
  {
    head: "Sprachvergleichung",
    pos: "noun",
    gloss: "comparative linguistics",
  },
  {
    head: "Stammform",
    pos: "noun",
    gloss: "stem form",
  },
  {
    head: "Umänderung",
    pos: "noun",
    gloss: "alteration, change",
  },
  {
    head: "Verjagung",
    pos: "noun",
    gloss: "driving away, expulsion",
  },
  {
    head: "Vätersitte",
    pos: "noun",
    gloss: "custom of the fathers, ancestral custom",
  },
  {
    head: "Wolkenkranz",
    pos: "noun",
    gloss: "wreath of clouds",
  },
  {
    head: "Prophetenwort",
    pos: "noun",
    gloss: "word of a prophet, prophetic saying",
  },
  {
    head: "Rechtsspruch",
    pos: "noun",
    gloss: "legal judgment, verdict",
  },
  {
    head: "Schamgürtel",
    pos: "noun",
    gloss: "girdle of modesty, loincloth",
  },
  {
    head: "Stoßgebet",
    pos: "noun",
    gloss: "short prayer, ejaculation of prayer",
  },
  {
    head: "Wortbedeutung",
    pos: "noun",
    gloss: "meaning of a word",
  },
  {
    head: "Zwölftafelgesetz",
    pos: "noun",
    gloss: "the Law of the Twelve Tables, the early Roman code of law",
  },
  {
    head: "Ächtungsformel",
    pos: "noun",
    gloss: "formula pronouncing outlawry (the ban)",
  },
  {
    head: "Vasenmaler",
    pos: "noun",
    gloss: "vase painter",
  },
  {
    head: "Mittelstufe",
    pos: "noun",
    gloss: "intermediate stage",
  },
  {
    head: "Tageshälfte",
    pos: "noun",
    gloss: "half of the day",
  },
  {
    head: "Todtengericht",
    pos: "noun",
    gloss: "judgment of the dead (old spelling of Totengericht)",
  },
  {
    head: "Tempellegende",
    pos: "noun",
    gloss: "temple legend, a story told to explain a temple’s cult",
  },
  {
    head: "Orphisches",
    pos: "adjective",
    gloss: "Orphic: of the religious poetry and doctrine attributed to Orpheus; here ‘an Orphic poem’",
  },
  {
    head: "Narrenhäuschen",
    pos: "noun",
    gloss: "‘fools’ little house’: in Leipzig a small structure where cursers and blasphemers were put on show as a punishment",
  },
  {
    head: "Nordportal",
    pos: "noun",
    gloss: "north portal",
  },
  {
    head: "Mittagsgrenze",
    pos: "noun",
    gloss: "noon limit: the old rule that court business had to end at midday",
  },
  {
    head: "Ostwestlinie",
    pos: "noun",
    gloss: "east–west line",
  },
  {
    head: "Schneidepunkt",
    pos: "noun",
    gloss: "point of intersection",
  },
  {
    head: "Reformationszeit",
    pos: "noun",
    gloss: "the time of the Reformation",
  },
  {
    head: "Reinigungseid",
    pos: "noun",
    gloss: "oath of purgation, by which an accused cleared himself",
  },
  {
    head: "Religionsmischerei",
    pos: "noun",
    gloss: "mixing of religions, syncretism",
  },
  {
    head: "Richterbank",
    pos: "noun",
    gloss: "judges’ bench",
  },
  {
    head: "Richtereid",
    pos: "noun",
    gloss: "oath of a judge",
  },
  {
    head: "Rechtbringer",
    pos: "noun",
    gloss: "‘bringer of right’, the German rendering of the Greek word δικηφόρος",
  },
  {
    head: "Rechtweiser",
    pos: "noun",
    gloss: "‘shower of the law’, the sense given for Latin iudex",
  },
  {
    head: "Rechtsgefühl",
    pos: "noun",
    gloss: "sense of justice",
  },
  {
    head: "Rechtsquelle",
    pos: "noun",
    gloss: "source of law",
  },
  {
    head: "rechtsungültig",
    pos: "adjective",
    gloss: "legally invalid",
  },
  {
    head: "Richtebold",
    pos: "noun",
    gloss: "‘judge-fellow’ (richten + -bold, as in Raufbold): a man given to sitting in judgment, so said of Philokleon in Aristophanes’ Wasps",
  },
  {
    head: "Scholiastenwitz",
    pos: "noun",
    gloss: "a scholiast’s joke",
  },
  {
    head: "Schuldbuch",
    pos: "noun",
    gloss: "book of debts or guilt; in §12 the great book in which Zeus enters every wrong",
  },
  {
    head: "Somasaft",
    pos: "noun",
    gloss: "soma juice, the pressed drink of the Vedic sacrifice",
  },
  {
    head: "Sommergott",
    pos: "noun",
    gloss: "summer god",
  },
  {
    head: "Wintergott",
    pos: "noun",
    gloss: "winter god",
  },
  {
    head: "Sonnenbürger",
    pos: "noun",
    gloss: "‘citizen of the sun’, Greek Ἡλιοπολῖται, the name Aristonikos gave to the runaway slaves and impoverished men he recruited",
  },
  {
    head: "Sonnencult",
    pos: "noun",
    gloss: "sun cult (old spelling of Sonnenkult)",
  },
  {
    head: "Sonnenkörper",
    pos: "noun",
    gloss: "sun’s body, the sun as a heavenly body",
  },
  {
    head: "Staatsgeschäft",
    pos: "noun",
    gloss: "affair of state, public business",
  },
  {
    head: "Stadtanlage",
    pos: "noun",
    gloss: "town plan, the layout of a town",
  },
  {
    head: "stammfremd",
    pos: "adjective",
    gloss: "foreign to the stock, alien to the original word-family",
  },
  {
    head: "Tagesstunde",
    pos: "noun",
    gloss: "hour of the day",
  },
  {
    head: "tempelgründend",
    pos: "adjective",
    gloss: "temple-founding",
  },
  {
    head: "troianisch",
    pos: "adjective",
    gloss: "Trojan",
  },
  {
    head: "Täufling",
    pos: "noun",
    gloss: "person being baptized",
  },
  {
    head: "unabweislich",
    pos: "adjective",
    gloss: "not to be refused, unavoidable",
  },
  {
    head: "Unbestimmtheit",
    pos: "noun",
    gloss: "indeterminacy, vagueness",
  },
  {
    head: "unerschüttert",
    pos: "adjective",
    gloss: "unshaken",
  },
  {
    head: "unverkümmert",
    pos: "adjective",
    gloss: "unimpaired, undiminished",
  },
  {
    head: "unversieglich",
    pos: "adjective",
    gloss: "inexhaustible, never drying up",
  },
  {
    head: "Vorstellungsreihe",
    pos: "noun",
    gloss: "series of ideas",
  },
  {
    head: "Wachtelinsel",
    pos: "noun",
    gloss: "quail island: the sense Usener rejects for the name Ortygia, which he takes as ‘rising of light’",
  },
  {
    head: "welterhaltend",
    pos: "adjective",
    gloss: "sustaining the world",
  },
  {
    head: "Willkomm",
    pos: "noun",
    gloss: "welcome (older form of Willkommen)",
  },
  {
    head: "zurückträumen",
    pos: "verb",
    gloss: "to dream oneself back (in time)",
  },
  {
    head: "überscheinen",
    pos: "verb",
    gloss: "to shine over",
  },
  {
    head: "umgewerthet",
    pos: "adjective",
    gloss: "revalued, given a changed value or meaning",
  },
  {
    head: "umritten",
    pos: "verb",
    gloss: "ridden around: of a boundary or territory circled on horseback",
  },
  {
    head: "weitergebildet",
    pos: "adjective",
    gloss: "further developed, extended by a formative element",
  },
  {
    head: "Dem.",
    pos: "abbreviation",
    gloss: "abbreviation: Demeter in lists of cult epithets (Dem. Ἁλῳάς); in source citations Demosthenes (schol. Dem. = scholia on Demosthenes)",
  },
  {
    head: "Byz.",
    pos: "abbreviation",
    gloss: "abbreviation of Byzantios, ‘of Byzantion’; Steph. Byz. is Stephanos of Byzantion",
  },
  {
    head: "Steph",
    pos: "proper noun",
    gloss: "Stephanos of Byzantion, Greek lexicographer of place names",
  },
  {
    head: "Chr.",
    pos: "abbreviation",
    gloss: "abbreviation of Christus; v. Chr. ‘before Christ’, n. Chr. ‘after Christ’",
  },
  {
    head: "subst",
    pos: "abbreviation",
    gloss: "abbreviation of Substantiv, noun",
  },
  {
    head: "Isthm.",
    pos: "abbreviation",
    gloss: "abbreviation of Pindar’s Isthmian Odes",
  },
  {
    head: "Oc.",
    pos: "abbreviation",
    gloss: "abbreviation of Sophokles’ Oedipus at Colonus (Oidipous epi Kolono)",
  },
  {
    head: "Ot.",
    pos: "abbreviation",
    gloss: "abbreviation of Sophokles’ Oedipus Tyrannus",
  },
  {
    head: "Soph.",
    pos: "abbreviation",
    gloss: "abbreviation of Sophokles",
  },
  {
    head: "Thesm.",
    pos: "abbreviation",
    gloss: "abbreviation of Aristophanes’ Thesmophoriazusae",
  },
  {
    head: "Polyb",
    pos: "proper noun",
    gloss: "abbreviation of Polybios, Greek historian",
  },
  {
    head: "Theokr",
    pos: "proper noun",
    gloss: "abbreviation of Theokritos, Greek poet",
  },
  {
    head: "Zenob",
    pos: "proper noun",
    gloss: "abbreviation of Zenobios, collector of Greek proverbs; Usener cites him e.g. for the proverb of Amaia and Azesia",
  },
  {
    head: "lyd",
    pos: "proper noun",
    gloss: "abbreviation for ‘Lydian’ (the language of Lydia), here marking the form δαυλ- beside Greek δυλ-",
  },
  {
    head: "Bopp",
    pos: "proper noun",
    gloss: "Franz Bopp, founder of comparative Indo-European linguistics",
  },
  {
    head: "Friedländers",
    pos: "proper noun",
    gloss: "genitive of Friedländer, scholar whose survey of the schematologia Aristarchea Usener cites",
  },
  {
    head: "LMeyer",
    pos: "proper noun",
    gloss: "L. Meyer, scholar who traced Alalkomenai to a root alk ‘to shine, gleam’, as Usener reports",
  },
  {
    head: "Wieseler",
    pos: "proper noun",
    gloss: "Wieseler, scholar who tried to prove that Aristophanes had Athena herself in mind as Basileia",
  },
  {
    head: "Nikolaos",
    pos: "proper noun",
    gloss: "Greek personal name (Nicholas); in Usener, St Nicholas, whose chapel on Thera preserves an ancient hero shrine; in Droysen the father of Amyntas, satrap of Bactria",
  },
  {
    head: "Einsiedeln",
    pos: "proper noun",
    gloss: "Swiss place of pilgrimage with its own Madonna, ‘the mother of God of Einsiedeln’",
  },
  {
    head: "Loreto",
    pos: "proper noun",
    gloss: "Italian place of pilgrimage with its own Madonna, ‘the Madonna of Loreto’",
  },
  {
    head: "Ortsbezeichnung",
    pos: "noun",
    gloss: "designation of a place, place name",
  },
  {
    head: "Tempelbild",
    pos: "noun",
    gloss: "cult image in a temple, the statue of the deity",
  },
  {
    head: "sondergottheit",
    pos: "noun",
    gloss: "special deity, a god of one particular concept",
  },
  {
    head: "Sonderbegriff",
    pos: "noun",
    gloss: "special concept, a particular concept that a special god embodies",
  },
  {
    head: "sonderbegriffen",
    pos: "noun",
    gloss: "dative plural of Sonderbegriff, special concepts",
  },
  {
    head: "Einsetzung",
    pos: "noun",
    gloss: "institution, establishment (of a cult)",
  },
  {
    head: "Gemarkung",
    pos: "noun",
    gloss: "territory, the bounds of a settlement",
  },
  {
    head: "hochtons",
    pos: "noun",
    gloss: "genitive of Hochton, the high-pitched or stressed accent of a word",
  },
  {
    head: "votivstein",
    pos: "noun",
    gloss: "votive stone, a stone dedicated to a deity",
  },
  {
    head: "Preisspiel",
    pos: "noun",
    gloss: "games with prizes, a contest",
  },
  {
    head: "correlat",
    pos: "noun",
    gloss: "correlate, something that implies its counterpart",
  },
  {
    head: "lautbestehen",
    pos: "noun",
    gloss: "sound structure, the phonetic make-up of a word (lautbestand)",
  },
  {
    head: "lichträuber",
    pos: "noun",
    gloss: "light-robber, one who steals light",
  },
  {
    head: "Ölhändler",
    pos: "noun",
    gloss: "oil dealer",
  },
  {
    head: "Ölhandlung",
    pos: "noun",
    gloss: "oil shop, oil trade",
  },
  {
    head: "aristophanisch",
    pos: "adjective",
    gloss: "Aristophanic, of Aristophanes",
  },
  {
    head: "Abhängigkeitsverhältniss",
    pos: "noun",
    gloss: "relation of dependence",
  },
  {
    head: "Accentuation",
    pos: "noun",
    gloss: "accentuation, the placing of the word accent",
  },
  {
    head: "Apaturienlegende",
    pos: "noun",
    gloss: "the legend of the Apaturia, an Athenian festival; in it two quarrelling gods, Xanthos and Melanthos, appear",
  },
  {
    head: "Athenetempel",
    pos: "noun",
    gloss: "temple of Athena",
  },
  {
    head: "Aufhellung",
    pos: "noun",
    gloss: "clarification, elucidation",
  },
  {
    head: "Aufschiesse",
    pos: "verb",
    gloss: "shooting up, sprouting (in Usener, of the ear of grain)",
  },
  {
    head: "Aufschüttung",
    pos: "noun",
    gloss: "heaping up (of the threshed grain)",
  },
  {
    head: "Baumpflanzung",
    pos: "noun",
    gloss: "planting of trees",
  },
  {
    head: "Begriffsgebiet",
    pos: "noun",
    gloss: "conceptual field, the range of one concept",
  },
  {
    head: "Dionysoscultus",
    pos: "noun",
    gloss: "cult of Dionysos",
  },
  {
    head: "Demeterheiligthums",
    pos: "noun",
    gloss: "genitive of Demeterheiligthum, sanctuary of Demeter",
  },
  {
    head: "Ehrenname",
    pos: "noun",
    gloss: "title of honour",
  },
  {
    head: "Einzelanwendung",
    pos: "noun",
    gloss: "individual application, a particular use of a concept",
  },
  {
    head: "Gesetzlichkeit",
    pos: "noun",
    gloss: "conformity to law",
  },
  {
    head: "Gisssbach",
    pos: "noun",
    gloss: "mountain torrent",
  },
  {
    head: "Gottesnamen",
    pos: "noun",
    gloss: "name of a god",
  },
  {
    head: "Hauptgottheit",
    pos: "noun",
    gloss: "principal deity",
  },
  {
    head: "hauptgotte",
    pos: "noun",
    gloss: "principal god",
  },
  {
    head: "Hochzeitspaar",
    pos: "noun",
    gloss: "bridal couple",
  },
  {
    head: "Laufgraben",
    pos: "noun",
    gloss: "trench, approach trench in siege warfare",
  },
  {
    head: "Logograph",
    pos: "noun",
    gloss: "logographer, early Greek prose chronicler",
  },
  {
    head: "Löserin",
    pos: "noun",
    gloss: "woman who looses or releases (Greek Λύται)",
  },
  {
    head: "Periegete",
    pos: "noun",
    gloss: "periegete, ancient writer of descriptions of places and sights",
  },
  {
    head: "Reiferin",
    pos: "noun",
    gloss: "woman or goddess who ripens; German for Azesia",
  },
  {
    head: "Sagengewebe",
    pos: "noun",
    gloss: "web of legend",
  },
  {
    head: "Schlussstück",
    pos: "noun",
    gloss: "closing piece, the finale of a play",
  },
  {
    head: "Schutzgöttin",
    pos: "noun",
    gloss: "protecting goddess",
  },
  {
    head: "Spracherscheinung",
    pos: "noun",
    gloss: "linguistic phenomenon",
  },
  {
    head: "Tempelgesetz",
    pos: "noun",
    gloss: "temple law, a regulation of a sanctuary",
  },
  {
    head: "Tempelgründer",
    pos: "noun",
    gloss: "founder of a temple",
  },
  {
    head: "Thebanerchor",
    pos: "noun",
    gloss: "chorus of Thebans",
  },
  {
    head: "Todtenblässe",
    pos: "noun",
    gloss: "deathly pallor",
  },
  {
    head: "Verfinsterung",
    pos: "noun",
    gloss: "darkening, eclipse",
  },
  {
    head: "Vogelreich",
    pos: "noun",
    gloss: "kingdom of the birds",
  },
  {
    head: "Vorschiebung",
    pos: "noun",
    gloss: "shifting forward (of the accent)",
  },
  {
    head: "Wortbeziehung",
    pos: "noun",
    gloss: "relation between words",
  },
  {
    head: "artbegriffe",
    pos: "noun",
    gloss: "subordinate concepts, concepts of a species",
  },
  {
    head: "bauernspruchen",
    pos: "noun",
    gloss: "peasant saying, proverb",
  },
  {
    head: "beiworten",
    pos: "noun",
    gloss: "epithets (dative plural of Beiwort)",
  },
  {
    head: "besenstrich",
    pos: "noun",
    gloss: "stroke of the broom",
  },
  {
    head: "betrachtungsweise",
    pos: "noun",
    gloss: "way of looking at things",
  },
  {
    head: "brodgöttin",
    pos: "noun",
    gloss: "bread goddess",
  },
  {
    head: "dichtersprach",
    pos: "noun",
    gloss: "poets’ language, poetic usage",
  },
  {
    head: "dreifussraub",
    pos: "noun",
    gloss: "theft of the tripod (Herakles’ myth of seizing the Delphic tripod)",
  },
  {
    head: "flurgöttern",
    pos: "noun",
    gloss: "gods of the fields, dative plural of Flurgott",
  },
  {
    head: "fruchtertrags",
    pos: "noun",
    gloss: "genitive of Fruchtertrag, yield of the harvest",
  },
  {
    head: "garbenbinden",
    pos: "noun",
    gloss: "binding of sheaves",
  },
  {
    head: "gleichsehr",
    pos: "adverb",
    gloss: "equally, just as much",
  },
  {
    head: "goldgelockt",
    pos: "adjective",
    gloss: "golden-haired",
  },
  {
    head: "göttergebilden",
    pos: "noun",
    gloss: "figures of gods, divine shapes (dative plural)",
  },
  {
    head: "götternamens",
    pos: "noun",
    gloss: "genitive of Göttername, name of a god",
  },
  {
    head: "götterreich",
    pos: "noun",
    gloss: "realm of the gods",
  },
  {
    head: "heiligenkalender",
    pos: "noun",
    gloss: "calendar of saints",
  },
  {
    head: "hundewürger",
    pos: "noun",
    gloss: "dog-strangler, translation of Κυνάγχης",
  },
  {
    head: "landessage",
    pos: "noun",
    gloss: "legend of a land, regional saga",
  },
  {
    head: "lichtgöttin",
    pos: "noun",
    gloss: "goddess of light",
  },
  {
    head: "lichtwürgens",
    pos: "noun",
    gloss: "genitive of Lichtwürgen, the strangling of light",
  },
  {
    head: "lieblingsbruder",
    pos: "noun",
    gloss: "favourite brother",
  },
  {
    head: "mehlgottheit",
    pos: "noun",
    gloss: "flour deity",
  },
  {
    head: "mondviertels",
    pos: "noun",
    gloss: "genitive of Mondviertel, quarter of the moon",
  },
  {
    head: "mysterienlade",
    pos: "noun",
    gloss: "mystery chest (cista) in cult",
  },
  {
    head: "ringschule",
    pos: "noun",
    gloss: "wrestling school",
  },
  {
    head: "personenname",
    pos: "noun",
    gloss: "personal name",
  },
  {
    head: "pflanzenwuchs",
    pos: "noun",
    gloss: "plant growth, vegetation",
  },
  {
    head: "quellnymphen",
    pos: "noun",
    gloss: "spring nymphs",
  },
  {
    head: "scholiast",
    pos: "noun",
    gloss: "scholiast, ancient commentator who wrote notes on a text",
  },
  {
    head: "schwurgott",
    pos: "noun",
    gloss: "god of oaths",
  },
  {
    head: "schwurgöttern",
    pos: "noun",
    gloss: "gods of oaths, dative plural",
  },
  {
    head: "sonnentöchtern",
    pos: "noun",
    gloss: "daughters of the sun, dative plural",
  },
  {
    head: "spraceseten",
    pos: "noun",
    gloss: "law of language (Sprachgesetz)",
  },
  {
    head: "sprachbesitz",
    pos: "noun",
    gloss: "inherited stock of language",
  },
  {
    head: "sprachbewusstsein",
    pos: "noun",
    gloss: "linguistic consciousness",
  },
  {
    head: "spürerin",
    pos: "noun",
    gloss: "woman who tracks, tracker (Greek Ἴχνη)",
  },
  {
    head: "stadtgöttin",
    pos: "noun",
    gloss: "city goddess",
  },
  {
    head: "tafeltrauben",
    pos: "noun",
    gloss: "table grapes",
  },
  {
    head: "unterhändlern",
    pos: "noun",
    gloss: "negotiators, dative plural of Unterhändler",
  },
  {
    head: "unverletzbarkeit",
    pos: "noun",
    gloss: "inviolability",
  },
  {
    head: "urvätern",
    pos: "noun",
    gloss: "primeval ancestors, dative plural of Urvater",
  },
  {
    head: "verehrungsform",
    pos: "noun",
    gloss: "form of worship",
  },
  {
    head: "verwünschungstafel",
    pos: "noun",
    gloss: "curse tablet",
  },
  {
    head: "verwünschungstafeln",
    pos: "noun",
    gloss: "curse tablets",
  },
  {
    head: "weingären",
    pos: "noun",
    gloss: "vineyards (weingärten), plural of Weingarten",
  },
  {
    head: "worestalen",
    pos: "noun",
    gloss: "shape of a word (wortgestalt)",
  },
  {
    head: "seefahren",
    pos: "noun",
    gloss: "sea voyages (seefahrten)",
  },
  {
    head: "kornernt",
    pos: "noun",
    gloss: "grain harvest",
  },
  {
    head: "lebadeisch",
    pos: "adjective",
    gloss: "of Lebadeia",
  },
  {
    head: "keisch",
    pos: "adjective",
    gloss: "of Keos",
  },
  {
    head: "kopaisch",
    pos: "adjective",
    gloss: "of Lake Kopais in Boiotia",
  },
  {
    head: "horazisch",
    pos: "adjective",
    gloss: "Horatian, of Horace",
  },
  {
    head: "mythographisch",
    pos: "adjective",
    gloss: "of mythographers, concerning the writing of myth",
  },
  {
    head: "vulgärgriechischen",
    pos: "adjective",
    gloss: "Vulgar Greek, of the popular spoken Greek of later times",
  },
  {
    head: "cultusmässig",
    pos: "adjective",
    gloss: "cultic, in keeping with cult",
  },
  {
    head: "befehdend",
    pos: "adjective",
    gloss: "feuding",
  },
  {
    head: "menschenartig",
    pos: "adjective",
    gloss: "human-like",
  },
  {
    head: "naturnothwendig",
    pos: "adjective",
    gloss: "necessary by nature",
  },
  {
    head: "ortbezeichnend",
    pos: "adjective",
    gloss: "place-designating",
  },
  {
    head: "übelabwehrend",
    pos: "adjective",
    gloss: "averting evil",
  },
  {
    head: "vorgeschritten",
    pos: "adjective",
    gloss: "advanced",
  },
  {
    head: "wortverwandt",
    pos: "adjective",
    gloss: "related in word, of the same word family",
  },
  {
    head: "zweitletzt",
    pos: "adjective",
    gloss: "second to last",
  },
  {
    head: "demen",
    pos: "noun",
    gloss: "demes, local districts of Attica",
  },
  {
    head: "palmett",
    pos: "noun",
    gloss: "palmette, a palm-leaf ornament",
  },
  {
    head: "heraussetzen",
    pos: "verb",
    gloss: "to put out, bring forth (herauszusetzen)",
  },
  {
    head: "herauswachsen",
    pos: "verb",
    gloss: "to grow out of",
  },
  {
    head: "hervorwuchs",
    pos: "verb",
    gloss: "grew forth (preterite of hervorwachsen)",
  },
  {
    head: "hindurchwinden",
    pos: "verb",
    gloss: "to wind through",
  },
  {
    head: "mitsprechen",
    pos: "verb",
    gloss: "to have a say",
  },
  {
    head: "weiterspinnen",
    pos: "verb",
    gloss: "to spin further, develop further",
  },
  {
    head: "zudenken",
    pos: "verb",
    gloss: "to assign to, destine for",
  },
  {
    head: "zurückzuschließen",
    pos: "verb",
    gloss: "to infer back (zurückschliessen)",
  },
  {
    head: "umwerthen",
    pos: "verb",
    gloss: "to revalue, reinterpret (umwerten)",
  },
  {
    head: "vollwertig",
    pos: "adjective",
    gloss: "of full value, fully valid (old spelling vollwerthig)",
  },
  {
    head: "reinigungs",
    pos: "noun",
    gloss: "of purification: the first part of a compound left open, as in reinigungs- und sühnopfer, ‘purificatory and expiatory sacrifices’",
  },
  {
    head: "geburts",
    pos: "noun",
    gloss: "of birth: the first part of a compound left open, as in geburts- und sterbetage, ‘birthdays and death days’",
  },
  {
    head: "Wolfstöter",
    pos: "noun",
    gloss: "wolf-killer (Greek Λυκοκτόνος), as Apollon is called (old spelling wolfstödter)",
  },
  {
    head: "Opfertier",
    pos: "noun",
    gloss: "sacrificial animal, victim (old spelling Opferthier)",
  },
  {
    head: "Nichtwissen",
    pos: "noun",
    gloss: "not knowing, ignorance",
  },
  {
    head: "Entzweiung",
    pos: "noun",
    gloss: "division, estrangement, discord",
  },
  // Usener §§15–20: gods, persons and places
  {
    head: "Vergilius",
    pos: "proper noun",
    gloss: "Vergil (Publius Vergilius Maro), Roman poet, author of the Aeneid and Georgics",
  },
  {
    head: "Kallaïken",
    pos: "proper noun",
    gloss: "the Kallaiki (Callaeci), a people of north-western Iberia; Strabon, after Poseidonios, reports that some call them ‘godless’",
  },
  {
    head: "Pelasger",
    pos: "proper noun",
    gloss: "the Pelasgians, in Herodotus the pre-Greek original population of Hellas, who sacrificed to unnamed gods according to the priestesses of Dodona",
  },
  {
    head: "Iulos",
    pos: "proper noun",
    gloss: "god addressed in the refrain of an old Greek harvest song (οὖλος ἴουλος); the song was named after him, as the German passage reports on Apollodoros’ testimony",
  },
  {
    head: "Pietas",
    pos: "proper noun",
    gloss: "Roman personified virtue Pietas (‘dutiful devotion’), one of the qualities of the emperor honoured as a divine being in the imperial cult",
  },
  {
    head: "Uranos",
    pos: "proper noun",
    gloss: "Greek sky god Ouranos, paired with Gaia; Usener notes that he found no place among the Olympians and was pushed off to the Titans; called Akmonides by Antimachos and Kallimachos",
  },
  {
    head: "Appuleius",
    pos: "proper noun",
    gloss: "Latin gentile name, frequent on inscriptions of southern Italy; also the spelling of Apuleius, author of the Metamorphoses",
  },
  {
    head: "Priepus",
    pos: "proper noun",
    gloss: "inscriptional form of the name of Priapos, who is called ‘all-god’ in the dedication Pantheus Priepus (CIL III 1139)",
  },
  {
    head: "Kommagene",
    pos: "proper noun",
    gloss: "Kommagene, the Hellenistic kingdom in south-eastern Asia Minor, whose king Antiochos set up the inscription at Nemrud Dagh",
  },
  {
    head: "Aigospotamoi",
    pos: "proper noun",
    gloss: "Aigospotamoi, a place in the Thracian Chersonese where a meteoric stone fell in 405 BC",
  },
  {
    head: "Alkestis",
    pos: "proper noun",
    gloss: "Alkestis (Alcestis), the heroine of Euripides’ play, who died in place of her husband Admetos; Euripides uses the word daimon of the grief at her death",
  },
  {
    head: "Oidipus",
    pos: "proper noun",
    gloss: "Oidipus (Oedipus), the legendary king of Thebes; his descendants are declared unfit to rule in Euripides’ Phoenissae",
  },
  {
    head: "Kyklops",
    pos: "proper noun",
    gloss: "the Kyklops (Cyclops), the one-eyed giant; Euripides’ Kyklops declares his belly his supreme god",
  },
  {
    head: "Enhodia",
    pos: "proper noun",
    gloss: "Greek goddess Enodia (Enhodia), ‘she of the road’, named among the gods who might be behind a seizure, with Poseidon, Apollon Nomios, Ares and Hekate",
  },
  {
    head: "Tibullus",
    pos: "proper noun",
    gloss: "Tibullus, Roman elegiac poet (cited at IV 13, 2)",
  },
  {
    head: "Aequitas",
    pos: "proper noun",
    gloss: "Roman personified virtue Aequitas (‘fairness’), one of the imperial qualities honoured as divine beings",
  },
  {
    head: "Tranquillitas",
    pos: "proper noun",
    gloss: "Roman personified virtue Tranquillitas (‘calm’), one of the imperial qualities honoured as divine beings",
  },
  {
    head: "Pudicitia",
    pos: "proper noun",
    gloss: "Roman personified virtue Pudicitia (‘chastity’), among the qualities honoured as divine beings, here in Pudicitia Augustae",
  },
  {
    head: "Gloria",
    pos: "proper noun",
    gloss: "Roman personified Gloria (‘glory’), one of the abstract divine beings of the imperial cult",
  },
  {
    head: "Apelles",
    pos: "proper noun",
    gloss: "Greek personal name Apelles (also the name of the famous painter); Usener cites it, as very common in its various forms, among personal names built on Apell-, the old form of the god-name Apollon",
  },
  {
    head: "Apello",
    pos: "proper noun",
    gloss: "early Latin form of the name Apollo, the form in which, as the German passage argues, the Romans first took over the god",
  },
  {
    head: "Idalion",
    pos: "proper noun",
    gloss: "Idalion, a city of Cyprus, known for its bronze tablet with an inscription in the Cypriot dialect",
  },
  {
    head: "Appollonius",
    pos: "proper noun",
    gloss: "spelling of the personal name Apollonius with double p, found in isolated Roman inscriptions of southern Italy",
  },
  {
    head: "Appellasius",
    pos: "proper noun",
    gloss: "Latin gentile name on a stone from Aquinum, cited as the basic form of the Greek Apellaios with the full ending -asios",
  },
  {
    head: "Messaperlande",
    pos: "proper noun",
    gloss: "the land of the Messapians in south-eastern Italy, called Apulia (Apuli, the people)",
  },
  {
    head: "Pellonia",
    pos: "proper noun",
    gloss: "Roman goddess (indigitamenta) who ward off an enemy attack",
  },
  {
    head: "Vesta",
    pos: "proper noun",
    gloss: "Roman goddess of the hearth, of the house and of the community, the counterpart of Greek Hestia",
  },
  {
    head: "Teutates",
    pos: "proper noun",
    gloss: "Celtic god Teutates, named with Taranis and Hesus as a god of the Celts",
  },
  {
    head: "Zio",
    pos: "proper noun",
    gloss: "Old High German god Zio (Tiu), named with Wuotan and Donar among the gods of the Germans",
  },
  {
    head: "Saramā",
    pos: "proper noun",
    gloss: "Vedic Saramā, the divine bitch (‘god’s hound’), mother of Sārameyas",
  },
  {
    head: "Eugène",
    pos: "proper noun",
    gloss: "Eugène Burnouf (1801–1852), French Orientalist and pioneer of Avestan and Sanskrit studies",
  },
  {
    head: "Tutĭnus",
    pos: "proper noun",
    gloss: "Roman protective god Tutinus (also Tutanus), joined with Mutinus as Mutinus Tutinus to stress the protection given by the fascinum",
  },
  {
    head: "Adonis",
    pos: "proper noun",
    gloss: "Adonis, the beloved of Aphrodite; the German passage compares Phaon, called her favourite as well",
  },
  {
    head: "Pyrgopolinices",
    pos: "proper noun",
    gloss: "Pyrgopolinices (‘wall-breaker of cities’), the boastful soldier of Plautus’ Miles gloriosus",
  },
  {
    head: "Tibios",
    pos: "proper noun",
    gloss: "Bithynian name of Tiphys, the helmsman of the Argo, who was feared there as a nightmare spirit",
  },
  {
    head: "Enyalios",
    pos: "proper noun",
    gloss: "Greek war god Enyalios, who at Lakedaimon was formerly called Theritas and received sacrifices in the Phoibaion",
  },
  {
    head: "Kolophoniers",
    pos: "proper noun",
    gloss: "the man of Kolophon, i.e. Xenophanes of Kolophon, the philosopher whose verse names the god ‘all eye, all ear, all thought’",
  },
  {
    head: "Lucius",
    pos: "proper noun",
    gloss: "Lucius, a Roman first name; in Usener the hero of Apuleius’ Metamorphoses, who prays to Isis in book XI",
  },
  {
    head: "Hippolytos",
    pos: "proper noun",
    gloss: "Hippolytos, early Christian writer, whose work (5, 9) preserves a hymn fragment to Attis",
  },
  {
    head: "Hadrian",
    pos: "proper noun",
    gloss: "Hadrian, Roman emperor (117–138 AD); Serapis appears on Alexandrian coins from his time",
  },
  {
    head: "Panteus",
    pos: "proper noun",
    gloss: "Latin spelling of Greek Pantheos, ‘all-god’; the liber glossarum defines it as a god who has in himself all meanings, as it were the god of all",
  },
  {
    head: "Moire",
    pos: "proper noun",
    gloss: "Moira (plural Moiren), the Greek Fates, imagined as giving gifts at a birth",
  },
  {
    head: "Chersonesiten",
    pos: "proper noun",
    gloss: "the inhabitants of the Chersonese, who worshipped the meteoric stone of Aigospotamoi as divine for centuries",
  },
  {
    head: "Sicilier",
    pos: "proper noun",
    gloss: "the Sicilians, who in a list of the names of the one goddess call her Persephone",
  },
  {
    head: "Serapis",
    pos: "proper noun",
    gloss: "Serapis, Graeco-Egyptian god uniting Zeus, Pluton, Dionysos and Osiris; the model of religious syncretism",
  },
  {
    head: "Augustus",
    pos: "proper noun",
    gloss: "Augustus, the first Roman emperor (27 BC–14 AD), and the title of the emperors after him (genitive Augusti, genitive plural Augustorum); the qualities of the emperor are made divine in forms such as Pietas Augusti",
  },
  {
    head: "Pantheus",
    pos: "proper noun",
    gloss: "Latin: ‘all-god’, an epithet attached in inscriptions to Priapos (Pantheus Priepus, CIL III 1139), Iuppiter and Silvanus",
  },
  {
    head: "Catullus",
    pos: "proper noun",
    gloss: "Catullus, Roman poet; cited in Usener for the use of soles ‘suns’ for days (8, 3; 5, 4)",
  },
  {
    head: "Sappho",
    pos: "proper noun",
    gloss: "Sappho, Greek lyric poet of Lesbos; later poetry told of her love for Phaon",
  },
  {
    head: "Diokaisareia",
    pos: "proper noun",
    gloss: "Diokaisareia, city in Cilicia, whose bronze coins of Julia Domna and the younger Philippus show a thunderbolt on a throne; also a city of the same name in Galilee",
  },
  {
    head: "Orestes",
    pos: "proper noun",
    gloss: "Orestes, son of Agamemnon, the mother-killer of Greek tragedy",
  },
  {
    head: "Alexikakos",
    pos: "proper noun",
    gloss: "Greek: ‘averter of evil’, epithet of Apollon, worshipped at Athens with a statue before the temple of Apollon Patroos",
  },
  {
    head: "Faunus",
    pos: "proper noun",
    gloss: "Faunus, old Latin god, with whom Usener compares Greek Phaon; the name is formed from fau-, with fauonius",
  },
  {
    head: "Mithras",
    pos: "proper noun",
    gloss: "Mithras, Iranian god of light, worshipped in the Roman empire; in the Nemrud-Dagh inscription of Antiochos of Kommagene, Apollon Mithras Helios",
  },
  {
    head: "Thoer",
    pos: "proper noun",
    gloss: "Thoer, the people of Mount Athos, in Theophrastos’ story swallowed by the earth for their godlessness",
  },
  {
    head: "Dryoper",
    pos: "proper noun",
    gloss: "the Dryopes, a rough mountain people of northern Greece, named with the Athamanes and Aithikes",
  },
  {
    head: "Hymenaios",
    pos: "proper noun",
    gloss: "Hymenaios, Greek wedding god, the adjectival extension of Hymen, known to the Greeks from the refrain of wedding songs",
  },
  {
    head: "Tutinus",
    pos: "proper noun",
    gloss: "Tutinus (also Tutanus), Roman god of the fascinum, joined with Mutinus as Mutinus Tutinus",
  },
  {
    head: "Taranis",
    pos: "proper noun",
    gloss: "Taranis, Celtic god named with Teutates and Hesus",
  },
  {
    head: "Oiantheia",
    pos: "proper noun",
    gloss: "Oiantheia, city of the Ozolian Locrians, one of the places that have the month Apellaios",
  },
  {
    head: "Aquinum",
    pos: "proper noun",
    gloss: "Aquinum, town in Latium; a stone found there gives the family name Appellasius",
  },
  {
    head: "Apulia",
    pos: "proper noun",
    gloss: "Apulia, region of south-eastern Italy; Apuli, its people",
  },
  {
    head: "Parthenopaios",
    pos: "proper noun",
    gloss: "Parthenopaios, son of Atalante, one of the Seven against Thebes, who swears by his spear in Aischylos",
  },
  {
    head: "Seleukeia",
    pos: "proper noun",
    gloss: "Seleukeia in Pieria, city founded by Seleukos Nikator, where he established a cult",
  },
  {
    head: "Epikur",
    pos: "proper noun",
    gloss: "Epikur, the Greek philosopher Epicurus, who allowed that the sun might be new each day",
  },
  {
    head: "Nisus",
    pos: "proper noun",
    gloss: "Nisus, companion of Euryalus in Vergil’s Aeneid (9, 184)",
  },
  {
    head: "Teukros",
    pos: "proper noun",
    gloss: "Teukros, the Greek archer of the Iliad, whose bowstring Zeus breaks",
  },
  {
    head: "Eteokles",
    pos: "proper noun",
    gloss: "Eteokles, son of Oidipus, who falls with his brother Polyneikes in Aischylos’ Seven against Thebes",
  },
  {
    head: "Aigisthos",
    pos: "proper noun",
    gloss: "Aigisthos, murderer of Agamemnon; Aischylos’ Orestes calls his house possessed by a daimon (Choephoroi 566)",
  },
  {
    head: "Nomios",
    pos: "proper noun",
    gloss: "Nomios, epithet of Apollon (Apollon Nomios), as pastoral god",
  },
  {
    head: "Februus",
    pos: "proper noun",
    gloss: "Februus, Roman god of purification (lustration)",
  },
  {
    head: "Theritas",
    pos: "proper noun",
    gloss: "Theritas, the earlier name of Enyalios, to whom sacrifice was offered in the cult Usener mentions",
  },
  {
    head: "Nemrud",
    pos: "proper noun",
    gloss: "Nemrud-Dagh, mountain in Kommagene where King Antiochos set up his inscription naming Zeus Ahuramazda, Apollon Mithras Helios and others",
  },
  {
    head: "Diktynna",
    pos: "proper noun",
    gloss: "Diktynna, Cretan goddess, identified by the Cretans with Artemis",
  },
  {
    head: "Attis",
    pos: "proper noun",
    gloss: "Attis, Phrygian god, the beloved of the Great Mother; a hymn fragment to him is preserved by Hippolytos",
  },
  {
    head: "Agrippa",
    pos: "proper noun",
    gloss: "Agrippa, Roman statesman, founder of the Pantheon in Rome",
  },
  {
    head: "Antisthenes",
    pos: "proper noun",
    gloss: "Antisthenes, Greek philosopher, follower of Sokrates; Usener says he had scented τὸ πᾶν (‘the all’) in the god Pan",
  },
  {
    head: "Horatius",
    pos: "proper noun",
    gloss: "Horatius, in Usener the Roman poet Horace, cited for the word mūto and for the Carmen saeculare",
  },
  {
    head: "Varuṇa",
    pos: "proper noun",
    gloss: "Varuṇa, Indian (Vedic) god of heaven; Usener sets him against the Greek Uranos",
  },
  {
    head: "Eleusinier",
    pos: "proper noun",
    gloss: "the Eleusinians, people of Eleusis, who call the great goddess Demeter",
  },
  {
    head: "Fortuna",
    pos: "proper noun",
    gloss: "Fortuna, the Roman goddess of fortune and luck, matched with the Greek Tyche; in Usener, named among the imperial coin deities (Fortuna Aug.), for a single occasion as Fortuna redux for a safe return, and as the goddess of luck who in the imperial age leans toward monotheism",
  },
  {
    head: "Xenophanes",
    pos: "proper noun",
    gloss: "Xenophanes of Kolophon, Greek poet and philosopher; in Usener, the first to break with polytheism and demand a single deity",
  },
  {
    head: "Keraunos",
    pos: "proper noun",
    gloss: "Greek κεραυνός, the thunderbolt; in Usener, worshipped by the Macedonians as a god in itself, without visible link to Zeus, as shown by its use as a surname of Seleukos III and of a Ptolemaios and by the cults of Seleukeia in Pieria and Diokaisareia in Kilikia",
  },
  {
    head: "Pantheos",
    pos: "proper noun",
    gloss: "Greek ‘all-god’; in Usener, the idea of ‘all gods’ condensed into one ‘all-god’, though the Greek month names Pantheon and Pantheios presuppose only a festival of all gods, not a god Pantheos",
  },
  {
    head: "Salus",
    pos: "proper noun",
    gloss: "Salus, the Roman goddess of health, safety and welfare; in Usener, one of the imperial blessings honoured on the coins (Salus Aug.)",
  },
  {
    head: "Apotropaios",
    pos: "proper noun",
    gloss: "Greek ‘averter of evil’, epithet of Apollon; in Usener, a Dodona oracle bids the Athenians sacrifice a bull to Apollon Apotropaios, and the cry ‘Apollon apotropaie’ (‘help, god’) was common",
  },
  {
    head: "Sārameyas",
    pos: "proper noun",
    gloss: "Sanskrit Sārameya, son of Saramā, the bitch of the gods; in Usener, the Indian counterpart that matches Greek Hermeias most exactly in sound, yet is almost without substance even in the Rigveda",
  },
  {
    head: "Aithiker",
    pos: "proper noun",
    gloss: "the Aithikes, a rough mountain people of northern Greece; in Usener, named with the Dryopes and Athamanes as tribes that remained in a primitive state until the fifth century BC",
  },
  {
    head: "ialemos",
    pos: "noun",
    gloss: "Greek ialemos, a lament or dirge; in Usener, named like the paian after the god invoked in its refrain",
  },
  {
    head: "Kadmos",
    pos: "proper noun",
    gloss: "Kadmos (Cadmus), the legendary founder of Thebes in Boiotia; ‘Kadmos’ city’ is Thebes",
  },
  {
    head: "Nikator",
    pos: "proper noun",
    gloss: "Greek ‘Victor’, surname of Seleukos I, who as founder of Seleukeia in Pieria established the cult of the thunderbolt Keraunos there",
  },
  {
    head: "Kapaneus",
    pos: "proper noun",
    gloss: "Kapaneus, one of the Seven against Thebes; in Usener, struck by lightning, he alone was set apart from the common pyre of the fallen heroes in Euripides",
  },
  {
    head: "Menippos",
    pos: "proper noun",
    gloss: "Menippos of Gadara, Cynic satirist, model of Varro’s satires; in Usener, the idea of three hundred beheaded Jupiters in a Varronian satura was taken from him",
  },
  {
    head: "Euryale",
    pos: "proper noun",
    gloss: "Euryalus, the young companion of Nisus in Vergil’s Aeneid (Euryale is the vocative); Nisus asks him whether the gods put their ardour into men’s minds or whether each man’s fierce desire becomes his god",
  },
  {
    head: "Tydiden",
    pos: "proper noun",
    gloss: "the son of Tydeus, that is Diomedes (Greek Tydeides); in Usener, Hektor boasts he will never yield before the Tydiden",
  },
  {
    head: "Polyneikes",
    pos: "proper noun",
    gloss: "Polyneikes, son of Oidipous and brother of Eteokles; in Usener, he and Eteokles fell, according to Aischylos, ‘possessed by a god’ (daimonontes) in blind folly",
  },
  {
    head: "Theognis",
    pos: "proper noun",
    gloss: "Theognis of Megara, Greek elegiac poet; in Usener, cited for the thought that a daimon falls to a man at birth, which was already complete in the time of the Orphics, Theognis and Pindaros",
  },
  {
    head: "Andronicus",
    pos: "proper noun",
    gloss: "in Usener, Livius Andronicus, the earliest Roman poet, from whom he runs the line of early Latin literature to Ennius and Catullus",
  },
  {
    head: "Hesus",
    pos: "proper noun",
    gloss: "Hesus (Esus), a Celtic god; in Usener, named with Teutates and Taranis as one of the personal gods of the Celts",
  },
  {
    head: "Thrinakia",
    pos: "proper noun",
    gloss: "Thrinakia, the island where Helios keeps his herd of cattle in the Odyssey",
  },
  {
    head: "Chaleion",
    pos: "proper noun",
    gloss: "Chaleion, a city of the Lokrians; in Usener, one of the places, with Oiantheia, where the month name Apellaios is found",
  },
  {
    head: "Apulu",
    pos: "proper noun",
    gloss: "Etruscan name of Apollon, more commonly Aplu (also Aplun); in Usener, formed like the Thessalian Ἄπλουν from a Greek Ἄπ(ο)λων",
  },
  {
    head: "Apuli",
    pos: "proper noun",
    gloss: "the Apuli, the people of Apulia in south-eastern Italy; in Usener, Apulia and Apuli were names used by the first Greek settlers in the Messapian land, a use of the god’s name",
  },
  {
    head: "Patroos",
    pos: "proper noun",
    gloss: "Greek ‘of the fathers’, epithet of Apollon; in Usener, the temple of Apollon Patroos stood at the market of Athens, and before it the statue of Apollon Alexikakos by Kalamis",
  },
  {
    head: "Gaia",
    pos: "proper noun",
    gloss: "Gaia (Ge), the Greek goddess Earth, also the ordinary Greek word for ‘earth’; in Usener, art shows her begging for rain without rising above the girdle",
  },
  {
    head: "Mutunus",
    pos: "proper noun",
    gloss: "Mutunus or Mutinus, Roman protective god of male generative power, joined with Tutanus as Mutinus Tutinus; in Usener, brides sat on his lap to win fertility",
  },
  {
    head: "Mytilene",
    pos: "proper noun",
    gloss: "Mytilene, the chief city of the island of Lesbos; in Usener, named after Mytōn, a son of Poseidon, as Lesbian tradition told",
  },
  {
    head: "Anauros",
    pos: "proper noun",
    gloss: "the Anauros, a river of Thessaly, which Iason crossed carrying Hera disguised as an old woman",
  },
  {
    head: "Tiphys",
    pos: "proper noun",
    gloss: "Tiphys, the helmsman of the Argo; in Usener, a figure of Bithynian belief (there Tibios) feared as an alp (nightmare demon)",
  },
  {
    head: "Therapnai",
    pos: "proper noun",
    gloss: "Therapnai (Therapne), a place in Lakedaimon near Sparta; in Usener, near it lay the Phoibaion, a sanctuary where sacrifice was made to Enyalios, formerly Theritas, not to Apollon",
  },
  {
    head: "Panathenäen",
    pos: "proper noun",
    gloss: "the Panathenaia, the great festival of Athena at Athens",
  },
  {
    head: "Tibur",
    pos: "proper noun",
    gloss: "Tibur (modern Tivoli), a town of Latium; in Usener, an inscription from Tibur (CIL XIV 3565) honours Priapos as all-powerful",
  },
  {
    head: "Ahuramazda",
    pos: "proper noun",
    gloss: "Ahuramazda, the supreme god of the Persians; in Usener, King Antiochos of Kommagene’s inscription from the Nemrud-Dagh joins Zeus with Ahuramazda",
  },
  {
    head: "Enyo",
    pos: "proper noun",
    gloss: "Enyo, Greek goddess of war, equated with the Roman Bellona; in Usener, one of the names under which the one goddess is worshipped, in the passage in which she names herself queen Isis",
  },
  {
    head: "Ausonius",
    pos: "proper noun",
    gloss: "Ausonius, Latin poet of the fourth century AD, from Bordeaux; in Usener, his epigram (30) treats Dionysos, like Helios in Nonnos and Attis in a hymn fragment, as the all-embracing deity whose other names are local designations",
  },
  {
    head: "Altis",
    pos: "proper noun",
    gloss: "the Altis, the sacred grove of Zeus at Olympia; in Usener, it had ‘altars of all gods’ according to Pausanias",
  },
  {
    head: "Clodius",
    pos: "proper noun",
    gloss: "Publius Clodius, son of Marcus, Roman moneyer whose gold coins of 38 BC, in Usener, show a god with the attributes of Zeus, Helios, Hermes, Ares, Nike and Tyche",
  },
  {
    head: "Puteoli",
    pos: "proper noun",
    gloss: "Puteoli (modern Pozzuoli), a port city on the Bay of Naples; in Usener, a dedication from Puteoli names a signum pantheum",
  },
  {
    head: "Onomakritos",
    pos: "proper noun",
    gloss: "Onomakritos, Athenian oracle-collector and religious poet of the later sixth century BC, linked with Orphic mysticism; in Usener, the mysticism of Onomakritos and his circle could renew whole cults",
  },
  {
    head: "Niken",
    pos: "noun",
    gloss: "the Nikai (Niken), plural of Nike, the Greek goddess of victory; in Usener, a multitude of Nikai on the balustrade of the Athenian Nike temple",
  },
  {
    head: "Eiresione",
    pos: "proper noun",
    gloss: "Greek: the eiresione, an olive branch bound with white and purple woollen threads and hung with fruits and cups of honey, oil and wine, carried in procession at Athens in the month Pyanopsion (a harvest festival) and set up at the entrance of the Apollo temple and at the houses; the song sung with it addresses it as a person (‘Eiresione comes’)",
  },
  {
    head: "Nemesianus",
    pos: "proper noun",
    gloss: "Roman poet of the late third century AD, author of the Eclogues and the Cynegetica (a hunting poem); cited in Usener for soles ‘suns’ used with a number for days (ecl. 2, 25)",
  },
  {
    head: "Menander",
    pos: "proper noun",
    gloss: "Menander, Athenian poet of the New Comedy (c. 342–290 BC); cited in Usener for sayings on the daimon that attends each man and on gods as personified things",
  },
  {
    head: "Poseidonios",
    pos: "proper noun",
    gloss: "Poseidonios, Greek Stoic philosopher and historian (c. 135–51 BC); Strabon reports his account of the Celtic peoples ‘after Poseidonios’",
  },
  {
    head: "Mutinus",
    pos: "proper noun",
    gloss: "Roman protective god of the fascinum (the emblem of male power), also called Mutunus; later joined in one concept with Tutanus as Mutinus Tutinus; brides sat on his lap to obtain fertility",
  },
  {
    head: "Fulgerator",
    pos: "proper noun",
    gloss: "Latin: ‘lightning-sender’ (from fulgur ‘lightning’), epithet of Iuppiter; Augustus dedicated a temple to Iuppiter Fulgerator at the approach to the Capitol in 22 BC and gave the god a bell as the attribute of a guardian of Iuppiter Capitolinus",
  },
  {
    head: "Tutānus",
    pos: "proper noun",
    gloss: "Roman protective god, also Tutinus; in Usener joined with Mutinus (Mutinus Tutinus) to bring out the protection given by the fascinum",
  },
  {
    head: "Runcinator",
    pos: "proper noun",
    gloss: "Roman god of weeding (from Latin runcare ‘to weed’), named in Usener beside Occator as a god who makes the harrowing or the weeding out of weeds prosper",
  },
  {
    head: "Auerruncus",
    pos: "proper noun",
    gloss: "Roman god who averts misfortune; Varro derives the name from auertere ‘to turn away’ and says he is the god to whom people pray to avert dangers",
  },
  {
    head: "Alastor",
    pos: "proper noun",
    gloss: "Greek Alastor, avenging spirit; in Usener a daimon ‘whose calling is not to forget’, named with the avenging Erinys",
  },
  {
    head: "Teiresias",
    pos: "proper noun",
    gloss: "Teiresias, the blind seer of Thebes; in Euripides’ Phoinissai (888) he declares the descendants of Oidipus unfit to rule, as possessed by a daimon",
  },
  {
    head: "Ate",
    pos: "proper noun",
    gloss: "Ate (Ἄτη), the Greek personified Delusion or Ruin; Homer gives this shadowy abstract figure flesh and blood in Iliad 19, 91 ff. and 126 ff",
  },
  {
    head: "Lygdamus",
    pos: "proper noun",
    gloss: "Lygdamus, Roman elegiac poet whose poems stand in the collection of Tibullus (book 3); cited in Usener for a wife’s own Venus (6, 47)",
  },
  {
    head: "Polyphron",
    pos: "proper noun",
    gloss: "Polyphron, uncle of Alexander, tyrant of Pherai in Thessaly; Alexander killed him with a lance, which he afterwards dedicated in a temple and worshipped under the name Tychon",
  },
  {
    head: "Christophoros",
    pos: "proper noun",
    gloss: "Christian saint, Saint Christopher (‘Christ-bearer’), who in legend carried the child Jesus across a river by night",
  },
  {
    head: "Argo",
    pos: "proper noun",
    gloss: "the Argo, the ship of Iason and the Argonauts; its steersman was Tiphys",
  },
  {
    head: "Artagnes",
    pos: "proper noun",
    gloss: "Iranian god, equated in the inscription of King Antiochos of Kommagene at Nemrud Dagh with Herakles and Ares",
  },
  {
    head: "Bellona",
    pos: "proper noun",
    gloss: "Bellona, the Roman goddess of war, given in Usener as the Latin counterpart of the Greek Enyo",
  },
  {
    head: "Phoibaion",
    pos: "proper noun",
    gloss: "the Phoibaion, a sanctuary near Therapnai in Lakedaimon that bore this name although sacrifice was made there not to Apollon but to Enyalios, formerly Theritas",
  },
  {
    head: "Bulis",
    pos: "proper noun",
    gloss: "Bulis, a town in Phokis, where ‘the greatest’ (Μέγιστος) god was worshipped without further name",
  },
  {
    head: "Tegea",
    pos: "proper noun",
    gloss: "Tegea, a city of Arkadia in the Peloponnese; W. Vischer found there a marble block combining six herms with the inscription ‘to all gods’",
  },
  {
    head: "Lamia",
    pos: "proper noun",
    gloss: "Lamia, a town in Thessaly (properly in Malis, above the Malian Gulf), one of the places where the month name Ἀπελλαῖος is found; there the Greeks besieged Antipater in the Lamian War (323–322 BC)",
  },
  {
    head: "Tamassos",
    pos: "proper noun",
    gloss: "Tamassos, a city on Cyprus; an inscription there in the local script has a dedication to Ἀπείλων (Apollon)",
  },
  {
    head: "Messana",
    pos: "proper noun",
    gloss: "Messana (Messina), city in Sicily; the Mamertine inscription found there (Ἀππελλουνηι σακορο) gives the Oscan form Appellun",
  },
  {
    head: "Aplun",
    pos: "proper noun",
    gloss: "Etruscan form of the name Apollon (Apulu, more commonly Aplu, also Aplun with the ending kept)",
  },
  {
    head: "Appellun",
    pos: "proper noun",
    gloss: "Oscan form of the name Apollon, attested by the Mamertine inscription of Messana; Usener takes it to show that the Oscans got the name from the coastal Greeks with doubled p",
  },
  {
    head: "Kalamis",
    pos: "proper noun",
    gloss: "Kalamis, Greek sculptor of the fifth century BC; in Usener the maker of the statue of Apollon Alexikakos at Athens",
  },
  {
    head: "Persius",
    pos: "proper noun",
    gloss: "Persius, Roman satirist of the first century AD; cited in Usener for the di depellentes (5, 167) and for soles ‘suns’ (5, 41)",
  },
  {
    head: "Hermeias",
    pos: "proper noun",
    gloss: "Greek form of the name Hermes; in Usener it seems to correspond in sound exactly to the Indian Sārameyas, son of Saramā",
  },
  {
    head: "Soman",
    pos: "proper noun",
    gloss: "Vedic by-form of the name of the god Soma, which in Usener allows a certain connection with the Greek Ὑμήν (Hymen)",
  },
  {
    head: "Lucilius",
    pos: "proper noun",
    gloss: "Lucilius, Roman satirist (second century BC); he and Horace kept the old word mutto or muto, the emblem of male power",
  },
  {
    head: "Roccapia",
    pos: "proper noun",
    gloss: "Roccapia, a village in the Abruzzi (Italy) where, in Usener’s account, a harvest custom with a straw man is still kept",
  },
  {
    head: "Wuotan",
    pos: "proper noun",
    gloss: "Wuotan, the Germanic god (Old Norse Odinn), named in Usener among the personal gods of the Germans beside Donar and Zio",
  },
  {
    head: "Dagh",
    pos: "proper noun",
    gloss: "Turkish dağ ‘mountain’, as in Nemrud Dagh, the mountain in Kommagene (south-eastern Asia Minor) with the inscription of King Antiochos",
  },
  {
    head: "Panthea",
    pos: "proper noun",
    gloss: "In Usener, Latin feminine of Pantheus, the ‘all-goddess’ meant to unite all gods (CIL VIII 9018); elsewhere a Greek woman’s name, e.g. Pantheia in Xenophon’s Cyropaedia",
  },
  // Usener §§15–20: Latin and other non-German words
  {
    head: "natalis",
    pos: "noun",
    gloss: "Latin: ‘of birth’, as a noun ‘birthday’; for Usener Natalis, the god of the birthday, grew out of the chief feast of the Genius",
  },
  {
    head: "pellere",
    pos: "verb",
    gloss: "Latin: to push, drive away, drive off",
  },
  {
    head: "occidere",
    pos: "verb",
    gloss: "Latin: to fall, set (of the sun), die; used of the sun in soles occidere",
  },
  {
    head: "quă",
    pos: "adverb",
    gloss: "Latin: a form of quam (‘as’) in quă-seí, which becomes quási",
  },
  {
    head: "dier",
    pos: "word root",
    gloss: "Latin dine: di (‘gods’) with the question particle -ne, in Vergil’s dine hunc ardorem mentibus addunt (Aen. 9, 184), ‘do the gods put this ardour into minds?’",
  },
  {
    head: "fingebant",
    pos: "verb",
    gloss: "Latin: they shaped, imagined (imperfect of fingere); fingebant simul credebantque: ‘they imagined and believed at once’",
  },
  {
    head: "genio",
    pos: "noun",
    gloss: "Latin: dative or ablative of genius, the guardian spirit of a man; genio indulgere means ‘to indulge oneself, to treat oneself well’",
  },
  {
    head: "aeternus",
    pos: "adjective",
    gloss: "Latin: eternal (dative Aeterno)",
  },
  {
    head: "imperator",
    pos: "noun",
    gloss: "Latin: commander, emperor (genitive imperatoris)",
  },
  {
    head: "trecenti",
    pos: "numeral",
    gloss: "Latin: three hundred; trecenti Ioues sine capitibus, ‘three hundred Jupiters without heads’",
  },
  {
    head: "bidental",
    pos: "noun",
    gloss: "Latin: a spot struck by lightning, enclosed and consecrated",
  },
  {
    head: "fascinum",
    pos: "noun",
    gloss: "Latin: the phallus, or a phallic amulet, as protection against the evil eye; for Usener its protective power is deified in Mutinus Tutinus",
  },
  {
    head: "mutto",
    pos: "noun",
    gloss: "Latin: an old word for the male member, found in Lucilius and Horace (derivative mutonium, amulet)",
  },
  {
    head: "Fáu",
    pos: "word root",
    gloss: "Latin stem fau- (in fauonius); the accented form Fáu-ōnus is reconstructed, with Greek Φάων as the counterpart",
  },
  {
    head: "hînaht",
    pos: "adverb",
    gloss: "Middle High German hînaht, ‘tonight’ (modern heinacht, heint), from hia naht",
  },
  {
    head: "tágu",
    pos: "noun",
    gloss: "Old German instrumental of ‘day’, in hiu tágu, the original of Old High German hiutu, modern heute",
  },
  {
    head: "jâru",
    pos: "noun",
    gloss: "Old German instrumental of ‘year’, in hiu jâru, the original of Old High German hiuro, modern heuer",
  },
  {
    head: "ros",
    pos: "noun",
    gloss: "Middle High German ros, ‘horse’ (modern Ross), the noblest word of its group of horse names",
  },
  {
    head: "Pax",
    pos: "proper noun",
    gloss: "Latin: peace; personified as a goddess, Pax (aeterna) among the blessings of the emperor’s rule",
  },
  {
    head: "Iustitia",
    pos: "proper noun",
    gloss: "Latin: justice; one of the personified imperial virtues",
  },
  {
    head: "Magnificentia",
    pos: "proper noun",
    gloss: "Latin: magnificence; one of the personified imperial virtues",
  },
  {
    head: "Securitas",
    pos: "proper noun",
    gloss: "Latin: security, freedom from care; personified as a goddess",
  },
  {
    head: "Aeternitati",
    pos: "proper noun",
    gloss: "Latin: to Eternity (dative of Aeternitas), in the dedication ‘Aeternitati’",
  },
  {
    head: "Augustae",
    pos: "proper noun",
    gloss: "Latin: of the empress (genitive or dative of Augusta), as in Pudicitia Augustae",
  },
  {
    head: "principis",
    pos: "noun",
    gloss: "Latin: of the princeps, the emperor (genitive of princeps)",
  },
  {
    head: "signum",
    pos: "noun",
    gloss: "Latin: sign, image, statue; signum pantheum is an all-god image",
  },
  {
    head: "puteal",
    pos: "noun",
    gloss: "Latin: well-curb; the enclosure round a place struck by lightning",
  },
  {
    head: "Traiectus",
    pos: "noun",
    gloss: "Latin: crossing; Traiectus Aug., the emperor’s sea voyage",
  },
  {
    head: "ardorem",
    pos: "noun",
    gloss: "Latin: ardour, passion (accusative of ardor), in Vergil’s dine hunc ardorem mentibus addunt",
  },
  {
    head: "redir",
    pos: "verb",
    gloss: "Latin: redire, to go back, return",
  },
  {
    head: "simul",
    pos: "adverb",
    gloss: "Latin: at the same time, together",
  },
  {
    head: "liquidae",
    pos: "adjective",
    gloss: "Latin: liquid, fluid; the liquidae are the consonants l and r",
  },
  {
    head: "quási",
    pos: "conjunction",
    gloss: "Latin: quasi, as if, as it were",
  },
  {
    head: "mūto",
    pos: "noun",
    gloss: "Latin: mūto or mutto, an old word preserved in Lucilius and Horatius, from which mut(t)onium ‘amulet’ derives; the god Mutinus is named from it",
  },
  {
    head: "ōnus",
    pos: "noun",
    gloss: "Latin ending -ōnus, as in Fau-ōnus",
  },
  {
    head: "su",
    pos: "word root",
    gloss: "Indo-European root su, ‘to beget’; Usener derives Hymen and Soma(n), the ‘begetter’, from it, of the same stem as Greek υἱός and German sohn ‘son’",
  },
  {
    head: "dyu",
    pos: "word root",
    gloss: "Indo-European root dyu, from which Zeus and related names derive; in Indian it is still a living word",
  },
  {
    head: "varpũ",
    pos: "noun",
    gloss: "Lithuanian: in the name Krumìnė pradżũ varpũ, which Usener renders as the bush-woman of the first sheaf",
  },
  {
    head: "hôdigo",
    pos: "adverb",
    gloss: "Old Saxon: today, from hiu tágu; the same word as Old High German hiutu and modern German heute",
  },
  {
    head: "hiuro",
    pos: "adverb",
    gloss: "Old High German: this year, from hiu jâru; modern German heuer",
  },
  {
    head: "pferit",
    pos: "noun",
    gloss: "Middle High German: horse, from medieval Latin parafredus; modern German Pferd",
  },
  {
    head: "kypr",
    pos: "adjective",
    gloss: "Cypriot (dialect), as in Cypriot αἶλος for common Greek ἄλλος",
  },
  {
    head: "kalathos",
    pos: "noun",
    gloss: "Greek: basket; the basket-shaped headdress of Serapis",
  },
  {
    head: "Tropaion",
    pos: "noun",
    gloss: "Greek: trophy, the monument of a victory, set up on the battlefield",
  },
  {
    head: "conseruator",
    pos: "noun",
    gloss: "Latin: preserver, saviour (conservator), as in Iuppiter conseruator Augusti",
  },
  {
    head: "Aduentus",
    pos: "noun",
    gloss: "Latin: arrival (adventus); on imperial coins Aduentus Aug., the emperor’s arrival, beside Profectio ‘departure’ and Reditus ‘return’",
  },
  {
    head: "Clementia",
    pos: "noun",
    gloss: "Latin: clemency, mildness; one of the imperial qualities honoured on the coinage",
  },
  {
    head: "Munificentia",
    pos: "noun",
    gloss: "Latin: munificence, generosity; one of the imperial qualities honoured on the coinage",
  },
  {
    head: "Hilaritas",
    pos: "noun",
    gloss: "Latin: cheerfulness, good humour; the emperor’s good mood honoured on the coinage",
  },
  {
    head: "Abundantia",
    pos: "noun",
    gloss: "Latin: abundance, plenty; one of the imperial blessings honoured on the coinage",
  },
  {
    head: "pantheum",
    pos: "adjective",
    gloss: "Latin: of all the gods (neuter of pantheus); signum pantheum is a figure that unites the attributes of many gods, as on a dedication from Puteoli",
  },
  {
    head: "properare",
    pos: "verb",
    gloss: "Latin: to hasten (properent, ‘they hasten’, said of Vergil’s soles hiberni)",
  },
  {
    head: "possum",
    pos: "verb",
    gloss: "Latin: to be able, can (possunt, ‘they can’)",
  },
  {
    head: "mens",
    pos: "noun",
    gloss: "Latin: mind, intellect, spirit (mentibus, ‘in the minds’)",
  },
  {
    head: "elogium",
    pos: "noun",
    gloss: "Latin: short inscription, epitaph; Usener sets it beside Greek ἐλεγεῖον as an example of e shifting to o beside l and r",
  },
  {
    head: "salio",
    pos: "verb",
    gloss: "Latin: I leap (salire), which Usener sets beside Greek ἅλλομαι",
  },
  {
    head: "Mile",
    pos: "noun",
    gloss: "Latin miles, ‘soldier’, in the title of Plautus’ comedy Miles gloriosus, ‘the braggart soldier’",
  },
  {
    head: "saeculare",
    pos: "adjective",
    gloss: "Latin: of the age (neuter of saecularis); Horace’s carmen saeculare is his hymn for the Secular Games",
  },
  {
    head: "hiutu",
    pos: "adverb",
    gloss: "Old High German: today (modern heute), which Usener derives from an earlier hiu tagu",
  },
  {
    head: "hros",
    pos: "noun",
    gloss: "Old High German: horse (Middle High German ros, modern Ross)",
  },
  {
    head: "dyāus",
    pos: "noun",
    gloss: "Sanskrit: sky, day, and also the god Dyaus (sky-father)",
  },
  {
    head: "sunus",
    pos: "noun",
    gloss: "Gothic: son, which Usener sets beside Greek υἱός and German Sohn as from the root su",
  },
  {
    head: "sūryāsūktam",
    pos: "proper noun",
    gloss: "Sanskrit: the Sūryā hymn of the Rigveda, from which the Indians take the consecrating verses for the acts of marriage; it tells how the god Soma brought Sūryā home",
  },
  {
    head: "ian.",
    pos: "abbreviation",
    gloss: "abbreviation of Latin Ianuarias, ‘of January’, in the date VIII kal. ian. (25 December)",
  },
  {
    head: "redux",
    pos: "adjective",
    gloss: "Latin: bringing back, returning (Fortuna redux, Neptunus redux of the emperor, for a happy return home)",
  },
  {
    head: "seín",
    pos: "conjunction",
    gloss: "Old Latin seí, the older form of sī ‘if’ (as in quàm seí, which became quási)",
  },
  {
    head: "femina",
    pos: "noun",
    gloss: "Latin: woman, female (in the Nemesianus line, of a female hound)",
  },
  {
    head: "Profectio",
    pos: "noun",
    gloss: "Latin: setting out, departure (for the journey: Profectio Aug.)",
  },
  {
    head: "Reditus",
    pos: "noun",
    gloss: "Latin: return, coming home (Reditus Aug.)",
  },
  {
    head: "fulguritum",
    pos: "noun",
    gloss: "Latin: a place struck by lightning, which counted as sacred (also bidental, puteal)",
  },
  {
    head: "satura",
    pos: "noun",
    gloss: "Latin: satire, a mixed poem; Usener cites a Varronian satura on three hundred headless Iuppiters",
  },
  {
    head: "trini",
    pos: "numeral",
    gloss: "Latin: three each, three (trini soles ‘three suns’, i.e. three days)",
  },
  {
    head: "comes",
    pos: "noun",
    gloss: "Latin: companion, attendant (Sol Inuictus comes Augusti)",
  },
  {
    head: "Indulgentia",
    pos: "noun",
    gloss: "Latin: kindness, indulgence, a quality of the emperor honoured as a personified concept",
  },
  {
    head: "Laetitia",
    pos: "noun",
    gloss: "Latin: joy, gladness (the good humour of the emperor, honoured as a personified concept)",
  },
  {
    head: "pereo",
    pos: "verb",
    gloss: "Latin: to perish, pass away (perfect perierunt)",
  },
  {
    head: "addo",
    pos: "verb",
    gloss: "Latin: to add, to put to (addunt ‘they add’)",
  },
  {
    head: "ho",
    pos: "word root",
    gloss: "Latin ho-, the first part of hodie ‘today’ (from hod-die; hòd-díe becomes ho-díe and then hódie)",
  },
  {
    head: "sĭquidem",
    pos: "conjunction",
    gloss: "Latin: if indeed, since (from seì quídem, with the first vowel shortened)",
  },
  {
    head: "hĭquidem",
    pos: "adverb",
    gloss: "Latin: this indeed (from hic quidem, with the first vowel shortened, in Plautus)",
  },
  {
    head: "gloriosus",
    pos: "adjective",
    gloss: "Latin: boastful, glorious (Plautus’ Miles gloriosus, the ‘Braggart Soldier’)",
  },
  {
    head: "diuus",
    pos: "adjective",
    gloss: "Latin: divine; as a noun a god or deified person (dative diuo)",
  },
  {
    head: "numen",
    pos: "noun",
    gloss: "Latin: divine will, divine power, a god (genitive numinis)",
  },
  {
    head: "hiuto",
    pos: "adverb",
    gloss: "Old High German: today (hiutu or hiuto, later hiute, modern heute), from original hiu tágu",
  },
  {
    head: "varanas",
    pos: "noun",
    gloss: "reconstructed original form, ‘the (that which) encompasses’, behind the god-name Uranos (and Varuṇa), before it became a god-concept",
  },
  {
    head: "Rhetra",
    pos: "noun",
    gloss: "Greek ῥήτρα: ordinance, law; in Usener the law inscription of the Eleans",
  },
  {
    head: "Daimonion",
    pos: "noun",
    gloss: "Greek δαιμόνιον: divine thing, spirit; the daimonion of Sokrates is his inner warning voice, which only ever dissuaded him",
  },
  {
    head: "Pelop",
    pos: "abbreviation",
    gloss: "Pelop.: Plutarch’s Life of Pelopidas, cited by chapter",
  },
  // Usener §§15–20: German words, abbreviations and scholars
  {
    head: "Einzelerscheinung",
    pos: "noun",
    gloss: "single phenomenon, individual manifestation",
  },
  {
    head: "Sonderbezeichnung",
    pos: "noun",
    gloss: "special designation, a separate name for a particular thing",
  },
  {
    head: "götterlos",
    pos: "adjective",
    gloss: "godless, without gods",
  },
  {
    head: "Korndämon",
    pos: "noun",
    gloss: "grain demon, the spirit imagined to live in the last sheaf",
  },
  {
    head: "vorausliegen",
    pos: "verb",
    gloss: "to lie ahead, to precede (in time or logic)",
  },
  {
    head: "dächsin",
    pos: "noun",
    gloss: "female badger (sow badger)",
  },
  {
    head: "begriffswelt",
    pos: "noun",
    gloss: "world of concepts, the whole realm of human ideas",
  },
  {
    head: "Hochzeitslied",
    pos: "noun",
    gloss: "wedding song (the Greek hymenaios)",
  },
  {
    head: "Endziel",
    pos: "noun",
    gloss: "final goal, ultimate aim",
  },
  {
    head: "tiefliegend",
    pos: "adjective",
    gloss: "deep-lying, deeply rooted",
  },
  {
    head: "Völkertrennung",
    pos: "noun",
    gloss: "separation of the peoples (after the Tower of Babel)",
  },
  {
    head: "herabgleien",
    pos: "verb",
    gloss: "to slide down, glide down (herabgleite: ‘slides down’)",
  },
  {
    head: "machtfüll",
    pos: "noun",
    gloss: "fullness of power (machtfülle)",
  },
  {
    head: "allsammt",
    pos: "adverb",
    gloss: "all together, one and all",
  },
  {
    head: "überhand",
    pos: "adverb",
    gloss: "überhand nehmen: to gain the upper hand, to spread",
  },
  {
    head: "unhellenisch",
    pos: "adjective",
    gloss: "un-Greek, non-Hellenic",
  },
  {
    head: "machtkreis",
    pos: "noun",
    gloss: "sphere of power, domain of a god",
  },
  {
    head: "landleut",
    pos: "noun",
    gloss: "country people, the rural folk (landleuten, dative plural)",
  },
  {
    head: "aufpflanzen",
    pos: "verb",
    gloss: "to set up, plant (upright)",
  },
  {
    head: "Erntelied",
    pos: "noun",
    gloss: "harvest song",
  },
  {
    head: "Ährenbüschel",
    pos: "noun",
    gloss: "bunch of ears of grain",
  },
  {
    head: "Hopser",
    pos: "noun",
    gloss: "hopping dance, a skipping peasant dance",
  },
  {
    head: "herunterholen",
    pos: "verb",
    gloss: "to fetch down, bring down (heruntergeholt: ‘fetched down’)",
  },
  {
    head: "einhergetragen",
    pos: "verb",
    gloss: "carried along (past participle of einhertragen, ‘to carry along in a procession’)",
  },
  {
    head: "aufstecken",
    pos: "verb",
    gloss: "to stick up, put up (aufgesteckt: ‘put up’)",
  },
  {
    head: "ungemischt",
    pos: "adjective",
    gloss: "unmixed; of wine, undiluted",
  },
  {
    head: "backtrog",
    pos: "noun",
    gloss: "baking trough, kneading trough",
  },
  {
    head: "ornamentiert",
    pos: "adjective",
    gloss: "ornamented, decorated",
  },
  {
    head: "rücklehne",
    pos: "noun",
    gloss: "back rest of a chair or throne",
  },
  {
    head: "götterglaubens",
    pos: "noun",
    gloss: "of the belief in gods (genitive of Götterglaube)",
  },
  {
    head: "beschleichen",
    pos: "verb",
    gloss: "to steal upon, come over (beschleicht: ‘steals upon’)",
  },
  {
    head: "zeitworen",
    pos: "noun",
    gloss: "verb (grammatical term; zeitwort)",
  },
  {
    head: "blutsaugend",
    pos: "adjective",
    gloss: "blood-sucking",
  },
  {
    head: "Bildungsstand",
    pos: "noun",
    gloss: "level of education",
  },
  {
    head: "berührungspunkten",
    pos: "noun",
    gloss: "points of contact (dative plural of Berührungspunkt)",
  },
  {
    head: "abmahnend",
    pos: "adjective",
    gloss: "warning against, dissuading",
  },
  {
    head: "sternglauben",
    pos: "noun",
    gloss: "belief in the stars, astrology",
  },
  {
    head: "Schlachtensieg",
    pos: "noun",
    gloss: "victory in battle (schlachtensiegs: genitive)",
  },
  {
    head: "geradeso",
    pos: "adverb",
    gloss: "just so, in exactly the same way",
  },
  {
    head: "angieng",
    pos: "verb",
    gloss: "concerned (old spelling of anging, preterite of angehen: to concern)",
  },
  {
    head: "seereis",
    pos: "noun",
    gloss: "sea voyage (seereise)",
  },
  {
    head: "augenblicksgottheiten",
    pos: "noun",
    gloss: "momentary deities, the gods of a single moment (plural of Augenblicksgottheit)",
  },
  {
    head: "mäherin",
    pos: "noun",
    gloss: "reaper (woman), as the Greek epithet Amaia is explained",
  },
  {
    head: "hineinragen",
    pos: "verb",
    gloss: "to reach into, project into",
  },
  {
    head: "geschweig",
    pos: "verb",
    gloss: "geschweigen: to say nothing of, let alone (um der Italiker zu geschweigen: ‘not to mention the Italians’)",
  },
  {
    head: "begriffskreis",
    pos: "noun",
    gloss: "circle of concepts, range of a notion",
  },
  {
    head: "Praesensform",
    pos: "noun",
    gloss: "present-tense form",
  },
  {
    head: "halbvers",
    pos: "noun",
    gloss: "half-verse, hemistich",
  },
  {
    head: "Unentschiedenheit",
    pos: "noun",
    gloss: "indecision, undecidedness",
  },
  {
    head: "geschlechtsnamen",
    pos: "noun",
    gloss: "gentile name, family name (dative singular of Geschlechtsname)",
  },
  {
    head: "feindesangriff",
    pos: "noun",
    gloss: "enemy attack",
  },
  {
    head: "proklisis",
    pos: "noun",
    gloss: "proclisis, the leaning of a word on the word that follows",
  },
  {
    head: "worttheil",
    pos: "noun",
    gloss: "part of a word, word element",
  },
  {
    head: "Zurückziehung",
    pos: "noun",
    gloss: "drawing back, retraction (of the accent)",
  },
  {
    head: "suffixvocals",
    pos: "noun",
    gloss: "of the suffix vowel (genitive of Suffixvokal)",
  },
  {
    head: "unkörperlich",
    pos: "adjective",
    gloss: "incorporeal, without a body",
  },
  {
    head: "verbalformen",
    pos: "noun",
    gloss: "verb forms",
  },
  {
    head: "Berufszweig",
    pos: "noun",
    gloss: "branch of an occupation, trade (plural berufszweige)",
  },
  {
    head: "kücker",
    pos: "noun",
    gloss: "hunter’s word for the eyes of the hare",
  },
  {
    head: "gefäng",
    pos: "noun",
    gloss: "hunter’s word for the fangs of the lynx",
  },
  {
    head: "Rosenstock",
    pos: "noun",
    gloss: "pedicle of an antler, the base from which the stag’s antlers grow",
  },
  {
    head: "Hinterlauf",
    pos: "noun",
    gloss: "hind leg of a hare or deer (plural hinterläufe)",
  },
  {
    head: "standart",
    pos: "noun",
    gloss: "hunter’s word for the tail of fox, wolf and dog (standarte)",
  },
  {
    head: "bärzeit",
    pos: "noun",
    gloss: "rutting season of the bear",
  },
  {
    head: "welfen",
    pos: "verb",
    gloss: "hunter’s word for the bringing forth of young by the she-wolf and the bitch",
  },
  {
    head: "waidmannssprach",
    pos: "noun",
    gloss: "huntsman’s language, the special vocabulary of hunters (waidmannssprache)",
  },
  {
    head: "brummelochs",
    pos: "noun",
    gloss: "dialect word for the bull, used in central Germany",
  },
  {
    head: "pferdewesen",
    pos: "noun",
    gloss: "horse-creature, a being of the horse kind",
  },
  {
    head: "mutterschwein",
    pos: "noun",
    gloss: "brood sow, the female domestic pig",
  },
  {
    head: "lûppe",
    pos: "noun",
    gloss: "variant form of luppe, a hunter’s word for the female hound (the Silesian form is lupe)",
  },
  {
    head: "ohrlappen",
    pos: "noun",
    gloss: "ear lobes, flaps of the ear",
  },
  {
    head: "Schulbildung",
    pos: "noun",
    gloss: "schooling, school education",
  },
  {
    head: "artbegriffs",
    pos: "noun",
    gloss: "of the species concept (genitive of Artbegriff)",
  },
  {
    head: "zatze",
    pos: "noun",
    gloss: "hunter’s word for the female hound, listed with luppe, tache and zaupe",
  },
  {
    head: "mitforsch",
    pos: "noun",
    gloss: "fellow researcher (mitforscher)",
  },
  {
    head: "gattungsbegriffen",
    pos: "noun",
    gloss: "generic concepts, class concepts (dative plural of Gattungsbegriff)",
  },
  {
    head: "inhaltreicher",
    pos: "adjective",
    gloss: "rich in content, full of substance (inflected form of inhaltreich)",
  },
  {
    head: "perikopen",
    pos: "noun",
    gloss: "pericopes, passages taken from a text for reading or recitation",
  },
  {
    head: "hinüberfahren",
    pos: "verb",
    gloss: "to cross over, convey across (to the other side)",
  },
  {
    head: "leukadisch",
    pos: "adjective",
    gloss: "of Leukas, Leukadian; the Leukadian rock is the cliff from which Sappho is said to have leapt",
  },
  {
    head: "lebensnerv",
    pos: "noun",
    gloss: "vital nerve, the vital core of something",
  },
  {
    head: "Windischmann",
    pos: "proper noun",
    gloss: "scholar cited as having already connected Vedic Soman with Greek Hymen",
  },
  {
    head: "jochung",
    pos: "noun",
    gloss: "yoking, joining (as of the marriage), a title of Hera as Zygia",
  },
  {
    head: "goldgeschmückt",
    pos: "adjective",
    gloss: "adorned with gold",
  },
  {
    head: "lichtcultus",
    pos: "noun",
    gloss: "cult of light, worship of the rising sun with song and dance",
  },
  {
    head: "erhabner",
    pos: "adjective",
    gloss: "more exalted, loftier (erhaben)",
  },
  {
    head: "geheimcult",
    pos: "noun",
    gloss: "secret cult, mystery cult (geheimculten: dative plural)",
  },
  {
    head: "aufschwingen",
    pos: "verb",
    gloss: "to soar up, rise (aufschwingt: ‘soars up’)",
  },
  {
    head: "Glaubensmischung",
    pos: "noun",
    gloss: "mixing of beliefs, religious syncretism",
  },
  {
    head: "reichsgott",
    pos: "noun",
    gloss: "imperial god, the god of the empire",
  },
  {
    head: "Einheitsgottheit",
    pos: "noun",
    gloss: "single deity, the one god in whom all gods are united",
  },
  {
    head: "Einheitsform",
    pos: "noun",
    gloss: "singular form, the singular (as opposed to the plural form)",
  },
  {
    head: "cultusbegriff",
    pos: "noun",
    gloss: "concept of a cult, the notion under which a cult is practised",
  },
  {
    head: "Bocksfuss",
    pos: "noun",
    gloss: "goat-foot, i.e. the goat-footed one (said of Pan)",
  },
  {
    head: "gestautes",
    pos: "adjective",
    gloss: "dammed up (gestautes Wasser: dammed-up water)",
  },
  {
    head: "Wvischer",
    pos: "proper noun",
    gloss: "W. Vischer, who found at Tegea a marble block with six herms, inscribed ‘to all gods’",
  },
  {
    head: "Cange",
    pos: "proper noun",
    gloss: "du Cange, the compiler of the glossary of medieval Latin cited by Usener for the later use of soles",
  },
  {
    head: "fast.",
    pos: "abbreviation",
    gloss: "Fasti, Ovid’s poem on the Roman calendar (as cited ‘fast. 2, 35’)",
  },
  {
    head: "O.",
    pos: "abbreviation",
    gloss: "Optimus, in Iuppiter O. M. (Optimus Maximus)",
  },
  {
    head: "Aen",
    pos: "abbreviation",
    gloss: "Aeneis, Vergil’s Aeneid",
  },
  {
    head: "Herod.",
    pos: "abbreviation",
    gloss: "Herodotus; also the pseudo-Herodotean Life of Homer ([Herod.] v. Hom.); when cited by volume and page of Lentz (L.), the grammarian Herodian",
  },
  {
    head: "Phoin",
    pos: "abbreviation",
    gloss: "Euripides’ Phoinissai (Phoenician Women)",
  },
  {
    head: "Hel",
    pos: "abbreviation",
    gloss: "Euripides’ Helena",
  },
  {
    head: "cyneg",
    pos: "abbreviation",
    gloss: "Cynegetica, Nemesianus’ poem on hunting",
  },
  {
    head: "carm",
    pos: "abbreviation",
    gloss: "Carmen, as in Horace’s Carmen saeculare",
  },
  {
    head: "Bernays",
    pos: "proper noun",
    gloss: "Jacob Bernays, German classical philologist, editor of Theophrastos’ work on piety",
  },
  {
    head: "Burnouf",
    pos: "proper noun",
    gloss: "Eugène Burnouf, French orientalist who showed that mythical figures of the Zend-Avesta match gods of the Rigveda in name and original meaning",
  },
  {
    head: "Stoa",
    pos: "proper noun",
    gloss: "the Stoa, the Stoic school of philosophy",
  },
  {
    head: "Plautinischen",
    pos: "adjective",
    gloss: "Plautine, of Plautus, as in the Plautine Miles gloriosus",
  },
  {
    head: "obliquen",
    pos: "adjective",
    gloss: "oblique; the oblique cases are all cases except the nominative",
  },
  {
    head: "hervorwachsen",
    pos: "verb",
    gloss: "to grow forth, grow out of",
  },
  {
    head: "dodonäisch",
    pos: "adjective",
    gloss: "of Dodona, Dodonaean; the Dodonaean oracle",
  },
  {
    head: "Meteorstein",
    pos: "noun",
    gloss: "meteorite, a stone fallen from the sky",
  },
  {
    head: "sprachgeschichtlich",
    pos: "adjective",
    gloss: "relating to the history of language",
  },
  {
    head: "artbegriff",
    pos: "noun",
    gloss: "concept of a species or kind",
  },
  {
    head: "forscherlebens",
    pos: "noun",
    gloss: "a researcher’s life (genitive of Forscherleben)",
  },
  {
    head: "göttergebild",
    pos: "noun",
    gloss: "image of a god, divine figure",
  },
  {
    head: "beobachtungsreihen",
    pos: "noun",
    gloss: "series of observations",
  },
  {
    head: "beschlichen",
    pos: "verb",
    gloss: "stolen over, crept over (past participle of beschleichen); said of a feeling",
  },
  {
    head: "Nachtfeier",
    pos: "noun",
    gloss: "night festival, a celebration held at night",
  },
  {
    head: "umwohnend",
    pos: "adjective",
    gloss: "neighbouring, living around",
  },
  {
    head: "thurmbau",
    pos: "noun",
    gloss: "building of a tower, as in the Tower of Babel",
  },
  {
    head: "hereinspielen",
    pos: "verb",
    gloss: "to come into play, to intrude",
  },
  {
    head: "gepflückten",
    pos: "adjective",
    gloss: "picked, plucked",
  },
  {
    head: "Denkvorgang",
    pos: "noun",
    gloss: "thought process, process of thinking",
  },
  {
    head: "Schnitterlied",
    pos: "noun",
    gloss: "reapers’ song, harvest song",
  },
  {
    head: "winterfrucht",
    pos: "noun",
    gloss: "winter grain, crop sown in autumn",
  },
  {
    head: "niederzulegen",
    pos: "verb",
    gloss: "to lay low, cut down (here: the ears of grain at harvest)",
  },
  {
    head: "küchenhalle",
    pos: "noun",
    gloss: "kitchen hall, the hall in a farmhouse where the fire is",
  },
  {
    head: "umbunden",
    pos: "adjective",
    gloss: "bound round, wrapped (past participle of umbinden)",
  },
  {
    head: "segenverheissend",
    pos: "adjective",
    gloss: "promising blessing",
  },
  {
    head: "segenswünschen",
    pos: "noun",
    gloss: "blessings, good wishes",
  },
  {
    head: "Fetischdienst",
    pos: "noun",
    gloss: "fetish worship, worship of objects",
  },
  {
    head: "herabgrücken",
    pos: "verb",
    gloss: "pressed down, lowered (herabgedrückt, past participle of herabdrücken)",
  },
  {
    head: "Bronzemünzen",
    pos: "noun",
    gloss: "bronze coins",
  },
  {
    head: "Klostergebäudes",
    pos: "noun",
    gloss: "monastery building (genitive of Klostergebäude)",
  },
  {
    head: "mondlauf",
    pos: "noun",
    gloss: "course of the moon, a lunar month",
  },
  {
    head: "zehnmonatlich",
    pos: "adjective",
    gloss: "of ten months, ten-month",
  },
  {
    head: "sterbetag",
    pos: "noun",
    gloss: "day of death",
  },
  {
    head: "Verhöhnung",
    pos: "noun",
    gloss: "mockery, derision",
  },
  {
    head: "gehöhnen",
    pos: "verb",
    gloss: "mocked, taunted (gehöhnt, past participle of höhnen)",
  },
  {
    head: "bescholtenheien",
    pos: "noun",
    gloss: "disrepute, bad reputation (Bescholtenheit)",
  },
  {
    head: "fluchgöttinnen",
    pos: "noun",
    gloss: "curse goddesses, goddesses of cursing",
  },
  {
    head: "ungrund",
    pos: "noun",
    gloss: "groundlessness, baselessness",
  },
  {
    head: "kindsbein",
    pos: "noun",
    gloss: "child’s legs; von kindsbeinen an means from childhood on",
  },
  {
    head: "Bilderschatz",
    pos: "noun",
    gloss: "stock of images, treasury of figures",
  },
  {
    head: "Hauptfeier",
    pos: "noun",
    gloss: "main celebration",
  },
  {
    head: "Niketempel",
    pos: "noun",
    gloss: "temple of Nike, the temple of Athena Nike at Athens",
  },
  {
    head: "siechthums",
    pos: "noun",
    gloss: "of sickness, decline (genitive of old spelling Siechthum, Siechtum)",
  },
  {
    head: "Lebenswendung",
    pos: "noun",
    gloss: "turn of life, turning point in life",
  },
  {
    head: "garbenbringerin",
    pos: "noun",
    gloss: "sheaf-bearer (feminine), the meaning of Greek Ἀμαλλοφόρος",
  },
  {
    head: "denkvermögens",
    pos: "noun",
    gloss: "of the faculty of thought (genitive of Denkvermögen)",
  },
  {
    head: "denkvermögen",
    pos: "noun",
    gloss: "faculty of thought, intellect",
  },
  {
    head: "Traumgott",
    pos: "noun",
    gloss: "dream god, the god of dreams",
  },
  {
    head: "hausfriedens",
    pos: "noun",
    gloss: "of the peace of the house (genitive of Hausfrieden)",
  },
  {
    head: "volgärgriechisch",
    pos: "noun",
    gloss: "vulgar Greek, the popular spoken Greek of later times",
  },
  {
    head: "Unursprünglichkeit",
    pos: "noun",
    gloss: "not being original, secondary character",
  },
  {
    head: "Schssssformel",
    pos: "noun",
    gloss: "closing formula, final formula",
  },
  {
    head: "Apolloncult",
    pos: "noun",
    gloss: "cult of Apollon",
  },
  {
    head: "zurückgeschoben",
    pos: "adjective",
    gloss: "pushed back, shifted back (said of the accent)",
  },
  {
    head: "hinwegtreibend",
    pos: "adjective",
    gloss: "driving away",
  },
  {
    head: "unerweitert",
    pos: "adjective",
    gloss: "unextended, without an added suffix",
  },
  {
    head: "beziehungsworte",
    pos: "noun",
    gloss: "words of relation, particles that relate words to each other",
  },
  {
    head: "proklitischen",
    pos: "adjective",
    gloss: "proclitic: leaning on the following word",
  },
  {
    head: "heinen",
    pos: "noun",
    gloss: "heint, dialect: tonight, from hia naht",
  },
  {
    head: "Begriffsdoppelung",
    pos: "noun",
    gloss: "doubling of a concept, saying one idea twice",
  },
  {
    head: "schmerzgefühl",
    pos: "noun",
    gloss: "feeling of pain",
  },
  {
    head: "bergleut",
    pos: "noun",
    gloss: "miners, mine workers",
  },
  {
    head: "gebrech",
    pos: "noun",
    gloss: "hunting term: the snout of the wild boar",
  },
  {
    head: "waidmesser",
    pos: "noun",
    gloss: "hunting term: the tongue of the red deer",
  },
  {
    head: "augsprosse",
    pos: "noun",
    gloss: "hunting term: brow tine, the first tine of an antler",
  },
  {
    head: "sprüng",
    pos: "noun",
    gloss: "hunting term: the hind legs of the hare",
  },
  {
    head: "feisen",
    pos: "noun",
    gloss: "hunting term: feist, the fat of the deer",
  },
  {
    head: "beschälen",
    pos: "verb",
    gloss: "hunting and stud term: to cover, said of a stallion mounting a mare",
  },
  {
    head: "schweisen",
    pos: "verb",
    gloss: "hunting term: schweisst, bleeds, said of a deer",
  },
  {
    head: "werthabstufungen",
    pos: "noun",
    gloss: "gradations of value",
  },
  {
    head: "streitrießen",
    pos: "noun",
    gloss: "war horse (Streitross)",
  },
  {
    head: "ranz",
    pos: "noun",
    gloss: "ranze: a name for the domestic sow",
  },
  {
    head: "waldwiese",
    pos: "noun",
    gloss: "forest meadow, glade",
  },
  {
    head: "Gehöröffnung",
    pos: "noun",
    gloss: "ear opening, the opening of the ear",
  },
  {
    head: "Sonderausdruck",
    pos: "noun",
    gloss: "special expression, separate term",
  },
  {
    head: "Farblosigkeit",
    pos: "noun",
    gloss: "colourlessness, lack of distinctive colour",
  },
  {
    head: "Lautgebilde",
    pos: "noun",
    gloss: "sound form, word as formed of sounds",
  },
  {
    head: "zaupe",
    pos: "noun",
    gloss: "hunting term for a female hunting dog, with luppe, tache, zatze",
  },
  {
    head: "artbezeichnend",
    pos: "adjective",
    gloss: "denoting the species",
  },
  {
    head: "botendienst",
    pos: "noun",
    gloss: "service as messenger, messenger’s duty",
  },
  {
    head: "getreulich",
    pos: "adverb",
    gloss: "faithfully, loyally",
  },
  {
    head: "männerkleidern",
    pos: "noun",
    gloss: "men’s clothes",
  },
  {
    head: "wunderstück",
    pos: "noun",
    gloss: "marvel, wonder; here in the phrase ‘a marvel of a woman’, said of Sappho",
  },
  {
    head: "weithinschauenden",
    pos: "adjective",
    gloss: "far-seeing, looking far out",
  },
  {
    head: "neeschaffen",
    pos: "verb",
    gloss: "newly created (neugeschaffen)",
  },
  {
    head: "anthropomorphischer",
    pos: "adjective",
    gloss: "anthropomorphic, in human form",
  },
  {
    head: "cultusformen",
    pos: "noun",
    gloss: "forms of cult, cult practices",
  },
  {
    head: "mäusevertreiber",
    pos: "noun",
    gloss: "mouse-expeller, driver away of mice (said of Apollon Smintheus)",
  },
  {
    head: "bogenberühmt",
    pos: "adjective",
    gloss: "famed for the bow",
  },
  {
    head: "vielnamig",
    pos: "adjective",
    gloss: "many-named, with many names",
  },
  {
    head: "Entwicklungsgang",
    pos: "noun",
    gloss: "course of development",
  },
  {
    head: "anknüpfungspunkt",
    pos: "noun",
    gloss: "point of connection, starting point",
  },
  {
    head: "hendekasyllabischen",
    pos: "adjective",
    gloss: "hendecasyllabic: of eleven syllables",
  },
  {
    head: "allgemeinbegriffen",
    pos: "noun",
    gloss: "general concepts",
  },
  {
    head: "allerletzt",
    pos: "adjective",
    gloss: "very last, final",
  },
  {
    head: "Siegeskranz",
    pos: "noun",
    gloss: "victor’s wreath, garland of victory",
  },
  {
    head: "Naturnothwendigkeit",
    pos: "noun",
    gloss: "natural necessity, necessity of nature",
  },
  {
    head: "aufdrücken",
    pos: "verb",
    gloss: "to press upon, stamp upon",
  },
  {
    head: "luser",
    pos: "noun",
    gloss: "hunters’ word for the ears of noble game, with lauscher",
  },
  {
    head: "erse",
    pos: "noun",
    gloss: "dialect word for horse (ross), also in g(e)reis-erse",
  },
  {
    head: "Choeph.",
    pos: "abbreviation",
    gloss: "Choephoren (Choephoroi), the tragedy of Aischylos, the second play of the Oresteia",
  },
  {
    head: "Androm",
    pos: "abbreviation",
    gloss: "Andromache, the tragedy of Euripides",
  },
  {
    head: "ml",
    pos: "abbreviation",
    gloss: "abbreviation of mittellateinisch, Medieval Latin",
  },
  {
    head: "CFHermann",
    pos: "proper noun",
    gloss: "Karl Friedrich Hermann, German classical scholar, whose well-known collection of Greek month names Usener cites",
  },
  {
    head: "Gutschmid",
    pos: "proper noun",
    gloss: "Alfred von Gutschmid (1831–1887), German historian of the ancient world, whom Usener cites as having already sensed the historical core of Herodotus’ account of Greek religious history",
  },
  {
    head: "Zendavesta",
    pos: "proper noun",
    gloss: "the Zend-Avesta, the sacred scripture of the Zoroastrians; in Usener, Eugène Burnouf showed that mythical figures of the Zendavesta agree in form and original meaning with gods of the Rigveda",
  },
  {
    head: "edelwild",
    pos: "noun",
    gloss: "noble game, the hunters’ name for the larger deer; Usener lists its words for the ears (luser, lauscher) and the eyes (lichter, spiegel, leuchter)",
  },
  {
    head: "Augenblicksbegriff",
    pos: "noun",
    gloss: "momentary concept: a notion formed from the experience of a single moment, which Usener also calls an Einzelbegriff (single concept)",
  },
  {
    head: "Einzelmensch",
    pos: "noun",
    gloss: "individual human being, the single person",
  },
  {
    head: "Lautbestand",
    pos: "noun",
    gloss: "the sounds a word consists of, its phonetic make-up",
  },
  {
    head: "Abwehrer",
    pos: "noun",
    gloss: "averter, one who wards off (evil); in Usener, the god who drives off the demon of disease, the divine ‘physician’, is subordinated to the old ‘Averter’",
  },
  {
    head: "Vielnamigkeit",
    pos: "noun",
    gloss: "having many names (Greek polyonymia); in Usener, a requirement and precondition of a higher personal god",
  },
  {
    head: "Götterlehre",
    pos: "noun",
    gloss: "doctrine of the gods, the study of a religion’s gods; in Usener, ‘Griechische Götterlehre’ is the work F. G. Welcker had in view as the aim of his research life",
  },
  {
    head: "unentwickelt",
    pos: "adjective",
    gloss: "undeveloped",
  },
  {
    head: "Cultusform",
    pos: "noun",
    gloss: "form of cult, a cult practice",
  },
  {
    head: "Hauptgott",
    pos: "noun",
    gloss: "chief god, principal god",
  },
  {
    head: "weiterbauen",
    pos: "verb",
    gloss: "to go on building, build further",
  },
  {
    head: "Grenznachbar",
    pos: "noun",
    gloss: "neighbour across a border",
  },
  {
    head: "Bergstamm",
    pos: "noun",
    gloss: "mountain tribe",
  },
  {
    head: "Erntebrauch",
    pos: "noun",
    gloss: "harvest custom",
  },
  {
    head: "Vollziehung",
    pos: "noun",
    gloss: "carrying out, performance",
  },
  {
    head: "umwinden",
    pos: "verb",
    gloss: "to wind round, wreathe",
  },
  {
    head: "Versinnbildlichung",
    pos: "noun",
    gloss: "symbolization, representation by a symbol",
  },
  {
    head: "Feldsegen",
    pos: "noun",
    gloss: "blessing of the fields, abundance of the crops",
  },
  {
    head: "Erntebeginn",
    pos: "noun",
    gloss: "start of the harvest",
  },
  {
    head: "halloh",
    pos: "noun",
    gloss: "hullo, a general shout",
  },
  {
    head: "Flurbegang",
    pos: "noun",
    gloss: "procession round the fields",
  },
  {
    head: "Absingung",
    pos: "noun",
    gloss: "singing through, chanting (of verses)",
  },
  {
    head: "ausplündern",
    pos: "verb",
    gloss: "to plunder, sack",
  },
  {
    head: "ungesucht",
    pos: "adjective",
    gloss: "unsought, offering itself without searching",
  },
  {
    head: "perspectivisch",
    pos: "adjective",
    gloss: "in perspective (older spelling of perspektivisch)",
  },
  {
    head: "unbetretbar",
    pos: "adjective",
    gloss: "not to be entered, impossible to tread on",
  },
  {
    head: "Nephritbeil",
    pos: "noun",
    gloss: "nephrite axe, a Stone Age axe-head of nephrite",
  },
  {
    head: "Mondgott",
    pos: "noun",
    gloss: "moon god",
  },
  {
    head: "Zahlangabe",
    pos: "noun",
    gloss: "statement of a number",
  },
  {
    head: "Geburtssage",
    pos: "noun",
    gloss: "birth legend, tale of a birth",
  },
  {
    head: "nennbar",
    pos: "adjective",
    gloss: "nameable, that can be named",
  },
  {
    head: "Entwicklungsstufe",
    pos: "noun",
    gloss: "stage of development",
  },
  {
    head: "schuldbelastet",
    pos: "adjective",
    gloss: "burdened with guilt",
  },
  {
    head: "Dämonenglaube",
    pos: "noun",
    gloss: "belief in demons",
  },
  {
    head: "Hochzeitnacht",
    pos: "noun",
    gloss: "wedding night (older spelling of Hochzeitsnacht)",
  },
  {
    head: "einwohnend",
    pos: "adjective",
    gloss: "dwelling within, indwelling",
  },
  {
    head: "Eintagsseele",
    pos: "noun",
    gloss: "soul of a single day, ephemeral soul (in Usener’s quotation of Plato, Republic X)",
  },
  {
    head: "Vielheitsbegriff",
    pos: "noun",
    gloss: "concept of plurality, a notion of a multitude",
  },
  {
    head: "Zählkunst",
    pos: "noun",
    gloss: "art of counting",
  },
  {
    head: "Entwicklungsreihe",
    pos: "noun",
    gloss: "line of development, developmental series",
  },
  {
    head: "ausjäten",
    pos: "verb",
    gloss: "to weed out",
  },
  {
    head: "Lautgeschichte",
    pos: "noun",
    gloss: "history of sounds, the sound history of a word",
  },
  {
    head: "epichorisch",
    pos: "adjective",
    gloss: "epichoric: native to a country, local",
  },
  {
    head: "Mamertinerinschrift",
    pos: "noun",
    gloss: "the inscription of the Mamertines at Messana (Messina); in Usener, it has the Oscan dative (Ἀ)ππελλουνηι ‘to Apollon’ with doubled p",
  },
  {
    head: "Lautform",
    pos: "noun",
    gloss: "sound form of a word",
  },
  {
    head: "Factitivum",
    pos: "noun",
    gloss: "factitive, a verb form meaning ‘to make something so’; in Usener, πελ-ϳω is the factitive of the intransitive πέλειν",
  },
  {
    head: "Anschlussbedürfnis",
    pos: "noun",
    gloss: "need for connection or attachment; in Usener, a cause, with the stronger stress, of the loss of word-endings",
  },
  {
    head: "Worteinheit",
    pos: "noun",
    gloss: "unity of a word, the single word that a fusion of two words forms",
  },
  {
    head: "forttreibend",
    pos: "adjective",
    gloss: "driving away",
  },
  {
    head: "Werthabstufung",
    pos: "noun",
    gloss: "gradation of value, difference of rank",
  },
  {
    head: "umhegend",
    pos: "adjective",
    gloss: "enclosing, fencing round",
  },
  {
    head: "Flüssigkeitsbewegung",
    pos: "noun",
    gloss: "movement of a liquid",
  },
  {
    head: "Behang",
    pos: "noun",
    gloss: "hunters’ word for a hound’s hanging ears",
  },
  {
    head: "Gebräch",
    pos: "noun",
    gloss: "hunters’ word (also gebrech) for the snout of the wild boar",
  },
  {
    head: "Waidlöffel",
    pos: "noun",
    gloss: "hunters’ word for the tongue of noble game, with waidmesser, graser and lecker",
  },
  {
    head: "Eissprosse",
    pos: "noun",
    gloss: "a tine of a stag’s antler, named in Usener’s list of antler parts after the augsprosse",
  },
  {
    head: "läufisch",
    pos: "adjective",
    gloss: "hunters’ word (also läufig) for a bitch in heat",
  },
  {
    head: "Zuchthengst",
    pos: "noun",
    gloss: "stud stallion, breeding stallion (hence called beschäler, from beschälen, to have a mare covered)",
  },
  {
    head: "Waldbaum",
    pos: "noun",
    gloss: "forest tree",
  },
  {
    head: "Ansehung",
    pos: "noun",
    gloss: "regard, consideration (‘without regard to’ sex)",
  },
  {
    head: "leene",
    pos: "noun",
    gloss: "hunters’ word (also lehne) for the female wild boar",
  },
  {
    head: "Leithund",
    pos: "noun",
    gloss: "leading hound, a hunting dog that leads on the scent; named in Usener’s list of hunters’ words for the bitch",
  },
  {
    head: "Benennungsweise",
    pos: "noun",
    gloss: "way of naming",
  },
  {
    head: "Gesichtsfeld",
    pos: "noun",
    gloss: "field of vision",
  },
  {
    head: "Nebenvorstellung",
    pos: "noun",
    gloss: "secondary idea, accompanying notion",
  },
  {
    head: "Lebenssphäre",
    pos: "noun",
    gloss: "sphere of life",
  },
  {
    head: "Gemüthseindruck",
    pos: "noun",
    gloss: "emotional impression, impression on the mind (older spelling of Gemütseindruck)",
  },
  {
    head: "Batz",
    pos: "noun",
    gloss: "hunters’ word bätze (also betze, petze) for a bitch, the first in Usener’s list of such words",
  },
  {
    head: "Gewaltsamkeit",
    pos: "noun",
    gloss: "violence, forcefulness, arbitrary force",
  },
  {
    head: "Indogermane",
    pos: "noun",
    gloss: "Indo-European, member of the Indo-Germanic peoples (older German name)",
  },
  {
    head: "hymenäen",
    pos: "noun",
    gloss: "hymenaeal songs: wedding songs, which Usener says were named after the cry that regularly returns at the end of them",
  },
  {
    head: "Vortonsilbe",
    pos: "noun",
    gloss: "syllable before the stress, pretonic syllable",
  },
  {
    head: "Salbenfläschchen",
    pos: "noun",
    gloss: "little flask of ointment",
  },
  {
    head: "Leiblichkeit",
    pos: "noun",
    gloss: "bodiliness, corporeality",
  },
  {
    head: "herabrufen",
    pos: "verb",
    gloss: "to call down",
  },
  {
    head: "Übelabwender",
    pos: "noun",
    gloss: "averter of evil",
  },
  {
    head: "Musenkunst",
    pos: "noun",
    gloss: "art of the Muses, poetry and music",
  },
  {
    head: "Machtvollkommenheit",
    pos: "noun",
    gloss: "plenitude of power, full authority",
  },
  {
    head: "Menschengestalt",
    pos: "noun",
    gloss: "human form",
  },
  {
    head: "Glaubenswechsel",
    pos: "noun",
    gloss: "change of faith",
  },
  {
    head: "Glücksgöttin",
    pos: "noun",
    gloss: "goddess of fortune",
  },
  {
    head: "Durchgangsstufe",
    pos: "noun",
    gloss: "transitional stage",
  },
  {
    head: "Weltschöpfer",
    pos: "noun",
    gloss: "creator of the world",
  },
  {
    head: "vielartig",
    pos: "adjective",
    gloss: "of many kinds, manifold",
  },
  {
    head: "Hymnenbruchstück",
    pos: "noun",
    gloss: "fragment of a hymn",
  },
  {
    head: "allerheiligst",
    pos: "adjective",
    gloss: "most holy of all",
  },
  {
    head: "Marmorblock",
    pos: "noun",
    gloss: "block of marble",
  },
  {
    head: "Allgottheit",
    pos: "noun",
    gloss: "all-deity, a god who embraces all gods",
  },
  {
    head: "Bluttaufe",
    pos: "noun",
    gloss: "baptism of blood, suffering and death for the faith",
  },
  {
    head: "Einzelvorstellung",
    pos: "noun",
    gloss: "single idea: an idea of one individual thing, before it is generalised into a species or class concept",
  },
  {
    head: "allgott",
    pos: "noun",
    gloss: "all-god: a god of everything, a god who embraces all gods",
  },
  {
    head: "allgöttin",
    pos: "noun",
    gloss: "all-goddess: a goddess of everything, who embraces the other goddesses",
  },
  {
    head: "Culturentwicklung",
    pos: "noun",
    gloss: "cultural development (old spelling of Kulturentwicklung)",
  },
  {
    head: "Machtstellung",
    pos: "noun",
    gloss: "position of power",
  },
  {
    head: "Götterhündin",
    pos: "noun",
    gloss: "the dog of the gods, a bitch belonging to the gods (said of Saramā in Indian myth)",
  },
  {
    head: "brunften",
    pos: "verb",
    gloss: "hunters’ word: to be in rut (of deer, roe and wild sows)",
  },
  {
    head: "erkenntnisslehre",
    pos: "noun",
    gloss: "theory of knowledge, epistemology",
  },
  {
    head: "Kunstdenkmal",
    pos: "noun",
    gloss: "monument of art, work of ancient art",
  },
  {
    head: "ungeschult",
    pos: "adjective",
    gloss: "untrained, uneducated",
  },
  {
    head: "culturstufe",
    pos: "noun",
    gloss: "stage of culture (old spelling of Kulturstufe)",
  },
  {
    head: "kindheitlich",
    pos: "adjective",
    gloss: "of childhood, childlike",
  },
  {
    head: "vollmondzeit",
    pos: "noun",
    gloss: "time of the full moon",
  },
  {
    head: "Thrakerstamm",
    pos: "noun",
    gloss: "Thracian tribe",
  },
  {
    head: "Christenverfolgung",
    pos: "noun",
    gloss: "persecution of Christians",
  },
  {
    head: "engbegrenzt",
    pos: "adjective",
    gloss: "narrowly limited",
  },
  {
    head: "Kraftwirkung",
    pos: "noun",
    gloss: "effect of a power or force",
  },
  {
    head: "fruchtbestanden",
    pos: "adjective",
    gloss: "stocked with crops, bearing crops",
  },
  {
    head: "garbenbuschfrau",
    pos: "noun",
    gloss: "‘sheaf bush-woman’: in this passage the first sheaf, bound from the first swath mown at the start of the harvest and brought into the owner’s house; each community had its own, a new one for each harvest",
  },
  {
    head: "thorweg",
    pos: "noun",
    gloss: "gateway (old spelling of Torweg)",
  },
  {
    head: "reduplicationssilbe",
    pos: "noun",
    gloss: "reduplication syllable: the syllable repeated at the beginning of a word (as in ἴουλος beside οὖλος)",
  },
  {
    head: "Ährenkranz",
    pos: "noun",
    gloss: "wreath of ears of grain",
  },
  {
    head: "Eichenkranz",
    pos: "noun",
    gloss: "wreath of oak leaves",
  },
  {
    head: "Kornsack",
    pos: "noun",
    gloss: "sack of grain",
  },
  {
    head: "Gartensegen",
    pos: "noun",
    gloss: "blessing of the garden: the yield and prosperity of the garden",
  },
  {
    head: "Apollontempel",
    pos: "noun",
    gloss: "temple of Apollon",
  },
  {
    head: "Wollbinde",
    pos: "noun",
    gloss: "woollen fillet, a band of wool",
  },
  {
    head: "seleukeïsch",
    pos: "adjective",
    gloss: "of Seleukeia (here the coins of Seleukeia in Pieria)",
  },
  {
    head: "Thronsessel",
    pos: "noun",
    gloss: "throne seat, a chair with a back",
  },
  {
    head: "niedergehen",
    pos: "verb",
    gloss: "to come down, to fall (here of a meteorite)",
  },
  {
    head: "steinbeil",
    pos: "noun",
    gloss: "stone axe",
  },
  {
    head: "einzelgott",
    pos: "noun",
    gloss: "single god: a god of a single occasion or thing, as against a god of a class",
  },
  {
    head: "Einzelgeltung",
    pos: "noun",
    gloss: "individual standing: validity of a single thing taken by itself",
  },
  {
    head: "unhomerisch",
    pos: "adjective",
    gloss: "un-Homeric, not in the manner of Homer",
  },
  {
    head: "Glückslage",
    pos: "noun",
    gloss: "situation of good fortune",
  },
  {
    head: "Geistesstörung",
    pos: "noun",
    gloss: "mental disturbance, derangement",
  },
  {
    head: "Entwicklungslinie",
    pos: "noun",
    gloss: "line of development",
  },
  {
    head: "Wettläufer",
    pos: "noun",
    gloss: "runner in a race",
  },
  {
    head: "Antoninenzeit",
    pos: "noun",
    gloss: "the age of the Antonine emperors (second century AD)",
  },
  {
    head: "zeitgeschmack",
    pos: "noun",
    gloss: "taste of the time, fashion of the age",
  },
  {
    head: "Johannisbaum",
    pos: "noun",
    gloss: "St John’s tree: the tree or pole festively decked at the midsummer (St John’s) custom, which Usener, like the harvest sheaf, calls a fetish",
  },
  {
    head: "schatzhaus",
    pos: "noun",
    gloss: "treasure house (Zeus’ treasure house: the pyre of Kapaneus, struck by lightning, in Euripides)",
  },
  {
    head: "euripideisch",
    pos: "adjective",
    gloss: "of Euripides, Euripidean",
  },
  {
    head: "Volksseele",
    pos: "noun",
    gloss: "soul of a people, the collective mind of a people",
  },
  {
    head: "Begriffsgestalt",
    pos: "noun",
    gloss: "concept figure: a figure that is only a personified concept",
  },
  {
    head: "Participialbildung",
    pos: "noun",
    gloss: "participle formation: a word formed as a participle (as ἀπολλύων)",
  },
  {
    head: "altionisch",
    pos: "adjective",
    gloss: "Old Ionic, of the early Ionic dialect",
  },
  {
    head: "bronzetafel",
    pos: "noun",
    gloss: "bronze tablet",
  },
  {
    head: "fortdauernd",
    pos: "adjective",
    gloss: "continuing, lasting",
  },
  {
    head: "indigitamentengöttin",
    pos: "noun",
    gloss: "goddess of the Roman indigitamenta (the lists of invoked gods of particular functions)",
  },
  {
    head: "Lautänderung",
    pos: "noun",
    gloss: "sound change",
  },
  {
    head: "Verflüchtigung",
    pos: "noun",
    gloss: "volatilisation, fading away (here of the sounds of a word)",
  },
  {
    head: "Sonderbenennung",
    pos: "noun",
    gloss: "special designation, a separate name for each particular case",
  },
  {
    head: "Schmerzensäusserung",
    pos: "noun",
    gloss: "expression of pain",
  },
  {
    head: "gefräss",
    pos: "noun",
    gloss: "hunters’ word for the mouth (snout) of wild boars, beside gebrech and frass",
  },
  {
    head: "branten",
    pos: "noun",
    gloss: "hunters’ word for the paws of the bear, beside tatzen",
  },
  {
    head: "rollzeit",
    pos: "noun",
    gloss: "hunters’ word: the rutting time of wild sows, beside rauschzeit",
  },
  {
    head: "Beschäler",
    pos: "noun",
    gloss: "stud stallion, the stallion that covers mares",
  },
  {
    head: "watz",
    pos: "noun",
    gloss: "a word for the male domestic pig, boar (Usener lists it beside the ordinary word for ‘boar’)",
  },
  {
    head: "debe",
    pos: "noun",
    gloss: "hunters’ word for a bitch (compare Dutch teve, Danish teeve)",
  },
  {
    head: "unübersehbarkeit",
    pos: "noun",
    gloss: "the quality of being beyond survey: immeasurable multitude",
  },
  {
    head: "Einzelwahrnehmung",
    pos: "noun",
    gloss: "single perception: the perception of one individual thing",
  },
  {
    head: "Anschaulichkeit",
    pos: "noun",
    gloss: "vividness, the quality of being concrete to the senses",
  },
  {
    head: "vergleichungspunkt",
    pos: "noun",
    gloss: "point of comparison",
  },
  {
    head: "Eheschluss",
    pos: "noun",
    gloss: "conclusion of a marriage",
  },
  {
    head: "hendekasyllaben",
    pos: "noun",
    gloss: "hendecasyllables: verses of eleven syllables",
  },
  {
    head: "Jesusknäblein",
    pos: "noun",
    gloss: "the little child Jesus",
  },
  {
    head: "Mauernbrecher",
    pos: "noun",
    gloss: "wall-breaker (the meaning of Pyrgopolinices, the braggart’s name in Plautus’ Miles gloriosus)",
  },
  {
    head: "bespringer",
    pos: "noun",
    gloss: "one who covers, a mounter (in Usener the meaning of Latin inuus, a name of Faunus)",
  },
  {
    head: "entwicklungsgeschichte",
    pos: "noun",
    gloss: "history of development",
  },
  {
    head: "Persönlichkeitsbezeichnung",
    pos: "noun",
    gloss: "designation of a person, a name that marks a personality",
  },
  {
    head: "Sühnung",
    pos: "noun",
    gloss: "atonement, expiation",
  },
  {
    head: "goldbehangen",
    pos: "adjective",
    gloss: "hung with gold",
  },
  {
    head: "leierspiel",
    pos: "noun",
    gloss: "lyre-playing",
  },
  {
    head: "Fortwirkung",
    pos: "noun",
    gloss: "continued effect",
  },
  {
    head: "vernunfterkenntniss",
    pos: "noun",
    gloss: "knowledge by reason (old spelling of Vernunfterkenntnis)",
  },
  {
    head: "Weltgebäude",
    pos: "noun",
    gloss: "the structure of the world, the universe",
  },
  {
    head: "knidisch",
    pos: "adjective",
    gloss: "of Knidos, Cnidian",
  },
  {
    head: "Cultusgottheit",
    pos: "noun",
    gloss: "cult deity: a god worshipped in cult",
  },
  {
    head: "Mehrheitsform",
    pos: "noun",
    gloss: "plural form: the form of a plurality",
  },
  {
    head: "einheitsgott",
    pos: "noun",
    gloss: "god of unity: a single god in whom the unity of the divine is found",
  },
  {
    head: "einheitsglaube",
    pos: "noun",
    gloss: "faith in unity: monotheistic belief",
  },
  {
    head: "Dümmler",
    pos: "proper noun",
    gloss: "Ferdinand Dümmler, German classical scholar (1859–1896), cited in Usener for an observation on Xenophanes’ verse on the god",
  },
  {
    head: "Sallet",
    pos: "proper noun",
    gloss: "Alfred von Sallet, German numismatist, cited in Usener for reading a coin type as a representation of the Pantheos",
  },
  {
    head: "Agam",
    pos: "abbreviation",
    gloss: "abbreviation for Agamemnon, the tragedy of Aischylos (Agam. 1080 f.)",
  },
  {
    head: "näml",
    pos: "abbreviation",
    gloss: "abbreviation of nämlich: namely, that is to say",
  },
  {
    head: "Ritualbuch",
    pos: "noun",
    gloss: "ritual book, a book of liturgical formulas",
  },
  {
    head: "Sprachmittel",
    pos: "noun",
    gloss: "means of language, linguistic resource",
  },
  // Droysen's Greek world: peoples, places, persons and terms
  {
    head: "Abziehende",
    pos: "noun, plural",
    gloss: "the departing, those marching off (a substantivized participle)",
  },
  {
    head: "Achilles",
    pos: "proper noun",
    gloss: "Achilles, hero of the Iliad, the ancestor and model Alexander measured himself against",
  },
  {
    head: "Aeropos",
    pos: "proper noun",
    gloss: "Aeropus: Aeropus II, king of Macedonia c. 398–394 BC, father of Pausanias; also the Lyncestian Aeropus, father of the princes Alexander, Heromenes and Arrhabaeus (ambiguous; read by context)",
  },
  {
    head: "Agamemnon",
    pos: "proper noun",
    gloss: "Agamemnon, king of Mycenae and leader of the Greeks against Troy; the model for the Panhellenic crusade against Asia",
  },
  {
    head: "Agesilaos",
    pos: "proper noun",
    gloss: "Agesilaus II, king of Sparta (c. 444–360 BC), Sparta’s leading commander in Asia Minor and Greece, who in old age served the Egyptian king Tachos",
  },
  {
    head: "Agrianer",
    pos: "noun, plural",
    gloss: "the Agrianians, a Paeonian people of the upper Strymon valley, famed as Alexander’s javelin-men",
  },
  {
    head: "Aigai",
    pos: "proper noun",
    gloss: "Aegae, the old royal seat and burial place of the Macedonian kings (modern Vergina), which Droysen identifies with Edessa",
  },
  {
    head: "aigaiisch",
    pos: "adjective",
    gloss: "Aegean, of the Aegean Sea",
  },
  {
    head: "Aitoler",
    pos: "noun, plural",
    gloss: "the Aetolians, the people of Aetolia in central Greece, northwest of the Corinthian Gulf",
  },
  {
    head: "Akragas",
    pos: "proper noun",
    gloss: "Acragas (Agrigentum), the Greek city on the south coast of Sicily",
  },
  {
    head: "Akrokorinth",
    pos: "proper noun",
    gloss: "Acrocorinth, the fortified citadel hill above Corinth",
  },
  {
    head: "Alexandros",
    pos: "proper noun",
    gloss: "Alexander (Droysen’s Greek spelling): chiefly Alexander the Great (356–323 BC), but also Alexander I Philhellene (r. c. 498–454 BC), Alexander II of Macedon (d. 368 BC), Alexander of Pherae (tyrant murdered 358 BC), the Lyncestian Alexander and Alexander, son of Polysperchon, who led the Macedonian force into Attica (318 BC); ambiguous, read by context",
  },
  {
    head: "Alketas",
    pos: "proper noun",
    gloss: "Alcetas: a son of Amyntas III and elder brother of Philip II, pushed aside by him; and Alcetas, Perdiccas’ brother, who had Cynane killed and led the Perdiccans in Pisidia after his death; read by context",
  },
  {
    head: "allezeit",
    pos: "adverb",
    gloss: "at all times, always",
  },
  {
    head: "Ambrakiot",
    pos: "noun",
    gloss: "an Ambraciot, a citizen of Ambracia, the Corinthian colony in Epirus",
  },
  {
    head: "Amphiktyon",
    pos: "noun",
    gloss: "Amphictyon, a member of the Amphictyony, the league of Greek peoples around the sanctuaries of Delphi and Anthela; the Amphictyonic Council",
  },
  {
    head: "amphiktyonisch",
    pos: "adjective",
    gloss: "Amphictyonic, of the Amphictyony, the league of peoples administering Delphi",
  },
  {
    head: "Amphipolis",
    pos: "proper noun",
    gloss: "Amphipolis, the Athenian colony on the lower Strymon, an object of Athens’ ambition and taken by Philip II in 357 BC",
  },
  {
    head: "Amphissa",
    pos: "proper noun",
    gloss: "Amphissa, the Locrian town near Delphi, whose cultivation of sacred land brought on the Sacred War of 339–338 BC",
  },
  {
    head: "Amyntas",
    pos: "proper noun",
    gloss: "Amyntas: Amyntas III (r. c. 393–370 BC), Philip II’s father, and others of the name in the book, among them Amyntas the Little (usurper), Amyntas son of Perdiccas III and Amyntas son of Arrhabaeus; ambiguous, read by context",
  },
  {
    head: "Antalkidas",
    pos: "proper noun",
    gloss: "Antalcidas, the Spartan envoy who negotiated the King’s Peace with Persia in 386 BC",
  },
  {
    head: "antalkidisch",
    pos: "adjective",
    gloss: "of Antalcidas: the Antalcidean peace, the King’s Peace of 386 BC",
  },
  {
    head: "Antipas",
    pos: "proper noun",
    gloss: "Antipas, the Macedonian by-form of the name Antipater, as in Antipater the son of Iollas",
  },
  {
    head: "Antipatros",
    pos: "proper noun",
    gloss: "Antipater (c. 397–319 BC), Philip II’s general and diplomat, whom Alexander left as regent of Macedonia; after Alexander’s death strategus of Europe, and regent of the empire from 321 BC",
  },
  {
    head: "Apennin",
    pos: "proper noun",
    gloss: "the Apennines, the mountain range of Italy",
  },
  {
    head: "Apis",
    pos: "proper noun",
    gloss: "Apis, the sacred bull of Memphis worshipped in Egypt",
  },
  {
    head: "Apollonia",
    pos: "proper noun",
    gloss: "Apollonia: the Corinthian–Corcyrean colony on the Illyrian coast (in Albania); and the harbour town of Cyrene in Libya; read by context",
  },
  {
    head: "Apsos",
    pos: "proper noun",
    gloss: "the Apsus, a river of Illyria (the modern Seman in Albania)",
  },
  {
    head: "Archelaos",
    pos: "proper noun",
    gloss: "Archelaus I, king of Macedonia (r. 413–399 BC), who moved the capital to Pella and opened the court to Greek culture; also Archelaus son of Theodorus, strategus of Susiana from 330 and satrap of Mesopotamia from 323 BC; read by context",
  },
  {
    head: "Archidamos",
    pos: "proper noun",
    gloss: "Archidamus III, king of Sparta (r. 360–338 BC), who brought help to the Phocians in the Sacred War and fell in Italy at Manduria",
  },
  {
    head: "Argaios",
    pos: "proper noun",
    gloss: "Argaeus, pretender to the Macedonian throne c. 393–392 BC, whom Droysen leaves of uncertain descent",
  },
  {
    head: "Arginusen",
    pos: "proper noun",
    gloss: "the Arginusae islands off Lesbos, scene of Athens’ last great naval victory in 406 BC",
  },
  {
    head: "Arhiman",
    pos: "proper noun",
    gloss: "Ahriman, in the Persian religion the evil spirit of darkness, opponent of Ormuzd",
  },
  {
    head: "Arkader",
    pos: "noun, plural",
    gloss: "the Arcadians, the people of Arcadia in the central Peloponnese",
  },
  {
    head: "Arrhabaios",
    pos: "proper noun",
    gloss: "Arrhabaeus, the Lyncestian prince who rose against Archelaus and his descendants; also his namesake sons in the book",
  },
  {
    head: "Arrhidaios",
    pos: "proper noun",
    gloss: "Arrhidaeus: the younger brother of Alexander I Philhellene, who received the principality of Elymiotis, and also Philip II’s feeble-minded son, later Philip III Arrhidaeus; and Arrhidaeus, satrap of Hellespontine Phrygia (Lesser Phrygia) after Triparadeisus, who besieged Cyzicus and was driven out by Antigonus (319 BC); read by context",
  },
  {
    head: "Arsames",
    pos: "proper noun",
    gloss: "Arsames, a son of Darius II and brother of Artaxerxes II",
  },
  {
    head: "Arses",
    pos: "proper noun",
    gloss: "Arses, youngest son of Artaxerxes III, set on the Persian throne by Bagoas in 338 BC and murdered in 336",
  },
  {
    head: "Artabazos",
    pos: "proper noun",
    gloss: "Artabazus, Persian satrap of Hellespontine Phrygia who revolted c. 356 BC and fled to Philip’s court",
  },
  {
    head: "Artaxerxes",
    pos: "proper noun",
    gloss: "Artaxerxes: Artaxerxes II (r. 404–359 BC) and Artaxerxes III Ochus (r. 359–338 BC), kings of Persia; ambiguous, read by the ordinal Droysen gives",
  },
  {
    head: "Atarneus",
    pos: "proper noun",
    gloss: "Atarneus, a town on the Aeolian coast opposite Lesbos, the seat of Hermias, Aristotle’s friend",
  },
  {
    head: "Ateas",
    pos: "proper noun",
    gloss: "Ateas, king of the Scythians in the Dobruja, whom Philip defeated c. 339 BC",
  },
  {
    head: "Attalos",
    pos: "proper noun",
    gloss: "Attalus: Macedonian general and uncle of Philip’s last wife Cleopatra, sent ahead to Asia in 336 BC and killed there on Alexander’s order; and Attalus son of Andromenes, Perdiccas’ brother-in-law and admiral, a leader of the Perdiccans after his death; read by context",
  },
  {
    head: "Aulis",
    pos: "proper noun",
    gloss: "Aulis, the harbour in Boeotia where the Greek fleet gathered before sailing for Troy",
  },
  {
    head: "ausgelebt",
    pos: "adjective",
    gloss: "spent, lived out, exhausted",
  },
  {
    head: "Ausgetriebene",
    pos: "noun, plural",
    gloss: "those driven out, the expelled",
  },
  {
    head: "Ausgezogene",
    pos: "noun, plural",
    gloss: "those who have marched out, the emigrants",
  },
  {
    head: "Aussenwerk",
    pos: "noun",
    gloss: "outwork, an outlying fortification",
  },
  {
    head: "Autariaten",
    pos: "noun, plural",
    gloss: "the Autariatae, an Illyrian people in the valleys of the Morava",
  },
  {
    head: "Axios",
    pos: "proper noun",
    gloss: "the Axius (modern Vardar), the great river of Macedonia flowing to the Thermaic Gulf",
  },
  {
    head: "Bagoas",
    pos: "proper noun",
    gloss: "Bagoas, the Persian eunuch and vizier who poisoned Artaxerxes III (338 BC), made Arses king and then killed him",
  },
  {
    head: "Bauernvolk",
    pos: "noun",
    gloss: "a peasant people, a nation of farmers",
  },
  {
    head: "Beilager",
    pos: "noun",
    gloss: "the wedding night, the consummation of a marriage; the wedding",
  },
  {
    head: "Besitzende",
    pos: "noun, plural",
    gloss: "the propertied, those who possess land",
  },
  {
    head: "Bisthanes",
    pos: "proper noun",
    gloss: "Bisthanes, the one son of Artaxerxes III to escape Bagoas’ massacre",
  },
  {
    head: "Bogenschütze",
    pos: "noun",
    gloss: "archer, bowman",
  },
  {
    head: "Boiotarche",
    pos: "noun",
    gloss: "a Boeotarch, one of the chief magistrates and generals of the Boeotian League",
  },
  {
    head: "Boiotien",
    pos: "proper noun",
    gloss: "Boeotia, the region of central Greece around Thebes",
  },
  {
    head: "Bosporos",
    pos: "proper noun",
    gloss: "the Bosporus, the strait between the Black Sea and the Propontis",
  },
  {
    head: "Bundeshülfe",
    pos: "noun",
    gloss: "help from allies, the aid owed to a federation",
  },
  {
    head: "Bundesvertrag",
    pos: "noun",
    gloss: "treaty of alliance, federal compact",
  },
  {
    head: "Chaironeia",
    pos: "proper noun",
    gloss: "Chaeronea, the Boeotian town where Philip defeated Athens and Thebes in 338 BC",
  },
  {
    head: "Chalkidike",
    pos: "proper noun",
    gloss: "Chalcidice, the three-pronged peninsula of the northern Aegean, with Olynthus at its head",
  },
  {
    head: "chalkidisch",
    pos: "adjective",
    gloss: "Chalcidian, of Chalcis or the Chalcidian League of Olynthus",
  },
  {
    head: "Chares",
    pos: "proper noun",
    gloss: "Chares, Athenian general of the mid-fourth century (d. after 337 BC), a mercenary captain whom Demosthenes attacks",
  },
  {
    head: "Charidemos",
    pos: "proper noun",
    gloss: "Charidemus of Oreus, a soldier of fortune in Athenian and Persian service, bitter foe of Macedon",
  },
  {
    head: "Chersones",
    pos: "proper noun",
    gloss: "the Thracian Chersonese, the Gallipoli peninsula on the Hellespont, Athens’ corn-route holding",
  },
  {
    head: "Chios",
    pos: "proper noun",
    gloss: "Chios, the large island off the Ionian coast, member of the Second Athenian League",
  },
  {
    head: "Delos",
    pos: "proper noun",
    gloss: "Delos, the island sanctuary of Apollo in the Cyclades and treasury of the Delian League",
  },
  {
    head: "Demades",
    pos: "proper noun",
    gloss: "Demades, the Athenian orator and statesman who supported peace with Philip after Chaeronea",
  },
  {
    head: "Demaratos",
    pos: "proper noun",
    gloss: "Demaratus of Corinth, friend of Philip and companion of Timoleon in Sicily",
  },
  {
    head: "Demosthenes",
    pos: "proper noun",
    gloss: "Demosthenes (384–322 BC), the Athenian orator who led the resistance to Philip",
  },
  {
    head: "Derbheit",
    pos: "noun",
    gloss: "coarseness, roughness, bluntness",
  },
  {
    head: "Derdas",
    pos: "proper noun",
    gloss: "Derdas, prince of Elimeia in Upper Macedonia: Derdas I, who murdered Amyntas the Little in 391 BC, and a later namesake whose brothers Machatas and Harpalos were at Philip’s court",
  },
  {
    head: "Devol",
    pos: "proper noun",
    gloss: "the Devol, an Illyrian river in Albania identified with the upper Apsus",
  },
  {
    head: "Dion",
    pos: "proper noun",
    gloss: "Dion of Syracuse, the pupil of Plato and brother-in-law of Dionysius I, who overthrew the younger Dionysius in 357 BC; also Dium, the Macedonian town at the foot of Olympus on the road to Pydna",
  },
  {
    head: "Dionys",
    pos: "proper noun",
    gloss: "Dionysius: Dionysius I (c. 430–367 BC), tyrant of Syracuse, and his son Dionysius II; ambiguous, read by context",
  },
  {
    head: "Dodona",
    pos: "proper noun",
    gloss: "Dodona, the oracle of Zeus in Epirus",
  },
  {
    head: "Donauinsel",
    pos: "noun",
    gloss: "an island in the Danube, in this book Peuce at the mouth of the river",
  },
  {
    head: "Donaumündung",
    pos: "noun",
    gloss: "mouth of the Danube",
  },
  {
    head: "Dorer",
    pos: "noun, plural",
    gloss: "the Dorians, the Greek stock settled in the Peloponnese and Crete, ruling in Sparta",
  },
  {
    head: "Dschemschid",
    pos: "proper noun",
    gloss: "Jamshid, the legendary king of ancient Iran, hero of the Persian epic",
  },
  {
    head: "Dynast",
    pos: "noun",
    gloss: "a dynast, a petty prince or local ruler",
  },
  {
    head: "Edelknabe",
    pos: "noun",
    gloss: "a page, a noble youth serving at the king’s court (the Macedonian royal pages)",
  },
  {
    head: "Edessa",
    pos: "proper noun",
    gloss: "Edessa, the Macedonian town at the Voda waterfall, which Droysen equates with Aegae, the old royal seat",
  },
  {
    head: "Eilmarsch",
    pos: "noun",
    gloss: "forced march, rapid march",
  },
  {
    head: "Elateia",
    pos: "proper noun",
    gloss: "Elatea, the principal town of Phocis in the Cephissus valley, seized by Philip in 339 BC",
  },
  {
    head: "Eleier",
    pos: "noun, plural",
    gloss: "the Eleans, the people of Elis, who ran the Olympic Games",
  },
  {
    head: "Elymiotis",
    pos: "proper noun",
    gloss: "Elymiotis (Elimeia), the canton of Upper Macedonia on the upper Haliacmon",
  },
  {
    head: "Empörer",
    pos: "noun",
    gloss: "a rebel, insurgent; in this book chiefly Artabazus and the Egyptian rebels",
  },
  {
    head: "Epameinondas",
    pos: "proper noun",
    gloss: "Epaminondas (d. 362 BC), the Theban general who broke Spartan power at Leuctra and Mantinea",
  },
  {
    head: "Epeiros",
    pos: "proper noun",
    gloss: "Epirus, the mountainous country of northwestern Greece, home of the Molossians and of Alexander’s mother",
  },
  {
    head: "Ephesos",
    pos: "proper noun",
    gloss: "Ephesus, the Ionian city of Asia Minor with the temple of Artemis",
  },
  {
    head: "Ephialtes",
    pos: "proper noun",
    gloss: "Ephialtes, an Athenian orator and anti-Macedonian whose surrender Alexander demanded in 335 BC",
  },
  {
    head: "Epidauros",
    pos: "proper noun",
    gloss: "Epidaurus, the city of the Argolid on the Saronic Gulf",
  },
  {
    head: "Eretria",
    pos: "proper noun",
    gloss: "Eretria, the city of Euboea that sided with Athens against Persia",
  },
  {
    head: "Erigon",
    pos: "proper noun",
    gloss: "the Erigon (modern Crna), a river of Upper Macedonia flowing into the Axius",
  },
  {
    head: "Erigyios",
    pos: "proper noun",
    gloss: "Erigyius of Mytilene, Alexander’s friend, banished by Philip with Ptolemy and Harpalus",
  },
  {
    head: "Erschlaffung",
    pos: "noun",
    gloss: "slackening, loss of vigour",
  },
  {
    head: "Euagoras",
    pos: "proper noun",
    gloss: "Evagoras I, king of Salamis in Cyprus (d. 374/3 BC), promoter of Greek culture there; also the Cypriot Evagoras whom Antigonus appointed satrap of Areia (316 BC)",
  },
  {
    head: "Euboia",
    pos: "proper noun",
    gloss: "Euboea, the long island off the east coast of central Greece",
  },
  {
    head: "Eurotas",
    pos: "proper noun",
    gloss: "the Eurotas, the river of Laconia on which Sparta lies",
  },
  {
    head: "Eurydike",
    pos: "proper noun",
    gloss: "Eurydice, wife of Amyntas III and mother of Perdiccas III and Philip II; also a later namesake at Philip’s court; and Adea-Eurydice, daughter of Cynane, married to Philip Arrhidaeus (321 BC) and killed by Olympias with him (317 BC); read by context",
  },
  {
    head: "Feridun",
    pos: "proper noun",
    gloss: "Feridun (Faridun), a hero-king of the Persian epic, conqueror of Zohak",
  },
  {
    head: "Flussgebiet",
    pos: "noun",
    gloss: "river basin, the region drained by a river",
  },
  {
    head: "Flüchtlingswesen",
    pos: "noun",
    gloss: "the matter of exiles, the business of refugees",
  },
  {
    head: "Fruchtebene",
    pos: "noun",
    gloss: "fertile plain",
  },
  {
    head: "Fürstengeschlecht",
    pos: "noun",
    gloss: "princely house, ruling family",
  },
  {
    head: "Gebirg",
    pos: "noun",
    gloss: "mountains, a mountain range (poetic Gebirge)",
  },
  {
    head: "Geistesarmuth",
    pos: "noun",
    gloss: "poverty of intellect, dullness",
  },
  {
    head: "Geschehene",
    pos: "noun",
    gloss: "what has happened, the past",
  },
  {
    head: "gewaffnet",
    pos: "adjective",
    gloss: "armed",
  },
  {
    head: "Glaukias",
    pos: "proper noun",
    gloss: "Glaucias, prince of the Taulantians in Illyria, ally of Cleitus against Alexander in 335 BC",
  },
  {
    head: "Griechenstadt",
    pos: "noun",
    gloss: "a Greek city",
  },
  {
    head: "Griechenwelt",
    pos: "noun",
    gloss: "the Greek world",
  },
  {
    head: "Großkönig",
    pos: "noun",
    gloss: "the Great King, the king of Persia as the Greeks called him",
  },
  {
    head: "Gustasp",
    pos: "proper noun",
    gloss: "Gushtasp (Vishtaspa), the patron of Zarathustra in Iranian tradition",
  },
  {
    head: "Gährung",
    pos: "noun",
    gloss: "fermentation, ferment; here political unrest",
  },
  {
    head: "Gütertheilung",
    pos: "noun",
    gloss: "division of property, redistribution of land (a demand of the revolutionaries)",
  },
  {
    head: "Haimos",
    pos: "proper noun",
    gloss: "Haemus, the Balkan mountains",
  },
  {
    head: "Haliakmon",
    pos: "proper noun",
    gloss: "the Haliacmon (modern Aliakmon), a river of Macedonia flowing to the Thermaic Gulf",
  },
  {
    head: "Halys",
    pos: "proper noun",
    gloss: "the Halys (modern Kızılırmak), the river of Asia Minor, boundary of the old Lydian kingdom",
  },
  {
    head: "Harmost",
    pos: "noun",
    gloss: "a Spartan harmost, a military governor placed in subject cities",
  },
  {
    head: "Harpalos",
    pos: "proper noun",
    gloss: "Harpalus, a Macedonian friend of Alexander (later his treasurer) banished by Philip; and Derdas’ brother Harpalus at Philip’s court",
  },
  {
    head: "Hauptmacht",
    pos: "noun",
    gloss: "main force, chief power",
  },
  {
    head: "Hauptpass",
    pos: "noun",
    gloss: "main pass, principal mountain road",
  },
  {
    head: "Hebros",
    pos: "proper noun",
    gloss: "the Hebrus (modern Maritsa), the chief river of Thrace",
  },
  {
    head: "Heerde",
    pos: "noun",
    gloss: "hearth (Herde in Droysen’s spelling of Herd); the homestead",
  },
  {
    head: "Heeresfolge",
    pos: "noun",
    gloss: "military service, the duty to follow the army",
  },
  {
    head: "Heeresmacht",
    pos: "noun",
    gloss: "military power, army strength",
  },
  {
    head: "Heereszug",
    pos: "noun",
    gloss: "military expedition, campaign",
  },
  {
    head: "Heerwesen",
    pos: "noun",
    gloss: "military system, the army",
  },
  {
    head: "heimathlich",
    pos: "adjective",
    gloss: "of one’s homeland, native",
  },
  {
    head: "heimführen",
    pos: "verb",
    gloss: "to bring home, to lead home (a bride)",
  },
  {
    head: "Hekataios",
    pos: "proper noun",
    gloss: "Hecataeus of Cardia, one of Philip’s Friends sent ahead to Asia in 336 BC; later tyrant of Cardia and Eumenes’ enemy",
  },
  {
    head: "Hellas",
    pos: "proper noun",
    gloss: "Hellas, Greece, the whole Greek-speaking world",
  },
  {
    head: "Hellenenstädte",
    pos: "noun, plural",
    gloss: "Greek cities, the cities of the Hellenes",
  },
  {
    head: "Hellenismus",
    pos: "noun",
    gloss: "Hellenism: Droysen’s own name for the age of Greek civilization spread over the Orient from Alexander on, the subject of his history",
  },
  {
    head: "Hellespont",
    pos: "proper noun",
    gloss: "the Hellespont, the Dardanelles strait between Europe and Asia",
  },
  {
    head: "Herakleia",
    pos: "proper noun",
    gloss: "Heraclea: Heraclea Pontica, the Megarian colony on the Black Sea coast (modern Karadeniz Ereğli), seat of philosophizing tyrants; and Heraclea Trachinia below Mount Oeta, by Thermopylae; read by context",
  },
  {
    head: "Herakleiden",
    pos: "noun, plural",
    gloss: "the Heraclids, descendants of Heracles; the Dorian kings and the Argive royal house of Macedonia",
  },
  {
    head: "Heromenes",
    pos: "proper noun",
    gloss: "Heromenes, a Lyncestian prince, son of Aeropus and brother of Alexander the Lyncestian",
  },
  {
    head: "Herrenstaat",
    pos: "noun",
    gloss: "a state of lords, an aristocratic state",
  },
  {
    head: "Herrenstand",
    pos: "noun",
    gloss: "the ruling estate, the nobility",
  },
  {
    head: "Herrenthum",
    pos: "noun",
    gloss: "lordship, rule by an aristocracy of masters",
  },
  {
    head: "Hetairen",
    pos: "noun, plural",
    gloss: "the Companions, the Macedonian king’s noble horsemen and intimates",
  },
  {
    head: "Himera",
    pos: "proper noun",
    gloss: "the Himera, river of Sicily, where Gelon beat the Carthaginians in 480 BC",
  },
  {
    head: "hinabführen",
    pos: "verb",
    gloss: "to lead down",
  },
  {
    head: "hinausführen",
    pos: "verb",
    gloss: "to carry out, to bring to a conclusion",
  },
  {
    head: "Homeriden",
    pos: "noun, plural",
    gloss: "the Homerids, the guild of singers on Chios claiming descent from Homer",
  },
  {
    head: "Hoplit",
    pos: "noun",
    gloss: "a hoplite, a heavily armed Greek foot-soldier",
  },
  {
    head: "Hypaspisten",
    pos: "noun, plural",
    gloss: "the hypaspists, the Macedonian king’s shield-bearing guard infantry",
  },
  {
    head: "Ile",
    pos: "noun",
    gloss: "ile, a squadron of Macedonian cavalry (Droysen writes Ilen of the Ritterschaft)",
  },
  {
    head: "Illyrier",
    pos: "noun, plural",
    gloss: "the Illyrians, the peoples of the western Balkans on the Adriatic and the Macedonian frontier",
  },
  {
    head: "Imbros",
    pos: "proper noun",
    gloss: "Imbros, the island off the Chersonese, ceded to Athens by the King’s Peace",
  },
  {
    head: "Indus",
    pos: "proper noun",
    gloss: "the Indus, the river of India",
  },
  {
    head: "Iphikrates",
    pos: "proper noun",
    gloss: "Iphicrates, Athenian general and peltast commander (d. c. 353 BC), father-in-law of Cotys",
  },
  {
    head: "Isokrates",
    pos: "proper noun",
    gloss: "Isocrates (436–338 BC), the Athenian rhetorician who urged Philip to lead a Greek war on Persia",
  },
  {
    head: "Isthmos",
    pos: "proper noun",
    gloss: "the Isthmus of Corinth, where the congress of Greek states met under Philip’s hegemony",
  },
  {
    head: "Jason",
    pos: "proper noun",
    gloss: "Jason of Pherae, tagus of Thessaly (d. 370 BC), who nearly united northern Greece",
  },
  {
    head: "Jaxartes",
    pos: "proper noun",
    gloss: "the Jaxartes (Syr Darya), the river of Central Asia marking the farthest frontier of Alexander’s eastern march",
  },
  {
    head: "Jollas",
    pos: "proper noun",
    gloss: "Iollas: a noble Macedonian at Pella, ancestor of the house of Antipater; and Antipater’s son Iollas, Alexander’s cupbearer; read by context",
  },
  {
    head: "Jonien",
    pos: "proper noun",
    gloss: "Ionia, the Greek coast of western Asia Minor and its islands",
  },
  {
    head: "Jonier",
    pos: "noun, plural",
    gloss: "the Ionians, Greeks of Ionia and of Athens",
  },
  {
    head: "Kadmeia",
    pos: "proper noun",
    gloss: "the Cadmea, the citadel of Thebes, held by a Spartan garrison 382–379 BC and a Macedonian one later",
  },
  {
    head: "Kadusier",
    pos: "noun, plural",
    gloss: "the Cadusians, a people south of the Caspian Sea, subject to Persia",
  },
  {
    head: "Kambyses",
    pos: "proper noun",
    gloss: "Cambyses II, king of Persia (r. 530–522 BC), conqueror of Egypt",
  },
  {
    head: "Karanos",
    pos: "proper noun",
    gloss: "Caranus: the title (‘lord’) that Cyrus the Younger bore as commander of the satrapies of Asia Minor, in Droysen’s account",
  },
  {
    head: "Kardia",
    pos: "proper noun",
    gloss: "Cardia, the Athenian-allied town on the Thracian Chersonese",
  },
  {
    head: "Kephissos",
    pos: "proper noun",
    gloss: "the Cephissus, river of Phocis and Boeotia",
  },
  {
    head: "Kersobleptes",
    pos: "proper noun",
    gloss: "Cersobleptes, king of the Odrysian Thracians (r. c. 359–341 BC), whom Philip subdued",
  },
  {
    head: "Kleinleben",
    pos: "noun",
    gloss: "petty life, a narrow existence",
  },
  {
    head: "Kleitos",
    pos: "proper noun",
    gloss: "Cleitus: king of the Illyrian Dardanians, who fought Alexander at Pelion in 335 BC; Cleitus the Black, Alexander’s companion, whom he killed at Maracanda (328 BC); and Cleitus the White, the Macedonian admiral who defeated the Athenian fleet in the Lamian War (322 BC), then satrap of Lydia, driven out by Antigonus (319 BC), and admiral for Polysperchon, who delivered Phocion to Athens and lost his fleet to Antigonus (318 BC); he was killed by Lysimachus’ men; read by context",
  },
  {
    head: "Kleruche",
    pos: "noun",
    gloss: "a cleruch, an Athenian citizen settled on conquered land while keeping his citizenship",
  },
  {
    head: "Kodomannos",
    pos: "proper noun",
    gloss: "Codomannus, the personal name of Darius III before his accession in 336 BC",
  },
  {
    head: "Konon",
    pos: "proper noun",
    gloss: "Conon, Athenian admiral who commanded the Persian fleet and rebuilt Athens’ walls; also his grandson Conon, Timotheus’ son, condemned with Phocion (318 BC)",
  },
  {
    head: "Korinther",
    pos: "noun, plural",
    gloss: "the Corinthians, the citizens of Corinth",
  },
  {
    head: "korinthisch",
    pos: "adjective",
    gloss: "Corinthian, of Corinth: the Corinthian League, Philip’s federation of 337 BC",
  },
  {
    head: "Koroneia",
    pos: "proper noun",
    gloss: "Coronea, a Boeotian town",
  },
  {
    head: "Kriegsgeselle",
    pos: "noun",
    gloss: "comrade in arms",
  },
  {
    head: "Kriegsvolk",
    pos: "noun",
    gloss: "soldiery, men of war",
  },
  {
    head: "Ktesias",
    pos: "proper noun",
    gloss: "Ctesias of Cnidus, the Greek physician at the Persian court and writer on Persia",
  },
  {
    head: "Kunaxa",
    pos: "proper noun",
    gloss: "Cunaxa, where Cyrus the Younger fell in 401 BC",
  },
  {
    head: "Kynna",
    pos: "proper noun",
    gloss: "Cynnane (Cynna), a daughter of Philip II by an Illyrian mother, married to Amyntas, Perdiccas’ son",
  },
  {
    head: "Kypros",
    pos: "proper noun",
    gloss: "Cyprus, the island in the eastern Mediterranean",
  },
  {
    head: "Kyros",
    pos: "proper noun",
    gloss: "Cyrus: Cyrus the Great, the founder of the Persian empire (d. 530 BC), and Cyrus the Younger, who fell at Cunaxa in 401 BC; ambiguous, read by context",
  },
  {
    head: "Kythera",
    pos: "proper noun",
    gloss: "Cythera, the island off southern Laconia",
  },
  {
    head: "Königshaus",
    pos: "noun",
    gloss: "royal house, royal family",
  },
  {
    head: "Küstenebene",
    pos: "noun",
    gloss: "coastal plain",
  },
  {
    head: "Küstenstadt",
    pos: "noun",
    gloss: "coastal town",
  },
  {
    head: "Lakonien",
    pos: "proper noun",
    gloss: "Laconia, the Spartan territory in the southern Peloponnese",
  },
  {
    head: "Lakrates",
    pos: "proper noun",
    gloss: "Lacrates, a Theban captain sent with 1000 mercenaries to Artaxerxes III against Egypt (343 BC)",
  },
  {
    head: "Landmacht",
    pos: "noun",
    gloss: "land power, military force on land",
  },
  {
    head: "Langaros",
    pos: "proper noun",
    gloss: "Langarus, prince of the Agrianes and Alexander’s ally in the Illyrian and Thracian campaigns",
  },
  {
    head: "Laomedon",
    pos: "proper noun",
    gloss: "Laomedon of Mytilene (settled at Amphipolis), brother of Erigyius, Alexander’s friend banished by Philip; satrap of Syria from 323 BC, driven out by Ptolemy (320 BC)",
  },
  {
    head: "Leichenfeier",
    pos: "noun",
    gloss: "funeral, funeral rites",
  },
  {
    head: "Lemnos",
    pos: "proper noun",
    gloss: "Lemnos, the Aegean island ceded to Athens by the King’s Peace",
  },
  {
    head: "Lesbos",
    pos: "proper noun",
    gloss: "Lesbos, the large island off the Aeolian coast",
  },
  {
    head: "Leuktra",
    pos: "proper noun",
    gloss: "Leuctra, the Boeotian village where Epaminondas beat Sparta in 371 BC",
  },
  {
    head: "Lokrer",
    pos: "noun, plural",
    gloss: "the Locrians, the Greek peoples of Locris in central Greece",
  },
  {
    head: "lychnitisch",
    pos: "adjective",
    gloss: "of Lake Lychnitis (Ohrid), the Illyrian-Macedonian border lake",
  },
  {
    head: "Lydien",
    pos: "proper noun",
    gloss: "Lydia, the kingdom and Persian satrapy of western Asia Minor, capital Sardis",
  },
  {
    head: "Lyginos",
    pos: "proper noun",
    gloss: "the Lyginus, a river between Haemus and the Danube in the Triballian country",
  },
  {
    head: "Lynkestier",
    pos: "noun, plural",
    gloss: "the Lyncestians, the people of Lyncestis in Upper Macedonia",
  },
  {
    head: "Lynkestis",
    pos: "proper noun",
    gloss: "Lyncestis, the canton of Upper Macedonia around Lake Lychnitis",
  },
  {
    head: "lynkestisch",
    pos: "adjective",
    gloss: "Lyncestian, of Lyncestis",
  },
  {
    head: "Lysandros",
    pos: "proper noun",
    gloss: "Lysander, the Spartan admiral who destroyed the Athenian fleet at Aegospotami and the walls of Athens in 404 BC",
  },
  {
    head: "Machatas",
    pos: "proper noun",
    gloss: "Machatas, brother of Derdas and a noble at Philip’s court",
  },
  {
    head: "Machtbildung",
    pos: "noun",
    gloss: "the formation of power, state-building",
  },
  {
    head: "Machtelement",
    pos: "noun",
    gloss: "element of power",
  },
  {
    head: "Maider",
    pos: "noun, plural",
    gloss: "the Maedi, a Thracian people on the upper Strymon, whom Alexander subdued in 340 BC",
  },
  {
    head: "Makedone",
    pos: "noun",
    gloss: "a Macedonian (plural Makedonen, the Macedonians), as against the Greeks",
  },
  {
    head: "Malier",
    pos: "noun, plural",
    gloss: "the Malians, the Greek people of the Spercheius valley near Thermopylae",
  },
  {
    head: "Mantineia",
    pos: "proper noun",
    gloss: "Mantinea, the Arcadian city where Epaminondas won and fell in 362 BC",
  },
  {
    head: "Marathonkämpfer",
    pos: "noun",
    gloss: "a fighter of Marathon, a veteran of the great victory over the Persians in 490 BC",
  },
  {
    head: "Maussollos",
    pos: "proper noun",
    gloss: "Mausolus, satrap of Caria (d. 353 BC), whose tomb gave the mausoleum its name",
  },
  {
    head: "Meder",
    pos: "noun, plural",
    gloss: "the Medes",
  },
  {
    head: "Megalopolis",
    pos: "proper noun",
    gloss: "Megalopolis, the Arcadian federal capital founded by Epaminondas in 371 BC",
  },
  {
    head: "Memnon",
    pos: "proper noun",
    gloss: "Memnon of Rhodes, Greek mercenary general in Persian service, brother of Mentor and Artabazus’ brother-in-law",
  },
  {
    head: "Memphis",
    pos: "proper noun",
    gloss: "Memphis, the old capital of Egypt on the Nile",
  },
  {
    head: "Menschenalter",
    pos: "noun",
    gloss: "a generation, the span of a human lifetime",
  },
  {
    head: "Messenier",
    pos: "noun, plural",
    gloss: "the Messenians, the people of Messenia in the southwestern Peloponnese",
  },
  {
    head: "misehrt",
    pos: "adjective",
    gloss: "dishonoured, disgraced: Droysen’s spelling of mißehrt",
  },
  {
    head: "mislingen",
    pos: "verb",
    gloss: "to fail, to miscarry",
  },
  {
    head: "Mistrauen",
    pos: "noun",
    gloss: "mistrust, distrust",
  },
  {
    head: "Molosser",
    pos: "noun, plural",
    gloss: "the Molossians, the leading tribe of Epirus, ruled by Alexander’s mother’s house",
  },
  {
    head: "Morawa",
    pos: "proper noun",
    gloss: "the Morava, the river of Serbia and Bulgaria in the Autariatae’s country",
  },
  {
    head: "Mykale",
    pos: "proper noun",
    gloss: "Mycale, the Ionian promontory where the Greeks defeated the Persians in 479 BC",
  },
  {
    head: "nachmals",
    pos: "adverb",
    gloss: "afterwards, later",
  },
  {
    head: "nachrücken",
    pos: "verb",
    gloss: "to move up after, to follow",
  },
  {
    head: "Naxos",
    pos: "proper noun",
    gloss: "Naxos, the Cycladic island",
  },
  {
    head: "Nektanebos",
    pos: "proper noun",
    gloss: "Nectanebo II, last native pharaoh of Egypt (r. 360–343 BC), overthrown by Artaxerxes III",
  },
  {
    head: "Neoptolemos",
    pos: "proper noun",
    gloss: "Neoptolemus: a son of Arrhabaeus, brought up at Philip’s court; the father of Meleager; and Alexander’s chief of the hypaspists, who claimed descent from the Aeacids and received Armenia in 323 BC; read by context",
  },
  {
    head: "Nessosthal",
    pos: "proper noun",
    gloss: "the valley of the Nessus (Nestos), the river of Thrace",
  },
  {
    head: "Nikaia",
    pos: "proper noun",
    gloss: "Nicaea: the fortress at the eastern end of the pass of Thermopylae; and Antipater’s daughter, married to Perdiccas (322 BC); read by context",
  },
  {
    head: "Nikanor",
    pos: "proper noun",
    gloss: "Nicanor: son of Parmenion, Macedonian general; the father of Balacrus, satrap of Cilicia; Nicanor, made satrap of Cappadocia at Triparadeisus (321 BC); Ptolemy’s general Nicanor, who took Syria (320 BC); and the Stagirite Nicanor, Cassander’s commander in Munychia from 319 BC, who seized the Piraeus and was put to death by Cassander (318/317 BC); read by context",
  },
  {
    head: "Nikostratos",
    pos: "proper noun",
    gloss: "Nicostratus, the Argive commander sent with 3000 men to the Persian king against Egypt",
  },
  {
    head: "Nordufer",
    pos: "noun",
    gloss: "north bank, northern shore",
  },
  {
    head: "nächstgesessen",
    pos: "adjective",
    gloss: "nearest neighbouring, dwelling nearest",
  },
  {
    head: "Ochos",
    pos: "proper noun",
    gloss: "Ochus, personal name of Artaxerxes III (r. 359–338 BC), the Persian king who reconquered Egypt",
  },
  {
    head: "Odryser",
    pos: "noun, plural",
    gloss: "the Odrysians, the Thracian people with its kingdom between Haemus and the Hebrus",
  },
  {
    head: "odrysisch",
    pos: "adjective",
    gloss: "Odrysian, of the Thracian kingdom of the Odrysae",
  },
  {
    head: "Olympias",
    pos: "proper noun",
    gloss: "Olympias, Philip’s Epirote wife and Alexander’s mother; Polysperchon’s ally, besieged by Cassander in Pydna and put to death (316 BC)",
  },
  {
    head: "Olynth",
    pos: "proper noun",
    gloss: "Olynthus, the leading city of the Chalcidian League, destroyed by Philip in 348 BC",
  },
  {
    head: "Olynthier",
    pos: "noun, plural",
    gloss: "the Olynthians, the citizens of Olynthus",
  },
  {
    head: "Onchestos",
    pos: "proper noun",
    gloss: "Onchestus, a Boeotian town on Lake Copais",
  },
  {
    head: "Orbelos",
    pos: "proper noun",
    gloss: "the Orbelus (Belasica) mountains, boundary between Macedonia-Paeonia and Thrace",
  },
  {
    head: "Orchomenier",
    pos: "noun, plural",
    gloss: "the Orchomenians, people of Boeotian Orchomenus",
  },
  {
    head: "Orchomenos",
    pos: "proper noun",
    gloss: "Orchomenus, the old Boeotian city, rival of Thebes",
  },
  {
    head: "Orestis",
    pos: "proper noun",
    gloss: "Orestis, the canton of Upper Macedonia at the source of the Haliacmon",
  },
  {
    head: "Ormuzd",
    pos: "proper noun",
    gloss: "Ormuzd (Ahura Mazda), the god of light in the Persian religion",
  },
  {
    head: "Oropos",
    pos: "proper noun",
    gloss: "Oropus, a border town between Attica and Boeotia",
  },
  {
    head: "Orpheus",
    pos: "proper noun",
    gloss: "Orpheus, the legendary Thracian singer",
  },
  {
    head: "Ossa",
    pos: "proper noun",
    gloss: "Mount Ossa in Thessaly",
  },
  {
    head: "Paionen",
    pos: "noun, plural",
    gloss: "the Paeonians, the Thracian-related people of the upper Axius and Strymon",
  },
  {
    head: "Paionien",
    pos: "proper noun",
    gloss: "Paeonia, the Paeonians’ land in northern Macedonia",
  },
  {
    head: "Pammenes",
    pos: "proper noun",
    gloss: "Pammenes, Theban general who took 5000 men to Artabazus in 353 BC",
  },
  {
    head: "Pangaion",
    pos: "proper noun",
    gloss: "Mount Pangaeum, the gold-bearing mountain near Amphipolis, which Philip took",
  },
  {
    head: "Parition",
    pos: "noun",
    gloss: "obedience, compliance (Latin parere); the Phocians were to be forced into submission",
  },
  {
    head: "Parmenion",
    pos: "proper noun",
    gloss: "Parmenion (c. 400–330 BC), Philip’s and Alexander’s chief general",
  },
  {
    head: "Particularismus",
    pos: "noun",
    gloss: "particularism, the tendency of separate states or peoples to insist on their independence",
  },
  {
    head: "particularistisch",
    pos: "adjective",
    gloss: "particularist",
  },
  {
    head: "Patroklos",
    pos: "proper noun",
    gloss: "Patroclus, Achilles’ friend in the Iliad",
  },
  {
    head: "Pelasgos",
    pos: "proper noun",
    gloss: "Pelasgus, the legendary king of Argos from whom the Pelasgians took their name",
  },
  {
    head: "Pelion",
    pos: "proper noun",
    gloss: "Pelium, the Illyrian fortress at the western pass of Macedonia, taken by Alexander in 335 BC",
  },
  {
    head: "Pella",
    pos: "proper noun",
    gloss: "Pella, the capital of Macedonia from Archelaus on",
  },
  {
    head: "Pelopidas",
    pos: "proper noun",
    gloss: "Pelopidas, the Theban general (d. 364 BC), who freed the Cadmea and led against Thessaly and Macedon",
  },
  {
    head: "Peloponnesier",
    pos: "noun, plural",
    gloss: "the Peloponnesians",
  },
  {
    head: "Pelusion",
    pos: "proper noun",
    gloss: "Pelusium, the Egyptian border fortress on the Nile’s eastern mouth",
  },
  {
    head: "Peneios",
    pos: "proper noun",
    gloss: "the Peneius, the river of Thessaly",
  },
  {
    head: "perikleisch",
    pos: "adjective",
    gloss: "of Pericles, Periclean",
  },
  {
    head: "Perinth",
    pos: "proper noun",
    gloss: "Perinthus, the Greek city on the Propontis besieged by Philip in 340 BC",
  },
  {
    head: "Perserkrieg",
    pos: "noun",
    gloss: "a Persian war, the wars of the Greeks against Persia",
  },
  {
    head: "Perserkönig",
    pos: "noun",
    gloss: "the Persian king",
  },
  {
    head: "Persermacht",
    pos: "noun",
    gloss: "Persian power",
  },
  {
    head: "Perserreich",
    pos: "noun",
    gloss: "the Persian empire",
  },
  {
    head: "Perservolk",
    pos: "noun",
    gloss: "the Persian people",
  },
  {
    head: "Phalange",
    pos: "noun",
    gloss: "phalanx, the close order of the Macedonian infantry",
  },
  {
    head: "Pharnabazos",
    pos: "proper noun",
    gloss: "Pharnabazus, Persian satrap of Hellespontine Phrygia c. 413–370 BC",
  },
  {
    head: "Pherai",
    pos: "proper noun",
    gloss: "Pherae, the Thessalian city of the tyrants Jason and Alexander",
  },
  {
    head: "Philhellenen",
    pos: "noun, plural",
    gloss: "Philhellenes, friends of the Greeks",
  },
  {
    head: "Philippos",
    pos: "proper noun",
    gloss: "Philip (Droysen’s Greek spelling): Philip II of Macedon, and also his brother and others, among them the satrap Philip of Parthia, whom Peithon had put to death (318 BC); ambiguous",
  },
  {
    head: "Philophron",
    pos: "proper noun",
    gloss: "Philophron, the Greek commander of the Persian border fortress Pelusium",
  },
  {
    head: "Philotas",
    pos: "proper noun",
    gloss: "Philotas: son of Parmenion, Alexander’s cavalry commander; and the taxiarch Philotas, satrap of Cilicia from 323 BC; read by context",
  },
  {
    head: "phoinikisch",
    pos: "adjective",
    gloss: "Phoenician",
  },
  {
    head: "Phokier",
    pos: "noun, plural",
    gloss: "the Phocians, people of Phocis, who seized Delphi in the Third Sacred War",
  },
  {
    head: "Phokion",
    pos: "proper noun",
    gloss: "Phocion, Athenian general and statesman (c. 402–318 BC)",
  },
  {
    head: "Phokis",
    pos: "proper noun",
    gloss: "Phocis, the region of central Greece with Delphi",
  },
  {
    head: "Pindos",
    pos: "proper noun",
    gloss: "the Pindus, the mountain range between Epirus and Thessaly",
  },
  {
    head: "Plataiai",
    pos: "proper noun",
    gloss: "Plataea, the Boeotian city, scene of the Greek victory in 479 BC",
  },
  {
    head: "Plataier",
    pos: "noun, plural",
    gloss: "the Plataeans",
  },
  {
    head: "Pleurias",
    pos: "proper noun",
    gloss: "Pleurias, Illyrian prince whom Philip defeated c. 358 BC",
  },
  {
    head: "pontisch",
    pos: "adjective",
    gloss: "Pontic, of the Black Sea",
  },
  {
    head: "Propontis",
    pos: "proper noun",
    gloss: "the Propontis, the Sea of Marmara",
  },
  {
    head: "Ptolemaios",
    pos: "proper noun",
    gloss: "Ptolemy: son of Lagus, Alexander’s friend and Bodyguard, satrap of Egypt from 323 BC and later its king; and Ptolemy of Alorus, regent of Macedonia; read by context",
  },
  {
    head: "Punier",
    pos: "noun, plural",
    gloss: "the Phoenicians of Carthage, the Carthaginians",
  },
  {
    head: "Raschheit",
    pos: "noun",
    gloss: "swiftness",
  },
  {
    head: "Reichsheer",
    pos: "noun",
    gloss: "imperial army",
  },
  {
    head: "Reichsverweser",
    pos: "noun",
    gloss: "regent, imperial administrator",
  },
  {
    head: "Rhodope",
    pos: "proper noun",
    gloss: "the Rhodope mountains of Thrace",
  },
  {
    head: "Samos",
    pos: "proper noun",
    gloss: "Samos, the Ionian island",
  },
  {
    head: "Sardes",
    pos: "proper noun",
    gloss: "Sardis, the capital of Lydia and the seat of the Persian satrap",
  },
  {
    head: "Satrapie",
    pos: "noun",
    gloss: "a satrapy, a Persian province",
  },
  {
    head: "Schwerbewaffnete",
    pos: "noun, plural",
    gloss: "the heavily armed, the hoplites",
  },
  {
    head: "Seebund",
    pos: "noun",
    gloss: "a naval league, the maritime confederacy of Athens",
  },
  {
    head: "Seeherrschaft",
    pos: "noun",
    gloss: "command of the sea, naval supremacy",
  },
  {
    head: "sicilisch",
    pos: "adjective",
    gloss: "Sicilian",
  },
  {
    head: "Sidon",
    pos: "proper noun",
    gloss: "Sidon, the Phoenician city",
  },
  {
    head: "Sidonier",
    pos: "noun, plural",
    gloss: "the Sidonians",
  },
  {
    head: "Sirrhas",
    pos: "proper noun",
    gloss: "Sirrhas, the Elymiote prince allied with Arrhabaeus",
  },
  {
    head: "Skardos",
    pos: "proper noun",
    gloss: "the Scardus, the mountain range between Illyria and Macedonia",
  },
  {
    head: "Skyros",
    pos: "proper noun",
    gloss: "Scyros, the Aegean island ceded to Athens by the King’s Peace",
  },
  {
    head: "Skythen",
    pos: "noun, plural",
    gloss: "the Scythians",
  },
  {
    head: "Soldtruppe",
    pos: "noun",
    gloss: "a mercenary corps",
  },
  {
    head: "Spartaner",
    pos: "noun, plural",
    gloss: "the Spartans, the citizens of Sparta",
  },
  {
    head: "Spartanerkönig",
    pos: "noun",
    gloss: "a Spartan king",
  },
  {
    head: "Spartanerstadt",
    pos: "noun",
    gloss: "the Spartan city",
  },
  {
    head: "Staatenleben",
    pos: "noun",
    gloss: "the life of states, international life",
  },
  {
    head: "Staatsleben",
    pos: "noun",
    gloss: "political life",
  },
  {
    head: "Stratege",
    pos: "noun",
    gloss: "a strategos, a general; the Athenian board of ten generals",
  },
  {
    head: "Strymon",
    pos: "proper noun",
    gloss: "the Strymon, the river of Thrace and Macedonia",
  },
  {
    head: "Subsidien",
    pos: "noun, plural",
    gloss: "subsidies, money payments by one power to another",
  },
  {
    head: "Susa",
    pos: "proper noun",
    gloss: "Susa, the Persian capital in Elam",
  },
  {
    head: "Sybaris",
    pos: "proper noun",
    gloss: "Sybaris, the Greek city of southern Italy, destroyed by Croton in 510 BC",
  },
  {
    head: "Syrakus",
    pos: "proper noun",
    gloss: "Syracuse, the leading Greek city of Sicily",
  },
  {
    head: "Syrmos",
    pos: "proper noun",
    gloss: "Syrmus, king of the Triballians, defeated by Alexander in 335 BC",
  },
  {
    head: "Syrte",
    pos: "proper noun",
    gloss: "the Syrtes, the gulfs on the North African coast",
  },
  {
    head: "Söldnerthum",
    pos: "noun",
    gloss: "the mercenary system, mercenaryism",
  },
  {
    head: "Tainaron",
    pos: "proper noun",
    gloss: "Taenarum, the southern cape of the Peloponnese",
  },
  {
    head: "Tamos",
    pos: "proper noun",
    gloss: "Tamos, an Egyptian admiral in Persian service",
  },
  {
    head: "Tarentiner",
    pos: "noun, plural",
    gloss: "the Tarentines, people of Tarentum",
  },
  {
    head: "Taulantiner",
    pos: "noun, plural",
    gloss: "the Taulantians, an Illyrian people on the Adriatic coast",
  },
  {
    head: "Tauros",
    pos: "proper noun",
    gloss: "the Taurus mountains of southern Asia Minor",
  },
  {
    head: "Tempelland",
    pos: "noun",
    gloss: "temple land, land belonging to a sanctuary",
  },
  {
    head: "Tempelräuber",
    pos: "noun",
    gloss: "a temple robber, a looter of sanctuary treasures",
  },
  {
    head: "Tenedos",
    pos: "proper noun",
    gloss: "Tenedos, the island off the Troad",
  },
  {
    head: "Tennes",
    pos: "proper noun",
    gloss: "Tennes, king of Sidon who revolted against Persia c. 351 BC",
  },
  {
    head: "Teres",
    pos: "proper noun",
    gloss: "Teres, the founder of the Odrysian kingdom of Thrace",
  },
  {
    head: "Thebaner",
    pos: "noun, plural",
    gloss: "the Thebans",
  },
  {
    head: "Theilfürstenthum",
    pos: "noun",
    gloss: "a partial principality, a petty principality",
  },
  {
    head: "Thespiai",
    pos: "proper noun",
    gloss: "Thespiae, a Boeotian city",
  },
  {
    head: "Thespier",
    pos: "noun, plural",
    gloss: "the Thespians",
  },
  {
    head: "Thessaler",
    pos: "noun, plural",
    gloss: "the Thessalians",
  },
  {
    head: "Thessalien",
    pos: "proper noun",
    gloss: "Thessaly",
  },
  {
    head: "Thessalos",
    pos: "proper noun",
    gloss: "Thessalus, the actor who served as Alexander’s go-between with Pixodarus",
  },
  {
    head: "Thrakerkönig",
    pos: "noun",
    gloss: "a Thracian king",
  },
  {
    head: "Thronerbe",
    pos: "noun",
    gloss: "heir to the throne",
  },
  {
    head: "Timoleon",
    pos: "proper noun",
    gloss: "Timoleon of Corinth, the liberator of Sicily",
  },
  {
    head: "Tissaphernes",
    pos: "proper noun",
    gloss: "Tissaphernes, Persian satrap in Sardis",
  },
  {
    head: "Triballer",
    pos: "noun, plural",
    gloss: "the Triballians, the Thracian-Illyrian people between Haemus and the Danube",
  },
  {
    head: "Triballerfürst",
    pos: "noun",
    gloss: "the Triballian prince",
  },
  {
    head: "Turanier",
    pos: "noun, plural",
    gloss: "the Turanians, the nomadic enemies of the Iranians in Persian legend",
  },
  {
    head: "Tyrannis",
    pos: "noun",
    gloss: "tyranny, rule by a tyrant",
  },
  {
    head: "Umwallung",
    pos: "noun",
    gloss: "enclosure by a wall",
  },
  {
    head: "ungeeint",
    pos: "adjective",
    gloss: "not united, disunited",
  },
  {
    head: "Unterhandlung",
    pos: "noun",
    gloss: "negotiation",
  },
  {
    head: "Usurpation",
    pos: "noun",
    gloss: "usurpation",
  },
  {
    head: "verknechtet",
    pos: "adjective",
    gloss: "enslaved",
  },
  {
    head: "Verschanzung",
    pos: "noun",
    gloss: "an entrenchment",
  },
  {
    head: "Vliess",
    pos: "noun",
    gloss: "the Golden Fleece",
  },
  {
    head: "vollauf",
    pos: "adverb",
    gloss: "fully, amply",
  },
  {
    head: "vorauf",
    pos: "adverb",
    gloss: "ahead, in front",
  },
  {
    head: "vorausgesandt",
    pos: "adjective",
    gloss: "sent ahead",
  },
  {
    head: "Willkühr",
    pos: "noun",
    gloss: "arbitrariness, arbitrary will",
  },
  {
    head: "willkührlich",
    pos: "adjective",
    gloss: "arbitrary",
  },
  {
    head: "Wurfgeschütz",
    pos: "noun",
    gloss: "a missile engine, catapult",
  },
  {
    head: "Xerxes",
    pos: "proper noun",
    gloss: "Xerxes I, king of Persia (r. 486–465 BC)",
  },
  {
    head: "Zarathustra",
    pos: "proper noun",
    gloss: "Zarathustra (Zoroaster), the prophet of the Persian religion",
  },
  {
    head: "Zerrüttung",
    pos: "noun",
    gloss: "disruption, breakdown",
  },
  {
    head: "zurückwerfen",
    pos: "verb",
    gloss: "to throw back, to repel",
  },
  {
    head: "Perdikkas",
    pos: "proper noun",
    gloss: "Perdiccas: name of Macedonian kings, chiefly Perdiccas II (d. c. 413 BC) and Perdiccas III (d. 359 BC), Philip II’s elder brother; and Perdiccas son of Orontes, Alexander’s Bodyguard and chiliarch, regent of the empire from 323 BC until his murder in 320 BC; read by context",
  },
  {
    head: "Philipp",
    pos: "proper noun",
    gloss: "Philip II of Macedon (r. 359–336 BC), Alexander’s father, who made Macedonia master of Greece; Droysen’s “King Philip” of the years after 323 BC is Philip III Arrhidaeus, Alexander’s half-brother",
  },
  {
    head: "Dareios",
    pos: "proper noun",
    gloss: "Darius: Darius I (r. 522–486 BC) and Darius II (r. 423–404 BC), Persian kings; Darius III Codomannus (r. 336–330 BC) comes later; read the ordinal",
  },
  {
    head: "Platon",
    pos: "proper noun",
    gloss: "Plato (c. 428–348 BC), the Athenian philosopher and his school, the Academy",
  },
  {
    head: "Aristoteles",
    pos: "proper noun",
    gloss: "Aristotle (384–322 BC), the philosopher from Stagira, Alexander’s tutor",
  },
  {
    head: "Makedonien",
    pos: "proper noun",
    gloss: "Macedonia, the kingdom north of Thessaly ruled by the house of the Argeadae",
  },
  {
    head: "Illyrien",
    pos: "proper noun",
    gloss: "Illyria, the mountainous country of the western Balkans between the Adriatic and Macedonia",
  },
  {
    head: "Thrakien",
    pos: "proper noun",
    gloss: "Thrace, the country east of Macedonia between the Aegean, the Black Sea and the Danube",
  },
  {
    head: "Kilikien",
    pos: "proper noun",
    gloss: "Cilicia, the Persian satrapy in southeastern Asia Minor",
  },
  {
    head: "Arkadien",
    pos: "proper noun",
    gloss: "Arcadia, the mountain country of the central Peloponnese",
  },
  {
    head: "Thermopylen",
    pos: "proper noun",
    gloss: "Thermopylae, the pass between Thessaly and Locris, the gateway to southern Greece",
  },
  {
    head: "Attika",
    pos: "proper noun",
    gloss: "Attica, the territory of Athens",
  },
  {
    head: "Byzanz",
    pos: "proper noun",
    gloss: "Byzantium, the Megarian city on the Bosporus, besieged by Philip in 340 BC",
  },
  {
    head: "Peloponnes",
    pos: "proper noun",
    gloss: "the Peloponnese, the southern peninsula of Greece",
  },
  {
    head: "Aegypten",
    pos: "proper noun",
    gloss: "Egypt, the Nile kingdom, a Persian satrapy until 404, independent 404–343 BC and then Persian again",
  },
  {
    head: "Theben",
    pos: "proper noun",
    gloss: "Thebes, the principal city of Boeotia, which Alexander destroyed in 335 BC",
  },
  {
    head: "Korinth",
    pos: "proper noun",
    gloss: "Corinth, the Greek city on the Isthmus, seat of the League of Corinth",
  },
  {
    head: "Donau",
    pos: "proper noun",
    gloss: "the Danube, the great river of the north, called by the Greeks the Istros",
  },
  {
    head: "Satrap",
    pos: "noun",
    gloss: "a satrap, a Persian provincial governor",
  },
  {
    head: "Abulites",
    pos: "proper noun",
    gloss: "Abulites, Persian satrap of Susiana, who surrendered Susa to Alexander (331 BC); his son Oxathres led the Susians at Gaugamela",
  },
  {
    head: "Abydos",
    pos: "proper noun",
    gloss: "Abydos, Greek city on the Asian shore of the Hellespont, Alexander’s crossing point and a Macedonian bridgehead",
  },
  {
    head: "Achaimeniden",
    pos: "proper noun, plural",
    gloss: "the Achaemenids, the Persian royal house descended from Achaemenes, to which Cyrus and Darius belonged",
  },
  {
    head: "Ada",
    pos: "proper noun",
    gloss: "Ada, Carian princess, sister of Mausolus and Pixodarus, who ruled Caria, was driven out to Alinda and was adopted by Alexander as ‘mother’",
  },
  {
    head: "Adrasteia",
    pos: "proper noun",
    gloss: "Adrasteia, the plain and town in the Troad near the mouth of the Granicus",
  },
  {
    head: "Agathon",
    pos: "proper noun",
    gloss: "Agathon: son of Thyrimmas, commander of the Odrysian Thracian cavalry; Droysen also makes the Agathon left to hold the citadel of Babylon (331 BC) Parmenion’s brother; ambiguous, read by context",
  },
  {
    head: "Agema",
    pos: "noun",
    gloss: "agema, the royal guard: the first taxis of the Hypaspists, and likewise the royal ile of the Companion cavalry",
  },
  {
    head: "Agis",
    pos: "proper noun",
    gloss: "Agis III, king of Sparta (r. 338–331 BC), who led the Greek rising against Macedon and fell at Megalopolis",
  },
  {
    head: "Ake",
    pos: "proper noun",
    gloss: "Acre (Ake, later Ptolemais), Phoenician coastal city that closes the entrance to Palestinian Syria",
  },
  {
    head: "Aelteste",
    pos: "noun",
    gloss: "elder, the eldest; the elders, the notables (Aeltesten)",
  },
  {
    head: "Aegypter",
    pos: "noun",
    gloss: "an Egyptian; the Egyptians",
  },
  {
    head: "Aiolis",
    pos: "proper noun",
    gloss: "Aeolis, the Aeolian Greek coast of north-western Asia Minor",
  },
  {
    head: "Aischines",
    pos: "proper noun",
    gloss: "Aeschines, Athenian orator (c. 390–c. 322 BC), the Macedonian party’s leader and Demosthenes’ rival",
  },
  {
    head: "Alexanderdrachme",
    pos: "noun",
    gloss: "the Alexander drachma, the silver unit of account that Alexander made the standard currency of his whole empire",
  },
  {
    head: "Alexandreia",
    pos: "proper noun",
    gloss: "Alexandria, the city in Egypt that Alexander founded on the coast opposite Pharos (331 BC); also the name of later Alexander foundations",
  },
  {
    head: "Alinda",
    pos: "proper noun",
    gloss: "Alinda, mountain fortress in Caria, the last refuge of the dispossessed queen Ada",
  },
  {
    head: "Alkimachos",
    pos: "proper noun",
    gloss: "Alcimachus, brother of Lysimachus, sent by Alexander to the Aeolian and Ionian cities to abolish oligarchies (334 BC)",
  },
  {
    head: "Alttyros",
    pos: "proper noun",
    gloss: "Old Tyre, the settlement on the mainland opposite the island city, with its temple of Heracles",
  },
  {
    head: "Ammonion",
    pos: "proper noun",
    gloss: "the Ammonion, the temple and oracle of Zeus Ammon in the Siwa oasis, which Alexander visited (331 BC)",
  },
  {
    head: "Amminapes",
    pos: "proper noun",
    gloss: "Amminapes, Egyptian-Persian official whom Alexander kept in honour with Mazaces after Tyre and Gaza",
  },
  {
    head: "Amphoteros",
    pos: "proper noun",
    gloss: "Amphoterus, Macedonian commander, brother of Craterus, who led the fleet in the Aegean against Persian-held islands (333–332 BC)",
  },
  {
    head: "Anchiale",
    pos: "proper noun",
    gloss: "Anchiale, a city of Cilicia near Tarsus, said to have been founded by Sardanapalus",
  },
  {
    head: "Andromachos",
    pos: "proper noun",
    gloss: "Andromachus: Cyprian admiral who blockaded the northern harbour of Tyre; Droysen also names a Macedonian officer who governed Syria and was killed by the Samaritans (331 BC); ambiguous, read by context",
  },
  {
    head: "Andromenes",
    pos: "proper noun",
    gloss: "Andromenes, a Macedonian of Stymphaea, father of the phalanx commanders Amyntas, Simmias and Polemon",
  },
  {
    head: "Andronikos",
    pos: "proper noun",
    gloss: "Andronicus, a Macedonian noble, brother-in-law of Cleitus the Black, sent with Artabazus to Darius’ Greek mercenaries",
  },
  {
    head: "Antigonos",
    pos: "proper noun",
    gloss: "Antigonus Monophthalmus (‘the One-Eyed’), Alexander’s satrap of Phrygia and later one of the Successors and a king",
  },
  {
    head: "Antiochos",
    pos: "proper noun",
    gloss: "Antiochus: a Macedonian noble, father of Amyntas and Heraclides, the cavalry officers who left Pella after Philip’s death; and the father of Seleucus; read by context",
  },
  {
    head: "Apollonides",
    pos: "proper noun",
    gloss: "Apollonides: head of the oligarchy of Chios, overthrown when Alexander’s fleet arrived (332 BC); Eumenes’ cavalry commander, who went over to Antigonus in battle (320 BC); and Polysperchon’s officer, who put a Macedonian garrison into Argos (318 BC); read by context",
  },
  {
    head: "Arachosien",
    pos: "proper noun",
    gloss: "Arachosia, the Persian province in the east of Iran (around Kandahar)",
  },
  {
    head: "Arados",
    pos: "proper noun",
    gloss: "Aradus (Arvad), Phoenician island city whose king and fleet came over to Alexander (332 BC)",
  },
  {
    head: "Aretas",
    pos: "proper noun",
    gloss: "Aretas, commander of the Sarissophoroi, the last cavalry in Alexander’s second line at Gaugamela",
  },
  {
    head: "Areia",
    pos: "proper noun",
    gloss: "Aria (Areia), the Persian province in the east of Iran, with Satibarzanes as satrap",
  },
  {
    head: "Ariana",
    pos: "proper noun",
    gloss: "Ariana, the Iranian lands east of the Persian desert, the home of Aryan peoples",
  },
  {
    head: "Araxes",
    pos: "proper noun",
    gloss: "the Araxes (Pulwar), river of Persis on the way to Persepolis",
  },
  {
    head: "Aristandros",
    pos: "proper noun",
    gloss: "Aristander of Telmessus, Alexander’s seer, who interpreted his omens",
  },
  {
    head: "Aristomenes",
    pos: "proper noun",
    gloss: "Aristomenes, Persian officer sent by the Persian admirals with a squadron into the Hellespont (333 BC)",
  },
  {
    head: "Ariston",
    pos: "proper noun",
    gloss: "Ariston, a Paeonian prince, commander of the Paeonian cavalry in Alexander’s army",
  },
  {
    head: "Aristonikos",
    pos: "proper noun",
    gloss: "Aristonicus: tyrant of Methymna on Lesbos, driven out in 333–332 BC; and Aristonicus of Marathon, Athenian orator put to death with Hyperides (322 BC); read by context",
  },
  {
    head: "Ariobarzanes",
    pos: "proper noun",
    gloss: "Ariobarzanes, Persian satrap of Persis, who held the Persian Gates against Alexander (330 BC); also a son of Artabazus",
  },
  {
    head: "Arkonnesos",
    pos: "proper noun",
    gloss: "Arconnesus, an island off Halicarnassus where the Persians held out",
  },
  {
    head: "Arrian",
    pos: "proper noun",
    gloss: "Arrian (Flavius Arrianus), second-century AD Greek historian, whose Anabasis is the best source on Alexander",
  },
  {
    head: "Arsites",
    pos: "proper noun",
    gloss: "Arsites, Persian hyparch of Hellespontine Phrygia, who fought at the Granicus and later killed himself",
  },
  {
    head: "Artabelos",
    pos: "proper noun",
    gloss: "Artabelus, son of Mazaeus, who fled with Darius to Ecbatana",
  },
  {
    head: "Asandros",
    pos: "proper noun",
    gloss: "Asander: Parmenion’s brother, made satrap of Lydia (334 BC); and the Asander who held Caria from 323 BC; read by context",
  },
  {
    head: "Asklepiodoros",
    pos: "proper noun",
    gloss: "Asclepiodorus: Macedonian officer who commanded Thracian horsemen and was set over the tribute of Babylon (331 BC); the secretary who wrote Eurydice’s speech against Antipater (321 BC); Asander’s general, who conquered Cappadocia as far as the Pontus; and the Asclepiodorus whom Antigonus made satrap of Persis (316 BC); read by context",
  },
  {
    head: "Aspendos",
    pos: "proper noun",
    gloss: "Aspendus, Greek city of Pamphylia on the Eurymedon, which submitted to Alexander (334 BC)",
  },
  {
    head: "Atizyes",
    pos: "proper noun",
    gloss: "Atizyes, Persian satrap of Greater Phrygia, who fell at Issus",
  },
  {
    head: "Atropates",
    pos: "proper noun",
    gloss: "Atropates, Persian satrap of Media, who led the Medes at Gaugamela and later served Alexander",
  },
  {
    head: "Autophradates",
    pos: "proper noun",
    gloss: "Autophradates, Persian satrap of Lydia and admiral of the Great King’s Aegean fleet with Pharnabazus",
  },
  {
    head: "Azemilkos",
    pos: "proper noun",
    gloss: "Azemilcus (Azemilchus), king of Tyre, who was away with the Persian fleet when Alexander besieged the city",
  },
  {
    head: "Babehan",
    pos: "proper noun",
    gloss: "Babehan (modern Behbahan), a town on the high road from the Uxian passes into Persis",
  },
  {
    head: "Bagisthanes",
    pos: "proper noun",
    gloss: "Bagistanes of Babylon, a Persian noble who fled with Darius from Arbela",
  },
  {
    head: "Balakros",
    pos: "proper noun",
    gloss: "Balacrus, Macedonian officer, in command of the allied light troops and later satrap of Cilicia",
  },
  {
    head: "Barsaentes",
    pos: "proper noun",
    gloss: "Barsaentes, Persian satrap of Arachosia and Drangiana, a conspirator in Darius’ murder",
  },
  {
    head: "Bessos",
    pos: "proper noun",
    gloss: "Bessus, satrap of Bactria, who seized and killed Darius (330 BC) and took the royal title",
  },
  {
    head: "Blachfeld",
    pos: "noun",
    gloss: "open plain, flat level country",
  },
  {
    head: "Bottiaia",
    pos: "proper noun",
    gloss: "Bottiaea, the Macedonian coastal region on the Thermaic Gulf; the ile of Heraclides was named after it",
  },
  {
    head: "Bumodos",
    pos: "proper noun",
    gloss: "the Bumodus, a river near Gaugamela",
  },
  {
    head: "Byblos",
    pos: "proper noun",
    gloss: "Byblus (Gebal), Phoenician coastal city, which went over to Alexander (332 BC)",
  },
  {
    head: "Curtius",
    pos: "proper noun",
    gloss: "Quintus Curtius Rufus, Roman historian of Alexander (first century AD)",
  },
  {
    head: "Daer",
    pos: "noun, plural",
    gloss: "the Dahae, nomads of the Aral Sea steppe, who sent horsemen to Darius",
  },
  {
    head: "Damaskos",
    pos: "proper noun",
    gloss: "Damascus, Syrian city to which Darius sent his treasure and baggage, captured by Parmenion (333 BC)",
  },
  {
    head: "Daskylion",
    pos: "proper noun",
    gloss: "Dascylium, the seat of the Persian satrap of Hellespontine Phrygia",
  },
  {
    head: "Datames",
    pos: "proper noun",
    gloss: "Datames, Persian officer sent with ten triremes to the Cyclades (333 BC)",
  },
  {
    head: "December",
    pos: "noun",
    gloss: "December (Dezember)",
  },
  {
    head: "Drangiana",
    pos: "proper noun",
    gloss: "Drangiana, the Persian province in the east of Iran (Seistan)",
  },
  {
    head: "Ekbatana",
    pos: "proper noun",
    gloss: "Ecbatana, the capital of Media and summer residence of the Persian kings",
  },
  {
    head: "Enylos",
    pos: "proper noun",
    gloss: "Enylus, king of Byblus, who led its ships with the Persian fleet",
  },
  {
    head: "Erdrückens",
    pos: "noun",
    gloss: "Erdrücken (‘earth-ridge’), the ridge of land on which Gaza was built",
  },
  {
    head: "Fahiyan",
    pos: "proper noun",
    gloss: "Fahiyan, a plain on the Persian highway between the Uxian passes and Persepolis",
  },
  {
    head: "Fahrstraße",
    pos: "noun",
    gloss: "a carriage road, a made road for vehicles",
  },
  {
    head: "Gaugamela",
    pos: "proper noun",
    gloss: "Gaugamela, village in Assyria near the Bumodus, where Alexander defeated Darius (331 BC)",
  },
  {
    head: "Gerostratos",
    pos: "proper noun",
    gloss: "Gerostratus, king of Aradus, who led its ships with the Persian fleet",
  },
  {
    head: "Glaukippos",
    pos: "proper noun",
    gloss: "Glaucippus, a notable Milesian who offered Alexander the surrender of Miletus (334 BC)",
  },
  {
    head: "Gordion",
    pos: "proper noun",
    gloss: "Gordium, the old Phrygian capital on the Sangarius, with its Gordian knot",
  },
  {
    head: "Grossphrygien",
    pos: "proper noun",
    gloss: "Greater Phrygia, the inland Phrygian satrapy of the Persian empire",
  },
  {
    head: "Hegelochos",
    pos: "proper noun",
    gloss: "Hegelochus, Macedonian officer, commander of Alexander’s fleet in the Aegean and a cavalry leader at Gaugamela",
  },
  {
    head: "Hekatompylos",
    pos: "proper noun",
    gloss: "Hecatompylus (‘hundred gates’), the capital of Parthia on the road east of the Caspian Gates",
  },
  {
    head: "Hephaistion",
    pos: "proper noun",
    gloss: "Hephaestion, son of Amyntor, Alexander’s closest friend and a Companion",
  },
  {
    head: "Herakleides",
    pos: "proper noun",
    gloss: "Heraclides: Macedonian cavalry officer, son of Antiochus, who led the ile of Bottiaea; ambiguous, read by context",
  },
  {
    head: "Herakleion",
    pos: "proper noun",
    gloss: "the Heracleion, the temple of Heracles (Melqart) at Tyre",
  },
  {
    head: "Herakleitos",
    pos: "proper noun",
    gloss: "Heraclitus, early Greek philosopher of Ephesus",
  },
  {
    head: "Hyparch",
    pos: "noun",
    gloss: "hyparch, a subordinate governor or sub-satrap under a Persian satrap; in 323 BC Meleager’s office as Perdiccas’ deputy",
  },
  {
    head: "Hypereides",
    pos: "proper noun",
    gloss: "Hypereides, Athenian orator and opponent of Macedon (389–322 BC)",
  },
  {
    head: "Hyrkanien",
    pos: "proper noun",
    gloss: "Hyrcania, the Persian province south-east of the Caspian Sea",
  },
  {
    head: "Ilion",
    pos: "proper noun",
    gloss: "Ilium (Ilion), the town on the site of Troy",
  },
  {
    head: "Issos",
    pos: "proper noun",
    gloss: "Issus, city on the Cilician Gulf near which Alexander defeated Darius (333 BC)",
  },
  {
    head: "Kalas",
    pos: "proper noun",
    gloss: "Calas, son of Harpalus, commander of the Thessalian cavalry and later satrap of Hellespontine Phrygia; in Book Two also Cassander’s strategus Calas, sent against Polysperchon",
  },
  {
    head: "Kallisthenes",
    pos: "proper noun",
    gloss: "Callisthenes of Olynthus, nephew of Aristotle and court historian of Alexander",
  },
  {
    head: "Kalchedon",
    pos: "proper noun",
    gloss: "Chalcedon, Greek city on the Bosporus (an envoy came from it to Darius)",
  },
  {
    head: "Kaunos",
    pos: "proper noun",
    gloss: "Caunus, Carian port on the coast opposite Rhodes",
  },
  {
    head: "Kelah",
    pos: "proper noun",
    gloss: "Kelah (‘castle’), part of the name Kelah-i-Sefid, a rock fortress in Persis blocking a valley",
  },
  {
    head: "Kelainai",
    pos: "proper noun",
    gloss: "Celaenae, old city of Phrygia at the source of the Maeander, where Xerxes had built a stronghold",
  },
  {
    head: "Klazomenai",
    pos: "proper noun",
    gloss: "Clazomenae, an Ionian Greek city on the Gulf of Smyrna",
  },
  {
    head: "Kleandros",
    pos: "proper noun",
    gloss: "Cleander, Macedonian officer who led the veteran mercenaries; also the officer sent to Arabia; ambiguous, read by context",
  },
  {
    head: "Klearchos",
    pos: "proper noun",
    gloss: "Clearchus, Macedonian commander of the archers; also Clearchus, son of the strategus Nausicles, a rich Athenian condemned with Phocion (318 BC)",
  },
  {
    head: "Koinos",
    pos: "proper noun",
    gloss: "Coenus, son of Polemocrates, Macedonian general commanding a phalanx taxis",
  },
  {
    head: "Koilesyrien",
    pos: "proper noun",
    gloss: "Coele-Syria (‘Hollow Syria’), the Syrian lands behind Phoenicia",
  },
  {
    head: "Koiranos",
    pos: "proper noun",
    gloss: "Coeranus of Beroea, Alexander’s paymaster of the Phoenician and Syrian lands (333 BC)",
  },
  {
    head: "Krateros",
    pos: "proper noun",
    gloss: "Craterus, Macedonian general commanding a phalanx taxis, Alexander’s trusted lieutenant; after Alexander’s death Prostates of the kingship and Antipater’s partner in Europe; fell against Eumenes in 321 BC",
  },
  {
    head: "Kroisos",
    pos: "proper noun",
    gloss: "Croesus, last king of Lydia, famous for his wealth",
  },
  {
    head: "Lampsakos",
    pos: "proper noun",
    gloss: "Lampsacus, Greek city on the Hellespont, spared by Alexander after intercession by Anaximenes",
  },
  {
    head: "Lykien",
    pos: "proper noun",
    gloss: "Lycia, the mountainous coastal region of south-western Asia Minor",
  },
  {
    head: "Lykos",
    pos: "proper noun",
    gloss: "Lykos, a Greek name: of several rivers, among them the Lycus (Greater Zab) of Assyria east of Nineveh; and of a figure of Greek legend and cult, whom Usener takes to mean ‘light-bringer’: the brother of Nykteus at Thebes, the son of Pandion driven from Athens by Aigeus, the hero of the Lykeion and of the Athenian law courts",
  },
  {
    head: "Magnesia",
    pos: "proper noun",
    gloss: "Magnesia on the Maeander, the city in northern Caria that surrendered to Alexander (334 BC)",
  },
  {
    head: "Maiandros",
    pos: "proper noun",
    gloss: "the Maeander, the winding river of Caria and Ionia",
  },
  {
    head: "Mallos",
    pos: "proper noun",
    gloss: "Mallus, city on the plain of Cilicia, where Alexander learnt of Darius’ approach",
  },
  {
    head: "Maroneia",
    pos: "proper noun",
    gloss: "Maronea, Greek coastal city in Thrace",
  },
  {
    head: "Mazaios",
    pos: "proper noun",
    gloss: "Mazaeus, Persian satrap of Syria and commander at Gaugamela, who surrendered Babylon and was kept as its satrap",
  },
  {
    head: "Mazakes",
    pos: "proper noun",
    gloss: "Mazaces, Persian satrap of Egypt, who surrendered Memphis to Alexander (332 BC)",
  },
  {
    head: "Meleagros",
    pos: "proper noun",
    gloss: "Meleager, son of Neoptolemus, Macedonian general commanding a phalanx taxis; in 323 BC leader of the infantry against the cavalry, then Perdiccas’ hyparch, put to death after the lustration of the army; also Meleager, friend of Peithon, who with Menoetas tried to rally Peithon’s followers and fell (316 BC)",
  },
  {
    head: "Menandros",
    pos: "proper noun",
    gloss: "Menander, one of the Companions, general of the mercenaries and later satrap of Lydia",
  },
  {
    head: "Menes",
    pos: "proper noun",
    gloss: "Menes of Pella, whom Alexander set over Syria, Phoenicia and Cilicia (331 BC)",
  },
  {
    head: "Menidas",
    pos: "proper noun",
    gloss: "Menidas, Macedonian officer commanding Greek mercenary horse",
  },
  {
    head: "Menon",
    pos: "proper noun",
    gloss: "Menon: made satrap of Coele-Syria by Alexander (332 BC); and Menon of Pharsalus, the Thessalian hipparch who fought for the Greeks in the Lamian War and fell against Polysperchon (321 BC); read by context",
  },
  {
    head: "Methymna",
    pos: "proper noun",
    gloss: "Methymna, city on Lesbos",
  },
  {
    head: "Milyas",
    pos: "proper noun",
    gloss: "Milyas, the mountain district between Lycia and Phrygia",
  },
  {
    head: "Mitylene",
    pos: "proper noun",
    gloss: "Mytilene, chief city of Lesbos, which joined the Macedonian League",
  },
  {
    head: "Mithrines",
    pos: "proper noun",
    gloss: "Mithrenes, Persian commander of the citadel of Sardis, who surrendered it to Alexander (334 BC)",
  },
  {
    head: "Mithrobuzanes",
    pos: "proper noun",
    gloss: "Mithrobuzanes, Persian hyparch of Cappadocia, killed at the Granicus",
  },
  {
    head: "Myndos",
    pos: "proper noun",
    gloss: "Myndus, Carian city west of Halicarnassus",
  },
  {
    head: "Myriandros",
    pos: "proper noun",
    gloss: "Myriandrus, Syrian port on the Gulf of Issus, where Alexander halted before the battle of Issus",
  },
  {
    head: "Nabarzanes",
    pos: "proper noun",
    gloss: "Nabarzanes, Darius’ chiliarch, who took part in the conspiracy against him (330 BC)",
  },
  {
    head: "Nearchos",
    pos: "proper noun",
    gloss: "Nearchus, Cretan-born friend of Alexander, satrap of Lycia and Pamphylia and later the admiral of the Indian voyage",
  },
  {
    head: "Ninive",
    pos: "proper noun",
    gloss: "Nineveh, the old Assyrian capital, on the Tigris",
  },
  {
    head: "Nilarm",
    pos: "noun",
    gloss: "an arm of the Nile (the Pelusiac arm)",
  },
  {
    head: "Omares",
    pos: "proper noun",
    gloss: "Omares, Persian commander at the Granicus",
  },
  {
    head: "Oxathres",
    pos: "proper noun",
    gloss: "Oxathres, brother of Darius III, who commanded the royal guard at Gaugamela",
  },
  {
    head: "Othontopates",
    pos: "proper noun",
    gloss: "Othontopates (Orontobates), Persian commander of Halicarnassus and satrap of Caria",
  },
  {
    head: "Pamphylien",
    pos: "proper noun",
    gloss: "Pamphylia, the coastal region of south-western Asia Minor between Lycia and Cilicia",
  },
  {
    head: "Parthien",
    pos: "proper noun",
    gloss: "Parthia, the Persian province south-east of the Caspian Sea",
  },
  {
    head: "Pasargadai",
    pos: "proper noun",
    gloss: "Pasargadae, the old Persian capital and burial place of Cyrus",
  },
  {
    head: "Pasitigris",
    pos: "proper noun",
    gloss: "the Pasitigris, river of Susiana flowing into the Persian Gulf",
  },
  {
    head: "Perge",
    pos: "proper noun",
    gloss: "Perge, city of Pamphylia",
  },
  {
    head: "Perrhaiber",
    pos: "noun, plural",
    gloss: "the Perrhaebians, a people of northern Thessaly",
  },
  {
    head: "Persepolis",
    pos: "proper noun",
    gloss: "Persepolis, the royal city of the Persian kings in Persis, taken and burned by Alexander (330 BC)",
  },
  {
    head: "Persis",
    pos: "proper noun",
    gloss: "Persis, Persia proper, the home province of the Persian kings (Fars)",
  },
  {
    head: "Perserheer",
    pos: "noun",
    gloss: "the Persian army",
  },
  {
    head: "Phaselis",
    pos: "proper noun",
    gloss: "Phaselis, Greek city on the coast of Lycia",
  },
  {
    head: "Philoxenos",
    pos: "proper noun",
    gloss: "Philoxenus, Alexander’s tax-collector for the satrapies west of the Taurus; satrap of Cilicia, confirmed at Triparadeisus (321 BC)",
  },
  {
    head: "Phoinikien",
    pos: "proper noun",
    gloss: "Phoenicia, the Levantine coast of the Phoenician cities Tyre, Sidon, Aradus and Byblus",
  },
  {
    head: "Phrataphernes",
    pos: "proper noun",
    gloss: "Phrataphernes, Persian satrap of Parthia and Hyrcania, who led Parthians at Gaugamela and surrendered to Alexander",
  },
  {
    head: "Phthatempel",
    pos: "noun",
    gloss: "the temple of Ptah (Phtha) at Memphis",
  },
  {
    head: "Pinaros",
    pos: "proper noun",
    gloss: "the Pinarus, river in Cilicia on which the battle of Issus was fought (333 BC)",
  },
  {
    head: "Pisider",
    pos: "noun, plural",
    gloss: "the Pisidians, a mountain people of southern Asia Minor",
  },
  {
    head: "Pitane",
    pos: "proper noun",
    gloss: "Pitane, Aeolian city on the coast of Mysia",
  },
  {
    head: "Pixodaros",
    pos: "proper noun",
    gloss: "Pixodarus, brother of Ada, who drove her out and ruled Caria (340–335 BC)",
  },
  {
    head: "Pnytagoras",
    pos: "proper noun",
    gloss: "Pnytagoras, king of Salamis in Cyprus, whose ships joined Alexander at Tyre",
  },
  {
    head: "Protesilaos",
    pos: "proper noun",
    gloss: "Protesilaus, the first Greek to fall at Troy, whose tomb was on the Thracian Chersonese",
  },
  {
    head: "Proteas",
    pos: "proper noun",
    gloss: "Proteas, Macedonian naval commander under Antipater, who watched the Persian squadron at Siphnos (333 BC)",
  },
  {
    head: "Ragai",
    pos: "proper noun",
    gloss: "Rhagae, city of Media near modern Tehran, at the entrance to the Caspian Gates",
  },
  {
    head: "Rheomithres",
    pos: "proper noun",
    gloss: "Rheomithres, Persian noble and commander at the Granicus, killed at Issus",
  },
  {
    head: "Rhebulas",
    pos: "proper noun",
    gloss: "Rhebulas, a Thracian prince named on an Attic inscription",
  },
  {
    head: "Rhoisakes",
    pos: "proper noun",
    gloss: "Rhoesaces, Persian noble who nearly killed Alexander at the Granicus",
  },
  {
    head: "Rhoiteion",
    pos: "proper noun",
    gloss: "Rhoeteum, coastal town of the Troad",
  },
  {
    head: "Sabakes",
    pos: "proper noun",
    gloss: "Sabaces, Persian satrap of Egypt, who fell at Issus",
  },
  {
    head: "Sagalassos",
    pos: "proper noun",
    gloss: "Sagalassus, city of Pisidia, stormed by Alexander (334 BC)",
  },
  {
    head: "Salmakis",
    pos: "proper noun",
    gloss: "the Salmacis, the citadel of Halicarnassus, held by the Persians after the city fell",
  },
  {
    head: "Sangarios",
    pos: "proper noun",
    gloss: "the Sangarius, river of Phrygia flowing to the Black Sea",
  },
  {
    head: "Sardanapal",
    pos: "proper noun",
    gloss: "Sardanapalus, legendary king of Assyria",
  },
  {
    head: "Sardeis",
    pos: "proper noun",
    gloss: "Sardis, old Lydian capital and Persian satrapal seat, surrendered to Alexander (334 BC)",
  },
  {
    head: "Satibarzanes",
    pos: "proper noun",
    gloss: "Satibarzanes, Persian satrap of Aria, who surrendered to Alexander and later revolted",
  },
  {
    head: "Sefid",
    pos: "proper noun",
    gloss: "Sefid (‘white’), in the name Kelah-i-Sefid, a rock fortress in Persis",
  },
  {
    head: "Seleukos",
    pos: "proper noun",
    gloss: "Seleucus, son of Antiochus, one of the Companions and leader of the noble band, chiliarch from 323 BC and later founder of the Seleucid dynasty",
  },
  {
    head: "Semiramis",
    pos: "proper noun",
    gloss: "Semiramis, the legendary Assyrian queen",
  },
  {
    head: "Seuthes",
    pos: "proper noun",
    gloss: "Seuthes, Thracian prince of the Odrysians",
  },
  {
    head: "Shiras",
    pos: "proper noun",
    gloss: "Shiraz, the city in Persis, on the road to Persepolis",
  },
  {
    head: "Side",
    pos: "proper noun",
    gloss: "Side, city of Pamphylia",
  },
  {
    head: "Sigeion",
    pos: "proper noun",
    gloss: "Sigeum, Greek city at the mouth of the Scamander in the Troad, held by the Athenian Chares",
  },
  {
    head: "Simmias",
    pos: "proper noun",
    gloss: "Simmias, son of Andromenes, Macedonian phalanx commander",
  },
  {
    head: "Sinope",
    pos: "proper noun",
    gloss: "Sinope, Greek city on the Black Sea (an envoy came from it to Darius)",
  },
  {
    head: "Siphnos",
    pos: "proper noun",
    gloss: "Siphnos, island of the Cyclades",
  },
  {
    head: "Sisygambis",
    pos: "proper noun",
    gloss: "Sisygambis, Darius’ mother, taken prisoner by Alexander after Issus",
  },
  {
    head: "Sitalkes",
    pos: "proper noun",
    gloss: "Sitalces, commander of Thracian javelin-men in Alexander’s army",
  },
  {
    head: "Smerdes",
    pos: "proper noun",
    gloss: "Smerdes, the Magian impostor who posed as Cyrus’ son Smerdis and was killed by Darius I",
  },
  {
    head: "Sochoi",
    pos: "proper noun",
    gloss: "Sochi, Syrian town two days east of the Amanic Gates, where Darius camped before Issus",
  },
  {
    head: "Somatophylax",
    pos: "noun",
    gloss: "somatophylax, one of the seven royal bodyguards at Alexander’s court",
  },
  {
    head: "Sopolis",
    pos: "proper noun",
    gloss: "Sopolis, Macedonian cavalry officer, whose ile was named after Amphipolis",
  },
  {
    head: "Soloi",
    pos: "proper noun",
    gloss: "Soli, Greek city of Cilicia",
  },
  {
    head: "Spithridates",
    pos: "proper noun",
    gloss: "Spithridates, Persian satrap of Lydia and Ionia, who fell at the Granicus",
  },
  {
    head: "Stateira",
    pos: "proper noun",
    gloss: "Stateira: the wife of Darius III, taken prisoner after Issus; and their daughter Stateira, whom Alexander married at Susa in 324 BC; read by context",
  },
  {
    head: "Syrphax",
    pos: "proper noun",
    gloss: "Syrphax, Persian-backed ruler of Ephesus before Alexander",
  },
  {
    head: "Tapurien",
    pos: "proper noun",
    gloss: "Tapuria, the mountain region south of the Caspian Sea",
  },
  {
    head: "Tarsos",
    pos: "proper noun",
    gloss: "Tarsus, the chief city of Cilicia",
  },
  {
    head: "Thara",
    pos: "proper noun",
    gloss: "Thara, a place in northern Iran on the pursuit of Darius (Droysen’s name)",
  },
  {
    head: "Thapsakos",
    pos: "proper noun",
    gloss: "Thapsacus, the crossing of the Euphrates",
  },
  {
    head: "Theodektes",
    pos: "proper noun",
    gloss: "Theodectes of Phaselis, Athenian tragic poet and orator (d. 334 BC)",
  },
  {
    head: "Thymondas",
    pos: "proper noun",
    gloss: "Thymondas, son of Mentor, commander of Greek mercenaries under Darius",
  },
  {
    head: "Troas",
    pos: "proper noun",
    gloss: "the Troad, the north-western corner of Asia Minor around Troy",
  },
  {
    head: "Turan",
    pos: "proper noun",
    gloss: "Turan, the Iranian name for the lands beyond the Oxus, home of the horse nomads",
  },
  {
    head: "Tymphaia",
    pos: "proper noun",
    gloss: "Tymphaea, an Upper Macedonian canton west of Macedonia",
  },
  {
    head: "Tyros",
    pos: "proper noun",
    gloss: "Tyre, the Phoenician island city, besieged and taken by Alexander (332 BC)",
  },
  {
    head: "Uxier",
    pos: "noun, plural",
    gloss: "the Uxians, mountain people on the borders of Susiana and Persis",
  },
  {
    head: "Xanthos",
    pos: "proper noun",
    gloss: "Xanthus, city of Lycia",
  },
  {
    head: "Zadrakarta",
    pos: "proper noun",
    gloss: "Zadracarta, a chief town of Hyrcania",
  },
  {
    head: "Zeleia",
    pos: "proper noun",
    gloss: "Zeleia, city in the Troad, where the Persians assembled before the Granicus",
  },
  {
    head: "Zopyrion",
    pos: "proper noun",
    gloss: "Zopyrion, Alexander’s governor of Thrace, who fell in a campaign against the Scythians",
  },
  {
    head: "Perserflotte",
    pos: "noun",
    gloss: "the Persian fleet",
  },
  {
    head: "Schlachtlinie",
    pos: "noun",
    gloss: "line of battle, the battle order of an army",
  },
  {
    head: "Sarissophoren",
    pos: "noun, plural",
    gloss: "the sarissophoroi, Macedonian lancers armed with the long sarissa, a light cavalry corps",
  },
  {
    head: "tyrisch",
    pos: "adjective",
    gloss: "Tyrian, of Tyre",
  },
  {
    head: "Synedrion",
    pos: "noun",
    gloss: "synedrion, the council of the allied Greek states, as at the League of Corinth",
  },
  {
    head: "Seits",
    pos: "adverb",
    gloss: "on one’s part, for one’s part (ihrer Seits, ‘for their part’; Droysen’s old form of seitens)",
  },
  {
    head: "Fliehende",
    pos: "noun, plural",
    gloss: "the fleeing, those in flight (a substantivized participle)",
  },
  {
    head: "medisch",
    pos: "adjective",
    gloss: "Median, of Media",
  },
  {
    head: "Sensenwage",
    pos: "noun",
    gloss: "scythed chariot, war chariot with scythes fixed to the axles",
  },
  {
    head: "lykisch",
    pos: "adjective",
    gloss: "Lycian, of Lycia",
  },
  {
    head: "Phoiniker",
    pos: "noun",
    gloss: "a Phoenician; the Phoenicians",
  },
  {
    head: "hyrkanisch",
    pos: "adjective",
    gloss: "Hyrcanian, of Hyrcania",
  },
  {
    head: "Baktrier",
    pos: "noun",
    gloss: "a Bactrian; the Bactrians",
  },
  {
    head: "Besitznahme",
    pos: "noun",
    gloss: "taking possession, occupation",
  },
  {
    head: "Cavalerie",
    pos: "noun",
    gloss: "cavalry",
  },
  {
    head: "Rhede",
    pos: "noun",
    gloss: "roads, roadstead: the sheltered anchorage off a harbour",
  },
  {
    head: "Tapurier",
    pos: "noun",
    gloss: "a Tapurian; the Tapurians, a people south of the Caspian",
  },
  {
    head: "amanisch",
    pos: "adjective",
    gloss: "Amanic, of the Amanus mountains in Cilicia",
  },
  {
    head: "Bundesgenossenschaft",
    pos: "noun",
    gloss: "alliance, confederacy",
  },
  {
    head: "Milesier",
    pos: "noun",
    gloss: "a Milesian; the Milesians, people of Miletus",
  },
  {
    head: "pamphylisch",
    pos: "adjective",
    gloss: "Pamphylian, of Pamphylia",
  },
  {
    head: "Inselstadt",
    pos: "noun",
    gloss: "island city, the island-city of Tyre",
  },
  {
    head: "Karavane",
    pos: "noun",
    gloss: "caravan",
  },
  {
    head: "Königsstadt",
    pos: "noun",
    gloss: "royal city, a city under a king",
  },
  {
    head: "Nordhafen",
    pos: "noun",
    gloss: "the northern harbour (of Tyre, the Sidonian harbour)",
  },
  {
    head: "Reitermasse",
    pos: "noun",
    gloss: "mass of cavalry, great body of horsemen",
  },
  {
    head: "pisidisch",
    pos: "adjective",
    gloss: "Pisidian, of Pisidia",
  },
  {
    head: "susianisch",
    pos: "adjective",
    gloss: "Susian, of Susiana",
  },
  {
    head: "Heerstraße",
    pos: "noun",
    gloss: "military road, highway",
  },
  {
    head: "Kriegsleute",
    pos: "noun, plural",
    gloss: "soldiers, fighting men",
  },
  {
    head: "Seeschlacht",
    pos: "noun",
    gloss: "sea battle, naval battle",
  },
  {
    head: "landeinwärts",
    pos: "adverb",
    gloss: "inland, inward from the coast",
  },
  {
    head: "Brander",
    pos: "noun",
    gloss: "fire ship",
  },
  {
    head: "Fallbrücke",
    pos: "noun",
    gloss: "drawbridge, boarding gangway let down from a ship",
  },
  {
    head: "Feldgeräth",
    pos: "noun",
    gloss: "field equipment, camp gear",
  },
  {
    head: "Fünfruderer",
    pos: "noun",
    gloss: "quinquereme, ship with five banks of oars",
  },
  {
    head: "Hoflager",
    pos: "noun",
    gloss: "court camp, the court’s travelling quarters",
  },
  {
    head: "Kardaker",
    pos: "noun",
    gloss: "the Cardaces, Persian light or mercenary infantry",
  },
  {
    head: "Kyprier",
    pos: "noun",
    gloss: "a Cypriot; the Cypriots",
  },
  {
    head: "Mardier",
    pos: "noun",
    gloss: "the Mardians, a mountain people of Persia and archers in the Persian army",
  },
  {
    head: "Maschinenschiff",
    pos: "noun",
    gloss: "siege-engine ship, a vessel carrying siege machines",
  },
  {
    head: "Occupation",
    pos: "noun",
    gloss: "occupation, taking possession of a country",
  },
  {
    head: "Phaseliten",
    pos: "noun, plural",
    gloss: "the people of Phaselis, the Phaselites",
  },
  {
    head: "Plänkeler",
    pos: "noun",
    gloss: "skirmisher",
  },
  {
    head: "Silberwährung",
    pos: "noun",
    gloss: "silver standard, silver currency",
  },
  {
    head: "Susianer",
    pos: "noun",
    gloss: "a Susian; the Susians",
  },
  {
    head: "heranrücken",
    pos: "verb",
    gloss: "to march up, to advance toward",
  },
  {
    head: "tapurisch",
    pos: "adjective",
    gloss: "Tapurian, of the Tapurians",
  },
  {
    head: "hinreichen",
    pos: "verb",
    gloss: "to extend as far as; to suffice",
  },
  {
    head: "Akontist",
    pos: "noun",
    gloss: "akontist, a javelin-thrower",
  },
  {
    head: "Leichtbewaffnete",
    pos: "noun, plural",
    gloss: "the light-armed, light infantry (substantivized adjective)",
  },
  {
    head: "Mitteltreffen",
    pos: "noun",
    gloss: "the centre of the line of battle",
  },
  {
    head: "Peltast",
    pos: "noun",
    gloss: "peltast, a light-armed soldier with the small shield",
  },
  {
    head: "Seestadt",
    pos: "noun",
    gloss: "seaport, maritime city",
  },
  {
    head: "keinesweges",
    pos: "adverb",
    gloss: "by no means, not at all",
  },
  {
    head: "mistrauisch",
    pos: "adjective",
    gloss: "distrustful, suspicious",
  },
  {
    head: "sidonisch",
    pos: "adjective",
    gloss: "Sidonian, of Sidon",
  },
  {
    head: "vertragsmäßig",
    pos: "adjective",
    gloss: "by treaty, in accordance with a contract",
  },
  {
    head: "Achaimenidenmacht",
    pos: "noun",
    gloss: "the power of the Achaemenids, the Persian monarchy",
  },
  {
    head: "Alexandermünze",
    pos: "noun",
    gloss: "Alexander coin, a coin of Alexander’s standard type",
  },
  {
    head: "Aspendier",
    pos: "noun",
    gloss: "a man of Aspendus; the Aspendians",
  },
  {
    head: "Baktrianer",
    pos: "noun",
    gloss: "a Bactrian; the Bactrians",
  },
  {
    head: "Befreier",
    pos: "noun",
    gloss: "liberator, deliverer",
  },
  {
    head: "Bundestruppe",
    pos: "noun",
    gloss: "allied troop, contingent from the allies",
  },
  {
    head: "Chiliarch",
    pos: "noun",
    gloss: "chiliarch, commander of a thousand; the Persian chief minister of the court, and a Macedonian commander of the royal hypaspists",
  },
  {
    head: "Doppelwährung",
    pos: "noun",
    gloss: "double standard, bimetallic currency (gold and silver)",
  },
  {
    head: "Ilarch",
    pos: "noun",
    gloss: "ilarch, the commander of an ile (squadron) of cavalry",
  },
  {
    head: "Kampflust",
    pos: "noun",
    gloss: "eagerness to fight, love of battle",
  },
  {
    head: "Kriegskasse",
    pos: "noun",
    gloss: "war chest, military treasury",
  },
  {
    head: "Küstenland",
    pos: "noun",
    gloss: "coastal land, littoral country",
  },
  {
    head: "Küstenstrich",
    pos: "noun",
    gloss: "strip of coast, coastal tract",
  },
  {
    head: "Machtbereich",
    pos: "noun",
    gloss: "sphere of power, area under one’s dominion",
  },
  {
    head: "Münzordnung",
    pos: "noun",
    gloss: "coinage regulation, monetary system",
  },
  {
    head: "Oligarch",
    pos: "noun",
    gloss: "oligarch, member of the ruling few",
  },
  {
    head: "Pharaonenzeit",
    pos: "noun",
    gloss: "the age of the pharaohs",
  },
  {
    head: "Randgebirge",
    pos: "noun",
    gloss: "border mountains, the mountain rim of a plateau",
  },
  {
    head: "Rednerbühne",
    pos: "noun",
    gloss: "speaker’s platform, tribune",
  },
  {
    head: "Reitergefecht",
    pos: "noun",
    gloss: "cavalry engagement",
  },
  {
    head: "Samaritaner",
    pos: "noun",
    gloss: "a Samaritan; the Samaritans",
  },
  {
    head: "Schlachtwagen",
    pos: "noun",
    gloss: "battle chariot",
  },
  {
    head: "Seeseite",
    pos: "noun",
    gloss: "seaward side",
  },
  {
    head: "Strandpass",
    pos: "noun",
    gloss: "coastal pass, a narrow way between mountain and sea",
  },
  {
    head: "Völkerheer",
    pos: "noun",
    gloss: "army of many peoples, host of nations",
  },
  {
    head: "Wachtfeuer",
    pos: "noun",
    gloss: "watch-fire, camp-fire",
  },
  {
    head: "Waffenplatz",
    pos: "noun",
    gloss: "place of arms, military base or assembly point",
  },
  {
    head: "einreihen",
    pos: "verb",
    gloss: "to fit in, to enrol into the ranks",
  },
  {
    head: "Landheer",
    pos: "noun",
    gloss: "land army, army on land (as against the fleet)",
  },
  {
    head: "Politie",
    pos: "noun",
    gloss: "polity, constitution; a self-governing city-state",
  },
  {
    head: "Bergfestung",
    pos: "noun",
    gloss: "mountain fortress",
  },
  {
    head: "Bergvolk",
    pos: "noun",
    gloss: "mountain people",
  },
  {
    head: "Bundesverfassung",
    pos: "noun",
    gloss: "federal constitution, constitution of a league",
  },
  {
    head: "Chiliarchie",
    pos: "noun",
    gloss: "chiliarchy, a unit of a thousand men; the office of chiliarch",
  },
  {
    head: "Erkundigung",
    pos: "noun",
    gloss: "inquiry, reconnaissance",
  },
  {
    head: "Felsmasse",
    pos: "noun",
    gloss: "mass of rock",
  },
  {
    head: "Gebirgsland",
    pos: "noun",
    gloss: "mountain country",
  },
  {
    head: "Heraklestempel",
    pos: "noun",
    gloss: "temple of Heracles",
  },
  {
    head: "Königsburg",
    pos: "noun",
    gloss: "royal castle, the king’s citadel",
  },
  {
    head: "Küstenlandschaft",
    pos: "noun",
    gloss: "coastal region",
  },
  {
    head: "Landfrieden",
    pos: "noun",
    gloss: "public peace, peace of the realm",
  },
  {
    head: "Landseite",
    pos: "noun",
    gloss: "land side, the side facing the mainland",
  },
  {
    head: "Peripherie",
    pos: "noun",
    gloss: "periphery, circumference",
  },
  {
    head: "Reiterschar",
    pos: "noun",
    gloss: "band of horsemen, troop of cavalry",
  },
  {
    head: "Schilderhebung",
    pos: "noun",
    gloss: "rising, uprising (lit. raising on the shield)",
  },
  {
    head: "Schlachtruf",
    pos: "noun",
    gloss: "battle cry",
  },
  {
    head: "Spannkraft",
    pos: "noun",
    gloss: "elasticity, vigour, resilience",
  },
  {
    head: "Söldnerschar",
    pos: "noun",
    gloss: "band of mercenaries",
  },
  {
    head: "Verschworene",
    pos: "noun, plural",
    gloss: "the conspirators, those sworn together (substantivized participle)",
  },
  {
    head: "Vorberg",
    pos: "noun",
    gloss: "foothill, outlying height",
  },
  {
    head: "Gutheißung",
    pos: "noun",
    gloss: "approval, sanction",
  },
  {
    head: "aufreizen",
    pos: "verb",
    gloss: "to incite, to stir up",
  },
  {
    head: "eilends",
    pos: "adverb",
    gloss: "hastily, in haste",
  },
  {
    head: "gymnisch",
    pos: "adjective",
    gloss: "gymnic, of athletic contests",
  },
  {
    head: "hinübergehen",
    pos: "verb",
    gloss: "to cross over, to go across",
  },
  {
    head: "salaminisch",
    pos: "adjective",
    gloss: "of Salamis, Salaminian",
  },
  {
    head: "staunenswürdig",
    pos: "adjective",
    gloss: "astonishing, wonderful",
  },
  {
    head: "Araberstamm",
    pos: "noun",
    gloss: "Arab tribe",
  },
  {
    head: "Bemannung",
    pos: "noun",
    gloss: "crew, manning (of a ship)",
  },
  {
    head: "Bergkette",
    pos: "noun",
    gloss: "mountain chain, range",
  },
  {
    head: "Berguxier",
    pos: "noun, plural",
    gloss: "the mountain Uxians, the Uxians of the highlands",
  },
  {
    head: "Besitzergreifung",
    pos: "noun",
    gloss: "taking possession, seizure",
  },
  {
    head: "Besitzung",
    pos: "noun",
    gloss: "possession, estate, dominion",
  },
  {
    head: "Blockade",
    pos: "noun",
    gloss: "blockade",
  },
  {
    head: "Brustharnisch",
    pos: "noun",
    gloss: "breastplate, cuirass",
  },
  {
    head: "Circumvallation",
    pos: "noun",
    gloss: "circumvallation, a wall of investment around a besieged city",
  },
  {
    head: "Ehrendekret",
    pos: "noun",
    gloss: "honorary decree",
  },
  {
    head: "Ehrenkranz",
    pos: "noun",
    gloss: "honorary crown, wreath of honour",
  },
  {
    head: "Fackellauf",
    pos: "noun",
    gloss: "torch race",
  },
  {
    head: "Feldwache",
    pos: "noun",
    gloss: "outpost, picket",
  },
  {
    head: "Felseneiland",
    pos: "noun",
    gloss: "rocky islet",
  },
  {
    head: "Felsenwand",
    pos: "noun",
    gloss: "rock wall, cliff face",
  },
  {
    head: "Finanzverwaltung",
    pos: "noun",
    gloss: "financial administration",
  },
  {
    head: "Flankendeckung",
    pos: "noun",
    gloss: "flank guard, protection of the flank",
  },
  {
    head: "Gebirgslandschaft",
    pos: "noun",
    gloss: "mountain region",
  },
  {
    head: "Gegenwehr",
    pos: "noun",
    gloss: "defence, resistance",
  },
  {
    head: "Genialität",
    pos: "noun",
    gloss: "genius, creative brilliance",
  },
  {
    head: "Geworbene",
    pos: "noun, plural",
    gloss: "the hired, mercenaries, those recruited (substantivized participle)",
  },
  {
    head: "Goldwährung",
    pos: "noun",
    gloss: "gold standard, gold currency",
  },
  {
    head: "Gotteslehre",
    pos: "noun",
    gloss: "theology, doctrine of God",
  },
  {
    head: "Grenzfestung",
    pos: "noun",
    gloss: "border fortress",
  },
  {
    head: "Hafeninsel",
    pos: "noun",
    gloss: "harbour island, island in a harbour",
  },
  {
    head: "Hauptangriff",
    pos: "noun",
    gloss: "main attack",
  },
  {
    head: "Hauptmasse",
    pos: "noun",
    gloss: "main body",
  },
  {
    head: "Heeresabtheilung",
    pos: "noun",
    gloss: "army division, detachment of an army",
  },
  {
    head: "Heeresmasse",
    pos: "noun",
    gloss: "mass of an army, the army’s great body",
  },
  {
    head: "Heerweg",
    pos: "noun",
    gloss: "military road",
  },
  {
    head: "Heraklesopfer",
    pos: "noun",
    gloss: "sacrifice to Heracles",
  },
  {
    head: "Kauffahrtei",
    pos: "noun",
    gloss: "merchant shipping, the merchant fleet",
  },
  {
    head: "Kriegsbaumeister",
    pos: "noun",
    gloss: "military engineer, siege-engineer",
  },
  {
    head: "Kriegsplan",
    pos: "noun",
    gloss: "plan of war, campaign plan",
  },
  {
    head: "Königspalast",
    pos: "noun",
    gloss: "royal palace",
  },
  {
    head: "Landenge",
    pos: "noun",
    gloss: "isthmus, neck of land",
  },
  {
    head: "Landesart",
    pos: "noun",
    gloss: "nature of the country; native custom",
  },
  {
    head: "Lastschiff",
    pos: "noun",
    gloss: "cargo ship, transport",
  },
  {
    head: "Lyder",
    pos: "noun",
    gloss: "a Lydian; the Lydians",
  },
  {
    head: "Länderstrecke",
    pos: "noun",
    gloss: "stretch of country, tract of land",
  },
  {
    head: "Löhnung",
    pos: "noun",
    gloss: "pay, soldier’s wages",
  },
  {
    head: "Marschkolonne",
    pos: "noun",
    gloss: "marching column",
  },
  {
    head: "Mauerbrecher",
    pos: "noun",
    gloss: "battering ram",
  },
  {
    head: "Meerbucht",
    pos: "noun",
    gloss: "bay, gulf",
  },
  {
    head: "Münzrecht",
    pos: "noun",
    gloss: "right of coinage",
  },
  {
    head: "Münzsystem",
    pos: "noun",
    gloss: "monetary system",
  },
  {
    head: "Nauarch",
    pos: "noun",
    gloss: "nauarch, admiral, commander of a fleet",
  },
  {
    head: "Nilland",
    pos: "noun",
    gloss: "the land of the Nile, Egypt",
  },
  {
    head: "Nomarch",
    pos: "noun",
    gloss: "nomarch, governor of a nome (province) in Egypt",
  },
  {
    head: "Nordabhang",
    pos: "noun",
    gloss: "northern slope",
  },
  {
    head: "Oberherrlichkeit",
    pos: "noun",
    gloss: "suzerainty, overlordship",
  },
  {
    head: "Paßgegend",
    pos: "noun",
    gloss: "pass country, region of mountain passes",
  },
  {
    head: "Pezetair",
    pos: "noun",
    gloss: "pezetairos, ‘foot-companion’, a Macedonian heavy infantryman of the phalanx",
  },
  {
    head: "Pfeilschußweite",
    pos: "noun",
    gloss: "arrow-shot range, bowshot",
  },
  {
    head: "Phalangit",
    pos: "noun",
    gloss: "phalangite, a soldier of the phalanx",
  },
  {
    head: "Reichsaufgebot",
    pos: "noun",
    gloss: "imperial levy, the call-up of the whole empire",
  },
  {
    head: "Reichsstadt",
    pos: "noun",
    gloss: "city of the realm, royal city under the empire",
  },
  {
    head: "Reiterhaufen",
    pos: "noun",
    gloss: "troop of horsemen",
  },
  {
    head: "Reitervolk",
    pos: "noun",
    gloss: "nation of horsemen, nomad cavalry people",
  },
  {
    head: "Sakasener",
    pos: "noun, plural",
    gloss: "the Sacesinians, a people of the Caucasus region in Darius’ army",
  },
  {
    head: "Schiffshaus",
    pos: "noun",
    gloss: "ship shed, boat house for housing triremes",
  },
  {
    head: "Schiffsvolk",
    pos: "noun",
    gloss: "ship’s company, sailors and crews",
  },
  {
    head: "Schirmdach",
    pos: "noun",
    gloss: "protective roof, penthouse covering for besiegers",
  },
  {
    head: "Schirmwand",
    pos: "noun",
    gloss: "screen wall, protective wall",
  },
  {
    head: "Schlachtgesang",
    pos: "noun",
    gloss: "battle song, paean",
  },
  {
    head: "Schlachthaufen",
    pos: "noun",
    gloss: "battle formation, mass of fighters",
  },
  {
    head: "Seegefecht",
    pos: "noun",
    gloss: "naval engagement",
  },
  {
    head: "Siegespreis",
    pos: "noun",
    gloss: "prize of victory",
  },
  {
    head: "Silbergeld",
    pos: "noun",
    gloss: "silver money, silver coinage",
  },
  {
    head: "Sogdianer",
    pos: "noun",
    gloss: "a Sogdian; the Sogdians",
  },
  {
    head: "Solier",
    pos: "noun",
    gloss: "a man of Soli; the Solians",
  },
  {
    head: "Sperrkette",
    pos: "noun",
    gloss: "boom, chain stretched to block a harbour",
  },
  {
    head: "Statthalterschaft",
    pos: "noun",
    gloss: "governorship, satrapy",
  },
  {
    head: "Strandebene",
    pos: "noun",
    gloss: "coastal plain",
  },
  {
    head: "Streitmacht",
    pos: "noun",
    gloss: "military force, army",
  },
  {
    head: "Sturmblock",
    pos: "noun",
    gloss: "assault block, a heavy block used in storming works",
  },
  {
    head: "Sturmleiter",
    pos: "noun",
    gloss: "scaling ladder",
  },
  {
    head: "Söldnerreiter",
    pos: "noun",
    gloss: "mercenary horseman",
  },
  {
    head: "Südabhang",
    pos: "noun",
    gloss: "southern slope",
  },
  {
    head: "Südhafen",
    pos: "noun",
    gloss: "the southern harbour (of Tyre, the Egyptian harbour)",
  },
  {
    head: "Südufer",
    pos: "noun",
    gloss: "southern shore",
  },
  {
    head: "Tagereise",
    pos: "noun",
    gloss: "day’s journey, a day’s march",
  },
  {
    head: "Taxiarch",
    pos: "noun",
    gloss: "taxiarch, commander of a taxis",
  },
  {
    head: "Train",
    pos: "noun",
    gloss: "train, baggage train, the army’s transport column",
  },
  {
    head: "Triere",
    pos: "noun",
    gloss: "trireme, a Greek warship with three banks of oars",
  },
  {
    head: "Truppenmacht",
    pos: "noun",
    gloss: "military strength, body of troops",
  },
  {
    head: "Truppenzahl",
    pos: "noun",
    gloss: "number of troops",
  },
  {
    head: "Vorhöhe",
    pos: "noun",
    gloss: "foothill, advanced height",
  },
  {
    head: "Wurflanze",
    pos: "noun",
    gloss: "throwing spear, javelin",
  },
  {
    head: "achilleisch",
    pos: "adjective",
    gloss: "of Achilles, Achillean",
  },
  {
    head: "akarnanisch",
    pos: "adjective",
    gloss: "Acarnanian, of Acarnania",
  },
  {
    head: "aufschütten",
    pos: "verb",
    gloss: "to heap up, to throw up (a mound or mole)",
  },
  {
    head: "durchhauen",
    pos: "verb",
    gloss: "to cut through, to hew a way through",
  },
  {
    head: "durchreißen",
    pos: "verb",
    gloss: "to tear through, to break through",
  },
  {
    head: "epeirotisch",
    pos: "adjective",
    gloss: "Epirote, of Epirus",
  },
  {
    head: "landflüchtig",
    pos: "adjective",
    gloss: "a fugitive from the country, exiled",
  },
  {
    head: "occupiren",
    pos: "verb",
    gloss: "to occupy, to take possession of",
  },
  {
    head: "palästinisch",
    pos: "adjective",
    gloss: "of Palestine, Palestinian",
  },
  {
    head: "turanisch",
    pos: "adjective",
    gloss: "Turanian, of Turan",
  },
  {
    head: "vorschicken",
    pos: "verb",
    gloss: "to send forward, to send ahead",
  },
  {
    head: "zusammenfinden",
    pos: "verb",
    gloss: "to come together, to meet",
  },
  {
    head: "kappadokisch",
    pos: "adjective",
    gloss: "Cappadocian, of Cappadocia",
  },
  {
    head: "paionisch",
    pos: "adjective",
    gloss: "Paeonian, of Paeonia",
  },
  {
    head: "Gebirgsweg",
    pos: "noun",
    gloss: "mountain road",
  },
  {
    head: "hundertsechszig",
    pos: "numeral",
    gloss: "one hundred and sixty",
  },
  {
    head: "Fürbitte",
    pos: "noun",
    gloss: "intercession, plea on another’s behalf",
  },
  {
    head: "Molosserkönig",
    pos: "noun",
    gloss: "king of the Molossians, the king of Epirus",
  },
  {
    head: "Paioner",
    pos: "noun, plural",
    gloss: "the Paeonians, a people of the upper Strymon and Axius valleys",
  },
  {
    head: "Tagemarsch",
    pos: "noun",
    gloss: "day’s march",
  },
  {
    head: "Küstenvolk",
    pos: "noun",
    gloss: "coastal people, people of the coast",
  },
  {
    head: "Reiterschwarm",
    pos: "noun",
    gloss: "swarm of horsemen, band of light cavalry",
  },
  {
    head: "Strapaze",
    pos: "noun",
    gloss: "hardship, strain, exertion",
  },
  {
    head: "entspinnen",
    pos: "verb",
    gloss: "to develop, to arise (of a fight or conversation)",
  },
  {
    head: "umgrenzen",
    pos: "verb",
    gloss: "to enclose, to bound",
  },
  {
    head: "widerraten",
    pos: "verb",
    gloss: "to advise against, to dissuade",
  },
  {
    head: "Halikarnaß",
    pos: "proper noun",
    gloss: "Halicarnassus, the Carian port and seat of the Persian satrap Othontopates (Orontobates), stormed by Alexander (334 BC)",
  },
  {
    head: "Granikos",
    pos: "proper noun",
    gloss: "Granicus, river in the Troad where Alexander won his first battle against the Persians (334 BC)",
  },
  {
    head: "Baktrien",
    pos: "proper noun",
    gloss: "Bactria, the Persian province between the Hindu Kush and the Oxus, held by Bessus",
  },
  {
    head: "Arbela",
    pos: "proper noun",
    gloss: "Arbela, Assyrian town east of the Tigris, which gave its name to the battle of Gaugamela (331 BC)",
  },
  {
    head: "Khorassan",
    pos: "proper noun",
    gloss: "Khorassan, the north-eastern Iranian region south-east of the Caspian, the country of the Persian-Parthian horsemen",
  },
  {
    head: "Paphlagonien",
    pos: "proper noun",
    gloss: "Paphlagonia, the Black Sea coastal region of northern Asia Minor",
  },
  {
    head: "Sestos",
    pos: "proper noun",
    gloss: "Sestos, Greek city on the Thracian Chersonese, on the European shore of the Hellespont",
  },
  {
    head: "Termessos",
    pos: "proper noun",
    gloss: "Termessus, Pisidian mountain city",
  },
  {
    head: "Tralleis",
    pos: "proper noun",
    gloss: "Tralles, city of Caria on the Maeander, which surrendered to Alexander (334 BC)",
  },
  {
    head: "Karmanien",
    pos: "proper noun",
    gloss: "Carmania, the Persian province on the Persian Gulf, east of Persis",
  },
  {
    head: "Mareotis",
    pos: "proper noun",
    gloss: "Lake Mareotis, the lagoon south of Alexandria, separated from the sea by a narrow strip of land",
  },
  {
    head: "hinabziehen",
    pos: "verb",
    gloss: "to march down, to move down (from the heights)",
  },
  {
    head: "nordostwärts",
    pos: "adverb",
    gloss: "north-eastward, toward the north-east",
  },
  {
    head: "Palme",
    pos: "noun",
    gloss: "palm tree",
  },
  {
    head: "Poros",
    pos: "proper noun",
    gloss: "Porus, Indian king between the Hydaspes and the Acesines, defeated by Alexander in 326 BC",
  },
  {
    head: "Spitamenes",
    pos: "proper noun",
    gloss: "Spitamenes, Sogdian noble who betrayed Bessus and then led the Sogdian–Bactrian revolt against Alexander until killed by his own allies (328 BC)",
  },
  {
    head: "Hydaspes",
    pos: "proper noun",
    gloss: "the Hydaspes (Jhelum), westernmost river of the Punjab, where Alexander defeated Porus in 326 BC",
  },
  {
    head: "Akesines",
    pos: "proper noun",
    gloss: "the Acesines (Chenab), river of the Punjab joined by the Hydaspes and the Hyarotes",
  },
  {
    head: "Sogdiana",
    pos: "proper noun",
    gloss: "Sogdiana, the land of Central Asia between the Oxus and the Jaxartes, with Maracanda as its capital",
  },
  {
    head: "Oxos",
    pos: "proper noun",
    gloss: "the Oxus (Amu Darya), the great river of Central Asia, boundary between Bactria and Sogdiana",
  },
  {
    head: "Abisares",
    pos: "proper noun",
    gloss: "Abisares, Indian king of the Kashmir hills, ally of Porus who submitted to Alexander",
  },
  {
    head: "Marakanda",
    pos: "proper noun",
    gloss: "Maracanda (modern Samarkand), capital of Sogdiana",
  },
  {
    head: "Taxila",
    pos: "proper noun",
    gloss: "Taxila, the great city of the Indus country west of the Hydaspes, whose king Taxiles welcomed Alexander",
  },
  {
    head: "Pattala",
    pos: "proper noun",
    gloss: "Pattala, city at the head of the Indus delta, where Alexander built a harbour and dockyards",
  },
  {
    head: "Taxiles",
    pos: "proper noun",
    gloss: "Taxiles, the title and name of the king of Taxila, Alexander’s first Indian ally",
  },
  {
    head: "Kophen",
    pos: "proper noun",
    gloss: "the Cophen (Kabul river), tributary of the Indus, flowing through the land of the Paropamisadae",
  },
  {
    head: "Baktra",
    pos: "proper noun",
    gloss: "Bactra (modern Balkh), capital of Bactria",
  },
  {
    head: "Kaschmir",
    pos: "proper noun",
    gloss: "Kashmir, the mountain valley of the upper Hydaspes, north of the Punjab",
  },
  {
    head: "Hyarotes",
    pos: "proper noun",
    gloss: "the Hydraotes (Ravi), the easternmost river crossed before the Hyphasis; the Mallian country lay beyond it",
  },
  {
    head: "Oxyartes",
    pos: "proper noun",
    gloss: "Oxyartes, Bactrian noble and father of Roxane, who surrendered to Alexander and was made satrap of the Paropamisus",
  },
  {
    head: "Leonnatos",
    pos: "proper noun",
    gloss: "Leonnatus, Macedonian of royal descent, one of Alexander’s Bodyguards, wounded in the Mallian campaign; from 323 BC satrap of Hellespontine Phrygia; fell in the Lamian War (322 BC)",
  },
  {
    head: "Tanais",
    pos: "proper noun",
    gloss: "the Tanais, Greek name of the Jaxartes (Syr Darya), the northern frontier of Alexander’s empire",
  },
  {
    head: "Peithon",
    pos: "proper noun",
    gloss: "Peithon, son of Agenor, Macedonian officer and later satrap of Sind; also Peithon son of Crateuas, Bodyguard, satrap of Media, who killed the satrap Philip of Parthia (318 BC), was driven out by the eastern satraps, and was executed by Antigonus (316 BC); ambiguous",
  },
  {
    head: "Zariaspa",
    pos: "proper noun",
    gloss: "Zariaspa, Bactrian city where Alexander wintered and held court (329–328 BC)",
  },
  {
    head: "Kaukasos",
    pos: "proper noun",
    gloss: "the Caucasus, the name Alexander’s men gave to the Hindu Kush",
  },
  {
    head: "Musikanos",
    pos: "proper noun",
    gloss: "Musicanus, Indian king on the lower Indus who rebelled and was crushed by Alexander",
  },
  {
    head: "Nautaka",
    pos: "proper noun",
    gloss: "Nautaca (modern Karshi), Sogdian town where Alexander wintered in 329/328 BC",
  },
  {
    head: "Choaspes",
    pos: "proper noun",
    gloss: "the Choaspes (Kunar river), tributary of the Cophen in the land of the Aspasians",
  },
  {
    head: "Aornos",
    pos: "proper noun",
    gloss: "Aornus, the great rock fortress in the Indus hills, stormed by Alexander in 327/326 BC",
  },
  {
    head: "Fünfstromland",
    pos: "proper noun",
    gloss: "the Five-River Land, the Punjab",
  },
  {
    head: "Gandaritis",
    pos: "proper noun",
    gloss: "Gandaritis, the land of the Gandaridae east of the Acesines",
  },
  {
    head: "Guraios",
    pos: "proper noun",
    gloss: "the Guraeus (Panjkora), a river of the Assacenian hill country",
  },
  {
    head: "Kebalinos",
    pos: "proper noun",
    gloss: "Cebalinus, brother of Nicomachus, who revealed the conspiracy of Dimnus (330 BC); also Cebalinus, a commander of Eumenes’ army, executed by Antigonus after Gabiene (316 BC)",
  },
  {
    head: "Oxydraker",
    pos: "proper noun",
    gloss: "the Oxydracae, independent Indian people of the Punjab, allies and neighbours of the Malli",
  },
  {
    head: "Areier",
    pos: "proper noun",
    gloss: "the Areians, inhabitants of Areia (Aria)",
  },
  {
    head: "Arigaion",
    pos: "proper noun",
    gloss: "Arigaeum, town of the Indian hill country in the valley of the Guraeus",
  },
  {
    head: "Bazira",
    pos: "proper noun",
    gloss: "Bazira, fortified town of the Swat valley, taken by Alexander in 327 BC",
  },
  {
    head: "Dataphernes",
    pos: "proper noun",
    gloss: "Dataphernes, Persian noble who seized Bessus with Spitamenes and handed him to Alexander",
  },
  {
    head: "Katanes",
    pos: "proper noun",
    gloss: "Catanes, Bactrian chief who joined Spitamenes’ revolt and fell to Craterus (328 BC)",
  },
  {
    head: "Ora",
    pos: "proper noun",
    gloss: "Ora, fortified town of the Swat hills taken by Alexander in 327 BC",
  },
  {
    head: "Paropamisade",
    pos: "noun, plural",
    gloss: "the Paropamisadae, the Indian people of the Hindu Kush foothills and the Kabul valley",
  },
  {
    head: "Demetrios",
    pos: "proper noun",
    gloss: "Demetrius: Alexander’s Bodyguard, suspected in the Philotas affair (330 BC); Demetrius son of Antigonus, later called Poliorcetes; and Demetrius of Phalerum, son of Phanostratus, the Athenian whom Cassander set over Athens (317 BC); read by context",
  },
  {
    head: "Peukestas",
    pos: "proper noun",
    gloss: "Peucestas, Macedonian who saved Alexander’s life among the Malli and became his Bodyguard and satrap of Persis",
  },
  {
    head: "Chodjend",
    pos: "proper noun",
    gloss: "Khojend, town on the Jaxartes where Alexander founded Alexandria Eschate",
  },
  {
    head: "Dimnos",
    pos: "proper noun",
    gloss: "Dimnus, Macedonian of Chalaestra who plotted against Alexander at Phrada (330 BC)",
  },
  {
    head: "Hermolaos",
    pos: "proper noun",
    gloss: "Hermolaus, son of Sopolis, leader of the conspiracy of the royal pages (327 BC)",
  },
  {
    head: "Hyarotesmündung",
    pos: "noun",
    gloss: "the mouth of the Hydraotes, where it joins the Acesines",
  },
  {
    head: "Kyropolis",
    pos: "proper noun",
    gloss: "Cyropolis, the last city of the Persian Empire on the Jaxartes, stormed by Alexander in 329 BC",
  },
  {
    head: "Massaga",
    pos: "proper noun",
    gloss: "Massaga, chief town of the Assacenians in the Swat valley, stormed by Alexander in 327 BC",
  },
  {
    head: "Paropamisos",
    pos: "proper noun",
    gloss: "the Paropamisus, the Hindu Kush range and its country, west of the Kabul valley",
  },
  {
    head: "Sangala",
    pos: "proper noun",
    gloss: "Sangala, fortified capital of the Cathaeans, destroyed by Alexander in 326 BC",
  },
  {
    head: "Sopeithes",
    pos: "proper noun",
    gloss: "Sopeithes, Indian king near the Hyphasis sources, in whose land lay salt mountains",
  },
  {
    head: "Spitakes",
    pos: "proper noun",
    gloss: "Spitaces, Indian chieftain, kinsman and ally of Porus",
  },
  {
    head: "Lysimachos",
    pos: "proper noun",
    gloss: "Lysimachus, Alexander’s Bodyguard, later king of Thrace",
  },
  {
    head: "Abreas",
    pos: "proper noun",
    gloss: "Abreas, veteran Macedonian officer who stormed the Mallian citadel with Alexander",
  },
  {
    head: "Anderab",
    pos: "proper noun",
    gloss: "Anderab, village and valley on the Hindu Kush road to Bactria",
  },
  {
    head: "Aspasier",
    pos: "noun, plural",
    gloss: "the Aspasians, Indian hill people of the Kunar valley, defeated by Alexander (327 BC)",
  },
  {
    head: "Astes",
    pos: "proper noun",
    gloss: "Astes (Hastin), prince of Peucela, who fell defending his city against Alexander",
  },
  {
    head: "Ferghana",
    pos: "proper noun",
    gloss: "Ferghana, the fertile upper valley of the Jaxartes",
  },
  {
    head: "Indusdelta",
    pos: "noun",
    gloss: "the delta of the Indus",
  },
  {
    head: "Peukela",
    pos: "proper noun",
    gloss: "Peucela (Pushkalavati), city of the Gandhara plain, whose prince Astes opposed Alexander",
  },
  {
    head: "Phegeus",
    pos: "proper noun",
    gloss: "Phegeus (Phegelas), Indian prince beyond the Hydraotes who submitted to Alexander",
  },
  {
    head: "Samarkand",
    pos: "proper noun",
    gloss: "Samarkand, the ancient Maracanda, capital of Sogdiana",
  },
  {
    head: "Stasanor",
    pos: "proper noun",
    gloss: "Stasanor of Soli, sent by Alexander to arrest Arsames and govern Areia and Drangiana",
  },
  {
    head: "Polysperchon",
    pos: "proper noun",
    gloss: "Polyperchon, Macedonian phalanx commander left in Bactria and later regent",
  },
  {
    head: "Sisimithres",
    pos: "proper noun",
    gloss: "Sisimithres, Bactrian lord whose rock fortress Alexander took in 327 BC",
  },
  {
    head: "Gorgias",
    pos: "proper noun",
    gloss: "Gorgias, Macedonian phalanx commander left in Bactria",
  },
  {
    head: "Eumenes",
    pos: "proper noun",
    gloss: "Eumenes of Cardia, Alexander’s chief secretary, from 323 BC satrap of Cappadocia and Paphlagonia, one of the Diadochi",
  },
  {
    head: "Agalassa",
    pos: "proper noun",
    gloss: "Agalassa, town of the Agalassians on the Acesines, taken by Alexander",
  },
  {
    head: "Anaxarchos",
    pos: "proper noun",
    gloss: "Anaxarchus of Abdera, philosopher and court flatterer of Alexander, defender of the proskynesis",
  },
  {
    head: "Andaka",
    pos: "proper noun",
    gloss: "Andaca, town in the Swat region that surrendered to Alexander",
  },
  {
    head: "Ariaspen",
    pos: "proper noun",
    gloss: "the Ariaspae, peaceful agricultural people of Drangiana, called Euergetae by the Greeks",
  },
  {
    head: "Aristobulos",
    pos: "proper noun",
    gloss: "Aristobulus of Cassandreia, who served Alexander as engineer and wrote a history of his campaigns",
  },
  {
    head: "Aristobul",
    pos: "proper noun",
    gloss: "Aristobulus of Cassandreia (short form in Droysen’s citations of his fragments), Alexander’s engineer and historian",
  },
  {
    head: "Assakenerland",
    pos: "noun",
    gloss: "the land of the Assacenians",
  },
  {
    head: "Assakenos",
    pos: "proper noun",
    gloss: "Assacanus, king of the Assacenians, who fell at Massaga",
  },
  {
    head: "Indusland",
    pos: "noun",
    gloss: "the Indus country, the land on the Indus",
  },
  {
    head: "Kabul",
    pos: "proper noun",
    gloss: "Kabul, the valley and city at the foot of the Hindu Kush",
  },
  {
    head: "Metron",
    pos: "proper noun",
    gloss: "Metron, one of the royal pages, to whom Epimenes revealed the plot",
  },
  {
    head: "Nikomachos",
    pos: "proper noun",
    gloss: "Nicomachus, lover of Dimnus, who betrayed his plot to Alexander (330 BC)",
  },
  {
    head: "Pandjab",
    pos: "proper noun",
    gloss: "the Punjab, the land of the five rivers",
  },
  {
    head: "Paurava",
    pos: "noun",
    gloss: "Pauravas, the Sanskrit name of Porus’ people and dynasty",
  },
  {
    head: "Pharasmanes",
    pos: "proper noun",
    gloss: "Pharasmanes, king of the Chorasmians, who visited Alexander at Zariaspa",
  },
  {
    head: "Polytimetos",
    pos: "proper noun",
    gloss: "the Polytimetus (Zarafshan), river of Sogdiana flowing past Samarkand",
  },
  {
    head: "Prophthasia",
    pos: "proper noun",
    gloss: "Prophthasia, capital of the Drangians (Zaranger)",
  },
  {
    head: "Sambos",
    pos: "proper noun",
    gloss: "Sambus, Indian prince in the mountains west of the Indus, made satrap by Alexander",
  },
  {
    head: "Sostratos",
    pos: "proper noun",
    gloss: "Sostratus, page of Alexander and friend of Hermolaus in the conspiracy of the pages",
  },
  {
    head: "Suastos",
    pos: "proper noun",
    gloss: "the Suastus (Swat), river of the Assacenian country",
  },
  {
    head: "Tyriaspes",
    pos: "proper noun",
    gloss: "Tyriaspes, satrap of the Paropamisadae who was removed for misgovernment",
  },
  {
    head: "Charikles",
    pos: "proper noun",
    gloss: "Charicles, son of Menander and friend of Epimenes, one of the royal pages; also Charicles, Athenian oligarch, condemned with Phocion (318 BC)",
  },
  {
    head: "Hipparch",
    pos: "noun",
    gloss: "hipparch, commander of cavalry (a Hipparchy)",
  },
  {
    head: "Nysa",
    pos: "proper noun",
    gloss: "Nysa, mountain city in the Indus country whose people claimed Dionysus as founder",
  },
  {
    head: "Lagos",
    pos: "proper noun",
    gloss: "Lagus, father of Ptolemy, so Ptolemy ‘son of Lagus’",
  },
  {
    head: "Paraitakene",
    pos: "proper noun",
    gloss: "Paraetacene, mountainous district of Bactria–Sogdiana, where Catanes and Austanes fell",
  },
  {
    head: "Polemon",
    pos: "proper noun",
    gloss: "Polemon, youngest son of the Tymphaean Andromenes, who fled when his friend Philotas was arrested (330 BC); later a Perdiccan general in Syria and Asia Minor (321 BC)",
  },
  {
    head: "Adrapsa",
    pos: "proper noun",
    gloss: "Adrapsa (Drapsaca), first Bactrian city reached by Alexander after crossing the Hindu Kush",
  },
  {
    head: "Akuphis",
    pos: "proper noun",
    gloss: "Acuphis, noble envoy of the Nysaeans to Alexander",
  },
  {
    head: "Anaxippos",
    pos: "proper noun",
    gloss: "Anaxippus, Companion cavalry officer left to garrison a town in Bactria",
  },
  {
    head: "Antigenes",
    pos: "proper noun",
    gloss: "Antigenes, commander of the Silver Shields (Hypaspists) at the Hydaspes; one of Perdiccas’ murderers (321 BC), then satrap of Susiana; with Teutamus leader of the Argyraspids, who joined Eumenes, plotted against him, and was put to death by Antigonus (316 BC)",
  },
  {
    head: "Arattas",
    pos: "noun, plural",
    gloss: "the Arattas, the ‘kingless’ free peoples of the Punjab",
  },
  {
    head: "Artakoana",
    pos: "proper noun",
    gloss: "Artacoana, capital of Areia",
  },
  {
    head: "Athenodoros",
    pos: "proper noun",
    gloss: "Athenodorus, leader of a Greek mercenary revolt in Bactria",
  },
  {
    head: "Austanes",
    pos: "proper noun",
    gloss: "Austanes, Bactrian chief and ally of Spitamenes, captured in 328 BC",
  },
  {
    head: "Barzanes",
    pos: "proper noun",
    gloss: "Barzanes, Persian sent by Bessus to raise Parthia",
  },
  {
    head: "Bhukor",
    pos: "proper noun",
    gloss: "Bhakkar, on the Indus in Sind",
  },
  {
    head: "Bukephala",
    pos: "proper noun",
    gloss: "Bucephala, city Alexander founded on the Hydaspes in memory of his horse Bucephalas",
  },
  {
    head: "Derbent",
    pos: "proper noun",
    gloss: "Derbent, mountain pass and river on the Bactria–Sogdiana road",
  },
  {
    head: "Duab",
    pos: "noun",
    gloss: "doab, the land between two rivers",
  },
  {
    head: "Dyrta",
    pos: "proper noun",
    gloss: "Dyrta, mountain fortress in the Indus hills",
  },
  {
    head: "Embolima",
    pos: "proper noun",
    gloss: "Embolima, town on the Indus above the mouth of the Cophen",
  },
  {
    head: "Epimenes",
    pos: "proper noun",
    gloss: "Epimenes, one of the royal pages, who betrayed the plot against Alexander",
  },
  {
    head: "Epokillos",
    pos: "proper noun",
    gloss: "Epocillus, Macedonian officer who brought reinforcements to Alexander",
  },
  {
    head: "Euaspla",
    pos: "proper noun",
    gloss: "the Euaspla, river of the Indian hill country",
  },
  {
    head: "Guraier",
    pos: "noun, plural",
    gloss: "the Guraeans, the Indian hill people of the Guraeus valley",
  },
  {
    head: "Hindukusch",
    pos: "proper noun",
    gloss: "the Hindu Kush, the great mountain range north of Kabul",
  },
  {
    head: "Hyderabad",
    pos: "proper noun",
    gloss: "Hyderabad, city in Sind near the head of the Indus delta",
  },
  {
    head: "Indusarm",
    pos: "noun",
    gloss: "a branch of the Indus",
  },
  {
    head: "Karatübe",
    pos: "proper noun",
    gloss: "Karatube, pass between Samarkand and Karshi",
  },
  {
    head: "Karschi",
    pos: "proper noun",
    gloss: "Karshi, the ancient Nautaca",
  },
  {
    head: "Kaschka",
    pos: "proper noun",
    gloss: "the Kashka (Kashka Darya), river of the Karshi region",
  },
  {
    head: "Kitharöde",
    pos: "noun",
    gloss: "a kitharode, singer to the lyre",
  },
  {
    head: "Kophenfluss",
    pos: "proper noun",
    gloss: "the Cophen river (Kabul river)",
  },
  {
    head: "Margiana",
    pos: "proper noun",
    gloss: "Margiana, oasis land of Central Asia around the Margus river",
  },
  {
    head: "Meroes",
    pos: "proper noun",
    gloss: "Meroes, Indian prince, once a friend of Porus, whom Alexander sent as an envoy",
  },
  {
    head: "Möris",
    pos: "proper noun",
    gloss: "Moeris, prince of Pattala, last independent ruler of the Indus country",
  },
  {
    head: "Neiloxenos",
    pos: "proper noun",
    gloss: "Neiloxenus, Companion appointed episcopos in a conquered Indian province",
  },
  {
    head: "Nordmark",
    pos: "noun",
    gloss: "the northern march, the northern frontier region",
  },
  {
    head: "Oropios",
    pos: "proper noun",
    gloss: "Oropius, said to have been given the Sogdian kingship in 323 BC",
  },
  {
    head: "Pandjkora",
    pos: "proper noun",
    gloss: "the Panjkora, river of Dir, the ancient Guraeus",
  },
  {
    head: "Pandschnad",
    pos: "proper noun",
    gloss: "the Panjnad, the united river of the Punjab’s five rivers",
  },
  {
    head: "Peukolaos",
    pos: "proper noun",
    gloss: "Peucolaus, Macedonian officer left in Sogdiana with 3,000 men",
  },
  {
    head: "Pharnuches",
    pos: "proper noun",
    gloss: "Pharnuches, Lycian interpreter whose force was destroyed by Spitamenes at the Polytimetus",
  },
  {
    head: "Polydamas",
    pos: "proper noun",
    gloss: "Polydamas, Companion sent to Ecbatana with orders to kill Parmenion",
  },
  {
    head: "Praistier",
    pos: "noun, plural",
    gloss: "the Prasii, the powerful people of the Ganges country",
  },
  {
    head: "Proexes",
    pos: "proper noun",
    gloss: "Proexes, Persian made satrap by Alexander",
  },
  {
    head: "Sangaios",
    pos: "proper noun",
    gloss: "Sangaeus, exile from Taxila who joined Alexander",
  },
  {
    head: "Schehrisebz",
    pos: "proper noun",
    gloss: "Shahrisabz, town in the Kashka valley",
  },
  {
    head: "Sejestan",
    pos: "proper noun",
    gloss: "Seistan, the country around the Helmand lake, ancient Drangiana",
  },
  {
    head: "Siber",
    pos: "noun, plural",
    gloss: "the Sibae, warlike people between the Acesines and the Hydraotes",
  },
  {
    head: "Sindh",
    pos: "proper noun",
    gloss: "Sind, the lower Indus country",
  },
  {
    head: "Sisikottos",
    pos: "proper noun",
    gloss: "Sisicottus, Indian noble who joined Bessus and later Alexander",
  },
  {
    head: "Sogdianerland",
    pos: "noun",
    gloss: "the land of the Sogdians",
  },
  {
    head: "Susia",
    pos: "proper noun",
    gloss: "Susia, town of Areia on the border of the province",
  },
  {
    head: "Tauron",
    pos: "proper noun",
    gloss: "Tauron, Macedonian commander of the light-armed troops at the Hydaspes",
  },
  {
    head: "Tymphaier",
    pos: "noun, plural",
    gloss: "the Tymphaeans, people of Tymphaea in Epirus",
  },
  {
    head: "Roxane",
    pos: "proper noun",
    gloss: "Roxane, Bactrian princess whom Alexander married in 327 BC, mother of Alexander IV",
  },
  {
    head: "Pisidien",
    pos: "proper noun",
    gloss: "Pisidia, mountainous region of Asia Minor north of Pamphylia",
  },
  {
    head: "Karien",
    pos: "proper noun",
    gloss: "Caria, region of south-western Asia Minor",
  },
  {
    head: "Kappadokien",
    pos: "proper noun",
    gloss: "Cappadocia, inland region of eastern Asia Minor",
  },
  {
    head: "Euphrat",
    pos: "proper noun",
    gloss: "the Euphrates, river of Mesopotamia",
  },
  {
    head: "Gedrosien",
    pos: "proper noun",
    gloss: "Gedrosia, desert coast of south-eastern Iran",
  },
  {
    head: "Indien",
    pos: "proper noun",
    gloss: "India, the land of the Indus and beyond",
  },
  {
    head: "Hyphasis",
    pos: "proper noun",
    gloss: "the Hyphasis (Beas), the easternmost river of Alexander’s march, where the army refused to go on",
  },
  {
    head: "Maller",
    pos: "noun, plural",
    gloss: "the Malli, Indian people on the Hydraotes and Acesines, subdued by Alexander in 325 BC",
  },
  {
    head: "Gangesland",
    pos: "noun",
    gloss: "the Ganges country, the realm east of the Hyphasis",
  },
  {
    head: "Massageten",
    pos: "noun, plural",
    gloss: "the Massagetae, nomadic people of the steppe beyond the Jaxartes",
  },
  {
    head: "Assakener",
    pos: "noun, plural",
    gloss: "the Assacenians, Indian hill people of the Swat valley",
  },
  {
    head: "Kathaier",
    pos: "noun, plural",
    gloss: "the Cathaeans, warlike Indian people between the Hydraotes and the Hyphasis, with the capital Sangala",
  },
  {
    head: "Chorienes",
    pos: "proper noun",
    gloss: "Chorienes, Sogdian lord whose rock fortress Alexander besieged",
  },
  {
    head: "Hipparchie",
    pos: "noun",
    gloss: "hipparchy, a cavalry division of two lochoi, Droysen’s rendering of the Companion cavalry unit",
  },
  {
    head: "Proskynesis",
    pos: "noun",
    gloss: "proskynesis, the Persian act of prostration before the king, which Alexander tried to introduce",
  },
  {
    head: "Stromflotte",
    pos: "noun",
    gloss: "river fleet, the fleet built for the descent of the Hydaspes",
  },
  {
    head: "Stromufer",
    pos: "noun",
    gloss: "riverbank",
  },
  {
    head: "Felsenburg",
    pos: "noun",
    gloss: "rock fortress, citadel on a crag",
  },
  {
    head: "Indusmündung",
    pos: "noun",
    gloss: "the mouth of the Indus",
  },
  {
    head: "Schiffswerft",
    pos: "noun",
    gloss: "shipyard, dockyard",
  },
  {
    head: "Sogdfluss",
    pos: "proper noun",
    gloss: "the Sogdian river, the Polytimetus (Zarafshan)",
  },
  {
    head: "Strommündung",
    pos: "noun",
    gloss: "the mouth of a river",
  },
  {
    head: "Ufergegend",
    pos: "noun",
    gloss: "riverside country",
  },
  {
    head: "Heerfahrt",
    pos: "noun",
    gloss: "military expedition, campaign",
  },
  {
    head: "Lagide",
    pos: "noun",
    gloss: "a Lagid, a descendant of Lagus, especially Ptolemy and his dynasty",
  },
  {
    head: "Winterrast",
    pos: "noun",
    gloss: "winter rest, winter quarters",
  },
  {
    head: "Trierarch",
    pos: "noun",
    gloss: "trierarch, commander of a trireme",
  },
  {
    head: "Königsmörder",
    pos: "noun",
    gloss: "king-slayer, regicide",
  },
  {
    head: "sogdianisch",
    pos: "adjective",
    gloss: "Sogdian, of Sogdiana",
  },
  {
    head: "arianisch",
    pos: "adjective",
    gloss: "Arian, of Aria",
  },
  {
    head: "oceanisch",
    pos: "adjective",
    gloss: "oceanic, of the Ocean",
  },
  {
    head: "baktrianisch",
    pos: "adjective",
    gloss: "Bactrian",
  },
  {
    head: "mallisch",
    pos: "adjective",
    gloss: "of the Malli",
  },
  {
    head: "oxianisch",
    pos: "adjective",
    gloss: "Oxian, of the Oxus country",
  },
  {
    head: "sogdisch",
    pos: "adjective",
    gloss: "Sogdian",
  },
  {
    head: "daisch",
    pos: "adjective",
    gloss: "of the Dahae",
  },
  {
    head: "arachosisch",
    pos: "adjective",
    gloss: "of Arachosia",
  },
  {
    head: "transoxianisch",
    pos: "adjective",
    gloss: "transoxanian, beyond the Oxus",
  },
  {
    head: "Arachosier",
    pos: "noun",
    gloss: "an Arachosian, a person from Arachosia",
  },
  {
    head: "Zaranger",
    pos: "noun, plural",
    gloss: "the Zarangians (Drangians), people of Drangiana",
  },
  {
    head: "Saken",
    pos: "noun, plural",
    gloss: "the Sacae, nomads of Central Asia",
  },
  {
    head: "Kardianer",
    pos: "noun, plural",
    gloss: "the Cardians, people of Cardia in the Thracian Chersonese",
  },
  {
    head: "Kerkur",
    pos: "noun",
    gloss: "kerkouros, a light fast ship type",
  },
  {
    head: "Glause",
    pos: "noun, plural",
    gloss: "the Glausae (Glauganicae), Indian tribe on the Hydaspes",
  },
  {
    head: "Kriegselephanten",
    pos: "noun",
    gloss: "war elephants",
  },
  {
    head: "Kriegswagen",
    pos: "noun",
    gloss: "war chariot",
  },
  {
    head: "Nachbarfürst",
    pos: "noun",
    gloss: "neighbouring prince",
  },
  {
    head: "Gaufürst",
    pos: "noun",
    gloss: "district prince, chief of a canton",
  },
  {
    head: "Gebirgswall",
    pos: "noun",
    gloss: "mountain rampart, a mountain chain as a barrier",
  },
  {
    head: "fruchtreich",
    pos: "adjective",
    gloss: "fruitful, rich in produce",
  },
  {
    head: "Hofsitte",
    pos: "noun",
    gloss: "court custom, court etiquette",
  },
  {
    head: "Thalland",
    pos: "noun",
    gloss: "valley land, land of valleys",
  },
  {
    head: "Westwelt",
    pos: "noun",
    gloss: "the western world, the West",
  },
  {
    head: "Ceremoniel",
    pos: "noun",
    gloss: "ceremonial, court ceremony",
  },
  {
    head: "Pfahlwerk",
    pos: "noun",
    gloss: "palisade, stockade",
  },
  {
    head: "Postenlinie",
    pos: "noun",
    gloss: "line of outposts",
  },
  {
    head: "Rastzeit",
    pos: "noun",
    gloss: "time of rest",
  },
  {
    head: "Ruderschlag",
    pos: "noun",
    gloss: "stroke of the oar",
  },
  {
    head: "Stromfahrt",
    pos: "noun",
    gloss: "voyage on a river",
  },
  {
    head: "Südarmee",
    pos: "noun",
    gloss: "the southern army",
  },
  {
    head: "Indusbrücke",
    pos: "noun",
    gloss: "bridge over the Indus",
  },
  {
    head: "Hochkette",
    pos: "noun",
    gloss: "high mountain chain",
  },
  {
    head: "Königslose",
    pos: "noun",
    gloss: "king-less one, member of a people without kings",
  },
  {
    head: "Halbtriere",
    pos: "noun",
    gloss: "hemiolia, a light warship of about one and a half banks of oars",
  },
  {
    head: "Dreißigruderer",
    pos: "noun",
    gloss: "triacontor, a thirty-oared ship",
  },
  {
    head: "Völkergrenze",
    pos: "noun",
    gloss: "boundary between peoples",
  },
  {
    head: "Belagerungsarbeit",
    pos: "noun",
    gloss: "siege work",
  },
  {
    head: "Feldarmee",
    pos: "noun",
    gloss: "field army",
  },
  {
    head: "Gewaltrecht",
    pos: "noun",
    gloss: "right of force, might as right",
  },
  {
    head: "Sturmzeug",
    pos: "noun",
    gloss: "assault equipment",
  },
  {
    head: "Weltverkehr",
    pos: "noun",
    gloss: "world traffic, world trade",
  },
  {
    head: "Absendung",
    pos: "noun",
    gloss: "sending off, dispatch",
  },
  {
    head: "Akesinesmündung",
    pos: "noun",
    gloss: "the mouth of the Acesines, where it joins the Indus",
  },
  {
    head: "Schiffsleute",
    pos: "noun, plural",
    gloss: "ship’s crews, sailors",
  },
  {
    head: "Fußsteig",
    pos: "noun",
    gloss: "footpath",
  },
  {
    head: "unterminiren",
    pos: "verb",
    gloss: "to undermine",
  },
  {
    head: "verschilden",
    pos: "verb",
    gloss: "to cover with shields (verschildet, shielded over)",
  },
  {
    head: "Misvergnügte",
    pos: "noun",
    gloss: "the discontented (Droysen’s Mis- for Miss-)",
  },
  {
    head: "Bergzug",
    pos: "noun",
    gloss: "mountain range",
  },
  {
    head: "Hochgebirge",
    pos: "noun",
    gloss: "high mountains",
  },
  {
    head: "Opis",
    pos: "proper noun",
    gloss: "Opis, city on the Tigris near the later Seleucia, where in 324 BC Alexander quelled the mutiny of the Macedonian veterans",
  },
  {
    head: "Oreiten",
    pos: "proper noun, plural",
    gloss: "the Oreitae, people of the coast and hills west of the Indus delta (Las Bela), subdued by Leonnatus in 325 BC before Alexander’s march through Gedrosia",
  },
  {
    head: "Archias",
    pos: "proper noun",
    gloss: "Archias: Archias of Pella, trierarch in Nearchus’ fleet (325 BC), who explored the Persian Gulf as far as the islands of Icarus and Tylos; and Archias of Thurii, the former actor who hunted down the anti-Macedonian orators for Antipater (322 BC); read by context",
  },
  {
    head: "Areiopag",
    pos: "proper noun",
    gloss: "the Areopagus, the ancient council of Athens, which in 324 BC investigated those bribed with Harpalus’ money",
  },
  {
    head: "Peithagoras",
    pos: "proper noun",
    gloss: "Peithagoras (Pythagoras) of Amphipolis, seer who read the omens in Babylon for Hephaestion and Alexander (323 BC)",
  },
  {
    head: "Philokles",
    pos: "proper noun",
    gloss: "Philocles, Athenian general in command of the Piraeus harbour guard when Harpalus arrived (324 BC); later condemned for taking his bribes",
  },
  {
    head: "Kalanos",
    pos: "proper noun",
    gloss: "Calanus, Indian ascetic (gymnosophist) in Alexander’s following, who burned himself on a pyre in Persia in 324 BC",
  },
  {
    head: "Pythionike",
    pos: "proper noun",
    gloss: "Pythionice, Athenian courtesan, mistress of Harpalus (d. c. 325 BC), for whom he raised a costly tomb at Athens",
  },
  {
    head: "Eulaios",
    pos: "proper noun",
    gloss: "the Eulaeus (modern Karun), river of Susiana by Susa, up which Nearchus’ fleet sailed in 324 BC",
  },
  {
    head: "Apollophanes",
    pos: "proper noun",
    gloss: "Apollophanes, Alexander’s satrap over the Arabitae and Gedrosians, deposed after the Oreitae were subdued (325 BC)",
  },
  {
    head: "Herakon",
    pos: "proper noun",
    gloss: "Heracon, Macedonian officer who led the mercenary cavalry with Craterus’ veterans homeward from Opis (324 BC)",
  },
  {
    head: "Pallakopas",
    pos: "proper noun",
    gloss: "the Pallacopas, canal west of the Euphrates that drained its floodwater; Alexander explored and had it improved in 323 BC",
  },
  {
    head: "Sibyrtios",
    pos: "proper noun",
    gloss: "Sibyrtius, Macedonian satrap of Carmania from 325/4 BC, later of Arachosia",
  },
  {
    head: "Arianas",
    pos: "proper noun",
    gloss: "Ariana, the Greek name of the eastern Iranian highland; in Droysen the region of Aria, Drangiana and neighbours",
  },
  {
    head: "Medios",
    pos: "proper noun",
    gloss: "Medius of Larissa, Thessalian companion of Alexander, at whose banquet the king drank before his final illness (323 BC)",
  },
  {
    head: "Daisios",
    pos: "proper noun",
    gloss: "Daisios, Macedonian month (May–June), in which Alexander fell ill in 323 BC",
  },
  {
    head: "Heroldsruf",
    pos: "noun",
    gloss: "herald’s call, proclamation by a herald",
  },
  {
    head: "Thoas",
    pos: "proper noun",
    gloss: "Thoas, Macedonian officer who succeeded Apollophanes as satrap in Carmania (324 BC)",
  },
  {
    head: "Aspastes",
    pos: "proper noun",
    gloss: "Aspastes, satrap of Carmania, deposed by Alexander on his return in 325/4 BC",
  },
  {
    head: "Kassandros",
    pos: "proper noun",
    gloss: "Cassander (c. 355–297 BC), son of Antipater, sent to Babylon in 323 BC to answer charges against his father; chiliarch beside Antigonus from 321 BC; later king of Macedonia",
  },
  {
    head: "Orxines",
    pos: "proper noun",
    gloss: "Orxines, Persian noble who made himself satrap of Persis in 324 BC; put to death on Bagoas’ accusation",
  },
  {
    head: "Paraitakenen",
    pos: "proper noun, plural",
    gloss: "the Paraetaceni, a people and satrapy in the hills of Media and Persia, whose satrap Oxathres was punished in 324 BC",
  },
  {
    head: "Pytheas",
    pos: "proper noun",
    gloss: "Pytheas, Athenian orator who opposed granting Alexander divine honours and accused the recipients of Harpalus’ money (324 BC)",
  },
  {
    head: "Baryaxes",
    pos: "proper noun",
    gloss: "Baryaxes, Median who assumed the tiara and the title King of the Medes and Persians; executed in 324 BC",
  },
  {
    head: "Bel",
    pos: "proper noun",
    gloss: "Bel (Marduk), chief god of Babylon, whose temple Alexander meant to restore",
  },
  {
    head: "Ekklesia",
    pos: "noun",
    gloss: "ekklesia, the sovereign popular assembly of Athens",
  },
  {
    head: "Glykera",
    pos: "proper noun",
    gloss: "Glycera (Glykera), name of Athenian hetairai: in Droysen Harpalus’ second mistress after Pythionice (324 BC); in Usener the Glykera of a letter of Alkiphron, who swears by Kalligeneia",
  },
  {
    head: "Gorgos",
    pos: "proper noun",
    gloss: "Gorgus of Iasos, Alexander’s armourer (Waffenmeister), who crowned the king with a golden wreath in 324 BC",
  },
  {
    head: "Ikaros",
    pos: "proper noun",
    gloss: "Icarus, the mythical flier; the island (Failaka) in the Persian Gulf that Alexander named after him",
  },
  {
    head: "Kallines",
    pos: "proper noun",
    gloss: "Callines, aged cavalry officer (hipparch) who spoke for the Macedonians at Opis (324 BC)",
  },
  {
    head: "Kelat",
    pos: "proper noun",
    gloss: "Kalat, upland plateau of Baluchistan beyond the border mountains of Gedrosia",
  },
  {
    head: "Mallerstadt",
    pos: "proper noun",
    gloss: "the city of the Malli (Mallians), where Alexander was gravely wounded in 326 BC",
  },
  {
    head: "Pellaier",
    pos: "proper noun",
    gloss: "man of Pella, the Macedonian capital",
  },
  {
    head: "Pura",
    pos: "proper noun",
    gloss: "Pura, chief place of Gedrosia, reached by Alexander after the desert march (325 BC)",
  },
  {
    head: "Sarapis",
    pos: "proper noun",
    gloss: "Sarapis (Serapis), the Greek-Egyptian god; his temple in Babylon was consulted over Alexander’s illness in 323 BC",
  },
  {
    head: "Tomeros",
    pos: "proper noun",
    gloss: "the Tomerus, river on the Gedrosian coast where Leonnatus defeated the Oreitae (325 BC)",
  },
  {
    head: "Hystaspes",
    pos: "proper noun",
    gloss: "Hystaspes, Persian noble name (father of Darius I); a Bactrian Hystaspes served Alexander",
  },
  {
    head: "Apollodor",
    pos: "proper noun",
    gloss: "Apollodorus (Apollodoros), Greek name: in Droysen Apollodorus of Amphipolis, Macedonian officer, Alexander’s governor of Babylon, brother of the seer Peithagoras (323 BC); in Usener pseudo-Apollodoros, author of the mythological Library, and the Apollodoros cited by Strabo",
  },
  {
    head: "Aristogeiton",
    pos: "proper noun",
    gloss: "Aristogeiton, Athenian name: in Droysen the orator and demagogue acquitted in the Harpalus affair (324 BC); in Usener the tyrannicide, who with Harmodios had bronze statues at Athens, near which stood an altar of Eudanemos",
  },
  {
    head: "Dionysios",
    pos: "proper noun",
    gloss: "Dionysius (Dionysios), Greek name: in Droysen Dionysius of Messene, found sitting on Alexander’s throne in Babylon in 323 BC, who said the god Sarapis had set him there; in Usener the speaker in Plutarch’s dialogue who says that farmers take Thalia as their own, the mythographer Dionysios Skytobrachion and, in the notes, the geographers Dionysios Periegetes and Dionysios of Byzantium",
  },
  {
    head: "Kleomenes",
    pos: "proper noun",
    gloss: "Cleomenes of Naucratis, Alexander’s financial governor of Egypt and Arabia (d. 322 BC), notorious for grain profiteering",
  },
  {
    head: "Naukratis",
    pos: "proper noun",
    gloss: "Naucratis, Greek trading city in the Nile delta",
  },
  {
    head: "Amastris",
    pos: "proper noun",
    gloss: "Amastris, Persian noblewoman, niece of Darius III, married to Craterus at the Susa weddings (324 BC)",
  },
  {
    head: "Androsthenes",
    pos: "proper noun",
    gloss: "Androsthenes of Thasos, captain who explored the Persian Gulf (Bahrain) for Alexander in 324–323 BC",
  },
  {
    head: "Deinokrates",
    pos: "proper noun",
    gloss: "Dinocrates of Rhodes, architect of Alexandria; planned to carve Mount Athos into a statue of Alexander and designed Hephaestion’s pyre",
  },
  {
    head: "Eresos",
    pos: "proper noun",
    gloss: "Eresus (Eresos), city on Lesbos, to which Alexander ordered the return of exiles in 324 BC; Usener quotes its judges’ oath, which ended ‘so truly may Zeus and Helios help me’",
  },
  {
    head: "Jasos",
    pos: "proper noun",
    gloss: "Iasus, Greek city on the coast of Caria, home of the armourer Gorgus",
  },
  {
    head: "Kalymna",
    pos: "proper noun",
    gloss: "Calymna (Kalymna), Dorian island off Caria in the Aegean; Usener notes the worship of Panakeia there",
  },
  {
    head: "Kios",
    pos: "proper noun",
    gloss: "Cius, Greek city on the Propontis in Bithynia",
  },
  {
    head: "Kyme",
    pos: "proper noun",
    gloss: "Cumae, oldest Greek colony in Italy, near Naples",
  },
  {
    head: "Mylasa",
    pos: "proper noun",
    gloss: "Mylasa, city of Caria in Asia Minor",
  },
  {
    head: "Onesikritos",
    pos: "proper noun",
    gloss: "Onesicritus of Astypalaea, helmsman of Alexander’s ship, historian of his campaigns and a follower of Diogenes",
  },
  {
    head: "Ordanes",
    pos: "proper noun",
    gloss: "Ordanes, Persian who stirred revolt in Ariana against Alexander (325/4 BC)",
  },
  {
    head: "Phrasaortes",
    pos: "proper noun",
    gloss: "Phrasaortes, satrap of Persis appointed by Alexander in 330 BC; died before the king returned in 324 BC",
  },
  {
    head: "Thibron",
    pos: "proper noun",
    gloss: "Thibron, Spartan who murdered Harpalus in Crete (323 BC), then took his mercenaries to Cyrenaica and was crucified at Apollonia (322 BC)",
  },
  {
    head: "Timotheos",
    pos: "proper noun",
    gloss: "Timotheus, Athenian general (c. 415–354 BC), who took Samos in 365 BC",
  },
  {
    head: "Tlepolemos",
    pos: "proper noun",
    gloss: "Tlepolemus (Tlepolemos), Greek name: in Droysen the Macedonian officer, satrap of Carmania after Sibyrtius, then of Persis; in Usener the hero of Rhodes, whose death the women were said to have avenged on Helen Dendritis",
  },
  {
    head: "Zagrosgebirge",
    pos: "proper noun",
    gloss: "the Zagros mountains, the range between Mesopotamia and the Iranian plateau",
  },
  {
    head: "Zagrospässen",
    pos: "noun, plural",
    gloss: "the passes of the Zagros between Mesopotamia and Media",
  },
  {
    head: "Abdallah",
    pos: "proper noun",
    gloss: "Abdallah, Arab caliph’s name; Droysen cites the Caliph’s ban on invading the Gedrosian desert",
  },
  {
    head: "Achaimenidenreich",
    pos: "noun",
    gloss: "the Achaemenid Empire, the Persian empire that Alexander conquered",
  },
  {
    head: "Agen",
    pos: "proper noun",
    gloss: "Agen, satyr play attributed to Python of Byzantium, mocking Harpalus’ flight (324 BC)",
  },
  {
    head: "Aithioper",
    pos: "proper noun, plural",
    gloss: "the Ethiopians, who sent envoys to Alexander in Babylon",
  },
  {
    head: "Amadas",
    pos: "proper noun",
    gloss: "Amadas, Macedonian cavalry officer who returned with Craterus’ veterans in 324 BC",
  },
  {
    head: "Amphipolite",
    pos: "noun",
    gloss: "man of Amphipolis, the Macedonian city on the Strymon",
  },
  {
    head: "Anamis",
    pos: "proper noun",
    gloss: "the Anamis (Minab), river of Harmozia on the Carmanian coast, where Nearchus met Alexander (325 BC)",
  },
  {
    head: "Anamisstromes",
    pos: "noun",
    gloss: "of the Anamis river",
  },
  {
    head: "Anytis",
    pos: "proper noun",
    gloss: "Anaitis (Anahita), Persian goddess of waters and fertility; her temple at Babylon is described by Droysen",
  },
  {
    head: "Apulier",
    pos: "proper noun, plural",
    gloss: "the Apulians, people of south-east Italy",
  },
  {
    head: "Araberland",
    pos: "noun",
    gloss: "Arabia, the land of the Arabs",
  },
  {
    head: "Arbiosmündung",
    pos: "noun",
    gloss: "the mouth of the Arbius, river of the Arabitae in Gedrosia",
  },
  {
    head: "Arbiosstromes",
    pos: "noun",
    gloss: "of the Arbius river",
  },
  {
    head: "Arbitenlande",
    pos: "noun",
    gloss: "land of the Arabitae, west of the Indus",
  },
  {
    head: "Aristonus",
    pos: "proper noun",
    gloss: "Aristonous of Pella, Alexander’s bodyguard, crowned for valour at Opis (324 BC); Olympias’ strategus in Amphipolis, who defeated Cassander’s general Crateuas and was later murdered by Crateuas’ kinsmen at Cassander’s instigation (316 BC)",
  },
  {
    head: "Artakama",
    pos: "proper noun",
    gloss: "Artacama, daughter of Artabazus, given to Ptolemy at the Susa weddings (324 BC)",
  },
  {
    head: "Artobares",
    pos: "proper noun",
    gloss: "Artobares, one of the Persians (brother of Mithrocaeus) admitted to Alexander’s cavalry agema (324 BC)",
  },
  {
    head: "Artonis",
    pos: "proper noun",
    gloss: "Artonis, daughter of Artabazus, given to Eumenes at the Susa weddings (324 BC)",
  },
  {
    head: "Athos",
    pos: "proper noun",
    gloss: "Mount Athos, peninsula of Chalcidice; Dinocrates proposed to carve it into a statue of Alexander",
  },
  {
    head: "Bageia",
    pos: "proper noun",
    gloss: "Bageia, headland on the Carmanian coast passed by Nearchus’ fleet (325 BC)",
  },
  {
    head: "Bagistane",
    pos: "proper noun",
    gloss: "Bagistana (Behistun), mountain pass with sacred spring on the road to Ecbatana",
  },
  {
    head: "Bakchis",
    pos: "proper noun",
    gloss: "Bacchis, Greek flute-girl and courtesan",
  },
  {
    head: "Blaundos",
    pos: "proper noun",
    gloss: "Blaundus, city in Phrygia in Asia Minor, where Macedonians were settled",
  },
  {
    head: "Capua",
    pos: "proper noun",
    gloss: "Capua, city of Campania in Italy; Usener notes the many votive images of a Kurotrophos excavated near it",
  },
  {
    head: "Daunier",
    pos: "proper noun, plural",
    gloss: "the Daunians, people of Apulia in south-east Italy; Usener notes their cult of Alexandra",
  },
  {
    head: "Dekastateros",
    pos: "noun",
    gloss: "Dekastateros: Droysen’s term for the veteran Macedonian in the third rank of the reformed Persian-Macedonian phalanx file (324 BC); the pay-rank name is uncertain",
  },
  {
    head: "Dokimeion",
    pos: "proper noun",
    gloss: "Docimeum, city of Phrygia in Asia Minor, where Macedonians were settled",
  },
  {
    head: "Drypetis",
    pos: "proper noun",
    gloss: "Drypetis, daughter of Darius III, married to Hephaestion at the Susa weddings (324 BC)",
  },
  {
    head: "Elaia",
    pos: "proper noun",
    gloss: "Elaea, Greek port city in Aeolis on the coast of Asia Minor",
  },
  {
    head: "Eordaia",
    pos: "proper noun",
    gloss: "Eordaea, Macedonian region west of Pella; Eordaian",
  },
  {
    head: "Eudemos",
    pos: "proper noun",
    gloss: "Eudemus, Macedonian officer commanding the Thracians in India, who took over the satrapy with Taxiles (324 BC); he murdered King Porus, marched against Peithon in 318 BC, and brought his elephants to Eumenes; one of the conspirators against Eumenes, he revealed the plot to him (316 BC)",
  },
  {
    head: "Gergethos",
    pos: "proper noun",
    gloss: "Gergithus, small town in the Troad",
  },
  {
    head: "Gerra",
    pos: "proper noun",
    gloss: "Gerrha, trading city on the Arabian coast of the Persian Gulf",
  },
  {
    head: "Harmozia",
    pos: "proper noun",
    gloss: "Harmozia, fertile coast of Carmania at the Strait of Hormuz where Nearchus landed (325 BC)",
  },
  {
    head: "Heliaia",
    pos: "proper noun",
    gloss: "the Heliaea, the great popular law court of Athens",
  },
  {
    head: "Heroonpolis",
    pos: "proper noun",
    gloss: "Heroonpolis, port at the head of the Gulf of Suez (Red Sea)",
  },
  {
    head: "Hieron",
    pos: "proper noun",
    gloss: "Hieron of Soloi, helmsman ordered by Alexander to sail round Arabia (324 BC)",
  },
  {
    head: "Himeraios",
    pos: "proper noun",
    gloss: "Himeraeus, Athenian prosecutor in the Harpalus trials (324 BC)",
  },
  {
    head: "Histanes",
    pos: "proper noun",
    gloss: "Histanes, brother of Roxane, admitted to Alexander’s cavalry agema (324 BC)",
  },
  {
    head: "Holwan",
    pos: "proper noun",
    gloss: "Holwan, modern place on the site of Celonae at the foot of the Zagros",
  },
  {
    head: "Hydarnes",
    pos: "proper noun",
    gloss: "Hydarnes, son of the satrap Mazaeus, admitted to Alexander’s cavalry agema (324 BC)",
  },
  {
    head: "Hydrakes",
    pos: "proper noun",
    gloss: "Hydraces, native of the Carmanian coast who guided Nearchus’ fleet (325 BC)",
  },
  {
    head: "Hyraotes",
    pos: "proper noun",
    gloss: "the Hydraotes (Ravi), river of the Punjab",
  },
  {
    head: "Ichthyophage",
    pos: "noun",
    gloss: "Fish-eater, member of the Ichthyophagi, the coastal tribes of Gedrosia and Carmania who lived on fish",
  },
  {
    head: "Iskander",
    pos: "proper noun",
    gloss: "Iskander, the Eastern form of the name Alexander",
  },
  {
    head: "Islam",
    pos: "proper noun",
    gloss: "Islam, the religion of Muhammad",
  },
  {
    head: "Karrai",
    pos: "proper noun",
    gloss: "Karrai, a village on Alexander’s march from Opis to Sambata in 324 BC (Diod. XVII. 110); not Carrhae in Mesopotamia",
  },
  {
    head: "Kausia",
    pos: "noun",
    gloss: "kausia, the broad Macedonian felt hat, worn by Alexander",
  },
  {
    head: "Kelonai",
    pos: "proper noun",
    gloss: "Celonae (Holwan), city of Media at the foot of the Zagros pass",
  },
  {
    head: "Kleon",
    pos: "proper noun",
    gloss: "Cleon, Athenian demagogue (d. 422 BC)",
  },
  {
    head: "Kokala",
    pos: "proper noun",
    gloss: "Cocala, place on the Gedrosian coast where Nearchus’ fleet rested",
  },
  {
    head: "Komana",
    pos: "proper noun",
    gloss: "Comana, temple state of Cappadocia (and Pontus), dedicated to Ma-Bellona",
  },
  {
    head: "Kopaissee",
    pos: "proper noun",
    gloss: "Lake Copais in Boeotia, whose drainage channels Alexander had cleared",
  },
  {
    head: "Kophenflusse",
    pos: "noun",
    gloss: "the river Cophen (Kabul river)",
  },
  {
    head: "Krotoniaten",
    pos: "proper noun, plural",
    gloss: "people of Croton, Greek city in southern Italy",
  },
  {
    head: "Messene",
    pos: "proper noun",
    gloss: "Messene, city of the Peloponnese",
  },
  {
    head: "Mikkalos",
    pos: "proper noun",
    gloss: "Miccalus of Clazomenae, sent to Phoenicia in 324 BC to hire ships and crews",
  },
  {
    head: "Mithrokaios",
    pos: "proper noun",
    gloss: "Mithrocaeus, one of the Persians admitted to Alexander’s cavalry agema (324 BC)",
  },
  {
    head: "Mnesaichmos",
    pos: "proper noun",
    gloss: "Mnesaechmus, Athenian prosecutor in the Harpalus trials (324 BC)",
  },
  {
    head: "Munychia",
    pos: "proper noun",
    gloss: "Munychia, hill and harbour of the Piraeus at Athens; Usener cites Polemon for a hero Akratopotes there",
  },
  {
    head: "Neapolis",
    pos: "proper noun",
    gloss: "Neapolis (Naples), Greek city on the Campanian coast",
  },
  {
    head: "Nordafrika",
    pos: "proper noun",
    gloss: "North Africa, the coast with the Punic colonies",
  },
  {
    head: "Oreitenlande",
    pos: "noun",
    gloss: "the land of the Oreitae",
  },
  {
    head: "Oreitis",
    pos: "proper noun",
    gloss: "Oreitis, land of the Oreitae west of the Indus",
  },
  {
    head: "Osthanes",
    pos: "proper noun",
    gloss: "Ostanes, Persian Magian in Alexander’s company",
  },
  {
    head: "Palaiopolis",
    pos: "proper noun",
    gloss: "Palaeopolis, old town of Naples",
  },
  {
    head: "Phradasmanes",
    pos: "proper noun",
    gloss: "Phradasmenes, son of Phrataphernes of Parthia, admitted to Alexander’s cavalry agema (324 BC)",
  },
  {
    head: "Pisaios",
    pos: "proper noun",
    gloss: "Pisaeus, bodyguard or marshal honoured by Alexander; identity uncertain; in Droysen’s Book Two the father of Aristonus",
  },
  {
    head: "Python",
    pos: "proper noun",
    gloss: "Python of Byzantium, writer of the satyr play Agen on Harpalus’ flight",
  },
  {
    head: "Pästum",
    pos: "proper noun",
    gloss: "Paestum, Greek city (Poseidonia) in Lucania",
  },
  {
    head: "Rambakia",
    pos: "proper noun",
    gloss: "Rhambacia, largest village of the Oreitae, later the site of Hephaestion’s city foundation",
  },
  {
    head: "Rossos",
    pos: "proper noun",
    gloss: "Rhossus, Syrian coastal town",
  },
  {
    head: "Roxanes",
    pos: "proper noun",
    gloss: "Roxane, Bactrian wife of Alexander",
  },
  {
    head: "Sambata",
    pos: "proper noun",
    gloss: "Sambata, place on the road from Opis to Ecbatana",
  },
  {
    head: "Scheidegebirges",
    pos: "noun",
    gloss: "of the dividing mountains between India and Iran",
  },
  {
    head: "Sittakene",
    pos: "proper noun",
    gloss: "Sittacene, district of Mesopotamia near Opis",
  },
  {
    head: "Sphines",
    pos: "proper noun",
    gloss: "Sphines, native name of the Indian ascetic Calanus",
  },
  {
    head: "Stratokles",
    pos: "proper noun",
    gloss: "Stratocles, Athenian prosecutor in the Harpalus trials (324 BC)",
  },
  {
    head: "Tauriskon",
    pos: "proper noun",
    gloss: "Tauriscus, accomplice of Harpalus’ first flight (333 BC)",
  },
  {
    head: "Tylos",
    pos: "proper noun",
    gloss: "Tylos (Bahrain), island in the Persian Gulf",
  },
  {
    head: "Uragos",
    pos: "noun",
    gloss: "uragos, the rear-rank officer of a Macedonian file",
  },
  {
    head: "Mesaichmos",
    pos: "proper noun",
    gloss: "Menesaechmus: Droysen’s Mesaichmos, Athenian politician who ousted Lycurgus’ party in 326 BC",
  },
  {
    head: "Kameele",
    pos: "noun, plural",
    gloss: "camels (Droysen spells Kameel)",
  },
  {
    head: "Klippenzug",
    pos: "noun",
    gloss: "chain of crags, rocky ridge",
  },
  {
    head: "Zurückführung",
    pos: "noun",
    gloss: "leading back, restoration; tracing something back to its origin",
  },
  {
    head: "gedrosisch",
    pos: "adjective",
    gloss: "Gedrosian, of Gedrosia (Baluchistan)",
  },
  {
    head: "landein",
    pos: "adverb",
    gloss: "inland",
  },
  {
    head: "Opferschau",
    pos: "noun",
    gloss: "inspection of sacrificial victims, divination from entrails",
  },
  {
    head: "nysäisch",
    pos: "adjective",
    gloss: "Nysaean, of Nysa: the Nysaean horses of the Median plain",
  },
  {
    head: "Dionysien",
    pos: "noun, plural",
    gloss: "the Dionysia, festivals of Dionysus, great in Athens in spring",
  },
  {
    head: "Hochzeitfeier",
    pos: "noun",
    gloss: "wedding feast",
  },
  {
    head: "Völkerleben",
    pos: "noun",
    gloss: "the life of nations",
  },
  {
    head: "Gedrosier",
    pos: "noun, plural",
    gloss: "the Gedrosians, inhabitants of Gedrosia (Baluchistan)",
  },
  {
    head: "Kleinodie",
    pos: "noun",
    gloss: "jewel, treasure",
  },
  {
    head: "Schatzamt",
    pos: "noun",
    gloss: "treasury (office); the post of Harpalus",
  },
  {
    head: "Einfahrt",
    pos: "noun",
    gloss: "entrance, passage into a gulf",
  },
  {
    head: "Gerath",
    pos: "noun",
    gloss: "equipment, utensils (Droysen’s spelling of Gerät)",
  },
  {
    head: "Kossaier",
    pos: "noun, plural",
    gloss: "the Cossaeans, robber tribe of the Zagros mountains, subdued by Alexander in 324 BC",
  },
  {
    head: "Lukaner",
    pos: "noun, plural",
    gloss: "the Lucanians, Italic people of southern Italy",
  },
  {
    head: "harpalisch",
    pos: "adjective",
    gloss: "of Harpalus (as in harpalische Processe, the trials over his bribes at Athens, 324 BC)",
  },
  {
    head: "karmanisch",
    pos: "adjective",
    gloss: "Carmanian, of Carmania",
  },
  {
    head: "Brettier",
    pos: "noun, plural",
    gloss: "the Bruttians, Italic people of Calabria",
  },
  {
    head: "Maitresse",
    pos: "noun",
    gloss: "mistress, concubine",
  },
  {
    head: "Ichthyophagen",
    pos: "noun, plural",
    gloss: "the Ichthyophagi, fish-eating tribes",
  },
  {
    head: "Hyrkaner",
    pos: "noun, plural",
    gloss: "the Hyrcanians, people on the south-east shore of the Caspian",
  },
  {
    head: "Hyrkanier",
    pos: "noun, plural",
    gloss: "the Hyrcanians, people on the south-east shore of the Caspian",
  },
  {
    head: "Chorasmier",
    pos: "noun, plural",
    gloss: "the Chorasmians, people of Khorezm on the Oxus",
  },
  {
    head: "Chorasmierkönig",
    pos: "noun",
    gloss: "king of the Chorasmians, who offered Alexander alliance",
  },
  {
    head: "Drangianer",
    pos: "noun, plural",
    gloss: "the Drangianians, people of Drangiana (Sistan)",
  },
  {
    head: "Iberier",
    pos: "noun, plural",
    gloss: "the Iberians, people of the Caucasus (Georgia) or of Spain",
  },
  {
    head: "Iranier",
    pos: "noun, plural",
    gloss: "the Iranians",
  },
  {
    head: "Epeiroten",
    pos: "noun, plural",
    gloss: "the Epirotes, inhabitants of Epirus",
  },
  {
    head: "Epeirotenkönig",
    pos: "noun",
    gloss: "king of the Epirotes (Alexander of Epirus, d. 331 BC)",
  },
  {
    head: "Ainianen",
    pos: "noun, plural",
    gloss: "the Aenianes, people of the upper Spercheios in Thessaly",
  },
  {
    head: "Antiat",
    pos: "noun",
    gloss: "man of Antium, Latin coastal city of Latium",
  },
  {
    head: "Arbite",
    pos: "noun",
    gloss: "an Arabites, member of the people of the Arbius river in Gedrosia",
  },
  {
    head: "Arbiten",
    pos: "noun, plural",
    gloss: "the Arabitae, people west of the Indus",
  },
  {
    head: "Beltempel",
    pos: "noun",
    gloss: "temple of Bel at Babylon (Esagila)",
  },
  {
    head: "Belthurm",
    pos: "noun",
    gloss: "tower of Bel, the great ziggurat of Babylon",
  },
  {
    head: "Chiliarche",
    pos: "noun",
    gloss: "chiliarch, commander of a thousand",
  },
  {
    head: "Pentakosiarchen",
    pos: "noun, plural",
    gloss: "pentacosiarchs, commanders of five hundred",
  },
  {
    head: "Dekadarch",
    pos: "noun",
    gloss: "decadarch, commander of a file of ten",
  },
  {
    head: "Epibat",
    pos: "noun",
    gloss: "epibates, marine fighting aboard a warship",
  },
  {
    head: "Archigrammateus",
    pos: "noun",
    gloss: "chief secretary (Greek title)",
  },
  {
    head: "Architheorie",
    pos: "noun",
    gloss: "official delegation of state envoys (theoroi) to a festival",
  },
  {
    head: "Theore",
    pos: "noun",
    gloss: "theoros, sacred envoy sent to a Panhellenic festival",
  },
  {
    head: "Theorikenkasse",
    pos: "noun",
    gloss: "the Theoric fund at Athens, paying for festival shows",
  },
  {
    head: "Penteren",
    pos: "noun, plural",
    gloss: "quinqueremes, ships with five banks of oars",
  },
  {
    head: "Tetreren",
    pos: "noun, plural",
    gloss: "quadriremes, ships with four banks of oars",
  },
  {
    head: "Nauarchen",
    pos: "noun, plural",
    gloss: "nauarchs, fleet commanders",
  },
  {
    head: "Triarier",
    pos: "noun, plural",
    gloss: "triarii, veteran Roman heavy infantry of the third line",
  },
  {
    head: "Silberschildner",
    pos: "noun, plural",
    gloss: "Silver Shields, Macedonian elite infantry (Argyraspids), after their silver-plated shields",
  },
  {
    head: "Manipularordnung",
    pos: "noun",
    gloss: "manipular order, the Roman army arrangement in maniples",
  },
  {
    head: "Doppelsöldner",
    pos: "noun",
    gloss: "double-pay soldier, mercenary receiving twofold pay",
  },
  {
    head: "Rhapsoden",
    pos: "noun, plural",
    gloss: "rhapsodes, reciters of epic poems",
  },
  {
    head: "Flötenbläserin",
    pos: "noun",
    gloss: "flute-girl",
  },
  {
    head: "Kunstreiter",
    pos: "noun",
    gloss: "circus rider",
  },
  {
    head: "Waffenmeister",
    pos: "noun",
    gloss: "master of arms, armourer",
  },
  {
    head: "Grossschatzmeister",
    pos: "noun",
    gloss: "chief treasurer, Harpalus’ office",
  },
  {
    head: "Grossmeister",
    pos: "noun",
    gloss: "grand master",
  },
  {
    head: "Satyrspiel",
    pos: "noun",
    gloss: "satyr play, the comic afterpiece of a Greek tragic trilogy",
  },
  {
    head: "Gewalthaber",
    pos: "noun",
    gloss: "holder of power, ruler",
  },
  {
    head: "Selbstherrscher",
    pos: "noun",
    gloss: "autocrat",
  },
  {
    head: "Schutzflehende",
    pos: "noun",
    gloss: "suppliant",
  },
  {
    head: "Zeichendeuter",
    pos: "noun",
    gloss: "interpreter of signs, soothsayer",
  },
  {
    head: "Zeichendeutung",
    pos: "noun",
    gloss: "divination",
  },
  {
    head: "Geheimlehre",
    pos: "noun",
    gloss: "secret doctrine, esoteric teaching",
  },
  {
    head: "Göttermischung",
    pos: "noun",
    gloss: "syncretism, mixing of gods",
  },
  {
    head: "Theokrasie",
    pos: "noun",
    gloss: "theocrasy, the fusing of gods",
  },
  {
    head: "Anthropomorphismus",
    pos: "noun",
    gloss: "anthropomorphism",
  },
  {
    head: "anthropomorphistisch",
    pos: "adjective",
    gloss: "anthropomorphic",
  },
  {
    head: "Entgötterung",
    pos: "noun",
    gloss: "loss of divinity, disenchantment",
  },
  {
    head: "Vergötterung",
    pos: "noun",
    gloss: "deification",
  },
  {
    head: "Parsenlehre",
    pos: "noun",
    gloss: "Parsi (Zoroastrian) doctrine",
  },
  {
    head: "Molochsopfer",
    pos: "noun",
    gloss: "sacrifice to Moloch, child-sacrifice",
  },
  {
    head: "Todtenfeier",
    pos: "noun",
    gloss: "funeral rites for the dead",
  },
  {
    head: "Todtenopfer",
    pos: "noun",
    gloss: "funeral sacrifice",
  },
  {
    head: "Todtenweihe",
    pos: "noun",
    gloss: "consecration for the dead",
  },
  {
    head: "Trauerzug",
    pos: "noun",
    gloss: "funeral procession",
  },
  {
    head: "Trauerchöre",
    pos: "noun, plural",
    gloss: "funeral choruses",
  },
  {
    head: "Sterbelager",
    pos: "noun",
    gloss: "death-bed",
  },
  {
    head: "Hungertode",
    pos: "noun",
    gloss: "death by starvation",
  },
  {
    head: "Ackerloos",
    pos: "noun",
    gloss: "plot of arable land, allotment (Los in 1877 spelling)",
  },
  {
    head: "Opfermahl",
    pos: "noun",
    gloss: "sacrificial meal",
  },
  {
    head: "Opferthier",
    pos: "noun",
    gloss: "sacrificial animal",
  },
  {
    head: "Opferstiere",
    pos: "noun, plural",
    gloss: "sacrificial bulls",
  },
  {
    head: "Morgenopfer",
    pos: "noun",
    gloss: "morning sacrifice",
  },
  {
    head: "Morgenländer",
    pos: "noun",
    gloss: "Oriental",
  },
  {
    head: "Handelsstrasse",
    pos: "noun",
    gloss: "trade road",
  },
  {
    head: "Seestrasse",
    pos: "noun",
    gloss: "sea route",
  },
  {
    head: "Passwege",
    pos: "noun, plural",
    gloss: "mountain pass roads",
  },
  {
    head: "Zickzackpässe",
    pos: "noun, plural",
    gloss: "zigzag passes",
  },
  {
    head: "Karavanenzug",
    pos: "noun",
    gloss: "caravan",
  },
  {
    head: "Stapelplatz",
    pos: "noun",
    gloss: "staple, depot for goods",
  },
  {
    head: "Handelsmacht",
    pos: "noun",
    gloss: "commercial power",
  },
  {
    head: "Handelsverbindung",
    pos: "noun",
    gloss: "trade connection",
  },
  {
    head: "Ausfuhrzoll",
    pos: "noun",
    gloss: "export duty",
  },
  {
    head: "Steuerkataster",
    pos: "noun",
    gloss: "tax register",
  },
  {
    head: "Tributerhebung",
    pos: "noun",
    gloss: "levying of tribute",
  },
  {
    head: "Naturallieferung",
    pos: "noun",
    gloss: "delivery in kind",
  },
  {
    head: "Naturalleistung",
    pos: "noun",
    gloss: "payment in kind",
  },
  {
    head: "Naturalwirthschaft",
    pos: "noun",
    gloss: "barter economy",
  },
  {
    head: "Tempelstaat",
    pos: "noun",
    gloss: "temple state, state ruled by a temple priesthood",
  },
  {
    head: "Tempelgut",
    pos: "noun",
    gloss: "temple estate",
  },
  {
    head: "Reichssystem",
    pos: "noun",
    gloss: "imperial system",
  },
  {
    head: "Abgabensystem",
    pos: "noun",
    gloss: "tax system",
  },
  {
    head: "Religionssystem",
    pos: "noun",
    gloss: "religious system",
  },
  {
    head: "Canalsystems",
    pos: "noun",
    gloss: "of the canal system",
  },
  {
    head: "Hafenbassins",
    pos: "noun",
    gloss: "of the harbour basin",
  },
  {
    head: "Schiffsbauholz",
    pos: "noun",
    gloss: "shipbuilding timber",
  },
  {
    head: "Schiffsheer",
    pos: "noun",
    gloss: "fleet and army aboard ship, naval force",
  },
  {
    head: "Schiffszimmerleute",
    pos: "noun, plural",
    gloss: "shipwrights",
  },
  {
    head: "Schlangenidolen",
    pos: "noun, plural",
    gloss: "snake idols",
  },
  {
    head: "Werbeplatz",
    pos: "noun",
    gloss: "recruiting ground",
  },
  {
    head: "Heerversammlung",
    pos: "noun",
    gloss: "army assembly",
  },
  {
    head: "Hülfskorps",
    pos: "noun",
    gloss: "auxiliary corps",
  },
  {
    head: "Kriegsoperation",
    pos: "noun",
    gloss: "military operation",
  },
  {
    head: "Truppenabtheilung",
    pos: "noun",
    gloss: "detachment of troops",
  },
  {
    head: "Soldatenaufruhr",
    pos: "noun",
    gloss: "soldiers’ mutiny",
  },
  {
    head: "Söldnerhaufen",
    pos: "noun",
    gloss: "mercenary band",
  },
  {
    head: "Barbarenheer",
    pos: "noun",
    gloss: "barbarian army",
  },
  {
    head: "Leichenspiel",
    pos: "noun",
    gloss: "funeral games",
  },
  {
    head: "Diadochenkämpfe",
    pos: "noun, plural",
    gloss: "the Diadochi wars, the struggles of Alexander’s successors",
  },
  {
    head: "Samnitenkrieg",
    pos: "noun",
    gloss: "the Samnite War (Rome against the Samnites, from 343 BC)",
  },
  {
    head: "Donaufeldzuges",
    pos: "noun",
    gloss: "of the Danube campaign",
  },
  {
    head: "Skythenfeldzug",
    pos: "noun",
    gloss: "Scythian campaign",
  },
  {
    head: "Kriegsfahrt",
    pos: "noun",
    gloss: "military expedition",
  },
  {
    head: "Tagesmärschen",
    pos: "noun, plural",
    gloss: "day’s marches",
  },
  {
    head: "Nachtmärsch",
    pos: "noun",
    gloss: "night march",
  },
  {
    head: "Rossheerde",
    pos: "noun",
    gloss: "herd of horses",
  },
  {
    head: "Katapultenpfeil",
    pos: "noun",
    gloss: "catapult bolt",
  },
  {
    head: "Streitäxt",
    pos: "noun",
    gloss: "battle-axe",
  },
  {
    head: "Giftpfeil",
    pos: "noun",
    gloss: "poisoned arrow",
  },
  {
    head: "Wurfriemen",
    pos: "noun",
    gloss: "throwing thong (amentum)",
  },
  {
    head: "Gewaltstoss",
    pos: "noun",
    gloss: "violent blow",
  },
  {
    head: "Fernangriff",
    pos: "noun",
    gloss: "attack from a distance",
  },
  {
    head: "Tirailleurgefecht",
    pos: "noun",
    gloss: "skirmish",
  },
  {
    head: "Handelsstadt",
    pos: "noun",
    gloss: "trading city",
  },
  {
    head: "Handelsleute",
    pos: "noun, plural",
    gloss: "merchants",
  },
  {
    head: "Emporie",
    pos: "noun",
    gloss: "emporium, trading post",
  },
  {
    head: "Hafenwache",
    pos: "noun",
    gloss: "harbour guard",
  },
  {
    head: "Heimathstadt",
    pos: "noun",
    gloss: "home town",
  },
  {
    head: "Küstensaum",
    pos: "noun",
    gloss: "edge of the coast",
  },
  {
    head: "Sandküste",
    pos: "noun",
    gloss: "sandy coast",
  },
  {
    head: "Sandstrecke",
    pos: "noun",
    gloss: "stretch of sand",
  },
  {
    head: "Sandgegend",
    pos: "noun",
    gloss: "sandy region",
  },
  {
    head: "Stromland",
    pos: "noun",
    gloss: "riverland",
  },
  {
    head: "Strommündungen",
    pos: "noun, plural",
    gloss: "river mouths",
  },
  {
    head: "Euphratmündung",
    pos: "noun",
    gloss: "mouth of the Euphrates",
  },
  {
    head: "Tigrismündung",
    pos: "noun",
    gloss: "mouth of the Tigris",
  },
  {
    head: "Tigrismündungen",
    pos: "noun, plural",
    gloss: "mouths of the Tigris",
  },
  {
    head: "Perlenriff",
    pos: "noun",
    gloss: "pearl reef",
  },
  {
    head: "Fischerhütte",
    pos: "noun",
    gloss: "fisherman’s hut",
  },
  {
    head: "Fischerdorfe",
    pos: "noun",
    gloss: "fishing village",
  },
  {
    head: "Fischmehl",
    pos: "noun",
    gloss: "fish meal",
  },
  {
    head: "Fischgraten",
    pos: "noun",
    gloss: "fishbones",
  },
  {
    head: "Strandbewohner",
    pos: "noun",
    gloss: "beach dweller",
  },
  {
    head: "Strandgegend",
    pos: "noun",
    gloss: "coastal region",
  },
  {
    head: "Seemuschel",
    pos: "noun",
    gloss: "sea shell",
  },
  {
    head: "Ostwelt",
    pos: "noun",
    gloss: "the eastern world",
  },
  {
    head: "Westprovinzen",
    pos: "noun, plural",
    gloss: "western provinces",
  },
  {
    head: "Nordspitzen",
    pos: "noun, plural",
    gloss: "northern tips",
  },
  {
    head: "Ländermassen",
    pos: "noun, plural",
    gloss: "land masses",
  },
  {
    head: "Gangeslande",
    pos: "noun",
    gloss: "land of the Ganges",
  },
  {
    head: "Induslandschaft",
    pos: "noun",
    gloss: "Indus region",
  },
  {
    head: "Deltalande",
    pos: "noun",
    gloss: "delta lands",
  },
  {
    head: "Bergwüste",
    pos: "noun",
    gloss: "mountain desert",
  },
  {
    head: "Bergsteppe",
    pos: "noun",
    gloss: "mountain steppe",
  },
  {
    head: "Berggegend",
    pos: "noun",
    gloss: "mountainous region",
  },
  {
    head: "Gebirgslande",
    pos: "noun",
    gloss: "mountain land",
  },
  {
    head: "Grenzgebirge",
    pos: "noun",
    gloss: "border mountains",
  },
  {
    head: "Gränzgebirge",
    pos: "noun",
    gloss: "border mountains",
  },
  {
    head: "Felsenbau",
    pos: "noun",
    gloss: "rock construction; rock dwelling, cave (in Usener’s Pindar quotation, Cheiron’s cave)",
  },
  {
    head: "Felsenmassen",
    pos: "noun, plural",
    gloss: "masses of rock",
  },
  {
    head: "Felsgehänge",
    pos: "noun",
    gloss: "rock slope",
  },
  {
    head: "Tafelland",
    pos: "noun",
    gloss: "plateau",
  },
  {
    head: "Thallandschaft",
    pos: "noun",
    gloss: "valley landscape",
  },
  {
    head: "Palmengruppe",
    pos: "noun",
    gloss: "group of palms",
  },
  {
    head: "Palmhaine",
    pos: "noun, plural",
    gloss: "palm groves",
  },
  {
    head: "Myrrhenbüsche",
    pos: "noun, plural",
    gloss: "myrrh bushes",
  },
  {
    head: "Weihrauchtragender",
    pos: "adjective",
    gloss: "incense-bearing",
  },
  {
    head: "Schlingwurzel",
    pos: "noun",
    gloss: "creeping root",
  },
  {
    head: "Dorngebüsch",
    pos: "noun",
    gloss: "thorn bush",
  },
  {
    head: "Bröckchen",
    pos: "noun",
    gloss: "crumb",
  },
  {
    head: "Wallfischrippen",
    pos: "noun, plural",
    gloss: "whale ribs",
  },
  {
    head: "Schlosshofe",
    pos: "noun",
    gloss: "palace courtyard",
  },
  {
    head: "Königsgrab",
    pos: "noun",
    gloss: "royal tomb",
  },
  {
    head: "Königsgrabe",
    pos: "noun",
    gloss: "royal tomb",
  },
  {
    head: "Königshofe",
    pos: "noun",
    gloss: "royal court",
  },
  {
    head: "Königsmacht",
    pos: "noun",
    gloss: "royal power",
  },
  {
    head: "Steinthür",
    pos: "noun",
    gloss: "stone door",
  },
  {
    head: "Männersaale",
    pos: "noun",
    gloss: "men’s hall",
  },
  {
    head: "Frauenhaus",
    pos: "noun",
    gloss: "women’s quarters",
  },
  {
    head: "Prachtbau",
    pos: "noun",
    gloss: "magnificent building",
  },
  {
    head: "Prachtgebäude",
    pos: "noun",
    gloss: "splendid building",
  },
  {
    head: "Bauunternehmung",
    pos: "noun",
    gloss: "building project",
  },
  {
    head: "Wasserbrunne",
    pos: "noun",
    gloss: "well",
  },
  {
    head: "Wasserbau",
    pos: "noun",
    gloss: "hydraulic engineering",
  },
  {
    head: "Deicharbeit",
    pos: "noun",
    gloss: "dike work",
  },
  {
    head: "Dammbau",
    pos: "noun",
    gloss: "dam building",
  },
  {
    head: "Flussdamm",
    pos: "noun",
    gloss: "river embankment",
  },
  {
    head: "Durchstechung",
    pos: "noun",
    gloss: "cutting through, canal cut",
  },
  {
    head: "Abzugsgräben",
    pos: "noun, plural",
    gloss: "drainage ditches",
  },
  {
    head: "Ruhebett",
    pos: "noun",
    gloss: "couch",
  },
  {
    head: "Ruhebette",
    pos: "noun",
    gloss: "couch",
  },
  {
    head: "Silberplatte",
    pos: "noun",
    gloss: "silver plate",
  },
  {
    head: "Mischkrug",
    pos: "noun",
    gloss: "mixing bowl (krater)",
  },
  {
    head: "Purpurstoff",
    pos: "noun",
    gloss: "purple fabric",
  },
  {
    head: "Lehrschrift",
    pos: "noun",
    gloss: "treatise",
  },
  {
    head: "Abendtafel",
    pos: "noun",
    gloss: "dinner",
  },
  {
    head: "Abschiedsmahle",
    pos: "noun",
    gloss: "farewell meal",
  },
  {
    head: "Abschiedsgruss",
    pos: "noun",
    gloss: "farewell greeting",
  },
  {
    head: "Festaufzug",
    pos: "noun",
    gloss: "festal procession",
  },
  {
    head: "Festchör",
    pos: "noun",
    gloss: "festival chorus",
  },
  {
    head: "Festgeschenk",
    pos: "noun",
    gloss: "festival gift",
  },
  {
    head: "Festschmauserei",
    pos: "noun",
    gloss: "banqueting",
  },
  {
    head: "Sirenenbild",
    pos: "noun",
    gloss: "siren statue",
  },
  {
    head: "Bildhauerwerk",
    pos: "noun",
    gloss: "sculpture",
  },
  {
    head: "Mährchen",
    pos: "noun",
    gloss: "fairy tale",
  },
  {
    head: "Mährchenhafte",
    pos: "noun",
    gloss: "fabulous thing",
  },
  {
    head: "Hochzeitsgeschenk",
    pos: "noun",
    gloss: "wedding gift",
  },
  {
    head: "Fürstentöchter",
    pos: "noun, plural",
    gloss: "princesses",
  },
  {
    head: "Gewährsmänner",
    pos: "noun, plural",
    gloss: "authorities, sources",
  },
  {
    head: "Heerdienst",
    pos: "noun",
    gloss: "military service",
  },
  {
    head: "Gemeininteresse",
    pos: "noun",
    gloss: "common interest",
  },
  {
    head: "Weltbildung",
    pos: "noun",
    gloss: "formation of the world",
  },
  {
    head: "Welteinheit",
    pos: "noun",
    gloss: "world unity",
  },
  {
    head: "Völkermischung",
    pos: "noun",
    gloss: "mixture of peoples",
  },
  {
    head: "Völkerstämme",
    pos: "noun, plural",
    gloss: "tribes",
  },
  {
    head: "Nachbarvölker",
    pos: "noun, plural",
    gloss: "neighbouring peoples",
  },
  {
    head: "Staatsordnung",
    pos: "noun",
    gloss: "constitution",
  },
  {
    head: "Gesammtmacht",
    pos: "noun",
    gloss: "total power",
  },
  {
    head: "Machtmittel",
    pos: "noun",
    gloss: "means of power",
  },
  {
    head: "Riesenmacht",
    pos: "noun",
    gloss: "giant power",
  },
  {
    head: "Riesenstadt",
    pos: "noun",
    gloss: "giant city",
  },
  {
    head: "Riesentrümmer",
    pos: "noun, plural",
    gloss: "giant ruins",
  },
  {
    head: "Waffensiege",
    pos: "noun, plural",
    gloss: "victories in arms",
  },
  {
    head: "Waffenprobe",
    pos: "noun",
    gloss: "trial of arms",
  },
  {
    head: "Waffenglanze",
    pos: "noun",
    gloss: "splendour of arms",
  },
  {
    head: "Siegesgewalt",
    pos: "noun",
    gloss: "power of victory",
  },
  {
    head: "Friedensarbeit",
    pos: "noun",
    gloss: "work of peace",
  },
  {
    head: "Friedenspolitik",
    pos: "noun",
    gloss: "peace policy",
  },
  {
    head: "Kriegsfürst",
    pos: "noun",
    gloss: "warlord",
  },
  {
    head: "Kriegsjahr",
    pos: "noun",
    gloss: "year of war",
  },
  {
    head: "Perserthum",
    pos: "noun",
    gloss: "Persian nature, the Persian people",
  },
  {
    head: "Gedankenwelt",
    pos: "noun",
    gloss: "world of thought",
  },
  {
    head: "Gedankenblitze",
    pos: "noun, plural",
    gloss: "flashes of thought",
  },
  {
    head: "Lebensregel",
    pos: "noun",
    gloss: "rule of life",
  },
  {
    head: "Sohnespflicht",
    pos: "noun",
    gloss: "duty of a son",
  },
  {
    head: "Pflichteifer",
    pos: "noun",
    gloss: "zeal for duty",
  },
  {
    head: "Widersetzlichkeit",
    pos: "noun",
    gloss: "insubordination",
  },
  {
    head: "Gewaltthätigkeit",
    pos: "noun",
    gloss: "violence",
  },
  {
    head: "Gränzstreitigkeit",
    pos: "noun",
    gloss: "border dispute",
  },
  {
    head: "Räuberstämme",
    pos: "noun, plural",
    gloss: "robber tribes",
  },
  {
    head: "Schatzräuber",
    pos: "noun",
    gloss: "treasure robber",
  },
  {
    head: "Schatzgewölbe",
    pos: "noun",
    gloss: "treasure vault",
  },
  {
    head: "Souveränetät",
    pos: "noun",
    gloss: "sovereignty",
  },
  {
    head: "Superstition",
    pos: "noun",
    gloss: "superstition",
  },
  {
    head: "Sclavenassecuranz",
    pos: "noun",
    gloss: "slave insurance",
  },
  {
    head: "Geschworenen",
    pos: "noun, plural",
    gloss: "jurors",
  },
  {
    head: "Todesurtheils",
    pos: "noun",
    gloss: "of the death sentence",
  },
  {
    head: "Straflosigkeit",
    pos: "noun",
    gloss: "impunity",
  },
  {
    head: "Begnadigungsrecht",
    pos: "noun",
    gloss: "right of pardon",
  },
  {
    head: "Geldspende",
    pos: "noun",
    gloss: "money gift",
  },
  {
    head: "Getreidespende",
    pos: "noun",
    gloss: "grain distribution",
  },
  {
    head: "Getreidezufuhr",
    pos: "noun",
    gloss: "grain supply",
  },
  {
    head: "Getraide",
    pos: "noun",
    gloss: "grain (1877 spelling of Getreide)",
  },
  {
    head: "Getraidefelder",
    pos: "noun, plural",
    gloss: "grainfields",
  },
  {
    head: "Hafenstelle",
    pos: "noun",
    gloss: "harbour site",
  },
  {
    head: "Landungsplatz",
    pos: "noun",
    gloss: "landing place",
  },
  {
    head: "Raststelle",
    pos: "noun",
    gloss: "resting place",
  },
  {
    head: "Baustelle",
    pos: "noun",
    gloss: "building site",
  },
  {
    head: "Orakelstätte",
    pos: "noun",
    gloss: "oracle site",
  },
  {
    head: "Schutzflehenden",
    pos: "noun, plural",
    gloss: "suppliants",
  },
  {
    head: "Ausgediente",
    pos: "noun",
    gloss: "discharged veterans",
  },
  {
    head: "Heimkehrende",
    pos: "noun",
    gloss: "returning soldiers",
  },
  {
    head: "Heimgekehrten",
    pos: "noun, plural",
    gloss: "those returned home",
  },
  {
    head: "Umstehende",
    pos: "noun",
    gloss: "bystander",
  },
  {
    head: "Bestochene",
    pos: "noun",
    gloss: "bribed person",
  },
  {
    head: "Ausgewiesene",
    pos: "noun",
    gloss: "exiles, those banished",
  },
  {
    head: "Bundesfreund",
    pos: "noun",
    gloss: "ally",
  },
  {
    head: "Fluchabwehrer",
    pos: "noun",
    gloss: "averter of evil (Apollo as ἀποτρόπαιος)",
  },
  {
    head: "Erderschütterer",
    pos: "noun",
    gloss: "earth-shaker (Poseidon)",
  },
  {
    head: "Ueberirdischen",
    pos: "noun, plural",
    gloss: "the heavenly ones",
  },
  {
    head: "Hinsiechen",
    pos: "noun",
    gloss: "wasting away",
  },
  {
    head: "Hinsterben",
    pos: "noun",
    gloss: "dying off",
  },
  {
    head: "Unsegen",
    pos: "noun",
    gloss: "curse",
  },
  {
    head: "Zurücksendung",
    pos: "noun",
    gloss: "sending back",
  },
  {
    head: "Rangstufe",
    pos: "noun",
    gloss: "rank",
  },
  {
    head: "Officierstellen",
    pos: "noun, plural",
    gloss: "officers’ posts",
  },
  {
    head: "Einrangiren",
    pos: "noun",
    gloss: "enrolment",
  },
  {
    head: "Dotirung",
    pos: "noun",
    gloss: "endowment",
  },
  {
    head: "Zugänglichkeit",
    pos: "noun",
    gloss: "accessibility",
  },
  {
    head: "Verwendbarkeit",
    pos: "noun",
    gloss: "usability",
  },
  {
    head: "Schroffheit",
    pos: "noun",
    gloss: "steepness, abruptness",
  },
  {
    head: "Furchtbarkeit",
    pos: "noun",
    gloss: "terribleness",
  },
  {
    head: "Armseligkeit",
    pos: "noun",
    gloss: "wretchedness",
  },
  {
    head: "Alltäglichkeit",
    pos: "noun",
    gloss: "commonplaceness",
  },
  {
    head: "Geschlossenheit",
    pos: "noun",
    gloss: "unity",
  },
  {
    head: "Haltlosigkeit",
    pos: "noun",
    gloss: "instability",
  },
  {
    head: "Kränklichkeit",
    pos: "noun",
    gloss: "sickliness",
  },
  {
    head: "Niedergeschlagenheit",
    pos: "noun",
    gloss: "dejection",
  },
  {
    head: "Verlorenheit",
    pos: "noun",
    gloss: "forlornness",
  },
  {
    head: "Verstocktheit",
    pos: "noun",
    gloss: "obduracy",
  },
  {
    head: "Verständigkeit",
    pos: "noun",
    gloss: "reasonableness",
  },
  {
    head: "Uneinigkeit",
    pos: "noun",
    gloss: "disunity",
  },
  {
    head: "Entkräftung",
    pos: "noun",
    gloss: "exhaustion",
  },
  {
    head: "Versumpfung",
    pos: "noun",
    gloss: "turning to swamp",
  },
  {
    head: "Verhaft",
    pos: "noun",
    gloss: "custody",
  },
  {
    head: "Vielgeschäftigkeit",
    pos: "noun",
    gloss: "busy-ness",
  },
  {
    head: "Strebsamkeit",
    pos: "noun",
    gloss: "ambition, zeal",
  },
  {
    head: "Besorglichkeit",
    pos: "noun",
    gloss: "apprehension",
  },
  {
    head: "Bekümmerniss",
    pos: "noun",
    gloss: "distress",
  },
  {
    head: "Wunderzeit",
    pos: "noun",
    gloss: "age of wonders",
  },
  {
    head: "Zuständlichkeit",
    pos: "noun",
    gloss: "state of affairs",
  },
  {
    head: "Endlichkeit",
    pos: "noun",
    gloss: "finitude",
  },
  {
    head: "Ixionsrausch",
    pos: "noun",
    gloss: "Ixion’s intoxication",
  },
  {
    head: "Sommergluth",
    pos: "noun",
    gloss: "summer heat",
  },
  {
    head: "Gluthluft",
    pos: "noun",
    gloss: "burning air",
  },
  {
    head: "Tropenwärme",
    pos: "noun",
    gloss: "tropical heat",
  },
  {
    head: "Winterkalt",
    pos: "adjective",
    gloss: "wintry cold",
  },
  {
    head: "Fieberschauer",
    pos: "noun",
    gloss: "fever shiver",
  },
  {
    head: "Mückenschwärmen",
    pos: "noun, plural",
    gloss: "swarms of mosquitoes",
  },
  {
    head: "Kleitarchos",
    pos: "proper noun",
    gloss: "Cleitarchus of Alexandria (fl. c. 310–290 BC), son of the historian Dinon, whose lively, rhetorical history of Alexander became the core of the ‘vulgate’ tradition (Diodorus XVII, Curtius, Justin)",
  },
  {
    head: "Ideler",
    pos: "proper noun",
    gloss: "Christian Ludwig Ideler (1766–1846), Berlin astronomer and chronologist, author of the Handbuch der mathematischen und technischen Chronologie, whose calendar tables Droysen relies on",
  },
  {
    head: "Antikles",
    pos: "proper noun",
    gloss: "Antikles (Anticlides) of Athens, Hellenistic writer of Nostoi and a work on Alexander, cited by Plutarch and Athenaeus; here the source for the date of Alexander’s death",
  },
  {
    head: "Dios",
    pos: "proper noun",
    gloss: "Dios, the first month of the Macedonian calendar (autumn, c. October–November), the Macedonian counterpart of Attic Pyanopsion or Boedromion",
  },
  {
    head: "Hegesias",
    pos: "proper noun",
    gloss: "Hegesias of Magnesia (3rd c. BC), Asianic orator and historian of Alexander, known for his mannered, rhythmical style; here taken as an early source for Alexander’s chronology",
  },
  {
    head: "Eusebios",
    pos: "proper noun",
    gloss: "Eusebius of Caesarea (c. 260–340 AD), church historian and chronographer; his Chronicle (preserved in Armenian and in Jerome’s Latin) transmits king-lists and Olympiad dates drawn from Hellenistic authors",
  },
  {
    head: "Archippos",
    pos: "proper noun",
    gloss: "Archippus, Athenian archon of 321/0 BC, the year after Alexander’s death",
  },
  {
    head: "Aristophon",
    pos: "proper noun",
    gloss: "Aristophon, Athenian archon of 330/29 BC (Olympiad 112,3), the year of Gaugamela’s aftermath and Darius’ death",
  },
  {
    head: "Curt",
    pos: "abbreviation",
    gloss: "Curtius, i.e. Quintus Curtius Rufus, Roman author of the Historiae Alexandri Magni (1st c. AD)",
  },
  {
    head: "Strabo",
    pos: "proper noun",
    gloss: "Strabo (c. 64 BC–c. 24 AD), geographer of Amaseia, author of the Geography, cited for Alexander’s campaigns and for earlier historians",
  },
  {
    head: "Kephisodoros",
    pos: "proper noun",
    gloss: "Kephisodoros, Athenian archon of 323/2 BC (Olympiad 114,2), the year of Alexander’s death",
  },
  {
    head: "Pleiaden",
    pos: "proper noun, plural",
    gloss: "the Pleiades, the star cluster whose heliacal rising and setting marked the sailing and farming seasons and so helped fix dates in the ancient calendar",
  },
  {
    head: "Pseudo",
    pos: "word",
    gloss: "pseudo-, ‘false’, the prefix of spurious authors’ names (Pseudo-Kallisthenes, author of the Alexander Romance)",
  },
  {
    head: "Poteidaia",
    pos: "proper noun",
    gloss: "Potidaea, Corinthian colony on Pallene (Chalkidike), taken by Philip II in 356 BC, the day the news came of the birth of Alexander",
  },
  {
    head: "Timokleia",
    pos: "proper noun",
    gloss: "Timoclea, noble Theban woman who, after the sack of Thebes in 335 BC, killed a Thracian officer and was spared by Alexander (Plutarch)",
  },
  {
    head: "Chremes",
    pos: "proper noun",
    gloss: "Chremes, Athenian archon of 326/5 BC (Olympiad 113,3)",
  },
  {
    head: "Macedones",
    pos: "proper noun, plural",
    gloss: "Latin: the Macedonians",
  },
  {
    head: "Neaichmos",
    pos: "proper noun",
    gloss: "Neaichmos, Athenian archon of 320/19 BC (Olympiad 114,4)",
  },
  {
    head: "Plin",
    pos: "abbreviation",
    gloss: "Pliny, i.e. Pliny the Elder (23/4–79 AD), author of the Natural History, cited for Alexander’s expeditions and distances",
  },
  {
    head: "regni",
    pos: "noun",
    gloss: "Latin: of the kingdom, of rule (genitive of regnum)",
  },
  {
    head: "Theopomp",
    pos: "proper noun",
    gloss: "Theopompus of Chios (b. c. 378 BC), historian of Philip II (Philippica) and the Hellenica; Droysen’s source for Greek and Macedonian affairs of the mid-4th century",
  },
  {
    head: "Aelian",
    pos: "proper noun",
    gloss: "Claudius Aelianus (c. 175–235 AD), Roman writer in Greek, author of the Varia Historia, cited for anecdotes about Alexander",
  },
  {
    head: "Anaximenes",
    pos: "proper noun",
    gloss: "Anaximenes of Lampsacus (c. 380–320 BC), rhetorician and historian, teacher of Alexander and author of Hellenica and Philippica; also credited with the Rhetoric to Alexander",
  },
  {
    head: "Antipater",
    pos: "proper noun",
    gloss: "Antipater (c. 397–319 BC), Macedonian general, Philip’s and Alexander’s regent in Macedonia; the Latin form of Antipatros",
  },
  {
    head: "Eratosthenes",
    pos: "proper noun",
    gloss: "Eratosthenes of Cyrene (c. 276–194 BC), librarian at Alexandria, mathematician, geographer and founder of scientific chronology (Chronographiai, Olympionikai), source of dated king-lists",
  },
  {
    head: "Kallippos",
    pos: "proper noun",
    gloss: "Callippus of Cyzicus (b. c. 370 BC), astronomer who improved Meton’s 19-year cycle by a 76-year cycle (Callippic cycle, from 330 BC)",
  },
  {
    head: "Plut",
    pos: "abbreviation",
    gloss: "Plutarch, i.e. Plutarch of Chaeronea (c. 46–120 AD), author of the Life of Alexander and the Moralia",
  },
  {
    head: "annum",
    pos: "noun",
    gloss: "Latin: year (accusative of annus)",
  },
  {
    head: "Acad",
    pos: "abbreviation",
    gloss: "Academy, abbreviation in citations (Abhandlungen der Akademie; Berlin Academy)",
  },
  {
    head: "Artemisios",
    pos: "proper noun",
    gloss: "Artemisios, the Macedonian month corresponding to Attic Munychion–Thargelion (spring); in Macedonian reckoning the ninth or tenth month of the year",
  },
  {
    head: "Asiae",
    pos: "proper noun",
    gloss: "Latin: of Asia",
  },
  {
    head: "Asianis",
    pos: "proper noun, plural",
    gloss: "Latin: the Asians, to the inhabitants of Asia (ablative/dative of Asiani)",
  },
  {
    head: "Euainetos",
    pos: "proper noun",
    gloss: "Euainetos, Athenian archon of 335/4 BC (Olympiad 111,2), the year of Philip’s murder’s aftermath and the destruction of Thebes",
  },
  {
    head: "Europae",
    pos: "proper noun",
    gloss: "Latin: of Europe",
  },
  {
    head: "Euthykritos",
    pos: "proper noun",
    gloss: "Euthykritos, Athenian archon (c. 328/7 BC, Olympiad 113,1)",
  },
  {
    head: "Hieromnemon",
    pos: "noun",
    gloss: "hieromnemon, delegate sent by a member state to the Amphictyonic Council at Delphi, who prepared its business; also used as a dating formula in Delphic inscriptions",
  },
  {
    head: "Hieronymos",
    pos: "proper noun",
    gloss: "Hieronymus of Cardia (c. 364–260 BC), soldier and historian of the Diadochi, source of Diodorus XVIII–XX and Plutarch’s Eumenes and Demetrius",
  },
  {
    head: "Iunio",
    pos: "proper noun",
    gloss: "Latin: in June (ablative of Iunius)",
  },
  {
    head: "Kephisophon",
    pos: "proper noun",
    gloss: "Kephisophon, Athenian archon of 329/8 BC (Olympiad 112,4)",
  },
  {
    head: "Ktesikles",
    pos: "proper noun",
    gloss: "Ktesikles, Athenian archon of 334/3 BC (Olympiad 111,3)",
  },
  {
    head: "Livius",
    pos: "proper noun",
    gloss: "Titus Livius, Livy (59 BC–17 AD), Roman historian whose digression on Alexander (IX 17–19) is cited",
  },
  {
    head: "Nora",
    pos: "proper noun",
    gloss: "Nora, fortress in Cappadocia where Eumenes held out in 320–319 BC against Antigonus",
  },
  {
    head: "Sosikles",
    pos: "proper noun",
    gloss: "Sosikles, Athenian archon of 340/39 BC (Olympiad 110,1)",
  },
  {
    head: "ejus",
    pos: "pronoun",
    gloss: "Latin: of him, of her, of it (genitive of is, ‘eius’)",
  },
  {
    head: "eorum",
    pos: "pronoun",
    gloss: "Latin: of them (genitive plural of is)",
  },
  {
    head: "memoriae",
    pos: "noun",
    gloss: "Latin: of memory, of recollection; of the record (genitive/dative of memoria)",
  },
  {
    head: "mense",
    pos: "noun",
    gloss: "Latin: in the month (ablative of mensis)",
  },
  {
    head: "nonum",
    pos: "numeral",
    gloss: "Latin: ninth (accusative of nonus)",
  },
  {
    head: "octavum",
    pos: "numeral",
    gloss: "Latin: eighth (accusative of octavus)",
  },
  {
    head: "vigesimum",
    pos: "numeral",
    gloss: "Latin: twentieth (accusative of vicesimus)",
  },
  {
    head: "Aithiopien",
    pos: "proper noun",
    gloss: "Ethiopia, the land of the Aithiopes, south of Egypt; in Greek geography the extremity of the inhabited world",
  },
  {
    head: "Istros",
    pos: "proper noun",
    gloss: "Istros, Callimachean pupil and Atthidographer from Cyrene (3rd c. BC), author of historical works on Attica and Egypt",
  },
  {
    head: "Phalereer",
    pos: "proper noun",
    gloss: "Phalerian, citizen of the Attic deme Phaleron; here Demetrius of Phaleron (c. 350–280 BC), Peripatetic statesman and writer",
  },
  {
    head: "Polyaen",
    pos: "abbreviation",
    gloss: "Polyaenus, Macedonian rhetor (2nd c. AD), author of the Strategemata, a collection of military stratagems",
  },
  {
    head: "Strabos",
    pos: "proper noun",
    gloss: "Strabo’s (genitive), see Strabo",
  },
  {
    head: "ante",
    pos: "preposition",
    gloss: "Latin: before",
  },
  {
    head: "suo",
    pos: "pronoun",
    gloss: "Latin: his own, its own (ablative/dative of suus)",
  },
  {
    head: "suos",
    pos: "pronoun",
    gloss: "Latin: his own, their own (accusative plural of suus)",
  },
  {
    head: "Alexandri",
    pos: "proper noun",
    gloss: "Latin: of Alexander (genitive)",
  },
  {
    head: "Alexandrum",
    pos: "proper noun",
    gloss: "Latin: Alexander (accusative)",
  },
  {
    head: "Anaxikrates",
    pos: "proper noun",
    gloss: "Anaxikrates, Athenian archon of 307/6 BC (Olympiad 118,2)",
  },
  {
    head: "Charinos",
    pos: "proper noun",
    gloss: "Charinos, Athenian archon of 308/7 BC (Olympiad 117,4)",
  },
  {
    head: "Cincius",
    pos: "proper noun",
    gloss: "Lucius Cincius Alimentus, Roman annalist (late 3rd c. BC) and praetor 210 BC, early Roman historian; also the antiquarian Cincius",
  },
  {
    head: "Demokleides",
    pos: "proper noun",
    gloss: "Demokleides, Athenian archon of 305/4 BC (Olympiad 119,1)",
  },
  {
    head: "Diog",
    pos: "abbreviation",
    gloss: "Diogenes Laertius, author of the Lives of the Philosophers (3rd c. AD), in citations",
  },
  {
    head: "Duris",
    pos: "proper noun",
    gloss: "Duris of Samos (c. 340–c. 270 BC), historian and tyrant of Samos, pupil of Theophrastus; author of a Macedonian history and a life of Agathocles, a source Droysen weighs against Kleitarchos",
  },
  {
    head: "Epiri",
    pos: "proper noun",
    gloss: "Latin: of Epirus",
  },
  {
    head: "Euxenippos",
    pos: "proper noun",
    gloss: "Euxenippus, Athenian orator tried in 324 BC (speech of Hypereides); here also a name in the archon lists",
  },
  {
    head: "Graecos",
    pos: "proper noun, plural",
    gloss: "Latin: the Greeks (accusative)",
  },
  {
    head: "Hesych.",
    pos: "abbreviation",
    gloss: "Hesychius of Alexandria, 5th–6th-c. AD lexicographer, whose glossary preserves rare words and month names",
  },
  {
    head: "Illyrios",
    pos: "proper noun",
    gloss: "Latin/Greek: the Illyrian, Illyrians (accusative)",
  },
  {
    head: "Ipsos",
    pos: "proper noun",
    gloss: "Ipsus, Phrygian town where Antigonus Monophthalmus was defeated and killed by Seleucus and Lysimachus in 301 BC",
  },
  {
    head: "Koroibos",
    pos: "proper noun",
    gloss: "Koroibos of Elis, first Olympic victor recorded (776 BC), the traditional starting-point of Olympiad reckoning",
  },
  {
    head: "Leostratos",
    pos: "proper noun",
    gloss: "Leostratos, Athenian archon of 303/2 BC (Olympiad 118,4)",
  },
  {
    head: "Meton",
    pos: "proper noun",
    gloss: "Meton of Athens (fl. 432 BC), astronomer who introduced the 19-year luni-solar cycle (Metonic cycle) into the Athenian calendar",
  },
  {
    head: "Mommsens",
    pos: "proper noun",
    gloss: "Mommsen’s (genitive), see Mommsen; Theodor Mommsen’s Chronologie (1858) treated the Attic and Macedonian calendars",
  },
  {
    head: "Niketes",
    pos: "proper noun",
    gloss: "Niketes, Athenian archon of 332/1 BC (Olympiad 112,1)",
  },
  {
    head: "Nikodoros",
    pos: "proper noun",
    gloss: "Nikodoros, Athenian archon of 314/3 BC (Olympiad 117,2)",
  },
  {
    head: "Nikokrates",
    pos: "proper noun",
    gloss: "Nikokrates, Athenian archon of 333/2 BC (Olympiad 111,4)",
  },
  {
    head: "Onesikrit",
    pos: "proper noun",
    gloss: "Onesikritos of Astypalaia (4th c. BC), Cynic philosopher, pilot of Alexander’s fleet and author of a romanticizing life of Alexander",
  },
  {
    head: "Patrokles",
    pos: "proper noun",
    gloss: "Patrokles, Macedonian general and geographer (fl. 312–281 BC), admiral of Seleucus and Antiochus, explorer of the Caspian Sea",
  },
  {
    head: "Pherekles",
    pos: "proper noun",
    gloss: "Pherekles, Athenian archon of 304/3 BC (Olympiad 119,1)",
  },
  {
    head: "Philippo",
    pos: "proper noun",
    gloss: "Latin: to Philip (ablative/dative of Philippus)",
  },
  {
    head: "Phrynichos",
    pos: "proper noun",
    gloss: "Phrynichos, Athenian archon of 337/6 BC (Olympiad 110,4), the year of the League of Corinth",
  },
  {
    head: "Polykleitos",
    pos: "proper noun",
    gloss: "Polykleitos of Larissa (4th c. BC), historian of Alexander, whose lost work is cited by Strabo and Athenaeus",
  },
  {
    head: "Polyän",
    pos: "proper noun",
    gloss: "Polyaenus, author of the Strategemata (2nd c. AD), cited for stratagems of Alexander",
  },
  {
    head: "Poseideon",
    pos: "proper noun",
    gloss: "Poseideon, sixth month of the Attic calendar (c. December–January); in Macedonian reckoning the month of Dios",
  },
  {
    head: "Pythodelos",
    pos: "proper noun",
    gloss: "Pythodelos, Athenian archon of 336/5 BC (Olympiad 111,1), the year of Philip’s death and Alexander’s accession",
  },
  {
    head: "Quinctilian",
    pos: "proper noun",
    gloss: "Quintilian, Marcus Fabius Quintilianus (c. 35–100 AD), Roman rhetorician, author of the Institutio oratoria, cited for Alexander anecdotes",
  },
  {
    head: "Regis",
    pos: "noun",
    gloss: "Latin: of the king (genitive of rex)",
  },
  {
    head: "Stilpon",
    pos: "proper noun",
    gloss: "Stilpon of Megara (c. 360–280 BC), Megarian philosopher, teacher of Zeno of Citium",
  },
  {
    head: "Theophrastos",
    pos: "proper noun",
    gloss: "Theophrastus of Eresos (c. 371–287 BC), successor of Aristotle at the Lyceum, who dealt with weather signs, plants and calendar matters",
  },
  {
    head: "Thracas",
    pos: "proper noun, plural",
    gloss: "Latin: the Thracians (accusative)",
  },
  {
    head: "Triparadeisos",
    pos: "proper noun",
    gloss: "Triparadeisus, Syrian place where the generals divided the satrapies afresh in 321 BC after Perdiccas’ death",
  },
  {
    head: "Trogus",
    pos: "proper noun",
    gloss: "Pompeius Trogus, Roman historian (1st c. BC), author of the Historiae Philippicae, the lost world history epitomized by Justin",
  },
  {
    head: "Valerius",
    pos: "proper noun",
    gloss: "Valerius, Roman name; here Valerius Maximus (1st c. AD), compiler of memorable deeds and sayings, or Valerius Antias, annalist",
  },
  {
    head: "accepi",
    pos: "verb",
    gloss: "Latin: I have received, I have learned (perfect of accipere)",
  },
  {
    head: "aetatis",
    pos: "noun",
    gloss: "Latin: of the age, of life (genitive of aetas)",
  },
  {
    head: "bellorum",
    pos: "noun",
    gloss: "Latin: of wars (genitive plural of bellum)",
  },
  {
    head: "enim",
    pos: "conjunction",
    gloss: "Latin: for, indeed",
  },
  {
    head: "eo",
    pos: "pronoun",
    gloss: "Latin: to that place, thither; by that",
  },
  {
    head: "fides",
    pos: "noun",
    gloss: "Latin: faith, trust, credibility; here reliability of a source",
  },
  {
    head: "fore",
    pos: "verb",
    gloss: "Latin: that (something) will be (future infinitive of esse)",
  },
  {
    head: "gloriae",
    pos: "noun",
    gloss: "Latin: of glory, to glory (genitive/dative of gloria)",
  },
  {
    head: "mei",
    pos: "pronoun",
    gloss: "Latin: of me; my (genitive plural of meus)",
  },
  {
    head: "modo",
    pos: "adverb",
    gloss: "Latin: only, just now; (by) a measure",
  },
  {
    head: "nitentes",
    pos: "verb",
    gloss: "Latin: striving, supporting themselves (participle of niti)",
  },
  {
    head: "nostra",
    pos: "pronoun",
    gloss: "Latin: our (neuter plural of noster)",
  },
  {
    head: "proditum",
    pos: "verb",
    gloss: "Latin: handed down, recorded (participle of prodere)",
  },
  {
    head: "regionis",
    pos: "noun",
    gloss: "Latin: of the region (genitive of regio)",
  },
  {
    head: "scriptoribus",
    pos: "noun, plural",
    gloss: "Latin: to or by the writers, authors (dative/ablative of scriptor)",
  },
  {
    head: "septimo",
    pos: "numeral",
    gloss: "Latin: seventh (ablative/dative of septimus)",
  },
  {
    head: "summa",
    pos: "noun",
    gloss: "Latin: the sum, the total; highest",
  },
  {
    head: "tunc",
    pos: "adverb",
    gloss: "Latin: then, at that time",
  },
  {
    head: "utriusque",
    pos: "pronoun",
    gloss: "Latin: of each of the two, of both",
  },
  {
    head: "victae",
    pos: "verb",
    gloss: "Latin: of the conquered (feminine, genitive/dative of victus)",
  },
  {
    head: "victor",
    pos: "noun",
    gloss: "Latin: victor, conqueror",
  },
  {
    head: "Zariadres",
    pos: "proper noun",
    gloss: "Zariadres, Armenian prince in the romance of Zariadres and Odatis, told by Chares of Mytilene, Alexander’s court chamberlain",
  },
  {
    head: "Odatis",
    pos: "proper noun",
    gloss: "Odatis, daughter of a Caspian or Bactrian king, heroine of the love story of Zariadres and Odatis told by Chares",
  },
  {
    head: "Pythia",
    pos: "proper noun",
    gloss: "the Pythia, priestess of Apollo at Delphi who delivered oracles",
  },
  {
    head: "Sikyon",
    pos: "proper noun",
    gloss: "Sicyon, Peloponnesian city near Corinth, home of the painter Apelles and the sculptor Lysippus",
  },
  {
    head: "Ariarathes",
    pos: "proper noun",
    gloss: "Ariarathes, name of the kings of Cappadocia; Ariarathes I held the kingdom against Perdiccas, who defeated and crucified him in 322 BC",
  },
  {
    head: "Didymos",
    pos: "proper noun",
    gloss: "Didymus of Alexandria (1st c. BC), Alexandrian grammarian, ‘Chalkenteros’, whose commentaries are a source for Demosthenes’ scholia and for chronological notes",
  },
  {
    head: "Indos",
    pos: "proper noun",
    gloss: "Latin/Greek: the Indians; the river Indus (accusative)",
  },
  {
    head: "Isaurier",
    pos: "proper noun, plural",
    gloss: "Isaurians, mountain people of southern Asia Minor, unconquered by the Macedonians",
  },
  {
    head: "Kleinphrygien",
    pos: "proper noun",
    gloss: "Lesser Phrygia, the Hellespontine province of Phrygia, Alexander’s first satrapy in Asia",
  },
  {
    head: "Nikias",
    pos: "proper noun",
    gloss: "Nicias, Athenian general (d. 413 BC); also a name in the archon lists",
  },
  {
    head: "Ovids",
    pos: "proper noun",
    gloss: "Ovid’s (genitive), see Ovid; Publius Ovidius Naso (43 BC–17 AD), Roman poet, cited for the Metamorphoses and Fasti",
  },
  {
    head: "Ptolemaeus",
    pos: "proper noun",
    gloss: "Latin: Ptolemy; here Claudius Ptolemaeus (2nd c. AD), astronomer, author of the Almagest, whose Canon of Kings transmits the Hellenistic regnal years",
  },
  {
    head: "custos",
    pos: "noun",
    gloss: "Latin: guard, keeper",
  },
  {
    head: "solis",
    pos: "noun",
    gloss: "Latin: of the sun (genitive of sol)",
  },
  {
    head: "suis",
    pos: "pronoun",
    gloss: "Latin: to his own (dative/ablative plural of suus)",
  },
  {
    head: "terminos",
    pos: "noun, plural",
    gloss: "Latin: boundaries, limits (accusative plural of terminus)",
  },
  {
    head: "vitae",
    pos: "noun",
    gloss: "Latin: of life (genitive of vita)",
  },
  {
    head: "Aegypto",
    pos: "proper noun",
    gloss: "Latin: in Egypt (ablative)",
  },
  {
    head: "Aegyptum",
    pos: "proper noun",
    gloss: "Latin: Egypt (accusative)",
  },
  {
    head: "Aeschin",
    pos: "abbreviation",
    gloss: "Aeschines (c. 390–315 BC), Athenian orator, rival of Demosthenes",
  },
  {
    head: "Agrammes",
    pos: "proper noun",
    gloss: "Agrammes, last Nanda king of Magadha on the Ganges, whose army of 200,000 foot and 80,000 horse deterred the Macedonians at the Hyphasis (Curtius, Diodorus)",
  },
  {
    head: "Aiakides",
    pos: "proper noun",
    gloss: "Aeacides, descendant of Aeacus; here Pyrrhus of Epirus, or the Molossian royal house claiming Achilles’ descent; in Droysen’s Book Two King Aeacides of Epirus, Pyrrhus’ father, Olympias’ ally, whom the Epirotes deposed (317 BC)",
  },
  {
    head: "Akrotatos",
    pos: "proper noun",
    gloss: "Akrotatos, Spartan prince, son of Areus I, killed 265 BC; name common in the Spartan royal house",
  },
  {
    head: "Alexandriae",
    pos: "proper noun",
    gloss: "Latin: of Alexandria (genitive/locative)",
  },
  {
    head: "Alexandriam",
    pos: "proper noun",
    gloss: "Latin: Alexandria (accusative)",
  },
  {
    head: "Alexandro",
    pos: "proper noun",
    gloss: "Latin: to Alexander (dative/ablative)",
  },
  {
    head: "Alexandrumque",
    pos: "proper noun",
    gloss: "Latin: and Alexander (accusative)",
  },
  {
    head: "Almagest",
    pos: "proper noun",
    gloss: "the Almagest, Ptolemy’s astronomical handbook (2nd c. AD, Arabic title), including the Canon of Kings for Babylonian and Egyptian chronology",
  },
  {
    head: "Amazonen",
    pos: "proper noun, plural",
    gloss: "Amazons, the legendary warrior women; Alexander’s ‘meeting’ with their queen Thalestris was told by Kleitarchos and disputed by Arrian",
  },
  {
    head: "Ammone",
    pos: "proper noun",
    gloss: "Latin: from or in Ammon (ablative of Ammon, the Libyan oasis god, whom Alexander consulted in 331 BC)",
  },
  {
    head: "Antandros",
    pos: "proper noun",
    gloss: "Antandrus, town on the Gulf of Adramyttium in the Troad, with a harbour used by the Persian fleet",
  },
  {
    head: "Antipatri",
    pos: "proper noun",
    gloss: "Latin: of Antipater (genitive)",
  },
  {
    head: "Apellaios",
    pos: "proper noun",
    gloss: "Apellaios, a Macedonian month, the Doric Apellaios (c. November–December), month of Delphic Apollo festivals",
  },
  {
    head: "Arachosiens",
    pos: "proper noun",
    gloss: "Arachosia, the Persian satrapy around Kandahar in eastern Iran, between Drangiane and the Indus",
  },
  {
    head: "Aristob",
    pos: "abbreviation",
    gloss: "Aristobulus of Cassandreia (c. 375–after 301 BC), who joined Alexander’s campaign and wrote a history of it, one of Arrian’s main sources",
  },
  {
    head: "Aristotelem",
    pos: "proper noun",
    gloss: "Latin: Aristotle (accusative)",
  },
  {
    head: "Artemision",
    pos: "proper noun",
    gloss: "Artemision, a month in some Greek calendars (Artemisios), also the temple of Artemis at Ephesus and the cape in Euboea",
  },
  {
    head: "Asiam",
    pos: "proper noun",
    gloss: "Latin: Asia (accusative)",
  },
  {
    head: "Athmoneer",
    pos: "proper noun",
    gloss: "Athmoneus, citizen of the Attic deme Athmonon (Athmonia)",
  },
  {
    head: "Attalier",
    pos: "proper noun",
    gloss: "Attalids, the dynasty of Pergamon (Attalus I–III), here Attalus’ followers",
  },
  {
    head: "Audynaios",
    pos: "proper noun",
    gloss: "Audynaios, the Macedonian month corresponding to Attic Poseideon–Gamelion (c. December–January)",
  },
  {
    head: "Babylona",
    pos: "proper noun",
    gloss: "Latin: Babylon (accusative)",
  },
  {
    head: "Bactra",
    pos: "proper noun",
    gloss: "Latin: Bactra, capital of Bactria (modern Balkh), where Alexander wintered in 329/8 BC",
  },
  {
    head: "Baeton",
    pos: "proper noun",
    gloss: "Baiton, the surveyor (bematist) of Alexander, who measured the marches of the army; author of the Stathmoi",
  },
  {
    head: "Bentleys",
    pos: "proper noun",
    gloss: "Bentley’s (genitive); Richard Bentley (1662–1742), English classical scholar, author of the Dissertation on the Epistles of Phalaris",
  },
  {
    head: "Bolanpässe",
    pos: "noun",
    gloss: "the Bolan Pass, mountain pass in Baluchistan through which Alexander’s army may have marched",
  },
  {
    head: "Camillus",
    pos: "proper noun",
    gloss: "Marcus Furius Camillus, Roman dictator (c. 446–365 BC), who took Veii, then ‘second founder of Rome’",
  },
  {
    head: "Canon",
    pos: "noun",
    gloss: "canon, list; here Ptolemy’s royal canon of kings, a list of kings’ regnal years used by chronologers",
  },
  {
    head: "Chairondas",
    pos: "proper noun",
    gloss: "Chairondas, Athenian archon of 338/7 BC (Olympiad 110,3), the year of Chaeronea",
  },
  {
    head: "Choirilos",
    pos: "proper noun",
    gloss: "Choerilus of Iasus, epic poet in Alexander’s train, whom Alexander is said to have paid by the line",
  },
  {
    head: "Clitarchi",
    pos: "proper noun",
    gloss: "Latin: of Cleitarchus (genitive)",
  },
  {
    head: "Clitarchus",
    pos: "proper noun",
    gloss: "Latin: Cleitarchus, see Kleitarchos",
  },
  {
    head: "Columella",
    pos: "proper noun",
    gloss: "Lucius Iunius Moderatus Columella (1st c. AD), Roman author of De re rustica, whose farm calendar gives the dates of risings and settings of stars",
  },
  {
    head: "Columellas",
    pos: "proper noun",
    gloss: "Columella’s (genitive), see Columella",
  },
  {
    head: "Conze",
    pos: "proper noun",
    gloss: "Alexander Conze (1831–1914), German archaeologist, a correspondent in Droysen’s circle",
  },
  {
    head: "Cratero",
    pos: "proper noun",
    gloss: "Latin: to Craterus (dative of Craterus, Alexander’s general)",
  },
  {
    head: "Deinarchos",
    pos: "proper noun",
    gloss: "Deinarchos (c. 361–291 BC), Athenian orator of the anti-Macedonian group and logographer, active after 323 BC; also Deinarchus of Corinth, a friend of Phocion whom Polysperchon ordered seized and put to death (318 BC)",
  },
  {
    head: "Deinon",
    pos: "proper noun",
    gloss: "Dinon of Colophon (4th c. BC), Persian historian (Persica), father of Cleitarchus",
  },
  {
    head: "Dinarch",
    pos: "proper noun",
    gloss: "Dinarchus, see Deinarchos",
  },
  {
    head: "Diodorus",
    pos: "proper noun",
    gloss: "Latin: Diodorus Siculus (1st c. BC), universal historian, author of the Bibliotheke, whose Book 17 is Droysen’s chief continuous account of Alexander",
  },
  {
    head: "Diodotos",
    pos: "proper noun",
    gloss: "Diodotos, Greek governor of Bactria who founded the Graeco-Bactrian kingdom (c. 250 BC)",
  },
  {
    head: "Diognetus",
    pos: "proper noun",
    gloss: "Diognetus, Alexander’s surveyor (bematist) who measured the army’s marches",
  },
  {
    head: "Dodonaei",
    pos: "proper noun",
    gloss: "Latin: of Dodona, the Dodonaean (genitive); Dodona is the oracle of Zeus in Epirus",
  },
  {
    head: "Doson",
    pos: "proper noun",
    gloss: "Antigonus Doson, king of Macedonia (r. 229–221 BC), regent for Philip V",
  },
  {
    head: "Dystros",
    pos: "proper noun",
    gloss: "Dystros, the Macedonian month corresponding to Attic Anthesterion–Elaphebolion (c. February–March)",
  },
  {
    head: "Eukleides",
    pos: "proper noun",
    gloss: "Eukleides, Athenian archon of 403/2 BC (Olympiad 94,2), whose year marks the restoration of democracy and the adoption of the Ionic alphabet",
  },
  {
    head: "Eus",
    pos: "abbreviation",
    gloss: "Eusebius, in citations of his Chronicle",
  },
  {
    head: "Eutrop",
    pos: "abbreviation",
    gloss: "Eutropius, 4th-c. AD Roman historian, author of the Breviarium",
  },
  {
    head: "Fasten",
    pos: "noun, plural",
    gloss: "fasti, the lists of consuls or magistrates by year; here the Roman consular lists and Attic archon lists used as the frame for dating",
  },
  {
    head: "Frontin",
    pos: "abbreviation",
    gloss: "Frontinus, Sextus Julius Frontinus (c. 35–103 AD), Roman author of the Strategemata",
  },
  {
    head: "Furius",
    pos: "proper noun",
    gloss: "Furius, Roman name, as in Furius Camillus",
  },
  {
    head: "Gale",
    pos: "proper noun",
    gloss: "Galen, the physician from Pergamon (129–c. 216 AD), here cited for the date of Alexander’s death by fever; a truncated stem of Galen",
  },
  {
    head: "Gallis",
    pos: "proper noun, plural",
    gloss: "Latin: to or by the Gauls",
  },
  {
    head: "Gangariden",
    pos: "proper noun, plural",
    gloss: "Gangaridae, Indian people on the lower Ganges, whom Alexander’s soldiers heard of at the Hyphasis (Diodorus, Curtius)",
  },
  {
    head: "Glossem",
    pos: "noun",
    gloss: "gloss, an explanatory note that has crept into the text of an ancient author",
  },
  {
    head: "Graeciam",
    pos: "proper noun",
    gloss: "Latin: Greece (accusative)",
  },
  {
    head: "Grammateus",
    pos: "noun",
    gloss: "grammateus, scribe, secretary; the Athenian secretary of the Council by whom a decree is dated",
  },
  {
    head: "Harpokration",
    pos: "proper noun",
    gloss: "Harpocration of Alexandria (2nd c. AD), lexicographer of the Attic orators, whose lexicon preserves dates and names",
  },
  {
    head: "Herculem",
    pos: "proper noun",
    gloss: "Latin: Hercules (accusative), i.e. Heracles",
  },
  {
    head: "Illyrico",
    pos: "proper noun",
    gloss: "Latin: in Illyricum (ablative), the Roman province of Illyria",
  },
  {
    head: "Illyriorum",
    pos: "proper noun",
    gloss: "Latin: of the Illyrians (genitive plural)",
  },
  {
    head: "Italiam",
    pos: "proper noun",
    gloss: "Latin: Italy (accusative)",
  },
  {
    head: "Itin",
    pos: "abbreviation",
    gloss: "Itinerarium Alexandri, the late-antique Latin Itinerary of Alexander, a short account of the campaigns",
  },
  {
    head: "Jahrb",
    pos: "abbreviation",
    gloss: "Jahrbücher, ‘yearbooks’, abbreviation in citations of journals (Jahrbücher für Philologie, Bonner Jahrbücher)",
  },
  {
    head: "Japygien",
    pos: "proper noun",
    gloss: "Iapygia, the south-eastern part of Italy (Apulia)",
  },
  {
    head: "Jovis",
    pos: "proper noun",
    gloss: "Latin: of Jupiter (genitive of Iuppiter)",
  },
  {
    head: "Kassandreia",
    pos: "proper noun",
    gloss: "Cassandreia, city founded on the Pallene peninsula in 316 BC by Cassander, on the site of Potidaea",
  },
  {
    head: "Kyrenaika",
    pos: "proper noun",
    gloss: "Cyrenaica, the region of Libya around Cyrene",
  },
  {
    head: "Lateinische",
    pos: "adjective",
    gloss: "Latin (the language or its writers)",
  },
  {
    head: "Leosthenes",
    pos: "proper noun",
    gloss: "Leosthenes, Athenian general who led the Greek forces in the Lamian War (323–322 BC), and was killed at Lamia",
  },
  {
    head: "Lucano",
    pos: "proper noun",
    gloss: "Latin: Lucan (ablative), Marcus Annaeus Lucanus (39–65 AD), poet of the Pharsalia, with its judgements on Alexander",
  },
  {
    head: "Macedoniae",
    pos: "proper noun",
    gloss: "Latin: of Macedonia (genitive)",
  },
  {
    head: "Macedonum",
    pos: "proper noun, plural",
    gloss: "Latin: of the Macedonians (genitive plural)",
  },
  {
    head: "Maenius",
    pos: "proper noun",
    gloss: "Gaius Maenius, Roman consul 338 BC, conqueror of Latium; in the Latin Alexander synchronisms",
  },
  {
    head: "Magni",
    pos: "adjective",
    gloss: "Latin: of the great (genitive of magnus; ‘Magni’ in Alexander Magnus)",
  },
  {
    head: "Marsyas",
    pos: "proper noun",
    gloss: "Marsyas of Pella (c. 330–250 BC), Macedonian historian, half-brother of Antigonus, author of a Macedonian history (Makedonika) and a life of Alexander’s youth",
  },
  {
    head: "Mesopotamiae",
    pos: "proper noun",
    gloss: "Latin: of Mesopotamia (genitive)",
  },
  {
    head: "Monsoon",
    pos: "noun",
    gloss: "monsoon, the seasonal wind of the Indian Ocean; in Droysen’s discussion of the Indus fleet’s sailing in 325 BC",
  },
  {
    head: "Niebuhr",
    pos: "proper noun",
    gloss: "Barthold Georg Niebuhr (1776–1831), historian of Rome, founder of critical source-based historiography, whose Roman History was the model for Droysen’s source criticism",
  },
  {
    head: "Octobris",
    pos: "proper noun",
    gloss: "Latin: of October (genitive of October)",
  },
  {
    head: "Olympiaden",
    pos: "proper noun, plural",
    gloss: "Olympiads, the four-year periods between Olympic Games, reckoned from the games of 776 BC, the standard Greek chronological unit",
  },
  {
    head: "Ophelas",
    pos: "proper noun",
    gloss: "Ophelas of Olynthus or Pella, Macedonian officer, governor of Cyrene (322–309 BC)",
  },
  {
    head: "Orientis",
    pos: "proper noun",
    gloss: "Latin: of the East, of the Orient (genitive of oriens)",
  },
  {
    head: "Panemos",
    pos: "proper noun",
    gloss: "Panemos, a summer month of the Macedonian calendar; which Attic month it matched is the question of Droysen’s Appendix I",
  },
  {
    head: "Patmos",
    pos: "proper noun",
    gloss: "Patmos, island of the Sporades; here as part of an ancient list of places",
  },
  {
    head: "Patrem",
    pos: "noun",
    gloss: "Latin: father (accusative of pater)",
  },
  {
    head: "Perdikkaner",
    pos: "proper noun, plural",
    gloss: "Perdiccans, the followers of Perdiccas, Alexander’s regent and chiliarch, in the struggles after 323 BC",
  },
  {
    head: "Peritios",
    pos: "proper noun",
    gloss: "Peritios, the Macedonian month corresponding to Attic Gamelion–Anthesterion (c. January–February)",
  },
  {
    head: "Persarum",
    pos: "proper noun, plural",
    gloss: "Latin: of the Persians (genitive plural)",
  },
  {
    head: "Persicam",
    pos: "adjective",
    gloss: "Latin: Persian (accusative singular feminine of Persicus)",
  },
  {
    head: "Phalaris",
    pos: "proper noun",
    gloss: "Phalaris, tyrant of Akragas in Sicily (6th c. BC), notorious for the brazen bull; the spurious Epistles of Phalaris were exposed by Richard Bentley in 1699",
  },
  {
    head: "Photios",
    pos: "proper noun",
    gloss: "Photius, Patriarch of Constantinople (c. 810–893), whose Bibliotheca summarizes lost works and whose Lexicon preserves rare words",
  },
  {
    head: "Poloponnes",
    pos: "proper noun",
    gloss: "the Peloponnese, the southern peninsula of Greece; a misprint of Peloponnes",
  },
  {
    head: "Polykritos",
    pos: "proper noun",
    gloss: "Polykritos of Mende (4th c. BC), physician and historian, who wrote on Alexander’s wounds",
  },
  {
    head: "Pompejus",
    pos: "proper noun",
    gloss: "Pompey the Great (106–48 BC), Roman general, whose eastern campaigns echoed Alexander’s",
  },
  {
    head: "Prasier",
    pos: "proper noun, plural",
    gloss: "Prasii, the people of the Ganges valley with capital Palibothra, to whom Alexander’s soldiers refused to advance in 326 BC",
  },
  {
    head: "Prytaneion",
    pos: "noun",
    gloss: "prytaneion, the city hall of a Greek town with the common hearth, where the prytaneis dined; the seat of the prytany",
  },
  {
    head: "Pyrrh.",
    pos: "abbreviation",
    gloss: "Pyrrhus, King of Epirus (319–272 BC), or the Plutarch Life of Pyrrhus",
  },
  {
    head: "Pyrrhos",
    pos: "proper noun",
    gloss: "Pyrrhus, king of Epirus (319–272 BC), kinsman of Alexander, who invaded Italy and Sicily",
  },
  {
    head: "Rerum",
    pos: "noun, plural",
    gloss: "Latin: of things (genitive plural of res), as in rerum gestarum",
  },
  {
    head: "Scaliger",
    pos: "proper noun",
    gloss: "Joseph Justus Scaliger (1540–1609), French-Dutch scholar, founder of scientific chronology (De emendatione temporum, Thesaurus temporum)",
  },
  {
    head: "Seleuc.",
    pos: "abbreviation",
    gloss: "Seleucus, in Droysen’s citations of the Seleucid era and its dates",
  },
  {
    head: "Sept.",
    pos: "abbreviation",
    gloss: "September, in citations of dates",
  },
  {
    head: "Sikeliot",
    pos: "proper noun",
    gloss: "Sikeliote, a Greek of Sicily (Sikelia)",
  },
  {
    head: "Solons",
    pos: "proper noun",
    gloss: "Solon’s (genitive); Solon, Athenian lawgiver (c. 640–560 BC), to whom the calendar of intercalated months was ascribed",
  },
  {
    head: "Spengel",
    pos: "proper noun",
    gloss: "Leonhard von Spengel (1803–1880), Munich philologist, editor of the Rhetores Graeci and the Rhetoric to Alexander, a correspondent cited by Droysen",
  },
  {
    head: "Stob",
    pos: "abbreviation",
    gloss: "Stobaeus, Ioannes Stobaios (5th c. AD), anthologist whose Florilegium preserves fragments",
  },
  {
    head: "Stoic.",
    pos: "abbreviation",
    gloss: "Stoics, the Stoic school or Plutarch’s De Stoicorum repugnantiis",
  },
  {
    head: "Suid",
    pos: "abbreviation",
    gloss: "Suidas, the Byzantine encyclopaedic lexicon of the 10th c., source for names and dates",
  },
  {
    head: "Synkellos",
    pos: "proper noun",
    gloss: "George Synkellos (fl. c. 800), Byzantine chronographer, who preserves Eusebius’ Chronicle and Africanus’ chronology",
  },
  {
    head: "Tacitus",
    pos: "proper noun",
    gloss: "Cornelius Tacitus (c. 56–120 AD), Roman historian",
  },
  {
    head: "Thebe",
    pos: "proper noun",
    gloss: "Thebes (Thebe); here the Greek city of Boeotia, destroyed by Alexander in 335 BC",
  },
  {
    head: "Theopomps",
    pos: "proper noun",
    gloss: "Theopompus’ (genitive), see Theopomp",
  },
  {
    head: "Theopompus",
    pos: "proper noun",
    gloss: "Latin: Theopompus of Chios, see Theopomp",
  },
  {
    head: "Timaios",
    pos: "proper noun",
    gloss: "Timaeus of Tauromenium (c. 350–260 BC), Sicilian historian, author of a history of the West and inventor of the Olympiad reckoning as a general chronological system",
  },
  {
    head: "Vellejus",
    pos: "proper noun",
    gloss: "Velleius Paterculus (c. 20 BC–30 AD), Roman historian, author of a compendium of Roman history",
  },
  {
    head: "Westermann",
    pos: "proper noun",
    gloss: "Anton Westermann (1806–1869), Leipzig philologist, editor of the Greek biographers, whose edition of Plutarch’s Lives Droysen uses",
  },
  {
    head: "Xanthikos",
    pos: "proper noun",
    gloss: "Xanthikos, the Macedonian month corresponding to Attic Elaphebolion (c. March–April), also the month of the Army’s purification (Lustration)",
  },
  {
    head: "Zacher",
    pos: "proper noun",
    gloss: "Julius Zacher (1816–1887), Halle philologist, editor of Pseudo-Kallisthenes",
  },
  {
    head: "Archont",
    pos: "noun",
    gloss: "archon, the chief magistrate of Athens after whom the year was named; the list of archons is the basis of Attic dating",
  },
  {
    head: "Archonten",
    pos: "noun, plural",
    gloss: "archons, the nine chief magistrates of Athens",
  },
  {
    head: "Archontenjahr",
    pos: "noun",
    gloss: "archon year, the Attic civil year named after its eponymous archon",
  },
  {
    head: "Tabelle",
    pos: "noun",
    gloss: "table, list of dates",
  },
  {
    head: "kleitarchisch",
    pos: "adjective",
    gloss: "of Kleitarchos, Kleitarchean (the vulgate tradition)",
  },
  {
    head: "Hekatombaion",
    pos: "proper noun",
    gloss: "Hekatombaion, the first month of the Attic year (c. July–August), in which the new archon entered office",
  },
  {
    head: "Hecatombaion",
    pos: "proper noun",
    gloss: "Hecatombaion, Droysen’s alternative spelling of Hekatombaion, the first Attic month",
  },
  {
    head: "kallippischen",
    pos: "adjective",
    gloss: "of Callippus, Callippic (the 76-year cycle)",
  },
  {
    head: "kallippisch",
    pos: "adjective",
    gloss: "of Callippus, Callippic",
  },
  {
    head: "kallippischer",
    pos: "adjective",
    gloss: "of Callippus, Callippic",
  },
  {
    head: "Gemeinjahr",
    pos: "noun",
    gloss: "common year of twelve months in the lunisolar calendar, as against the leap year (Schaltjahr) with an added month",
  },
  {
    head: "Gemeinjahre",
    pos: "noun, plural",
    gloss: "common years of twelve months, as against leap years",
  },
  {
    head: "Schaltjahr",
    pos: "noun",
    gloss: "leap year of thirteen months, with an intercalary month",
  },
  {
    head: "Schaltcyclus",
    pos: "noun",
    gloss: "intercalation cycle, the system of inserting leap months (e.g. Metonic, Callippic)",
  },
  {
    head: "Schaltcyklus",
    pos: "noun",
    gloss: "intercalation cycle, the system of inserting leap months",
  },
  {
    head: "Schaltsystem",
    pos: "noun",
    gloss: "system of intercalation",
  },
  {
    head: "Munychion",
    pos: "proper noun",
    gloss: "Munychion, tenth month of the Attic calendar (c. April–May)",
  },
  {
    head: "Pyanopsion",
    pos: "proper noun",
    gloss: "Pyanopsion, fourth month of the Attic calendar (c. October–November), the month of the festival of Pyanopsia",
  },
  {
    head: "Anthesterion",
    pos: "proper noun",
    gloss: "Anthesterion, eighth month of the Attic calendar (c. February–March), the month of the festival of Anthesteria",
  },
  {
    head: "Maimakterion",
    pos: "proper noun",
    gloss: "Maimakterion, fifth month of the Attic calendar (c. November–December)",
  },
  {
    head: "Gamelion",
    pos: "proper noun",
    gloss: "Gamelion, seventh month of the Attic calendar (c. January–February)",
  },
  {
    head: "Thargelion",
    pos: "proper noun",
    gloss: "Thargelion, eleventh month of the Attic calendar (c. May–June), the day of Alexander’s birth in some traditions and of his death in Kleitarchos’ Ephemerides",
  },
  {
    head: "Hegemon",
    pos: "noun",
    gloss: "hegemon, leader; here the title of the Macedonian king as leader of the Greek League of Corinth (337 BC); also Hegemon, Athenian oligarch, condemned with Phocion (318 BC)",
  },
  {
    head: "Anführung",
    pos: "noun",
    gloss: "citation, quotation of a source",
  },
  {
    head: "Aechtheit",
    pos: "noun",
    gloss: "authenticity, genuineness (1877 spelling, now Echtheit)",
  },
  {
    head: "Aechtes",
    pos: "adjective",
    gloss: "genuine, authentic (1877 spelling)",
  },
  {
    head: "Alexandergeschichte",
    pos: "noun",
    gloss: "history of Alexander",
  },
  {
    head: "Alexandergeschichten",
    pos: "noun, plural",
    gloss: "histories of Alexander",
  },
  {
    head: "Alexandersgeschichte",
    pos: "noun",
    gloss: "history of Alexander",
  },
  {
    head: "Alexanderroman",
    pos: "noun",
    gloss: "Alexander Romance, the fabulous legendary biography of Alexander ascribed to Pseudo-Kallisthenes",
  },
  {
    head: "Alexandersage",
    pos: "noun",
    gloss: "Alexander legend",
  },
  {
    head: "Amazonengeschichte",
    pos: "noun",
    gloss: "story of the Amazons (Alexander and the Amazon queen)",
  },
  {
    head: "Actenstück",
    pos: "noun",
    gloss: "official document, record (1877 spelling, now Aktenstück)",
  },
  {
    head: "Brahmanenstadt",
    pos: "noun",
    gloss: "city of the Brahmans, the Indian town taken by Alexander",
  },
  {
    head: "Commandirenden",
    pos: "noun",
    gloss: "commanding officers (1877 spelling)",
  },
  {
    head: "Combattant",
    pos: "noun",
    gloss: "combatant, fighter (1877 spelling)",
  },
  {
    head: "Controle",
    pos: "noun",
    gloss: "check, control, verification (1877 spelling of Kontrolle)",
  },
  {
    head: "Diadochengeschichte",
    pos: "noun",
    gloss: "history of the Diadochi, Alexander’s successors",
  },
  {
    head: "Doppelangabe",
    pos: "noun",
    gloss: "double statement, a datum given twice",
  },
  {
    head: "Eponymenreihe",
    pos: "noun",
    gloss: "series of eponymous magistrates, e.g. the Athenian archons",
  },
  {
    head: "Geschichtschreiber",
    pos: "noun",
    gloss: "historian (1877 spelling, now Geschichtsschreiber)",
  },
  {
    head: "Gleichartigkeit",
    pos: "noun",
    gloss: "uniformity, sameness in kind",
  },
  {
    head: "Hauptquartier",
    pos: "noun",
    gloss: "headquarters",
  },
  {
    head: "Heimziehen",
    pos: "verb",
    gloss: "to march home",
  },
  {
    head: "Hochsommer",
    pos: "noun",
    gloss: "high summer, midsummer",
  },
  {
    head: "Jahresanfangs",
    pos: "noun",
    gloss: "of the beginning of the year (genitive)",
  },
  {
    head: "Latiner",
    pos: "proper noun, plural",
    gloss: "Latins, the inhabitants of Latium",
  },
  {
    head: "Literatenhaft",
    pos: "adjective",
    gloss: "literary-man-like, in the style of the professional writers",
  },
  {
    head: "Metalleute",
    pos: "noun, plural",
    gloss: "metal workers; the people who work in the mines",
  },
  {
    head: "Mithandelnd",
    pos: "adjective",
    gloss: "co-acting, taking part",
  },
  {
    head: "Mondfinsterniss",
    pos: "noun",
    gloss: "lunar eclipse (1877 spelling)",
  },
  {
    head: "Olympionik",
    pos: "noun",
    gloss: "Olympic victor, winner at the Olympic Games, whose list served as the basis for Hellenistic chronology",
  },
  {
    head: "Quellenkritik",
    pos: "noun",
    gloss: "source criticism, the critical evaluation of the sources of a historical account",
  },
  {
    head: "Regierungsanfang",
    pos: "noun",
    gloss: "beginning of a reign",
  },
  {
    head: "Rechnungsweise",
    pos: "noun",
    gloss: "manner of reckoning, method of calculation",
  },
  {
    head: "Spätaufgang",
    pos: "noun",
    gloss: "late rising (of a star), the evening rising of a star used as a calendar sign",
  },
  {
    head: "Staatsvertrag",
    pos: "noun",
    gloss: "state treaty",
  },
  {
    head: "Synchronismus",
    pos: "noun",
    gloss: "synchronism, the setting of events of one chronology against those of another",
  },
  {
    head: "Tabellenwerk",
    pos: "noun",
    gloss: "work of tables, a chronological reference work",
  },
  {
    head: "Vorlage",
    pos: "noun",
    gloss: "source, exemplar, the model text a later author follows",
  },
  {
    head: "Zeitangabe",
    pos: "noun",
    gloss: "date, statement of time",
  },
  {
    head: "Zuschrift",
    pos: "noun",
    gloss: "letter, dedication, written message",
  },
  {
    head: "archivalisch",
    pos: "adjective",
    gloss: "archival, from the archives",
  },
  {
    head: "detaillirt",
    pos: "adjective",
    gloss: "detailed (1877 spelling)",
  },
  {
    head: "componirt",
    pos: "verb",
    gloss: "composed (1877 spelling of komponiert)",
  },
  {
    head: "Confusion",
    pos: "noun",
    gloss: "confusion (1877 spelling)",
  },
  {
    head: "Entsprechende",
    pos: "noun",
    gloss: "the corresponding (thing)",
  },
  {
    head: "Fehlt",
    pos: "verb",
    gloss: "is lacking",
  },
  {
    head: "fünftletzt",
    pos: "adjective",
    gloss: "fifth from last",
  },
  {
    head: "nächstvorhergehend",
    pos: "adjective",
    gloss: "immediately preceding",
  },
  {
    head: "nächstfolgend",
    pos: "adjective",
    gloss: "immediately following",
  },
  {
    head: "obenhin",
    pos: "adverb",
    gloss: "superficially, casually",
  },
  {
    head: "phrasenhaft",
    pos: "adjective",
    gloss: "phrase-mongering, empty of content",
  },
  {
    head: "seleukidisch",
    pos: "adjective",
    gloss: "Seleucid, of the Seleucid dynasty or era",
  },
  {
    head: "unächt",
    pos: "adjective",
    gloss: "spurious, not genuine (1877 spelling, now unecht)",
  },
  {
    head: "verlesen",
    pos: "verb",
    gloss: "to misread",
  },
  {
    head: "nachziehen",
    pos: "verb",
    gloss: "to follow, to follow after",
  },
  {
    head: "Nauarche",
    pos: "noun",
    gloss: "nauarch, admiral of a fleet; here Nearchus",
  },
  {
    head: "Hülfstruppe",
    pos: "noun",
    gloss: "auxiliary troop (1877 spelling)",
  },
  {
    head: "Gegenbild",
    pos: "noun",
    gloss: "counterpart, counter-image",
  },
  {
    head: "Heerlager",
    pos: "noun",
    gloss: "army camp",
  },
  {
    head: "Winterquartier",
    pos: "noun",
    gloss: "winter quarters",
  },
  {
    head: "Gesammtstimmung",
    pos: "noun",
    gloss: "general mood (1877 spelling)",
  },
  {
    head: "Entdeckungsfahrt",
    pos: "noun",
    gloss: "voyage of discovery, such as Nearchus’ voyage",
  },
  {
    head: "Indusflotte",
    pos: "noun",
    gloss: "the fleet on the Indus, built by Alexander in 326/5 BC",
  },
  {
    head: "Geschichtswerk",
    pos: "noun",
    gloss: "historical work",
  },
  {
    head: "Alexandersgeschichten",
    pos: "noun, plural",
    gloss: "histories of Alexander",
  },
  {
    head: "Hofjournal",
    pos: "noun",
    gloss: "court journal, the royal Ephemerides",
  },
  {
    head: "Hofjournals",
    pos: "noun",
    gloss: "of the court journal",
  },
  {
    head: "Schiffsjournal",
    pos: "noun",
    gloss: "ship’s log, as kept by Nearchus on the voyage from the Indus",
  },
  {
    head: "Geschäftsjournal",
    pos: "noun",
    gloss: "official journal, record of business",
  },
  {
    head: "Satrapenhof",
    pos: "noun",
    gloss: "satrap’s court",
  },
  {
    head: "Kyrosgrabes",
    pos: "noun",
    gloss: "of the tomb of Cyrus, which Alexander visited at Pasargadae",
  },
  {
    head: "Consularfasten",
    pos: "noun, plural",
    gloss: "consular fasti, the lists of Roman consuls by year",
  },
  {
    head: "Consularangabe",
    pos: "noun",
    gloss: "consular date, dating by Roman consuls",
  },
  {
    head: "Consulname",
    pos: "noun",
    gloss: "name of a consul",
  },
  {
    head: "Consulpaare",
    pos: "noun, plural",
    gloss: "pairs of consuls",
  },
  {
    head: "Samnitenkriege",
    pos: "noun, plural",
    gloss: "Samnite Wars, Rome’s wars against the Samnites (343–290 BC), dated against Alexander’s reign",
  },
  {
    head: "Atthidenschreiber",
    pos: "noun",
    gloss: "Atthidographer, the writer of an Atthis, a local history of Athens",
  },
  {
    head: "Bematisten",
    pos: "noun, plural",
    gloss: "bematists, the army surveyors who measured Alexander’s marches by paces (bema)",
  },
  {
    head: "Kopaissees",
    pos: "noun",
    gloss: "of Lake Copais, in Boeotia",
  },
  {
    head: "Kranzrede",
    pos: "noun",
    gloss: "the oration On the Crown (Demosthenes, 330 BC)",
  },
  {
    head: "Passatwinde",
    pos: "noun, plural",
    gloss: "trade winds, the steady winds of the tropics",
  },
  {
    head: "Passate",
    pos: "noun, plural",
    gloss: "trade winds",
  },
  {
    head: "Nilquelle",
    pos: "noun",
    gloss: "source of the Nile, which Alexander thought to have found in the Indus",
  },
  {
    head: "Landesgeschichte",
    pos: "noun",
    gloss: "regional history, history of a land",
  },
  {
    head: "Reichseinheit",
    pos: "noun",
    gloss: "unity of the empire",
  },
  {
    head: "Königsverzeichnis",
    pos: "noun",
    gloss: "king-list, a list of kings by regnal year",
  },
  {
    head: "Tempeldekrete",
    pos: "noun, plural",
    gloss: "temple decrees",
  },
  {
    head: "Leichenbegängnis",
    pos: "noun",
    gloss: "funeral procession; the funeral of Alexander",
  },
  {
    head: "Pharaonengeschichte",
    pos: "noun",
    gloss: "history of the Pharaohs",
  },
  {
    head: "Romanhaften",
    pos: "adjective",
    gloss: "romance-like, novelistic",
  },
  {
    head: "Vulgata",
    pos: "proper noun",
    gloss: "the vulgate, the common tradition on Alexander (Kleitarchos, Diodorus, Curtius, Justin) as against Arrian’s tradition (Ptolemy and Aristobulus)",
  },
  {
    head: "Pragmatismus",
    pos: "noun",
    gloss: "pragmatism, in Droysen’s sense the working-out of motives and connections of events in historiography",
  },
  {
    head: "Gorpiaios",
    pos: "proper noun",
    gloss: "Gorpiaios, the Macedonian month corresponding to Attic Metageitnion–Boedromion (c. August–September)",
  },
  {
    head: "Hyperberetaios",
    pos: "proper noun",
    gloss: "Hyperberetaios, the last month of the Macedonian year (c. September–October), before Dios",
  },
  {
    head: "Metageitnion",
    pos: "proper noun",
    gloss: "Metageitnion, second month of the Attic calendar (c. July–August)",
  },
  {
    head: "Ephemeriden",
    pos: "noun, plural",
    gloss: "ephemerides: the royal day-books of Alexander’s court (Basilikai Ephemerides), said to record the course of his last illness",
  },
  {
    head: "Latinerkrieg",
    pos: "noun",
    gloss: "Latin War, Rome’s war against the Latins (340–338 BC)",
  },
  {
    head: "Pandosia",
    pos: "proper noun",
    gloss: "Pandosia, town in southern Italy near Cosenza, where the Molossian king Alexander of Epirus was killed in 331 BC",
  },
  {
    head: "Olympien",
    pos: "proper noun, plural",
    gloss: "the Olympic Games; Zeus’ sanctuary at Olympia",
  },
  // Usener §§21–22: gods, persons and places
  {
    head: "Platäer",
    pos: "proper noun",
    gloss: "a Plataean, citizen of Plataia in Boeotia; Usener cites the Plataean Hipparmodoros in Lysias",
  },
  {
    head: "Liber",
    pos: "proper noun",
    gloss: "Liber (Liber Pater), Roman god of wine and growth, partner of Libera, identified with Dionysos; from him Usener derives the family name Liberius (Latin liber also means ‘book’)",
  },
  {
    head: "Nerio",
    pos: "proper noun",
    gloss: "Nerio, old Roman and Sabine goddess (‘strength’), consort of Mars; Usener derives the family names Nerius, Neratius and Neronius from her",
  },
  {
    head: "Kodridengeschlecht",
    pos: "noun",
    gloss: "the clan of the Kodrids, descendants of the Athenian king Kodros; Usener cites the Kodrid twin brothers Phobos and Blepsos",
  },
  {
    head: "Odessos",
    pos: "proper noun",
    gloss: "Odessos, Greek colony on the Thracian coast of the Black Sea (modern Varna), whose inscriptions Usener cites for theophoric names",
  },
  {
    head: "Stageira",
    pos: "proper noun",
    gloss: "Stageira, town in Chalkidike, birthplace of Aristotle, whose family of Asklepiadai traced itself to Machaon",
  },
  {
    head: "Mamers",
    pos: "proper noun",
    gloss: "Mamers, the Oscan name of Mars, from which the Roman first name Mamercus and the family name Mamercius derive",
  },
  {
    head: "Polyxenos",
    pos: "proper noun",
    gloss: "Polyxenos, ‘host of many’, a name of Hades; also the Elean king with whom the Teleboans hid the cattle stolen from Elektryon",
  },
  {
    head: "Luctus",
    pos: "proper noun",
    gloss: "Luctus, Latin ‘Grief, Mourning’ personified, among the shades at the entrance of the underworld in Vergil (Aeneid VI) and Seneca",
  },
  {
    head: "Euporia",
    pos: "proper noun",
    gloss: "Euporia, Greek ‘plenty, abundance’ as a deity, known as an epithet of Artemis on Rhodes and of Belela at the Peiraieus",
  },
  {
    head: "Alkibiades",
    pos: "proper noun",
    gloss: "Alkibiades, Athenian statesman and general; Thukydides (VIII 6) notes that his family’s name came from Spartan guest-friends",
  },
  {
    head: "Triphis",
    pos: "proper noun",
    gloss: "Triphis, an Egyptian goddess, worshipped at Athribis; the Greek name Triphiodoros means ‘gift of Triphis’",
  },
  {
    head: "Amphios",
    pos: "proper noun",
    gloss: "Amphios or Amphis, a Greek god who in Usener’s view grew into Amphion and Amphiaraos and lived on in Boeotian cult, as names such as Amphikles show",
  },
  {
    head: "Lysios",
    pos: "proper noun",
    gloss: "Lysios, ‘the releaser’, known as an epithet of Dionysos; Usener infers an independent cult of him from names such as Lysagoras",
  },
  {
    head: "Nikomedeia",
    pos: "proper noun",
    gloss: "Nikomedeia, chief city of Bithynia on the Sea of Marmara (modern İzmit)",
  },
  {
    head: "Manius",
    pos: "proper noun",
    gloss: "Manius, a Roman first name, which Varro connected with birth in the morning (mane) and Usener derives from a god",
  },
  {
    head: "Festus",
    pos: "proper noun",
    gloss: "Sextus Pompeius Festus, Roman grammarian (2nd century AD), whose lexicon epitomises Verrius Flaccus; he linked the Aurelii with the sun (ausel)",
  },
  {
    head: "Larentia",
    pos: "proper noun",
    gloss: "Acca Larentia, Roman goddess honoured at the Larentalia, in legend the nurse of Romulus and Remus",
  },
  {
    head: "Accauus",
    pos: "proper noun",
    gloss: "Accavus, a Roman family name that Usener tentatively derives from Acca Larentia",
  },
  {
    head: "Annaeus",
    pos: "proper noun",
    gloss: "Annaeus, a Roman family name (that of the Senecas), cited by Usener beside Annius, Annavus and Annaus as a parallel formation",
  },
  {
    head: "Aius",
    pos: "proper noun",
    gloss: "Aius Locutius, the ‘speaking voice’ honoured as a Roman god after it warned of the Gauls’ approach",
  },
  {
    head: "Aiedius",
    pos: "proper noun",
    gloss: "Aiedius, a Roman family name that Usener derives from Aius Locutius",
  },
  {
    head: "Cerrinius",
    pos: "proper noun",
    gloss: "Cerrinius, a Roman (Oscan) family name that Usener derives from the old Italic creator god Cerus",
  },
  {
    head: "Fidius",
    pos: "proper noun",
    gloss: "Dius Fidius, Roman god of good faith and oaths, identified with Semo Sancus (Umbrian Fisus)",
  },
  {
    head: "Fistius",
    pos: "proper noun",
    gloss: "Fistius, a Roman family name that Usener derives from Fisus or Fidius",
  },
  {
    head: "Herennius",
    pos: "proper noun",
    gloss: "Herennius, a Roman (Oscan) family name that Usener derives from the Oscan goddess Herentatis, equated with Venus",
  },
  {
    head: "Lartius",
    pos: "proper noun",
    gloss: "Lartius, a Roman family name that Usener derives from the Lar",
  },
  {
    head: "Laronius",
    pos: "proper noun",
    gloss: "Laronius, a Roman family name that Usener derives from the Lar",
  },
  {
    head: "Mares",
    pos: "proper noun",
    gloss: "Mares, in Italian legend (Aelian) the first of the Ausonians, half man and half horse; Usener derives Marius and Marullus from him",
  },
  {
    head: "Neratius",
    pos: "proper noun",
    gloss: "Neratius, a Roman family name that Usener derives from the goddess Nerio",
  },
  {
    head: "Opsius",
    pos: "proper noun",
    gloss: "Opsius, a Roman family name that Usener derives from the goddess Ops",
  },
  {
    head: "Vacuna",
    pos: "proper noun",
    gloss: "Vacuna, a Sabine goddess, from whom Usener derives the family names Voconius and Vocullius",
  },
  {
    head: "Venerius",
    pos: "proper noun",
    gloss: "Venerius, a Roman name derived from Venus",
  },
  {
    head: "Vesunius",
    pos: "proper noun",
    gloss: "Vesunius, a Roman family name derived from the Umbrian goddess Vesuna",
  },
  {
    head: "Vestia",
    pos: "proper noun",
    gloss: "Vestia, a Latin woman’s first name, derived from Vesta",
  },
  {
    head: "Vitellius",
    pos: "proper noun",
    gloss: "Vitellius, a Roman family name that Usener derives from the goddess Vitula or Vitellia",
  },
  {
    head: "Alfius",
    pos: "proper noun",
    gloss: "Alfius, a Roman family name that Usener, after A. Kuhn’s comparison of elves with the Vedic Ṛbhus, connects with elf-like beings",
  },
  {
    head: "Alfenius",
    pos: "proper noun",
    gloss: "Alfenius, a Roman family name that Usener, after A. Kuhn’s comparison of elves with the Vedic Ṛbhus, connects with elf-like beings",
  },
  {
    head: "Fonteius",
    pos: "proper noun",
    gloss: "Fonteius, a Roman family name derived from a sacred spring (fons)",
  },
  {
    head: "Ceruii",
    pos: "proper noun",
    gloss: "the Cervii, a Roman family named after the sacred animal cervus, ‘stag’",
  },
  {
    head: "Suillii",
    pos: "proper noun",
    gloss: "the Suillii, a Roman family named after the sacred animal sus, ‘swine’",
  },
  {
    head: "Vlpii",
    pos: "proper noun",
    gloss: "the Ulpii, a Roman family (that of Trajan), whose name J. Grimm derived from lupus, ‘wolf’",
  },
  {
    head: "Brauron",
    pos: "proper noun",
    gloss: "Brauron, place in eastern Attica with a sanctuary of Artemis, whose consecrated girls were called Arktoi, ‘bears’",
  },
  {
    head: "Olbe",
    pos: "proper noun",
    gloss: "Olbe (Olba), city of Cilicia with a sanctuary of Zeus, said to have been founded by Aias son of Teukros; its priests were mostly named Teukros or Aias",
  },
  {
    head: "Ithyphallos",
    pos: "proper noun",
    gloss: "Ithyphallos, the phallic daimon after whom an Athenian brotherhood called itself Ithyphalloi (Demosthenes 54)",
  },
  {
    head: "Hirpini",
    pos: "proper noun",
    gloss: "the Hirpini, a Samnite people whose name antiquity derived from the sacred hirpus (Usener: he-goat, not wolf)",
  },
  {
    head: "Lysandria",
    pos: "proper noun",
    gloss: "Lysandria, the name the Samians gave their festival of Hera (Heraia) in honour of Lysander (Plutarch, Lysander 18)",
  },
  {
    head: "Metrodoros",
    pos: "proper noun",
    gloss: "Metrodoros, ‘gift of the Mother (of the gods)’, a Greek personal name",
  },
  {
    head: "Tichiussa",
    pos: "proper noun",
    gloss: "Teichiussa, a small town in the territory of Miletus in Ionia",
  },
  {
    head: "Peleus",
    pos: "proper noun",
    gloss: "Peleus, Greek hero, father of Achilles, whose wedding with Thetis the gods attended",
  },
  {
    head: "Hemere",
    pos: "proper noun",
    gloss: "Hemera, ‘Day’ personified, among the early abstractions of Hesiod’s Theogony",
  },
  {
    head: "Claudius",
    pos: "proper noun",
    gloss: "Claudius, a Roman family name; here the poet Claudius Claudianus (about 400 AD), born in Alexandria",
  },
  {
    head: "Gades",
    pos: "proper noun",
    gloss: "Gades, Phoenician city in southern Spain (modern Cádiz), which had an altar to Old Age",
  },
  {
    head: "Philodemos",
    pos: "proper noun",
    gloss: "Philodemos of Gadara, Epicurean philosopher (1st century BC), whose work On Piety survives in Herculaneum papyri",
  },
  {
    head: "Thanatos",
    pos: "proper noun",
    gloss: "Thanatos, Greek Death personified, a male god",
  },
  {
    head: "Perenna",
    pos: "proper noun",
    gloss: "Anna Perenna, Roman goddess of the circling year, whose festival fell on the Ides of March",
  },
  {
    head: "Belela",
    pos: "proper noun",
    gloss: "Belela, a goddess of a Syrian cult at the Peiraieus, worshipped as Belela Euporia",
  },
  {
    head: "Ardea",
    pos: "proper noun",
    gloss: "Ardea, ancient town of the Rutuli in Latium, where the birth goddess Natio was worshipped",
  },
  {
    head: "Vegetius",
    pos: "proper noun",
    gloss: "Vegetius, late Roman writer on warfare (Epitoma rei militaris), cited for words such as caesa and subsessa",
  },
  {
    head: "Sallustius",
    pos: "proper noun",
    gloss: "Sallustius: Sallust (Gaius Sallustius Crispus), Roman historian; also the 4th-century Neoplatonist author of the booklet On the Gods and the World",
  },
  {
    head: "Senectus",
    pos: "proper noun",
    gloss: "Latin: Old Age personified, among the figures at the entrance of the underworld in the Aeneid (VI 274 ff.) and in Seneca’s Hercules; the Greek Geras of the Theogony",
  },
  {
    head: "Fames",
    pos: "proper noun",
    gloss: "Latin: Hunger personified, feminine in Latin (Greek Limos is masculine), one of the figures at the entrance of the underworld in the Aeneid (VI 276)",
  },
  {
    head: "Metus",
    pos: "proper noun",
    gloss: "Latin: Fear personified, one of the figures at the entrance of the underworld in the Aeneid and in Seneca’s Hercules",
  },
  {
    head: "Egestas",
    pos: "proper noun",
    gloss: "Latin: Want, Poverty personified, one of the figures at the entrance of the underworld in the Aeneid (VI 276)",
  },
  {
    head: "Pauor",
    pos: "proper noun",
    gloss: "Latin (Pavor): Fright, Panic personified, named with Metus in Seneca’s Hercules",
  },
  {
    head: "Mors",
    pos: "proper noun",
    gloss: "Latin: Death personified, feminine in Latin as against the masculine Greek Thanatos",
  },
  {
    head: "Bakchos",
    pos: "proper noun",
    gloss: "Bakchos (Bacchus), name of Dionysos; his servants are called Bakchoi and Bakchai",
  },
  {
    head: "Aglaos",
    pos: "proper noun",
    gloss: "Greek ‘the bright one’, a male god beside Aglaïa, otherwise unknown, inferred by Usener from personal names such as Aglaodoros and Aglaonikos",
  },
  {
    head: "Statorius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from Iuppiter Stator",
  },
  {
    head: "Stator",
    pos: "proper noun",
    gloss: "Latin ‘the stayer’, epithet of Iuppiter (Iuppiter Stator), from whom Usener derives the gentile name Statorius",
  },
  {
    head: "Teleboer",
    pos: "proper noun, plural",
    gloss: "the Teleboans, people of the Taphian islands off Akarnania, who carried off the cattle of Elektryon and left them with the Elean king Polyxenos",
  },
  {
    head: "Lakonier",
    pos: "proper noun",
    gloss: "Laconian, a man of Laconia (Sparta); here the Spartan in Aristophanes’ Lysistrata",
  },
  {
    head: "Selinuntier",
    pos: "proper noun, plural",
    gloss: "the Selinuntians, people of Selinus in Sicily, whose old inscription of vows made before a war names Phobos first after Zeus",
  },
  {
    head: "Abai",
    pos: "proper noun",
    gloss: "Abai, town in Phokis with a renowned temple and oracle of Apollon Abaios",
  },
  {
    head: "Orthanes",
    pos: "proper noun",
    gloss: "Orthanes, an Attic ithyphallic daimon of the Priapos kind, named by Usener with Dionysos Orthos",
  },
  {
    head: "Romodorus",
    pos: "proper noun",
    gloss: "Romodorus, ‘gift of Roma’, the name of the consul of AD 403 (otherwise known only in corrupt form) as a city-Roman inscription gives it; evidence of the Greek cult of dea Roma",
  },
  {
    head: "Lucceius",
    pos: "proper noun",
    gloss: "Latin gentile name, cited beside the praenomen Lucius, which also served as a family name",
  },
  {
    head: "Iunii",
    pos: "proper noun, plural",
    gloss: "the Iunii, Roman gens, taken by Usener as servants of Iuna (Juno)",
  },
  {
    head: "Accius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from Acca Larentia",
  },
  {
    head: "Accaus",
    pos: "proper noun",
    gloss: "Latin gentile name, perhaps derived from Acca Larentia (formed like Annaus)",
  },
  {
    head: "Annauus",
    pos: "proper noun",
    gloss: "Latin gentile name (Annavus), a form beside Annius, Annaeus and Annaus, cited as the model for Accauus",
  },
  {
    head: "Locutius",
    pos: "proper noun",
    gloss: "Latin ‘the speaker’, in Aius Locutius, the divine voice that warned Rome of the coming of the Gauls; Usener derives from it the gentile names Aiadius, Aiedius, Aianius",
  },
  {
    head: "Aianius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from Aius Locutius",
  },
  {
    head: "Feronia",
    pos: "proper noun",
    gloss: "Feronia, Italic goddess with sanctuaries at Lucus Feroniae and Tarracina; source of the gentile name Feronius",
  },
  {
    head: "Fisus",
    pos: "proper noun",
    gloss: "Fisus, Umbrian god of the Iguvine Tables (Fisus or Fisovius Sancius), akin to Dius Fidius; source of the gentile names Fisius and Fistius",
  },
  {
    head: "Florius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from the goddess Flora",
  },
  {
    head: "Herennuleius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived with Herennius from the Oscan goddess Herentatis",
  },
  {
    head: "Lartidius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from Lar",
  },
  {
    head: "Liberius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from the god Liber",
  },
  {
    head: "Marullus",
    pos: "proper noun",
    gloss: "Roman name, derived by Usener with Marius from the Samnite horse-man Mares",
  },
  {
    head: "Neronius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from the goddess Nerio",
  },
  {
    head: "Voconius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from the Sabine goddess Vacuna",
  },
  {
    head: "Vesuna",
    pos: "proper noun",
    gloss: "Vesuna, Umbrian and Marsian goddess named in the Iguvine Tables; source of the gentile names Vesonius and Vesunius",
  },
  {
    head: "Vestinius",
    pos: "proper noun",
    gloss: "Latin gentile name, derived by Usener from Vesta",
  },
  {
    head: "Vitula",
    pos: "proper noun",
    gloss: "Vitula, Roman goddess of rejoicing and victory; with Vitellia the source of the gentile name Vitellius",
  },
  {
    head: "Saturnius",
    pos: "proper noun",
    gloss: "Latin gentile name, plainly derived from Saturnus",
  },
  {
    head: "Alfidius",
    pos: "proper noun",
    gloss: "Latin gentile name, set with Alfius, Alfenus and Alfenius beside Kuhn’s comparison of the elves with the Vedic Ṛbhus",
  },
  {
    head: "Fulmonius",
    pos: "proper noun",
    gloss: "Latin gentile name, named after the lightning (fulmen)",
  },
  {
    head: "Porcii",
    pos: "proper noun, plural",
    gloss: "the Porcii, Roman gens, named after the pig (porcus) as a sacred animal",
  },
  {
    head: "Suellii",
    pos: "proper noun, plural",
    gloss: "the Suellii, Roman gens, named like the Suillii after the swine (sus) as a sacred animal",
  },
  {
    head: "Kybebe",
    pos: "proper noun",
    gloss: "Kybebe, Phrygian and Lydian name of the Mother of the Gods (Kybele); one possessed by her was called kybebos",
  },
  {
    head: "Sabini",
    pos: "proper noun, plural",
    gloss: "Latin: the Sabines, an Italic people whose name Usener derives from a god (with Samnites)",
  },
  {
    head: "Apollo",
    pos: "proper noun",
    gloss: "Latin form of Apollon, to whom Usener relates the name of the Apuli",
  },
  {
    head: "Picentes",
    pos: "proper noun, plural",
    gloss: "Latin: the Picentes, people of Picenum, whose name antiquity derived from the prophetic woodpecker (picus)",
  },
  {
    head: "Lysander",
    pos: "proper noun",
    gloss: "Lysander (Lysandros), the Spartan admiral, in whose honour Samos renamed its Heraia the Lysandreia (Plutarch, Lys. 18)",
  },
  {
    head: "Gorgo",
    pos: "proper noun",
    gloss: "the Gorgon, whose face with its wild glare was on the shield of Agamemnon, flanked by Deimos and Phobos (Iliad XI 36 f.)",
  },
  {
    head: "Thetis",
    pos: "proper noun",
    gloss: "Thetis, sea goddess, mother of Achilles, whose wedding with Peleus is cited",
  },
  {
    head: "Hyginus",
    pos: "proper noun",
    gloss: "Hyginus, Latin mythographer, author of the Fabulae, cited with Cicero for the later genealogy of the abstract gods",
  },
  {
    head: "Claudianus",
    pos: "proper noun",
    gloss: "Claudius Claudianus, Latin poet born at Alexandria (about AD 400), chief Latin exponent of personified abstractions",
  },
  {
    head: "Blepsos",
    pos: "proper noun",
    gloss: "Blepsos, ‘sight’, one of the twin brothers of the Kodrid house, with Phobos, in an Ionian legend of Phokaia",
  },
  {
    head: "Eueteria",
    pos: "proper noun",
    gloss: "Eueteria, ‘good season, plenty’, deified; her temple with Kore on the Isthmus suggests an epithet of Demeter",
  },
  {
    head: "Tyndaris",
    pos: "proper noun",
    gloss: "Tyndaris, Greek city on the north coast of Sicily, where Artemis Eupraxia was worshipped (IGSI 375)",
  },
  {
    head: "Cyprianus",
    pos: "proper noun",
    gloss: "Cyprian, bishop of Carthage (3rd century AD), who writes remissa peccatorum for the forgiveness of sins",
  },
  {
    head: "Phobos",
    pos: "proper noun",
    gloss: "Phobos, ‘Fear, Rout’, son and companion of Ares in the Iliad; in Usener, the chief example of an abstract that was first a god, to whom Alexander still sacrificed on the night before Arbela",
  },
  {
    head: "Deimos",
    pos: "proper noun",
    gloss: "Deimos, ‘Terror’, son and companion of Ares, paired with Phobos in the Iliad",
  },
  {
    head: "Kydoimos",
    pos: "proper noun",
    gloss: "Kydoimos, ‘Din of Battle’ personified, beside Eris and Ker on the shield of Achilleus (Iliad 18, 535)",
  },
  {
    head: "Nyx",
    pos: "proper noun",
    gloss: "Nyx, Night, a primeval goddess of Hesiod’s Theogony and mother of many personified abstractions",
  },
  {
    head: "Typhon",
    pos: "proper noun",
    gloss: "Typhon, the monstrous adversary of Zeus; in Nonnos, Zeus sets Deimos and Phobos against him",
  },
  {
    head: "Morta",
    pos: "proper noun",
    gloss: "Morta, an Old Latin goddess of death or fate (one of the Parcae in Livius Andronicus); Usener cites her beside Mors as the Roman, feminine counterpart of Thanatos",
  },
  {
    head: "Pudor",
    pos: "proper noun",
    gloss: "Latin: Shame personified, one of the figures at the gate of the underworld in Seneca’s Hercules (689 ff.)",
  },
  {
    head: "Dolor",
    pos: "proper noun",
    gloss: "Latin: Pain or Grief personified, one of the figures at the gate of the underworld in Seneca’s Hercules (689 ff.)",
  },
  {
    head: "Perfica",
    pos: "proper noun",
    gloss: "Perfica, a Roman goddess of the Indigitamenta, ‘she who brings to completion’; Usener compares Aphrodite Praxis of Megara",
  },
  {
    head: "Orthos",
    pos: "proper noun",
    gloss: "Orthos, ‘the Upright’, a Greek god known also as an epithet (Dionysos Orthos); in Usener, his wide independent cult is shown by the personal name Orthagoras",
  },
  {
    head: "Dexios",
    pos: "proper noun",
    gloss: "Dexios, a Greek god-name; in Usener, his independent cult, like that of Lysios, is shown by personal names such as Dexagoras",
  },
  {
    head: "Lampsake",
    pos: "proper noun",
    gloss: "Lampsake, eponymous heroine of Lampsakos on the Hellespont, worshipped there as a goddess",
  },
  {
    head: "Arkas",
    pos: "proper noun",
    gloss: "Arkas, son of Zeus and Kallisto, eponymous hero of the Arcadians, shown on the coins of Pheneos",
  },
  {
    head: "Elektryon",
    pos: "proper noun",
    gloss: "Elektryon, son of Perseus, king of Mykenai and father of Alkmene, whose cattle the Teleboans carried off",
  },
  {
    head: "Aias",
    pos: "proper noun",
    gloss: "Aias, a Greek hero’s name; here Aias son of Teukros, reputed founder of Olbe in Kilikia, whose priests of Zeus mostly bore the names Teukros or Aias",
  },
  {
    head: "Leukippiden",
    pos: "proper noun",
    gloss: "the Leukippides, Phoibe and Hilaeira, daughters of Leukippos, carried off by the Dioskuroi; at Sparta the maidens who served them were also called Leukippides (Paus. III 16, 1)",
  },
  {
    head: "Cheironiden",
    pos: "proper noun",
    gloss: "the Cheironidai, a family at Demetrias by Mount Pelion named after the centaur Cheiron, as the Asklepiads were after Asklepios",
  },
  {
    head: "Chrysaoreus",
    pos: "proper noun",
    gloss: "Chrysaoreus, ‘of the golden sword’, epithet of Zeus in Karia; the Karians of his cult community called themselves Chrysaoreis (Strabon XIV p. 660)",
  },
  {
    head: "Heraios",
    pos: "proper noun",
    gloss: "Heraios, a Greek month named after Hera; in Bithynia, Byzantion and Delphi the month of the festival of the dead",
  },
  {
    head: "Lysistratos",
    pos: "proper noun",
    gloss: "Lysistratos, ‘disbander of armies’, a Greek personal name; in Usener, the source of the name of Aristophanes’ Lysistrata, invoked in the play (1105) as if the name or epithet of a god",
  },
  {
    head: "Bakchylides",
    pos: "proper noun",
    gloss: "Bacchylides of Keos, Greek lyric poet of the fifth century BC",
  },
  {
    head: "Seneca",
    pos: "proper noun",
    gloss: "Lucius Annaeus Seneca, Roman philosopher and tragedian; Usener cites the personified figures in his Hercules (689 ff.)",
  },
  {
    head: "Silius",
    pos: "proper noun",
    gloss: "Silius Italicus, Roman epic poet, author of the Punica",
  },
  {
    head: "Megaris",
    pos: "proper noun",
    gloss: "Megaris, the territory of Megara between Attica and the Isthmus",
  },
  {
    head: "Chalkis",
    pos: "proper noun",
    gloss: "Chalkis, the chief city of Euboia",
  },
  {
    head: "Samnites",
    pos: "proper noun",
    gloss: "Latin: the Samnites, the Oscan people of the southern Apennines; Usener groups the name with Sabini as a people’s name of religious origin",
  },
  {
    head: "Hirpi",
    pos: "proper noun",
    gloss: "Latin: the Hirpi (Sorani), the priestly brotherhood of Mount Soracte; in Usener, like the Hirpini named after the sacred hirpus, which he takes for the he-goat, not the wolf",
  },
  {
    head: "Herentatis",
    pos: "proper noun",
    gloss: "Oscan: the goddess Herentas, the Oscan counterpart of Venus; in Usener, the source of the Roman gentile names Herennius and Herennuleius",
  },
  {
    head: "Vediouis",
    pos: "proper noun",
    gloss: "Latin: Vediovis (Veiovis), an old Roman god; in Usener, the source of the gentile name Ve(i)dius",
  },
  {
    head: "Cerus",
    pos: "proper noun",
    gloss: "Latin: Cerus, an Old Latin god, ‘the creator’ (Cerus manus in the Salian hymn); in Usener, the source of the gentile name Cerrinius",
  },
  {
    head: "Acca",
    pos: "proper noun",
    gloss: "Latin: Acca Larentia, Roman goddess honoured at the Larentalia, in legend the foster-mother of Romulus and Remus; in Usener, the source of the gentile names Accius and Acculeius",
  },
  {
    head: "Vitellia",
    pos: "proper noun",
    gloss: "Latin: Vitellia (also Vitula), an old Italic goddess from whom, according to Suetonius, the Vitellii descended; in Usener, the source of the gentile name Vitellius",
  },
  {
    head: "Mamercus",
    pos: "proper noun",
    gloss: "Mamercus, a Roman first name (praenomen) derived from Mamers, the Oscan Mars",
  },
  {
    head: "Mamercius",
    pos: "proper noun",
    gloss: "Mamercius, a Roman gentile name derived from Mamers, the Oscan Mars",
  },
  {
    head: "Aurelii",
    pos: "proper noun",
    gloss: "the Aurelii, a Roman gens, connected already by Festus with the sun god (Sabine ausel ‘sun’)",
  },
  {
    head: "Aquilii",
    pos: "proper noun",
    gloss: "the Aquilii, a Roman gens; in Usener, named after a sacred animal, the eagle (aquila)",
  },
  {
    head: "Sueii",
    pos: "proper noun",
    gloss: "the Sueii, a Roman gens; in Usener, named after a sacred animal, the pig (sus)",
  },
  {
    head: "Vrsii",
    pos: "proper noun",
    gloss: "the Ursii (Usener’s spelling Vrsii), a Roman gens; in Usener, named after a sacred animal, the bear (ursus)",
  },
  {
    head: "Acculeius",
    pos: "proper noun",
    gloss: "Acculeius, a Roman gentile name derived by Usener from Acca Larentia",
  },
  {
    head: "Annius",
    pos: "proper noun",
    gloss: "Annius, a Roman gentile name; Usener cites the series Annius, Annaeus, Annauus, Annaus as a parallel to Accius … Accaus",
  },
  {
    head: "Annaus",
    pos: "proper noun",
    gloss: "Annaus, a Roman gentile name, a by-form in the series Annius, Annaeus, Annauus that Usener cites as a parallel to Accaus",
  },
  {
    head: "Aiadius",
    pos: "proper noun",
    gloss: "Aiadius, a Roman gentile name derived by Usener from the god Aius Locutius",
  },
  {
    head: "Feronius",
    pos: "proper noun",
    gloss: "Feronius, a Roman gentile name derived from the goddess Feronia",
  },
  {
    head: "Fisius",
    pos: "proper noun",
    gloss: "Fisius, a Roman gentile name derived from the god Fidius or Fisus (Semo Sancus Dius Fidius)",
  },
  {
    head: "Larcius",
    pos: "proper noun",
    gloss: "Larcius, a Roman gentile name derived by Usener from Lar",
  },
  {
    head: "Lartienus",
    pos: "proper noun",
    gloss: "Lartienus, a Roman gentile name derived by Usener from Lar",
  },
  {
    head: "Nerius",
    pos: "proper noun",
    gloss: "Nerius, a Roman gentile name derived from Nerio, the consort of Mars",
  },
  {
    head: "Opisius",
    pos: "proper noun",
    gloss: "Opisius, a Roman gentile name derived from the goddess Ops",
  },
  {
    head: "Terminia",
    pos: "proper noun",
    gloss: "Terminia, a Roman gentile name (feminine) derived from the god Terminus",
  },
  {
    head: "Vocullius",
    pos: "proper noun",
    gloss: "Vocullius, a Roman gentile name derived by Usener from the Sabine goddess Vacuna",
  },
  {
    head: "Vesonius",
    pos: "proper noun",
    gloss: "Vesonius, a Roman gentile name derived from the Italic goddess Vesuna",
  },
  {
    head: "Vestorius",
    pos: "proper noun",
    gloss: "Vestorius, a Roman gentile name derived from the goddess Vesta",
  },
  {
    head: "Siluanius",
    pos: "proper noun",
    gloss: "Silvanius (Usener’s spelling Siluanius), a Roman gentile name derived from the god Silvanus",
  },
  {
    head: "Alfenus",
    pos: "proper noun",
    gloss: "Alfenus, a Roman gentile name; Usener traces it, with Alfius, Alfidius and Alfenius, to elf-like beings, after Adalbert Kuhn’s comparison of the elves with the Vedic Ṛbhus",
  },
  {
    head: "Ṛbhu",
    pos: "proper noun",
    gloss: "Sanskrit: the Ṛbhus, the semi-divine artisans of the Rigveda, whom Adalbert Kuhn compared with the elves",
  },
  {
    head: "Tanagräer",
    pos: "proper noun",
    gloss: "a Tanagraean, a man of Tanagra in Boiotia",
  },
  // Usener §§21–22: Latin and other non-German words
  {
    head: "collectio",
    pos: "Latin noun",
    gloss: "Latin: a gathering, collection; in the Gallican liturgy the collect, the prayer of the congregation",
  },
  {
    head: "cenatio",
    pos: "Latin noun",
    gloss: "Latin: dining room",
  },
  {
    head: "caesa",
    pos: "Latin noun",
    gloss: "Late Latin: a cut, blow (Vegetius)",
  },
  {
    head: "subsessa",
    pos: "Latin noun",
    gloss: "Late Latin: an ambush (Vegetius)",
  },
  {
    head: "ascensio",
    pos: "Latin noun",
    gloss: "Latin: an ascent; in church Latin the Ascension of Christ",
  },
  {
    head: "suprad",
    pos: "Latin adverb",
    gloss: "Old Latin ablative form of supra, ‘above’",
  },
  {
    head: "ead",
    pos: "Latin adverb",
    gloss: "Old Latin ablative ead (classical ea), ‘by that way, there’",
  },
  {
    head: "senecta",
    pos: "Latin noun",
    gloss: "Latin: old age, an older popular word beside senectus",
  },
  {
    head: "serus",
    pos: "Latin adjective",
    gloss: "Latin: late, tardy; in Seneca’s ‘Pudor serus’, belated Shame",
  },
  {
    head: "Curae",
    pos: "Latin noun",
    gloss: "Latin: cares, anxieties (plural of cura), personified among the shades at the entrance of the underworld in Vergil’s Aeneid",
  },
  {
    head: "Bella",
    pos: "Latin noun",
    gloss: "Latin: wars (plural of bellum), personified among the shades of the underworld in Seneca’s Hercules",
  },
  {
    head: "prigione",
    pos: "Italian noun",
    gloss: "Italian: prison; in older Italian also ‘prisoner’, from Latin prehensio",
  },
  {
    head: "ausel",
    pos: "Latin noun",
    gloss: "Old Italic (Sabine) word for the sun, from which Festus derived the name of the Aurelii",
  },
  {
    head: "natio",
    pos: "Latin noun",
    gloss: "birth; in Varro’s time still the country word for the birth or litter of animals; later nation, people",
  },
  {
    head: "lupus",
    pos: "Latin noun",
    gloss: "wolf; from it, after Jacob Grimm, the name of the Ulpii",
  },
  {
    head: "uenatio",
    pos: "Latin noun",
    gloss: "hunting; also the game taken, the bag",
  },
  {
    head: "prehensio",
    pos: "Latin noun",
    gloss: "seizing, arrest; the source of Italian prigione ‘prisoner’",
  },
  {
    head: "vendita",
    pos: "Italian noun",
    gloss: "Italian: sale",
  },
  {
    head: "faustus",
    pos: "Latin adjective",
    gloss: "Latin: auspicious, lucky; fausta nomina, names of good omen (Tacitus, Histories 4, 53)",
  },
  {
    head: "collecta",
    pos: "Latin noun",
    gloss: "Latin: a collection, a contribution (so already in Cicero, for collectio); in the Roman liturgy, the collect, the congregational prayer",
  },
  {
    head: "mansio",
    pos: "Latin noun",
    gloss: "Latin: a staying; a place of staying, lodging, post-station (Greek σταθμός)",
  },
  {
    head: "defensa",
    pos: "Latin noun",
    gloss: "Late Latin: defence (Vegetius), a feminine participle used as a noun, whence French défense",
  },
  {
    head: "tonsio",
    pos: "Latin noun",
    gloss: "Latin: shearing; Usener derives Italian il tosone ‘fleece’ from it",
  },
  {
    head: "deductio",
    pos: "Latin noun",
    gloss: "Latin: a leading away or escorting; for it Cicero already uses deducta",
  },
  {
    head: "peccatum",
    pos: "Latin noun",
    gloss: "Latin: sin, fault; remissa peccatorum, the remission of sins (Cyprian)",
  },
  {
    head: "senectis",
    pos: "Latin adjective",
    gloss: "Latin: aged, old, ablative plural of the adjective senectus -a -um (membris senectis, Lucretius 3, 772)",
  },
  {
    head: "exstrad",
    pos: "Latin adverb",
    gloss: "Old Latin: outside, beyond (classical extra), an ablative form with final -d, as in the Senatus consultum de Bacchanalibus",
  },
  {
    head: "Morte",
    pos: "Italian noun",
    gloss: "Italian: death; Usener cites the Sicilian oath ‘santa Morte’, holy Death",
  },
  // Usener §§21–22: German words, abbreviations and scholars
  {
    head: "religionsgeschichtlich",
    pos: "adjective",
    gloss: "relating to the history of religion(s)",
  },
  {
    head: "Männername",
    pos: "noun",
    gloss: "man’s name, male personal name",
  },
  {
    head: "männl",
    pos: "abbreviation",
    gloss: "Abbreviation of männlich, ‘masculine’ (grammatical gender)",
  },
  {
    head: "erbgesessen",
    pos: "adjective",
    gloss: "long-established, settled on its land by inheritance (of a family)",
  },
  {
    head: "Deminutivform",
    pos: "noun",
    gloss: "diminutive form",
  },
  {
    head: "Orakelsitz",
    pos: "noun",
    gloss: "seat of an oracle",
  },
  {
    head: "Geschlechtsname",
    pos: "noun",
    gloss: "family or clan name (a Roman gentile name)",
  },
  {
    head: "Blitzstrahl",
    pos: "noun",
    gloss: "flash of lightning, thunderbolt",
  },
  {
    head: "Cultusgemeinde",
    pos: "noun",
    gloss: "cult community, the body of a god’s worshippers",
  },
  {
    head: "ital",
    pos: "abbreviation",
    gloss: "Abbreviation of italisch, ‘Italic’, as in ‘ital. Sabini Samnites’",
  },
  {
    head: "hochangesehen",
    pos: "adjective",
    gloss: "highly esteemed, of great repute",
  },
  {
    head: "Lys.",
    pos: "abbreviation",
    gloss: "Abbreviation of Lysandros, Plutarch’s Life of Lysander",
  },
  {
    head: "Hes",
    pos: "abbreviation",
    gloss: "Abbreviation of Hesiod (Hes. Werke: the Works and Days); in a gloss citation also of Hesychius",
  },
  {
    head: "Titelheldin",
    pos: "noun",
    gloss: "title heroine, the heroine who gives a play its name",
  },
  {
    head: "Krafterhalter",
    pos: "noun",
    gloss: "preserver of strength, Usener’s rendering of the god behind the name Sosthenes",
  },
  {
    head: "Menschenname",
    pos: "noun",
    gloss: "human name, name of a person",
  },
  {
    head: "Familiencultus",
    pos: "noun",
    gloss: "family cult, the worship of gods within a family",
  },
  {
    head: "Namenliste",
    pos: "noun",
    gloss: "list of names",
  },
  {
    head: "Mythograph",
    pos: "noun",
    gloss: "mythographer, ancient compiler of myths",
  },
  {
    head: "Schlachtopfer",
    pos: "noun",
    gloss: "sacrificial victim, slaughtered offering",
  },
  {
    head: "Haarlocke",
    pos: "noun",
    gloss: "lock of hair",
  },
  {
    head: "Jahressegen",
    pos: "noun",
    gloss: "the year’s blessing, a year of plenty",
  },
  {
    head: "Freiheitstaumel",
    pos: "noun",
    gloss: "intoxication of freedom",
  },
  {
    head: "Corrector",
    pos: "noun",
    gloss: "corrector, one who emends a text",
  },
  {
    head: "Satyrdrama",
    pos: "noun",
    gloss: "satyr play",
  },
  {
    head: "Bildungsform",
    pos: "noun",
    gloss: "formation, type of (word) formation",
  },
  {
    head: "Eingangsgebet",
    pos: "noun",
    gloss: "opening prayer of a service (introit)",
  },
  {
    head: "Scheucher",
    pos: "noun",
    gloss: "scarer, one who puts to flight; Usener’s rendering of Phobos as a personal being",
  },
  {
    head: "Rossegott",
    pos: "noun",
    gloss: "horse god; Usener’s term for Poseidon Hippios",
  },
  {
    head: "mithridatisch",
    pos: "adjective",
    gloss: "Mithridatic, of the age of Mithridates VI Eupator of Pontos",
  },
  {
    head: "glückverheissend",
    pos: "adjective",
    gloss: "auspicious, of good omen",
  },
  {
    head: "Asklepiadengeschlecht",
    pos: "noun",
    gloss: "the family of the Asklepiads; that of Stageira, from which Aristotle came, traced itself to Machaon",
  },
  {
    head: "letzlich",
    pos: "adverb",
    gloss: "ultimately, in the end (older form of letztlich)",
  },
  {
    head: "Rosseschirrer",
    pos: "noun",
    gloss: "harnesser of horses, Usener’s rendering of the god name Hipparmos",
  },
  {
    head: "stadtrömisch",
    pos: "adjective",
    gloss: "of the city of Rome",
  },
  {
    head: "Rossmensch",
    pos: "noun",
    gloss: "horse-man, a being half man and half horse (a centaur), Usener’s term for the Samnite Mares",
  },
  {
    head: "Trephoniosdienst",
    pos: "noun",
    gloss: "the cult of Trephonios (Trophonios) at Lebadeia",
  },
  {
    head: "Werwolfsage",
    pos: "noun",
    gloss: "werewolf legend",
  },
  {
    head: "Volksname",
    pos: "noun",
    gloss: "name of a people, ethnic name",
  },
  {
    head: "Heilungswunder",
    pos: "noun",
    gloss: "miracle of healing",
  },
  {
    head: "Namenverbindung",
    pos: "noun",
    gloss: "combination of names, here a personal name with the father’s name",
  },
  {
    head: "Durchforschung",
    pos: "noun",
    gloss: "thorough investigation, exploration",
  },
  {
    head: "Entscheidungstag",
    pos: "noun",
    gloss: "day of decision, the day of the decisive battle (here Arbela)",
  },
  {
    head: "Schreckbild",
    pos: "noun",
    gloss: "terrifying apparition, phantom of terror",
  },
  {
    head: "Hautgeld",
    pos: "noun",
    gloss: "hide money: the proceeds from the sale of the skins of sacrificial victims (Greek dermatikon)",
  },
  {
    head: "Überrederin",
    pos: "noun",
    gloss: "persuader (female), Usener’s rendering of Peitho",
  },
  {
    head: "Parze",
    pos: "noun",
    gloss: "Parca, one of the Fates (Moirai); here Lachesis",
  },
  {
    head: "Wender",
    pos: "noun",
    gloss: "turner, that which turns, Usener’s literal sense of Greek tropos ‘oar-thong’",
  },
  {
    head: "Verbaladjectiv",
    pos: "noun",
    gloss: "verbal adjective (as Greek forms in -tos)",
  },
  {
    head: "Speisezimmer",
    pos: "noun",
    gloss: "dining room (rendering Latin cenatio)",
  },
  {
    head: "Participialstamm",
    pos: "noun",
    gloss: "participial stem",
  },
  {
    head: "Sündenvergebung",
    pos: "noun",
    gloss: "forgiveness of sins",
  },
  {
    head: "Gemeindegebet",
    pos: "noun",
    gloss: "congregational prayer (Latin collecta, collectio)",
  },
  {
    head: "Stellbauer",
    pos: "noun",
    gloss: "trap cage, a set trap for catching birds (Bauer ‘cage’), Usener’s rendering of Greek pēktē",
  },
  {
    head: "Adverbialbildung",
    pos: "noun",
    gloss: "adverbial formation",
  },
  {
    head: "Eleerkönig",
    pos: "noun",
    gloss: "king of the Eleans (here Polyxenos)",
  },
  {
    head: "capitolinisch",
    pos: "adjective",
    gloss: "Capitoline, of the Capitol at Rome (here the temple of Iuppiter rebuilt from AD 70)",
  },
  {
    head: "neronisch",
    pos: "adjective",
    gloss: "Neronian, of the time of Nero",
  },
  {
    head: "neutr",
    pos: "abbreviation",
    gloss: "neutr.: neuter (neutrum)",
  },
  {
    head: "LeBas",
    pos: "abbreviation",
    gloss: "LeBas-Wadd.: Le Bas and Waddington, Voyage archéologique en Grèce et en Asie Mineure, inscriptions",
  },
  {
    head: "Thukyd",
    pos: "abbreviation",
    gloss: "Thukyd.: Thukydides (Thucydides), the Athenian historian",
  },
  {
    head: "Dittenb",
    pos: "abbreviation",
    gloss: "Dittenb.: Wilhelm Dittenberger, Sylloge inscriptionum Graecarum",
  },
  {
    head: "Monn",
    pos: "abbreviation",
    gloss: "Monn. gr.: Imhoof-Blumer, Monnaies grecques",
  },
  {
    head: "Lucr",
    pos: "abbreviation",
    gloss: "Lucr.: Lucretius, Roman poet, author of De rerum natura",
  },
  {
    head: "Perrot",
    pos: "proper noun",
    gloss: "Georges Perrot, French archaeologist, cited for the Exploration archéologique de la Galatie et de la Bithynie",
  },
  {
    head: "GHermann",
    pos: "proper noun",
    gloss: "G. Hermann: Gottfried Hermann, classical philologist, who showed an adjectival use of Greek harmonia",
  },
  {
    head: "AKuhn",
    pos: "proper noun",
    gloss: "A. Kuhn: Adalbert Kuhn, comparative mythologist, who connected the elves with the Vedic Ṛbhus (Zeitschr. f. vergl. Sprachf. 4, 109 f.)",
  },
  {
    head: "Familiengott",
    pos: "noun",
    gloss: "family god, the god of a family or clan",
  },
  {
    head: "Ableitungssuffix",
    pos: "noun",
    gloss: "derivational suffix",
  },
  {
    head: "Messenierin",
    pos: "noun",
    gloss: "a Messenian woman, a woman of Messenia",
  },
  {
    head: "Väterglaube",
    pos: "noun",
    gloss: "the faith of the fathers, ancestral religion",
  },
  {
    head: "Myste",
    pos: "noun",
    gloss: "mystes, an initiate of the mysteries",
  },
  {
    head: "Völkerstamm",
    pos: "noun",
    gloss: "tribe, ethnic stock, branch of a people",
  },
  {
    head: "Rennfest",
    pos: "noun",
    gloss: "festival with races, especially horse races",
  },
  {
    head: "Anschauungsform",
    pos: "noun",
    gloss: "form of conception, a form under which something is envisaged; in Usener, a form under which a god is conceived (Agesilaos, Lysandros and Polyxenos as forms of Hades)",
  },
  {
    head: "heranholen",
    pos: "verb",
    gloss: "to fetch, bring up, call in",
  },
  {
    head: "Verpachtung",
    pos: "noun",
    gloss: "leasing out, letting on lease (here of priesthoods)",
  },
  {
    head: "mutherzig",
    pos: "adjective",
    gloss: "courageous, stout-hearted",
  },
  {
    head: "Kopfende",
    pos: "noun",
    gloss: "head end (of a bed)",
  },
  {
    head: "Ehrendecret",
    pos: "noun",
    gloss: "honorary decree (Usener’s spelling of Ehrendekret)",
  },
  {
    head: "Ursprünglichkeit",
    pos: "noun",
    gloss: "originality in the sense of being original or primary, primordial character",
  },
  {
    head: "Freiheitsgöttin",
    pos: "noun",
    gloss: "goddess of freedom",
  },
  {
    head: "Geburtsgöttin",
    pos: "noun",
    gloss: "goddess of birth",
  },
  {
    head: "Sacramentarium",
    pos: "noun",
    gloss: "sacramentary, a liturgical book of the prayers said by the priest at Mass",
  },
  {
    head: "gallicanisch",
    pos: "adjective",
    gloss: "Gallican, of the old church of Gaul and its liturgy",
  },
  {
    head: "Vogelfang",
    pos: "noun",
    gloss: "bird-catching, fowling",
  },
  {
    head: "Inschr.",
    pos: "abbreviation",
    gloss: "Inschriften, inscriptions: Inschr. von Perg. = Die Inschriften von Pergamon (ed. Max Fränkel, Altertümer von Pergamon VIII)",
  },
  {
    head: "Syll",
    pos: "abbreviation",
    gloss: "Sylloge: Dittenb. Syll. = Wilhelm Dittenberger, Sylloge inscriptionum Graecarum",
  },
  {
    head: "Wadd",
    pos: "abbreviation",
    gloss: "Waddington: LeBas-Wadd. = Philippe Le Bas and William Henry Waddington, Voyage archéologique en Grèce et en Asie Mineure, inscriptions",
  },
  {
    head: "Expl",
    pos: "abbreviation",
    gloss: "Exploration: Perrot Expl. arch. de Galatie = Georges Perrot (with Guillaume and Delbet), Exploration archéologique de la Galatie et de la Bithynie",
  },
  {
    head: "unterit",
    pos: "abbreviation",
    gloss: "unteritalisch, of southern Italy: Mommsen unterit. dial. = Theodor Mommsen, Die unteritalischen Dialekte (1850)",
  },
  {
    head: "osk",
    pos: "abbreviation",
    gloss: "oskisch, Oscan",
  },
  // Droysen's Geschichte der Diadochen: the persons, places and terms of the settlement at Babylon (323 BC)
  {
    head: "Barsine",
    pos: "proper noun",
    gloss: "Barsine, daughter of Artabazus and widow of Memnon of Rhodes, mother of Alexander’s son Heracles; she lived with him at Pergamon",
  },
  {
    head: "Prostates",
    pos: "noun",
    gloss: "prostates (προστάτης), ‘guardian, protector’: the office over the kingship given to Craterus at Babylon in 323 BC, beside the regency of Perdiccas",
  },
  {
    head: "Prostasie",
    pos: "noun",
    gloss: "prostasia (προστασία), the guardianship of the kingship: Craterus’ office in the settlement of Babylon",
  },
  {
    head: "Hyparchie",
    pos: "noun",
    gloss: "hyparchy, the office of a hyparch: in 323 BC Meleager’s place as Perdiccas’ deputy",
  },
  {
    head: "Argyraspiden",
    pos: "proper noun",
    gloss: "the Argyraspids (‘silver shields’), the veteran hypaspists of Alexander’s army, a corps that later swayed the Macedonian army",
  },
  {
    head: "Lustration",
    pos: "noun",
    gloss: "lustration, the ritual purification of an army: at Babylon in 323 BC the army passed between the halves of a sacrificed dog, after which Perdiccas had Meleager’s followers seized",
  },
  {
    head: "Edelschaar",
    pos: "noun",
    gloss: "Droysen’s ‘noble band’: the corps of young Macedonian nobles about the king, which Seleucus led and, from 323 BC, Cassander",
  },
  {
    head: "Anciennetät",
    pos: "noun",
    gloss: "seniority (French ancienneté): rank by length of service",
  },
  {
    head: "Insignie",
    pos: "noun",
    gloss: "insigne, mostly plural Insignien: the emblems of royal power (seal ring, diadem, robe, throne)",
  },
  {
    head: "Geheimschreiber",
    pos: "noun",
    gloss: "private secretary; Eumenes’ office as Alexander’s chief secretary",
  },
  {
    head: "Verweser",
    pos: "noun",
    gloss: "administrator, regent: one who governs in another’s name",
  },
  {
    head: "Vezir",
    pos: "noun",
    gloss: "vizier, the chief minister of an Eastern ruler; Droysen’s comparison for the chiliarch",
  },
  {
    head: "Majordomus",
    pos: "noun",
    gloss: "major-domo, mayor of the palace: the steward who rules in a weak king’s name; Droysen’s comparison for Perdiccas as chiliarch",
  },
  {
    head: "Lochos",
    pos: "noun",
    gloss: "lochos (λόχος), a file or company of the Macedonian phalanx",
  },
  {
    head: "Rottenführer",
    pos: "noun",
    gloss: "file-leader, the front man of a file (Rotte) of the phalanx",
  },
  {
    head: "Rottirung",
    pos: "noun",
    gloss: "a banding together, a riotous gathering (from sich rottiren, to form a mob)",
  },
  {
    head: "Höchstcommandirende",
    pos: "noun",
    gloss: "commander-in-chief; plural, the highest commanding officers",
  },
  {
    head: "ritterschaftlich",
    pos: "adjective",
    gloss: "of the cavalry, Droysen’s Ritterschaft: belonging to the Macedonian noble horse",
  },
  {
    head: "Niedermetzelung",
    pos: "noun",
    gloss: "massacre, slaughter",
  },
  {
    head: "Euphratflotte",
    pos: "noun",
    gloss: "the Euphrates fleet, which Alexander built at Babylon for the voyage round Arabia",
  },
  {
    head: "Westbassin",
    pos: "noun",
    gloss: "western basin (of the Mediterranean)",
  },
  {
    head: "Umschiffung",
    pos: "noun",
    gloss: "circumnavigation, the voyage round a coast",
  },
  {
    head: "Schiffsrüstung",
    pos: "noun",
    gloss: "the fitting out of ships, naval armament",
  },
  {
    head: "Schiffsführer",
    pos: "noun",
    gloss: "ship’s master, pilot",
  },
  {
    head: "Umrandung",
    pos: "noun",
    gloss: "border; of a sea, its surrounding coasts",
  },
  {
    head: "hellenisiren",
    pos: "verb",
    gloss: "to Hellenise, to make Greek in language and culture (modern hellenisieren)",
  },
  {
    head: "Hellenisirung",
    pos: "noun",
    gloss: "Hellenisation, the spread of Greek language and culture (modern Hellenisierung)",
  },
  {
    head: "Wehklage",
    pos: "noun",
    gloss: "lamentation, wailing",
  },
  {
    head: "Trauerkunde",
    pos: "noun",
    gloss: "news of a death, tidings of mourning",
  },
  {
    head: "Rathlosigkeit",
    pos: "noun",
    gloss: "helplessness, perplexity (modern Ratlosigkeit)",
  },
  {
    head: "Surrogat",
    pos: "noun",
    gloss: "substitute, makeshift",
  },
  {
    head: "untersiegeln",
    pos: "verb",
    gloss: "to seal, to set one’s seal to (a document)",
  },
  {
    head: "Baktrianerin",
    pos: "noun",
    gloss: "a Bactrian woman: Roxane",
  },
  {
    head: "Satrapenwechsel",
    pos: "noun",
    gloss: "change of satraps, the reassignment of satrapies",
  },
  {
    head: "Reichsgewalt",
    pos: "noun",
    gloss: "the power of the empire, the imperial authority",
  },
  {
    head: "Reichsbehörde",
    pos: "noun",
    gloss: "an authority of the empire as a whole, as against a satrapy",
  },
  {
    head: "Hofordnung",
    pos: "noun",
    gloss: "court order: the ranks and offices of the royal court",
  },
  {
    head: "Mitylenaier",
    pos: "noun",
    gloss: "a Mytilenaean, a man of Mytilene on Lesbos",
  },
  {
    head: "Pasas",
    pos: "proper noun",
    gloss: "Pasas, a Thessalian, sent with Amissus and Perilaus to the cavalry outside Babylon to make peace (323 BC)",
  },
  {
    head: "Amissos",
    pos: "proper noun",
    gloss: "Amissus, an Arcadian, sent with Pasas and Perilaus to the cavalry outside Babylon to make peace (323 BC)",
  },
  {
    head: "Perilaos",
    pos: "proper noun",
    gloss: "Perilaus, Macedonian sent from the infantry to the cavalry outside Babylon to negotiate (323 BC)",
  },
  {
    head: "Larichos",
    pos: "proper noun",
    gloss: "Larichus of Amphipolis, father of Laomedon and Erigyius",
  },
  {
    head: "Demarchos",
    pos: "proper noun",
    gloss: "Demarchus, Macedonian who held Hellespontine Phrygia after Calas, until 323 BC",
  },
  {
    head: "Agenor",
    pos: "proper noun",
    gloss: "Agenor, Macedonian, father of Peithon, satrap of the lower Indus",
  },
  {
    head: "Krateuas",
    pos: "proper noun",
    gloss: "Crateuas, Macedonian, father of Peithon the Bodyguard, satrap of Media from 323 BC; also Cassander’s general Crateuas, defeated by Aristonus and besieged in a city of Bisaltia (316 BC)",
  },
  {
    head: "Elymiot",
    pos: "noun",
    gloss: "an Elimiot, a man of Elimea (Elimiotis), the canton of Upper Macedonia on the upper Haliacmon",
  },
  {
    head: "Larandier",
    pos: "proper noun",
    gloss: "the Larandians, the people of Laranda on the edge of Isauria, in southern Asia Minor",
  },
  {
    head: "Paphlagonen",
    pos: "proper noun",
    gloss: "the Paphlagonians, the people of Paphlagonia on the Black Sea coast of Asia Minor",
  },
  {
    head: "Pontus",
    pos: "proper noun",
    gloss: "the Pontus, the Black Sea (Pontus Euxinus) and the lands on its shore",
  },
  {
    head: "Trapezunt",
    pos: "proper noun",
    gloss: "Trapezus (Trebizond), Greek city on the south-eastern coast of the Black Sea, the eastern limit of Eumenes’ satrapy",
  },
  {
    head: "Tartessos",
    pos: "proper noun",
    gloss: "Tartessus, the ancient trading land at the mouth of the Guadalquivir in south-western Spain, for the Greeks the far west",
  },
  {
    head: "Lixos",
    pos: "proper noun",
    gloss: "Lixus, Phoenician trading town on the Atlantic coast of Mauretania (near Larache in Morocco)",
  },
  {
    head: "Kleinmedien",
    pos: "proper noun",
    gloss: "Lesser Media, the north-western part of Media left to Atropates in 323 BC (Media Atropatene)",
  },
  {
    head: "Großmedien",
    pos: "proper noun",
    gloss: "Greater Media, the main part of Media with Ecbatana, given to Peithon son of Crateuas in 323 BC",
  },
  {
    head: "Atropatene",
    pos: "proper noun",
    gloss: "Atropatene (Media Atropatene), north-western Media, named after its satrap Atropates (modern Azerbaijan)",
  },
  {
    head: "Susiana",
    pos: "proper noun",
    gloss: "Susiana, the satrapy of Susa (Elam), the lowland of Khuzestan",
  },
  {
    head: "Tauropolos",
    pos: "proper noun",
    gloss: "Tauropolos, epithet of Artemis as worshipped at Amphipolis",
  },
  {
    head: "Kyrrhos",
    pos: "proper noun",
    gloss: "Cyrrhus, Macedonian town west of Pella, with a temple of Athena",
  },
  {
    head: "Delphoi",
    pos: "proper noun",
    gloss: "Delphi (Droysen’s Greek form), the oracle of Apollo in Phocis",
  },
  // Droysen, Geschichte der Diadochen, chapter 2: the Lamian War
  {
    head: "Heimath",
    pos: "noun",
    gloss: "home, native land (the older spelling of Heimat)",
  },
  {
    head: "Antiphilos",
    pos: "proper noun",
    gloss: "Antiphilus, Athenian general who succeeded Leosthenes in command of the Greek army in the Lamian War and defeated Leonnatus (322 BC)",
  },
  {
    head: "Philon",
    pos: "proper noun",
    gloss: "Philon, an Aenianian, elected leader of the Greek settlers who rose in Upper Asia after Alexander’s death (323 BC)",
  },
  {
    head: "Lipodoros",
    pos: "proper noun",
    gloss: "Lipodorus, an officer of the Greek settlers in Upper Asia whom Peithon won over to betray them (323 BC)",
  },
  {
    head: "Hipparchos",
    pos: "proper noun",
    gloss: "Hipparchus, son of Asclepiades, who brought the news of Alexander’s death to Athens (323 BC)",
  },
  {
    head: "Asklepiades",
    pos: "proper noun",
    gloss: "Asclepiades, father of the Hipparchus who brought the news of Alexander’s death to Athens",
  },
  {
    head: "Kallimedon",
    pos: "proper noun",
    gloss: "Callimedon, called the Crab, pro-Macedonian Athenian orator, banished in 323 BC",
  },
  {
    head: "Polyeuktos",
    pos: "proper noun",
    gloss: "Polyeuctus of Sphettus, Athenian orator of the anti-Macedonian party, Demosthenes’ ally",
  },
  {
    head: "Sphettier",
    pos: "proper noun",
    gloss: "a man of Sphettus, an Attic deme",
  },
  {
    head: "Paianier",
    pos: "proper noun",
    gloss: "a man of Paeania, the Attic deme of Demosthenes and his cousin Demon",
  },
  {
    head: "Karystier",
    pos: "proper noun",
    gloss: "a man of Carystus, the town in southern Euboea; plural, the Carystians",
  },
  {
    head: "Areopagit",
    pos: "proper noun",
    gloss: "an Areopagite, a member of the Areopagus, the Athenian council of former archons",
  },
  {
    head: "Xenokrates",
    pos: "proper noun",
    gloss: "Xenocrates of Chalcedon (396–314 BC), head of Plato’s Academy, one of the Athenian envoys to Antipater in 322 BC",
  },
  {
    head: "Sippas",
    pos: "proper noun",
    gloss: "Sippas, the strategus whom Antipater left in Macedonia when he marched against the Greeks (323 BC)",
  },
  {
    head: "Aryptaios",
    pos: "proper noun",
    gloss: "Aryptaeus, leader of the Molossians, who joined the Greeks in the Lamian War and then went over to the Macedonians",
  },
  {
    head: "Phthia",
    pos: "proper noun",
    gloss: "Phthia, daughter of Menon of Pharsalus, wife of King Aeacides of Epirus and mother of Pyrrhus",
  },
  {
    head: "Euetion",
    pos: "proper noun",
    gloss: "Euetion, the Athenian admiral whom Cleitus defeated in the Lamian War (322 BC)",
  },
  {
    head: "Mikion",
    pos: "proper noun",
    gloss: "Micion, Macedonian commander whose landing at Rhamnus in Attica Phocion beat off (322 BC)",
  },
  {
    head: "Metrobios",
    pos: "proper noun",
    gloss: "Metrobius, commander of Athenian ships sent out in the Lamian War",
  },
  {
    head: "Eukrates",
    pos: "proper noun",
    gloss: "Eucrates, Athenian orator of the anti-Macedonian party, put to death with Hyperides (322 BC)",
  },
  {
    head: "Phila",
    pos: "proper noun",
    gloss: "Phila, Antipater’s eldest daughter, married to Craterus (322 BC) and later to Demetrius Poliorcetes",
  },
  {
    head: "Aiakos",
    pos: "proper noun",
    gloss: "Aeacus, mythical king of Aegina, son of Zeus, with a sanctuary on the island",
  },
  {
    head: "Kreon",
    pos: "proper noun",
    gloss: "Creon, the ruler of Thebes in Sophocles’ Antigone, who forbade the burial of Polynices",
  },
  {
    head: "Jakchos",
    pos: "proper noun",
    gloss: "Iacchus, the god of the Eleusinian procession; his day, 20 Boedromion, was the sixth of the Great Mysteries",
  },
  {
    head: "Phalara",
    pos: "proper noun",
    gloss: "Phalara, the harbour of Lamia on the Malian Gulf",
  },
  {
    head: "Spercheios",
    pos: "proper noun",
    gloss: "the Spercheius, the river of the Malian plain below Lamia",
  },
  {
    head: "Kranon",
    pos: "proper noun",
    gloss: "Crannon (Kranon), town of Thessaly south-west of Larissa, where Antipater and Craterus defeated the Greeks in 322 BC",
  },
  {
    head: "Oiniadai",
    pos: "proper noun",
    gloss: "Oeniadae, town of Acarnania at the mouth of the Achelous, taken by the Aetolians",
  },
  {
    head: "Rhamnus",
    pos: "proper noun",
    gloss: "Rhamnus, Attic deme and fortress on the north-east coast of Attica",
  },
  {
    head: "Pagasai",
    pos: "proper noun",
    gloss: "Pagasae, port of Thessaly on the Pagasaean Gulf",
  },
  {
    head: "Kithaironpass",
    pos: "proper noun",
    gloss: "the pass over Mount Cithaeron, between Attica and Boeotia",
  },
  {
    head: "Pelinnaion",
    pos: "proper noun",
    gloss: "Pelinnaeum, town of Histiaeotis in Thessaly, enlarged by Philip II",
  },
  {
    head: "Alyzia",
    pos: "proper noun",
    gloss: "Alyzia, town of Acarnania on the Ionian Sea",
  },
  {
    head: "Troizen",
    pos: "proper noun",
    gloss: "Troezen, city of the Argolid across the Saronic Gulf from Athens",
  },
  {
    head: "Meliteia",
    pos: "proper noun",
    gloss: "Meliteia, town on the northern slope of Mount Othrys in Achaea Phthiotis",
  },
  {
    head: "Echinos",
    pos: "proper noun",
    gloss: "Echinus, harbour town on the Malian Gulf east of Lamia",
  },
  {
    head: "Paralia",
    pos: "proper noun",
    gloss: "Paralia, the coastal district of Attica",
  },
  {
    head: "Aphetai",
    pos: "proper noun",
    gloss: "Aphetae, harbour at the entrance of the Pagasaean Gulf",
  },
  {
    head: "Pharsalos",
    pos: "proper noun",
    gloss: "Pharsalus, city of Thessaly",
  },
  {
    head: "Thurioi",
    pos: "proper noun",
    gloss: "Thurii, Athenian colony in southern Italy",
  },
  {
    head: "Kleonai",
    pos: "proper noun",
    gloss: "Cleonae, town of the Argolid between Argos and Corinth",
  },
  {
    head: "Akarnane",
    pos: "proper noun",
    gloss: "an Acarnanian, of Acarnania in western Greece; plural Akarnanen, the Acarnanians",
  },
  {
    head: "Aitolier",
    pos: "proper noun",
    gloss: "an Aetolian (Droysen also writes Aitoler)",
  },
  {
    head: "Boiotier",
    pos: "proper noun",
    gloss: "a Boeotian (Droysen also writes Boioter)",
  },
  {
    head: "Oitaier",
    pos: "proper noun, plural",
    gloss: "the Oetaeans, the people of Mount Oeta",
  },
  {
    head: "Doloper",
    pos: "proper noun, plural",
    gloss: "the Dolopians, mountain people of south-west Thessaly",
  },
  {
    head: "Odrysenfürst",
    pos: "noun",
    gloss: "prince of the Odrysians, the Thracian people whose kingdom lay on the Hebrus; here Seuthes",
  },
  {
    head: "phtiotisch",
    pos: "adjective",
    gloss: "Phthiotic, of Achaea Phthiotis in southern Thessaly; das phtiotische Theben, Phthiotic Thebes",
  },
  {
    head: "keraunisch",
    pos: "adjective",
    gloss: "Ceraunian: die keraunischen Berge, the Ceraunian mountains on the coast of Epirus",
  },
  {
    head: "dodonaiisch",
    pos: "adjective",
    gloss: "of Dodona, the oracle of Zeus in Epirus",
  },
  {
    head: "echinadisch",
    pos: "adjective",
    gloss: "of the Echinades, the islands off the mouth of the Achelous",
  },
  {
    head: "lichadisch",
    pos: "adjective",
    gloss: "of the Lichades, the islets off the north-western cape of Euboea",
  },
  {
    head: "antimakedonisch",
    pos: "adjective",
    gloss: "anti-Macedonian",
  },
  {
    head: "Paranomie",
    pos: "noun",
    gloss: "paranomia, an unlawful proposal; at Athens the indictment (γραφὴ παρανόμων) of a speaker for an unlawful decree",
  },
  {
    head: "Ekklesie",
    pos: "noun",
    gloss: "the ecclesia, the citizens’ assembly of Athens",
  },
  {
    head: "Atimie",
    pos: "noun",
    gloss: "atimia, loss of civic rights at Athens, disfranchisement",
  },
  {
    head: "Pentere",
    pos: "noun",
    gloss: "a quinquereme, a warship with five files of oarsmen",
  },
  {
    head: "Leiturgie",
    pos: "noun",
    gloss: "a liturgy, a public service at Athens paid for by a wealthy citizen",
  },
  {
    head: "Choregie",
    pos: "noun",
    gloss: "the choregia, the liturgy of equipping and training a chorus for a festival",
  },
  {
    head: "Kleruch",
    pos: "noun",
    gloss: "a cleruch, an Athenian citizen settled on land abroad who kept his citizenship",
  },
  {
    head: "Metoike",
    pos: "noun",
    gloss: "a metic, a resident alien at Athens",
  },
  {
    head: "Epimelet",
    pos: "noun",
    gloss: "an epimeletes, overseer or administrator",
  },
  {
    head: "Daduche",
    pos: "noun",
    gloss: "the daduchus, the torch-bearer, a priest of the Eleusinian Mysteries",
  },
  {
    head: "Hierophant",
    pos: "noun",
    gloss: "the hierophant, the chief priest of the Eleusinian Mysteries",
  },
  {
    head: "Seeurkunde",
    pos: "noun",
    gloss: "naval record; die Seeurkunden, the inventories of the Athenian dockyards, edited by Boeckh",
  },
  {
    head: "Satrapenwirthschaft",
    pos: "noun",
    gloss: "the rule of the satraps, government by satraps",
  },
  {
    head: "Militärcolonie",
    pos: "noun",
    gloss: "military colony",
  },
  {
    head: "Souverainetät",
    pos: "noun",
    gloss: "sovereignty",
  },
  {
    head: "Insubordination",
    pos: "noun",
    gloss: "insubordination",
  },
  {
    head: "Insurrection",
    pos: "noun",
    gloss: "insurrection, rising",
  },
  {
    head: "Schatzung",
    pos: "noun",
    gloss: "assessment, the valuation of property for taxation",
  },
  {
    head: "Kriegsdecret",
    pos: "noun",
    gloss: "decree of war",
  },
  {
    head: "contumaciam",
    pos: "Latin phrase",
    gloss: "in contumaciam (Latin): by default, in the defendant’s absence",
  },
  // Droysen, Geschichte der Diadochen, chapter 3: Perdiccas
  {
    head: "Kynane",
    pos: "proper noun",
    gloss: "Cynane, Philip II’s daughter by the Illyrian Audata, widow of Amyntas son of Perdiccas III; killed by Alcetas (322 BC)",
  },
  {
    head: "Adea",
    pos: "proper noun",
    gloss: "Adea, Cynane’s daughter, later called Eurydice, married to Philip Arrhidaeus (321 BC)",
  },
  {
    head: "Mnasikles",
    pos: "proper noun",
    gloss: "Mnasicles, a Cretan captain of Thibron’s mercenaries, who went over to the Cyrenaeans (322 BC)",
  },
  {
    head: "Epikydes",
    pos: "proper noun",
    gloss: "Epicydes of Olynthus, officer of Ophellas in the conquest of Cyrenaica (322 BC)",
  },
  {
    head: "Pigres",
    pos: "proper noun",
    gloss: "Pigres, a commander in Cappadocia whom Eumenes named as Neoptolemus’ ally (321 BC)",
  },
  {
    head: "Polykles",
    pos: "proper noun",
    gloss: "Polycles, Macedonian general defeated and killed by the Aetolians near Amphissa (321 BC)",
  },
  {
    head: "Phoinix",
    pos: "proper noun",
    gloss: "Phoenix of Tenedos, Eumenes’ cavalry commander against Craterus (321 BC)",
  },
  {
    head: "Tenedier",
    pos: "proper noun",
    gloss: "a man of Tenedos, the island off the Troad",
  },
  {
    head: "Kyrenaier",
    pos: "proper noun",
    gloss: "a Cyrenaean, a citizen of Cyrene; plural, the Cyrenaeans",
  },
  {
    head: "Barka",
    pos: "proper noun",
    gloss: "Barca, Greek city of Cyrenaica west of Cyrene",
  },
  {
    head: "Barkaier",
    pos: "proper noun",
    gloss: "a man of Barca in Cyrenaica; plural, the Barcaeans",
  },
  {
    head: "Euesperia",
    pos: "proper noun",
    gloss: "Euesperides (Hesperides), the westernmost Greek city of Cyrenaica, later Berenice (Benghazi)",
  },
  {
    head: "Euesperit",
    pos: "proper noun",
    gloss: "a man of Euesperides in Cyrenaica; plural, the Euesperites",
  },
  {
    head: "Taucheira",
    pos: "proper noun",
    gloss: "Taucheira, Greek town on the coast of Cyrenaica, later Arsinoe",
  },
  {
    head: "Taucheirit",
    pos: "proper noun",
    gloss: "a man of Taucheira in Cyrenaica; plural, the Taucheirites",
  },
  {
    head: "Laranda",
    pos: "proper noun",
    gloss: "Laranda (Karaman), town of Lycaonia, on the border of Isauria, taken by Perdiccas (322 BC)",
  },
  {
    head: "Isaura",
    pos: "proper noun",
    gloss: "Isaura, the mountain town of Isauria, whose people burned themselves with it rather than surrender to Perdiccas (322 BC)",
  },
  {
    head: "Telmissos",
    pos: "proper noun",
    gloss: "Telmissus (Telmessus), the Lycian town known for its seers",
  },
  {
    head: "Kappadoker",
    pos: "proper noun",
    gloss: "a Cappadocian; plural, the Cappadocians",
  },
  {
    head: "Odryserfürst",
    pos: "noun",
    gloss: "prince of the Odrysians, the Thracian people whose kingdom lay on the Hebrus; here Seuthes",
  },
  {
    head: "Agrianerfürst",
    pos: "noun",
    gloss: "prince of the Agrianians, the Paeonian mountain people on the upper Strymon; here Langarus",
  },
  {
    head: "pelusisch",
    pos: "adjective",
    gloss: "Pelusiac, of Pelusium; der pelusische Arm, the easternmost arm of the Nile",
  },
  {
    head: "paphlagonisch",
    pos: "adjective",
    gloss: "Paphlagonian, of Paphlagonia on the Black Sea coast of Asia Minor",
  },
  {
    head: "kleinphrygisch",
    pos: "adjective",
    gloss: "of Lesser (Hellespontine) Phrygia",
  },
  {
    head: "lamisch",
    pos: "adjective",
    gloss: "Lamian: der lamische Krieg, the Lamian War (323–322 BC)",
  },
  {
    head: "Sarissa",
    pos: "noun",
    gloss: "the sarissa, the long pike of the Macedonian phalanx",
  },
  {
    head: "Beizeichen",
    pos: "noun",
    gloss: "adjunct symbol, a small secondary device on a coin (a mint mark or a ruler’s badge)",
  },
  {
    head: "Cantonirung",
    pos: "noun",
    gloss: "cantonment, quartering of troops",
  },
  // Droysen, Geschichte der Diadochen, chapter 4: Triparadeisus to Antipater's death
  {
    head: "Amphimachos",
    pos: "proper noun",
    gloss: "Amphimachus, made satrap of Mesopotamia and Arbelitis at Triparadeisus (321 BC); called the king’s brother",
  },
  {
    head: "Stasandros",
    pos: "proper noun",
    gloss: "Stasander of Cyprus, made satrap of Areia and Drangiana at Triparadeisus (321 BC)",
  },
  {
    head: "Arbelitis",
    pos: "proper noun",
    gloss: "Arbelitis, the district of Arbela east of the Tigris",
  },
  {
    head: "Dokimos",
    pos: "proper noun",
    gloss: "Docimus, Perdiccan general, captured with Attalus and Polemon by Antigonus in Pisidia (320 BC)",
  },
  {
    head: "Aristodemos",
    pos: "proper noun",
    gloss: "Aristodemus of Miletus, Antigonus’ friend and agent, who brought him the news of Antipater’s death",
  },
  {
    head: "Menyllos",
    pos: "proper noun",
    gloss: "Menyllus, commander of the Macedonian garrison in Munychia after the Lamian War, Phocion’s friend",
  },
  {
    head: "Demeas",
    pos: "proper noun",
    gloss: "Demeas, Demades’ son, killed with him by Cassander in Macedonia (319 BC)",
  },
  {
    head: "Kretopolis",
    pos: "proper noun",
    gloss: "Cretopolis, town in the pass between Pisidia and Pamphylia, where Antigonus defeated Alcetas (320 BC)",
  },
  {
    head: "Ikonion",
    pos: "proper noun",
    gloss: "Iconium (Konya), town of Lycaonia",
  },
  {
    head: "Palaistina",
    pos: "proper noun",
    gloss: "Palestine",
  },
  {
    head: "Lykaonen",
    pos: "proper noun, plural",
    gloss: "the Lycaonians, the people of Lycaonia in central Asia Minor",
  },
  {
    head: "Pamphyler",
    pos: "proper noun",
    gloss: "a Pamphylian; plural, the Pamphylians",
  },
  {
    head: "Pharsaler",
    pos: "proper noun",
    gloss: "a man of Pharsalus in Thessaly; der Pharsaler Menon, Menon of Pharsalus",
  },
  {
    head: "Pisidier",
    pos: "proper noun",
    gloss: "a Pisidian; plural, the Pisidians, the mountain people of Pisidia",
  },
  {
    head: "perdikkanisch",
    pos: "adjective",
    gloss: "Perdiccan, of Perdiccas’ party",
  },
  {
    head: "aiolisch",
    pos: "adjective",
    gloss: "Aeolian, of Aeolis on the north-west coast of Asia Minor",
  },
  {
    head: "orkynisch",
    pos: "adjective",
    gloss: "Orcynian: die orkynische Landschaft, the Orcynian district in western Cappadocia, where Antigonus defeated Eumenes (320 BC)",
  },
  {
    head: "chimairisch",
    pos: "adjective",
    gloss: "chimerical, illusory (from the Chimaera)",
  },
  {
    head: "Phrurarch",
    pos: "noun",
    gloss: "phrurarch, the commander of a garrison",
  },
  {
    head: "Reiterobrister",
    pos: "noun",
    gloss: "cavalry colonel, commander of horse",
  },
  {
    head: "Reichsverwesung",
    pos: "noun",
    gloss: "regency, the office of the regent of the empire",
  },
  {
    head: "Contribution",
    pos: "noun",
    gloss: "contribution, a levy of money imposed on a city or country",
  },
  // Droysen, Geschichte der Diadochen, Book Two, chapter 1: Polysperchon, Phocion’s fall, Cassander and Olympias (319–316 BC)
  {
    head: "Umgegend",
    pos: "noun",
    gloss: "surrounding country, neighbourhood, environs",
  },
  {
    head: "Kyinda",
    pos: "proper noun",
    gloss: "Cyinda, fortress in Cilicia where the royal treasure from Susa was deposited, guarded by the Argyraspids (319–318 BC)",
  },
  {
    head: "Pydna",
    pos: "proper noun",
    gloss: "Pydna, Macedonian coastal town on the Thermaic Gulf, where Cassander besieged Olympias until she surrendered (316 BC)",
  },
  {
    head: "Teutamas",
    pos: "proper noun",
    gloss: "Teutamus, who with Antigenes commanded the Argyraspids; they joined Eumenes against Antigonus and plotted against his command (317–316 BC)",
  },
  {
    head: "Agnonides",
    pos: "proper noun",
    gloss: "Agnonides, Athenian demagogue who moved the indictment of Phocion and the oligarchs as traitors (318 BC)",
  },
  {
    head: "Thessalonike",
    pos: "proper noun",
    gloss: "Thessalonice, Philip II’s daughter by the niece of the tyrant of Pherae; Cassander married her after Olympias’ fall (316 BC)",
  },
  {
    head: "Monimos",
    pos: "proper noun",
    gloss: "Monimus, Olympias’ strategus, who with Aristonus held the outlying districts for her and surrendered to Cassander (316 BC)",
  },
  {
    head: "Derkyllos",
    pos: "proper noun",
    gloss: "Dercyllus, the Athenian strategus of the countryside (Attica) in 318 BC, who warned Phocion of Nicanor’s designs on the Piraeus",
  },
  {
    head: "Damis",
    pos: "proper noun",
    gloss: "Damis, veteran of Alexander’s Asiatic campaigns, whom the Megalopolitans made strategus to defend their city against Polysperchon (318 BC)",
  },
  {
    head: "Deidamia",
    pos: "proper noun",
    gloss: "Deidamia, daughter of King Aeacides of Epirus, promised in marriage to the young Alexander, Alexander’s son by Roxane (317 BC)",
  },
  {
    head: "Perrhaibia",
    pos: "proper noun",
    gloss: "Perrhaebia, the district of northern Thessaly on the Macedonian border, with the passes towards Tempe",
  },
  {
    head: "perrhaibisch",
    pos: "adjective",
    gloss: "Perrhaebian, of Perrhaebia in northern Thessaly",
  },
  {
    head: "Polyainetos",
    pos: "proper noun",
    gloss: "Polyaenetus of Megalopolis, banished for treason and excluded from the recall of exiles in Polysperchon’s edict (319 BC)",
  },
  {
    head: "Amphissaier",
    pos: "proper noun, plural",
    gloss: "the Amphissaeans, the people of Amphissa in Locris, excluded from the recall of exiles in Polysperchon’s edict (319 BC)",
  },
  {
    head: "Trikkaier",
    pos: "proper noun, plural",
    gloss: "the Triccaeans, the people of Tricca in Thessaly, destroyed by Philip, whose exiles are excluded from the recall in Polysperchon’s edict (319 BC)",
  },
  {
    head: "Pharkadoner",
    pos: "proper noun, plural",
    gloss: "the Pharcadonians, the people of Pharcadon in Thessaly, destroyed by Philip, whose exiles are excluded from the recall in Polysperchon’s edict (319 BC)",
  },
  {
    head: "Herakleoten",
    pos: "proper noun, plural",
    gloss: "the Heracleotes, the people of Heraclea at Thermopylae, excluded from the recall of exiles in Polysperchon’s edict (319 BC)",
  },
  {
    head: "Oropiern",
    pos: "proper noun, plural",
    gloss: "the Oropians, the people of Oropus on the border of Attica and Boeotia, to whom the edict leaves their town (319 BC)",
  },
  {
    head: "Philomelos",
    pos: "proper noun",
    gloss: "Philomelus of Lamptrae, Athenian who proposed the decree calling all Athenians to arms against Nicanor (318 BC)",
  },
  {
    head: "Lamptrer",
    pos: "proper noun",
    gloss: "a man of Lamptrae, an Attic deme: Philomelus of Lamptrae",
  },
  {
    head: "Nausikles",
    pos: "proper noun",
    gloss: "Nausicles, Athenian strategus, father of the Clearchus condemned with Phocion",
  },
  {
    head: "Nikokles",
    pos: "proper noun",
    gloss: "Nicocles, Athenian friend of Phocion, condemned with him (318 BC)",
  },
  {
    head: "Thronion",
    pos: "proper noun",
    gloss: "Thronium, town of Locris near Thermopylae",
  },
  {
    head: "Knemisgebirge",
    pos: "proper noun",
    gloss: "the Cnemis range, the mountains of Locris",
  },
  {
    head: "Akrurion",
    pos: "proper noun",
    gloss: "Acrurion, the height with the temple of Hera near the village of Pharygae",
  },
  {
    head: "Tarphe",
    pos: "proper noun",
    gloss: "Tarphe, Locrian town destroyed by earthquake and flood, near which Pharygae lay",
  },
  {
    head: "Pharygai",
    pos: "proper noun",
    gloss: "Pharygae, Locrian village by Thronium, where Polysperchon’s army lay and received the Athenian envoys (318 BC)",
  },
  {
    head: "Panakton",
    pos: "proper noun",
    gloss: "Panactum, the Attic frontier fortress against Boeotia, which Cassander was to occupy under the peace with Athens (318 BC)",
  },
  {
    head: "Phanostratos",
    pos: "proper noun",
    gloss: "Phanostratus, father of Demetrius of Phalerum",
  },
  {
    head: "Euia",
    pos: "proper noun",
    gloss: "Euia, place on the western frontier of Macedonia, where Olympias encamped to bar the way to Eurydice and Philip (317 BC)",
  },
  {
    head: "Deinias",
    pos: "proper noun",
    gloss: "Dinias, Cassander’s general, who seized Tempe and cleared the way to Pydna",
  },
  {
    head: "Atarrias",
    pos: "proper noun",
    gloss: "Atharrias, Cassander’s general, sent to occupy the passes into Epirus against Aeacides",
  },
  {
    head: "Lykiskos",
    pos: "proper noun",
    gloss: "Lyciscus, whom Cassander sent to the Epirotes as governor and strategus",
  },
  {
    head: "Bisaltien",
    pos: "proper noun",
    gloss: "Bisaltia, the district of Macedonia east of the Strymon",
  },
  {
    head: "Pallene",
    pos: "proper noun",
    gloss: "Pallene, the westernmost peninsula of Chalcidice, where Cassander founded Cassandreia",
  },
  {
    head: "Zephyrion",
    pos: "proper noun",
    gloss: "Zephyrion, promontory of Cilicia at the mouth of the Calycadnus",
  },
  {
    head: "Kalykadnos",
    pos: "proper noun",
    gloss: "the Calycadnus, river of Cilicia, flowing into the sea by the promontory Zephyrion",
  },
  {
    head: "Macchiavell",
    pos: "proper noun",
    gloss: "Machiavelli, Niccolò Machiavelli (1469–1527), whose Prince Droysen quotes for Cassander’s cold cruelty",
  },
  {
    head: "Alexanderszelt",
    pos: "proper noun",
    gloss: "Alexander’s tent, the tent of state with Alexander’s throne, diadem and weapons, which Eumenes set up for the leaders’ council (318 BC)",
  },
  {
    head: "Alexander",
    pos: "proper noun",
    gloss: "Alexander the Great (356–323 BC); in Droysen’s Book Two also Alexander IV, his young son by Roxane, the nominal king, and Alexander, Polysperchon’s son",
  },
  {
    head: "Medien",
    pos: "proper noun",
    gloss: "Media, the country of the Medes in north-western Iran, a Persian satrapy",
  },
  {
    head: "Salamis",
    pos: "proper noun",
    gloss: "Salamis, the island off Attica in the Saronic Gulf, which Cassander took from the Athenians; also the Cypriot city of that name",
  },
  {
    head: "Demos",
    pos: "proper noun",
    gloss: "demos, the people, the sovereign body of Athenian citizens",
  },
  {
    head: "Kyzikener",
    pos: "proper noun, plural",
    gloss: "the Cyzicenes, the people of Cyzicus on the Propontis",
  },
  {
    head: "Megalopoliten",
    pos: "proper noun, plural",
    gloss: "the Megalopolitans, the people of Megalopolis in Arcadia, who alone resisted Polysperchon’s edict (318 BC)",
  },
  {
    head: "Symmachie",
    pos: "noun",
    gloss: "symmachy, a military alliance; here Megalopolis’ alliance with Cassander",
  },
  {
    head: "Psephisma",
    pos: "noun",
    gloss: "psephisma, a decree of the Athenian assembly passed by vote",
  },
  {
    head: "Eisangelie",
    pos: "noun",
    gloss: "eisangelia, an impeachment brought before the Athenian assembly for treason or offences against the state",
  },
  {
    head: "Freiheitsdecret",
    pos: "noun",
    gloss: "decree of freedom, Polysperchon’s edict of 319 BC in the kings’ name, restoring the Greek cities’ constitutions, freedom and exiles",
  },
  {
    head: "Diagramma",
    pos: "noun",
    gloss: "diagramma, a royal edict or ordinance of the Macedonian king",
  },
  {
    head: "Eilfmann",
    pos: "noun",
    gloss: "one of the Eleven, the Athenian board of magistrates in charge of the prison and of executions",
  },
  {
    head: "Stageirit",
    pos: "noun",
    gloss: "a man of Stagira, Aristotle’s home town in Chalcidice; der Stageirit Nikanor, Nicanor of Stagira",
  },
  {
    head: "Ballist",
    pos: "noun",
    gloss: "ballista, a siege engine that hurled stones or bolts",
  },
  {
    head: "Choinix",
    pos: "noun",
    gloss: "choenix, the Greek dry measure of about a litre, a man’s daily ration of grain",
  },
  {
    head: "Kriegsobrister",
    pos: "noun",
    gloss: "war colonel, a veteran officer (Obrister, colonel)",
  },
  {
    head: "sikyonisch",
    pos: "adjective",
    gloss: "Sicyonian, of Sicyon",
  },
  {
    head: "ambrakisch",
    pos: "adjective",
    gloss: "Ambracian, of Ambracia in Epirus",
  },
  {
    head: "unterhandeln",
    pos: "verb",
    gloss: "to negotiate, to parley",
  },
  {
    head: "Unwille",
    pos: "noun",
    gloss: "indignation, displeasure",
  },
  {
    head: "unwillig",
    pos: "adjective",
    gloss: "unwilling, indignant",
  },
  {
    head: "Entschließung",
    pos: "noun",
    gloss: "resolution, decision",
  },
  {
    head: "räthlich",
    pos: "adjective",
    gloss: "advisable, expedient",
  },
  {
    head: "nächstens",
    pos: "adverb",
    gloss: "shortly, soon",
  },
  {
    head: "Obedienz",
    pos: "noun",
    gloss: "obedience, submission (in Pflicht und Obedienz, in duty and obedience)",
  },
  {
    head: "Exaltation",
    pos: "noun",
    gloss: "exaltation, excited frenzy",
  },
  {
    head: "Gerechtsame",
    pos: "noun",
    gloss: "rights, privileges, prerogatives",
  },
  {
    head: "Hoffahrt",
    pos: "noun",
    gloss: "pride, haughtiness",
  },
  {
    head: "Landesverweser",
    pos: "noun",
    gloss: "governor or regent of a country",
  },
  {
    head: "Zeitläuft",
    pos: "noun",
    gloss: "the course of the times, the circumstances (in schwierigen Zeitläuften, in difficult times)",
  },
  {
    head: "mißehren",
    pos: "verb",
    gloss: "to dishonour, to treat with disrespect",
  },
  {
    head: "Botmäßigkeit",
    pos: "noun",
    gloss: "dominion, subjection (unter der Botmäßigkeit, under the sway of)",
  },
  {
    head: "ingleichen",
    pos: "adverb",
    gloss: "likewise, and also",
  },
  {
    head: "cantoniren",
    pos: "verb",
    gloss: "to be quartered in cantonments",
  },
  {
    head: "lebelang",
    pos: "adverb",
    gloss: "all one’s life (sein Lebelang, his whole life long)",
  },
  // Droysen, Geschichte der Diadochen, Book Two, chapter 2: Eumenes in the east, from Cilicia to Gabiene (318–316 BC)
  {
    head: "Gabiene",
    pos: "proper noun",
    gloss: "Gabiene, district in the highlands of Persis or Media, three marches from Paraetacene, where Eumenes fought his last battle against Antigonus (316/315 BC); its exact site is uncertain",
  },
  {
    head: "Kopratas",
    pos: "proper noun",
    gloss: "the Coprates, western tributary of the Pasitigris, where Antigonus was repulsed by Eumenes (317 BC)",
  },
  {
    head: "Xenophilos",
    pos: "proper noun",
    gloss: "Xenophilus, commander of the citadel of Susa, who refused to surrender it and the treasure to Antigonus (317 BC)",
  },
  {
    head: "Onomarchos",
    pos: "proper noun",
    gloss: "Onomarchus, the officer who guarded the captive Eumenes for Antigonus (316 BC)",
  },
  {
    head: "Badaka",
    pos: "proper noun",
    gloss: "Badaca, city on the Eulaeus (the river of Dizful) in Susiana, to which Antigonus withdrew after his defeat at the Coprates (317 BC)",
  },
  {
    head: "Gadamarta",
    pos: "proper noun",
    gloss: "Gadamarta, district of Media where Antigonus wintered after the battle of Paraetacene (317/316 BC) and from which he marched across the salt desert against Eumenes",
  },
  {
    head: "Phaidimos",
    pos: "proper noun",
    gloss: "Phaedimus, who with Eudemus betrayed the leaders’ plot against Eumenes to him (316 BC)",
  },
  {
    head: "Orontobates",
    pos: "proper noun",
    gloss: "Orontobates, the Mede whom Antigonus made satrap of Media (316 BC)",
  },
  {
    head: "Hippostratos",
    pos: "proper noun",
    gloss: "Hippostratus, Antigonus’ strategus in Media, set over 3500 foreign infantry (316 BC)",
  },
  {
    head: "Eudamos",
    pos: "proper noun",
    gloss: "Eudamus, brother of Peithon, whom Peithon set over Parthia after killing the satrap Philip (318 BC)",
  },
  {
    head: "Sosigenes",
    pos: "proper noun",
    gloss: "Sosigenes, nauarch of the Phoenician fleet that Eumenes assembled under the Rhosic promontory (318 BC)",
  },
  {
    head: "Karai",
    pos: "proper noun",
    gloss: "Carae, district on the road from Opis to Ecbatana at the western entrance of the Median passes, where Eumenes wintered (318/317 BC)",
  },
  {
    head: "Androbazos",
    pos: "proper noun",
    gloss: "Androbazus, sent by Oxyartes from the Paropamisus to Eumenes with 1200 infantry and 400 horse (317 BC)",
  },
  {
    head: "Stratonike",
    pos: "proper noun",
    gloss: "Stratonice, Antigonus’ wife",
  },
  {
    head: "Bundemir",
    pos: "proper noun",
    gloss: "the Bendemir, the river of the rich valley plain in Persis where the army camped as Peucestas’ guests (317 BC)",
  },
  {
    head: "Lysanias",
    pos: "proper noun",
    gloss: "Lysanias, commander of 400 spear-bearers in Antigonus’ army at Gabiene (316 BC)",
  },
  {
    head: "Menoitas",
    pos: "proper noun",
    gloss: "Menoetas, friend of Peithon, who with Meleager tried to rally Peithon’s scattered followers after his execution (316 BC)",
  },
  {
    head: "Okranes",
    pos: "proper noun",
    gloss: "Ocranes, a Mede and follower of Peithon, killed in that rising (316 BC)",
  },
  {
    head: "Euitos",
    pos: "proper noun",
    gloss: "Euitus, whom Antigonus appointed satrap of Areia in place of Stasander; he died soon afterwards (316 BC)",
  },
  {
    head: "Aspisas",
    pos: "proper noun",
    gloss: "Aspisas, the Susian whom Antigonus appointed satrap of Susa (316 BC)",
  },
  {
    head: "Blitor",
    pos: "proper noun",
    gloss: "Blitor, satrap of Mesopotamia, deprived of his office by Antigonus for helping Seleucus’ flight (316 BC)",
  },
  {
    head: "Molykos",
    pos: "proper noun",
    gloss: "Molycus, commander of the 2000 men whom Cassander left to hold the Isthmus",
  },
  {
    head: "Amisos",
    pos: "proper noun",
    gloss: "Amisus, Greek city on the Pontus coast, which still resisted Asander’s general Asclepiodorus",
  },
  {
    head: "Salmydessos",
    pos: "proper noun",
    gloss: "Salmydessus, town on the Thracian coast of the Black Sea, the limit of Lysimachus’ lands",
  },
  {
    head: "Daidalosfeste",
    pos: "noun, plural",
    gloss: "the Daedala, the Plataeans’ festival, in which they let the restored Thebans share (316/315 BC)",
  },
  {
    head: "rossisch",
    pos: "adjective",
    gloss: "Rhosian, of Rhosus on the Gulf of Issus: das rossische Vorgebirge, the Rhosian promontory",
  },
  {
    head: "Kyprioten",
    pos: "proper noun, plural",
    gloss: "the Cypriots, the people of Cyprus",
  },
  {
    head: "Mesopotamier",
    pos: "proper noun, plural",
    gloss: "the Mesopotamians, the people of Mesopotamia",
  },
  {
    head: "Odysseus",
    pos: "proper noun",
    gloss: "Odysseus, the cunning hero of the Odyssey, to whom Droysen likens Eumenes",
  },
  {
    head: "Großgriechenland",
    pos: "proper noun",
    gloss: "Magna Graecia, the Greek cities of southern Italy",
  },
  {
    head: "Sarisse",
    pos: "noun",
    gloss: "sarissa, the long Macedonian pike",
  },
  {
    head: "Doppelreiter",
    pos: "noun",
    gloss: "double horseman (Greek ἄμφιπποι or ἄνθιπποι), a cavalry arm of uncertain kind",
  },
  {
    head: "Hallunke",
    pos: "noun",
    gloss: "scoundrel, rascal",
  },
  {
    head: "Banquet",
    pos: "noun",
    gloss: "banquet, feast",
  },
  {
    head: "banquetirt",
    pos: "verb",
    gloss: "banqueted, feasted (banquetiren)",
  },
  {
    head: "Fourage",
    pos: "noun",
    gloss: "forage, fodder for the army",
  },
  {
    head: "fouragiren",
    pos: "verb",
    gloss: "to forage",
  },
  {
    head: "harzeliren",
    pos: "verb",
    gloss: "to harass (French harceler)",
  },
  {
    head: "Machination",
    pos: "noun",
    gloss: "machination, intrigue",
  },
  {
    head: "Munificenz",
    pos: "noun",
    gloss: "munificence, generosity",
  },
  {
    head: "Subordination",
    pos: "noun",
    gloss: "subordination, obedience to rank",
  },
  {
    head: "Nobilität",
    pos: "noun",
    gloss: "nobility, the nobles",
  },
  {
    head: "rationell",
    pos: "adjective",
    gloss: "rational, sensible",
  },
  {
    head: "Cantonnement",
    pos: "noun",
    gloss: "cantonment, quarters of troops",
  },
  {
    head: "Commandirende",
    pos: "noun",
    gloss: "commander, officer in command",
  },
  {
    head: "Bestallung",
    pos: "noun",
    gloss: "appointment, commission",
  },
  {
    head: "Wahlstatt",
    pos: "noun",
    gloss: "the field of battle",
  },
];
