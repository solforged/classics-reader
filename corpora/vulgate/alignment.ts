// How the treebank's verses meet the Douay-Rheims's (scripts/core/proiel-bible.ts). PROIEL cites the Vulgate by the
// verses of the Greek New Testament it is aligned with; the Douay-Rheims numbers the verses as the Clementine Vulgate
// does, which divides a few otherwise.
//
// - RENUMBER: the Clementine counts Matthew 17:14–15 as one verse, so the Greek 17:16–27 are its 17:15–26; and so with
//   1 Thessalonians 4:11–12 and 2 Thessalonians 2:10–11. PROIEL cites "dicit Dominus omnipotens", the end of
//   2 Corinthians 6:18, as 7:18, a verse the chapter does not have; its 2 Timothy 4:9 ("festina venire ad me cito") and
//   3 John 1:15 close the Clementine's 4:8 and 1:14.
// - JOINED: where the two divide a verse several words apart, the Douay-Rheims verse that begins inside the treebank's
//   verse shares its row (Mark 6:6 ends "et circumibat castella in circuitu docens" in the Clementine, 6:7 begins with
//   it in the treebank). A shift of a word or three is left as it is: the treebank's Matthew 15:4 opens with the end
//   of the Clementine 15:3.
// - PARTIAL: treebank verses that hold only part of the Vulgate's verse, because PROIEL leaves the rest unannotated
//   (most of the Catholic Epistles) or the Clementine counts it in (Matthew 17:14). Their rows take the Clementine's
//   verse instead, as the verses the treebank lacks do. A Clementine verse that only adds words the treebank's text
//   lacks (Acts 9:5 "durum est tibi contra stimulum calcitrare") does not make the treebank's verse partial.
//
// No verse is missing: every Douay-Rheims verse the treebank lacks takes the Clementine's.
export const RENUMBER: Readonly<Record<string, string>> = {
  ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`MATT 17.${16 + i}`, `17.${15 + i}`])),
  "MATT 21.26": "21.25",
  "MARK 6.7": "6.6",
  "MARK 8.19": "8.18",
  "LUKE 1.33": "1.32",
  "LUKE 22.35": "22.34",
  "LUKE 22.36": "22.34",
  "1COR 3.22": "3.21",
  "1COR 10.21": "10.20",
  "2COR 7.18": "6.18",
  "PHIL 4.22": "4.21",
  "COL 1.3": "1.2",
  "1THESS 1.2": "1.1",
  "1THESS 4.4": "4.3",
  ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => [`1THESS 4.${12 + i}`, `4.${11 + i}`])),
  ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => [`2THESS 2.${11 + i}`, `2.${10 + i}`])),
  "2TIM 4.9": "4.8",
  "2TIM 4.10": "4.9",
  "3JOHN 1.15": "1.14",
};

export const JOINED: readonly string[] = [
  "MATT 21.26", "MARK 6.7", "MARK 8.19", "LUKE 1.33", "LUKE 22.35", "LUKE 22.36", "1COR 3.22", "1COR 10.21", "PHIL 4.22",
  "COL 1.3", "1THESS 1.2", "1THESS 4.4", "2TIM 4.10",
];

export const PARTIAL: readonly string[] = [
  "MATT 17.14", "ACTS 21.28", "ACTS 22.18", "ACTS 23.9", "ACTS 25.9", "ACTS 26.10", "ACTS 26.26", "ACTS 26.29",
  "ACTS 27.31", "ROM 13.11", "GAL 2.2", "GAL 2.17", "GAL 2.20", "GAL 3.8", "GAL 6.8", "EPH 5.8", "1TIM 6.7", "2TIM 1.18",
  "2TIM 4.9", "HEB 1.9", "HEB 2.8", "HEB 4.2", "HEB 5.13", "HEB 11.38", "HEB 13.9", "JAS 2.14", "JAS 3.5", "JAS 3.6",
  "JAS 3.10", "JAS 4.16", "JAS 5.3", "1PET 2.10", "1PET 3.1", "1PET 5.5", "2PET 2.1", "2PET 3.4", "1JOHN 2.4",
  "1JOHN 2.22", "1JOHN 4.18", "1JOHN 5.16", "2JOHN 1.10", "3JOHN 1.13", "3JOHN 1.15",
];
