#!/usr/bin/env node
/**
 * Zero-dependency static site builder for byahmadammar.github.io.
 *
 * Security-hardened single-config domain architecture:
 * - Reads site.config.json and applies optional CLI / environment overrides:
 *     SITE_URL / --site-url
 *     BASE_PATH / --base-path
 *     CUSTOM_DOMAIN / --custom-domain
 * - Strictly validates URLs, base paths, hostnames, asset paths, build dates,
 *   and destructive output directories.
 * - Uses single-pass HTML-attribute-escaped template substitution so token
 *   values can never break out of attributes or re-expand other tokens.
 * - Generates sitemap.xml, robots.txt, manifest.webmanifest, .nojekyll, and optional CNAME.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { domainToASCII, fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_REPO_ROOT = path.resolve(__dirname, "..");

const STATIC_DIRS = ["styles", "scripts", "data", "assets"];
const IGNORED_FILES = new Set([".DS_Store", "Thumbs.db"]);
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/;
const SAFE_PATH_SEGMENT_RE = /^[A-Za-z0-9._~-]+$/;
const STRICT_DOMAIN_RE =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/;
const MAX_EPOCH_SECONDS = 8_640_000_000; // Well within JS Date range (year ~275,760)

/**
 * Parse CLI arguments for scripts/build.mjs.
 * @param {string[]} argv
 */
export function parseArgs(argv) {
  const options = {
    outDir: undefined,
    srcDir: undefined,
    configPath: undefined,
    siteUrl: undefined,
    basePath: undefined,
    customDomain: undefined,
    quiet: false,
    help: false,
  };

  const readValue = (flag, inlineValue, index) => {
    if (inlineValue !== undefined) {
      return { value: inlineValue, nextIndex: index };
    }
    const next = argv[index + 1];
    if (next === undefined || next.startsWith("--")) {
      throw new Error(`Missing value for CLI flag ${flag}`);
    }
    return { value: next, nextIndex: index + 1 };
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      options.help = true;
      continue;
    }
    if (arg === "--quiet" || arg === "-q") {
      options.quiet = true;
      continue;
    }

    const eqIdx = arg.indexOf("=");
    const flag = eqIdx === -1 ? arg : arg.slice(0, eqIdx);
    const inlineValue = eqIdx === -1 ? undefined : arg.slice(eqIdx + 1);

    switch (flag) {
      case "--out-dir": {
        const res = readValue(flag, inlineValue, i);
        options.outDir = res.value;
        i = res.nextIndex;
        break;
      }
      case "--src-dir": {
        const res = readValue(flag, inlineValue, i);
        options.srcDir = res.value;
        i = res.nextIndex;
        break;
      }
      case "--config": {
        const res = readValue(flag, inlineValue, i);
        options.configPath = res.value;
        i = res.nextIndex;
        break;
      }
      case "--site-url": {
        const res = readValue(flag, inlineValue, i);
        options.siteUrl = res.value;
        i = res.nextIndex;
        break;
      }
      case "--base-path": {
        const res = readValue(flag, inlineValue, i);
        options.basePath = res.value;
        i = res.nextIndex;
        break;
      }
      case "--custom-domain": {
        const res = readValue(flag, inlineValue, i);
        options.customDomain = res.value;
        i = res.nextIndex;
        break;
      }
      default:
        throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }

  return options;
}

/**
 * Validate and normalize a relative asset path (e.g. "assets/og-card.png").
 */
export function normalizeRelativeAssetPath(raw, fieldName = "assetPath") {
  const str = String(raw || "").trim();
  if (!str) {
    throw new Error(`${fieldName} must be a non-empty relative path`);
  }
  if (CONTROL_CHARS_RE.test(str) || str.includes("\\") || /[?#"'<>]/.test(str)) {
    throw new Error(`Unsafe characters in ${fieldName}: "${raw}"`);
  }
  const stripped = str.replace(/^\.?\/+/, "").replace(/\/+$/, "");
  if (!stripped) {
    throw new Error(`${fieldName} must not resolve to empty path`);
  }
  const segments = stripped.split("/");
  for (const segment of segments) {
    if (!segment || segment === "." || segment === ".." || !SAFE_PATH_SEGMENT_RE.test(segment)) {
      throw new Error(`Invalid segment "${segment}" in ${fieldName}: "${raw}"`);
    }
  }
  return segments.join("/");
}

/**
 * Normalize and strictly validate a basePath into "" (root) or "/subpath".
 * Rejects control characters, quotes, angle brackets, whitespace, query/hash,
 * backslashes, and dot-segments ("." / "..").
 * @param {string | undefined} raw
 * @returns {string}
 */
export function normalizeBasePath(raw) {
  if (raw === undefined || raw === null) return "";
  const str = String(raw);
  if (CONTROL_CHARS_RE.test(str)) {
    throw new Error(`basePath contains control characters`);
  }
  const trimmed = str.trim();
  if (!trimmed || trimmed === "/") return "";
  if (trimmed.includes("\\") || /[\s"'<>?#]/.test(trimmed)) {
    throw new Error(`Invalid characters in basePath: "${raw}"`);
  }

  const stripped = trimmed.replace(/^\/+|\/+$/g, "");
  if (!stripped) return "";

  const segments = stripped.split("/").filter((seg) => seg.length > 0);
  for (const segment of segments) {
    if (segment === "." || segment === ".." || !SAFE_PATH_SEGMENT_RE.test(segment)) {
      throw new Error(`Invalid segment "${segment}" in basePath: "${raw}"`);
    }
  }

  return `/${segments.join("/")}`;
}

/**
 * Normalize and strictly validate siteUrl + basePath into a canonical root URL
 * with no trailing slash, no embedded credentials, and no query/hash.
 * @param {string} rawSiteUrl
 * @param {string} [rawBasePath]
 */
export function normalizeSiteUrl(rawSiteUrl, rawBasePath = "") {
  const rawStr = String(rawSiteUrl || "");
  if (CONTROL_CHARS_RE.test(rawStr)) {
    throw new Error("siteUrl must not contain control characters");
  }
  const trimmed = rawStr.trim();
  if (!trimmed) {
    throw new Error("siteUrl must be a non-empty http(s) URL");
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`Invalid siteUrl: "${rawSiteUrl}"`);
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`Unsupported protocol in siteUrl: "${parsed.protocol}" (expected http: or https:)`);
  }
  if (parsed.username || parsed.password) {
    throw new Error("siteUrl must not contain embedded credentials");
  }
  if (parsed.search || parsed.hash) {
    throw new Error("siteUrl must not contain a query string or fragment");
  }

  const basePath = normalizeBasePath(rawBasePath);
  const rawExistingPath = parsed.pathname.replace(/\/+$/, "");
  const existingPath = rawExistingPath ? normalizeBasePath(rawExistingPath) : "";

  let finalPath = existingPath;
  if (basePath) {
    const alreadyHasBase =
      existingPath === basePath || existingPath.endsWith(`${basePath}`);
    const matchesSegmentBoundary =
      existingPath === basePath ||
      (existingPath.endsWith(basePath) && existingPath.slice(0, -basePath.length).endsWith("/"));

    if (!(alreadyHasBase && matchesSegmentBoundary)) {
      finalPath = `${existingPath}${basePath}`;
    }
  }

  return {
    origin: parsed.origin,
    basePath: finalPath,
    siteUrl: `${parsed.origin}${finalPath}`,
  };
}

/**
 * Normalize and strictly validate a bare GitHub Pages CNAME hostname (RFC 1123).
 * Rejects control characters, ports, paths, quotes, trailing dots, and raw IPs.
 * @param {string | undefined} raw
 * @returns {string}
 */
export function normalizeCustomDomain(raw) {
  if (raw === undefined || raw === null) return "";
  const str = String(raw);
  if (CONTROL_CHARS_RE.test(str)) {
    throw new Error("customDomain must not contain control characters");
  }
  const cleaned = str
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "")
    .toLowerCase();

  if (!cleaned) return "";

  if (/[\s/?#:@"'<>\\]/.test(cleaned) || cleaned.endsWith(".") || cleaned.includes("..")) {
    throw new Error(
      `Invalid customDomain "${raw}": expected a bare hostname such as "yourdomain.dev"`
    );
  }

  const ascii = domainToASCII(cleaned);
  if (!ascii || !STRICT_DOMAIN_RE.test(ascii)) {
    throw new Error(
      `Invalid customDomain "${raw}": expected a valid RFC 1123 domain name`
    );
  }

  return ascii;
}

/**
 * Resolve build date as a verified ISO 8601 calendar date string (YYYY-MM-DD).
 * Supports optional BUILD_DATE or SOURCE_DATE_EPOCH for reproducible builds.
 * @param {NodeJS.ProcessEnv} env
 * @returns {string}
 */
export function resolveBuildDate(env = process.env) {
  if (env.BUILD_DATE !== undefined && String(env.BUILD_DATE).trim() !== "") {
    const rawDate = String(env.BUILD_DATE).trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
      throw new Error(`Invalid BUILD_DATE "${rawDate}": expected YYYY-MM-DD`);
    }
    const parsed = new Date(`${rawDate}T00:00:00.000Z`);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== rawDate) {
      throw new Error(`Invalid calendar BUILD_DATE "${rawDate}"`);
    }
    return rawDate;
  }

  if (env.SOURCE_DATE_EPOCH !== undefined && String(env.SOURCE_DATE_EPOCH).trim() !== "") {
    const rawEpoch = String(env.SOURCE_DATE_EPOCH).trim();
    if (!/^\d+$/.test(rawEpoch)) {
      throw new Error(`Invalid SOURCE_DATE_EPOCH "${rawEpoch}"`);
    }
    const seconds = Number(rawEpoch);
    if (!Number.isSafeInteger(seconds) || seconds < 0 || seconds > MAX_EPOCH_SECONDS) {
      throw new Error(`Out-of-range SOURCE_DATE_EPOCH "${rawEpoch}"`);
    }
    const parsed = new Date(seconds * 1000);
    if (Number.isNaN(parsed.getTime())) {
      throw new Error(`Invalid SOURCE_DATE_EPOCH "${rawEpoch}"`);
    }
    return parsed.toISOString().slice(0, 10);
  }

  return new Date().toISOString().slice(0, 10);
}

/**
 * Resolve custom domain from CLI -> env -> site.config.json -> repo root CNAME file.
 */
function resolveCustomDomain({ cliDomain, envDomain, configDomain, repoRoot }) {
  const candidates = [cliDomain, envDomain, configDomain];
  for (const candidate of candidates) {
    if (candidate !== undefined && candidate !== null && String(candidate).trim() !== "") {
      return normalizeCustomDomain(candidate);
    }
  }

  const rootCnamePath = path.join(repoRoot, "CNAME");
  if (fs.existsSync(rootCnamePath)) {
    const content = fs.readFileSync(rootCnamePath, "utf8");
    const firstNonEmptyLine = content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line.length > 0);
    if (firstNonEmptyLine) {
      return normalizeCustomDomain(firstNonEmptyLine);
    }
  }

  return "";
}

/**
 * Load site.config.json and apply env / CLI overrides.
 */
export function resolveConfig({
  repoRoot = DEFAULT_REPO_ROOT,
  configPath,
  cliSiteUrl,
  cliBasePath,
  cliCustomDomain,
  env = process.env,
} = {}) {
  const resolvedConfigPath = configPath
    ? path.resolve(configPath)
    : path.join(repoRoot, "site.config.json");

  if (!fs.existsSync(resolvedConfigPath)) {
    throw new Error(`Configuration file not found: ${resolvedConfigPath}`);
  }

  const rawConfig = JSON.parse(fs.readFileSync(resolvedConfigPath, "utf8"));

  const pickNonEmpty = (...values) => {
    for (const val of values) {
      if (val !== undefined && val !== null && String(val).trim() !== "") {
        return String(val).trim();
      }
    }
    return "";
  };

  const effectiveSiteUrl = pickNonEmpty(cliSiteUrl, env.SITE_URL, rawConfig.siteUrl);
  const effectiveBasePath = pickNonEmpty(cliBasePath, env.BASE_PATH, rawConfig.basePath);
  const { siteUrl, basePath, origin } = normalizeSiteUrl(effectiveSiteUrl, effectiveBasePath);

  const customDomain = resolveCustomDomain({
    cliDomain: cliCustomDomain,
    envDomain: env.CUSTOM_DOMAIN,
    configDomain: rawConfig.customDomain,
    repoRoot,
  });

  const ogImagePath = normalizeRelativeAssetPath(
    rawConfig.ogImagePath || "assets/og-card.png",
    "ogImagePath"
  );
  const iconPath = normalizeRelativeAssetPath(
    rawConfig.iconPath || "assets/svg/favicon.svg",
    "iconPath"
  );
  const defaultLang = rawConfig.defaultLang || "en";
  const supportedLangs =
    Array.isArray(rawConfig.supportedLangs) && rawConfig.supportedLangs.length > 0
      ? rawConfig.supportedLangs
      : ["en", "ar"];

  return {
    ...rawConfig,
    origin,
    siteUrl,
    basePath,
    customDomain,
    ogImagePath,
    iconPath,
    defaultLang,
    supportedLangs,
    ogImageUrl: `${siteUrl}/${ogImagePath}`,
    buildDate: resolveBuildDate(env),
  };
}

/**
 * Escape text safely for HTML double-quoted attribute contexts.
 * @param {string} value
 */
export function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * Escape text safely for XML 1.0 attribute / element content and reject illegal C0 controls.
 * @param {string} value
 */
function escapeXml(value) {
  const str = String(value);
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(str)) {
    throw new Error("Illegal XML 1.0 control character in sitemap value");
  }
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/**
 * Build minified Schema.org JSON-LD (@graph with Person + WebSite).
 */
export function buildJsonLd(config) {
  const rootUrl = `${config.siteUrl}/`;
  const author = config.author || {};
  const personId = `${config.siteUrl}/#person`;
  const websiteId = `${config.siteUrl}/#website`;

  const alternateNames = [author.nameAr, author.githubName, author.handle].filter(Boolean);
  const sameAs = [author.githubUrl, author.xUrl, author.scoopBucketUrl].filter((u) => {
    if (!u) return false;
    try {
      const parsed = new URL(String(u));
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  });

  const personNode = {
    "@type": "Person",
    "@id": personId,
    name: author.name || "Ahmed Ammar",
    ...(alternateNames.length > 0 ? { alternateName: alternateNames } : {}),
    url: rootUrl,
    ...(author.jobTitle ? { jobTitle: author.jobTitle } : {}),
    ...(author.location
      ? {
          homeLocation: {
            "@type": "Place",
            name: author.location,
          },
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(Array.isArray(author.knowsAbout) && author.knowsAbout.length > 0
      ? { knowsAbout: author.knowsAbout }
      : {}),
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": websiteId,
    url: rootUrl,
    name: config.siteName || `${author.name || "Ahmed Ammar"} — Portfolio`,
    ...(config.description ? { description: config.description } : {}),
    inLanguage: config.supportedLangs,
    author: { "@id": personId },
    publisher: { "@id": personId },
  };

  const payload = {
    "@context": "https://schema.org",
    "@graph": [personNode, websiteNode],
  };

  // Escape HTML/script-closing and JS line-separator characters safely inside <script>.
  return JSON.stringify(payload)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

/**
 * Single-pass template token replacement. Prevents multi-pass token re-expansion
 * and fails fast on any unknown or unreplaced {{UPPER_SNAKE}} token.
 */
export function renderHtmlTemplate(template, tokens, fileLabel) {
  const unknown = new Set();
  const rendered = template.replace(/\{\{([A-Z][A-Z0-9_]*)\}\}/g, (match, key) => {
    if (Object.prototype.hasOwnProperty.call(tokens, key)) {
      return tokens[key];
    }
    unknown.add(match);
    return match;
  });

  if (unknown.size > 0) {
    throw new Error(`Unreplaced template token(s) in ${fileLabel}: ${[...unknown].join(", ")}`);
  }

  return rendered;
}

/**
 * Generate a standards-compliant sitemap.xml with xhtml:link hreflang alternates.
 */
export function generateSitemapXml(config) {
  const rootUrl = `${config.siteUrl}/`;
  const alternateLinks = config.supportedLangs.map((lang) => {
    const href = lang === config.defaultLang ? rootUrl : `${rootUrl}?lang=${encodeURIComponent(lang)}`;
    return `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}" />`;
  });
  alternateLinks.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(rootUrl)}" />`
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    "  <url>",
    `    <loc>${escapeXml(rootUrl)}</loc>`,
    ...alternateLinks,
    `    <lastmod>${escapeXml(config.buildDate)}</lastmod>`,
    "    <changefreq>monthly</changefreq>",
    "    <priority>1.0</priority>",
    "  </url>",
    "</urlset>",
    "",
  ].join("\n");
}

/**
 * Generate robots.txt pointing crawlers to the dynamic sitemap URL.
 */
export function generateRobotsTxt(config) {
  if (CONTROL_CHARS_RE.test(config.siteUrl)) {
    throw new Error("Refusing to write control characters into robots.txt");
  }
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${config.siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
}

/**
 * Generate manifest.webmanifest with portable relative paths and theme tokens.
 */
export function generateManifest(config) {
  const authorName = config.author?.name || "Ahmed Ammar";
  const backgroundColor = config.theme?.backgroundColor || "#FFFFFF";
  const themeColor = config.theme?.themeColor || "#FFFFFF";

  const manifest = {
    name: config.siteName || `${authorName} — Portfolio`,
    short_name: config.shortName || authorName,
    description:
      config.description ||
      `Portfolio of ${authorName} (${config.author?.handle || "byahmadammar"}).`,
    start_url: "./",
    scope: "./",
    display: "standalone",
    background_color: backgroundColor,
    theme_color: themeColor,
    lang: config.defaultLang,
    dir: config.defaultLang === "ar" ? "rtl" : "ltr",
    icons: [
      {
        src: `./${config.iconPath}`,
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };

  return `${JSON.stringify(manifest, null, 2)}\n`;
}

/**
 * Check whether targetPath is equal to or inside parentPath.
 */
function isSameOrInside(targetPath, parentPath) {
  const rel = path.relative(parentPath, targetPath);
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

/**
 * Assert that outDir is safe to clean destructively (rejects filesystem root,
 * repoRoot, any ancestor of repoRoot, .git, and srcDir or any descendant).
 */
function assertSafeOutDir(outDir, repoRoot, srcDir) {
  const fsRoot = path.parse(outDir).root;
  const gitDir = path.join(repoRoot, ".git");

  if (
    outDir === fsRoot ||
    isSameOrInside(repoRoot, outDir) ||
    isSameOrInside(outDir, srcDir) ||
    isSameOrInside(outDir, gitDir)
  ) {
    throw new Error(`Refusing to clean unsafe output directory: ${outDir}`);
  }
}

/**
 * Recursively copy a directory while excluding OS junk files and symlinks.
 */
function copyDirRecursive(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    if (IGNORED_FILES.has(entry.name)) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Collect files recursively under a directory, sorted deterministically by POSIX path.
 */
function collectFilesSorted(rootDir, currentDir = rootDir, out = []) {
  if (!fs.existsSync(currentDir)) return out;
  const entries = fs
    .readdirSync(currentDir, { withFileTypes: true })
    .filter((entry) => !IGNORED_FILES.has(entry.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      collectFilesSorted(rootDir, fullPath, out);
    } else if (entry.isFile()) {
      out.push(fullPath);
    }
  }
  return out;
}

/**
 * Compute a deterministic short SHA-256 content hash across all copied static asset directories.
 * Any byte change in CSS, JS, data, or media rotates the ?v=<hash> cache-buster cleanly.
 */
export function computeAssetHash(outDir, dirs = STATIC_DIRS) {
  const hash = crypto.createHash("sha256");
  const sortedDirs = [...dirs].sort((a, b) => a.localeCompare(b));
  for (const dirName of sortedDirs) {
    const dirPath = path.join(outDir, dirName);
    const files = collectFilesSorted(dirPath);
    for (const filePath of files) {
      const relPosix = path.relative(outDir, filePath).split(path.sep).join("/");
      hash.update(`${relPosix}\0`);
      hash.update(fs.readFileSync(filePath));
      hash.update("\0");
    }
  }
  return hash.digest("hex").slice(0, 10);
}

const LOCAL_HTML_ASSET_RE =
  /\b(href|src)="((?:\.\/|\/)[^"#?]*\.(?:css|js|mjs|svg|webp|png|jpg|jpeg|ico|webmanifest))"/gi;

/**
 * Append ?v=<assetHash> to every local static asset href/src in rendered HTML documents
 * without touching external URLs, fragment anchors, or root navigation paths.
 */
export function fingerprintHtmlAssets(html, assetHash) {
  return html.replace(LOCAL_HTML_ASSET_RE, (_, attr, url) => `${attr}="${url}?v=${assetHash}"`);
}

const STATIC_ESM_IMPORT_RE = /(\b(?:from|import)\s*)(["'])(\.{1,2}\/[^"'?#]+\.(?:m?js))\2/g;
const DYNAMIC_ESM_IMPORT_RE = /(\bimport\s*\(\s*)(["'])(\.{1,2}\/[^"'?#]+\.(?:m?js))\2(\s*\))/g;

/**
 * Rewrite every relative ES-module specifier inside a JS/MJS file to carry ?v=<assetHash>
 * so the entire browser ES-module graph cache-busts atomically on deploy.
 */
export function fingerprintJsModuleImports(code, assetHash) {
  return code
    .replace(STATIC_ESM_IMPORT_RE, (_, prefix, quote, spec) => `${prefix}${quote}${spec}?v=${assetHash}${quote}`)
    .replace(
      DYNAMIC_ESM_IMPORT_RE,
      (_, prefix, quote, spec, suffix) => `${prefix}${quote}${spec}?v=${assetHash}${quote}${suffix}`
    );
}

/**
 * Rewrite relative ES-module specifiers across dist/scripts/ and dist/data/.
 */
function fingerprintDistModules(outDir, assetHash) {
  for (const dirName of ["scripts", "data"]) {
    const dirPath = path.join(outDir, dirName);
    const files = collectFilesSorted(dirPath).filter((f) => f.endsWith(".js") || f.endsWith(".mjs"));
    for (const filePath of files) {
      const raw = fs.readFileSync(filePath, "utf8");
      const rewritten = fingerprintJsModuleImports(raw, assetHash);
      if (rewritten !== raw) {
        fs.writeFileSync(filePath, rewritten, "utf8");
      }
    }
  }
}

/**
 * Run the full static site build.
 */
export function buildSite(options = {}) {
  const repoRoot = options.repoRoot ? path.resolve(options.repoRoot) : DEFAULT_REPO_ROOT;
  const srcDir = options.srcDir ? path.resolve(options.srcDir) : path.join(repoRoot, "src");
  const outDir = options.outDir ? path.resolve(options.outDir) : path.join(repoRoot, "dist");
  const quiet = Boolean(options.quiet);

  assertSafeOutDir(outDir, repoRoot, srcDir);

  if (!fs.existsSync(srcDir)) {
    throw new Error(`Source directory not found: ${srcDir}`);
  }

  const indexHtmlPath = path.join(srcDir, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Required entry template not found: ${indexHtmlPath}`);
  }

  const config = resolveConfig({
    repoRoot,
    configPath: options.configPath,
    cliSiteUrl: options.siteUrl,
    cliBasePath: options.basePath,
    cliCustomDomain: options.customDomain,
    env: options.env || process.env,
  });

  // Clean and recreate output directory to prevent stale artifacts.
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  // Copy static asset/code/data directories intact (keeping relative references).
  const copiedDirs = [];
  for (const dirName of STATIC_DIRS) {
    const candidate = path.join(srcDir, dirName);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
      copyDirRecursive(candidate, path.join(outDir, dirName));
      copiedDirs.push(dirName);
    }
  }

  // Compute deterministic content hash across all copied static assets & bust the entire ES-module graph.
  const assetHash = computeAssetHash(outDir, copiedDirs);
  fingerprintDistModules(outDir, assetHash);

  // Render top-level HTML templates (index.html, 404.html, and any extra *.html).
  const jsonLd = buildJsonLd(config);
  const htmlFiles = fs
    .readdirSync(srcDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => entry.name)
    .sort();

  for (const fileName of htmlFiles) {
    const srcHtmlPath = path.join(srcDir, fileName);
    const rawHtml = fs.readFileSync(srcHtmlPath, "utf8");
    const canonicalUrl =
      fileName === "index.html" ? `${config.siteUrl}/` : `${config.siteUrl}/${fileName}`;

    const tokens = {
      SITE_URL: escapeHtmlAttr(config.siteUrl),
      BASE_PATH: escapeHtmlAttr(config.basePath),
      CANONICAL_URL: escapeHtmlAttr(canonicalUrl),
      OG_IMAGE_URL: escapeHtmlAttr(config.ogImageUrl),
      JSON_LD: jsonLd,
      BUILD_DATE: escapeHtmlAttr(config.buildDate),
    };

    const rendered = fingerprintHtmlAssets(renderHtmlTemplate(rawHtml, tokens, fileName), assetHash);
    fs.writeFileSync(path.join(outDir, fileName), rendered, "utf8");
  }

  // Generate dynamic SEO, PWA, and GitHub Pages control files.
  fs.writeFileSync(path.join(outDir, "sitemap.xml"), generateSitemapXml(config), "utf8");
  fs.writeFileSync(path.join(outDir, "robots.txt"), generateRobotsTxt(config), "utf8");
  fs.writeFileSync(path.join(outDir, "manifest.webmanifest"), generateManifest(config), "utf8");
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");

  let cnameWritten = false;
  if (config.customDomain) {
    fs.writeFileSync(path.join(outDir, "CNAME"), `${config.customDomain}\n`, "utf8");
    cnameWritten = true;
  }

  const summary = {
    outDir,
    siteUrl: config.siteUrl,
    basePath: config.basePath,
    customDomain: config.customDomain,
    buildDate: config.buildDate,
    assetHash,
    htmlFiles,
    copiedDirs,
    cnameWritten,
  };

  if (!quiet) {
    console.log(
      `[build] Built ${htmlFiles.length} HTML file(s) -> ${outDir} (v=${assetHash}, siteUrl=${config.siteUrl}${
        cnameWritten ? `, CNAME=${config.customDomain}` : ""
      })`
    );
  }

  return summary;
}

function printHelp() {
  console.log(`Usage: node scripts/build.mjs [options]

Options:
  --out-dir <path>         Output directory (default: ./dist)
  --src-dir <path>         Source directory (default: ./src)
  --config <path>          Config file path (default: ./site.config.json)
  --site-url <url>         Override siteUrl (also via SITE_URL env var)
  --base-path <path>       Override basePath (also via BASE_PATH env var)
  --custom-domain <domain> Emit CNAME with domain (also via CUSTOM_DOMAIN env var)
  -q, --quiet              Suppress informational log output
  -h, --help               Show this help message
`);
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMain) {
  try {
    const cli = parseArgs(process.argv.slice(2));
    if (cli.help) {
      printHelp();
      process.exit(0);
    }
    buildSite({
      outDir: cli.outDir,
      srcDir: cli.srcDir,
      configPath: cli.configPath,
      siteUrl: cli.siteUrl,
      basePath: cli.basePath,
      customDomain: cli.customDomain,
      quiet: cli.quiet,
    });
  } catch (err) {
    console.error(`[build] Error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
