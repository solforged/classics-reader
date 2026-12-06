# Status sync

Pages Functions under [`functions/api/`](../functions/api/) keep word and grammar statuses in step across devices under a sync key, stored in the D1 database `classics-reader-sync` ([`server/sync.ts`](../server/sync.ts)).

| Route | Does |
|---|---|
| `POST /api/accounts` | Returns `{ key }`, a new sync key. The server keeps only its SHA-256 and cannot show it again. |
| `DELETE /api/accounts` | Removes the key's account and every status stored for it. |
| `POST /api/sync` | Takes `{ since, vocab, grammar }`, the choices made since the cursor `since` (0 the first time), and returns `{ cursor, vocab, grammar }`, every stored choice newer than `since`, the device's own included. |

`/api/accounts` (`DELETE`) and `/api/sync` take the key as `Authorization: Bearer <key>`, in any case, with spaces or dashes. For each word or feature the later choice wins, and at equal times the higher status. A choice dated after the server received it counts as made on arrival.

## Create the database

Deploys refuse to run until the database exists. Create it once, put the printed `database_id` in [`wrangler.toml`](../wrangler.toml) in place of `local-only`, and give `CLOUDFLARE_API_TOKEN` the **D1: Edit** permission:

```sh
pass-cli run --env-file .env.production -- wrangler d1 create classics-reader-sync
```

Each production deploy then applies [`server/migrations/`](../server/migrations/) before publishing the app. `--preview` deploys use the same database.

## Run it locally

The dev shell's `wrangler` runs under Node (under Bun, `pages dev` cannot forward requests to the Functions):

```sh
wrangler d1 migrations apply classics-reader-sync --local
wrangler pages dev
```

`pages dev` serves `dist/cloudflare/` with the Functions on port 8788.
