import { Database } from "bun:sqlite";
import { afterAll, describe, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { deflateRawSync } from "node:zlib";
import { pack as ara } from "../../packs/ara";
import { pack as ita } from "../../packs/ita";
import { pack as lzh } from "../../packs/lzh";
import { pack as non } from "../../packs/non";
import type { DictHit } from "../../src/lib/dict";
import {
  buildCompressedBlocks,
  compareCodePoints,
  decodeIdList,
  decodePostings,
  decodeRowSource,
  decodeRowTranslations,
  decodeTokenStream,
  encodeIdList,
  encodePostings,
  encodeRowSource,
  encodeRowTranslations,
  encodeTokenStream,
  ensureUserDbSchema,
  extractTokenExcerpt,
  pushVarint,
  readVarint,
  type TokenSpan,
} from "../../src/lib/pack-codec";
import type { Paradigm } from "../../src/lib/paradigm";
import type { ReaderSite } from "../../src/sites/types";
import { Concordance, Outputs } from "./outputs";
import {
  buildCorpusPack,
  buildLangPack,
  compressPackFile,
  corpusDictionaryIds,
  inflateBlock,
  mergeDictRecords,
  mergeParadigmRecords,
  splitDictRecords,
  USER_DB_SCHEMA,
} from "./pack";
import type { LemmaStat, Row, SourceUnit, TextUnit, Work } from "./types";

const tempDirs: string[] = [];
async function makeTmp(): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), "classics-pack-test-"));
  tempDirs.push(dir);
  return dir;
}

afterAll(async () => {
  await Promise.all(tempDirs.map((dir) => rm(dir, { recursive: true, force: true })));
});

// ---------------------------------------------------------------------------------------------------------------
// Binary codecs

describe("varint and binary stream codecs", () => {
  test("round-trips varints across byte boundaries including large safe integers", () => {
    const values = [0, 1, 127, 128, 129, 16_383, 16_384, 2_097_151, 2_097_152, 2 ** 32 + 7, 2 ** 45 + 12345];
    const buf: number[] = [];
    for (const v of values) pushVarint(buf, v);
    const bytes = Uint8Array.from(buf);
    const decoded: number[] = [];
    let pos = 0;
    while (pos < bytes.length) {
      let v: number;
      [v, pos] = readVarint(bytes, pos);
      decoded.push(v);
    }
    expect(decoded).toEqual(values);
  });

  test("round-trips token streams with single, multi-word, empty, and flagged tokens", () => {
    const tokens: TokenSpan[] = [
      { start: 0, length: 5, analyses: [1], flags: 0 },
      { start: 6, length: 3, analyses: [2, 3, 4], flags: 0 }, // clitic / sandhi cluster
      { start: 10, length: 4, analyses: [], flags: 0 },       // unanalysed token
      { start: 15, length: 6, analyses: [999], flags: 1 },    // editorially supplied
      { start: 22, length: 2, analyses: [5, 6], flags: 1 },   // supplied + multi-analysis
    ];
    const blob = encodeTokenStream(tokens);
    expect(decodeTokenStream(blob)).toEqual(tokens);
  });

  test("round-trips postings and sorted id lists", () => {
    const postings = [
      { rowId: 1, tokIdx: 0, probable: false },
      { rowId: 1, tokIdx: 7, probable: true },
      { rowId: 42, tokIdx: 3, probable: false },
      { rowId: 1000, tokIdx: 250, probable: true },
    ];
    expect(decodePostings(encodePostings(postings))).toEqual(postings);
    expect(decodePostings(encodePostings(postings), 2)).toEqual(postings.slice(0, 2));

    const ids = [1, 2, 19, 128, 5000, 5001];
    expect(decodeIdList(encodeIdList(ids))).toEqual(ids);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Row source & translation layouts

describe("row source and translation encoding", () => {
  test("uses null layout fast-path for a single plain prose unit", () => {
    const units: SourceUnit[] = [{
      key: "p1",
      kind: "prose",
      lines: [[["Tutti", [10]], " ", ["gli", [11]], " ", ["Stati", [12]], "."]],
    }];
    const enc = encodeRowSource(units, (id) => id);
    expect(enc.layoutJson).toBeNull();
    expect(enc.text).toBe("Tutti gli Stati.");
    expect(decodeRowSource(enc.text, enc.tokBlob, enc.layoutJson)).toEqual([
      { kind: "prose", lines: units[0]!.lines },
    ]);
  });

  test("losslessly encodes Genesis empty-line heading + stanza, epic firstLine, speaker, hemistichs, and empty sides", () => {
    // Genesis-style row: empty head with label + stanza with label
    const genesisUnits: SourceUnit[] = [
      { key: "c1", kind: "head", label: "1", lines: [] },
      { key: "v1", kind: "stanza", label: "1", lines: [[["בְּרֵאשִׁית", [1, 2]], " ", ["בָּרָא", [3]]]] },
    ];
    const gEnc = encodeRowSource(genesisUnits, (id) => id);
    expect(decodeRowSource(gEnc.text, gEnc.tokBlob, gEnc.layoutJson)).toEqual([
      { kind: "head", label: "1", lines: [] },
      { kind: "stanza", label: "1", lines: genesisUnits[1]!.lines },
    ]);

    // Epic stichic verse with firstLine + supplied word + multi-line excerpt citation
    const epicUnits: SourceUnit[] = [{
      key: "aen-1",
      kind: "stanza",
      firstLine: 10,
      lines: [
        [["Arma", [1]], " ", ["virumque", [2, 3]], " ", ["cano", [4]]],
        [["Troiae", [5], 1], " ", ["qui", [6]], " ", ["primus", [7]]],
      ],
    }];
    const eEnc = encodeRowSource(epicUnits, (id) => id);
    expect(decodeRowSource(eEnc.text, eEnc.tokBlob, eEnc.layoutJson)).toEqual([
      { kind: "stanza", firstLine: 10, lines: epicUnits[0]!.lines },
    ]);
    // Token index 4 is "primus" on line index 1 -> citation 1.11 (firstLine 10 + 1)
    const ex = extractTokenExcerpt("1.10", eEnc.text, eEnc.layoutJson, eEnc.tokens[5]!);
    expect(ex).toEqual({ cite: "1.11", before: "Troiae qui ", match: "primus", after: "" });

    // Dialogue speaker & Arabic hemistichs
    const dialogueUnits: SourceUnit[] = [
      { key: "d1", kind: "prose", speaker: "Fabrizio", lines: [[["Io", [1]], " ", ["dico", [2]]]] },
      { key: "v2", kind: "stanza", hemistichs: true, lines: [[["بيت", [3]], " ... ", ["شعر", [4]]]] },
    ];
    const dEnc = encodeRowSource(dialogueUnits, (id) => id);
    expect(decodeRowSource(dEnc.text, dEnc.tokBlob, dEnc.layoutJson)).toEqual([
      { kind: "prose", speaker: "Fabrizio", lines: dialogueUnits[0]!.lines },
      { kind: "stanza", hemistichs: true, lines: dialogueUnits[1]!.lines },
    ]);

    // Empty source side (missing Old English Mark verses)
    const emptyEnc = encodeRowSource([], (id) => id);
    expect(decodeRowSource(emptyEnc.text, emptyEnc.tokBlob, emptyEnc.layoutJson)).toEqual([]);
  });

  test("round-trips 0, 1, and 2 translation sides with notes, stichic, speaker, and empty headings", () => {
    // 0 sides (source-only work like Háttatal)
    const none = encodeRowTranslations([]);
    expect(none).toEqual({ trText: null, trLayoutJson: null });
    expect(decodeRowTranslations(none.trText, none.trLayoutJson, 0)).toEqual([]);

    // 1 plain prose side -> null layout fast path
    const plain: TextUnit[] = [{ key: "e1", kind: "prose", lines: ["In the beginning."] }];
    const pEnc = encodeRowTranslations([plain]);
    expect(pEnc.trLayoutJson).toBeNull();
    expect(decodeRowTranslations(pEnc.trText, pEnc.trLayoutJson, 1)).toEqual([[{ kind: "prose", lines: ["In the beginning."] }]]);

    // 2 sides with rich metadata
    const side1: TextUnit[] = [
      { key: "h1", kind: "head", label: "1", lines: [] },
      { key: "s1", kind: "stanza", label: "1", stichic: true, speaker: "Cosimo", lines: ["Line one", "Line two"], notes: ["n1"] },
    ];
    const side2: TextUnit[] = [{ key: "f1", kind: "prose", lines: ["Traduction française."] }];
    const multi = encodeRowTranslations([side1, side2]);
    expect(decodeRowTranslations(multi.trText, multi.trLayoutJson, 2)).toEqual([
      [
        { kind: "head", label: "1", lines: [] },
        { kind: "stanza", label: "1", stichic: true, speaker: "Cosimo", lines: ["Line one", "Line two"], notes: ["n1"] },
      ],
      [{ kind: "prose", lines: ["Traduction française."] }],
    ]);

    // Intra-line newlines (as in Brodeur's Prose Edda stanzas) collapse to spaces like HTML
    const wrapped = encodeRowTranslations([[{ key: "c2.s4", kind: "stanza", lines: ["ere one goes out\nShould one scan:"] }]]);
    expect(decodeRowTranslations(wrapped.trText, wrapped.trLayoutJson, 1)).toEqual([
      [{ kind: "stanza", lines: ["ere one goes out Should one scan:"] }],
    ]);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Code-point sorting & SQLite BINARY collation compatibility

describe("dictionary block sorting and SQLite BINARY lookup", () => {
  test("matches SQLite BINARY collation across BMP and supplementary Unicode planes", () => {
    // U+20000 (CJK Ext B) has UTF-16 lead surrogate 0xD840 < 0xFF01, but UTF-8 0xF0 > 0xEF!
    const keys = ["\u{20000}", "\uff01", "α", "π", "ἀ", "علم", "þórr", "a"];
    const records: [string, { v: string }][] = keys.map((k) => [k, { v: k }]);
    const blocks = buildCompressedBlocks(records, (raw) => deflateRawSync(raw, { level: 9 }), 20);
    // Verify blocks are strictly ascending in code-point order
    for (let i = 1; i < blocks.length; i++) {
      expect(compareCodePoints(blocks[i - 1]!.firstFold, blocks[i]!.firstFold)).toBeLessThan(0);
    }

    const db = new Database(":memory:");
    db.run("CREATE TABLE dict_blocks (first_fold TEXT PRIMARY KEY, body BLOB NOT NULL) WITHOUT ROWID");
    const ins = db.prepare("INSERT INTO dict_blocks VALUES (?, ?)");
    for (const b of blocks) ins.run(b.firstFold, b.body);
    const lookup = db.prepare<{ body: Uint8Array }, [string]>(
      "SELECT body FROM dict_blocks WHERE first_fold <= ? ORDER BY first_fold DESC LIMIT 1",
    );
    for (const k of keys) {
      const row = lookup.get(k);
      expect(row).toBeDefined();
      const map = inflateBlock<{ v: string }>(row!.body);
      expect(map[k]).toEqual({ v: k });
    }
    db.close();
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Dict splitting & cross-reader merging

describe("dictionary and paradigm splitting & merging", () => {
  test("splits corpus proper-name dictionaries from language dictionaries and merges across readers", () => {
    const corpusIds = corpusDictionaryIds(ita);
    expect([...corpusIds]).toEqual(["toynbee"]);

    const danteDict = new Map<string, DictHit>([
      ["amore", { entries: { wikt: [{ head: "amore", sections: [{ senses: [{ gloss: "love" }] }] }] } }],
      ["virgilio", {
        entries: {
          wikt: [{ head: "Virgilio", sections: [{ senses: [{ gloss: "Virgil" }] }] }],
          toynbee: [{ head: "Virgilio", works: ["inferno-1"], sections: [{ senses: [{ gloss: "Roman poet" }] }] }],
        },
      }],
    ]);
    const machiavelliDict = new Map<string, DictHit>([
      ["amore", { entries: { wikt: [{ head: "amore", sections: [{ senses: [{ gloss: "love" }] }] }] } }],
      ["principe", { entries: { wikt: [{ head: "principe", sections: [{ senses: [{ gloss: "prince" }] }] }] } }],
    ]);

    const dSplit = splitDictRecords(danteDict, corpusIds);
    const mSplit = splitDictRecords(machiavelliDict, corpusIds);

    expect([...dSplit.corpusRecords.keys()]).toEqual(["virgilio"]);
    expect(dSplit.corpusRecords.get("virgilio")!.entries.wikt).toBeUndefined();
    expect(dSplit.langRecords.get("virgilio")!.entries.toynbee).toBeUndefined();

    const merged = new Map<string, DictHit>();
    mergeDictRecords(merged, dSplit.langRecords);
    mergeDictRecords(merged, mSplit.langRecords);
    expect([...merged.keys()].sort()).toEqual(["amore", "principe", "virgilio"]);
    // "amore" should not duplicate its Wiktionary article across Dante + Machiavelli
    expect(merged.get("amore")!.entries.wikt).toHaveLength(1);
  });

  test("merges paradigms and sums attested counts across readers", () => {
    const p1 = new Map<string, Paradigm[]>([
      ["dagr", [{ lemma: "dagr", kind: "noun", cells: { "|nsi": ["dagr"] }, attested: { "|nsi": { dagr: 3 } }, source: "wiktionary" }]],
    ]);
    const p2 = new Map<string, Paradigm[]>([
      ["dagr", [{ lemma: "dagr", kind: "noun", cells: { "|nsi": ["dagr"] }, attested: { "|nsi": { dagr: 5 } }, source: "wiktionary" }]],
    ]);
    const merged = new Map<string, Paradigm[]>();
    mergeParadigmRecords(merged, p1);
    mergeParadigmRecords(merged, p2);
    expect(merged.get("dagr")![0]!.attested["|nsi"]!.dagr).toBe(8);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// End-to-end SQLite corpus + lang + user ATTACH pack test

describe("buildCorpusPack, buildLangPack, and ATTACH queries", () => {
  test("packs homographs, uncapped >400 postings, duplicate note keys, CJK/Arabic FTS5, and joins user.db", async () => {
    const dir = await makeTmp();

    const miniSite: ReaderSite = {
      id: "mini-edda",
      name: "Mini Edda",
      shortName: "Mini Edda",
      homeTitle: "Mini Edda",
      description: "Test reader",
      eyebrow: "Test",
      lede: "",
      credits: "",
      corpus: "Mini Edda",
      searchHint: "",
      searchPlaceholder: "",
      countNote: "",
      sides: [
        { id: "non", role: "source", label: "Old Norse" },
        { id: "en", role: "translation", label: "English", lang: "en" },
      ],
      collections: [{ id: "poetic", title: "Poetic" }],
      groups: ["Poems"],
      works: [
        {
          slug: "w1", abbr: "W1", title: "Work 1", english: "First", summary: "",
          collection: "poetic", group: "Poems", levels: [{ name: "Stanza" }], sources: { non: "Ed", en: "Tr" },
        },
        {
          slug: "w2", abbr: "W2", title: "Work 2", english: "Second", summary: "",
          collection: "poetic", group: "Poems", levels: [{ name: "Stanza" }], sources: { non: "Ed", en: "Tr" },
        },
      ],
      sourceNotes: {},
    };

    // Build >420 occurrences of "vit" (NOUN) + 3 of "vit" (PRON) + an ambiguous candidate straddling both homographs
    // + a candidate-only lemma ("gandr") that never wins a concordance entry.
    const w1Rows: Row[] = [];
    for (let i = 1; i <= 420; i++) {
      w1Rows.push({
        id: String(i),
        sides: {
          non: [{ key: `s${i}`, kind: "stanza", label: String(i), lines: [[["vit", [0]], " ", ["vildu", [1, 2]]]] }],
          en: [{ key: `e${i}`, kind: "stanza", lines: [`wisdom ${i}`], ...(i === 1 ? { notes: ["n1"] } : {}) }],
        },
      });
    }
    const w1: Work = {
      slug: "w1",
      rows: w1Rows,
      analyses: [
        ["vit", "NOUN Case=Nom|Number=Sing", "e"],
        ["vilja", "VERB Mood=Ind|Number=Sing|Person=2|Tense=Past", "e", "vild"],
        ["þú", "PRON Case=Nom|Number=Sing", "e", "u"],
      ],
      notes: { n1: "<p>Work 1 note</p>" },
      intro: ["Work 1 intro"],
    };

    const w2: Work = {
      slug: "w2",
      rows: [{
        id: "1",
        sides: {
          non: [{
            key: "s1", kind: "prose", lines: [[
              ["vit", [0]], " ",        // PRON edition -> homograph "pron"
              ["vit", [1, 2]], " ",     // candidate straddling NOUN + PRON -> skipped by concordance!
              ["gandr", [3, 4]],        // ambiguous between 2 lemmas -> candidate-only (count=0)
            ]],
          }],
          en: [{ key: "e1", kind: "prose", lines: ["we two"], notes: ["n1"] }], // same note key "n1" in w2!
        },
      }],
      analyses: [
        ["vit", "PRON Case=Nom|Number=Dual", "e"],
        ["vit", "NOUN Case=Nom|Number=Sing", "a"],
        ["vit", "PRON Case=Nom|Number=Dual", "a"],
        ["gandr", "NOUN Case=Nom|Number=Sing", "a"],
        ["gandr2", "NOUN Case=Nom|Number=Sing", "a"],
      ],
      notes: { n1: "<p>Work 2 note</p>" },
    };

    // Run real Concordance (same logic as every corpora/*/build.ts) to generate authoritative lexicon metadata!
    const conc = new Concordance(miniSite.sides);
    conc.addWork(w1.slug, w1.rows, w1.analyses);
    conc.addWork(w2.slug, w2.rows, w2.analyses);
    const lexiconPath = join(dir, "lexicon.json");
    const fakeOutputs = { data: dir, public: dir } as unknown as Outputs;
    await conc.write(
      fakeOutputs,
      (lemma, morph) => (lemma === "vit" ? (morph.startsWith("PRON") ? "we two" : "wisdom") : "want"),
      (lemma, morph) => (lemma === "vit" ? (morph.startsWith("PRON") ? "pron" : "noun") : ""),
    );
    const lexicon = (await Bun.file(lexiconPath).json()) as LemmaStat[];
    // Sanity: outputs.ts caps occ at 400 while count is 420!
    const vitNoun = lexicon.find((l) => l.lemma === "vit" && !l.homograph)!;
    expect(vitNoun.count).toBe(420);
    expect(vitNoun.occ).toHaveLength(400);

    // Corpus + Lang packs
    const allDict = new Map<string, DictHit>([
      ["vit", {
        entries: {
          zoega: [{ head: "vit", sections: [{ senses: [{ gloss: "<i>wisdom</i>" }] }] }],
          bellows: [{ head: "Vit", sections: [{ senses: [{ gloss: "Test name" }] }] }],
        },
      }],
    ]);
    const { langRecords, corpusRecords } = splitDictRecords(allDict, corpusDictionaryIds(non));

    const corpusPath = join(dir, "corpus-mini-edda.db");
    const langPath = join(dir, "lang-non.db");
    const corpusStats = await buildCorpusPack({
      site: miniSite, pack: non, works: [w1, w2], lexicon, corpusDict: corpusRecords, outPath: corpusPath,
    });
    const langStats = await buildLangPack({
      packId: "non", pack: non, dictRecords: langRecords, outPath: langPath,
    });
    const wire = await compressPackFile(corpusPath);

    expect(corpusStats.works).toBe(2);
    expect(corpusStats.rows).toBe(421);
    expect(corpusStats.dictBlocks).toBe(1);
    expect(langStats.dictBlocks).toBe(1);
    expect(wire.zstBytes).toBeLessThan(wire.bytes);

    // Open user.db and ATTACH both packs — verify every query works seamlessly!
    const userDb = new Database(":memory:");
    userDb.exec(USER_DB_SCHEMA);
    userDb.run(`ATTACH '${corpusPath.replace(/'/g, "''")}' AS corpus`);
    userDb.run(`ATTACH '${langPath.replace(/'/g, "''")}' AS lang`);

    // 1. Uncapped concordance: ALL 420 occurrences of vit (NOUN) are stored, not capped at 400!
    const vitRow = userDb.query<{ id: number; count: number }, []>(
      "SELECT id, count FROM corpus.lemmas WHERE lemma = 'vit' AND homograph = ''",
    ).get()!;
    expect(vitRow.count).toBe(420);
    const pRow = userDb.query<{ count: number; postings: Uint8Array }, [number]>(
      "SELECT count, postings FROM corpus.lemma_postings WHERE lemma_id = ?",
    ).get(vitRow.id)!;
    expect(pRow.count).toBe(420);
    expect(decodePostings(pRow.postings)).toHaveLength(420);

    // 2. Candidate-only lemma ("gandr") exists in corpus.lemmas with count = 0
    const gandr = userDb.query<{ count: number }, []>("SELECT count FROM corpus.lemmas WHERE lemma = 'gandr'").get()!;
    expect(gandr.count).toBe(0);

    // 3. Duplicate note keys across w1 & w2 both survive
    const notes = userDb.query<{ work_id: number; html: string }, []>("SELECT work_id, html FROM corpus.notes ORDER BY work_id").all();
    expect(notes).toEqual([
      { work_id: 1, html: "<p>Work 1 note</p>" },
      { work_id: 2, html: "<p>Work 2 note</p>" },
    ]);

    // 4. FTS5 finds segmented enclitic ("vild u" -> "vildu") and English
    const segHits = userDb.query<{ rowid: number }, []>("SELECT rowid FROM corpus.rows_fts WHERE src MATCH 'vild' LIMIT 5").all();
    expect(segHits).toHaveLength(5);

    // 5. Dictionary lookup across BOTH lang.dict_blocks (zoega) and corpus.dict_blocks (bellows)
    const langBlock = userDb.query<{ body: Uint8Array }, [string]>(
      "SELECT body FROM lang.dict_blocks WHERE first_fold <= ? ORDER BY first_fold DESC LIMIT 1",
    ).get("vit")!;
    const corpusBlock = userDb.query<{ body: Uint8Array }, [string]>(
      "SELECT body FROM corpus.dict_blocks WHERE first_fold <= ? ORDER BY first_fold DESC LIMIT 1",
    ).get("vit")!;
    expect(inflateBlock<DictHit>(langBlock.body)["vit"]!.entries.zoega).toHaveLength(1);
    expect(inflateBlock<DictHit>(corpusBlock.body)["vit"]!.entries.bellows).toHaveLength(1);

    // 6. User vocab joins against corpus.lemmas by stable natural key (lang, lemma, homograph)
    userDb.run("INSERT INTO vocab (lang, lemma, homograph, status, updated_at) VALUES ('non', 'vit', '', 2, 1000)");
    const knownIds = new Set(
      userDb.query<{ id: number }, []>(
        "SELECT l.id FROM corpus.lemmas l JOIN main.vocab v ON v.lang = 'non' AND v.lemma = l.lemma AND v.homograph = l.homograph WHERE v.status = 2",
      ).all().map((r) => r.id),
    );
    expect(knownIds.has(vitRow.id)).toBe(true);
    const firstRowBlob = userDb.query<{ lemmas_blob: Uint8Array }, []>("SELECT lemmas_blob FROM corpus.rows WHERE id = 1").get()!.lemmas_blob;
    const rowLids = decodeIdList(firstRowBlob);
    expect(rowLids).toContain(vitRow.id);
    userDb.close();
  });

  test("indexes Classical Chinese (no spaces) and Arabic (folded vowels/hamza) cleanly in FTS5", async () => {
    const dir = await makeTmp();

    // Classical Chinese: no whitespace between characters
    const lzhSite: ReaderSite = {
      id: "mini-lzh", name: "Mini LZH", shortName: "LZH", homeTitle: "LZH", description: "",
      eyebrow: "", lede: "", credits: "", corpus: "", searchHint: "", searchPlaceholder: "", countNote: "",
      sides: [{ id: "lzh", role: "source", label: "Chinese" }, { id: "en", role: "translation", label: "English", lang: "en" }],
      collections: [{ id: "c", title: "C" }], groups: ["G"],
      works: [{ slug: "b1", abbr: "B1", title: "B1", english: "B1", summary: "", collection: "c", group: "G", levels: [{ name: "Ch" }], sources: { lzh: "", en: "" } }],
      sourceNotes: {},
    };
    const lzhWork: Work = {
      slug: "b1",
      rows: [{
        id: "1",
        sides: {
          lzh: [{ key: "k1", kind: "stanza", lines: [[["學", [0]], ["而", [1]], ["時", [2]], ["習", [3]], ["之", [4]], "。"]] }],
          en: [{ key: "e1", kind: "prose", lines: ["To learn and practice in due time."] }],
        },
      }],
      analyses: [["學", "VERB", "e"], ["而", "CCONJ", "e"], ["時", "ADV", "e"], ["習", "VERB", "e"], ["之", "PRON", "e"]],
      notes: {},
    };
    const lzhLex: LemmaStat[] = ["學", "而", "時", "習", "之"].map((lemma, i) => ({
      lemma, morph: lzhWork.analyses[i]![1], count: 1, works: { b1: 1 }, occ: [], gloss: "",
    }));
    const lzhDbPath = join(dir, "corpus-mini-lzh.db");
    await buildCorpusPack({ site: lzhSite, pack: lzh, works: [lzhWork], lexicon: lzhLex, outPath: lzhDbPath });

    const lzhDb = new Database(lzhDbPath, { readonly: true });
    // Phrase search on CJK characters works cleanly with space-separated Han FTS tokens
    expect(lzhDb.query("SELECT rowid FROM rows_fts WHERE src MATCH '\"時 習\"'").all()).toHaveLength(1);
    lzhDb.close();

    // Arabic: unvocalized surface + vocalized clitic segments
    const araSite: ReaderSite = {
      id: "mini-ara", name: "Mini ARA", shortName: "ARA", homeTitle: "ARA", description: "",
      eyebrow: "", lede: "", credits: "", corpus: "", searchHint: "", searchPlaceholder: "", countNote: "",
      sides: [{ id: "ar", role: "source", label: "Arabic" }, { id: "en", role: "translation", label: "English", lang: "en" }],
      collections: [{ id: "c", title: "C" }], groups: ["G"],
      works: [{ slug: "p", abbr: "P", title: "P", english: "P", summary: "", collection: "c", group: "G", levels: [{ name: "Par" }], sources: { ar: "", en: "" } }],
      sourceNotes: {},
    };
    const araWork: Work = {
      slug: "p",
      rows: [{
        id: "1",
        continues: true,
        sides: {
          ar: [{ key: "a1", kind: "prose", lines: [[["وبالعلم", [0, 1, 2]], " ", ["العصبية", [3]]]] }],
          en: [{ key: "e1", kind: "prose", lines: ["And by knowledge, group feeling."] }],
        },
      }],
      analyses: [
        ["وَ", "CCONJ", "e", "وَ"],
        ["بِ", "ADP", "e", "بِ"],
        ["عِلْم", "NOUN", "e", "العِلْمِ"],
        ["عَصَبِيَّة", "NOUN", "e", "العَصَبِيَّةِ"],
      ],
      notes: {},
    };
    const araLex: LemmaStat[] = araWork.analyses.map((a) => ({
      lemma: a[0], morph: a[1], count: 1, works: { p: 1 }, occ: [], gloss: "",
    }));
    const araDbPath = join(dir, "corpus-mini-ara.db");
    await buildCorpusPack({ site: araSite, pack: ara, works: [araWork], lexicon: araLex, outPath: araDbPath });

    const araDb = new Database(araDbPath, { readonly: true });
    // Search for folded "العلم" matches segmented clitic cluster "وبالعلم" and "العصبيه" matches "العصبية"!
    expect(araDb.query("SELECT rowid FROM rows_fts WHERE src MATCH ?").all(ara.searchKey("العلم"))).toHaveLength(1);
    expect(araDb.query("SELECT rowid FROM rows_fts WHERE src MATCH ?").all(ara.searchKey("العصبيه"))).toHaveLength(1);
    expect(araDb.query<{ continues: number }, []>("SELECT continues FROM rows WHERE id = 1").get()!.continues).toBe(1);
    araDb.close();
  });

  test("throws if lexicon.json counts disagree with work tokens", async () => {
    const dir = await makeTmp();
    const site: ReaderSite = {
      id: "bad", name: "Bad", shortName: "Bad", homeTitle: "Bad", description: "",
      eyebrow: "", lede: "", credits: "", corpus: "", searchHint: "", searchPlaceholder: "", countNote: "",
      sides: [{ id: "it", role: "source", label: "Italian" }],
      collections: [{ id: "c", title: "C" }], groups: ["G"],
      works: [{ slug: "w", abbr: "W", title: "W", english: "W", summary: "", collection: "c", group: "G", levels: [{ name: "P" }], sources: { it: "" } }],
      sourceNotes: {},
    };
    const work: Work = {
      slug: "w",
      rows: [{ id: "1", sides: { it: [{ key: "u1", kind: "prose", lines: [[["amore", [0]]]] }] } }],
      analyses: [["amore", "NOUN", "e"]],
      notes: {},
    };
    const badLexicon: LemmaStat[] = [{ lemma: "amore", morph: "NOUN", count: 99, works: { w: 99 }, occ: [], gloss: "love" }];
    await expect(
      buildCorpusPack({ site, pack: ita, works: [work], lexicon: badLexicon, outPath: join(dir, "bad.db") }),
    ).rejects.toThrow(/counted 1 postings, expected 99/);
  });

  test("ensureUserDbSchema idempotently migrates legacy cards tables and backfills FSRS schedules", () => {
    const db = new Database(":memory:");
    // Simulate a legacy user.db created before cards gained per-card due_at / stability / difficulty / reviewed_at.
    db.exec(`
      CREATE TABLE vocab (
        lang TEXT NOT NULL,
        lemma TEXT NOT NULL,
        homograph TEXT NOT NULL DEFAULT '',
        status INTEGER NOT NULL DEFAULT 0,
        lookups INTEGER NOT NULL DEFAULT 0,
        due_at INTEGER,
        stability REAL,
        difficulty REAL,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (lang, lemma, homograph)
      ) WITHOUT ROWID;
      CREATE TABLE cards (
        id INTEGER PRIMARY KEY,
        lang TEXT NOT NULL,
        lemma TEXT NOT NULL,
        homograph TEXT NOT NULL DEFAULT '',
        corpus_id TEXT NOT NULL,
        work_slug TEXT NOT NULL,
        cite TEXT NOT NULL,
        tok_idx INTEGER NOT NULL,
        morph_ud TEXT,
        user_note TEXT,
        created_at INTEGER NOT NULL
      );
    `);
    db.run("INSERT INTO vocab VALUES ('it', 'arrecare', '', 1, 2, 20000, 3.0, 5.0, 15000)");
    db.run("INSERT INTO vocab VALUES ('it', 'vedere', '', 3, 1, NULL, NULL, NULL, 16000)");
    db.run("INSERT INTO cards VALUES (1, 'it', 'arrecare', '', 'machiavelli', 'discorsi-1', '1.0.1', 3, 'VERB', NULL, 10000)");
    db.run("INSERT INTO cards VALUES (2, 'it', 'vedere', '', 'machiavelli', 'discorsi-1', '1.0.2', 7, 'VERB VerbForm=Conv', NULL, 12000)");

    const adapter = {
      exec: (sql: string) => db.exec(sql),
      tableColumns: (table: string) => db.query<{ name: string }, []>(`PRAGMA table_info(${table})`).all().map((r) => r.name),
    };
    ensureUserDbSchema(adapter);

    const rows = db.query<{ id: number; due_at: number | null; stability: number | null; difficulty: number | null; reviewed_at: number | null }, []>(
      "SELECT id, due_at, stability, difficulty, reviewed_at FROM cards ORDER BY id",
    ).all();
    expect(rows).toEqual([
      { id: 1, due_at: 20000, stability: 3, difficulty: 5, reviewed_at: 15000 },
      { id: 2, due_at: 12000, stability: null, difficulty: null, reviewed_at: null },
    ]);

    // Subsequent per-card updates must not be clobbered by re-running ensureUserDbSchema on next boot.
    db.run("UPDATE cards SET due_at = 99999, stability = 7, difficulty = 3.5, reviewed_at = 50000 WHERE id = 2");
    ensureUserDbSchema(adapter);
    const after = db.query<{ due_at: number; stability: number }, []>("SELECT due_at, stability FROM cards WHERE id = 2").get()!;
    expect(after).toEqual({ due_at: 99999, stability: 7 });
    db.close();
  });
});
