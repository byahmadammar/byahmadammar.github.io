#!/usr/bin/env node
/**
 * Generates the Midnight Navy & Electric Blue OpenGraph social card:
 *   - src/assets/og-card.svg (1200x630 standalone vector)
 *   - src/assets/og-card.png (1200x630 rasterized PNG)
 *
 * Reads display domain & author metadata dynamically from site.config.json
 * (with optional --site-url / SITE_URL override), uses atomic temp-file output
 * verified via PNG IHDR before replacing src/assets/og-card.png, and uses
 * pathToFileURL + command timeouts for safe cross-platform execution.
 */

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, renameSync, copyFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolveConfig } from "./build.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SVG_OUT = join(ROOT, "src", "assets", "og-card.svg");
const PNG_OUT = join(ROOT, "src", "assets", "og-card.png");

const WIDTH = 1200;
const HEIGHT = 630;
const RASTER_TIMEOUT_MS = 30_000;

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function buildOgCardSvg(config) {
  const authorName = config.author?.name || "Ahmed Ammar";
  const handle = config.author?.handle || "byahmadammar";
  const location = (config.author?.location || "Egypt").toUpperCase();
  const displayDomain = config.siteUrl.replace(/^https?:\/\//i, "");
  const displayGithub = (config.author?.githubUrl || `https://github.com/${handle}`).replace(
    /^https?:\/\//i,
    ""
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" fill="none">
  <defs>
    <radialGradient id="brandGlow" cx="14%" cy="18%" r="54%">
      <stop offset="0%" stop-color="#0096FD" stop-opacity="0.16"/>
      <stop offset="60%" stop-color="#0096FD" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#051026" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Midnight Navy Canvas (#051026, exact avatar brand ground) -->
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#051026"/>

  <!-- Precision Architectural Plate -->
  <rect x="44" y="44" width="1112" height="542" fill="#0A1936" stroke="#172D56" stroke-width="1"/>
  <rect x="44" y="44" width="1112" height="542" fill="url(#brandGlow)"/>

  <!-- Corner Registration Brackets -->
  <path d="M44 62V47M1156 47V62M44 568V586H62M1138 586H1156V568" stroke="#365A94" stroke-width="1.5" stroke-linecap="square"/>
  <!-- Top Electric Blue Brand Rule -->
  <rect x="44" y="44" width="1112" height="3" fill="#0096FD"/>

  <!-- Top Ruler Micro-Ticks -->
  <path d="M160 47V53M280 47V53M400 47V53M520 47V53M640 47V53M760 47V53M880 47V53M1000 47V53" stroke="#172D56" stroke-width="1"/>

  <!-- Left Editorial Column -->
  <!-- Faithful Interlocked AA Brand Monogram (60x60 scale from 48x48 viewBox) -->
  <g transform="translate(96, 92) scale(1.25)">
    <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="9" fill="#051026" stroke="#1E3A6D" stroke-width="1.5"/>
    <path d="M17.62 11.95L31.03 36.05L26.14 36.05L17.62 20.73L14.00 27.26L20.67 27.26L18.62 30.95L11.94 30.95L9.11 36.05L4.22 36.05Z" fill="#FFFFFF"/>
    <path d="M30.38 11.95L43.78 36.05L38.89 36.05L36.06 30.95L29.38 30.95L27.33 27.26L34.00 27.26L30.38 20.73L27.04 26.73L24.60 22.34Z M20.96 28.88L23.40 33.27L21.86 36.05L16.97 36.05Z" fill="#0096FD"/>
  </g>

  <!-- Handle & Portfolio Classification -->
  <text x="176" y="119" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="22" font-weight="600" fill="#0096FD">@${escapeXml(handle)}</text>
  <text x="176" y="143" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="13" font-weight="500" letter-spacing="1.6" fill="#90A9CE">RUST &amp; WINDOWS SYSTEMS · ${escapeXml(location)}</text>

  <!-- Display Name -->
  <text x="96" y="256" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="74" font-weight="700" letter-spacing="-2" fill="#FFFFFF">${escapeXml(authorName)}</text>

  <!-- Electric Blue Rule + Architectural Hairline -->
  <rect x="96" y="284" width="96" height="3" fill="#0096FD"/>
  <line x1="204" y1="285.5" x2="758" y2="285.5" stroke="#172D56" stroke-width="1"/>

  <!-- Core Disciplines -->
  <text x="96" y="338" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="23" font-weight="400" fill="#C3D4ED">Rust · Windows Internals · Local-First Security · Arabic RTL</text>

  <!-- Featured Software Ledger Chips -->
  <g font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="14" font-weight="500">
    <!-- Row 1 -->
    <rect x="96" y="378" width="122" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="108" y="391" width="6" height="6" fill="#4CD4E8"/>
    <text x="122" y="399" fill="#F4F8FF">AegisFiles</text>

    <rect x="230" y="378" width="114" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="242" y="391" width="6" height="6" fill="#0096FD"/>
    <text x="256" y="399" fill="#F4F8FF">BuildReap</text>

    <rect x="356" y="378" width="114" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="368" y="391" width="6" height="6" fill="#4AD696"/>
    <text x="382" y="399" fill="#F4F8FF">ClipAegis</text>

    <rect x="482" y="378" width="142" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="494" y="391" width="6" height="6" fill="#0096FD"/>
    <text x="508" y="399" fill="#F4F8FF">PersistWatch</text>

    <!-- Row 2 -->
    <rect x="96" y="422" width="122" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="108" y="435" width="6" height="6" fill="#4CD4E8"/>
    <text x="122" y="443" fill="#C3D4ED">AgentScrub</text>

    <rect x="230" y="422" width="194" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="242" y="435" width="6" height="6" fill="#90A9CE"/>
    <text x="256" y="443" fill="#C3D4ED">XPS Command Center</text>

    <rect x="436" y="422" width="188" height="32" rx="3" fill="#082247" stroke="#12529C" stroke-width="1"/>
    <text x="530" y="443" text-anchor="middle" fill="#4DB8FF">BILINGUAL · EN / AR</text>
  </g>

  <!-- Vertical Architectural Column Rule -->
  <line x1="792" y1="84" x2="792" y2="466" stroke="#172D56" stroke-width="1"/>

  <!-- Right Column: 4-Layer Systems Blueprint Plate -->
  <g transform="translate(822, 94)">
    <rect x="0" y="0" width="286" height="362" fill="#030B1B" stroke="#172D56" stroke-width="1"/>
    <path d="M0 10V0H10M276 0H286V10M0 352V362H10M276 362H286V352" stroke="#365A94" stroke-width="1.4" stroke-linecap="square"/>

    <!-- Plate Header Index -->
    <text x="18" y="26" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" letter-spacing="1.4" fill="#90A9CE">CRAFT ARCHITECTURE</text>
    <text x="268" y="26" text-anchor="end" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" fill="#0096FD">01–04</text>
    <line x1="0" y1="38" x2="286" y2="38" stroke="#172D56" stroke-width="1"/>

    <!-- Layer 01: Kernel & NTFS -->
    <text x="22" y="88" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" fill="#90A9CE">01</text>
    <rect x="46" y="58" width="194" height="52" fill="#0A1936" stroke="#172D56" stroke-width="1"/>
    <rect x="60" y="75" width="22" height="18" stroke="#F4F8FF" stroke-width="1.4"/>
    <line x1="82" y1="84" x2="100" y2="84" stroke="#365A94" stroke-width="1.2"/>
    <rect x="100" y="75" width="22" height="18" fill="#0E2042" stroke="#F4F8FF" stroke-width="1.4"/>
    <line x1="122" y1="84" x2="144" y2="84" stroke="#F4F8FF" stroke-width="1.4"/>
    <path d="M148 70V98M153 70V98" stroke="#4CD4E8" stroke-width="1.4"/>
    <line x1="157" y1="84" x2="172" y2="84" stroke="#4CD4E8" stroke-width="1.4"/>
    <path d="M177 73H224V90L219 95H172V78Z" fill="#0A1936" stroke="#F4F8FF" stroke-width="1.4"/>
    <rect x="180" y="81.5" width="5" height="5" fill="#4CD4E8"/>
    <line x1="191" y1="84" x2="215" y2="84" stroke="#90A9CE" stroke-width="1.4"/>

    <!-- Layer 02: Memory-Safe Rust (Electric Blue Focus) -->
    <text x="22" y="160" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" font-weight="600" fill="#0096FD">02</text>
    <rect x="46" y="130" width="194" height="52" fill="#082247" stroke="#12529C" stroke-width="1"/>
    <rect x="46" y="130" width="3" height="52" fill="#0096FD"/>
    <path d="M64 146H96V161L91 166H59V151Z" fill="#0A1936" stroke="#FFFFFF" stroke-width="1.5"/>
    <rect x="66" y="153.5" width="5" height="5" fill="#0096FD"/>
    <line x1="96" y1="156" x2="128" y2="156" stroke="#0096FD" stroke-width="1.6"/>
    <path d="M116 151L121 156L116 161" stroke="#0096FD" stroke-width="1.6" stroke-linecap="square"/>
    <path d="M142 144L154 156L142 168L130 156Z" fill="#0A1936" stroke="#0096FD" stroke-width="1.5"/>
    <rect x="140" y="154" width="4" height="4" fill="#0096FD"/>
    <line x1="154" y1="156" x2="184" y2="156" stroke="#0096FD" stroke-width="1.6"/>
    <rect x="186" y="146" width="38" height="20" fill="#0A1936" stroke="#FFFFFF" stroke-width="1.5"/>
    <path d="M193 153H212M193 159H206" stroke="#F4F8FF" stroke-width="1.3" stroke-linecap="square"/>
    <rect x="215" y="151.5" width="4" height="4" fill="#0096FD"/>

    <!-- Layer 03: Defensive Security -->
    <text x="22" y="232" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" font-weight="600" fill="#4CD4E8">03</text>
    <rect x="46" y="202" width="194" height="52" fill="#0A1936" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="46" y="202" width="3" height="52" fill="#4CD4E8"/>
    <line x1="60" y1="228" x2="94" y2="228" stroke="#90A9CE" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="M98 228L108 217H132L142 228L132 239H108Z" stroke="#F4F8FF" stroke-width="1.5"/>
    <path d="M120 221L127 228L120 235L113 228Z" stroke="#4CD4E8" stroke-width="1.4"/>
    <rect x="118.25" y="226.25" width="3.5" height="3.5" fill="#4CD4E8"/>
    <path d="M142 228H166L172 220L178 236L184 225L188 228H224" stroke="#4CD4E8" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter"/>
    <path d="M153 214V242M150 214H156M150 242H156" stroke="#0096FD" stroke-width="1.4" stroke-linecap="square"/>

    <!-- Layer 04: Native Local-First Tools -->
    <text x="22" y="304" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" fill="#90A9CE">04</text>
    <rect x="46" y="274" width="194" height="52" fill="#0A1936" stroke="#172D56" stroke-width="1"/>
    <path d="M68 308A13 13 0 1 1 90 308" stroke="#365A94" stroke-width="1.8"/>
    <path d="M68 308A13 13 0 0 1 89 293" stroke="#0096FD" stroke-width="2"/>
    <path d="M79 301L86 294" stroke="#F4F8FF" stroke-width="1.6" stroke-linecap="square"/>
    <circle cx="79" cy="301" r="2" fill="#F4F8FF"/>
    <rect x="108" y="287" width="60" height="26" stroke="#F4F8FF" stroke-width="1.4"/>
    <path d="M126 287V313M126 300H168" stroke="#365A94" stroke-width="1.2"/>
    <rect x="113" y="292" width="8" height="4" fill="#4AD696"/>
    <path d="M133 293.5H160M133 306.5H151" stroke="#F4F8FF" stroke-width="1.3" stroke-linecap="square"/>
    <path d="M180 293H224M180 301H224M180 309H224" stroke="#365A94" stroke-width="1.4"/>
    <rect x="192" y="290" width="5" height="5" fill="#F4F8FF"/>
    <rect x="208" y="298" width="5" height="5" fill="#0096FD"/>
    <rect x="186" y="306" width="5" height="5" fill="#4CD4E8"/>

    <!-- Vertical Verification Spine -->
    <line x1="262" y1="74" x2="262" y2="310" stroke="#365A94" stroke-width="1"/>
    <path d="M240 84H258.5M240 156H256.5M240 228H258.5M240 300H258" stroke="#365A94" stroke-width="1"/>
    <rect x="258.5" y="80.5" width="7" height="7" fill="#030B1B" stroke="#F4F8FF" stroke-width="1.4"/>
    <path d="M262 150.5L267.5 156L262 161.5L256.5 156Z" fill="#0096FD"/>
    <rect x="258.5" y="224.5" width="7" height="7" fill="#4CD4E8"/>
    <circle cx="262" cy="300" r="4" fill="#030B1B" stroke="#F4F8FF" stroke-width="1.4"/>
    <circle cx="262" cy="300" r="1.4" fill="#F4F8FF"/>
  </g>

  <!-- Footer Strip -->
  <line x1="44" y1="494" x2="1156" y2="494" stroke="#172D56" stroke-width="1"/>
  <rect x="96" y="534" width="8" height="8" fill="#0096FD"/>
  <text x="116" y="544" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="20" font-weight="500" fill="#F4F8FF">${escapeXml(displayDomain)}</text>
  <text x="1108" y="544" text-anchor="end" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="16" fill="#90A9CE">${escapeXml(displayGithub)}</text>
</svg>
`;
}

function commandExists(cmd) {
  try {
    execFileSync(cmd, ["--version"], { stdio: "ignore", timeout: 5000 });
    return true;
  } catch {
    return false;
  }
}

function rasterizeWithRsvg(svgPath, pngPath) {
  execFileSync("rsvg-convert", ["-w", String(WIDTH), "-h", String(HEIGHT), "-o", pngPath, svgPath], {
    stdio: "pipe",
    timeout: RASTER_TIMEOUT_MS,
  });
}

function rasterizeWithChrome(chromeBin, svgContent, pngPath, workDir) {
  const htmlPath = join(workDir, "og-card.html");
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
      overflow: hidden;
      background: #051026;
    }
    svg { display: block; width: ${WIDTH}px; height: ${HEIGHT}px; }
  </style>
</head>
<body>${svgContent}</body>
</html>`;
  writeFileSync(htmlPath, html, "utf8");
  const baseArgs = [
    "--headless=new",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${WIDTH},${HEIGHT}`,
    `--screenshot=${pngPath}`,
    pathToFileURL(htmlPath).href,
  ];
  try {
    execFileSync(chromeBin, baseArgs, { stdio: "pipe", timeout: RASTER_TIMEOUT_MS });
  } catch {
    // Fallback for unprivileged container environments lacking userns sandbox.
    execFileSync(chromeBin, ["--no-sandbox", ...baseArgs], {
      stdio: "pipe",
      timeout: RASTER_TIMEOUT_MS,
    });
  }
}

function verifyPng(pngPath) {
  const buf = readFileSync(pngPath);
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 24 || !buf.subarray(0, 8).equals(pngMagic)) {
    throw new Error(`Invalid PNG signature in ${pngPath}`);
  }
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  if (w !== WIDTH || h !== HEIGHT) {
    throw new Error(`Expected ${WIDTH}x${HEIGHT} PNG, got ${w}x${h}`);
  }
  return { width: w, height: h, bytes: buf.length };
}

function atomicReplace(tempPath, destPath) {
  try {
    renameSync(tempPath, destPath);
  } catch {
    copyFileSync(tempPath, destPath);
  }
}

function main() {
  const siteUrlFlagIdx = process.argv.indexOf("--site-url");
  const cliSiteUrl = siteUrlFlagIdx !== -1 ? process.argv[siteUrlFlagIdx + 1] : undefined;
  const config = resolveConfig({ repoRoot: ROOT, cliSiteUrl });

  const workDir = mkdtempSync(join(tmpdir(), "og-render-"));
  try {
    const tempSvg = join(workDir, "og-card.svg");
    const tempPng = join(workDir, "og-card.png");
    const svgContent = buildOgCardSvg(config);
    writeFileSync(tempSvg, svgContent, "utf8");

    let renderer = null;
    if (commandExists("rsvg-convert")) {
      rasterizeWithRsvg(tempSvg, tempPng);
      renderer = "rsvg-convert";
    } else if (commandExists("google-chrome")) {
      rasterizeWithChrome("google-chrome", svgContent, tempPng, workDir);
      renderer = "google-chrome";
    } else if (commandExists("chromium")) {
      rasterizeWithChrome("chromium", svgContent, tempPng, workDir);
      renderer = "chromium";
    } else if (commandExists("chromium-browser")) {
      rasterizeWithChrome("chromium-browser", svgContent, tempPng, workDir);
      renderer = "chromium-browser";
    } else {
      throw new Error("No SVG rasterizer found (need rsvg-convert, google-chrome, or chromium).");
    }

    const info = verifyPng(tempPng);
    atomicReplace(tempSvg, SVG_OUT);
    atomicReplace(tempPng, PNG_OUT);
    console.log(
      `Rendered OG social card via ${renderer}: ${SVG_OUT} & ${PNG_OUT} (${info.width}x${info.height}, ${info.bytes} bytes, domain=${config.siteUrl})`
    );
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
}

main();
