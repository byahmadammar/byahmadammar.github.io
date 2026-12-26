# Quality Assurance & Fact-Verification Report

**Project:** `byahmadammar.github.io` — Personal Portfolio for Ahmed Hassn (`@byahmadammar`)  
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
- **Custom domain scaling test (`SITE_URL=https://ahmedhassn.dev`, `CUSTOM_DOMAIN=ahmedhassn.dev`):**
  - Canonical, `hreflang` (`en`, `ar`, `x-default`), `og:url`, `og:image`, Schema.org JSON-LD `@graph`, `sitemap.xml`, `robots.txt`, and `CNAME` all regenerated for `https://ahmedhassn.dev` with zero `byahmadammar.github.io` leaks.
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
- **Arabic RTL toggle:** Switches `<html lang="ar" dir="rtl">`, updates URL query (`?lang=ar`), switches H1 to `أحمد حسن`, enforces computed `letter-spacing: normal` (0px) on Arabic headlines and eyebrows, keeps `.brand-handle` / `.repo-slug` / code isolated as `direction: ltr`, mirrors `.icon-directional` (`matrix(-1, 0, 0, 1, 0, 0)`), and localizes all sections including OSS headings.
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
