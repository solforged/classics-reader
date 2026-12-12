import { afterAll, describe, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { deployCloudflare, HEADERS_FILE, parseDeployArgs } from "./deploy-cloudflare";
import type { PublishR2Options, PublishR2Result } from "./publish-r2";

const tempDirs: string[] = [];
const PACKS_URL = "https://packs.solforged.io/";

/** A built shell as `vite build` leaves it: index.html plus a bundle that references the packs URL it was built for. */
async function writeBuiltApp(root: string, packsUrl = PACKS_URL): Promise<void> {
  await mkdir(join(root, "dist", "app", "assets"), { recursive: true });
  await writeFile(join(root, "dist", "app", "index.html"), "<!doctype html><html></html>");
  await writeFile(join(root, "dist", "app", "assets", "app.js"), `fetch("${packsUrl}catalog.json")`);
}

async function makeWorkspace(wranglerToml: string, withBuiltApp = true): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "classics-deploy-test-"));
  tempDirs.push(root);
  await writeFile(join(root, "wrangler.toml"), wranglerToml);
  if (withBuiltApp) await writeBuiltApp(root);
  return root;
}

afterAll(async () => {
  await Promise.all(tempDirs.map((dir) => rm(dir, { recursive: true, force: true })));
});

const LIVE_WRANGLER = 'name = "classics-reader"\ndatabase_id = "11111111-2222-3333-4444-555555555555"\n';
const LOCAL_WRANGLER = 'name = "classics-reader"\ndatabase_id = "local-only"\n';

const FULL_ENV: Record<string, string> = {
  CLOUDFLARE_API_TOKEN: "cf-token",
  CLOUDFLARE_ACCOUNT_ID: "cf-acct",
  R2_ACCESS_KEY_ID: "r2-key",
  R2_SECRET_ACCESS_KEY: "r2-secret",
};

const EMPTY_PUBLISH: PublishR2Result = {
  uploaded: ["catalog.json"],
  skipped: [],
  pruned: [],
  uploadedBytes: 100,
  skippedBytes: 0,
};

describe("deploy-cloudflare", () => {
  test("parseDeployArgs accepts known flags and rejects typos or stray arguments", () => {
    expect(parseDeployArgs(["--no-pack", "--preview", "--prune-r2"])).toEqual({
      skipPack: true,
      skipBuild: false,
      preview: true,
      stageOnly: false,
      pruneR2: true,
      allowCatalogRemovals: false,
    });
    for (const bad of [["--stageonly"], ["--dryrun"], ["--unknown"], ["prod"]]) {
      expect(() => parseDeployArgs(bad)).toThrow(/Unknown argument/);
    }
  });

  test("validates Pages credentials before building or mutating R2", async () => {
    const root = await makeWorkspace(LIVE_WRANGLER);
    const steps: string[] = [];
    await expect(
      deployCloudflare(parseDeployArgs([]), {
        root,
        env: { R2_ACCESS_KEY_ID: "k", R2_SECRET_ACCESS_KEY: "s", R2_ACCOUNT_ID: "acct" },
        run: async (cmd) => { steps.push(cmd.join(" ")); },
        publishPacks: async () => { steps.push("publish-r2"); return EMPTY_PUBLISH; },
        log: () => {},
      }),
    ).rejects.toThrow(/CLOUDFLARE_API_TOKEN/);
    expect(steps).toEqual([]);
  });

  test("does not mutate R2 when `bun run build` fails", async () => {
    const root = await makeWorkspace(LIVE_WRANGLER, false);
    const steps: string[] = [];
    await expect(
      deployCloudflare(parseDeployArgs([]), {
        root,
        env: FULL_ENV,
        run: async (cmd) => {
          steps.push(cmd.join(" "));
          if (cmd.includes("build")) throw new Error("vite build failed");
        },
        publishPacks: async () => { steps.push("publish-r2"); return EMPTY_PUBLISH; },
        log: () => {},
      }),
    ).rejects.toThrow("vite build failed");
    expect(steps).toHaveLength(1);
    expect(steps[0]).toContain("build");
    expect(steps).not.toContain("publish-r2");
  });

  test("rejects local-only D1 for production deploy before running build or R2 publish", async () => {
    const root = await makeWorkspace(LOCAL_WRANGLER);
    const steps: string[] = [];
    await expect(
      deployCloudflare(parseDeployArgs([]), {
        root,
        env: FULL_ENV,
        run: async (cmd) => { steps.push(cmd.join(" ")); },
        publishPacks: async () => { steps.push("publish-r2"); return EMPTY_PUBLISH; },
        log: () => {},
      }),
    ).rejects.toThrow(/local-only/);
    expect(steps).toEqual([]);
  });

  test("refuses a shell not built for PACKS_URL before packing or mutating R2", async () => {
    const root = await makeWorkspace(LIVE_WRANGLER, false);
    await writeBuiltApp(root, "https://example.invalid/");
    const steps: string[] = [];
    await expect(
      deployCloudflare(parseDeployArgs(["--no-build"]), {
        root,
        env: FULL_ENV,
        run: async (cmd) => { steps.push(cmd.join(" ")); },
        publishPacks: async () => { steps.push("publish-r2"); return EMPTY_PUBLISH; },
        log: () => {},
      }),
    ).rejects.toThrow(`dist/app/ was not built for ${PACKS_URL}`);
    expect(steps).toEqual([]);
  });

  test("allows --preview deploy even when wrangler.toml has database_id = local-only", async () => {
    const root = await makeWorkspace(LOCAL_WRANGLER);
    const calls: string[][] = [];
    let published = false;
    await deployCloudflare(parseDeployArgs(["--preview", "--no-build"]), {
      root,
      env: { CLOUDFLARE_API_TOKEN: "cf-token", CLOUDFLARE_ACCOUNT_ID: "cf-acct" },
      run: async (cmd) => { calls.push(cmd); },
      publishPacks: async () => { published = true; return EMPTY_PUBLISH; },
      log: () => {},
    });
    expect(published).toBe(false);
    expect(calls).toHaveLength(1);
    expect(calls[0]!.slice(0, 3)).toEqual(["wrangler", "pages", "deploy"]);
    expect(calls[0]).toContain("preview");
    expect(await Bun.file(join(root, "dist", "cloudflare", "_headers")).text()).toBe(HEADERS_FILE);
  });

  test("production deploy builds and stages app before packing, publishing R2, migrating D1, and deploying Pages", async () => {
    const root = await makeWorkspace(LIVE_WRANGLER, false);
    const order: string[] = [];
    let publishedOpts: PublishR2Options | undefined;

    await deployCloudflare(parseDeployArgs(["--prune-r2", "--allow-catalog-removals"]), {
      root,
      env: FULL_ENV,
      execPath: "bun",
      run: async (cmd) => {
        if (cmd[1] === "run" && cmd[2] === "build") {
          order.push("build");
          await writeBuiltApp(root);
          return;
        }
        if (cmd[1]?.endsWith("pack.ts")) {
          order.push("pack");
          return;
        }
        if (cmd[0] === "wrangler" && cmd[1] === "d1") {
          order.push("d1-migrate");
          return;
        }
        if (cmd[0] === "wrangler" && cmd[1] === "pages") {
          order.push("pages-deploy");
          return;
        }
        order.push(cmd.join(" "));
      },
      publishPacks: async (opts) => {
        order.push("publish-r2");
        publishedOpts = opts;
        return EMPTY_PUBLISH;
      },
      log: () => {},
    });

    expect(order).toEqual(["build", "pack", "publish-r2", "d1-migrate", "pages-deploy"]);
    expect(publishedOpts?.prune).toBe(true);
    expect(publishedOpts?.allowCatalogRemovals).toBe(true);
    expect(await Bun.file(join(root, "dist", "cloudflare", "_headers")).text()).toBe(HEADERS_FILE);
  });

  test("--stage-only builds and stages without requiring Cloudflare credentials or touching R2", async () => {
    const root = await makeWorkspace(LOCAL_WRANGLER);
    const calls: string[][] = [];
    await deployCloudflare(parseDeployArgs(["--stage-only", "--no-build"]), {
      root,
      env: {},
      run: async (cmd) => { calls.push(cmd); },
      publishPacks: async () => { throw new Error("should not publish"); },
      log: () => {},
    });
    expect(calls).toEqual([]);
    expect(await Bun.file(join(root, "dist", "cloudflare", "index.html")).text()).toContain("<html>");
  });
});
