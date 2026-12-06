import { Database, type SQLQueryBindings } from "bun:sqlite";
import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import type { VocabStatus } from "../app/src/study";
import {
  createAccount,
  type D1Database,
  type D1PreparedStatement,
  deleteAccount,
  encodeSyncKey,
  sync,
  type SyncResponse,
  type VocabChoice,
} from "./sync";

const NOW = 1_000_000;
const DAY = 86_400_000;

/** D1's statement and batch API over an in-memory SQLite, with the production migration applied. */
async function d1(): Promise<{ raw: Database; db: D1Database }> {
  const raw = new Database(":memory:");
  raw.run(await Bun.file(join(import.meta.dir, "migrations", "0001_sync.sql")).text());
  type Statement = D1PreparedStatement & { rows(): Record<string, unknown>[] };
  const statement = (sql: string, params: SQLQueryBindings[] = []): Statement => ({
    bind: (...values) => statement(sql, values as SQLQueryBindings[]),
    first: async <T>() => raw.query(sql).get(...params) as T | null,
    run: async () => raw.query(sql).run(...params),
    rows: () => raw.query(sql).all(...params) as Record<string, unknown>[],
  });
  const db: D1Database = {
    prepare: (sql) => statement(sql),
    batch: async <T>(stmts: D1PreparedStatement[]) =>
      raw.transaction(() => stmts.map((s) => ({ results: (s as Statement).rows() as T[] })))(),
  };
  return { raw, db };
}

async function account() {
  const { raw, db } = await d1();
  const res = await createAccount(db, NOW);
  expect(res.status).toBe(201);
  const { key } = (await res.json()) as { key: string };
  return { raw, db, key };
}

const request = (method: string, key: string | null, body?: string) =>
  new Request("https://reader.example/api/sync", {
    method,
    headers: key === null ? {} : { Authorization: `Bearer ${key}` },
    ...(body === undefined ? {} : { body }),
  });

async function push(db: D1Database, key: string, body: object, now = NOW): Promise<SyncResponse> {
  const res = await sync(db, request("POST", key, JSON.stringify(body)), now);
  expect(res.status).toBe(200);
  return (await res.json()) as SyncResponse;
}

const word = (lemma: string, status: number, at: number): VocabChoice => ({ lang: "grc", lemma, homograph: "", status: status as VocabStatus, at });
const pull = async (db: D1Database, key: string) => (await push(db, key, { since: 0, vocab: [], grammar: [] })).vocab;

describe("sync", () => {
  test("a second device pulls what the first pushed, and its cursor then skips it", async () => {
    const { db, key } = await account();
    const first = await push(db, key, { since: 0, vocab: [word("λόγος", 3, 900)], grammar: [] });
    expect(first).toEqual({ cursor: 1, vocab: [word("λόγος", 3, 900)], grammar: [] });

    const second = await push(db, key, { since: 0, vocab: [], grammar: [] });
    expect(second).toEqual({ cursor: 2, vocab: [word("λόγος", 3, 900)], grammar: [] });
    expect((await push(db, key, { since: second.cursor, vocab: [], grammar: [] })).vocab).toEqual([]);
  });

  test("the later choice wins, a reset to New included, and equal times keep the higher status", async () => {
    const { db, key } = await account();
    const since = 0;
    await push(db, key, { since, vocab: [word("a", 3, 500), word("b", 3, 500)], grammar: [{ lang: "grc", feat: "Mood=Opt", status: 1, at: 500 }] });
    await push(db, key, {
      since,
      vocab: [word("a", 1, 400), word("b", 0, 600), word("b", 1, 600)],
      grammar: [{ lang: "grc", feat: "Mood=Opt", status: 0, at: 700 }],
    });
    const state = await push(db, key, { since, vocab: [], grammar: [] });
    expect(state.vocab.toSorted((x, y) => x.lemma.localeCompare(y.lemma))).toEqual([word("a", 3, 500), word("b", 1, 600)]);
    expect(state.grammar).toEqual([{ lang: "grc", feat: "Mood=Opt", status: 0, at: 700 }]);
  });

  test("a choice dated ahead of the server is stored as made when it arrived", async () => {
    const { db, key } = await account();
    const echoed = await push(db, key, { since: 0, vocab: [word("a", 3, NOW + DAY)], grammar: [] });
    expect(echoed.vocab).toEqual([word("a", 3, NOW)]);
    await push(db, key, { since: 0, vocab: [word("a", 1, NOW + 1)], grammar: [] }, NOW + 2);
    expect(await pull(db, key)).toEqual([word("a", 1, NOW + 1)]);
  });

  test("accepts a key typed in lower case with dashes, and refuses unknown keys and malformed bodies", async () => {
    const { db, key } = await account();
    const typed = key.toLowerCase().replace(/(.{4})(?=.)/g, "$1-");
    expect((await push(db, typed, { since: 0, vocab: [], grammar: [] })).cursor).toBe(1);

    const empty = JSON.stringify({ since: 0, vocab: [], grammar: [] });
    for (const bad of [null, "nonsense", encodeSyncKey(new Uint8Array(16))]) {
      expect((await sync(db, request("POST", bad, empty), NOW)).status).toBe(401);
    }
    for (const body of [
      "{",
      JSON.stringify({ since: -1, vocab: [], grammar: [] }),
      JSON.stringify({ since: 0, vocab: [word("a", 2, 1)], grammar: [] }),
      JSON.stringify({ since: 0, vocab: [{ lang: "grc", lemma: "a", status: 1, at: 1 }], grammar: [] }),
      JSON.stringify({ since: 0, vocab: Array.from({ length: 5001 }, (_, i) => word(`w${i}`, 1, 1)), grammar: [] }),
    ]) {
      expect((await sync(db, request("POST", key, body), NOW)).status).toBe(400);
    }
  });

  test("deleting an account removes its statuses and retires its key", async () => {
    const { raw, db, key } = await account();
    const other = await account();
    await push(db, key, { since: 0, vocab: [word("a", 3, 1)], grammar: [{ lang: "grc", feat: "Case=Dat", status: 1, at: 1 }] });

    expect((await deleteAccount(db, request("DELETE", key))).status).toBe(204);
    expect((await sync(db, request("POST", key, JSON.stringify({ since: 0, vocab: [], grammar: [] })), NOW)).status).toBe(401);
    expect(raw.query("SELECT (SELECT COUNT(*) FROM vocab) + (SELECT COUNT(*) FROM grammar) + (SELECT COUNT(*) FROM accounts) AS n").get())
      .toEqual({ n: 0 });
    expect((await push(other.db, other.key, { since: 0, vocab: [], grammar: [] })).cursor).toBe(1);
  });
});
