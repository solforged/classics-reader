// Deploys the offline-first Glossa reader entirely to Cloudflare:
// 1. Validates CLI flags, Cloudflare credentials, and (for prod deploys) live D1 + R2 credentials before mutating state.
// 2. Builds the PWA shell (dist/app/) pointed at PACKS_URL and stages Cloudflare Pages `_headers` into dist/cloudflare/.
// 3. For prod deploys: builds zstd wire packs (dist/packs/), syncs them incrementally to Cloudflare R2 (packs.solforged.io),
//    and applies the sync database's D1 migrations (server/migrations/).
// 4. Deploys dist/cloudflare/ with its Functions (functions/) to Cloudflare Pages.
//
// Usage:
//   bun run deploy:cloudflare              build shell, pack, publish packs to R2, migrate D1, deploy to Pages (prod)
//   bun run deploy:cloudflare --no-pack    publish existing dist/packs/ to R2 and deploy shell
//   bun run deploy:cloudflare --no-build   reuse existing dist/app/ (built for PACKS_URL)
//   bun run deploy:cloudflare --prune-r2   prune obsolete pack files from R2 after uploading catalog.json
//   bun run deploy:cloudflare --preview    deploy a preview branch to Pages without packing, D1 migration, or R2 writes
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
import { parseArgs } from "node:util";
import { ROOT } from "./core/outputs";
import { publishPacksToR2, r2ConfigFromEnv } from "./publish-r2";

/** Parses `scripts/deploy-cloudflare.ts` CLI flags, failing fast on unknown flags or stray arguments. */
export function parseDeployArgs(argv: readonly string[]) {
  const { values } = parseArgs({
    args: [...argv],
    strict: true,
    allowPositionals: false,
    options: {
      "no-pack": { type: "boolean", default: false },
      "no-build": { type: "boolean", default: false },
      preview: { type: "boolean", default: false },
      "stage-only": { type: "boolean", default: false },
      "prune-r2": { type: "boolean", default: false },
      "allow-catalog-removals": { type: "boolean", default: false },
    },
  });
  return {
    skipPack: values["no-pack"],
    skipBuild: values["no-build"],
    preview: values.preview,
    stageOnly: values["stage-only"],
    pruneR2: values["prune-r2"],
    allowCatalogRemovals: values["allow-catalog-removals"],
  };
}

/** Validates Cloudflare credentials, live D1 config, and R2 settings before building or mutating R2. */
export function resolveDeployConfig(
  { preview, stageOnly }: { preview: boolean; stageOnly: boolean },
  env: Record<string, string | undefined>,
  wranglerToml: string,
) {
  const project = env.CF_PAGES_PROJECT?.trim() || "classics-reader";
  const packsUrl = env.PACKS_URL?.trim() || "https://packs.solforged.io/";
  const accountId = env.CLOUDFLARE_ACCOUNT_ID?.trim() || env.R2_ACCOUNT_ID?.trim() || "";
  const apiToken = env.CLOUDFLARE_API_TOKEN?.trim() || env.CF_API_TOKEN?.trim() || "";

  if (!stageOnly && (!apiToken || !accountId)) {
    throw new Error("CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID (or R2_ACCOUNT_ID) are required to deploy to Cloudflare Pages.");
  }

  let r2: ReturnType<typeof r2ConfigFromEnv> = null;
  if (!preview && !stageOnly) {
    if (/^database_id = "local-only"$/m.test(wranglerToml)) {
      throw new Error('Create the sync database first: see docs/sync.md (wrangler.toml still has database_id = "local-only").');
    }
    r2 = r2ConfigFromEnv({
      ...env,
      R2_BUCKET: env.R2_BUCKET ?? "classics-reader-packs",
      R2_ACCOUNT_ID: env.R2_ACCOUNT_ID?.trim() || accountId,
    });
    if (!r2) {
      throw new Error("R2 credentials are required (R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_ACCOUNT_ID).");
    }
  }

  return { project, packsUrl, accountId, apiToken, r2 };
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

if (import.meta.main) {
  const options = parseDeployArgs(process.argv.slice(2));
  const wranglerToml = !options.preview && !options.stageOnly
    ? await Bun.file(join(ROOT, "wrangler.toml")).text()
    : "";
  const { project, packsUrl, accountId, apiToken, r2 } = resolveDeployConfig(options, process.env, wranglerToml);

  // Build and stage the app shell BEFORE mutating production R2 so build/stage failures leave R2 untouched.
  if (!options.skipBuild) {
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

  const staged = await dirSize(stageDir);
  console.log(`staged dist/cloudflare/: ${staged.files} files, ${(staged.bytes / 1e6).toFixed(2)} MB (packs from ${packsUrl})`);
  if (options.stageOnly) process.exit(0);

  const cfEnv = { CLOUDFLARE_API_TOKEN: apiToken, CLOUDFLARE_ACCOUNT_ID: accountId };
  if (!options.preview) {
    if (!options.skipPack) await run([process.execPath, join(ROOT, "scripts", "pack.ts")]);
    await publishPacksToR2({
      packsDir: join(ROOT, "dist", "packs"),
      ...r2!,
      prune: options.pruneR2,
      allowCatalogRemovals: options.allowCatalogRemovals,
    });
    console.log(`published packs to Cloudflare R2 (${packsUrl})`);
    await run(["wrangler", "d1", "migrations", "apply", "classics-reader-sync", "--remote"], cfEnv);
  }

  await run([
    "wrangler", "pages", "deploy", stageDir,
    "--project-name", project,
    "--branch", options.preview ? "preview" : "main",
    "--commit-dirty=true",
  ], cfEnv);
}
