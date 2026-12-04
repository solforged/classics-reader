// The reader's glossary: Mommsen's constitutional vocabulary in the sense the Staatsrecht gives it, German terms in his
// 1887 spelling and the Latin he writes as Latin (keyed by the form UDPipe leaves as its lemma; lib/lemmas.ts maps
// inflected Latin to these heads), then Rohde's terms for the novel and its forerunners and the scholars, works and
// names he cites, then Usener's terms, the abbreviations of his citations, and the gods, heroes, places and scholars he
// names, then Droysen's Greek world (peoples, places, persons and terms of the Hellenismus, Book 1). The English
// column of the reader renders the German terms as data/terms/<collection>.tsv fixes them.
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
    gloss: "Heracles, the Greek hero of the Twelve Labours; in Droysen also the Tyrian Heracles, Melqart, god of Tyre",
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
    gloss: "Atalanta, a hunter in Greek legend, daughter of Iasus or of Schoeneus",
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
    gloss: "Argos, ancient city of the Argolid in the Peloponnese; in Droysen also the legendary home of the Macedonian royal house, and Argos in Orestis",
  },
  {
    head: "Argos",
    pos: "proper noun",
    gloss: "Argos, ancient city of the Argolid in the Peloponnese",
  },
  {
    head: "Pylos",
    pos: "proper noun",
    gloss: "Messenia, the south-west Peloponnese, freed from Sparta by Epaminondas in 369 BC",
  },
  {
    head: "Messenien",
    pos: "proper noun",
    gloss: "Messenia, a region of the south-west Peloponnese",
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
    gloss: "Rhodes, the Dodecanese island off Caria, whose Kronos festival Usener cites",
  },
  {
    head: "Rhodos",
    pos: "proper noun",
    gloss: "Rhodes, the Dodecanese island whose Kronos festival Usener cites",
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
    gloss: "Phrygia, the region of Anatolia; under the Persians a satrapy, split into Greater and Hellespontine Phrygia",
  },
  {
    head: "Phrygien",
    pos: "proper noun",
    gloss: "Phrygia, the region of Anatolia",
  },
  {
    head: "Kleinasien",
    pos: "proper noun",
    gloss: "Sicily, the island with its many Greek cities, Syracuse foremost",
  },
  {
    head: "Sicilien",
    pos: "proper noun",
    gloss: "Sicily",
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
    gloss: "Pindar, Theban lyric poet of the early fifth century BC; Ol. = his Olympian Odes. Alexander spared his house when Thebes fell",
  },
  {
    head: "Pindar",
    pos: "proper noun",
    gloss: "Pindar, Theban lyric poet of the early fifth century BC; Ol. = his Olympian Odes",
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
    gloss: "Theocritus, the Hellenistic pastoral poet",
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
    gloss: "Pausanias, the second-century AD periegete, author of the Description of Greece; in Plato’s Symposium, the speaker who defends boy-love; in Droysen also a Macedonian king (r. c. 393 BC) and Philip’s assassin (336 BC), a young noble of Orestis",
  },
  {
    head: "Pausanias",
    pos: "proper noun",
    gloss: "Pausanias, the second-century AD periegete, author of the Description of Greece; also, in Plato’s Symposium, the speaker who defends boy-love",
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
    gloss: "Lycurgus: a legendary king of Arcadia; in Droysen, the Athenian statesman and orator (c. 390–324 BC), Demosthenes’ ally against Macedon",
  },
  {
    head: "Lykurgos",
    pos: "proper noun",
    gloss: "Lycurgus, a legendary king of Arcadia",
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
    gloss: "Juno, the Roman goddess, wife of Jupiter; her month is Iunius",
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
    gloss: "Athens, the leading city of Attica and head of the Greek maritime league",
  },
  {
    head: "Athen",
    pos: "proper noun",
    gloss: "Athens",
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
    gloss: "Alexander (Droysen’s Greek spelling): chiefly Alexander the Great (356–323 BC), but also Alexander I Philhellene (r. c. 498–454 BC), Alexander II of Macedon (d. 368 BC), Alexander of Pherae (tyrant murdered 358 BC) and the Lyncestian Alexander; ambiguous, read by context",
  },
  {
    head: "Alketas",
    pos: "proper noun",
    gloss: "Alcetas, a son of Amyntas III and elder brother of Philip II, pushed aside by him",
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
    gloss: "Antipater (c. 397–319 BC), Philip II’s general and diplomat, whom Alexander left as regent of Macedonia",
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
    gloss: "Apollonia, the Corinthian–Corcyrean colony on the Illyrian coast (in Albania)",
  },
  {
    head: "Apsos",
    pos: "proper noun",
    gloss: "the Apsus, a river of Illyria (the modern Seman in Albania)",
  },
  {
    head: "Archelaos",
    pos: "proper noun",
    gloss: "Archelaus I, king of Macedonia (r. 413–399 BC), who moved the capital to Pella and opened the court to Greek culture",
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
    gloss: "Arrhidaeus: the younger brother of Alexander I Philhellene, who received the principality of Elymiotis, and also Philip II’s feeble-minded son, later Philip III Arrhidaeus; read by context",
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
    gloss: "Attalus, Macedonian general and uncle of Philip’s last wife Cleopatra, sent ahead to Asia in 336 BC and killed there on Alexander’s order",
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
    gloss: "Dion of Syracuse, the pupil of Plato and brother-in-law of Dionysius I, who overthrew the younger Dionysius in 357 BC",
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
    gloss: "Evagoras I, king of Salamis in Cyprus (d. 374/3 BC), promoter of Greek culture there",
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
    gloss: "Eurydice, wife of Amyntas III and mother of Perdiccas III and Philip II; also a later namesake at Philip’s court (ambiguous)",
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
    gloss: "Hecataeus of Cardia, one of Philip’s Friends sent ahead to Asia in 336 BC",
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
    gloss: "Heraclea Pontica, the Megarian colony on the Black Sea coast (modern Karadeniz Ereğli), seat of philosophizing tyrants",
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
    gloss: "Iollas, a noble Macedonian at Pella, ancestor of the house of Antipater",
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
    gloss: "Cleitus, king of the Illyrian Dardanians, who fought Alexander at Pelion in 335 BC",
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
    gloss: "Conon, Athenian admiral who commanded the Persian fleet and rebuilt Athens’ walls",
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
    gloss: "Laomedon of Mytilene, brother of Erigyius, Alexander’s friend banished by Philip",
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
    gloss: "Neoptolemus, a son of Arrhabaeus, brought up at Philip’s court",
  },
  {
    head: "Nessosthal",
    pos: "proper noun",
    gloss: "the valley of the Nessus (Nestos), the river of Thrace",
  },
  {
    head: "Nikaia",
    pos: "proper noun",
    gloss: "Nicaea, the fortress at the eastern end of the pass of Thermopylae",
  },
  {
    head: "Nikanor",
    pos: "proper noun",
    gloss: "Nicanor, son of Parmenion, Macedonian general",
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
    gloss: "Olympias, Philip’s Epirote wife and Alexander’s mother",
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
    gloss: "Philip (Droysen’s Greek spelling): Philip II of Macedon, and also his brother and others; ambiguous",
  },
  {
    head: "Philophron",
    pos: "proper noun",
    gloss: "Philophron, the Greek commander of the Persian border fortress Pelusium",
  },
  {
    head: "Philotas",
    pos: "proper noun",
    gloss: "Philotas, son of Parmenion, Alexander’s cavalry commander",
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
    gloss: "Ptolemy: son of Lagus, later king of Egypt, Alexander’s friend; and Ptolemy of Alorus, regent of Macedonia",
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
    gloss: "Perdiccas: name of Macedonian kings in this book, chiefly Perdiccas II (d. c. 413 BC) and Perdiccas III (d. 359 BC), Philip II’s elder brother",
  },
  {
    head: "Philipp",
    pos: "proper noun",
    gloss: "Philip II of Macedon (r. 359–336 BC), Alexander’s father, who made Macedonia master of Greece",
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
    gloss: "Antiochus, a Macedonian noble, father of Amyntas and Heraclides, the cavalry officers who left Pella after Philip’s death",
  },
  {
    head: "Apollonides",
    pos: "proper noun",
    gloss: "Apollonides, head of the oligarchy of Chios, overthrown when Alexander’s fleet arrived (332 BC)",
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
    gloss: "Aristonicus, tyrant of Methymna on Lesbos, driven out in 333–332 BC",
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
    gloss: "Asander, Parmenion’s brother, made satrap of Lydia (334 BC)",
  },
  {
    head: "Asklepiodoros",
    pos: "proper noun",
    gloss: "Asclepiodorus, Macedonian officer who commanded Thracian horsemen and was set over the tribute of Babylon (331 BC)",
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
    gloss: "hyparch, a subordinate governor or sub-satrap under a Persian satrap",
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
    gloss: "Calas, son of Harpalus, commander of the Thessalian cavalry and later satrap of Hellespontine Phrygia",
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
    gloss: "Clearchus, Macedonian commander of the archers",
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
    gloss: "Craterus, Macedonian general commanding a phalanx taxis, Alexander’s trusted lieutenant",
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
    gloss: "the Lycus (Greater Zab), river of Assyria east of Nineveh",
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
    gloss: "Meleager, Macedonian general commanding a phalanx taxis",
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
    gloss: "Menon, made satrap of Coele-Syria by Alexander (332 BC)",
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
    gloss: "Philoxenus, Alexander’s tax-collector for the satrapies west of the Taurus",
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
    gloss: "Seleucus, one of the Companions and later founder of the Seleucid dynasty",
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
    gloss: "Stateira, wife of Darius III, taken prisoner after Issus",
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
];
