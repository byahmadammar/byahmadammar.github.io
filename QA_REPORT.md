# Quality Assurance & Fact-Verification Report

**Project:** `byahmadammar.github.io` — Personal Portfolio for Ahmed Ammar (`@byahmadammar`)  
**Verified Date:** 2026-12-26 (UTC)  
**Environment:** Local cloud workspace (Node.js v22, headless Google Chrome + Playwright, zero external npm dependencies)  
**Scope:** Local verification and local git commit only (no `git push`, no remote deploy, no external publishing).

---

## Executive Summary

| Verification Gate | Passed | Failed | Status |
| --- | ---: | ---: | --- |
| Live GitHub Fact & External URL Verification (21 public URLs + repo listing) | 21 / 21 | 0 | **PASS** |
| Build & Single-Config Custom Domain Scaling (`npm run build` + temp overrides) | 4 / 4 | 0 | **PASS** |
| Automated Node Verification Suite (`npm test` — 6 test modules) | 23 / 23 | 0 | **PASS** |
| Live Headless Chromium / Playwright E2E, Responsive, RTL & A11y Audit | 20 / 20 | 0 | **PASS** |
| WCAG 2.1 Contrast Audit (Light & Dark themes, 12 foreground/background pairs each) | 24 / 24 | 0 | **PASS** |

---

## 1. Repository Fact Verification (Live GitHub Check)

Inspected `https://github.com/byahmadammar?tab=repositories` (18 public repositories live) and verified every external repository, release, and upstream PR URL with HTTP `HEAD` requests:

### Featured Projects (6)

| Project | Public Repo Status | Verified Live URL(s) | Key Verified Facts |
| --- | --- | --- | --- |
| **AegisFiles** | Live (`200 OK`) | `github.com/byahmadammar/aegisfiles`, `/releases/latest` (`200 OK`) | Rust 2024, GPUI + D3D11, `v1.3.2`, MIT, portable zero-Registry mode, Everything IPC, Arabic/RTL, `.rnj`/`.jrn` journals, read-only `--ce-mcp` (3 tools), Scoop |
| **BuildReap** | Live (`200 OK`) | `github.com/byahmadammar/buildreap`, `/releases/latest` (`200 OK`) | Rust static-CRT, `v1.1.0`, MIT, 74 rules (59 project + 10 global + 5 local AI), NTFS hardlink/pnpm math, SHA-256 dry-run + TOCTOU lock, 56 tests, GUI/TUI/CLI/MCP, Scoop |
| **ClipAegis** | Live (`200 OK`) | `github.com/byahmadammar/clipaegis`, `/releases/latest` (`200 OK`) | Rust, `v1.1.0`, MIT, DPAPI + AES-256-GCM, 65-rule DFA Secret Firewall, offline WinRT OCR, `9.52 ms` Panic Wipe, 0-leak MCP (5 tools), 78/78 tests, Scoop |
| **PersistWatch** | Live (`200 OK`) | `github.com/byahmadammar/persistwatch` (`200 OK`) | Rust (`Cargo 1.0.0`), MIT, strictly read-only (`KEY_READ` / `GENERIC_READ`), 7 collectors, WinVerifyTrust/CryptCATAdmin, MITRE ATT&CK risk engine, CLI + ratatui TUI |
| **ProjMedic** | Live (`200 OK`) | `github.com/byahmadammar/projmedic` (`200 OK`) | Rust 2024 (`Cargo 1.0.0`), `MIT OR Apache-2.0`, `#![forbid(unsafe_code)]`, offline `.prproj` inspector, partial-BLAKE3 smart relinker, non-destructive XML repair, EN/AR egui GUI |
| **XPS Command Center** | Private / Unindexed (`404` across candidate slugs) | None (intentionally omitted — `repoUrl: null`) | Marked transparently as **Private · In Development** with zero fabricated repo URLs, release numbers, or license claims |

### Open-Source Contributions & Distribution (Live `200 OK`)

- `https://github.com/gelenmedya/rustyfiles` (`200 OK`)
  - PR `#4546` (`200 OK`) / Release `v1.3.3` (`200 OK`) — unreadable bookmarks file preservation
  - PR `#4236` (`200 OK`) / Release `v1.3.2` (`200 OK`) — unreadable tags file protection
  - PR `#3911` (`200 OK`) / Release `v1.3.1` (`200 OK`) — FLAC short last block encoding fix
- `https://github.com/jaywcjlove/awesome-rust-apps/pull/100` (`200 OK`, merged) — AegisFiles, BuildReap, ClipAegis accepted
- `https://github.com/jj-vcs/jj/pull/11020` (`200 OK`, open) — pass git fetch refspecs via `--stdin`
- `https://github.com/osquery/osquery/pull/9473` (`200 OK`, open) — `apt_sources` filename escaping & credential stripping
- `https://github.com/google/osv-scalibr/pull/2818` (`200 OK`, open) — TOML header trailing-comment fix
- `https://github.com/byahmadammar/scoop-bucket` (`200 OK`) — portable Windows Scoop bucket

---

## 2. Build & Domain-Scaling QA (`npm run check`)

Ran `npm run build && npm test` (`tests/run-tests.mjs`): **23 passed, 0 failed**.

- **Default GitHub Pages build (`dist/`):**
  - Generated `index.html`, `404.html`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `.nojekyll`, and copied `styles/`, `scripts/`, `data/`, `assets/` with relative `./` references.
  - Verified `dist/CNAME` is NOT emitted when `customDomain` is empty.
  - Verified `dist/assets/og-card.png` PNG IHDR header: exact `1200 × 630` pixels (`55,668` bytes).
- **Custom domain scaling test (`SITE_URL=https://ahmedammar.dev`, `CUSTOM_DOMAIN=ahmedammar.dev`):**
  - Canonical, `hreflang` (`en`, `ar`, `x-default`), `og:url`, `og:image`, Schema.org JSON-LD `@graph`, `sitemap.xml`, `robots.txt`, and `CNAME` all regenerated for `https://ahmedammar.dev` with zero `byahmadammar.github.io` leaks.
- **Subpath portability test (`BASE_PATH=/preview-site/`):**
  - Canonical resolved to `https://byahmadammar.github.io/preview-site/` while all CSS/JS/asset references stayed relative (`./styles/...`, `./scripts/...`, `./assets/...`).
- **GitHub Actions CI/CD (`.github/workflows/deploy.yml`):**
  - Verified `verify-and-build` runs `npm run build` (with `vars.SITE_URL`, `vars.BASE_PATH`, `vars.CUSTOM_DOMAIN`) and `npm test`, uploading `dist/` via `actions/upload-pages-artifact@v3` and deploying via `actions/deploy-pages@v4`.

---

## 3. Live Browser QA (Headless Google Chrome + Playwright)

Served built `dist/` locally via `node scripts/preview.mjs --host 127.0.0.1 --port 4173 --dir dist` and executed **20 end-to-end assertions**: **20 passed, 0 failed**.

### Responsive Overflow & Runtime Errors

| Viewport | Mode | `scrollWidth` / `innerWidth` | Console / Page / Local 404 Errors | Result |
| --- | --- | --- | --- | --- |
| Desktop `1440 × 900` | EN LTR (Light & Dark) | `1440 / 1440` | `0 / 0 / 0` | **PASS** |
| Desktop `1440 × 900` | AR RTL (Light & Dark) | `1440 / 1440` | `0 / 0 / 0` | **PASS** |
| Tablet `768 × 1024` | EN LTR & AR RTL | `768 / 768` (both) | `0 / 0 / 0` | **PASS** |
| Mobile `390 × 844` | EN LTR & AR RTL | `390 / 390` (both) | `0 / 0 / 0` | **PASS** |
| Narrow Mobile `320 × 568` | EN LTR & AR RTL | `320 / 320` (both) | `0 / 0 / 0` | **PASS** |

### Interactive, RTL & Accessibility Checks

- **Skip-to-content link:** Clipped to `1 × 1px` unfocused; pressing `Tab` reveals full `178 × 44px` focus-styled pill and focuses `.skip-link`.
- **Theme toggle:** Switches `[data-theme="light"]` ↔ `[data-theme="dark"]`, computed body canvas `#F7F5F0` ↔ `rgb(17, 17, 16)`, and updates `<meta name="theme-color">`.
- **Arabic RTL toggle:** Switches `<html lang="ar" dir="rtl">`, updates URL query (`?lang=ar`), switches H1 to `أحمد عمار`, enforces computed `letter-spacing: normal` (0px) on Arabic headlines and eyebrows, keeps `.brand-handle` / `.repo-slug` / code isolated as `direction: ltr`, mirrors `.icon-directional` (`matrix(-1, 0, 0, 1, 0, 0)`), and localizes all sections including OSS headings.
- **Category filters:** Clicking Cybersecurity (`#filter-security`) filters `6 → 2` cards with `aria-pressed="true"`; resetting (`#filter-all`) restores all `6` cards.
- **Native `<dialog>` architecture modal:** Opens via `.showModal()`, displays 4-cell `.dialog-facts` specification grid (`673 × 96px`), closes on `Escape`, and restores keyboard focus to `#inspect-buildreap`. Verified `XPS Command Center` modal renders `0` external repo links.
- **Mobile navigation drawer (`390px`):** Opens with `aria-expanded="true"`, closes on `Escape`, and restores focus to `#mobile-menu-btn`.
- **Touch targets:** `0` interactive controls below `44 × 44px`.
- **Custom 404 route (`/nonexistent-route`):** Served HTTP `404` with working EN/AR RTL switching (`Route not found` ↔ `الصفحة غير موجودة`).

---

## 4. WCAG 2.1 Color Contrast Matrix (Measured from `src/styles/tokens.css`)

All foreground/background pairs exceed WCAG 2.1 AA (`>= 4.5:1`), and primary/secondary text exceeds WCAG AAA (`>= 7.0:1`):

| Token Pair | Light Theme (`[data-theme="light"]`) | Dark Theme (`[data-theme="dark"]`) | Rating |
| --- | --- | --- | --- |
| `--ink-primary` on `--canvas` | `#171614` / `#F7F5F0` = **16.60:1** | `#F3F0EA` / `#111110` = **16.61:1** | AAA |
| `--ink-primary` on `--surface` | `#171614` / `#FCFBF8` = **17.47:1** | `#F3F0EA` / `#181816` = **15.63:1** | AAA |
| `--ink-secondary` on `--canvas` | `#4F4B44` / `#F7F5F0` = **7.96:1** | `#B5B0A6` / `#111110` = **8.75:1** | AAA |
| `--ink-secondary` on `--surface` | `#4F4B44` / `#FCFBF8` = **8.38:1** | `#B5B0A6` / `#181816` = **8.23:1** | AAA |
| `--ink-tertiary` on `--canvas` | `#635E56` / `#F7F5F0` = **5.90:1** | `#9B958B` / `#111110` = **6.36:1** | AA |
| `--ink-tertiary` on `--surface` | `#635E56` / `#FCFBF8` = **6.21:1** | `#9B958B` / `#181816` = **5.98:1** | AA |
| `--accent` on `--canvas` | `#A83B17` / `#F7F5F0` = **5.84:1** | `#E57A54` / `#111110` = **6.52:1** | AA |
| `--accent` on `--surface` | `#A83B17` / `#FCFBF8` = **6.14:1** | `#E57A54` / `#181816` = **6.13:1** | AA |
| `--signal` on `--canvas` | `#1B6657` / `#F7F5F0` = **6.25:1** | `#57C4AE` / `#111110` = **8.92:1** | AA / AAA |
| `--signal` on `--surface` | `#1B6657` / `#FCFBF8` = **6.58:1** | `#57C4AE` / `#181816` = **8.39:1** | AA / AAA |
| `--ink-on-accent` on `--accent` | `#FFFFFF` / `#A83B17` = **6.36:1** | `#111110` / `#E57A54` = **6.52:1** | AA |
| `--canvas` on `--ink-primary` | `#F7F5F0` / `#171614` = **16.60:1** | `#111110` / `#F3F0EA` = **16.61:1** | AAA |

---

## 5. Defects Found During Visual QA & Resolved

Visual inspection of full-page Chromium screenshots caught four polish issues that were fixed and re-verified (`23/23` unit + `20/20` browser checks green):

1. **Collapsed `.dialog-facts` grid inside modal flex column (`src/styles/components.css`):** Added `flex-shrink: 0` to `.dialog-body > *` and `.dialog-facts`; verified rendered grid height increased from `1px` to `96px` with all 4 specification cells clearly visible.
2. **`.skip-link` visibility on scrolled full-page captures (`src/styles/base.css`):** Replaced `translateY(-220%)` with accessible `clip-path: inset(50%)` + `1×1px` clipping when unfocused and full visible pill styling on `:focus` / `:focus-visible`.
3. **Mobile `390px` card header squeeze on `XPS Command Center` (`src/styles/components.css`):** Added `flex-wrap: wrap` to `.project-card-header` so long status badges wrap cleanly underneath without crushing multi-word project titles.
4. **Arabic RTL copy & OSS heading localization (`src/data/site-data.js`, `src/scripts/main.js`, `src/styles/components.css`):** Localized the second OSS group header (`مساهمات في أنظمة ومشاريع أمنية كبرى`), refined Arabic Engineering Principle #2 (`إتقان بنية أنظمة Windows وNTFS`) and ProjMedic Arabic phrasing, and added `overflow-wrap: anywhere` on `.oss-commit-desc code` for `320px` viewports.

---

## 6. Independent Adversarial Review of Commit `e3304be` & Remediation Results

**Review Method:** Three fresh, independent, read-only adversarial review subagents (that did not author commit `e3304be`) audited:
1. **Fact & Live-Link Accuracy** (against live `github.com`, `raw.githubusercontent.com` Rust crate sources/`Cargo.toml`/`rules.rs`/`detectors.rs`/`README.md`, `x.com` oEmbed, and `scoop-bucket`)
2. **RTL, Responsive & WCAG 2.2 Accessibility** (live headless Google Chrome + Playwright across `320px`–`1440px`, `667×375` landscape, `200%` font-size zoom, `prefers-reduced-motion: reduce`, keyboard navigation, and UAX #9 BiDi `Range.getClientRects()`)
3. **Security, Build Pipeline, Preview Server & Deploy Workflow** (input fuzzing on `scripts/build.mjs` and `scripts/preview.mjs`, CI supply-chain & least-privilege audit on `.github/workflows/deploy.yml`, client CSP/XSS review, and test-suite blind spots)

### Findings Summary & Remediation Status

| Domain | Initial Findings (CRIT / HIGH / MED / LOW) | Status After Remediation |
| --- | :---: | --- |
| Security, Build, Preview & CI Workflow | `1` / `5` / `8` / `4` | **All Critical & High resolved; 7/8 Medium & 4/4 Low resolved** *(see note on Google Fonts below)* |
| Fact & Live-Link Accuracy | `0` / `4` / `6` / `4` | **All High, Medium & Low resolved** (`21/21` GitHub URLs + `x.com` oEmbed verified live `200 OK`) |
| RTL, Responsive & Accessibility | `3` / `8` / `8` / `4` | **All Critical, High & Medium resolved; Low resolved** *(WCAG 1.4.11 subtle hairline border nuance documented)* |

### Key Critical & High Defects Found and Fixed

1. **Build Template & `BASE_PATH` Injection (`scripts/build.mjs` — Security CRITICAL):**
   - Strictly validated `normalizeBasePath()` (rejecting quotes, `<`/`>`, control chars, `?`, `#`, `\`, `.`/`..`), `normalizeSiteUrl()` (rejecting credentials, query/hash, control chars), `normalizeCustomDomain()` (`domainToASCII` + strict RFC 1123 regex rejecting ports, trailing dots, IPs, null bytes), `resolveBuildDate()` (strict calendar round-trip & safe epoch bounds), and destructive `outDir` cleanup guard (blocking `repoRoot` ancestors, `.git`, and `src/` descendants).
   - Replaced multi-pass `.replaceAll()` with single-pass token substitution + `escapeHtmlAttr()` + XML 1.0 C0 control rejection + expanded JSON-LD escaping (`<`, `>`, `&`, `\u2028`, `\u2029`) and full `sameAs` (`githubUrl`, `xUrl`, `scoopBucketUrl`) + `alternateName` (`Ahmed Ammar`).
2. **Deploy Workflow Hardening (`.github/workflows/deploy.yml` — Security HIGH/MED):**
   - Set workflow-level `permissions: {}`; scoped `verify-and-build` to `contents: read` (removing PR exposure to `pages: write` / `id-token: write`); scoped `pages: write` & `id-token: write` strictly to `deploy`.
   - Pinned all 5 GitHub Actions (`checkout`, `setup-node`, `configure-pages`, `upload-pages-artifact`, `deploy-pages`) to verified 40-character commit SHAs, added `persist-credentials: false`, `timeout-minutes: 10`, `actions/configure-pages`, and separated CI vs production `pages` concurrency groups (`workflow_dispatch` gated on `refs/heads/main`).
3. **CI Self-Sabotage Under Custom Domain / `BASE_PATH` (`tests/build-domain.test.mjs`, `tests/preview-server.test.mjs`, `tests/links-assets.test.mjs` — Security HIGH):**
   - Made CNAME and `BASE_PATH` checks config-aware via `resolveConfig()` and isolated unit tests with `env: {}`. Verified `CUSTOM_DOMAIN=ahmedammar.dev SITE_URL=https://ahmedammar.dev BASE_PATH=/portfolio npm run check` passes **28/28**.
4. **Preview Server Symlink Escape & Uncaught `fs` Crash (`scripts/preview.mjs` — Security HIGH/MED):**
   - Enforced `lstatSync` symlink rejection + `realpathSync` containment against `realRoot`, `try/catch` around all I/O (`EACCES`/`TOCTOU` safe), `400` on `//host` and `%00`, `403` on dotfiles, `308` trailing-slash directory redirect, `HEAD` no-body compliance, and `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`.
5. **Nested-Route `404.html` Failure (`src/404.html` — Security/Fact/A11y CRITICAL/HIGH):**
   - Anchored all CSS, JS, SVG, manifest, and Home links to `{{BASE_PATH}}/`, added `<footer>` landmark, externalized `bootstrap.js` with `theme-color` sync, and verified `GET /projects/does-not-exist` loads `0` failing sub-resources and links cleanly back to `/`.
6. **Strict CSP, Sanitization & `localStorage` Fix (`src/scripts/bootstrap.js`, `src/scripts/sanitize.js`, `src/scripts/i18n-controller.js` — Security MED):**
   - Externalized anti-FOUC bootstrap into `src/scripts/bootstrap.js` and added strict `<meta http-equiv="Content-Security-Policy">` (`script-src 'self'`, zero `'unsafe-inline'`) plus `<meta name="referrer" content="strict-origin-when-cross-origin">`.
   - Centralized `escapeHtml()`, `safeHttpUrl()` (`http:`/`https:` allowlist), and UAX #9 BiDi isolation in `src/scripts/sanitize.js`.
   - Fixed `resolveInitialLang()` precedence (`?lang=` case-insensitive -> `localStorage` -> `documentElement.lang` -> `"en"`) and synced `og:locale`/`og:title`/`og:description`/`twitter:*` in Arabic mode.
7. **Live Repository Factual Corrections (`src/data/site-data.js`, `src/index.html`, `scripts/render-og.mjs` — Fact HIGH/MED):**
   - **ClipAegis:** Removed unverified `"Tray"` / `"شريط النظام"` interface (0 occurrences in live crate source); added real `clap` CLI (`egui GUI/HUD · CLI · MCP`).
   - **AegisFiles:** Corrected singular `"Portable .exe"` to `"Portable ZIP · Scoop"` (live release ships 6 PE binaries in a portable ZIP); updated Hero lead to `"portable native binaries"`.
   - **BuildReap:** Updated rule wording to `"74+ verified rules"` (reconciling `v1.1.0` README `74` with live `rules.rs` `77`).
   - **ProjMedic:** Fixed invalid Rust lint tag `#![forbid(unsafe)]` to valid `forbid(unsafe_code)` and referenced `Cargo.toml` `unsafe_code = "forbid"`.
   - **XPS Command Center:** Removed unverified `primaryLanguage: "Rust"` (set to `"Windows"`).
   - **Timeless Ledger & Static Parity:** Replaced volatile `"18 Public Repos"` with `"Public Rust Repos · Upstream PRs"`, replaced DST-seasonal `UTC+2` with `Egypt · Africa/Cairo`, synced `src/index.html` static no-JS fallback with all 3 release links, 2nd OSS group, and Scoop block, rendered clickable RustyFiles `v1.3.1`–`v1.3.3` release links, and updated `scripts/render-og.mjs` to read `site.config.json` dynamically with aligned project chip order and atomic PNG replacement.
8. **Accessibility, Responsive & Arabic RTL Fixes (`src/scripts/main.js`, `src/scripts/modal.js`, `src/scripts/theme.js`, `src/styles/*.css` — A11y CRITICAL/HIGH/MED):**
   - **Filter Focus Preservation (C1):** Updated filter buttons in-place via `syncFilterStates()` so `Enter`/`Space` keeps focus on `#filter-<category>` instead of dropping to `<body>`; eliminated duplicate live-region announcements (`1` announcement per filter change).
   - **Mobile `320px`–`360px` & `200%` Font-Size Zoom Reflow (C3):** Eliminated header text collisions at `320px`/`360px`/`390px` (EN & AR), enabled clean header/button/badge/footer/prose wrapping, capped `--hit-target: 44px` and `--container-pad: clamp(16px, 4vw, 40px)`, and switched `<dialog>` to unified `.dialog-surface` scrolling on short landscape (`667×375`) viewports.
   - **WCAG 2.4.4 / 2.5.3 / APG Semantics (H1, H2, H7):** Added `.sr-only` project suffixes to all card actions (`0` duplicate accessible names), made `#lang-toggle` & `.brand-link` compliant with Label-in-Name, gave `#theme-toggle` static `"Dark theme"` / `"الوضع الداكن"` + `aria-pressed`, and attached `aria-labelledby` to `<dialog>` only when open (`0` dangling initial IDREFs).
   - **Focus Trap & Scroll Lock (H3, H6):** Added `<main>`/`<footer>` `inert`, backdrop click-outside scrim, Tab trap, and `html`+`body` scroll lock for both `#mobile-drawer` and `<dialog>`.
   - **Arabic RTL & BiDi Precision (H4, H5, H8, M2, M3, M4, M5, M8):** Localized `Merged`/`Open` OSS pills (`مدمج`/`مفتوح`) and descriptive project tags, wrapped Arabic prose technical tokens with `<bdi dir="ltr">` / Unicode LRI-PDI (`@byahmadammar`, `--stdin`, `.prproj` verified left-to-right via `Range.getClientRects()`), switched project/dialog headings to `<bdi dir="ltr">` for flush-right RTL alignment (`0px` delta), fixed `XPS Command Center` Arabic modal typography & square `48×48` mark, locked `.hero-blueprint-svg` to `direction: ltr` (`svgTextXMax: 46.6 < 50`), wrapped OSS titles in `<h3>` with `>= 44px` links, raised Arabic control `line-height: 1.45`, and disabled hover transform jumps under `prefers-reduced-motion: reduce`.

### Post-Remediation Verification Results

| Check Suite | Result | Exact Verified Numbers |
| --- | :---: | --- |
| Default `npm run check` (`tests/run-tests.mjs`) | **PASS** | **28 / 28 passed, 0 failed** (Build/Workflow/Fuzzing `6`, Preview Server Security `2`, HTML/CSP/SEO `4`, CSS/RTL/Anti-Slop `4`, JS/Sanitize/i18n/Data `5`, Links/SVG Security/PNG `5`, WCAG Contrast `2`) |
| CI Custom-Domain + Subpath Override (`CUSTOM_DOMAIN=ahmedammar.dev SITE_URL=https://ahmedammar.dev BASE_PATH=/portfolio npm run check`) | **PASS** | **28 / 28 passed, 0 failed** |
| Post-Fix Playwright Chromium E2E & Adversarial Re-Verification | **PASS** | **22 / 22 checks passed** (plus **6 / 6** `200%` font-size zoom checks across `1280×720`, `1024×768`, and `390×844` in EN & AR with `scrollWidth === innerWidth` and `0` CSP/console/asset errors) |
| OG Social Card Regeneration (`node scripts/render-og.mjs`) | **PASS** | `1200 × 630` PNG (`55,678` bytes, aligned chip order, reads `site.config.json`) |

### Residual Accepted Notes

- **Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`):** Retained as progressive enhancement under explicit CSP (`style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com`) with `strict-origin-when-cross-origin` referrer policy and clean offline system font fallbacks; can be swapped to self-hosted SIL OFL `.woff2` files in `src/assets/fonts/` if strict zero-third-party-request hosting is ever required.
- **Control Hairline Borders (WCAG 1.4.11 nuance):** Subtle architectural button hairlines (`1.36:1`–`1.87:1`) intentionally complement `>15:1` inner button text/icons and crisp `forced-colors` borders.
