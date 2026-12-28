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
import { PROJECTS, SITE_PROFILE } from "../src/data/site-data.js";
import { TRANSLATIONS } from "../src/data/i18n.js";
import { PROJECT_MARKS } from "../src/data/icons.js";

const FEATURED_PROJECT_SLUGS = ["aegisfiles", "buildreap", "agentscrub", "clipaegis"];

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

function escapeHtmlText(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function serializeJsonLd(payload) {
  return JSON.stringify(payload)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

/**
 * Build Schema.org SoftwareSourceCode JSON-LD for a dedicated project page.
 */
export function buildProjectJsonLd(config, project) {
  const rootUrl = `${config.siteUrl}/`;
  const pageUrl = `${config.siteUrl}/${project.id}/`;
  const author = config.author || {};
  const metaEn = TRANSLATIONS?.en?.project?.page?.meta?.[project.id];
  const description = metaEn?.description || project.problemSolved?.en || project.tagline?.en || "";
  const versionMatch = /^v\d+\.\d+\.\d+/.test(project.status?.en || "") ? project.status.en : null;

  const operatingSystem =
    project.id === "agentscrub"
      ? "Windows, macOS, Linux"
      : project.id === "aegisfiles"
        ? "Windows 11"
        : "Windows";

  const payload = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "@id": `${pageUrl}#software`,
    name: project.name,
    description,
    url: pageUrl,
    codeRepository: project.repoUrl,
    programmingLanguage: project.primaryLanguage || "Rust",
    operatingSystem,
    license: project.license === "MIT" ? "https://opensource.org/licenses/MIT" : project.license,
    ...(versionMatch ? { version: versionMatch } : {}),
    inLanguage: config.supportedLangs,
    image: `${config.siteUrl}/${project.ogImage || `assets/og-${project.id}.png`}`,
    author: {
      "@type": "Person",
      "@id": `${rootUrl}#person`,
      name: author.name || SITE_PROFILE.name.en,
      url: rootUrl,
      sameAs: [SITE_PROFILE.githubUrl, SITE_PROFILE.xUrl],
    },
  };

  return serializeJsonLd(payload);
}

const GROUNDED_SPECIMEN_SLIDES = {
  agentscrub: [
    {
      index: "01 / 02",
      ver: "README capture · -97.1% tokens",
      barLeft: "cargo test 2>&1 | agentscrub --stats --summary-footer",
      barRight: "248 -> 15 lines · 2 redacted",
      leftKey: "project.page.slides.agentscrub.slide0LeftHead",
      leftProp: "slide0LeftHead",
      leftHead: "Raw terminal input",
      leftTag: "248 lines · 21,524 B",
      leftBody: [
        "\\x1b[32mDownloading\\x1b[0m registry index [=>        ] 12%",
        "  ... (98 inline \\r progress redraws, 604 ANSI codes) ...",
        "⠋ Building workspace (0.2s) ... (39 spinner frames) ... ⠏ (7.8s)",
        "2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms",
        "  ... (195 similar timestamped INFO worker lines) ...",
        "OPENAI_API_KEY=sk-proj-9f8e7d6c5b4a3210fedcba987654",
        "DATABASE_URL=postgres://admin:s3cr3t_pw@db.internal:5432/prod",
        "error[E0382]: borrow of moved value: `payload`",
        "  --> src/worker.rs:42:18",
      ].join("\n"),
      rightKey: "project.page.slides.agentscrub.slide0RightHead",
      rightProp: "slide0RightHead",
      rightHead: "Scrubbed stdout",
      rightTag: "15 lines · 701 B",
      rightBody: [
        "Downloading registry index [==========] 100%",
        "⠏ Building workspace (7.8s)",
        "2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms",
        "  ... [195 similar lines collapsed]",
        "OPENAI_API_KEY=[REDACTED:OPENAI_KEY]",
        "DATABASE_URL=postgres://admin:[REDACTED:URL_CREDENTIALS]@db.internal:5432/prod",
        "error[E0382]: borrow of moved value: `payload`",
        "  --> src/worker.rs:42:18",
        "[AgentScrub: 248 -> 15 lines | ~9,908 -> ~290 tokens (-97.1%) | 2 redacted]",
      ].join("\n"),
      foot: "stderr: Lines: 248 -> 15 (-94.0%) | Bytes: 21,524 -> 701 (-96.7%) | Tokens~: 9,908 -> 290 (-97.1%) | Secrets: 2 redacted",
    },
    {
      index: "02 / 02",
      ver: "MIT · #![forbid(unsafe_code)]",
      barLeft: "byahmadammar/agentscrub · agentscrub mcp",
      barRight: "4 MCP tools · zero unsafe",
      leftKey: "project.page.slides.agentscrub.slide1LeftHead",
      leftProp: "slide1LeftHead",
      leftHead: "MCP stdio tools",
      leftTag: "agentscrub mcp",
      leftBody: [
        "scrub_log       -> compress & redact piped terminal logs",
        "scrub_file      -> scrub saved build/test logs on disk",
        "analyze_secrets -> inspect 25+ patterns + Shannon entropy",
        "run_and_scrub   -> disabled unless --allow-exec is passed",
      ].join("\n"),
      rightKey: "project.page.slides.agentscrub.slide1RightHead",
      rightProp: "slide1RightHead",
      rightHead: "Safety & build",
      rightTag: "Rust · Cross-platform",
      rightBody: [
        "Memory safety : #![forbid(unsafe_code)] enforced crate-wide",
        "Streams       : cleaned output on stdout, --stats strictly on stderr",
        "Secret rules  : 25+ regex rules (API keys, DB URLs, JWT, PEM) + entropy",
        "Dependencies  : zero external runtime dependencies · MIT licensed",
      ].join("\n"),
      foot: "install: cargo install --git https://github.com/byahmadammar/agentscrub",
    },
  ],
  clipaegis: [
    {
      index: "01 / 02",
      ver: "v1.1.0 · 65 DFA rules · 9.52 ms wipe",
      barLeft: "byahmadammar/clipaegis · v1.1.0",
      barRight: "65 DFA rules · 9.52 ms wipe",
      leftKey: "project.page.slides.clipaegis.slide0LeftHead",
      leftProp: "slide0LeftHead",
      leftHead: "In-memory secret filter",
      leftTag: "RAM-only",
      leftBody: [
        "1. Win32 clipboard hook (ignores Win11 exclusion flags & password managers)",
        "2. 65-rule DFA secret filter in RAM + Luhn, BIP-39 & URL-auth checks",
        "3. Matched secret -> kept off disk, OS clipboard auto-cleared after 30s",
        "4. Ctrl+Shift+R paste sanitizer strips sensitive values on paste",
        "5. Panic wipe clears vault & clipboard memory (9.52 ms measured in v1.1.0)",
      ].join("\n"),
      rightKey: "project.page.slides.clipaegis.slide0RightHead",
      rightProp: "slide0RightHead",
      rightHead: "DPAPI + AES-256-GCM vault",
      rightTag: "DPAPI + AES-256-GCM",
      rightBody: [
        "Encryption : DPAPI (CryptProtectData) + AES-256-GCM portable vault",
        "Memory     : Zeroizing key schedules cleared immediately after use",
        "Writes     : Atomic MoveFileExW updates beside the portable .exe",
        "OCR        : Offline Windows.Media.Ocr (English & Arabic, zero cloud)",
        "Test suite : 78 automated tests · Scoop manifest with pinned SHA-256",
      ].join("\n"),
      foot: "v1.1.0 · Alt+V HUD · EN/AR egui UI · CLI · Offline WinRT OCR · 78 automated tests",
    },
    {
      index: "02 / 02",
      ver: "v1.1.0 · 5 stdio tools · 78 tests",
      barLeft: "clipaegis mcp · local stdio transport",
      barRight: "5 tools · zero open ports",
      leftKey: "project.page.slides.clipaegis.slide1LeftHead",
      leftProp: "slide1LeftHead",
      leftHead: "Redacting MCP tools",
      leftTag: "clipaegis mcp",
      leftBody: [
        "list_recent_clips     -> returns metadata & redacted previews only",
        "search_clips          -> local query across encrypted history",
        "get_clip_redacted     -> masks tokens before returning to agent",
        "sanitize_text_for_ai  -> runs 65-rule DFA redactor over arbitrary text",
        "vault_security_status -> reports DPAPI/AES status & filter counts",
      ].join("\n"),
      rightKey: "project.page.slides.clipaegis.slide1RightHead",
      rightProp: "slide1RightHead",
      rightHead: "Security & distribution",
      rightTag: "Redacted stdio",
      rightBody: [
        "Transport   : Local stdio MCP server (clipaegis mcp), zero open ports",
        "Secret gate : Raw secrets never persisted and never returned over MCP",
        "Exclusions  : Honors Win11 exclusion flags & major password managers",
        "Install     : scoop install clipaegis (isolated portable data/ folder)",
      ].join("\n"),
      foot: "install: scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install clipaegis",
    },
  ],
};

function buildProjectShowcaseMarkup(project, basePath) {
  const prefix = basePath || "";
  const slideI18n = TRANSLATIONS?.en?.project?.page?.slides?.[project.id] || {};
  let slidesHtml = "";
  let captionsHtml = "";
  let dotsHtml = "";
  let slideCount = 2;

  if (project.id === "aegisfiles" || project.id === "buildreap") {
    const mediaList =
      project.id === "aegisfiles"
        ? [
            {
              src: `${prefix}/assets/screenshots/aegisfiles-workspace.webp`,
              alt: "AegisFiles v1.3.2 portable dark workspace on Windows 11",
              w: 1023,
              h: 607,
              index: "01 / 02",
              ver: "v1.3.2 · Rust + GPUI",
              title: slideI18n.slide0Title || "AegisFiles · Windows 11 Workspace",
              desc: slideI18n.slide0Desc || project.tagline.en,
              dotLabel: `01: ${slideI18n.slide0Title || "AegisFiles"}`,
            },
            {
              src: `${prefix}/assets/screenshots/aegisfiles-rtl.webp`,
              alt: "AegisFiles v1.3.2 Arabic RTL layout on Windows 11",
              w: 1023,
              h: 607,
              index: "02 / 02",
              ver: "v1.3.2 · Arabic RTL",
              title: slideI18n.slide1Title || "AegisFiles · Arabic RTL",
              desc: slideI18n.slide1Desc || project.tagline.en,
              dotLabel: `02: ${slideI18n.slide1Title || "AegisFiles Arabic RTL"}`,
            },
          ]
        : [
            {
              src: `${prefix}/assets/screenshots/buildreap-dashboard.webp`,
              alt: "BuildReap v1.1.0 egui desktop GUI showing NTFS physical and hardlink sizes",
              w: 1120,
              h: 700,
              index: "01 / 02",
              ver: "v1.1.0 · egui + NTFS",
              title: slideI18n.slide0Title || "BuildReap · Desktop GUI",
              desc: slideI18n.slide0Desc || project.tagline.en,
              dotLabel: `01: ${slideI18n.slide0Title || "BuildReap Desktop GUI"}`,
            },
            {
              src: `${prefix}/assets/screenshots/buildreap-tui.webp`,
              alt: "BuildReap v1.1.0 ratatui terminal UI with hardlink-deduped disk sizes",
              w: 992,
              h: 574,
              index: "02 / 02",
              ver: "v1.1.0 · ratatui TUI",
              title: slideI18n.slide1Title || "BuildReap · Terminal TUI",
              desc: slideI18n.slide1Desc || project.tagline.en,
              dotLabel: `02: ${slideI18n.slide1Title || "BuildReap Terminal TUI"}`,
            },
          ];

    slideCount = mediaList.length;
    slidesHtml = mediaList
      .map(
        (m, idx) => `                <figure class="ag-window-slide${idx === 0 ? " is-active" : ""}" data-ag-slide="${idx}">
                  <img
                    class="ag-window-img"
                    src="${escapeHtmlAttr(m.src)}"
                    alt="${escapeHtmlAttr(m.alt)}"
                    width="${m.w}"
                    height="${m.h}"
                    loading="${idx === 0 ? "eager" : "lazy"}"${idx === 0 ? '\n                    fetchpriority="high"' : ""}
                    decoding="async"
                  >
                </figure>`
      )
      .join("\n");

    captionsHtml = mediaList
      .map(
        (m, idx) => `              <div class="ag-caption-item${idx === 0 ? " is-active" : ""}" data-ag-caption="${idx}"${idx === 0 ? "" : ' aria-hidden="true"'}>
                <div class="ag-caption-head">
                  <span class="ag-caption-index measured" dir="ltr">${escapeHtmlText(m.index)}</span>
                  <span class="ag-caption-ver measured" dir="ltr">${escapeHtmlText(m.ver)}</span>
                </div>
                <h3 class="ag-caption-title" data-project-slide-title="${idx}">${escapeHtmlText(m.title)}</h3>
                <p class="ag-caption-desc" data-project-slide-desc="${idx}">${escapeHtmlText(m.desc)}</p>
              </div>`
      )
      .join("\n");

    dotsHtml = mediaList
      .map(
        (m, idx) => `              <button
                type="button"
                role="tab"
                class="ag-dot${idx === 0 ? " is-active" : ""}"
                data-ag-dot="${idx}"
                aria-selected="${idx === 0 ? "true" : "false"}"
                aria-label="${escapeHtmlAttr(m.dotLabel)}"
              >
                <span class="ag-dot-track" aria-hidden="true"><span class="ag-dot-fill"></span></span>
              </button>`
      )
      .join("\n");
  } else {
    const specs = GROUNDED_SPECIMEN_SLIDES[project.id] || [];
    slideCount = specs.length;
    slidesHtml = specs
      .map(
        (sp, idx) => `                <figure class="ag-window-slide${idx === 0 ? " is-active" : ""}" data-ag-slide="${idx}">
                  <div class="ag-window-specimen">
                    <div class="ag-specimen-bar">
                      <span>${escapeHtmlText(sp.barLeft)}</span>
                      <span class="ag-specimen-badge">${escapeHtmlText(sp.barRight)}</span>
                    </div>
                    <div class="ag-specimen-grid">
                      <div class="ag-specimen-pane">
                        <div class="ag-specimen-pane-head">
                          <span data-specimen-label="${escapeHtmlAttr(sp.leftKey)}">${escapeHtmlText(slideI18n[sp.leftProp] || sp.leftHead)}</span>
                          <span dir="ltr">${escapeHtmlText(sp.leftTag)}</span>
                        </div>
                        <pre class="ag-specimen-pre">${escapeHtmlText(sp.leftBody)}</pre>
                      </div>
                      <div class="ag-specimen-pane">
                        <div class="ag-specimen-pane-head">
                          <span data-specimen-label="${escapeHtmlAttr(sp.rightKey)}">${escapeHtmlText(slideI18n[sp.rightProp] || sp.rightHead)}</span>
                          <span dir="ltr">${escapeHtmlText(sp.rightTag)}</span>
                        </div>
                        <pre class="ag-specimen-pre">${escapeHtmlText(sp.rightBody)}</pre>
                      </div>
                    </div>
                    <div class="ag-specimen-foot">${escapeHtmlText(sp.foot)}</div>
                  </div>
                </figure>`
      )
      .join("\n");

    captionsHtml = specs
      .map((sp, idx) => {
        const title = slideI18n[`slide${idx}Title`] || project.name;
        const desc = slideI18n[`slide${idx}Desc`] || project.tagline.en;
        return `              <div class="ag-caption-item${idx === 0 ? " is-active" : ""}" data-ag-caption="${idx}"${idx === 0 ? "" : ' aria-hidden="true"'}>
                <div class="ag-caption-head">
                  <span class="ag-caption-index measured" dir="ltr">${escapeHtmlText(sp.index)}</span>
                  <span class="ag-caption-ver measured" dir="ltr">${escapeHtmlText(sp.ver)}</span>
                </div>
                <h3 class="ag-caption-title" data-project-slide-title="${idx}">${escapeHtmlText(title)}</h3>
                <p class="ag-caption-desc" data-project-slide-desc="${idx}">${escapeHtmlText(desc)}</p>
              </div>`;
      })
      .join("\n");

    dotsHtml = specs
      .map((sp, idx) => {
        const title = slideI18n[`slide${idx}Title`] || project.name;
        return `              <button
                type="button"
                role="tab"
                class="ag-dot${idx === 0 ? " is-active" : ""}"
                data-ag-dot="${idx}"
                aria-selected="${idx === 0 ? "true" : "false"}"
                aria-label="${escapeHtmlAttr(`${sp.index.slice(0, 2)}: ${title}`)}"
              >
                <span class="ag-dot-track" aria-hidden="true"><span class="ag-dot-fill"></span></span>
              </button>`;
      })
      .join("\n");
  }

  return { slideCount: String(slideCount), slidesHtml, captionsHtml, dotsHtml };
}

function renderProjectTokens(config, project, nextProject) {
  const basePath = config.basePath || "";
  const canonicalUrl = `${config.siteUrl}/${project.id}/`;
  const ogImageUrl = `${config.siteUrl}/${project.ogImage || `assets/og-${project.id}.png`}`;
  const metaEn = TRANSLATIONS?.en?.project?.page?.meta?.[project.id];

  const pageTitle = metaEn?.title || `${project.name} | ${project.tagline.en} · Ahmed Ammar`;
  const metaDescription = metaEn?.description || project.problemSolved.en || project.tagline.en;
  const ogImageAlt =
    metaEn?.ogAlt || `${project.name}: ${project.shortDesc?.en || project.tagline.en} by Ahmed Ammar`;

  const markSvg = PROJECT_MARKS[project.id] || "";

  const metaChips = [
    project.primaryLanguage,
    project.license,
    project.status?.en,
    ...project.tags.filter((t) => t.en !== project.primaryLanguage).slice(0, 3).map((t) => t.en),
  ].filter(Boolean);

  const metaChipsHtml = metaChips
    .map((chip, idx) => `<li class="project-meta-chip measured" data-project-chip="${idx}" dir="ltr">${escapeHtmlText(chip)}</li>`)
    .join("\n          ");

  const actionsParts = [
    `<a class="ag-cta ag-cta--primary" href="${escapeHtmlAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
            <span data-i18n="project.page.sourceBtn">Source</span>
            <span data-icon-slot="arrowUpRight" aria-hidden="true"></span>
          </a>`,
  ];
  if (project.releasesUrl) {
    actionsParts.push(
      `<a class="ag-cta ag-cta--glass" href="${escapeHtmlAttr(project.releasesUrl)}" target="_blank" rel="noopener noreferrer">
            <span data-i18n="project.page.releaseBtn">Latest release</span>
            <span class="measured" dir="ltr">${escapeHtmlText(project.status.en)}</span>
            <span data-icon-slot="arrowUpRight" aria-hidden="true"></span>
          </a>`
    );
  }
  const actionsHtml = actionsParts.join("\n          ");

  const installBarHtml = `<span class="project-install-label" data-i18n="project.page.installLabel">Install</span>
          <code class="project-install-cmd" id="project-install-cmd" dir="ltr">${escapeHtmlText(project.installSnippet)}</code>
          <button
            type="button"
            class="project-copy-btn"
            id="project-install-copy"
            data-copy-cmd="${escapeHtmlAttr(project.installSnippet)}"
          >
            <span data-icon-slot="copy" aria-hidden="true"></span>
            <span data-copy-label data-i18n="copy">Copy</span>
          </button>`;

  const showcase = buildProjectShowcaseMarkup(project, basePath);

  const stepsSource = project.highlights?.en || [];
  const stepsHtml = stepsSource
    .slice(0, 4)
    .map((text, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      return `          <article class="glass-scene-card project-step-card" data-fold-stagger="${idx}">
            <div class="project-step-head">
              <span class="project-step-num measured" dir="ltr">${num}</span>
            </div>
            <p class="project-step-body" data-project-step-body="${idx}">${escapeHtmlText(text)}</p>
          </article>`;
    })
    .join("\n");

  const facts = [
    {
      key: "interface",
      labelI18n: "modal.interfaceLabel",
      labelFallback: "Interfaces",
      value: project.facts?.interface?.en || project.stackLine,
      isLtr: false,
    },
    {
      key: "distribution",
      labelI18n: "modal.distributionLabel",
      labelFallback: "Distribution",
      value: project.facts?.distribution?.en || project.license,
      isLtr: false,
    },
    {
      key: "safety",
      labelI18n: "modal.safetyLabel",
      labelFallback: "Verification & Safety",
      value: project.facts?.safety?.en || project.caseStudy?.evidence?.en || "",
      isLtr: false,
    },
    {
      key: "run",
      labelI18n: "project.page.runLabel",
      labelFallback: "Verify / Run",
      value: project.runSnippet || "",
      isLtr: true,
    },
  ].filter((f) => f.value);

  const factsHtml = facts
    .map(
      (f) => `            <div class="project-fact-item" data-scrub-row>
              <dt class="project-fact-label" data-i18n="${escapeHtmlAttr(f.labelI18n)}">${escapeHtmlText(f.labelFallback)}</dt>
              <dd class="project-fact-value${f.isLtr ? " measured" : ""}" data-project-fact="${escapeHtmlAttr(f.key)}"${f.isLtr ? ' dir="ltr"' : ""}>${
                f.isLtr ? `<code>${escapeHtmlText(f.value)}</code>` : escapeHtmlText(f.value)
              }</dd>
            </div>`
    )
    .join("\n");

  const mcpToolsHtml =
    Array.isArray(project.mcpTools) && project.mcpTools.length > 0
      ? `          <div class="project-mcp-block" data-scrub-row>
            <h3 class="project-subhead" data-i18n="project.page.mcpToolsLabel">MCP Tools</h3>
            <ul class="project-mcp-list" dir="ltr">
              ${project.mcpTools.map((tool) => `<li class="project-mcp-chip"><code>${escapeHtmlText(tool)}</code></li>`).join("\n              ")}
            </ul>
          </div>`
      : "";

  const upstream = project.caseStudy?.upstreamCredit;
  const creditsHtml = upstream
    ? `          <div class="project-credits-block" id="project-credits" data-scrub-row>
            <h3 class="project-subhead" data-i18n="project.page.creditsTitle">Upstream Credit &amp; License</h3>
            <p class="project-credits-text" id="project-credits-text">
              <span data-project-credit-note>${escapeHtmlText(upstream.en)}</span>
              <a class="editorial-link" href="${escapeHtmlAttr(upstream.url)}" target="_blank" rel="noopener noreferrer" dir="ltr">
                <span>${escapeHtmlText(upstream.repo)}</span>
                <span data-icon-slot="arrowUpRight" aria-hidden="true"></span>
              </a>
            </p>
          </div>`
    : `          <div class="project-credits-block" id="project-credits" data-scrub-row>
            <h3 class="project-subhead" data-i18n="project.page.creditsTitle">Architecture &amp; License</h3>
            <p class="project-credits-text" id="project-credits-text" data-project-arch-note>${escapeHtmlText(project.architectureNote?.en || "")}</p>
          </div>`;

  const detailsHtml = `          <dl class="project-facts-grid">
${factsHtml}
          </dl>
${mcpToolsHtml}
${creditsHtml}`;

  const nextMarkSvg = PROJECT_MARKS[nextProject.id] || "";
  const nextHtml = `          <div class="project-next-meta">
            <span class="project-next-kicker" data-i18n="project.page.nextProjectLabel">Next</span>
            <span class="project-next-index measured" dir="ltr">${escapeHtmlText(nextProject.index)}</span>
          </div>
          <div class="project-next-main">
            <span class="project-next-mark" aria-hidden="true">${nextMarkSvg}</span>
            <div class="project-next-copy">
              <span class="project-next-name" id="project-next-name"><bdi dir="ltr">${escapeHtmlText(nextProject.name)}</bdi></span>
              <span class="project-next-pitch" id="project-next-pitch">${escapeHtmlText(nextProject.shortDesc?.en || nextProject.tagline.en)}</span>
            </div>
            <span class="project-next-arrow" data-icon-slot="arrowRight" aria-hidden="true"></span>
          </div>`;

  const lcpPreloadSrc =
    project.id === "aegisfiles"
      ? `${basePath}/assets/screenshots/aegisfiles-workspace.webp`
      : project.id === "buildreap"
        ? `${basePath}/assets/screenshots/buildreap-dashboard.webp`
        : "";
  const lcpPreloadHtml = lcpPreloadSrc
    ? `<link rel="preload" as="image" href="${escapeHtmlAttr(lcpPreloadSrc)}" fetchpriority="high">`
    : "";

  return {
    SITE_URL: escapeHtmlAttr(config.siteUrl),
    BASE_PATH: escapeHtmlAttr(basePath),
    CANONICAL_URL: escapeHtmlAttr(canonicalUrl),
    OG_IMAGE_URL: escapeHtmlAttr(ogImageUrl),
    OG_IMAGE_ALT: escapeHtmlAttr(ogImageAlt),
    LCP_PRELOAD_HTML: lcpPreloadHtml,
    PAGE_TITLE: escapeHtmlText(pageTitle),
    OG_TITLE: escapeHtmlAttr(pageTitle),
    META_DESCRIPTION: escapeHtmlAttr(metaDescription),
    JSON_LD: buildProjectJsonLd(config, project),
    BUILD_DATE: escapeHtmlAttr(config.buildDate),
    PROJECT_SLUG: escapeHtmlAttr(project.id),
    PROJECT_NAME: escapeHtmlText(project.name),
    PROJECT_MARK_SVG: markSvg,
    PROJECT_PITCH: escapeHtmlText(project.tagline.en),
    PROJECT_SUMMARY: escapeHtmlText(project.summary?.en || project.problemSolved.en),
    PROJECT_META_CHIPS_HTML: metaChipsHtml,
    PROJECT_ACTIONS_HTML: actionsHtml,
    PROJECT_INSTALL_BAR_HTML: installBarHtml,
    SHOWCASE_SLIDE_COUNT: showcase.slideCount,
    SHOWCASE_SLIDES_HTML: showcase.slidesHtml,
    SHOWCASE_CAPTIONS_HTML: showcase.captionsHtml,
    SHOWCASE_DOTS_HTML: showcase.dotsHtml,
    PROJECT_STEPS_HTML: stepsHtml,
    PROJECT_DETAILS_HTML: detailsHtml,
    NEXT_SLUG: escapeHtmlAttr(nextProject.id),
    NEXT_PROJECT_HTML: nextHtml,
  };
}

/**
 * Generate a standards-compliant sitemap.xml with xhtml:link hreflang alternates
 * for the home page and all 4 dedicated selected-project pages.
 */
export function generateSitemapXml(config) {
  const rootUrl = `${config.siteUrl}/`;
  const rootLangEntries = config.supportedLangs.map((lang) => ({
    lang,
    href: lang === config.defaultLang ? rootUrl : `${config.siteUrl}/${encodeURIComponent(lang)}/`,
  }));
  const rootAlternates = rootLangEntries.map(
    ({ lang, href }) =>
      `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}" />`
  );
  rootAlternates.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(rootUrl)}" />`
  );

  const rootBlocks = rootLangEntries.flatMap(({ href }, idx) => [
    "  <url>",
    `    <loc>${escapeXml(href)}</loc>`,
    ...rootAlternates,
    `    <lastmod>${escapeXml(config.buildDate)}</lastmod>`,
    "    <changefreq>monthly</changefreq>",
    `    <priority>${idx === 0 ? "1.0" : "0.9"}</priority>`,
    "  </url>",
  ]);

  const buildProjectUrlBlock = (url, priority) => {
    const alternateLinks = config.supportedLangs.map((lang) => {
      const href = lang === config.defaultLang ? url : `${url}?lang=${encodeURIComponent(lang)}`;
      return `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}" />`;
    });
    alternateLinks.push(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(url)}" />`
    );

    return [
      "  <url>",
      `    <loc>${escapeXml(url)}</loc>`,
      ...alternateLinks,
      `    <lastmod>${escapeXml(config.buildDate)}</lastmod>`,
      "    <changefreq>monthly</changefreq>",
      `    <priority>${priority}</priority>`,
      "  </url>",
    ];
  };

  const urlBlocks = [
    ...rootBlocks,
    ...FEATURED_PROJECT_SLUGS.flatMap((slug) =>
      buildProjectUrlBlock(`${config.siteUrl}/${slug}/`, "0.85")
    ),
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlBlocks,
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
  /\b(href|src)="((?:\.{1,2}\/|\/)[^"#?]*\.(?:css|js|mjs|svg|webp|png|jpg|jpeg|ico|webmanifest))"/gi;

/**
 * Append ?v=<assetHash> to every local static asset href/src in rendered HTML documents
 * without touching external URLs, fragment anchors, or root navigation paths.
 */
export function fingerprintHtmlAssets(html, assetHash) {
  return html.replace(LOCAL_HTML_ASSET_RE, (_, attr, url) => `${attr}="${url}?v=${assetHash}"`);
}

/**
 * Transform a rendered root index.html into a static Arabic RTL entry document at /ar/index.html.
 * Preserves strict CSP, JSON-LD, and fingerprinted relative asset links (rewriting ./ -> ../).
 */
export function localizeIndexHtmlToArabic(rawIndexHtml, config, tokens) {
  const arTitle =
    config.titleAr || "أحمد عمار (@byahmadammar) | أدوات Rust و Windows";
  const arDesc =
    config.descriptionAr ||
    "الموقع الشخصي لأحمد عمار (@byahmadammar)، طالب ثانوي في مصر يبني أدوات محلية بلغة Rust لنظام Windows والأمان ودعم العربية RTL.";

  const arTokens = {
    ...tokens,
    CANONICAL_URL: escapeHtmlAttr(`${config.siteUrl}/ar/`),
  };

  const escapedTitle = escapeHtmlAttr(arTitle);
  const escapedDesc = escapeHtmlAttr(arDesc);

  let html = renderHtmlTemplate(rawIndexHtml, arTokens, "ar/index.html");
  html = html.replace(
    /<html\b[^>]*\blang="en"[^>]*\bdir="ltr"/i,
    '<html lang="ar" dir="rtl"'
  );
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*>/i,
    `<meta name="description" content="${escapedDesc}">`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*>/i,
    `<meta property="og:title" content="${escapedTitle}">`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*>/i,
    `<meta property="og:description" content="${escapedDesc}">`
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="en_US"\s*>/i,
    '<meta property="og:locale" content="ar_EG">'
  );
  html = html.replace(
    /<meta\s+property="og:locale:alternate"\s+content="ar_EG"\s*>/i,
    '<meta property="og:locale:alternate" content="en_US">'
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*>/i,
    `<meta name="twitter:title" content="${escapedTitle}">`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*>/i,
    `<meta name="twitter:description" content="${escapedDesc}">`
  );
  // Rewrite root-relative ./ asset URLs to ../ for nested /ar/index.html.
  html = html.replace(/\b(href|src)="\.\//g, '$1="../');
  return html;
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

  // Render top-level HTML templates (index.html, 404.html — excluding src/project.html template).
  const jsonLd = buildJsonLd(config);
  const htmlFiles = fs
    .readdirSync(srcDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html") && entry.name !== "project.html")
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

    if (fileName === "index.html" && config.supportedLangs.includes("ar")) {
      const arDir = path.join(outDir, "ar");
      fs.mkdirSync(arDir, { recursive: true });
      const arRendered = fingerprintHtmlAssets(
        localizeIndexHtmlToArabic(rawHtml, config, tokens),
        assetHash
      );
      fs.writeFileSync(path.join(arDir, "index.html"), arRendered, "utf8");
    }
  }

  const emittedHtmlFiles = config.supportedLangs.includes("ar")
    ? [...htmlFiles, "ar/index.html"]
    : [...htmlFiles];

  // Render dedicated selected-project pages: dist/<slug>/index.html from src/project.html
  const projectPages = [];
  const projectTemplatePath = path.join(srcDir, "project.html");
  if (fs.existsSync(projectTemplatePath)) {
    const projectTemplate = fs.readFileSync(projectTemplatePath, "utf8");
    const featuredList = FEATURED_PROJECT_SLUGS.map((slug) => {
      const found = PROJECTS.find((p) => p.id === slug);
      if (!found) {
        throw new Error(`Featured project "${slug}" missing from src/data/site-data.js`);
      }
      return found;
    });

    for (let i = 0; i < featuredList.length; i += 1) {
      const project = featuredList[i];
      const nextProject = featuredList[(i + 1) % featuredList.length];
      const tokens = renderProjectTokens(config, project, nextProject);
      const rendered = fingerprintHtmlAssets(
        renderHtmlTemplate(projectTemplate, tokens, `${project.id}/index.html`),
        assetHash
      );
      const slugDir = path.join(outDir, project.id);
      fs.mkdirSync(slugDir, { recursive: true });
      fs.writeFileSync(path.join(slugDir, "index.html"), rendered, "utf8");
      projectPages.push(`${project.id}/index.html`);
    }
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
    htmlFiles: emittedHtmlFiles,
    projectPages,
    copiedDirs,
    cnameWritten,
  };

  if (!quiet) {
    console.log(
      `[build] Built ${emittedHtmlFiles.length} top-level + ${projectPages.length} project HTML file(s) -> ${outDir} (v=${assetHash}, siteUrl=${config.siteUrl}${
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
