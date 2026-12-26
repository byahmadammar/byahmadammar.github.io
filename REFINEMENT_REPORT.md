# UI/UX Refinement Report — `byahmadammar.github.io`

## Summary

Refined the existing portfolio in place—preserving Ahmed Hassn's brand identity, monogram logo, deep navy dark theme (`#070D19`), electric cyan accent (`#38BDF8`), sunlit light theme (`#F8FAFC`), and full bilingual EN/AR RTL support—while resolving concrete mobile layout defects, tightening visual hierarchy, embedding real optimized screenshots and interactive product demonstrations, and boosting Lighthouse performance to **100 (Desktop)** and **92 (Mobile)** with **100 Accessibility / Best Practices / SEO**.

---

## Key Visual & UX Improvements

1. **Mobile Navigation & Zero Crowding (`320px–768px`):**
   - Reduced header height from **72px → 56px** on mobile/tablet and **62px** on desktop.
   - Moved redundant search out of the narrow mobile header bar into `#mobile-drawer` (`#mobile-project-search`) and switched the desktop nav breakpoint to `900px`, eliminating both the **320px mobile zoom-out/unclickable menu button** defect and the **85px horizontal overflow at `768×1024`**.
   - Preserved `>= 44px` accessible touch targets across every header control.
2. **Hero Hierarchy & Earlier First Project:**
   - Replaced the verbose buzzword-heavy paragraph and 4 redundant hero domain pills with a concise, natural two-sentence introduction and a clean two-action CTA hierarchy (`Explore Projects` primary + `GitHub` secondary).
   - Tightened hero vertical rhythm and terminal height so the first featured project (`AegisFiles`) moves **421–422px higher on desktop** (now visible right above the fold on `1366×768` and `1920×1080`) and **848–895px higher on mobile**.
3. **Quiet Background Depth & Readability:**
   - Confined the subtle ambient canvas contours to top/bottom peripheral edges with reduced opacity so curves never slice through hero or body text.
   - Deferred initial canvas draw via `requestIdleCallback` and switched mobile/touch devices to a single static 1× frame, eliminating main-thread animation blocking on mobile (**+23 pts Lighthouse Mobile Performance**, `69 → 92`).
4. **Touch-First Mobile Experience:**
   - Hidden desktop keyboard hints (`Ctrl+K`, `Tab / ↑↓`) on touch-only (`hover: none`, `pointer: coarse`) and narrow viewports while keeping full `Ctrl+K` Command Palette and terminal keyboard support on desktop.
5. **Real Application Screenshots & Flagship Product Showcases:**
   - Embedded real, WebP-optimized screenshots directly from Ahmed's repositories:
     - **AegisFiles** (`aegisfiles-workspace.webp`, 28 KB + `aegisfiles-rtl.webp`, 17 KB) with a live `Desktop Workspace / Arabic RTL UI` switcher.
     - **BuildReap** (`buildreap-dashboard.webp`, 56 KB + `buildreap-tui.webp`, 55 KB) with a live `Desktop GUI / Terminal TUI` switcher.
     - **AgentScrub**: interactive `Before: Raw Log / After: Scrubbed` demonstration grounded in its verified README example (248 → 15 lines, 2 secrets redacted, Rust compiler error preserved).
   - Replaced repetitive generic cards with a two-tier layout: problem-first flagship showcases followed by a compact, filterable/searchable grid for the remaining 7 utilities (`ClipAegis`, `PersistWatch`, `NetLedger`, `InstallDiff`, `ProjMedic`, `Scoop Bucket`, and private `XPS Command Center`).
6. **Verified Open-Source Identity:**
   - Added a clear factual summary strip and visual distinction between **4 Merged & Shipped** contributions (`gelenmedya/rustyfiles` PRs `#4546` v1.3.3, `#4236` v1.3.2, `#3911` v1.3.1, and `jaywcjlove/awesome-rust-apps#100`) and **3 Pending Review** upstream PRs (`jj-vcs/jj#11020`, `google/osv-scalibr#2818`, `osquery/osquery#9473`).
7. **Editorial Craft & Arabic RTL:**
   - Tightened radii (`4–12px`), reduced badge/tag density, and preserved 100% logical CSS, zero letter-spacing on Arabic (`IBM Plex Sans Arabic`), `dir="auto"` BiDi handling, and mirrored directional icons.

---

## Before vs. After Verification Metrics (All 7 Viewports)

Screenshots and raw JSON metrics are stored locally under `qa-artifacts/before/` and `qa-artifacts/after/` (gitignored and excluded from `dist/`).

| Viewport | Before Header / Width / Overflow | After Header / Width / Overflow | Before `firstProjectTop` | After `firstProjectTop` | Delta |
|---|---|---|---:|---:|---:|
| `320×568` (EN) | `72px` · zoomed to `407px` · drawer blocked | **`56px` · `320px` · 0 overflow · drawer opens** | `2106px` | **`1211px`** | `-895px` |
| `320×568` (AR RTL) | `72px` · zoomed to `382px` | **`56px` · `320px` · 0 overflow** | `2013px` | **`1137px`** | `-876px` |
| `375×667` (EN) | `72px` · zoomed to `406px` | **`56px` · `375px` · 0 overflow** | `1951px` | **`1097px`** | `-854px` |
| `390×844` (EN Dark/Light) | `72px` · zoomed to `406px` | **`56px` · `390px` · 0 overflow** | `1919px` | **`1071px`** | `-848px` |
| `390×844` (AR RTL) | `72px` · `390px` | **`56px` · `390px` · 0 overflow** | `1771px` | **`1012px`** | `-759px` |
| `414×896` (EN) | `72px` · `414px` | **`56px` · `414px` · 0 overflow** | `1897px` | **`1047px`** | `-850px` |
| `768×1024` (EN) | `74px` · `853px` (**`overflowX: true`**) | **`56px` · `768px` · 0 overflow** | `1500px` | **`930px`** | `-570px` |
| `1366×768` (EN Dark/Light) | `72px` · `1366px` · hero `681px` | **`62px` · `1366px` · hero `442px`** | `1125px` | **`704px`** | `-421px` |
| `1366×768` (AR RTL) | `72px` · `1366px` · hero `663px` | **`62px` · `1366px` · hero `446px`** | `1117px` | **`718px`** | `-399px` |
| `1920×1080` (EN) | `72px` · `1920px` · hero `691px` | **`62px` · `1920px` · hero `450px`** | `1140px` | **`718px`** | `-422px` |

---

## Automated Tests & Lighthouse Scores

- **`npm run build && npm test`:** **28 passed, 0 failed** (CSP, WCAG 2.1 AAA/AA contrast Light & Dark, 100% logical CSS, EN/AR key parity, SVG XSS sanitization, all 10 curated projects, local asset resolution).
- **Playwright 7-Viewport QA:** **0 console errors, 0 uncaught page errors, 0 failed local requests, 0 horizontal overflow** across all 7 viewports; verified `Ctrl+K` palette, hero terminal commands, merged/pending OSS filters (`4` merged / `3` pending), and `320px` mobile drawer open/close.
- **Lighthouse (Desktop):** Performance **100** · Accessibility **100** · Best Practices **100** · SEO **100**
- **Lighthouse (Mobile):** Performance **92** · Accessibility **100** · Best Practices **100** · SEO **100**
