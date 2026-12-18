// Deploys the offline-first Glossa reader entirely to Cloudflare:
// 1. Builds zstd wire packs (dist/packs/) and syncs them incrementally to Cloudflare R2 (packs.solforged.io).
// 2. Builds the PWA shell (dist/app/) pointed at PACKS_URL, stages Cloudflare Pages `_headers`, applies the sync
//    database's D1 migrations (server/migrations/), and deploys the shell with its Functions (functions/) to Pages.
//
// Usage:
//   bun run deploy:cloudflare              pack, publish packs to R2, build shell, deploy to Cloudflare Pages (prod)
//   bun run deploy:cloudflare --no-pack    publish existing dist/packs/ to R2 and deploy shell
//   bun run deploy:cloudflare --no-build   reuse existing dist/app/ (built for PACKS_URL)
//   bun run deploy:cloudflare --prune-r2   prune obsolete pack files from R2 after uploading catalog.json
//   bun run deploy:cloudflare --preview    deploy a preview branch to Pages without packing or modifying live R2 packs
//   bun run deploy:cloudflare --stage-only stage dist/cloudflare/ without publishing to R2 or calling wrangler
//   bun run deploy:cloudflare --allow-catalog-removals   allow intentional removal of live readers or works
//
// Environment:
//   CLOUDFLARE_API_TOKEN  Cloudflare API token with Account -> Cloudflare Pages: Edit and D1: Edit
//   CLOUDFLARE_ACCOUNT_ID Cloudflare account ID (falls back to R2_ACCOUNT_ID)
//   CF_PAGES_PROJECT      Cloudflare Pages project name (default: "classics-reader")
//   PACKS_URL             public R2 base URL (default: "https://packs.solforged.io/")
//   R2_BUCKET             R2 bucket name (default: "classics-reader-packs")
//   R2_ACCOUNT_ID         Cloudflare account ID for R2 (falls back to CLOUDFLARE_ACCOUNT_ID)
//   R2_ENDPOINT           optional explicit S3 endpoint (overrides R2_ACCOUNT_ID)
//   R2_ACCESS_KEY_ID      R2 S3 API access key ID
//   R2_SECRET_ACCESS_KEY  R2 S3 API secret access key
//   R2_PREFIX             optional R2 key prefix
import { existsSync } from "node:fs";
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { ROOT } from "./core/outputs";
import { publishPacksToR2, r2ConfigFromEnv } from "./publish-r2";

const args = new Set(process.argv.slice(2));
const skipPack = args.has("--no-pack");
const skipBuild = args.has("--no-build");
const preview = args.has("--preview");
const stageOnly = args.has("--stage-only");
const pruneR2 = args.has("--prune-r2");
const allowCatalogRemovals = args.has("--allow-catalog-removals");

const project = process.env.CF_PAGES_PROJECT ?? "classics-reader";
const packsUrl = process.env.PACKS_URL ?? "https://packs.solforged.io/";
const accountId = (process.env.CLOUDFLARE_ACCOUNT_ID ?? process.env.R2_ACCOUNT_ID ?? "").trim();

// Pages binds the sync D1 named in wrangler.toml; fail before uploading packs while it still names the local one.
if (!stageOnly && /^database_id = "local-only"$/m.test(await Bun.file(join(ROOT, "wrangler.toml")).text())) {
  throw new Error("Create the sync database first: see docs/sync.md (wrangler.toml still has database_id = \"local-only\").");
}

const HEADERS_FILE = [
  "/assets/*",
  "  Cache-Control: public, max-age=31536000, immutable",
  "",
  "/sw.js",
  "  Cache-Control: public, max-age=0, must-revalidate",
  "",
].join("\n");

async function run(command: string[], extraEnv?: Record<string, string>): Promise<void> {
  const child = Bun.spawn(command, {
    cwd: ROOT,
    env: { ...process.env, ...extraEnv },
    stdio: ["inherit", "inherit", "inherit"],
  });
  if ((await child.exited) !== 0) throw new Error(`${command.join(" ")} failed`);
}

if (!preview && !stageOnly) {
  if (!skipPack) await run([process.execPath, join(ROOT, "scripts", "pack.ts")]);
  const r2 = r2ConfigFromEnv({
    ...process.env,
    R2_BUCKET: process.env.R2_BUCKET ?? "classics-reader-packs",
    R2_ACCOUNT_ID: process.env.R2_ACCOUNT_ID ?? accountId,
  });
  if (!r2) {
    throw new Error("R2 credentials are required (R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_ACCOUNT_ID).");
  }
  await publishPacksToR2({ packsDir: join(ROOT, "dist", "packs"), ...r2, prune: pruneR2, allowCatalogRemovals });
  console.log(`published packs to Cloudflare R2 (${packsUrl})`);
}

if (!skipBuild) {
  await run([process.execPath, "run", "build"], { APP_BASE: "/", VITE_PACKS_URL: packsUrl });
}

const appDir = join(ROOT, "dist", "app");
const stageDir = join(ROOT, "dist", "cloudflare");

if (!existsSync(join(appDir, "index.html"))) {
  throw new Error("dist/app/index.html not found; run `bun run build` first.");
}

// A shell built without VITE_PACKS_URL fetches same-origin /packs/, which Pages answers with index.html:
// the catalog fails to parse and every pack download fails its integrity check.
let builtForPacksUrl = false;
for (const name of await readdir(join(appDir, "assets"))) {
  if (name.endsWith(".js") && (await Bun.file(join(appDir, "assets", name)).text()).includes(packsUrl)) {
    builtForPacksUrl = true;
    break;
  }
}
if (!builtForPacksUrl) {
  throw new Error(`dist/app/ was not built for ${packsUrl}; drop --no-build or rebuild with VITE_PACKS_URL=${packsUrl}.`);
}

await rm(stageDir, { recursive: true, force: true });
await mkdir(stageDir, { recursive: true });
await cp(appDir, stageDir, { recursive: true });
await Bun.write(join(stageDir, "_headers"), HEADERS_FILE);

async function dirSize(dir: string): Promise<{ files: number; bytes: number }> {
  let files = 0;
  let bytes = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = await dirSize(full);
      files += sub.files;
      bytes += sub.bytes;
    } else {
      files++;
      bytes += Bun.file(full).size;
    }
  }
  return { files, bytes };
}

const staged = await dirSize(stageDir);
console.log(`staged dist/cloudflare/: ${staged.files} files, ${(staged.bytes / 1e6).toFixed(2)} MB (packs from ${packsUrl})`);

if (stageOnly) process.exit(0);

const apiToken = (process.env.CLOUDFLARE_API_TOKEN ?? process.env.CF_API_TOKEN ?? "").trim();
if (!apiToken || !accountId) {
  throw new Error("CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID (or R2_ACCOUNT_ID) are required to deploy to Cloudflare Pages.");
}

if (!preview) {
  await run(["wrangler", "d1", "migrations", "apply", "classics-reader-sync", "--remote"], {
    CLOUDFLARE_API_TOKEN: apiToken,
    CLOUDFLARE_ACCOUNT_ID: accountId,
  });
}

const wranglerCmd = [
  "wrangler", "pages", "deploy", stageDir,
  "--project-name", project,
  "--branch", preview ? "preview" : "main",
  "--commit-dirty=true",
];
await run(wranglerCmd, {
  CLOUDFLARE_API_TOKEN: apiToken,
  CLOUDFLARE_ACCOUNT_ID: accountId,
});
