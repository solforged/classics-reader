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
import { ROOT } from "./core/outputs";
import { publishPacksToR2, r2ConfigFromEnv, type PublishR2Options, type PublishR2Result } from "./publish-r2";

export interface DeployCliOptions {
  skipPack: boolean;
  skipBuild: boolean;
  preview: boolean;
  stageOnly: boolean;
  pruneR2: boolean;
  allowCatalogRemovals: boolean;
}

const DEPLOY_FLAGS = new Set([
  "--no-pack",
  "--no-build",
  "--preview",
  "--stage-only",
  "--prune-r2",
  "--allow-catalog-removals",
]);

/** Parses `scripts/deploy-cloudflare.ts` CLI flags, failing fast on unknown flags or stray arguments. */
export function parseDeployArgs(argv: readonly string[]): DeployCliOptions {
  for (const arg of argv) {
    if (!DEPLOY_FLAGS.has(arg)) {
      throw new Error(`Unknown argument "${arg}". Allowed flags: ${[...DEPLOY_FLAGS].join(", ")}`);
    }
  }
  const args = new Set(argv);
  return {
    skipPack: args.has("--no-pack"),
    skipBuild: args.has("--no-build"),
    preview: args.has("--preview"),
    stageOnly: args.has("--stage-only"),
    pruneR2: args.has("--prune-r2"),
    allowCatalogRemovals: args.has("--allow-catalog-removals"),
  };
}

export const HEADERS_FILE = [
  "/assets/*",
  "  Cache-Control: public, max-age=31536000, immutable",
  "",
  "/sw.js",
  "  Cache-Control: public, max-age=0, must-revalidate",
  "",
].join("\n");

export interface DeployDeps {
  root?: string;
  env?: Record<string, string | undefined>;
  execPath?: string;
  run?: (command: string[], extraEnv?: Record<string, string>) => Promise<void>;
  publishPacks?: (opts: PublishR2Options) => Promise<PublishR2Result>;
  log?: (line: string) => void;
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

export async function deployCloudflare(options: DeployCliOptions, deps: DeployDeps = {}): Promise<void> {
  const { skipPack, skipBuild, preview, stageOnly, pruneR2, allowCatalogRemovals } = options;
  const root = deps.root ?? ROOT;
  const env = deps.env ?? process.env;
  const execPath = deps.execPath ?? process.execPath;
  const log = deps.log ?? console.log;
  const publishPacks = deps.publishPacks ?? publishPacksToR2;
  const run = deps.run ?? (async (command: string[], extraEnv?: Record<string, string>): Promise<void> => {
    const child = Bun.spawn(command, {
      cwd: root,
      env: { ...env, ...extraEnv },
      stdio: ["inherit", "inherit", "inherit"],
    });
    if ((await child.exited) !== 0) throw new Error(`${command.join(" ")} failed`);
  });

  const project = env.CF_PAGES_PROJECT?.trim() || "classics-reader";
  const packsUrl = env.PACKS_URL?.trim() || "https://packs.solforged.io/";
  const accountId = env.CLOUDFLARE_ACCOUNT_ID?.trim() || env.R2_ACCOUNT_ID?.trim() || "";
  const apiToken = env.CLOUDFLARE_API_TOKEN?.trim() || env.CF_API_TOKEN?.trim() || "";

  // Validate Cloudflare credentials, live D1 config, and R2 credentials BEFORE building or mutating R2.
  if (!stageOnly) {
    if (!apiToken || !accountId) {
      throw new Error("CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID (or R2_ACCOUNT_ID) are required to deploy to Cloudflare Pages.");
    }
  }

  let r2: ReturnType<typeof r2ConfigFromEnv> = null;
  if (!preview && !stageOnly) {
    const wranglerToml = await Bun.file(join(root, "wrangler.toml")).text();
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

  // Build and stage the app shell BEFORE mutating production R2 so build/stage failures leave R2 untouched.
  if (!skipBuild) {
    await run([execPath, "run", "build"], { APP_BASE: "/", VITE_PACKS_URL: packsUrl });
  }

  const appDir = join(root, "dist", "app");
  const stageDir = join(root, "dist", "cloudflare");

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
  log(`staged dist/cloudflare/: ${staged.files} files, ${(staged.bytes / 1e6).toFixed(2)} MB (packs from ${packsUrl})`);

  if (stageOnly) return;

  if (!preview) {
    if (!skipPack) await run([execPath, join(root, "scripts", "pack.ts")]);
    await publishPacks({ packsDir: join(root, "dist", "packs"), ...r2!, prune: pruneR2, allowCatalogRemovals });
    log(`published packs to Cloudflare R2 (${packsUrl})`);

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
}

if (import.meta.main) {
  await deployCloudflare(parseDeployArgs(process.argv.slice(2)));
}
