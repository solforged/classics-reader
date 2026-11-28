// Stages and deploys the offline-first Classics Reader web shell (dist/app/) + zstd SQLite packs (dist/packs/)
// as a static Vercel deployment.
//
// Usage:
//   bun run deploy:vercel                  build app, pack built readers, stage dist/vercel/, deploy to production
//   bun run deploy:vercel --no-pack        reuse existing dist/packs/
//   bun run deploy:vercel --no-build       reuse existing dist/app/
//   bun run deploy:vercel --preview        deploy a preview URL instead of production
//   bun run deploy:vercel --stage-only     stage dist/vercel/ without calling Vercel CLI
//
// Environment:
//   VERCEL_SCOPE     Vercel team/scope slug (default: "sowilo")
//   VERCEL_PROJECT   Vercel project name (default: "classics-reader")
//   VERCEL_TOKEN     Vercel API token (read directly from env by `vercel`, e.g. via `op run`)
//   VITE_PACKS_URL   Optional external packs URL (when http(s)://, local packs are omitted from dist/vercel/)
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
const externalPacks = /^https?:\/\//i.test(process.env.VITE_PACKS_URL ?? "");

async function run(command: string[], extraEnv?: Record<string, string>): Promise<void> {
  const child = Bun.spawn(command, {
    cwd: ROOT,
    env: { ...process.env, ...extraEnv },
    stdio: ["inherit", "inherit", "inherit"],
  });
  if ((await child.exited) !== 0) throw new Error(`${command.join(" ")} failed`);
}

if (!skipPack && !externalPacks) {
  await run([process.execPath, join(ROOT, "scripts", "pack.ts")]);
}
if (!skipBuild) {
  await run([process.execPath, "run", "app:build"], { APP_BASE: "/" });
}

const appDir = join(ROOT, "dist", "app");
const packsDir = join(ROOT, "dist", "packs");
const stageDir = join(ROOT, "dist", "vercel");

if (!existsSync(join(appDir, "index.html"))) {
  throw new Error("dist/app/index.html not found; run `bun run app:build` first.");
}

await rm(stageDir, { recursive: true, force: true });
await mkdir(stageDir, { recursive: true });
await cp(appDir, stageDir, { recursive: true });

let packFiles = 0;
let packBytes = 0;
if (!externalPacks) {
  const catalogPath = join(packsDir, "catalog.json");
  if (!existsSync(catalogPath)) {
    throw new Error("dist/packs/catalog.json not found; run `bun run pack` first.");
  }
  const catalog = (await Bun.file(catalogPath).json()) as PackCatalog;
  const stagePacks = join(stageDir, "packs");
  await mkdir(stagePacks, { recursive: true });
  const packList = [
    "catalog.json",
    ...Object.values(catalog.languages).map((l) => l.zstFile),
    ...catalog.readers.map((r) => r.zstFile),
  ].sort();
  for (const name of packList) {
    const src = join(packsDir, name);
    await cp(src, join(stagePacks, name));
    packFiles++;
    packBytes += Bun.file(src).size;
  }
}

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
      source: "/packs/(.*\\.db\\.zst)",
      headers: [
        { key: "Content-Type", value: "application/octet-stream" },
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        { key: "Access-Control-Allow-Origin", value: "*" },
        { key: "Access-Control-Expose-Headers", value: "Content-Length" },
      ],
    },
    {
      source: "/packs/catalog.json",
      headers: [
        { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        { key: "Access-Control-Allow-Origin", value: "*" },
      ],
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
const mb = (b: number) => `${(b / 1e6).toFixed(2)} MB`;
console.log(
  `staged dist/vercel/: ${staged.files} files, ${mb(staged.bytes)} total`
  + (externalPacks ? ` (external packs: ${process.env.VITE_PACKS_URL})` : ` (${packFiles} pack files, ${mb(packBytes)})`),
);
if (staged.bytes > 95_000_000) {
  console.warn("WARNING: staged bundle is near Vercel Hobby's 100 MB static upload limit; consider hosting /packs externally via VITE_PACKS_URL.");
}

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
