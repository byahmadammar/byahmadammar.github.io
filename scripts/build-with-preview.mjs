#!/usr/bin/env node
/**
 * Build the production site into dist/ and a noindex preview build into dist/preview/.
 *
 * Used by .github/workflows/deploy.yml (CI) and locally to reproduce exactly what
 * https://<site>/preview/ will serve. The main build output is never modified except
 * for one extra `Disallow: <base>/preview/` line in dist/robots.txt.
 *
 * Sources (each side is either a directory or a git ref materialized with `git archive`):
 *   --main-src <dir>       Main source tree (default: this repository).
 *   --main-ref <ref>       Build main from a git ref instead (e.g. `main`).
 *   --skip-main            Assume <out-dir> already holds a fresh, tested main build.
 *   --preview-src <dir>    Preview source tree (e.g. `.` or a CI checkout path).
 *   --preview-ref <ref>    Build preview from a git ref (default: `preview`).
 *   --out-dir <dir>        Output directory (default: <repo>/dist).
 *   --allow-preview-failure  Keep a main-only dist/ if the preview build fails or is absent.
 *
 * Each side is built with ITS OWN scripts/build.mjs through the stable CLI, so the preview
 * branch is free to change its build. Preview hygiene is applied here, after the build:
 *   - <meta name="robots" content="noindex,nofollow"> on every preview HTML page
 *   - canonical / hreflang / og:url point at the main site
 *   - no CNAME, sitemap.xml, robots.txt or .nojekyll inside dist/preview/
 *
 * Local check:
 *   node scripts/build-with-preview.mjs --main-ref main --preview-src .
 *   PORT=4173 node scripts/preview.mjs   ->  http://localhost:4173/preview/
 */

import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const REPO_ROOT = path.resolve(path.dirname(__filename), "..");
const PREVIEW_SEGMENT = "preview";
const PREVIEW_DROP_FILES = ["CNAME", "sitemap.xml", "robots.txt", ".nojekyll"];
const ROBOTS_META = '<meta name="robots" content="noindex,nofollow">';
const SAFE_REF_RE = /^[A-Za-z0-9._\/-]+$/;

function log(msg) {
  console.log(`[build-with-preview] ${msg}`);
}

export function parseArgs(argv) {
  const opts = {
    mainSrc: undefined,
    mainRef: undefined,
    skipMain: false,
    previewSrc: undefined,
    previewRef: undefined,
    outDir: path.join(REPO_ROOT, "dist"),
    allowPreviewFailure: false,
  };
  const valueFlags = {
    "--main-src": "mainSrc",
    "--main-ref": "mainRef",
    "--preview-src": "previewSrc",
    "--preview-ref": "previewRef",
    "--out-dir": "outDir",
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const eq = arg.indexOf("=");
    const flag = eq === -1 ? arg : arg.slice(0, eq);
    if (flag === "--skip-main") opts.skipMain = true;
    else if (flag === "--allow-preview-failure") opts.allowPreviewFailure = true;
    else if (valueFlags[flag]) {
      const value = eq === -1 ? argv[++i] : arg.slice(eq + 1);
      if (!value) throw new Error(`Missing value for ${flag}`);
      opts[valueFlags[flag]] = value;
    } else throw new Error(`Unknown argument: ${arg}`);
  }
  if (opts.mainSrc && opts.mainRef) throw new Error("Use either --main-src or --main-ref");
  if (opts.previewSrc && opts.previewRef) throw new Error("Use either --preview-src or --preview-ref");
  if (!opts.previewSrc && !opts.previewRef) opts.previewRef = "preview";
  for (const ref of [opts.mainRef, opts.previewRef]) {
    if (ref && (!SAFE_REF_RE.test(ref) || ref.startsWith("-"))) throw new Error(`Unsafe git ref: ${ref}`);
  }
  opts.outDir = path.resolve(opts.outDir);
  if (opts.mainSrc) opts.mainSrc = path.resolve(opts.mainSrc);
  if (opts.previewSrc) opts.previewSrc = path.resolve(opts.previewSrc);
  return opts;
}

/** Resolve a ref locally or via origin/<ref>; returns the commit SHA or null. */
function resolveRef(ref) {
  for (const candidate of [ref, `origin/${ref}`]) {
    try {
      return execFileSync("git", ["rev-parse", "--verify", "--quiet", `${candidate}^{commit}`], {
        cwd: REPO_ROOT,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
    } catch {
      // try next candidate
    }
  }
  return null;
}

/** Export a commit's tracked files into a fresh temp directory. */
function materializeRef(ref, label, tmpRoot) {
  const sha = resolveRef(ref);
  if (!sha) return null;
  const dir = fs.mkdtempSync(path.join(tmpRoot, `${label}-`));
  const tar = execFileSync("git", ["archive", "--format=tar", sha], { cwd: REPO_ROOT, maxBuffer: 1 << 30 });
  execFileSync("tar", ["-x", "-C", dir], { input: tar });
  log(`${label}: ${ref} @ ${sha.slice(0, 12)} -> ${dir}`);
  return dir;
}

/** Run <srcDir>/scripts/build.mjs through its CLI. */
function runBuild(srcDir, outDir, extraArgs, envOverrides = {}) {
  const env = { ...process.env, ...envOverrides };
  for (const [k, v] of Object.entries(envOverrides)) if (v === undefined) delete env[k];
  const res = spawnSync(process.execPath, ["scripts/build.mjs", "--out-dir", outDir, ...extraArgs], {
    cwd: srcDir,
    env,
    stdio: "inherit",
  });
  if (res.status !== 0) throw new Error(`build failed in ${srcDir} (exit ${res.status})`);
}

function collectHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectHtml(p));
    else if (entry.isFile() && entry.name.endsWith(".html")) out.push(p);
  }
  return out.sort();
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Apply noindex + canonical-to-main to one preview HTML document. */
export function applyPreviewHtmlHygiene(html, previewSiteUrl, mainSiteUrl) {
  let out = html;
  if (/<meta\s+name="robots"[^>]*>/i.test(out)) {
    out = out.replace(/<meta\s+name="robots"[^>]*>/gi, ROBOTS_META);
  } else if (/<meta\s+charset=[^>]*>/i.test(out)) {
    out = out.replace(/(<meta\s+charset=[^>]*>)/i, `$1\n  ${ROBOTS_META}`);
  } else {
    out = out.replace(/<head([^>]*)>/i, `<head$1>\n  ${ROBOTS_META}`);
  }
  const prefix = new RegExp(`(["'])${escapeRe(previewSiteUrl)}(?=[/"'])`, "g");
  const retarget = (tag) => tag.replace(prefix, `$1${mainSiteUrl}`);
  out = out.replace(/<link\s+[^>]*rel="(?:canonical|alternate)"[^>]*>/gi, retarget);
  out = out.replace(/<meta\s+[^>]*property="og:url"[^>]*>/gi, retarget);
  return out;
}

/** Add `Disallow: <base>/preview/` to the main robots.txt right after `User-agent: *`. */
export function addPreviewDisallow(robots, mainBasePath) {
  const line = `Disallow: ${mainBasePath}/${PREVIEW_SEGMENT}/`;
  if (robots.split(/\r?\n/).includes(line)) return robots;
  if (/^User-agent:\s*\*\s*$/m.test(robots)) {
    return robots.replace(/^(User-agent:\s*\*\s*)$/m, `$1\n${line}`);
  }
  return `User-agent: *\n${line}\n\n${robots}`;
}

async function loadMainConfig(mainSrc) {
  const mod = await import(pathToFileURL(path.join(mainSrc, "scripts", "build.mjs")).href);
  return mod.resolveConfig({ repoRoot: mainSrc, env: process.env });
}

export async function buildWithPreview(opts) {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bwp-"));
  try {
    // 1) Main build -> outDir (untouched apart from the robots.txt line below).
    let mainSrc = opts.mainSrc || REPO_ROOT;
    if (opts.mainRef) {
      mainSrc = materializeRef(opts.mainRef, "main", tmpRoot);
      if (!mainSrc) throw new Error(`main ref not found: ${opts.mainRef}`);
    }
    if (opts.skipMain) {
      if (!fs.existsSync(path.join(opts.outDir, "index.html"))) {
        throw new Error(`--skip-main but no main build in ${opts.outDir}`);
      }
      log(`main: reusing existing build in ${opts.outDir}`);
    } else {
      runBuild(mainSrc, opts.outDir, []);
    }
    const mainConfig = await loadMainConfig(mainSrc);
    const mainSiteUrl = mainConfig.siteUrl;
    const previewBasePath = `${mainConfig.basePath}/${PREVIEW_SEGMENT}`;
    const previewSiteUrl = `${mainConfig.origin}${previewBasePath}`;

    const robotsPath = path.join(opts.outDir, "robots.txt");
    fs.writeFileSync(robotsPath, addPreviewDisallow(fs.readFileSync(robotsPath, "utf8"), mainConfig.basePath));

    // 2) Preview build -> temp dir -> hygiene -> outDir/preview/.
    const previewDest = path.join(opts.outDir, PREVIEW_SEGMENT);
    fs.rmSync(previewDest, { recursive: true, force: true });
    try {
      let previewSrc = opts.previewSrc;
      if (!previewSrc) {
        previewSrc = materializeRef(opts.previewRef, "preview", tmpRoot);
        if (!previewSrc) throw new Error(`preview ref not found: ${opts.previewRef}`);
      }
      if (!fs.existsSync(path.join(previewSrc, "scripts", "build.mjs"))) {
        throw new Error(`no scripts/build.mjs in preview source ${previewSrc}`);
      }
      const previewOut = path.join(tmpRoot, "preview-dist");
      runBuild(previewSrc, previewOut, ["--site-url", mainConfig.origin, "--base-path", previewBasePath], {
        SITE_URL: undefined,
        BASE_PATH: undefined,
        CUSTOM_DOMAIN: undefined,
      });
      for (const name of PREVIEW_DROP_FILES) fs.rmSync(path.join(previewOut, name), { force: true });
      const htmlFiles = collectHtml(previewOut);
      for (const file of htmlFiles) {
        const raw = fs.readFileSync(file, "utf8");
        fs.writeFileSync(file, applyPreviewHtmlHygiene(raw, previewSiteUrl, mainSiteUrl));
      }
      fs.cpSync(previewOut, previewDest, { recursive: true });
      log(`preview: ${htmlFiles.length} HTML page(s) -> ${previewDest} (base ${previewBasePath}, noindex, canonical -> ${mainSiteUrl})`);
      return { preview: true, previewDest, htmlFiles: htmlFiles.length };
    } catch (err) {
      fs.rmSync(previewDest, { recursive: true, force: true });
      if (!opts.allowPreviewFailure) throw err;
      const msg = err instanceof Error ? err.message : String(err);
      log(`WARNING: preview skipped (${msg}); dist/ contains main only`);
      if (process.env.GITHUB_ACTIONS) console.log(`::warning title=Preview skipped::${msg}`);
      return { preview: false };
    }
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  try {
    await buildWithPreview(parseArgs(process.argv.slice(2)));
  } catch (err) {
    console.error(`[build-with-preview] Error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
