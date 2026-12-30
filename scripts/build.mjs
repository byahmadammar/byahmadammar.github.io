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
import { PROJECT_PAGE_SLUGS, PROJECTS, SITE_PROFILE } from "../src/data/site-data.js";
import { TRANSLATIONS } from "../src/data/i18n.js";
import { PROJECT_MARKS } from "../src/data/icons.js";
import { renderBidiHtml } from "../src/scripts/sanitize.js";
import {
  AGENTSCRUB_TRANSCRIPT,
  MEDIA,
  TRANSCRIPT_LABEL,
  expandMediaPlaceholders,
  getMedia,
  mediaUrl,
  renderFigure,
  renderPicture,
  renderVideo,
} from "../src/data/media.js";

export {
  AGENTSCRUB_TRANSCRIPT,
  MEDIA,
  PROJECT_PAGE_SLUGS,
  TRANSCRIPT_LABEL,
  expandMediaPlaceholders,
  getMedia,
  mediaUrl,
  renderFigure,
  renderPicture,
  renderVideo,
};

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
    project.id === "agentscrub" || project.id === "projmedic"
      ? "Windows, macOS, Linux"
      : project.id === "aegisfiles"
        ? "Windows 11"
        : "Windows";

  const license =
    project.license === "MIT"
      ? "https://opensource.org/licenses/MIT"
      : project.license === "MIT OR Apache-2.0"
        ? ["https://opensource.org/licenses/MIT", "https://www.apache.org/licenses/LICENSE-2.0"]
        : project.license;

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
    license,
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

const PROJECT_MEDIA_LAYOUTS = {
  aegisfiles: {
    lead: { kind: "video", id: "aegisfiles-demo" },
    bilingualPair: {
      en: "aegisfiles-06-live-v132-workspace-dark-en",
      ar: "aegisfiles-07-live-v132-arabic-rtl-dark",
    },
    stack: [
      "aegisfiles-08-aegis-native-splash-v133",
      "aegisfiles-05-real-archive-opened-dual-pane-dark",
      "aegisfiles-03-live-ui-search-everything",
      "aegisfiles-01-arabic-settings-multiline-cards",
    ],
  },
  buildreap: {
    lead: { kind: "image", id: "buildreap-gui-dark" },
    bilingualPair: {
      en: "buildreap-gui-dashboard",
      ar: "buildreap-gui-arabic",
    },
    stack: [
      "buildreap-gui-ai-models",
      "buildreap-gui-dryrun-modal",
      "buildreap-tui",
      "buildreap-html-report-dark",
    ],
  },
  clipaegis: {
    lead: { kind: "image", id: "clipaegis-07-vault-dark-mode" },
    bilingualPair: {
      en: "clipaegis-01-vault-overview-en",
      ar: "clipaegis-04-arabic-rtl-vault",
    },
    stack: [
      "clipaegis-06-live-secret-blocked",
      "clipaegis-02-secret-firewall-redactor",
      "clipaegis-03-offline-ocr-vault",
      "clipaegis-05-quick-popup-incognito",
    ],
  },
  agentscrub: {
    lead: { kind: "image", id: "agentscrub-stats", includeTranscriptBelow: true },
  },
  projmedic: {
    lead: { kind: "image", id: "projmedic-gui-dark" },
    bilingualPair: {
      en: "projmedic-gui-light",
      ar: "projmedic-gui-arabic-rtl",
    },
    stack: ["projmedic-html-report"],
  },
  persistwatch: {
    lead: { kind: "image", id: "persistwatch-tui" },
    reportPair: ["persistwatch-html-dark", "persistwatch-html-light"],
  },
  netledger: {
    lead: { kind: "image", id: "netledger-tui" },
  },
  installdiff: {
    lead: {
      kind: "image",
      id: "installdiff-cli",
      figureClassMod: "project-figure--cli-portrait",
    },
    reportPair: ["installdiff-html-dark", "installdiff-html-light"],
  },
};

function widthCapClassFor(width) {
  if ([960, 992, 1023, 1024, 1040, 1120, 1180].includes(width)) {
    return ` project-figure--w${width}`;
  }
  return "";
}

function buildAvifPreloadHtml(item, { prefix = ".", sizes = "" } = {}) {
  const resolved = typeof item === "string" ? getMedia(item) : item;
  if (!resolved || !resolved.avif?.length) return "";
  const effectiveSizes = sizes || `(min-width: 1248px) ${Math.min(resolved.width, 1200)}px, 100vw`;
  const srcset = resolved.avif
    .map((c) => `${mediaUrl(c.src, { prefix, version: "" })} ${c.w}w`)
    .join(", ");
  return `<link rel="preload" as="image" type="image/avif" imagesrcset="${escapeHtmlAttr(srcset)}" imagesizes="${escapeHtmlAttr(effectiveSizes)}" fetchpriority="high">`;
}

function renderProjectShotFigure(
  shotId,
  basePath,
  { pairLang = "", sizes = "", lead = false, fold = false, figureClassMod = "" } = {}
) {
  const shot = getMedia(shotId);
  if (!shot) {
    throw new Error(`Missing screenshot "${shotId}" in src/data/media.js`);
  }
  const prefix = basePath || "";
  const highestWebp = shot.webp[shot.webp.length - 1];
  const fullSrc = mediaUrl(highestWebp.src, { prefix, version: "" });
  const picOpts = {
    prefix,
    version: "",
    lang: "en",
    eager: Boolean(lead),
    ...(sizes ? { sizes } : {}),
  };
  const widthCls = figureClassMod
    ? ` ${figureClassMod}`
    : pairLang
      ? ""
      : widthCapClassFor(shot.width);
  const leadCls = lead ? " project-figure--lead" : "";
  const pairAttr = pairLang ? ` data-pair-lang="${escapeHtmlAttr(pairLang)}"` : "";
  const tallAttr = shot.tall ? ' data-tall="true"' : "";
  const foldAttr = fold ? " data-fold" : "";
  const frameCls = [
    "media-frame",
    lead ? "media-frame--lead" : "",
    shot.tall ? "media-frame--tall" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const cap = shot.caption?.en || "";

  return `<figure class="project-figure${leadCls}${widthCls}" data-media="${escapeHtmlAttr(shot.id)}" data-kind="image"${tallAttr}${pairAttr}${foldAttr}>
            <div class="${frameCls}">
              <button
                type="button"
                class="project-shot-btn"
                data-lightbox-id="${escapeHtmlAttr(shot.id)}"
                data-full-src="${escapeHtmlAttr(fullSrc)}"
              >
                ${renderPicture(shot, picOpts)}
              </button>
            </div>
            <figcaption data-media-caption="${escapeHtmlAttr(shot.id)}">${escapeHtmlText(cap)}</figcaption>
          </figure>`;
}

function renderAgentScrubTranscriptFigure(ppEn) {
  const capText = TRANSCRIPT_LABEL?.en || ppEn.transcriptLabel || "Terminal transcript from the README";
  const pipeCmd = `cargo test 2>&1 | ${AGENTSCRUB_TRANSCRIPT.command}`;
  return `<figure class="project-figure project-figure--transcript project-figure--transcript-below" data-kind="transcript">
          <div class="terminal-transcript">
            <div class="terminal-transcript-head">
              <code class="terminal-transcript-cmd" dir="ltr">${escapeHtmlText(AGENTSCRUB_TRANSCRIPT.command)}</code>
              <span dir="ltr">stdout + stderr</span>
            </div>
            <pre class="terminal-transcript-pre" dir="ltr" tabindex="0"><span class="terminal-prompt">$ </span>${escapeHtmlText(pipeCmd)}
${escapeHtmlText(AGENTSCRUB_TRANSCRIPT.stdout)}

<span class="terminal-stderr-head"># stderr (--stats)</span>
${escapeHtmlText(AGENTSCRUB_TRANSCRIPT.stderr)}</pre>
          </div>
          <figcaption data-transcript-caption>${escapeHtmlText(capText)}</figcaption>
        </figure>`;
}

function buildProjectMediaSections(project, basePath, ppEn) {
  const prefix = basePath || "";
  const layout = PROJECT_MEDIA_LAYOUTS[project.id];
  if (!layout || !layout.lead) {
    throw new Error(`Missing PROJECT_MEDIA_LAYOUTS entry for "${project.id}" in scripts/build.mjs`);
  }

  let leadMediaHtml = "";
  let lcpPreloadHtml = "";

  if (layout.lead.kind === "video") {
    const demo = getMedia(layout.lead.id);
    if (!demo || demo.kind !== "video") {
      throw new Error(`Missing demo video "${layout.lead.id}" for "${project.id}" in src/data/media.js`);
    }
    const posterCandidate =
      [...demo.poster.webp].reverse().find((c) => c.w <= 1280) || demo.poster.webp[0];
    const lcpPreloadSrc = mediaUrl(posterCandidate.src, { prefix, version: "" });
    lcpPreloadHtml = `<link rel="preload" as="image" href="${escapeHtmlAttr(lcpPreloadSrc)}" fetchpriority="high">`;

    leadMediaHtml = `<figure class="project-figure project-figure--lead${widthCapClassFor(demo.width)}" data-media="${escapeHtmlAttr(demo.id)}" data-kind="video" data-fold>
          <div class="media-frame media-frame--lead">
            ${renderVideo(demo, { prefix, version: "", lang: "en", className: "project-video" })}
          </div>
          <figcaption data-media-caption="${escapeHtmlAttr(demo.id)}">${escapeHtmlText(demo.caption?.en || "")}</figcaption>
        </figure>`;
  } else {
    const leadShot = getMedia(layout.lead.id);
    if (!leadShot) {
      throw new Error(`Missing lead screenshot "${layout.lead.id}" for "${project.id}" in src/data/media.js`);
    }
    const leadSizes =
      layout.lead.sizes || `(min-width: 1248px) ${Math.min(leadShot.width, 1200)}px, 100vw`;
    lcpPreloadHtml = buildAvifPreloadHtml(leadShot, { prefix, sizes: leadSizes });

    leadMediaHtml = renderProjectShotFigure(leadShot.id, basePath, {
      lead: true,
      fold: true,
      sizes: leadSizes,
      figureClassMod: layout.lead.figureClassMod || "",
    });

    if (layout.lead.includeTranscriptBelow) {
      leadMediaHtml = `${leadMediaHtml}\n          ${renderAgentScrubTranscriptFigure(ppEn)}`;
    }
  }

  const pairSizes = "(min-width: 768px) 576px, calc(100vw - 40px)";
  let pairBlockHtml = "";
  if (layout.bilingualPair) {
    const enPairHtml = renderProjectShotFigure(layout.bilingualPair.en, basePath, {
      pairLang: "en",
      sizes: pairSizes,
    });
    const arPairHtml = renderProjectShotFigure(layout.bilingualPair.ar, basePath, {
      pairLang: "ar",
      sizes: pairSizes,
    });
    pairBlockHtml = `        <div class="project-pair" data-en-ar-pair>
          ${enPairHtml}
          ${arPairHtml}
        </div>`;
  } else if (Array.isArray(layout.reportPair) && layout.reportPair.length > 0) {
    const pairItemsHtml = layout.reportPair
      .map((id) => renderProjectShotFigure(id, basePath, { sizes: pairSizes }))
      .join("\n          ");
    pairBlockHtml = `        <div class="project-pair">
          ${pairItemsHtml}
        </div>`;
  }

  const stackIds = Array.isArray(layout.stack) ? layout.stack : [];
  const stackBlockHtml =
    stackIds.length > 0
      ? `        <div class="project-screens-stack">
          ${stackIds.map((id) => renderProjectShotFigure(id, basePath)).join("\n          ")}
        </div>`
      : "";

  if (!pairBlockHtml && !stackBlockHtml) {
    return { leadMediaHtml, screensSectionHtml: "", lcpPreloadHtml };
  }

  const screensTitle = ppEn.screensTitle || "Screens";
  const innerBlocks = [pairBlockHtml, stackBlockHtml].filter(Boolean).join("\n");
  const screensSectionHtml = `    <!-- Section 2: Real Screenshot Sequence -->
    <section class="project-band project-screens-band" id="screens" aria-labelledby="screens-heading">
      <div class="container">
        <h2 class="project-section-title" id="screens-heading" data-i18n="project.page.screensTitle">${escapeHtmlText(screensTitle)}</h2>
${innerBlocks}
      </div>
    </section>`;

  return { leadMediaHtml, screensSectionHtml, lcpPreloadHtml };
}

function renderProjectTokens(config, project, nextProject) {
  const basePath = config.basePath || "";
  const canonicalUrl = `${config.siteUrl}/${project.id}/`;
  const ogImageUrl = `${config.siteUrl}/${project.ogImage || `assets/og-${project.id}.png`}`;
  const ppEn = TRANSLATIONS?.en?.project?.page || {};
  const prEn = TRANSLATIONS?.en?.projects || {};
  const metaEn = ppEn.meta?.[project.id];

  const pageTitle = metaEn?.title || `${project.name} | ${project.tagline.en} · Ahmed Ammar`;
  const metaDescription = metaEn?.description || project.problemSolved.en || project.tagline.en;
  const ogImageAlt =
    metaEn?.ogAlt || `${project.name}: ${project.shortDesc?.en || project.tagline.en} by Ahmed Ammar`;

  const hasRelease = Boolean(project.releasesUrl);
  const factsLineParts = [
    hasRelease && project.status?.en
      ? `<span class="measured" dir="ltr">${escapeHtmlText(project.status.en)}</span>`
      : "",
    project.license ? `<span dir="ltr">${escapeHtmlText(project.license)}</span>` : "",
    project.primaryLanguage ? `<span dir="ltr">${escapeHtmlText(project.primaryLanguage)}</span>` : "",
    project.facts?.platform?.en ? escapeHtmlText(project.facts.platform.en) : "",
    project.facts?.interface?.en ? escapeHtmlText(project.facts.interface.en) : "",
  ].filter(Boolean);
  const factsLineHtml = factsLineParts.join(" · ");

  const sourceLabel = ppEn.sourceBtn || "Source";
  const actionsParts = [];
  if (hasRelease) {
    const dlTemplate = ppEn.downloadBtn || "Download {version}";
    const dlLabel = dlTemplate.replace("{version}", project.status?.en || "");
    actionsParts.push(
      `<a class="btn-primary" href="${escapeHtmlAttr(project.releasesUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtmlText(dlLabel)}</span></a>`
    );
    actionsParts.push(
      `<a class="text-link project-action-link" href="${escapeHtmlAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtmlText(sourceLabel)}<span class="sr-only">: ${escapeHtmlText(project.name)}</span></span></a>`
    );
  } else {
    actionsParts.push(
      `<a class="btn-primary" href="${escapeHtmlAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtmlText(sourceLabel)}<span class="sr-only">: ${escapeHtmlText(project.name)}</span></span></a>`
    );
  }
  const actionsHtml = actionsParts.join("\n            ");

  const installCmd = project.installSnippet || project.runSnippet || "";
  const copyLabel = prEn.copyBtn || "Copy";
  const copyAriaPrefix = prEn.copyAriaPrefix || "Copy install command for";
  const installBarHtml = `<code class="copy-bar-cmd" id="project-install-cmd" dir="ltr" tabindex="0">${escapeHtmlText(installCmd)}</code>
            <button
              type="button"
              class="btn-secondary project-copy-btn copy-btn"
              id="project-install-copy"
              data-copy-cmd="${escapeHtmlAttr(installCmd)}"
              aria-label="${escapeHtmlAttr(`${copyAriaPrefix} ${project.name}`)}"
            >
              <span data-copy-label>${escapeHtmlText(copyLabel)}</span>
            </button>`;

  const { leadMediaHtml, screensSectionHtml, lcpPreloadHtml } = buildProjectMediaSections(
    project,
    basePath,
    ppEn
  );

  const howItems = Array.isArray(ppEn.how?.[project.id]) ? ppEn.how[project.id].slice(0, 3) : [];
  const stepsHtml = howItems
    .map(
      (item) => `          <div class="project-how-item">
            <h3 class="project-how-heading">${renderBidiHtml(item.title, "en")}</h3>
            <p class="project-how-body">${renderBidiHtml(item.body, "en")}</p>
          </div>`
    )
    .join("\n");

  const factRows = [
    hasRelease && project.status?.en
      ? {
          label: ppEn.factVersion || "Version",
          html: `<span class="measured" dir="ltr">${escapeHtmlText(project.status.en)}</span>`,
        }
      : null,
    project.license
      ? {
          label: ppEn.factLicense || "License",
          html: `<span dir="ltr">${escapeHtmlText(project.license)}</span>`,
        }
      : null,
    project.facts?.platform?.en
      ? {
          label: ppEn.factPlatform || "Platform",
          html: escapeHtmlText(project.facts.platform.en),
        }
      : null,
    project.facts?.interface?.en
      ? {
          label: ppEn.factInterfaces || "Interfaces",
          html: escapeHtmlText(project.facts.interface.en),
        }
      : null,
    project.facts?.distribution?.en
      ? {
          label: ppEn.factPackaging || "Packaging",
          html: escapeHtmlText(project.facts.distribution.en),
        }
      : null,
    project.facts?.safety?.en
      ? {
          label: ppEn.factChecks || "Safety checks",
          html: escapeHtmlText(project.facts.safety.en),
        }
      : null,
    Array.isArray(project.mcpTools) && project.mcpTools.length > 0
      ? {
          label: ppEn.factMcp || "MCP tools",
          html: `<span dir="ltr">${project.mcpTools.map((t) => `<code>${escapeHtmlText(t)}</code>`).join(" · ")}</span>`,
        }
      : null,
    project.runSnippet
      ? {
          label: ppEn.factRun || "Run",
          html: `<code class="project-dl-code" dir="ltr" tabindex="0">${escapeHtmlText(project.runSnippet)}</code>`,
        }
      : null,
  ].filter(Boolean);

  const detailsHtml = factRows
    .map(
      (row) => `          <div class="project-dl-row">
            <dt class="project-dl-term">${escapeHtmlText(row.label)}</dt>
            <dd class="project-dl-desc">${row.html}</dd>
          </div>`
    )
    .join("\n");

  const upstream = project.caseStudy?.upstreamCredit;
  const licenseNote = /apache/i.test(project.license || "")
    ? ppEn.dualLicenseNote || "Open source under MIT or Apache-2.0. Full source code and releases are on GitHub:"
    : ppEn.mitLicenseNote || "Open source under the MIT license. Full source code and releases are on GitHub:";
  const creditsHtml = upstream
    ? `<p class="project-credits-copy">${escapeHtmlText(upstream.en)} <a class="text-link" href="${escapeHtmlAttr(upstream.url)}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">${escapeHtmlText(upstream.repo)}</bdi></a></p>`
    : `<p class="project-credits-copy">${escapeHtmlText(licenseNote)} <a class="text-link" href="${escapeHtmlAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">${escapeHtmlText(project.repoSlug)}</bdi></a></p>`;

  const nextLabel = ppEn.nextProjectLabel || "Next";
  const nextHtml = `<span class="small project-next-label" data-project-next-kicker aria-hidden="true">${escapeHtmlText(nextLabel)}</span>
          <a class="project-next-link" id="project-next-link" href="${escapeHtmlAttr(`${basePath}/${nextProject.id}/`)}">
            <bdi class="project-next-title" dir="ltr">${escapeHtmlText(nextProject.name)}</bdi>
          </a>
          <p class="project-next-desc" id="project-next-pitch">${escapeHtmlText(nextProject.tagline.en)}</p>`;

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
    PROJECT_PITCH: escapeHtmlText(project.tagline.en),
    PROJECT_FACTS_LINE_HTML: factsLineHtml,
    PROJECT_ACTIONS_HTML: actionsHtml,
    PROJECT_INSTALL_BAR_HTML: installBarHtml,
    PROJECT_LEAD_MEDIA_HTML: leadMediaHtml,
    PROJECT_SCREENS_SECTION_HTML: screensSectionHtml,
    PROJECT_STEPS_HTML: stepsHtml,
    PROJECT_DETAILS_HTML: detailsHtml,
    PROJECT_CREDITS_HTML: creditsHtml,
    NEXT_PROJECT_HTML: nextHtml,
  };
}

/**
 * Generate a standards-compliant sitemap.xml with xhtml:link hreflang alternates
 * for the home page (/ and /ar/) and all 8 dedicated project pages.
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
    ...PROJECT_PAGE_SLUGS.flatMap((slug) =>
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

const LOCAL_ASSET_EXT_PART =
  "(?:css|js|mjs|svg|webp|avif|png|jpg|jpeg|gif|mp4|webm|ico|webmanifest)";
const LOCAL_HTML_ASSET_RE = new RegExp(
  `\\b(href|src|poster|data-full-src)="((?:\\.{1,2}\\/|\\/)[^"#?]*\\.${LOCAL_ASSET_EXT_PART})"`,
  "gi"
);
const LOCAL_SRCSET_ATTR_RE = /\b(srcset|imagesrcset)="([^"]+)"/gi;
const LOCAL_SRCSET_CANDIDATE_RE = new RegExp(
  `^((?:\\.{1,2}\\/|\\/)[^"#?\\s]*\\.${LOCAL_ASSET_EXT_PART})(\\s+.+)?$`,
  "i"
);

/**
 * Append ?v=<assetHash> to every local static asset href/src/poster/srcset/imagesrcset candidate
 * in rendered HTML documents without touching external URLs, fragment anchors, or root navigation paths.
 */
export function fingerprintHtmlAssets(html, assetHash) {
  return html
    .replace(LOCAL_HTML_ASSET_RE, (_, attr, url) => `${attr}="${url}?v=${assetHash}"`)
    .replace(LOCAL_SRCSET_ATTR_RE, (_, attrName, rawSrcset) => {
      const rewritten = rawSrcset
        .split(",")
        .map((part) => {
          const trimmed = part.trim();
          const m = trimmed.match(LOCAL_SRCSET_CANDIDATE_RE);
          if (!m) return trimmed;
          return `${m[1]}?v=${assetHash}${m[2] || ""}`;
        })
        .join(", ");
      return `${attrName}="${rewritten}"`;
    });
}

function swapArabicHeroEagerLoading(html) {
  return html
    .replace(
      /<(picture|figure)\b[^>]*\bdata-shot-lang="en"[\s\S]*?<\/\1>/gi,
      (block) =>
        block
          .replace(/\s*\bfetchpriority="high"/gi, "")
          .replace(/\bloading="eager"/gi, 'loading="lazy"')
    )
    .replace(
      /<(picture|figure)\b[^>]*\bdata-shot-lang="ar"[\s\S]*?<\/\1>/gi,
      (block) =>
        block.replace(/\bloading="lazy"/gi, 'loading="eager" fetchpriority="high"')
    );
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
    "أحمد عمار (@byahmadammar)، طالب ثانوي في مصر يبني أدوات محمولة بلغة Rust لنظام Windows والأمان ووكلاء البرمجة ودعم العربية RTL.";

  const arTokens = {
    ...tokens,
    CANONICAL_URL: escapeHtmlAttr(`${config.siteUrl}/ar/`),
    LCP_PRELOAD_HTML: buildAvifPreloadHtml("buildreap-gui-arabic", {
      prefix: ".",
      sizes: "(min-width: 1280px) 1200px, 100vw",
    }),
  };

  const escapedTitle = escapeHtmlAttr(arTitle);
  const escapedDesc = escapeHtmlAttr(arDesc);

  let html = expandMediaPlaceholders(renderHtmlTemplate(rawIndexHtml, arTokens, "ar/index.html"), {
    prefix: ".",
    version: "",
    lang: "ar",
  });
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
  html = swapArabicHeroEagerLoading(html);
  // Rewrite root-relative ./ asset URLs (including srcset/imagesrcset candidates and video posters) to ../ for nested /ar/index.html.
  html = html.replace(/\b(href|src|poster|data-full-src)="\.\//g, '$1="../');
  html = html.replace(/\b(srcset|imagesrcset)="([^"]+)"/gi, (_, attrName, rawSrcset) => {
    const rewritten = rawSrcset.replace(/(^|,\s*)\.\//g, "$1../");
    return `${attrName}="${rewritten}"`;
  });
  const slugPattern = PROJECT_PAGE_SLUGS.join("|");
  html = html.replace(
    new RegExp(`\\bhref="\\.\\.\\/(${slugPattern})\\/"`, "g"),
    'href="../$1/?lang=ar"'
  );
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
 * Rewrite relative ES-module specifiers across dist/scripts/ and dist/data/,
 * and stamp __ASSET_VERSION__ inside dist/data/media.js for runtime media URLs.
 */
function fingerprintDistModules(outDir, assetHash) {
  for (const dirName of ["scripts", "data"]) {
    const dirPath = path.join(outDir, dirName);
    const files = collectFilesSorted(dirPath).filter((f) => f.endsWith(".js") || f.endsWith(".mjs"));
    for (const filePath of files) {
      const raw = fs.readFileSync(filePath, "utf8");
      let rewritten = fingerprintJsModuleImports(raw, assetHash);
      if (dirName === "data" && path.basename(filePath) === "media.js") {
        rewritten = rewritten.replaceAll("__ASSET_VERSION__", assetHash);
      }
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
  const homeEnLcpPreload = buildAvifPreloadHtml("buildreap-gui-dark", {
    prefix: ".",
    sizes: "(min-width: 1280px) 1200px, 100vw",
  });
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
      LCP_PRELOAD_HTML: fileName === "index.html" ? homeEnLcpPreload : "",
      JSON_LD: jsonLd,
      BUILD_DATE: escapeHtmlAttr(config.buildDate),
    };

    const expanded = expandMediaPlaceholders(renderHtmlTemplate(rawHtml, tokens, fileName), {
      prefix: ".",
      version: "",
      lang: "en",
    });
    const rendered = fingerprintHtmlAssets(expanded, assetHash);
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

  // Render dedicated project pages: dist/<slug>/index.html from src/project.html for all 8 PROJECT_PAGE_SLUGS
  const projectPages = [];
  const projectTemplatePath = path.join(srcDir, "project.html");
  if (fs.existsSync(projectTemplatePath)) {
    const projectTemplate = fs.readFileSync(projectTemplatePath, "utf8");
    const pageProjectList = PROJECT_PAGE_SLUGS.map((slug) => {
      const found = PROJECTS.find((p) => p.id === slug);
      if (!found) {
        throw new Error(`Project page slug "${slug}" missing from src/data/site-data.js`);
      }
      return found;
    });

    for (let i = 0; i < pageProjectList.length; i += 1) {
      const project = pageProjectList[i];
      const nextProject = pageProjectList[(i + 1) % pageProjectList.length];
      const tokens = renderProjectTokens(config, project, nextProject);
      const expanded = expandMediaPlaceholders(
        renderHtmlTemplate(projectTemplate, tokens, `${project.id}/index.html`),
        {
          prefix: config.basePath,
          version: "",
          lang: "en",
        }
      );
      const rendered = fingerprintHtmlAssets(expanded, assetHash);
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
