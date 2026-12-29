#!/usr/bin/env node
/**
 * Zero-dependency offline static preview server for dist/ using Node built-in http.
 *
 * Security & correctness hardening:
 * - Resolves realpathSync on root and served files (blocks symlink escape).
 * - Rejects protocol-relative URLs (//host), null bytes, and hidden dotfiles.
 * - Issues 308 redirect for directory requests lacking a trailing slash.
 * - Wraps all filesystem I/O in try/catch (never crashes on EACCES/TOCTOU).
 * - Emits baseline security headers and complies with HEAD no-body semantics.
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_DIST_DIR = path.resolve(__dirname, "..", "dist");

const COMPRESSIBLE_EXTS = new Set([
  ".html",
  ".css",
  ".js",
  ".mjs",
  ".json",
  ".webmanifest",
  ".svg",
  ".xml",
  ".txt",
]);

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Cache-Control": "no-cache",
};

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
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".map": "application/json; charset=utf-8",
};

function parsePort(raw) {
  const str = String(raw).trim();
  if (!/^\d+$/.test(str)) {
    throw new Error(`Invalid port: "${raw}"`);
  }
  const num = Number(str);
  if (!Number.isInteger(num) || num < 0 || num > 65535) {
    throw new Error(`Out-of-range port: "${raw}"`);
  }
  return num;
}

export function parseArgs(argv) {
  const options = {
    host: process.env.HOST || "127.0.0.1",
    port: parsePort(process.env.PORT || "4173"),
    dir: process.env.PREVIEW_DIR || DEFAULT_DIST_DIR,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--host" && argv[i + 1]) {
      options.host = argv[++i];
    } else if (arg.startsWith("--host=")) {
      options.host = arg.slice("--host=".length);
    } else if (arg === "--port" && argv[i + 1]) {
      options.port = parsePort(argv[++i]);
    } else if (arg.startsWith("--port=")) {
      options.port = parsePort(arg.slice("--port=".length));
    } else if (arg === "--dir" && argv[i + 1]) {
      options.dir = path.resolve(argv[++i]);
    } else if (arg.startsWith("--dir=")) {
      options.dir = path.resolve(arg.slice("--dir=".length));
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }

  return options;
}

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || "application/octet-stream";
}

function acceptsGzip(req) {
  const header = req && req.headers ? String(req.headers["accept-encoding"] || "") : "";
  return /\bgzip\b/i.test(header);
}

function sendFileBuffer(req, res, statusCode, filePath, rawBuffer, isHead) {
  const ext = path.extname(filePath).toLowerCase();
  const compressible = COMPRESSIBLE_EXTS.has(ext);

  // Single byte-range support for media (WebKit will not play <video> without 206 responses).
  const rangeHeader = statusCode === 200 && !compressible && req && req.headers ? req.headers.range : undefined;
  if (rangeHeader) {
    const total = rawBuffer.length;
    const m = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader).trim());
    let start = m && m[1] !== "" ? Number(m[1]) : NaN;
    let end = m && m[2] !== "" ? Number(m[2]) : NaN;
    if (m && m[1] === "" && m[2] !== "") {
      start = Math.max(0, total - end);
      end = total - 1;
    } else if (m && m[1] !== "" && m[2] === "") {
      end = total - 1;
    }
    if (!m || !Number.isInteger(start) || !Number.isInteger(end) || start > end || start >= total) {
      res.writeHead(416, { ...SECURITY_HEADERS, "Content-Range": `bytes */${total}`, "Content-Length": 0 });
      res.end();
      return;
    }
    end = Math.min(end, total - 1);
    const chunk = rawBuffer.subarray(start, end + 1);
    res.writeHead(206, {
      ...SECURITY_HEADERS,
      "Content-Type": getContentType(filePath),
      "Content-Length": chunk.length,
      "Content-Range": `bytes ${start}-${end}/${total}`,
      "Accept-Ranges": "bytes",
    });
    res.end(isHead ? undefined : chunk);
    return;
  }

  const shouldGzip = rawBuffer.length >= 256 && compressible && acceptsGzip(req);
  const payload = shouldGzip ? zlib.gzipSync(rawBuffer, { level: 6 }) : rawBuffer;
  const headers = {
    ...SECURITY_HEADERS,
    "Content-Type": getContentType(filePath),
    "Content-Length": payload.length,
    Vary: "Accept-Encoding",
  };
  if (!compressible) {
    headers["Accept-Ranges"] = "bytes";
  }
  if (shouldGzip) {
    headers["Content-Encoding"] = "gzip";
  }
  res.writeHead(statusCode, headers);
  res.end(isHead ? undefined : payload);
}

function sendText(res, statusCode, text, isHead, extraHeaders = {}) {
  const body = Buffer.from(text, "utf8");
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": body.length,
    ...extraHeaders,
  });
  res.end(isHead ? undefined : body);
}

function isInsideRealRoot(candidatePath, realRoot) {
  return candidatePath === realRoot || candidatePath.startsWith(`${realRoot}${path.sep}`);
}

function resolveRealContainedFile(filePath, realRoot) {
  try {
    const lstat = fs.lstatSync(filePath);
    if (lstat.isSymbolicLink()) return null;
    const realPath = fs.realpathSync(filePath);
    if (!isInsideRealRoot(realPath, realRoot)) return null;
    const stat = fs.statSync(realPath);
    if (!stat.isFile()) return null;
    return realPath;
  } catch {
    return null;
  }
}

function send404(req, res, realRoot, isHead) {
  const custom404 = resolveRealContainedFile(path.join(realRoot, "404.html"), realRoot);
  if (custom404) {
    try {
      const body = fs.readFileSync(custom404);
      sendFileBuffer(req, res, 404, custom404, body, isHead);
      return;
    } catch {
      // Fall through cleanly to plain text 404 on unreadable custom 404.html.
    }
  }

  sendText(res, 404, "404 Not Found\n", isHead);
}

/**
 * Create a hardened static HTTP server for the built output directory.
 */
export function createPreviewServer(rootDir = DEFAULT_DIST_DIR) {
  const realRoot = fs.realpathSync(path.resolve(rootDir));

  return http.createServer((req, res) => {
    const method = req.method || "GET";
    const isHead = method === "HEAD";

    if (method !== "GET" && method !== "HEAD") {
      sendText(res, 405, "405 Method Not Allowed\n", isHead, { Allow: "GET, HEAD" });
      return;
    }

    const rawUrl = req.url || "/";
    if (!rawUrl.startsWith("/") || rawUrl.startsWith("//") || rawUrl.includes("\\")) {
      sendText(res, 400, "400 Bad Request\n", isHead);
      return;
    }

    let parsedUrl;
    let decodedPath;
    try {
      parsedUrl = new URL(rawUrl, "http://127.0.0.1");
      if (parsedUrl.origin !== "http://127.0.0.1") {
        sendText(res, 400, "400 Bad Request\n", isHead);
        return;
      }
      decodedPath = decodeURIComponent(parsedUrl.pathname);
    } catch {
      sendText(res, 400, "400 Bad Request\n", isHead);
      return;
    }

    if (decodedPath.includes("\0") || decodedPath.includes("\\")) {
      sendText(res, 400, "400 Bad Request\n", isHead);
      return;
    }

    // Reject hidden dotfiles/dotdirs (e.g. .git, .env, .nojekyll).
    const rawSegments = decodedPath.split("/").filter(Boolean);
    if (rawSegments.some((seg) => seg === "." || seg === ".." || seg.startsWith("."))) {
      sendText(res, 403, "403 Forbidden\n", isHead);
      return;
    }

    const normalizedRel = path.posix.normalize(decodedPath).replace(/^\/+/, "");
    const candidate = path.resolve(realRoot, normalizedRel);
    if (!isInsideRealRoot(candidate, realRoot)) {
      sendText(res, 403, "403 Forbidden\n", isHead);
      return;
    }

    let candidateLstat;
    try {
      candidateLstat = fs.lstatSync(candidate);
    } catch (err) {
      if (err && (err.code === "ENOENT" || err.code === "ENOTDIR")) {
        send404(req, res, realRoot, isHead);
      } else {
        sendText(res, 500, "500 Internal Server Error\n", isHead);
      }
      return;
    }

    if (candidateLstat.isSymbolicLink()) {
      sendText(res, 403, "403 Forbidden\n", isHead);
      return;
    }

    let targetPath = candidate;
    if (candidateLstat.isDirectory()) {
      // Redirect directory paths lacking a trailing slash so relative ./ assets resolve cleanly.
      if (!parsedUrl.pathname.endsWith("/")) {
        const cleanRedirect = `/${rawSegments.map(encodeURIComponent).join("/")}/${parsedUrl.search}`;
        res.writeHead(308, {
          ...SECURITY_HEADERS,
          Location: cleanRedirect,
          "Content-Length": 0,
        });
        res.end();
        return;
      }
      targetPath = path.join(candidate, "index.html");
    }

    let realTarget;
    try {
      const targetLstat = fs.lstatSync(targetPath);
      if (targetLstat.isSymbolicLink()) {
        sendText(res, 403, "403 Forbidden\n", isHead);
        return;
      }
      realTarget = fs.realpathSync(targetPath);
      if (!isInsideRealRoot(realTarget, realRoot)) {
        sendText(res, 403, "403 Forbidden\n", isHead);
        return;
      }
      if (!fs.statSync(realTarget).isFile()) {
        send404(req, res, realRoot, isHead);
        return;
      }
    } catch (err) {
      if (err && (err.code === "ENOENT" || err.code === "ENOTDIR")) {
        send404(req, res, realRoot, isHead);
      } else if (err && err.code === "EACCES") {
        sendText(res, 403, "403 Forbidden\n", isHead);
      } else {
        sendText(res, 500, "500 Internal Server Error\n", isHead);
      }
      return;
    }

    try {
      const body = fs.readFileSync(realTarget);
      sendFileBuffer(req, res, 200, realTarget, body, isHead);
    } catch (err) {
      if (err && err.code === "EACCES") {
        sendText(res, 403, "403 Forbidden\n", isHead);
      } else if (err && err.code === "ENOENT") {
        send404(req, res, realRoot, isHead);
      } else {
        sendText(res, 500, "500 Internal Server Error\n", isHead);
      }
    }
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
    server.on("error", (err) => {
      console.error(`[preview] Server error: ${err instanceof Error ? err.message : String(err)}`);
      process.exit(1);
    });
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
