#!/usr/bin/env node
/**
 * Zero-dependency offline static preview server for dist/ using Node built-in http.
 *
 * Defaults:
 *   host: 127.0.0.1 (override via HOST or --host)
 *   port: 4173      (override via PORT or --port)
 *   dir:  ./dist    (override via PREVIEW_DIR or --dir)
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_DIST_DIR = path.resolve(__dirname, "..", "dist");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".map": "application/json; charset=utf-8",
};

function parseArgs(argv) {
  const options = {
    host: process.env.HOST || "127.0.0.1",
    port: Number.parseInt(process.env.PORT || "4173", 10),
    dir: process.env.PREVIEW_DIR || DEFAULT_DIST_DIR,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--host" && argv[i + 1]) {
      options.host = argv[++i];
    } else if (arg.startsWith("--host=")) {
      options.host = arg.slice("--host=".length);
    } else if (arg === "--port" && argv[i + 1]) {
      options.port = Number.parseInt(argv[++i], 10);
    } else if (arg.startsWith("--port=")) {
      options.port = Number.parseInt(arg.slice("--port=".length), 10);
    } else if (arg === "--dir" && argv[i + 1]) {
      options.dir = path.resolve(argv[++i]);
    } else if (arg.startsWith("--dir=")) {
      options.dir = path.resolve(arg.slice("--dir=".length));
    }
  }

  if (!Number.isInteger(options.port) || options.port < 0 || options.port > 65535) {
    throw new Error(`Invalid port: ${options.port}`);
  }

  return options;
}

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || "application/octet-stream";
}

function send404(res, rootDir, isHead) {
  const custom404 = path.join(rootDir, "404.html");
  if (fs.existsSync(custom404) && fs.statSync(custom404).isFile()) {
    const body = fs.readFileSync(custom404);
    res.writeHead(404, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Length": body.length,
      "Cache-Control": "no-cache",
    });
    res.end(isHead ? undefined : body);
    return;
  }

  const fallback = Buffer.from("404 Not Found\n", "utf8");
  res.writeHead(404, {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": fallback.length,
    "Cache-Control": "no-cache",
  });
  res.end(isHead ? undefined : fallback);
}

/**
 * Create a static HTTP server for the built output directory.
 */
export function createPreviewServer(rootDir = DEFAULT_DIST_DIR) {
  const resolvedRoot = path.resolve(rootDir);

  return http.createServer((req, res) => {
    const method = req.method || "GET";
    if (method !== "GET" && method !== "HEAD") {
      res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" });
      res.end("405 Method Not Allowed\n");
      return;
    }

    const isHead = method === "HEAD";
    let decodedPath;
    try {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      decodedPath = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("400 Bad Request\n");
      return;
    }

    // Prevent path traversal outside resolvedRoot.
    const normalizedRel = path.posix.normalize(decodedPath).replace(/^\/+/, "");
    const candidate = path.resolve(resolvedRoot, normalizedRel);
    const isInsideRoot =
      candidate === resolvedRoot || candidate.startsWith(`${resolvedRoot}${path.sep}`);

    if (!isInsideRoot) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("403 Forbidden\n");
      return;
    }

    let targetPath = candidate;
    if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
      targetPath = path.join(targetPath, "index.html");
    }

    if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
      send404(res, resolvedRoot, isHead);
      return;
    }

    const body = fs.readFileSync(targetPath);
    res.writeHead(200, {
      "Content-Type": getContentType(targetPath),
      "Content-Length": body.length,
      "Cache-Control": "no-cache",
    });
    res.end(isHead ? undefined : body);
  });
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMain) {
  try {
    const { host, port, dir } = parseArgs(process.argv.slice(2));
    if (!fs.existsSync(dir)) {
      console.error(`[preview] Build directory not found: ${dir}`);
      console.error("[preview] Run `npm run build` first.");
      process.exit(1);
    }

    const server = createPreviewServer(dir);
    server.listen(port, host, () => {
      const address = server.address();
      const boundPort = typeof address === "object" && address ? address.port : port;
      console.log(`[preview] Serving ${dir} at http://${host}:${boundPort}`);
    });

    const shutdown = () => {
      server.close(() => process.exit(0));
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (err) {
    console.error(`[preview] Error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
