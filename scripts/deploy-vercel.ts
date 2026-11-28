// Deploys the offline-first Classics Reader web shell: the zstd SQLite packs (dist/packs/) to their own GitHub Pages
// site, then the shell (dist/app/), built to fetch them from there, to Vercel. Vercel's Hobby plan takes 100 MB of
// static files per deployment, and the packs alone are more.
//
// Usage:
//   bun run deploy:vercel                  pack built readers, publish the packs, build the app, deploy to production
//   bun run deploy:vercel --no-pack        publish the existing dist/packs/
//   bun run deploy:vercel --no-build       reuse existing dist/app/ (built for PACKS_URL)
//   bun run deploy:vercel --preview        deploy a preview URL instead of production, reading the live packs unchanged
//   bun run deploy:vercel --stage-only     stage dist/vercel/ without publishing packs or calling Vercel CLI
//
// Environment:
//   VERCEL_SCOPE     Vercel team/scope slug (default: "sowilo")
//   VERCEL_PROJECT   Vercel project name (default: "classics-reader")
//   VERCEL_TOKEN     Vercel API token (read directly from env by `vercel`, e.g. via `op run`)
//   PACKS_REPO       GitHub repository whose Pages site serves the packs (default: "solforged/classics-reader-packs")
//   PACKS_URL        that site's URL (default: "https://solforged.github.io/classics-reader-packs/")
// The packs go to PACKS_REPO's `packs` release as packs.tar, and its pages.yml deploys the archive unchanged. Needs the
// GitHub CLI, signed in with access to PACKS_REPO.
import { existsSync } from "node:fs";
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import type { PackCatalog } from "../src/lib/pack-codec";
import { ROOT } from "./core/outputs";

const args = new Set(process.argv.slice(2));
const skipPack = args.has("--no-pack");
const skipBuild = args.has("--no-build");
const preview = args.has("--preview");
const stageOnly = args.has("--stage-only");

const scope = process.env.VERCEL_SCOPE ?? "sowilo";
const project = process.env.VERCEL_PROJECT ?? "classics-reader";
const packsRepo = process.env.PACKS_REPO ?? "solforged/classics-reader-packs";
const packsUrl = process.env.PACKS_URL ?? "https://solforged.github.io/classics-reader-packs/";

async function run(command: string[], extraEnv?: Record<string, string>, quiet = false): Promise<string> {
  const child = Bun.spawn(command, {
    cwd: ROOT,
    env: { ...process.env, ...extraEnv },
    stdio: ["inherit", quiet ? "pipe" : "inherit", "inherit"],
  });
  const out = quiet ? await new Response(child.stdout).text() : "";
  if ((await child.exited) !== 0) throw new Error(`${command.join(" ")} failed`);
  return out;
}

/** Publishes the packs in dist/packs/ and waits until PACKS_URL serves them, so the app never ships ahead of them. */
async function publishPacks(): Promise<void> {
  const packsDir = join(ROOT, "dist", "packs");
  const catalogPath = join(packsDir, "catalog.json");
  if (!existsSync(catalogPath)) {
    throw new Error("dist/packs/catalog.json not found; run `bun run pack` first.");
  }
  const catalog = (await Bun.file(catalogPath).json()) as PackCatalog;
  const files = [
    "catalog.json",
    ...Object.values(catalog.languages).map((l) => l.zstFile),
    ...catalog.readers.map((r) => r.zstFile),
  ].sort();
  const archive = join(ROOT, "dist", "packs.tar");
  // The packs are zstd already; the archive only bundles them.
  await run(["tar", "-cf", archive, "-C", packsDir, ...files]);
  const releases = await run(["gh", "release", "list", "--repo", packsRepo, "--json", "tagName", "--jq", ".[].tagName"], {}, true);
  if (!releases.split("\n").includes("packs")) {
    await run(["gh", "release", "create", "packs", "--repo", packsRepo, "--title", "Packs", "--latest=false",
      "--notes", "The Classics Reader's offline packs as last deployed to Pages (classics-reader's scripts/deploy-vercel.ts)."]);
  }
  await run(["gh", "release", "upload", "packs", archive, "--repo", packsRepo, "--clobber"]);
  const dispatched = await run(["gh", "workflow", "run", "pages.yml", "--repo", packsRepo, "--ref", "main"], {}, true);
  const runId = dispatched.match(/\/actions\/runs\/(\d+)/)?.[1];
  if (!runId) throw new Error(`gh workflow run gave no run URL to wait on: ${dispatched.trim()}`);
  await run(["gh", "run", "watch", runId, "--repo", packsRepo, "--exit-status"]);
  console.log(`published ${files.length} pack files to ${packsUrl}`);
}

if (!preview && !stageOnly) {
  if (!skipPack) await run([process.execPath, join(ROOT, "scripts", "pack.ts")]);
  await publishPacks();
}
if (!skipBuild) {
  await run([process.execPath, "run", "app:build"], { APP_BASE: "/", VITE_PACKS_URL: packsUrl });
}

const appDir = join(ROOT, "dist", "app");
const stageDir = join(ROOT, "dist", "vercel");

if (!existsSync(join(appDir, "index.html"))) {
  throw new Error("dist/app/index.html not found; run `bun run app:build` first.");
}

await rm(stageDir, { recursive: true, force: true });
await mkdir(stageDir, { recursive: true });
await cp(appDir, stageDir, { recursive: true });

const vercelConfig = {
  version: 2,
  cleanUrls: false,
  trailingSlash: false,
  headers: [
    {
      source: "/assets/(.*)",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
    {
      source: "/sw.js",
      headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
    },
  ],
};
await Bun.write(join(stageDir, "vercel.json"), JSON.stringify(vercelConfig, null, 2) + "\n");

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
console.log(`staged dist/vercel/: ${staged.files} files, ${(staged.bytes / 1e6).toFixed(2)} MB (packs from ${packsUrl})`);

if (stageOnly) process.exit(0);

const deployCmd = [
  "vercel", "deploy", stageDir,
  "--yes",
  "--scope", scope,
  "--project", project,
  "--create-if-missing",
  ...(preview ? [] : ["--prod"]),
];
await run(deployCmd);
