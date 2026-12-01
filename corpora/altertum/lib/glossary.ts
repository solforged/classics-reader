// The reader's glossary: Mommsen's constitutional vocabulary in the sense the Staatsrecht gives it, German terms in his
// 1887 spelling and the Latin he writes as Latin (keyed by the form UDPipe leaves as its lemma; lib/lemmas.ts maps
// inflected Latin to these heads), then Rohde's terms for the novel and its forerunners and the scholars, works and
// names he cites. The English column of the reader renders the German terms as data/terms/<collection>.tsv fixes them.
import type { Article } from "../../../src/lib/dict";
import { buildGlossary as makeGlossary, type GlossaryItem } from "../../../scripts/core/glossary";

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
    gloss: "Cleopatra",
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
    gloss: "Melite, the Ephesian widow in Achilles Tatius’ novel",
  },
  {
    head: "Thersander",
    pos: "proper noun",
    gloss: "Thersander, Melite’s husband in Achilles Tatius’ novel",
  },
];

export const buildGlossary = (fold: (s: string) => string): Map<string, { article: Article; gloss: string }> =>
  makeGlossary(ITEMS, fold, "corpora/altertum/lib/glossary.ts");
