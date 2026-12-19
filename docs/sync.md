# Sync

Passkey accounts keep word statuses, tracked grammar and review cards the same on every device. Pages Functions under [`functions/api/`](../functions/api/) serve them from the D1 database `classics-reader-sync` ([`server/accounts.ts`](../server/accounts.ts), [`server/sync.ts`](../server/sync.ts)); the app's side is [`app/src/account.ts`](../app/src/account.ts) and [`app/src/sync-store.ts`](../app/src/sync-store.ts). Learners reach it from **Sync** on the library page, or *Sync across devices* in the command palette.

## Routes

| Route | Does |
|---|---|
| `POST /api/passkeys/register-options` | Creation options for a new account's passkey; with a session, for one more passkey on that account. |
| `POST /api/passkeys/register` | Verifies the new passkey. A new account answers `201 { token }`; a passkey added to a signed-in account, `204`. |
| `POST /api/passkeys/login-options` | Options to sign in with whichever of the site's passkeys the browser offers. |
| `POST /api/passkeys/login` | Verifies the passkey and answers `{ token }`, a new session. `404` when the passkey's account was deleted. |
| `DELETE /api/session` | Signs the device out. |
| `DELETE /api/accounts` | Deletes the account with its passkeys, sessions and synced items. |
| `POST /api/sync` | Takes `{ since, items }`, the items changed since the cursor `since` (0 the first time), and answers `{ cursor, items }`, every item stamped after `since`, the device's own included. |

A session token goes in `Authorization: Bearer <token>`; the server keeps only its SHA-256. Every POST must be `application/json`. The relying party is the host a request came to, so a passkey made on reader.solforged.io, on a preview deployment or on localhost works only there.

## Limits

- One IP may start 10 registrations and 30 sign-ins an hour; beyond that the options routes answer `429`. The count lives in D1, so it holds on `*.pages.dev` as on the custom domain.
- Starting a registration deletes accounts created more than 30 days earlier that never synced.
- A sync carries at most 5000 items and 1 MiB; the app splits larger pushes.

## Items

An item is a kind, a key and a value the server never reads. The later change wins; at equal times the greater value does, and a deletion (null value) counts least. A push that loses still comes back to the device that sent it, carrying the winner.

| Kind | Key | Value |
|---|---|---|
| `vocab` | `[lang, lemma, homograph]` | the status: `"0"`, `"1"` or `"3"` |
| `grammar` | `[lang, feature]` | the status |
| `card` | `[lang, lemma, homograph, corpus, work, cite, token, kind]` | the card's note and review schedule as JSON, or null once deleted |

Lookups, reading progress and bookmarks stay on each device. Importing a `user.db` backup starts sync over: the device pushes everything it then holds and pulls everything the account holds.

## Create the database

Deploys refuse to run until the database exists. Create it once, put the printed `database_id` in [`wrangler.toml`](../wrangler.toml) in place of `local-only`, and give `CLOUDFLARE_API_TOKEN` the **D1: Edit** permission:

```sh
fnox exec --only 'CLOUDFLARE_*' -- wrangler d1 create classics-reader-sync
```

Each production deploy then applies [`server/migrations/`](../server/migrations/) before publishing the app. `--preview` deploys use the same database.

## Run it locally

The mise-managed `wrangler` runs under Node (under Bun, `pages dev` cannot forward requests to the Functions):

```sh
bun run deploy:cloudflare --stage-only
wrangler d1 migrations apply classics-reader-sync --local
wrangler pages dev
```

`pages dev` serves `dist/cloudflare/` with the Functions on port 8788. Passkeys work at `http://localhost:8788`, not at `127.0.0.1`.
