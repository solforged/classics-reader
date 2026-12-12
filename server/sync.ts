// Word and grammar status sync on D1, served by Pages Functions (functions/api/*). A sync key is the whole credential:
// 128 random bits, shown to the learner as 26 Crockford base32 characters and stored only as a SHA-256.
import { VOCAB_LABELS, type VocabStatus } from "../app/src/study";

/** The part of Cloudflare's D1 binding this module uses. */
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T>(): Promise<T | null>;
  run(): Promise<unknown>;
}

export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch<T = Record<string, unknown>>(statements: D1PreparedStatement[]): Promise<{ results: T[] }[]>;
}

/** What Pages hands a Function: the request and the bindings in wrangler.toml. */
export interface SyncContext {
  request: Request;
  env: { SYNC_DB: D1Database };
}

/** A status a learner chose for a word, and when (ms since epoch). */
export interface VocabChoice {
  lang: string;
  lemma: string;
  homograph: string;
  status: VocabStatus;
  at: number;
}

/** A status a learner chose for a grammar feature (`Mood=Opt`), and when. */
export interface GrammarChoice {
  lang: string;
  feat: string;
  status: VocabStatus;
  at: number;
}

/** `POST /api/sync`: the choices made since the last sync, and the cursor it returned (0 the first time). */
export interface SyncRequest {
  since: number;
  vocab: VocabChoice[];
  grammar: GrammarChoice[];
}

/** Every stored choice newer than `since`, the device's own included as stored, and the cursor to send next time. */
export interface SyncResponse {
  cursor: number;
  vocab: VocabChoice[];
  grammar: GrammarChoice[];
  /** Present when more rows remain beyond the per-response cap; repeat the pull with `since: cursor`. */
  hasMore?: true;
}

const MAX_BODY_BYTES = 1 << 20;
const MAX_CHOICES = 5000;
/** Per-table row cap on `POST /api/sync` pulls (always >= MAX_CHOICES so every single `seq` batch fits in one page). */
export const MAX_PULL_ROWS = 10_000;

const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const KEY_BYTES = 16;
const KEY_CHARS = 26;

/** Writes key bytes as Crockford base32; the last character carries two zero bits of padding. */
export function encodeSyncKey(bytes: Uint8Array): string {
  let out = "";
  let acc = 0;
  let bits = 0;
  for (const byte of bytes) {
    acc = (acc << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      bits -= 5;
      out += CROCKFORD[(acc >> bits) & 31];
    }
    acc &= (1 << bits) - 1;
  }
  return bits ? out + CROCKFORD[(acc << (5 - bits)) & 31] : out;
}

/** Reads a key as a learner might type it: any case, spaces or dashes, O for 0, I or L for 1. Null if not a key. */
export function parseSyncKey(text: string): Uint8Array<ArrayBuffer> | null {
  const chars = text.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
  if (chars.length !== KEY_CHARS) return null;
  const bytes = new Uint8Array(KEY_BYTES);
  let acc = 0;
  let bits = 0;
  let i = 0;
  for (const ch of chars) {
    const value = CROCKFORD.indexOf(ch);
    if (value < 0) return null;
    acc = (acc << 5) | value;
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      bytes[i++] = (acc >> bits) & 255;
      acc &= (1 << bits) - 1;
    }
  }
  return acc === 0 ? bytes : null;
}

async function keyHash(key: Uint8Array<ArrayBuffer>): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", key));
  return Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("");
}

const isText = (v: unknown, min: number, max: number): v is string => typeof v === "string" && v.length >= min && v.length <= max;
const isTime = (v: unknown): v is number => Number.isSafeInteger(v) && (v as number) >= 0;
const isStatus = (v: unknown): v is VocabStatus => typeof v === "number" && Object.hasOwn(VOCAB_LABELS, v);

/**
 * Parses a sync body into choices with only the known fields, or says what is wrong with it. Each `at` is capped at
 * `now`, so a device whose clock runs ahead cannot outrank choices made after it on other devices.
 */
export function parseSyncRequest(body: unknown, now: number): SyncRequest | string {
  if (typeof body !== "object" || body === null) return "body must be an object";
  const { since, vocab, grammar } = body as Record<string, unknown>;
  if (!isTime(since)) return "since must be a non-negative integer";
  if (!Array.isArray(vocab) || !Array.isArray(grammar)) return "vocab and grammar must be arrays";
  if (vocab.length + grammar.length > MAX_CHOICES) return `at most ${MAX_CHOICES} choices per sync`;
  const out: SyncRequest = { since, vocab: [], grammar: [] };
  for (const choice of vocab as unknown[]) {
    const { lang, lemma, homograph, status, at } = (choice ?? {}) as Record<string, unknown>;
    if (!isText(lang, 1, 32) || !isText(lemma, 1, 256) || !isText(homograph, 0, 64) || !isStatus(status) || !isTime(at)) {
      return "malformed vocab choice";
    }
    out.vocab.push({ lang, lemma, homograph, status, at: Math.min(at, now) });
  }
  for (const choice of grammar as unknown[]) {
    const { lang, feat, status, at } = (choice ?? {}) as Record<string, unknown>;
    if (!isText(lang, 1, 32) || !isText(feat, 1, 128) || !isStatus(status) || !isTime(at)) return "malformed grammar choice";
    out.grammar.push({ lang, feat, status, at: Math.min(at, now) });
  }
  return out;
}

// The merge rule runs inside the upsert, so two syncs of one account cannot interleave a read and a write. The later
// choice wins; at equal times the higher status does, so every device ends on the same one in whatever order they sync.
// Joining `accounts` stamps the sync's seq and writes nothing for an account deleted since it authenticated.
const supersedes = (table: string) =>
  `excluded.at > ${table}.at OR (excluded.at = ${table}.at AND excluded.status > ${table}.status)`;

const UPSERT_VOCAB = `INSERT INTO vocab (account_id, lang, lemma, homograph, status, at, seq)
SELECT a.id, json_extract(c.value, '$.lang'), json_extract(c.value, '$.lemma'), json_extract(c.value, '$.homograph'),
  json_extract(c.value, '$.status'), json_extract(c.value, '$.at'), a.seq
FROM accounts a, json_each(?2) c WHERE a.id = ?1
ON CONFLICT (account_id, lang, lemma, homograph) DO UPDATE SET status = excluded.status, at = excluded.at, seq = excluded.seq
WHERE ${supersedes("vocab")}`;

const UPSERT_GRAMMAR = `INSERT INTO grammar (account_id, lang, feat, status, at, seq)
SELECT a.id, json_extract(c.value, '$.lang'), json_extract(c.value, '$.feat'),
  json_extract(c.value, '$.status'), json_extract(c.value, '$.at'), a.seq
FROM accounts a, json_each(?2) c WHERE a.id = ?1
ON CONFLICT (account_id, lang, feat) DO UPDATE SET status = excluded.status, at = excluded.at, seq = excluded.seq
WHERE ${supersedes("grammar")}`;

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });
}

const unauthorized = () => json({ error: "unknown sync key" }, 401, { "WWW-Authenticate": "Bearer" });
const unsupportedMediaType = () => json({ error: "Content-Type must be application/json" }, 415);

function isJsonContentType(request: Request): boolean {
  const header = request.headers.get("Content-Type");
  if (!header) return false;
  return header.split(";", 1)[0]!.trim().toLowerCase() === "application/json";
}

type BodyReadResult =
  | { ok: true; text: string }
  | { ok: false; status: 400 | 413; error: string };

async function readBoundedText(request: Request, maxBytes: number): Promise<BodyReadResult> {
  const contentLength = request.headers.get("Content-Length");
  if (contentLength !== null) {
    const trimmed = contentLength.trim();
    if (trimmed.length > 0) {
      const declared = Number(trimmed);
      if (Number.isFinite(declared) && declared > maxBytes) {
        return { ok: false, status: 413, error: "sync body too large" };
      }
    }
  }
  if (!request.body) return { ok: true, text: "" };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => {});
        return { ok: false, status: 413, error: "sync body too large" };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return { ok: true, text: new TextDecoder("utf-8", { fatal: true }).decode(combined) };
  } catch {
    return { ok: false, status: 400, error: "body must be valid UTF-8 JSON" };
  }
}

/** The account a `Bearer <sync key>` header names, or null. */
async function authenticate(db: D1Database, request: Request): Promise<number | null> {
  const header = request.headers.get("Authorization");
  const key = header?.startsWith("Bearer ") ? parseSyncKey(header.slice(7)) : null;
  if (!key) return null;
  const row = await db.prepare("SELECT id FROM accounts WHERE key_hash = ?").bind(await keyHash(key)).first<{ id: number }>();
  return row?.id ?? null;
}

/** `POST /api/accounts`: a new account and its key, which the server cannot show again. */
export async function createAccount(db: D1Database, request: Request, now: number): Promise<Response> {
  if (!isJsonContentType(request)) return unsupportedMediaType();
  const key = crypto.getRandomValues(new Uint8Array(KEY_BYTES));
  await db.prepare("INSERT INTO accounts (key_hash, created_at) VALUES (?, ?)").bind(await keyHash(key), now).run();
  return json({ key: encodeSyncKey(key) }, 201);
}

/** `DELETE /api/accounts`: removes the key's account and every status stored for it. */
export async function deleteAccount(db: D1Database, request: Request): Promise<Response> {
  const accountId = await authenticate(db, request);
  if (accountId === null) return unauthorized();
  await db.batch([
    db.prepare("DELETE FROM vocab WHERE account_id = ?").bind(accountId),
    db.prepare("DELETE FROM grammar WHERE account_id = ?").bind(accountId),
    db.prepare("DELETE FROM accounts WHERE id = ?").bind(accountId),
  ]);
  return new Response(null, { status: 204 });
}

interface SeqVocabRow extends VocabChoice {
  seq: number;
}

interface SeqGrammarRow extends GrammarChoice {
  seq: number;
}

/** `POST /api/sync`: merges the device's choices and returns stored changes after its cursor, in one transaction. */
export async function sync(
  db: D1Database,
  request: Request,
  now: number,
  maxPullRows = MAX_PULL_ROWS,
): Promise<Response> {
  if (!isJsonContentType(request)) return unsupportedMediaType();
  const accountId = await authenticate(db, request);
  if (accountId === null) return unauthorized();

  const bodyRead = await readBoundedText(request, MAX_BODY_BYTES);
  if (!bodyRead.ok) return json({ error: bodyRead.error }, bodyRead.status);
  let body: unknown;
  try {
    body = JSON.parse(bodyRead.text);
  } catch {
    return json({ error: "body must be JSON" }, 400);
  }
  const req = parseSyncRequest(body, now);
  if (typeof req === "string") return json({ error: req }, 400);

  const limit = Math.max(1, maxPullRows);
  const pullVocab = db
    .prepare("SELECT lang, lemma, homograph, status, at, seq FROM vocab WHERE account_id = ? AND seq > ? ORDER BY seq, lang, lemma, homograph LIMIT ?")
    .bind(accountId, req.since, limit + 1);
  const pullGrammar = db
    .prepare("SELECT lang, feat, status, at, seq FROM grammar WHERE account_id = ? AND seq > ? ORDER BY seq, lang, feat LIMIT ?")
    .bind(accountId, req.since, limit + 1);

  const hasWrites = req.vocab.length > 0 || req.grammar.length > 0;
  let accountSeq: number | undefined;
  let rawVocab: SeqVocabRow[];
  let rawGrammar: SeqGrammarRow[];

  if (hasWrites) {
    const stmts: D1PreparedStatement[] = [
      db.prepare("UPDATE accounts SET seq = seq + 1, synced_at = ?2 WHERE id = ?1 RETURNING seq").bind(accountId, now),
    ];
    if (req.vocab.length > 0) stmts.push(db.prepare(UPSERT_VOCAB).bind(accountId, JSON.stringify(req.vocab)));
    if (req.grammar.length > 0) stmts.push(db.prepare(UPSERT_GRAMMAR).bind(accountId, JSON.stringify(req.grammar)));
    stmts.push(pullVocab, pullGrammar);

    const results = await db.batch(stmts);
    accountSeq = (results[0]?.results[0] as { seq: number } | undefined)?.seq;
    rawVocab = results.at(-2)!.results as unknown as SeqVocabRow[];
    rawGrammar = results.at(-1)!.results as unknown as SeqGrammarRow[];
  } else {
    // Read-only poll: skip bumping accounts.seq and skip empty upserts.
    const [acct, vocabRes, grammarRes] = await db.batch([
      db.prepare("SELECT seq FROM accounts WHERE id = ?").bind(accountId),
      pullVocab,
      pullGrammar,
    ]);
    accountSeq = (acct?.results[0] as { seq: number } | undefined)?.seq;
    rawVocab = vocabRes!.results as unknown as SeqVocabRow[];
    rawGrammar = grammarRes!.results as unknown as SeqGrammarRow[];
  }

  // Deleted between authenticating and this batch.
  if (accountSeq === undefined) return unauthorized();

  const vocabOverflow = rawVocab.length > limit;
  const grammarOverflow = rawGrammar.length > limit;

  let cursor = accountSeq;
  let hasMore = false;
  let pageVocab = rawVocab;
  let pageGrammar = rawGrammar;

  if (vocabOverflow || grammarOverflow) {
    hasMore = true;
    const cutSeq = Math.min(
      vocabOverflow ? rawVocab[limit]!.seq : Infinity,
      grammarOverflow ? rawGrammar[limit]!.seq : Infinity,
    );
    const beforeCutVocab = rawVocab.filter((row) => row.seq < cutSeq);
    const beforeCutGrammar = rawGrammar.filter((row) => row.seq < cutSeq);
    if (beforeCutVocab.length > 0 || beforeCutGrammar.length > 0) {
      pageVocab = beforeCutVocab;
      pageGrammar = beforeCutGrammar;
      cursor = cutSeq - 1;
    } else {
      pageVocab = rawVocab.slice(0, limit);
      pageGrammar = rawGrammar.slice(0, limit);
      cursor = cutSeq;
    }
  }

  const response: SyncResponse = {
    cursor,
    vocab: pageVocab.map(({ lang, lemma, homograph, status, at }) => ({ lang, lemma, homograph, status, at })),
    grammar: pageGrammar.map(({ lang, feat, status, at }) => ({ lang, feat, status, at })),
    ...(hasMore ? { hasMore: true as const } : {}),
  };
  return json(response);
}
