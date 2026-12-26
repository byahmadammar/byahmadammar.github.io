#!/usr/bin/env node
/**
 * Zero-dependency static site builder for byahmadammar.github.io.
 *
 * Single-config domain architecture:
 * - Reads site.config.json and applies optional CLI / environment overrides:
 *     SITE_URL / --site-url
 *     BASE_PATH / --base-path
 *     CUSTOM_DOMAIN / --custom-domain
 * - Copies src/{styles,scripts,data,assets} into <outDir>/ preserving relative paths.
 * - Renders deterministic template tokens in src/index.html, src/404.html, and any
 *   top-level src/*.html templates.
 * - Generates sitemap.xml, robots.txt, manifest.webmanifest, .nojekyll, and optional CNAME.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_REPO_ROOT = path.resolve(__dirname, "..");

const STATIC_DIRS = ["styles", "scripts", "data", "assets"];
const IGNORED_FILES = new Set([".DS_Store", "Thumbs.db"]);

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
 * Normalize a basePath into "" (root) or "/subpath" (leading slash, no trailing slash).
 * @param {string | undefined} raw
 * @returns {string}
 */
export function normalizeBasePath(raw) {
  if (!raw) return "";
  const trimmed = String(raw).trim();
  if (!trimmed) return "";
  const stripped = trimmed.replace(/^\/+|\/+$/g, "");
  if (!stripped) return "";
  return `/${stripped.replace(/\/+/g, "/")}`;
}

/**
 * Normalize siteUrl + basePath into a canonical root URL without a trailing slash.
 * @param {string} rawSiteUrl
 * @param {string} [rawBasePath]
 */
export function normalizeSiteUrl(rawSiteUrl, rawBasePath = "") {
  const trimmed = String(rawSiteUrl || "").trim();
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

  const basePath = normalizeBasePath(rawBasePath);
  const existingPath = parsed.pathname.replace(/\/+$/, "");

  let finalPath = existingPath;
  if (basePath && !existingPath.endsWith(basePath)) {
    finalPath = `${existingPath}${basePath}`;
  }

  return {
    origin: parsed.origin,
    basePath,
    siteUrl: `${parsed.origin}${finalPath}`,
  };
}

/**
 * Normalize and validate a bare GitHub Pages CNAME domain.
 * @param {string | undefined} raw
 * @returns {string}
 */
export function normalizeCustomDomain(raw) {
  if (!raw) return "";
  const cleaned = String(raw)
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "")
    .toLowerCase();

  if (!cleaned) return "";

  if (/[\s/?#]/.test(cleaned) || !cleaned.includes(".")) {
    throw new Error(
      `Invalid customDomain "${raw}": expected a bare hostname such as "yourdomain.dev"`
    );
  }

  return cleaned;
}

/**
 * Resolve build date as an ISO 8601 date string (YYYY-MM-DD).
 * Supports optional BUILD_DATE or SOURCE_DATE_EPOCH for reproducible builds.
 * @param {NodeJS.ProcessEnv} env
 * @returns {string}
 */
export function resolveBuildDate(env = process.env) {
  if (env.BUILD_DATE && /^\d{4}-\d{2}-\d{2}/.test(env.BUILD_DATE.trim())) {
    return env.BUILD_DATE.trim().slice(0, 10);
  }
  if (env.SOURCE_DATE_EPOCH && /^\d+$/.test(env.SOURCE_DATE_EPOCH.trim())) {
    const ms = Number.parseInt(env.SOURCE_DATE_EPOCH.trim(), 10) * 1000;
    return new Date(ms).toISOString().slice(0, 10);
  }
  return new Date().toISOString().slice(0, 10);
}

/**
 * Resolve custom domain from CLI -> env -> site.config.json -> repo root CNAME file.
 */
function resolveCustomDomain({ cliDomain, envDomain, configDomain, repoRoot }) {
  const candidates = [cliDomain, envDomain, configDomain];
  for (const candidate of candidates) {
    if (candidate && String(candidate).trim() !== "") {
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

  const ogImagePath = String(rawConfig.ogImagePath || "assets/og-card.png").replace(/^\.?\/+/, "");
  const iconPath = String(rawConfig.iconPath || "assets/svg/favicon.svg").replace(/^\.?\/+/, "");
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
 * Escape text safely for XML attribute / element content.
 * @param {string} value
 */
function escapeXml(value) {
  return String(value)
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

  const alternateNames = [author.nameAr, author.handle].filter(Boolean);

  const personNode = {
    "@type": "Person",
    "@id": personId,
    name: author.name || "Ahmed Hassn",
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
    ...(author.githubUrl ? { sameAs: [author.githubUrl] } : {}),
    ...(Array.isArray(author.knowsAbout) && author.knowsAbout.length > 0
      ? { knowsAbout: author.knowsAbout }
      : {}),
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": websiteId,
    url: rootUrl,
    name: config.siteName || `${author.name || "Ahmed Hassn"} — Portfolio`,
    ...(config.description ? { description: config.description } : {}),
    inLanguage: config.supportedLangs,
    author: { "@id": personId },
    publisher: { "@id": personId },
  };

  const payload = {
    "@context": "https://schema.org",
    "@graph": [personNode, websiteNode],
  };

  // Escape "<" so embedded JSON-LD can never terminate a <script> tag prematurely.
  return JSON.stringify(payload).replaceAll("<", "\\u003c");
}

/**
 * Replace deterministic template tokens in HTML content and fail on unknown/unreplaced tokens.
 */
export function renderHtmlTemplate(template, tokens, fileLabel) {
  let rendered = template;
  for (const [token, value] of Object.entries(tokens)) {
    rendered = rendered.replaceAll(`{{${token}}}`, value);
  }

  const unreplaced = rendered.match(/\{\{[A-Z][A-Z0-9_]*\}\}/g);
  if (unreplaced && unreplaced.length > 0) {
    const unique = [...new Set(unreplaced)].join(", ");
    throw new Error(`Unreplaced template token(s) in ${fileLabel}: ${unique}`);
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
  const authorName = config.author?.name || "Ahmed Hassn";
  const backgroundColor = config.theme?.backgroundColor || "#F7F5F0";
  const themeColor = config.theme?.themeColor || "#111110";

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
 * Recursively copy a directory while excluding OS junk files.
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
 * Run the full static site build.
 */
export function buildSite(options = {}) {
  const repoRoot = options.repoRoot ? path.resolve(options.repoRoot) : DEFAULT_REPO_ROOT;
  const srcDir = options.srcDir ? path.resolve(options.srcDir) : path.join(repoRoot, "src");
  const outDir = options.outDir ? path.resolve(options.outDir) : path.join(repoRoot, "dist");
  const quiet = Boolean(options.quiet);

  // Guard against accidental destructive output paths.
  const fsRoot = path.parse(outDir).root;
  if (outDir === fsRoot || outDir === repoRoot || outDir === srcDir) {
    throw new Error(`Refusing to clean unsafe output directory: ${outDir}`);
  }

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
      SITE_URL: config.siteUrl,
      BASE_PATH: config.basePath,
      CANONICAL_URL: canonicalUrl,
      OG_IMAGE_URL: config.ogImageUrl,
      JSON_LD: jsonLd,
      BUILD_DATE: config.buildDate,
    };

    const rendered = renderHtmlTemplate(rawHtml, tokens, fileName);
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
    htmlFiles,
    copiedDirs,
    cnameWritten,
  };

  if (!quiet) {
    console.log(
      `[build] Built ${htmlFiles.length} HTML file(s) -> ${outDir} (siteUrl=${config.siteUrl}${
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
