// Strict parser for Stanza-tagged Han Feizi CoNLL-U files (corpora/hanfeizi/data/conllu/<slug>.conllu).
// Each sentence carries # sent_id, # row, optional # continues = true, and # text (the exact punctuated Wikisource
// sentence), followed by Han tokens aligned strictly to the Han characters of # text.

export interface StanzaToken {
  form: string;
  lemma: string;
  upos: string;
  xpos: string;
  feats: Record<string, string>;
}

export interface TaggedSentence {
  id: string;
  row: number;
  continues: boolean;
  /** Exact punctuated Wikisource sentence. */
  text: string;
  tokens: StanzaToken[];
}

export interface TaggedRow {
  row: number;
  continues: boolean;
  /** Exact punctuated text of the row (all sentences concatenated). */
  text: string;
  sentences: TaggedSentence[];
}

const HAN = /\p{Script=Han}/u;

const parsePairs = (field: string): Record<string, string> => {
  const out: Record<string, string> = {};
  if (!field || field === "_") return out;
  for (const pair of field.split("|")) {
    const eq = pair.indexOf("=");
    if (eq < 1) throw new Error(`Malformed feature "${pair}"`);
    out[pair.slice(0, eq)] = pair.slice(eq + 1);
  }
  return out;
};

/** Parses a chapter's CoNLL-U file into rows, checking that every sentence's tokens match # text's Han characters. */
export function parseChapterConllu(source: string, slug: string): TaggedRow[] {
  const sentences: TaggedSentence[] = [];
  let current: TaggedSentence | undefined;

  const close = () => {
    if (!current) return;
    if (!current.id || !current.row || !current.text) {
      throw new Error(`${slug}: incomplete sentence metadata before token lines`);
    }
    const expectedHan = [...current.text].filter((c) => HAN.test(c)).join("");
    const actualHan = current.tokens.map((t) => t.form).join("");
    if (actualHan !== expectedHan) {
      throw new Error(`${current.id}: tokens "${actualHan}" do not match Han characters of # text "${expectedHan}"`);
    }
    sentences.push(current);
    current = undefined;
  };

  for (const line of source.split("\n")) {
    if (!line) {
      close();
      continue;
    }
    if (line.startsWith("#")) {
      if (line.startsWith("# generator = ")) continue;
      const match = /^# (\S+) = (.*)$/u.exec(line);
      if (!match) throw new Error(`${slug}: unexpected comment line ${line}`);
      const [, key, value] = match as unknown as [string, string, string];
      if (key === "sent_id") {
        close();
        current = { id: value, row: 0, continues: false, text: "", tokens: [] };
      } else if (key === "row") {
        if (!current) throw new Error(`${slug}: # row outside sentence`);
        current.row = Number(value);
      } else if (key === "continues") {
        if (!current) throw new Error(`${slug}: # continues outside sentence`);
        current.continues = value === "true";
      } else if (key === "text") {
        if (!current) throw new Error(`${slug}: # text outside sentence`);
        current.text = value;
      } else {
        throw new Error(`${slug}: unexpected comment key ${key}`);
      }
      continue;
    }
    if (!current) throw new Error(`${slug}: token line outside sentence: ${line}`);
    const cols = line.split("\t");
    if (cols.length !== 10) throw new Error(`${current.id}: expected 10 CoNLL-U columns, got ${cols.length}`);
    const [, form, lemma, upos, xpos, feats] = cols as unknown as [string, string, string, string, string, string];
    current.tokens.push({ form, lemma, upos, xpos, feats: parsePairs(feats) });
  }
  close();

  const rows: TaggedRow[] = [];
  for (const sent of sentences) {
    const prev = rows.at(-1);
    if (prev && prev.row === sent.row) {
      if (prev.continues !== sent.continues) throw new Error(`${sent.id}: inconsistent # continues within row ${sent.row}`);
      prev.sentences.push(sent);
      prev.text += sent.text;
    } else {
      if (sent.row !== rows.length + 1) throw new Error(`${sent.id}: expected row ${rows.length + 1}, got ${sent.row}`);
      rows.push({ row: sent.row, continues: sent.continues, text: sent.text, sentences: [sent] });
    }
  }
  return rows;
}
