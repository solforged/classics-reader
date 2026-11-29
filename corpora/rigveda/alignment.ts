// Canonical Aufrecht (VedaWeb) normalization and stanza-local DCS alignment for the Rigveda.
import { parseConllu, type DcsWord } from "../../packs/san/build/conllu";

export interface AufrechtStanza {
  stanza: number;
  lines: string[];
}

export interface AlignedRigvedaToken {
  form: string;
  words: DcsWord[];
  unanalysed?: true;
}

export interface AlignedRigvedaStanza {
  stanza: number;
  lines: AlignedRigvedaToken[][];
}

export interface HymnAlignmentStats {
  tokens: number;
  aligned: number;
  rejected: number;
  unannotated: number;
}

/**
 * Normalizes VedaWeb's Aufrecht ISO-15919 + Vedic pitch-accent transcription into canonical unaccented IAST
 * matching packs/san/script.ts (so Devanagari rendering is exact, including retroflex ळ and Vedic pluta ३).
 */
export function normalizeAufrecht(text: string): string {
  // Strip TITUS editorial brackets on RV 4.14.5 and repair the single exclamation typo in RV 8.60.15 (DCS confirms mātroḥ).
  // Protect palatal ś/Ś before NFD accent stripping, since NFD decomposes ś into s + combining acute (U+0301).
  let s = text
    .replaceAll("\\!\\", "")
    .replaceAll("//", "")
    .replaceAll("māt!róḥ", "mātróḥ")
    .normalize("NFC")
    .replaceAll("ś", "\uE001")
    .replaceAll("Ś", "\uE002")
    .normalize("NFD")
    // Drop Vedic pitch accents (grave U+0300, acute U+0301); keep macrons, underdots, candrabindu, and vocalic rings.
    .replace(/[\u0300\u0301]/gu, "")
    .normalize("NFC")
    .replaceAll("\uE001", "ś")
    .replaceAll("\uE002", "Ś");
  // Convert Aufrecht's dotted ḷ (U+1E37 = Vedic retroflex lateral ळ) BEFORE converting vocalic l̥ -> ḷ (ऌ).
  s = s.replaceAll("\u1E37", "ḻ");
  // Aufrecht encodes long vocalic ṝ as double r̥r̥ (e.g. pitr̥r̥ṇām, stotr̥r̥n) or r̥̄.
  s = s.replace(/r\u0325r\u0325/gu, "ṝ");
  s = s.replace(/r(?:\u0325\u0304|\u0304\u0325)/gu, "ṝ").replace(/r\u0325/gu, "ṛ");
  s = s.replace(/l(?:\u0325\u0304|\u0304\u0325)/gu, "ḹ").replace(/l\u0325/gu, "ḷ");
  // Remove editorial hiatus dot marker (`makṣv .itthā` -> `makṣv itthā`).
  s = s.replace(/\s+\./gu, " ");
  s = s.replaceAll("ṁ", "ṃ");
  return s.replace(/\s+/g, " ").trim().normalize("NFC");
}

/** Repairs DCS legacy halfwidth code points in Rigveda forms (intervocalic/pre-h U+FFB1 is Vedic ḻ; k\uFFB1p is ḷ). */
export function repairDcsForm(text: string): string {
  return text
    .replace(/\uFFDE/gu, "ṝ")
    .replace(/(?<=[k])\uFFB1(?=[p])/gu, "ḷ")
    .replace(/\uFFB1/gu, "ḻ")
    .normalize("NFC");
}

/** Parses VedaWeb's aufrecht.csv into a map from "MM.HHH" hymn keys to ordered stanzas. */
export function parseAufrecht(csv: string): Map<string, AufrechtStanza[]> {
  const byStanza = new Map<string, string[]>();
  for (const rawLine of csv.trim().split(/\r?\n/)) {
    if (!rawLine) continue;
    const [id, , text] = rawLine.split("\t");
    if (!id || text === undefined) throw new Error(`Malformed Aufrecht row: ${rawLine}`);
    const list = byStanza.get(id);
    if (list) list.push(text);
    else byStanza.set(id, [text]);
  }
  const byHymn = new Map<string, AufrechtStanza[]>();
  for (const [id, rawLines] of byStanza) {
    const m = /^(\d{2}\.\d{3})\.(\d{2})$/.exec(id);
    if (!m) throw new Error(`Invalid Aufrecht stanza id: ${id}`);
    const hymnKey = m[1]!;
    const stanza = Number(m[2]);
    const list = byHymn.get(hymnKey) ?? [];
    list.push({ stanza, lines: rawLines.map(normalizeAufrecht) });
    byHymn.set(hymnKey, list);
  }
  for (const list of byHymn.values()) list.sort((a, b) => a.stanza - b.stanza);
  return byHymn;
}

/** Parses VedaWeb's griffith.csv into a map from "MM.HHH.SS" stanza ids to Griffith's English text. */
export function parseGriffith(csv: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const rawLine of csv.trim().split(/\r?\n/)) {
    if (!rawLine) continue;
    const tab = rawLine.indexOf("\t");
    if (tab < 1) throw new Error(`Malformed Griffith row: ${rawLine}`);
    const id = rawLine.slice(0, tab);
    const text = rawLine.slice(tab + 1).trim();
    if (out.has(id)) throw new Error(`Duplicate Griffith stanza: ${id}`);
    out.set(id, text);
  }
  return out;
}

/** Parses VedaWeb's addressees.json into crisp English hymn headings ("MM.HHH" -> heading). */
export function parseAddressees(json: string): Map<string, string> {
  const raw = JSON.parse(json) as Record<string, readonly (readonly [string, string])[]>;
  const out = new Map<string, string>();
  for (const [key, pairs] of Object.entries(raw)) {
    const en = pairs[0]?.[1]?.trim().replace(/\.+$/u, "");
    if (!en) continue;
    out.set(key, en[0]!.toUpperCase() + en.slice(1));
  }
  return out;
}

// Single documented DCS source blank in RV 10.4 (sent_id 609359_1, token 5: FORM=_ with LEMMA=pra, Aufrecht `prá`).
const RV_10_4_BLANK_TARGET = "5\t_\tpra\tADP\t_\t_\t6\tadvmod\t_\tLemmaId=216277|OccId=4295116|Unsandhied=_";
const RV_10_4_BLANK_FIXED = "5\tpra\tpra\tADP\t_\t_\t6\tadvmod\t_\tLemmaId=216277|OccId=4295116|Unsandhied=pra";

/** Phonological comparison units used strictly for aligning DCS words to Aufrecht sandhied surface tokens. */
function cmpLetters(text: string): string[] {
  const norm = text
    .normalize("NFC")
    .toLowerCase()
    .replaceAll("ḻ", "ḍ")
    .replaceAll("cch", "ch")
    .replaceAll("m\u0310", "m")
    .replace(/[ṁṃṅñṇn]/gu, "m")
    // Avagraha stands for an elided initial a- after final -e / -o; mapping it to "a" aligns `rāyo 'vaniḥ` cleanly.
    .replace(/[’']/gu, "a")
    .replace(/[-3]/gu, "");
  return norm.match(/ai|au|kh|gh|ch|jh|ṭh|ḍh|th|dh|ph|bh|./gu) ?? [];
}

/** Semi-global alignment placing a DCS chunk onto its best matching substring in the hymn's Aufrecht letter stream. */
function alignLocal(
  src: readonly string[],
  tgt: readonly string[],
  used: Uint8Array,
  preferPos: number,
): { start: number; end: number; dist: number; map: Int32Array } {
  const n = src.length;
  const m = tgt.length;
  const w = m + 1;
  const prev = new Int32Array(w);
  const curr = new Int32Array(w);
  const dir = new Uint8Array((n + 1) * w);
  const EDIT = 100;
  const USED_PEN = 45;

  for (let i = 1; i <= n; i++) {
    curr[0] = i * EDIT;
    dir[i * w] = 2;
    const sc = src[i - 1]!;
    for (let j = 1; j <= m; j++) {
      const subCost = (sc === tgt[j - 1] ? 0 : EDIT) + (used[j - 1] ? USED_PEN : 0);
      let best = prev[j - 1]! + subCost;
      let d = 1;
      const up = prev[j]! + EDIT;
      if (up < best) { best = up; d = 2; }
      const left = curr[j - 1]! + EDIT + (used[j - 1] ? USED_PEN : 0);
      if (left < best) { best = left; d = 3; }
      curr[j] = best;
      dir[i * w + j] = d;
    }
    prev.set(curr);
  }

  let bestJ = 0;
  let bestScore = Infinity;
  const wantEnd = preferPos + n;
  for (let j = 1; j <= m; j++) {
    const score = prev[j]! * 10000 + Math.abs(j - wantEnd);
    if (score < bestScore) { bestScore = score; bestJ = j; }
  }

  const map = new Int32Array(n).fill(-1);
  let i = n;
  let j = bestJ;
  let rawEdits = 0;
  while (i > 0) {
    const d = dir[i * w + j]!;
    if (d === 1) {
      if (src[i - 1] !== tgt[j - 1]) rawEdits++;
      map[--i] = --j;
    } else if (d === 2) {
      rawEdits++;
      i--;
    } else {
      rawEdits++;
      j--;
    }
  }
  return { start: j, end: bestJ, dist: rawEdits, map };
}

function editDistance(a: readonly string[], b: readonly string[]): number {
  const n = a.length;
  const m = b.length;
  const prev = new Int32Array(m + 1);
  const curr = new Int32Array(m + 1);
  for (let j = 0; j <= m; j++) prev[j] = j;
  for (let i = 1; i <= n; i++) {
    curr[0] = i;
    for (let j = 1; j <= m; j++) {
      curr[j] = Math.min(
        prev[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
        prev[j]! + 1,
        curr[j - 1]! + 1,
      );
    }
    prev.set(curr);
  }
  return prev[m]!;
}

/**
 * Aligns a DCS Rigveda hymn's CoNLL-U sentences onto Aufrecht's canonical Śākala Saṃhitā stanzas.
 * Rejects any token assignment exceeding the sandhi edit threshold rather than attaching an unrelated analysis.
 */
export function alignRigvedaHymn(
  mandala: number,
  hymn: number,
  stanzas: readonly AufrechtStanza[],
  dcsRaw: string,
): { stanzas: AlignedRigvedaStanza[]; stats: HymnAlignmentStats } {
  let source = dcsRaw;
  if (mandala === 10 && hymn === 4) {
    if (!source.includes(RV_10_4_BLANK_TARGET)) throw new Error("Changed DCS RV 10.4 blank-form exception");
    source = source.replace(RV_10_4_BLANK_TARGET, RV_10_4_BLANK_FIXED);
  }

  const sentences = parseConllu(source);

  interface FlatToken {
    form: string;
    words: DcsWord[];
    letters: string[];
    occIds: Set<string>;
  }
  const flatTokens: FlatToken[] = [];
  const tgtLetters: string[] = [];
  const tgtOwners: number[] = [];

  const structured: { stanza: number; lines: FlatToken[][] }[] = stanzas.map((st) => ({
    stanza: st.stanza,
    lines: st.lines.map((line) =>
      line.trim().split(/\s+/).filter(Boolean).map((form) => {
        const letters = cmpLetters(form);
        const ti = flatTokens.length;
        tgtLetters.push(...letters);
        for (let k = 0; k < letters.length; k++) tgtOwners.push(ti);
        const tok: FlatToken = { form, words: [], letters, occIds: new Set() };
        flatTokens.push(tok);
        return tok;
      }),
    ),
  }));

  const used = new Uint8Array(tgtLetters.length);
  let cursor = 0;

  for (const sent of sentences) {
    const words = sent.tokens.flatMap((t) => t.words);
    // Split rare multi-stanza sentences (e.g. RV 1.149 where stanza 4 is placed out of order) so each clause snaps cleanly.
    const chunks: DcsWord[][] = words.length <= 28
      ? [words]
      : Array.from({ length: Math.ceil(words.length / 14) }, (_, k) => words.slice(k * 14, (k + 1) * 14));

    for (const chunk of chunks) {
      const srcLetters: string[] = [];
      const wStarts = chunk.map((w) => {
        const st = srcLetters.length;
        srcLetters.push(...cmpLetters(repairDcsForm(w.misc.Unsandhied || w.form)));
        return st;
      });
      if (!srcLetters.length || !tgtLetters.length) continue;

      const res = alignLocal(srcLetters, tgtLetters, used, cursor);
      if (res.dist > srcLetters.length * 0.35) continue;
      for (let k = res.start; k < res.end; k++) used[k] = 1;
      cursor = res.end;

      for (let wi = 0; wi < chunk.length; wi++) {
        const pStart = wStarts[wi]!;
        const pEnd = wi + 1 < chunk.length ? wStarts[wi + 1]! : srcLetters.length;
        const counts = new Map<number, number>();
        for (let p = pStart; p < pEnd; p++) {
          const tj = res.map[p]!;
          if (tj >= 0) {
            const owner = tgtOwners[tj]!;
            counts.set(owner, (counts.get(owner) ?? 0) + 1);
          }
        }
        let bestOwner = -1;
        let bestCount = 0;
        for (const [owner, count] of counts) {
          if (count > bestCount) { bestCount = count; bestOwner = owner; }
        }
        if (bestOwner >= 0) {
          const tok = flatTokens[bestOwner]!;
          const oid = chunk[wi]!.misc.OccId ?? `${sent.id}:${chunk[wi]!.id}`;
          if (!tok.occIds.has(oid)) {
            tok.occIds.add(oid);
            tok.words.push(chunk[wi]!);
          }
        }
      }
    }
  }

  const stats: HymnAlignmentStats = { tokens: 0, aligned: 0, rejected: 0, unannotated: 0 };
  const alignedStanzas: AlignedRigvedaStanza[] = structured.map((st) => ({
    stanza: st.stanza,
    lines: st.lines.map((line) =>
      line.map((tok): AlignedRigvedaToken => {
        stats.tokens++;
        if (!tok.words.length) {
          stats.unannotated++;
          return { form: tok.form, words: [], unanalysed: true };
        }
        const wordLetters = tok.words.flatMap((w) => cmpLetters(repairDcsForm(w.misc.Unsandhied || w.form)));
        const dist = editDistance(wordLetters, tok.letters);
        const threshold = 2 * tok.words.length + 1;
        if (dist <= threshold) {
          stats.aligned++;
          return { form: tok.form, words: tok.words };
        }
        stats.rejected++;
        return { form: tok.form, words: [], unanalysed: true };
      }),
    ),
  }));

  return { stanzas: alignedStanzas, stats };
}
