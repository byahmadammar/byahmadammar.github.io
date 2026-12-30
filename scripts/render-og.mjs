#!/usr/bin/env node
/**
 * Generates the Midnight Navy & Electric Blue OpenGraph social cards (1200x630):
 *   - Home portfolio card: src/assets/og-card.{svg,png}
 *   - Per-project cards for all 8 public tools with dedicated pages:
 *       src/assets/og-aegisfiles.{svg,png}
 *       src/assets/og-buildreap.{svg,png}
 *       src/assets/og-clipaegis.{svg,png}
 *       src/assets/og-agentscrub.{svg,png}
 *       src/assets/og-projmedic.{svg,png}
 *       src/assets/og-persistwatch.{svg,png}
 *       src/assets/og-netledger.{svg,png}
 *       src/assets/og-installdiff.{svg,png}
 *
 * Reads domain/author metadata from site.config.json and grounded project facts
 * from src/data/site-data.js + src/data/icons.js (zero invented stats/claims).
 * Uses atomic temp-file output verified via PNG IHDR before replacing assets.
 */

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, renameSync, copyFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolveConfig } from "./build.mjs";
import { PROJECT_PAGE_SLUGS, PROJECTS } from "../src/data/site-data.js";
import { PROJECT_MARKS } from "../src/data/icons.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const ASSETS_DIR = join(ROOT, "src", "assets");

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

/**
 * Isolate Latin/numeric runs (including leading-dot extensions like .reg / .prproj)
 * inside Arabic SVG text using Unicode LRI/PDI (U+2066 .. U+2069) so HarfBuzz
 * preserves connected Arabic shaping and crisp BiDi ordering.
 */
function formatArabicSvgTspans(text) {
  const token = String.raw`\.?[A-Za-z0-9][A-Za-z0-9._+\-/]*`;
  const tokenRe = new RegExp(`${token}(?:\\s+${token})*`, "g");
  let out = "";
  let last = 0;
  let match;
  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > last) {
      out += escapeXml(text.slice(last, match.index));
    }
    out += `\u2066\u200E${escapeXml(match[0])}\u200E\u2069`;
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    out += escapeXml(text.slice(last));
  }
  return out;
}

/**
 * Balanced word-wrapper for crisp 2-line SVG pitches so line 2 never overflows the column rule.
 */
function wrapText(text, maxCharsPerLine, maxLines = 2) {
  const clean = String(text).trim();
  if (clean.length <= maxCharsPerLine) return [clean];
  const words = clean.split(/\s+/);
  if (maxLines === 2) {
    const target = Math.min(maxCharsPerLine, Math.ceil(clean.length / 2) + 3);
    let bestIdx = 1;
    let bestScore = Infinity;
    for (let i = 1; i < words.length; i += 1) {
      const l1 = words.slice(0, i).join(" ");
      const l2 = words.slice(i).join(" ");
      const maxLen = Math.max(l1.length, l2.length);
      const diff = Math.abs(l1.length - l2.length);
      const score = maxLen * 3 + diff + (l1.length > target ? (l1.length - target) * 4 : 0);
      if (score < bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    return [words.slice(0, bestIdx).join(" "), words.slice(bestIdx).join(" ")];
  }
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }
  const consumed = lines.join(" ").split(/\s+/).filter(Boolean).length;
  const rest = words.slice(consumed).join(" ");
  if (rest) {
    lines.push(rest);
  } else if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

/**
 * Extract inner primitives from a PROJECT_MARKS SVG and resolve theme CSS vars
 * to dark navy/electric-blue card hexes for standalone SVG rendering.
 */
function resolveProjectMarkInner(slug) {
  const raw = PROJECT_MARKS[slug] || "";
  const inner = raw
    .replace(/^<svg\b[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "");

  return inner
    .replaceAll("var(--ink-primary, #051026)", "#F4F8FF")
    .replaceAll("var(--ink-tertiary, #29446B)", "#90A9CE")
    .replaceAll("var(--ink-tertiary, #435878)", "#90A9CE")
    .replaceAll("var(--accent, #0055B3)", "#0096FD")
    .replaceAll("var(--accent, #0062B8)", "#0096FD")
    .replaceAll("var(--signal, #00647A)", "#4CD4E8")
    .replaceAll("var(--signal, #006980)", "#4CD4E8")
    .replaceAll("var(--surface, #F2F8FF)", "#0A1936")
    .replaceAll("var(--surface, #EDF3FA)", "#0A1936")
    .replaceAll("var(--surface-muted, #EBF4FF)", "#0E2042")
    .replaceAll("var(--surface-muted, #E1EBF7)", "#0E2042")
    .replaceAll("var(--border-strong, #5376A0)", "#365A94")
    .replaceAll("var(--border-strong, #6B80A0)", "#365A94")
    .replaceAll("var(--accent-subtle, #E0F1FF)", "#082247")
    .replaceAll("var(--accent-subtle, #E3F0FF)", "#082247");
}

function buildHomeOgCardSvg(config) {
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
  <text x="176" y="143" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="13" font-weight="500" letter-spacing="1.6" fill="#90A9CE">RUST &amp; WINDOWS SYSTEMS · ${escapeXml(location)} · EN / AR</text>

  <!-- Display Name -->
  <text x="96" y="256" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="74" font-weight="700" letter-spacing="-2" fill="#FFFFFF">${escapeXml(authorName)}</text>

  <!-- Electric Blue Rule + Architectural Hairline -->
  <rect x="96" y="284" width="96" height="3" fill="#0096FD"/>
  <line x1="204" y1="285.5" x2="758" y2="285.5" stroke="#172D56" stroke-width="1"/>

  <!-- Core Disciplines -->
  <text x="96" y="338" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="23" font-weight="400" fill="#C3D4ED">Rust · Windows Internals · Local-First Security · Arabic RTL</text>

  <!-- All 8 Public Rust Tools Ledger Chips (4x2 architectural grid, brand navy/blue/cyan palette only) -->
  <g font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="14" font-weight="500">
    <!-- Row 1: Featured flagship tools -->
    <rect x="96" y="378" width="128" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="108" y="391" width="6" height="6" fill="#0096FD"/>
    <text x="122" y="399" fill="#F4F8FF">AegisFiles</text>

    <rect x="236" y="378" width="122" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="248" y="391" width="6" height="6" fill="#4CD4E8"/>
    <text x="262" y="399" fill="#F4F8FF">BuildReap</text>

    <rect x="370" y="378" width="120" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="382" y="391" width="6" height="6" fill="#0096FD"/>
    <text x="396" y="399" fill="#F4F8FF">ClipAegis</text>

    <rect x="502" y="378" width="132" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="514" y="391" width="6" height="6" fill="#4CD4E8"/>
    <text x="528" y="399" fill="#F4F8FF">AgentScrub</text>

    <!-- Row 2: Dedicated Rust utility & security tools -->
    <rect x="96" y="422" width="128" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="108" y="435" width="6" height="6" fill="#0096FD"/>
    <text x="122" y="443" fill="#C3D4ED">ProjMedic</text>

    <rect x="236" y="422" width="146" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="248" y="435" width="6" height="6" fill="#90A9CE"/>
    <text x="262" y="443" fill="#C3D4ED">PersistWatch</text>

    <rect x="394" y="422" width="122" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="406" y="435" width="6" height="6" fill="#90A9CE"/>
    <text x="420" y="443" fill="#C3D4ED">NetLedger</text>

    <rect x="528" y="422" width="136" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="540" y="435" width="6" height="6" fill="#90A9CE"/>
    <text x="554" y="443" fill="#C3D4ED">InstallDiff</text>
  </g>

  <!-- Vertical Architectural Column Rule -->
  <line x1="792" y1="84" x2="792" y2="466" stroke="#172D56" stroke-width="1"/>

  <!-- Right Column: 4-Layer Systems Blueprint Plate (bar-free & mint-dot-free) -->
  <g transform="translate(822, 94)">
    <rect x="0" y="0" width="286" height="362" fill="#030B1B" stroke="#172D56" stroke-width="1"/>
    <path d="M0 10V0H10M276 0H286V10M0 352V362H10M276 362H286V352" stroke="#365A94" stroke-width="1.4" stroke-linecap="square"/>

    <!-- Plate Header Index -->
    <text x="18" y="26" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" letter-spacing="1.4" fill="#90A9CE">SYSTEM LAYERS</text>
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
    <rect x="113" y="292" width="8" height="4" fill="#0096FD"/>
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

/**
 * Build a bespoke 1200x630 OpenGraph / WhatsApp share card for a project page.
 * Displays grounded EN + properly shaped AR pitch, project SVG mark, verified facts,
 * and clean ahmedtechno.info/<slug> URL.
 */
function buildProjectOgCardSvg(config, project) {
  const authorName = config.author?.name || "Ahmed Ammar";
  const handle = config.author?.handle || "byahmadammar";
  const displayDomain = config.siteUrl.replace(/^https?:\/\//i, "");
  const projectUrlDisplay = `${displayDomain}/${project.id}`;
  const repoDisplay = `github.com/${project.repoSlug || `${handle}/${project.id}`}`;
  const markInner = resolveProjectMarkInner(project.id);

  const enLines = wrapText(project.tagline?.en || project.shortDesc?.en || "", 54, 2);
  const maxEnLineLen = Math.max(...enLines.map((l) => l.length));
  const enFontSize = maxEnLineLen > 58 ? 19 : maxEnLineLen > 52 ? 20.5 : 22;

  const arPitch = project.shortDesc?.ar || project.tagline?.ar || "";
  const arFormatted = formatArabicSvgTspans(arPitch);
  const weightedArLen = Array.from(arPitch).reduce((sum, ch) => {
    if (/[A-Za-z0-9]/.test(ch)) return sum + 0.64;
    if (/\s/.test(ch)) return sum + 0.34;
    return sum + 0.56;
  }, 0);
  const arFontSize = Math.min(
    19.5,
    Math.max(14.0, Math.floor((590 / Math.max(1, weightedArLen)) * 10) / 10)
  );

  const shortLicense = (project.license || "MIT").replace("MIT OR Apache-2.0", "MIT/Apache");
  const badgeText = `${project.status?.en || shortLicense} · ${shortLicense}`.replace(
    /^MIT · MIT$/,
    "MIT · RUST"
  );

  // Layout grounded tag chips dynamically without overflow (brand navy/blue/cyan palette only)
  const tagChips = (project.tags || []).slice(0, 4);
  const chipDots = ["#0096FD", "#4CD4E8", "#0096FD", "#90A9CE"];
  let chipX = 96;
  const chipSvg = tagChips
    .map((tag, idx) => {
      const label = tag.en;
      const w = Math.max(92, Math.round(label.length * 9.2 + 38));
      const x = chipX;
      chipX += w + 12;
      if (x + w > 758) return "";
      const dotColor = chipDots[idx % chipDots.length];
      return `    <rect x="${x}" y="424" width="${w}" height="32" rx="3" fill="#0E2042" stroke="#1E3A6D" stroke-width="1"/>
    <rect x="${x + 12}" y="437" width="6" height="6" fill="${dotColor}"/>
    <text x="${x + 26}" y="445" fill="#F4F8FF">${escapeXml(label)}</text>`;
    })
    .filter(Boolean)
    .join("\n");

  const factRows = [
    { label: "INTERFACE", value: project.facts?.interface?.en || project.primaryLanguage },
    { label: "DISTRIBUTION", value: project.facts?.distribution?.en || project.license || "MIT" },
    { label: "SAFETY", value: project.facts?.safety?.en || "Local-First" },
  ];

  const factSvg = factRows
    .map((row, idx) => {
      const y = 210 + idx * 52;
      return `    <line x1="18" y1="${y - 20}" x2="272" y2="${y - 20}" stroke="#172D56" stroke-width="1"/>
    <text x="18" y="${y}" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" letter-spacing="1.2" fill="#4DB8FF">${escapeXml(row.label)}</text>
    <text x="18" y="${y + 20}" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="14" font-weight="500" fill="#F4F8FF">${escapeXml(row.value)}</text>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" fill="none">
  <defs>
    <radialGradient id="projGlow" cx="16%" cy="20%" r="58%">
      <stop offset="0%" stop-color="#0096FD" stop-opacity="0.18"/>
      <stop offset="58%" stop-color="#0096FD" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#051026" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Midnight Navy Canvas (#051026) -->
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#051026"/>

  <!-- Precision Architectural Plate -->
  <rect x="44" y="44" width="1112" height="542" fill="#0A1936" stroke="#172D56" stroke-width="1"/>
  <rect x="44" y="44" width="1112" height="542" fill="url(#projGlow)"/>

  <!-- Corner Registration Brackets & Top Electric Blue Brand Rule -->
  <path d="M44 62V47M1156 47V62M44 568V586H62M1138 586H1156V568" stroke="#365A94" stroke-width="1.5" stroke-linecap="square"/>
  <rect x="44" y="44" width="1112" height="3" fill="#0096FD"/>
  <path d="M160 47V53M280 47V53M400 47V53M520 47V53M640 47V53M760 47V53M880 47V53M1000 47V53" stroke="#172D56" stroke-width="1"/>

  <!-- Top Identity Strip: Interlocked AA Monogram + Author + Stack -->
  <g transform="translate(96, 84) scale(0.95)">
    <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="9" fill="#051026" stroke="#1E3A6D" stroke-width="1.5"/>
    <path d="M17.62 11.95L31.03 36.05L26.14 36.05L17.62 20.73L14.00 27.26L20.67 27.26L18.62 30.95L11.94 30.95L9.11 36.05L4.22 36.05Z" fill="#FFFFFF"/>
    <path d="M30.38 11.95L43.78 36.05L38.89 36.05L36.06 30.95L29.38 30.95L27.33 27.26L34.00 27.26L30.38 20.73L27.04 26.73L24.60 22.34Z M20.96 28.88L23.40 33.27L21.86 36.05L16.97 36.05Z" fill="#0096FD"/>
  </g>
  <text x="158" y="104" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="18" font-weight="600" fill="#F4F8FF">${escapeXml(authorName)}</text>
  <text x="158" y="125" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="13" font-weight="500" fill="#0096FD">${escapeXml(project.index)} · ${escapeXml(project.stackLine.toUpperCase())}</text>

  <!-- Project Display Name -->
  <text x="96" y="216" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="68" font-weight="700" letter-spacing="-1.8" fill="#FFFFFF">${escapeXml(project.name)}</text>

  <!-- Electric Blue Accent Bar + Hairline -->
  <rect x="96" y="238" width="96" height="3" fill="#0096FD"/>
  <line x1="204" y1="239.5" x2="758" y2="239.5" stroke="#172D56" stroke-width="1"/>

  <!-- English Pitch -->
  <text x="96" y="282" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="${enFontSize}" font-weight="400" fill="#D0E2FF">${escapeXml(enLines[0] || "")}</text>
  ${enLines[1] ? `<text x="96" y="312" font-family="'IBM Plex Sans', 'Liberation Sans', 'DejaVu Sans', sans-serif" font-size="${enFontSize}" font-weight="400" fill="#D0E2FF">${escapeXml(enLines[1])}</text>` : ""}

  <!-- Arabic RTL Pitch Plate (Connected HarfBuzz Shaping + Unicode LRI/PDI Isolation, Clean Uniform Border) -->
  <rect x="96" y="340" width="662" height="58" rx="6" fill="#082247" stroke="#155CB0" stroke-width="1"/>
  <text x="738" y="375" text-anchor="start" direction="rtl" unicode-bidi="embed" font-family="'IBM Plex Sans Arabic', 'DejaVu Sans', sans-serif" font-size="${arFontSize}" font-weight="500" fill="#F4F8FF">${arFormatted}</text>

  <!-- Grounded Tag Chips -->
  <g font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="13" font-weight="500">
${chipSvg}
  </g>

  <!-- Vertical Architectural Column Rule -->
  <line x1="792" y1="84" x2="792" y2="466" stroke="#172D56" stroke-width="1"/>

  <!-- Right Column: Project Mark & Verified Grounded Specifications -->
  <g transform="translate(820, 86)">
    <rect x="0" y="0" width="290" height="372" fill="#030B1B" stroke="#172D56" stroke-width="1"/>
    <path d="M0 10V0H10M280 0H290V10M0 362V372H10M280 372H290V362" stroke="#365A94" stroke-width="1.4" stroke-linecap="square"/>

    <!-- Plate Header -->
    <text x="18" y="26" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" letter-spacing="1.4" fill="#90A9CE">PROJECT SPEC</text>
    <text x="272" y="26" text-anchor="end" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="11" font-weight="600" fill="#0096FD">${escapeXml(badgeText)}</text>
    <line x1="0" y1="38" x2="290" y2="38" stroke="#172D56" stroke-width="1"/>

    <!-- Scaled Project Geometric Mark Chamber -->
    <rect x="97" y="58" width="96" height="96" rx="14" fill="#0A1936" stroke="#1E3A6D" stroke-width="1.5"/>
    <g transform="translate(109, 70) scale(1.5)">
      ${markInner}
    </g>

    <!-- Grounded Specification Facts -->
${factSvg}
  </g>

  <!-- Footer Strip: Clean Custom Domain Slug + GitHub Repository -->
  <line x1="44" y1="494" x2="1156" y2="494" stroke="#172D56" stroke-width="1"/>
  <rect x="96" y="534" width="8" height="8" fill="#0096FD"/>
  <text x="116" y="544" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="20" font-weight="500" fill="#F4F8FF">${escapeXml(projectUrlDisplay)}</text>
  <text x="1108" y="544" text-anchor="end" font-family="'IBM Plex Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace" font-size="16" fill="#90A9CE">${escapeXml(repoDisplay)}</text>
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

function rasterizeWithChrome(chromeBin, svgContent, pngPath, workDir, baseName) {
  const htmlPath = join(workDir, `${baseName}.html`);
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

function rasterizeWithRsvg(svgPath, pngPath) {
  execFileSync("rsvg-convert", ["-w", String(WIDTH), "-h", String(HEIGHT), "-o", pngPath, svgPath], {
    stdio: "pipe",
    timeout: RASTER_TIMEOUT_MS,
  });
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

function detectRenderer() {
  // Prefer Chromium/Chrome for accurate HarfBuzz Arabic RTL shaping & SVG BiDi isolates.
  if (commandExists("google-chrome")) return { kind: "chrome", bin: "google-chrome" };
  if (commandExists("chromium")) return { kind: "chrome", bin: "chromium" };
  if (commandExists("chromium-browser")) return { kind: "chrome", bin: "chromium-browser" };
  if (commandExists("rsvg-convert")) return { kind: "rsvg", bin: "rsvg-convert" };
  throw new Error("No SVG rasterizer found (need google-chrome, chromium, or rsvg-convert).");
}

function renderOneCard({ baseName, svgContent, renderer, workDir }) {
  const tempSvg = join(workDir, `${baseName}.svg`);
  const tempPng = join(workDir, `${baseName}.png`);
  const destSvg = join(ASSETS_DIR, `${baseName}.svg`);
  const destPng = join(ASSETS_DIR, `${baseName}.png`);

  writeFileSync(tempSvg, svgContent, "utf8");
  if (renderer.kind === "chrome") {
    rasterizeWithChrome(renderer.bin, svgContent, tempPng, workDir, baseName);
  } else {
    rasterizeWithRsvg(tempSvg, tempPng);
  }

  const info = verifyPng(tempPng);
  atomicReplace(tempSvg, destSvg);
  atomicReplace(tempPng, destPng);
  return { baseName, destSvg, destPng, info };
}

function main() {
  const siteUrlFlagIdx = process.argv.indexOf("--site-url");
  const cliSiteUrl = siteUrlFlagIdx !== -1 ? process.argv[siteUrlFlagIdx + 1] : undefined;
  const config = resolveConfig({ repoRoot: ROOT, cliSiteUrl });
  const renderer = detectRenderer();

  const pageProjects = PROJECT_PAGE_SLUGS.map((slug) => PROJECTS.find((p) => p.id === slug)).filter(
    Boolean
  );

  const workDir = mkdtempSync(join(tmpdir(), "og-render-"));
  try {
    const cards = [
      { baseName: "og-card", svgContent: buildHomeOgCardSvg(config) },
      ...pageProjects.map((project) => ({
        baseName: `og-${project.id}`,
        svgContent: buildProjectOgCardSvg(config, project),
      })),
    ];

    for (const card of cards) {
      const res = renderOneCard({ ...card, renderer, workDir });
      console.log(
        `Rendered ${res.baseName} via ${renderer.bin}: ${res.destPng} (${res.info.width}x${res.info.height}, ${res.info.bytes} bytes, domain=${config.siteUrl})`
      );
    }
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
}

main();
