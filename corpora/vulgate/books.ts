// The books of the Vulgate New Testament in the Douay-Rheims's order: PROIEL's citation code, eBible's book code (in
// the Douay-Rheims and Clementine files), the Vulgate's title in the treebank's spelling (Mattheus, Iohannes), and the
// reader's abbreviation, English name and home-page group.

export interface VulgateBook {
  slug: string;
  /** PROIEL's code, which starts the treebank's citations: "MATT". */
  code: string;
  /** eBible's code in the verse-per-line files: "MAT". */
  ebible: string;
  /** Citation abbreviation after "Vulg.": "Mt". */
  abbr: string;
  /** The Vulgate's title: "Secundum Mattheum". */
  title: string;
  english: string;
  group: Group;
  summary: string;
}

export const GROUPS = ["Gospels", "Acts", "Epistles of Paul", "Catholic Epistles", "Apocalypse"] as const;
export type Group = (typeof GROUPS)[number];

const book = (slug: string, code: string, ebible: string, abbr: string, title: string, english: string, group: Group,
  summary: string): VulgateBook => ({ slug, code, ebible, abbr, title, english, group, summary });

export const BOOKS: readonly VulgateBook[] = [
  book("matthew", "MATT", "MAT", "Mt", "Secundum Mattheum", "The Gospel according to Matthew", "Gospels",
    "The genealogy and birth of Jesus, the Sermon on the Mount, the parables of the kingdom, the Passion and the " +
      "Resurrection."),
  book("mark", "MARK", "MAR", "Mk", "Secundum Marcum", "The Gospel according to Mark", "Gospels",
    "The shortest Gospel: from John the Baptist to the empty tomb."),
  book("luke", "LUKE", "LUK", "Lk", "Secundum Lucam", "The Gospel according to Luke", "Gospels",
    "The Magnificat and the Nativity, the Good Samaritan and the Prodigal Son, the road to Emmaus."),
  book("john", "JOHN", "JOH", "Jn", "Secundum Iohannem", "The Gospel according to John", "Gospels",
    "In principio erat Verbum: the signs, the discourses at the Last Supper, the Passion and the Resurrection."),
  book("acts", "ACTS", "ACT", "Acts", "Actus Apostolorum", "The Acts of the Apostles", "Acts",
    "Pentecost, the church in Jerusalem, the conversion of Paul and his journeys as far as Rome."),
  book("romans", "ROM", "ROM", "Rom", "Ad Romanos", "Romans", "Epistles of Paul",
    "Paul’s fullest statement of justification by faith, written to a church he had not yet visited."),
  book("1-corinthians", "1COR", "1CO", "1 Cor", "Ad Corinthios I", "1 Corinthians", "Epistles of Paul",
    "Factions, marriage, the Lord’s Supper, the gifts of the Spirit, the hymn to charity and the resurrection."),
  book("2-corinthians", "2COR", "2CO", "2 Cor", "Ad Corinthios II", "2 Corinthians", "Epistles of Paul",
    "Paul defends his ministry: strength made perfect in weakness."),
  book("galatians", "GAL", "GAL", "Gal", "Ad Galatas", "Galatians", "Epistles of Paul",
    "Against those who would bind the Gentiles to the Law: freedom in Christ."),
  book("ephesians", "EPH", "EPH", "Eph", "Ad Ephesios", "Ephesians", "Epistles of Paul",
    "The mystery of the Church as the body of Christ, and the armour of God."),
  book("philippians", "PHIL", "PHI", "Phil", "Ad Philippenses", "Philippians", "Epistles of Paul",
    "A letter of joy from prison, with the hymn of Christ who emptied himself."),
  book("colossians", "COL", "COL", "Col", "Ad Colossenses", "Colossians", "Epistles of Paul",
    "Christ the image of the invisible God, head of the body, against the worship of angels."),
  book("1-thessalonians", "1THESS", "1TH", "1 Thess", "Ad Thessalonicenses I", "1 Thessalonians", "Epistles of Paul",
    "Paul’s earliest letter: thanks, encouragement and the coming of the Lord."),
  book("2-thessalonians", "2THESS", "2TH", "2 Thess", "Ad Thessalonicenses II", "2 Thessalonians", "Epistles of Paul",
    "The man of sin who must come first, and a warning to the idle."),
  book("1-timothy", "1TIM", "1TI", "1 Tim", "Ad Timotheum I", "1 Timothy", "Epistles of Paul",
    "Instructions to Timothy on doctrine, prayer and the bishops, deacons and widows of the church."),
  book("2-timothy", "2TIM", "2TI", "2 Tim", "Ad Timotheum II", "2 Timothy", "Epistles of Paul",
    "Paul’s last charge to Timothy: I have fought a good fight, I have finished my course."),
  book("titus", "TIT", "TIT", "Tit", "Ad Titum", "Titus", "Epistles of Paul",
    "Instructions to Titus for the churches of Crete."),
  book("philemon", "PHILEM", "PHM", "Phlm", "Ad Philemonem", "Philemon", "Epistles of Paul",
    "Paul sends the runaway slave Onesimus back to his master as a brother."),
  book("hebrews", "HEB", "HEB", "Heb", "Ad Hebraeos", "Hebrews", "Epistles of Paul",
    "Christ the high priest of a better covenant, and the cloud of witnesses of faith."),
  book("james", "JAS", "JAM", "Jas", "Epistula Iacobi", "James", "Catholic Epistles",
    "Faith without works is dead; the tongue a fire."),
  book("1-peter", "1PET", "1PE", "1 Pet", "Epistula Petri I", "1 Peter", "Catholic Epistles",
    "To the scattered churches of Asia Minor: hope and patience in suffering."),
  book("2-peter", "2PET", "2PE", "2 Pet", "Epistula Petri II", "2 Peter", "Catholic Epistles",
    "Against false teachers, and on the day of the Lord that comes as a thief."),
  book("1-john", "1JOHN", "1JO", "1 Jn", "Epistula Iohannis I", "1 John", "Catholic Epistles",
    "God is light; God is love."),
  book("2-john", "2JOHN", "2JO", "2 Jn", "Epistula Iohannis II", "2 John", "Catholic Epistles",
    "The elder to the elect lady: walk in love, beware of deceivers."),
  book("3-john", "3JOHN", "3JO", "3 Jn", "Epistula Iohannis III", "3 John", "Catholic Epistles",
    "The elder to Gaius, on hospitality."),
  book("jude", "JUDE", "JUD", "Jude", "Epistula Iudae", "Jude", "Catholic Epistles",
    "Contend for the faith once delivered to the saints."),
  book("apocalypse", "REV", "REV", "Apoc", "Apocalypsis Iohannis", "The Apocalypse (Revelation)", "Apocalypse",
    "John’s vision on Patmos: the seven churches, the seals and trumpets, the beast and the new Jerusalem."),
];
