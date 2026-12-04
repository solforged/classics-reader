// The reader's glossary: Mommsen's constitutional vocabulary in the sense the Staatsrecht gives it, German terms in his
// 1887 spelling and the Latin he writes as Latin (keyed by the form UDPipe leaves as its lemma; lib/lemmas.ts maps
// inflected Latin to these heads), then Rohde's terms for the novel and its forerunners and the scholars, works and
// names he cites, then Usener's terms, the abbreviations of his citations, and the gods, heroes, places and scholars he
// names. The English column of the reader renders the German terms as data/terms/<collection>.tsv fixes them.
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
    gloss: "Heracles, the Greek hero of the Twelve Labours",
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
    gloss: "Elis, region of the western Peloponnese containing Olympia",
  },
  {
    head: "Argos",
    pos: "proper noun",
    gloss: "Argos, ancient city of the Argolid in the Peloponnese",
  },
  {
    head: "Pylos",
    pos: "proper noun",
    gloss: "Pylos, Nestor’s town in the western Peloponnese",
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
    gloss: "Olympia, the sanctuary of Zeus in Elis",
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
    gloss: "Eurytus, king of Oechalia, father of Iole",
  },
  {
    head: "Phrygien",
    pos: "proper noun",
    gloss: "Phrygia, the region of Anatolia",
  },
  {
    head: "Kleinasien",
    pos: "proper noun",
    gloss: "Asia Minor, Anatolia",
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
    gloss: "Hesiod, the early Greek poet of the Theogony and Works and Days",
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
    gloss: "Herodotus, the Greek historian",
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
    gloss: "Solon, Athenian lawgiver and poet",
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
    gloss: "an Athenian",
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
];
