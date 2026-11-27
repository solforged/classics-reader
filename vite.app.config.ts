// Vite configuration for the offline-first Classics Reader web shell (app/).
// Serves dist/packs/ at /packs/ during `vite dev` and `vite preview` so local packs built with `bun run pack`
// can be installed directly into browser OPFS without duplicating binary files.
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";

const PACKS_DIR = resolve(import.meta.dirname, "dist", "packs");

function serveLocalPacks(): Plugin {
  const middleware = (req: { url?: string }, res: { statusCode: number; setHeader: (k: string, v: string | number) => void; end: (s?: string) => void }, next: () => void) => {
    const rawUrl = req.url ?? "";
    if (!rawUrl.startsWith("/packs/")) return next();
    const rel = decodeURIComponent(rawUrl.slice("/packs/".length).split("?")[0] ?? "");
    if (!rel || rel.includes("..") || rel.includes("/")) {
      res.statusCode = 400;
      res.end("Bad pack path");
      return;
    }
    const filePath = join(PACKS_DIR, rel);
    if (!existsSync(filePath)) {
      res.statusCode = 404;
      res.end("Not found");
      return;
    }
    const stat = statSync(filePath);
    const ext = extname(filePath);
    res.setHeader("Content-Type", ext === ".json" ? "application/json; charset=utf-8" : "application/octet-stream");
    res.setHeader("Content-Length", stat.size);
    res.setHeader("Cache-Control", ext === ".json" ? "no-cache" : "public, max-age=3600");
    createReadStream(filePath).pipe(res as unknown as NodeJS.WritableStream);
  };
  return {
    name: "serve-local-packs",
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  root: resolve(import.meta.dirname, "app"),
  publicDir: resolve(import.meta.dirname, "app", "public"),
  base: process.env.APP_BASE ?? "./",
  plugins: [serveLocalPacks()],
  optimizeDeps: {
    exclude: ["@sqlite.org/sqlite-wasm"],
  },
  worker: {
    format: "es",
  },
  server: {
    port: 4322,
    fs: {
      allow: [resolve(import.meta.dirname)],
    },
  },
  preview: {
    port: 4323,
  },
  build: {
    outDir: resolve(import.meta.dirname, "dist", "app"),
    emptyOutDir: true,
    target: "es2022",
  },
});
