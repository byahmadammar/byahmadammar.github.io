# Ahmed Ammar (`byahmadammar`) — Portfolio

Personal portfolio for **Ahmed Ammar** (`@byahmadammar`) — high school student in Egypt building local-first **Rust** tools for **Windows internals**, **security**, **developer workflows**, and **Arabic RTL**.

Built as a **zero-dependency, bilingual (EN/AR, `ltr`/`rtl`) static site** engineered for GitHub Pages (`https://byahmadammar.github.io`) with single-config portability to any custom domain.

---

## Local Development

**Prerequisite:** Node.js `>= 22` (no `npm install` or external packages required).

| Command | Description |
| --- | --- |
| `npm run build` | Builds the static site from `src/` into `dist/` using `site.config.json`. |
| `npm run preview` | Starts the built-in offline HTTP server for `dist/` on `http://127.0.0.1:4173`. |
| `npm run dev` | Runs `npm run build` and starts the local preview server. |
| `npm test` | Runs the automated verification suite (`tests/run-tests.mjs`). |
| `npm run check` | Runs a fresh build followed by all automated verification tests. |

### Build Overrides (Environment & CLI)

`scripts/build.mjs` supports overriding domain configuration or output paths without modifying tracked files:

```bash
# Test building for a future custom domain into a temporary directory
SITE_URL=https://yourdomain.dev node scripts/build.mjs --out-dir /tmp/portfolio-custom

# Test building for a subpath (e.g., project GitHub Pages)
SITE_URL=https://byahmadammar.github.io BASE_PATH=/portfolio node scripts/build.mjs --out-dir /tmp/portfolio-subpath

# Preview on a custom port
node scripts/preview.mjs --port 8080
```

Supported CLI flags for `scripts/build.mjs`:
- `--out-dir <path>` — Output directory (default: `./dist`)
- `--src-dir <path>` — Source directory (default: `./src`)
- `--config <path>` — Config JSON path (default: `./site.config.json`)
- `--site-url <url>` — Override `siteUrl` (precedence: CLI > `SITE_URL` env > `site.config.json`)
- `--base-path <path>` — Override `basePath` (precedence: CLI > `BASE_PATH` env > `site.config.json`)
- `--custom-domain <domain>` — Emit `CNAME` in output (precedence: CLI > `CUSTOM_DOMAIN` env > `site.config.json` > repo root `CNAME`)
- `--quiet` — Suppress build summary output

---

## Architecture

### Directory Layout

```text
.
├── .github/workflows/deploy.yml  # CI/CD: build, test, and deploy dist/ to GitHub Pages
├── scripts/
│   ├── build.mjs                 # Zero-dep Node 22 ESM static builder
│   └── preview.mjs               # Zero-dep local HTTP server (port 4173, 404.html fallback)
├── src/
│   ├── index.html                # Main entry template
│   ├── 404.html                  # Custom 404 page template
│   ├── styles/                   # CSS stylesheets (referenced via relative ./styles/...)
│   ├── scripts/                  # Client-side JS (referenced via relative ./scripts/...)
│   ├── data/                     # Structured bilingual content & project data
│   └── assets/                   # SVG marks (svg/favicon.svg, ...), OG card (og-card.png)
├── tests/
│   └── run-tests.mjs             # Automated build, HTML, SEO, and domain-portability checks
├── site.config.json              # Single source of truth for domain, author, and metadata
├── CNAME.example                 # Ready-to-rename placeholder for custom domain migration
├── package.json                  # ESM project manifest & npm scripts
└── dist/                         # Generated build output (gitignored)
```

### Single-Config Domain Architecture

All internal assets (`./styles/...`, `./scripts/...`, `./assets/...`, `./manifest.webmanifest`) use **relative paths** so the built site works identically on `byahmadammar.github.io`, any custom domain, a subpath, or offline local preview.

Only SEO, Open Graph, and discovery metadata require absolute URLs, and every one of them is injected deterministically at build time from `site.config.json` (or env/CLI overrides):

| Template Token | Resolved Value |
| --- | --- |
| `{{SITE_URL}}` | Normalized origin + `basePath` with no trailing slash (e.g., `https://byahmadammar.github.io`) |
| `{{BASE_PATH}}` | Normalized `basePath` (`""` for root or `"/subpath"`) |
| `{{CANONICAL_URL}}` | `{{SITE_URL}}/` for `index.html`, `{{SITE_URL}}/404.html` for `404.html` |
| `{{OG_IMAGE_URL}}` | `{{SITE_URL}}/assets/og-card.png` (from `ogImagePath`) |
| `{{JSON_LD}}` | Minified Schema.org `@graph` (`Person` + `WebSite`) bound to `SITE_URL` and `author` |
| `{{BUILD_DATE}}` | ISO 8601 build date (`YYYY-MM-DD`) |

In addition to rendering HTML templates and copying static directories, `scripts/build.mjs` generates inside `dist/`:
- `sitemap.xml` — Valid XML sitemap with `en`, `ar` (`?lang=ar`), and `x-default` `xhtml:link` hreflang alternates, `lastmod`, `changefreq`, and `priority`.
- `robots.txt` — Crawler rules pointing to `{{SITE_URL}}/sitemap.xml`.
- `manifest.webmanifest` — Valid PWA manifest using relative `./` `start_url` and SVG icon paths.
- `.nojekyll` — Disables Jekyll processing on GitHub Pages.
- `CNAME` — Emitted automatically only when a custom domain is configured.

---

## GitHub Pages Deployment

1. Push this repository to `https://github.com/byahmadammar/byahmadammar.github.io` on the `main` branch.
2. Open **Settings → Pages** in GitHub and set **Build and deployment → Source** to **GitHub Actions**.
3. Every push to `main` (or manual **Run workflow** dispatch) runs `verify-and-build` (`npm run build` + `npm test`) and deploys `dist/` via `actions/deploy-pages@v4`. Pull requests run full verification without deploying.

---

## Custom Domain Migration (2-Step Checklist)

Migrating from `https://byahmadammar.github.io` to a custom domain (e.g., `https://yourdomain.dev`) requires **zero edits to `src/`**:

1. **Configure `CNAME` and DNS**
   - Rename `CNAME.example` to `CNAME` and replace `yourdomain.dev` with your bare domain on a single line (no `https://`, no trailing slash, no comments) — *or* set `"customDomain": "yourdomain.dev"` in `site.config.json` (or GitHub Actions variable `vars.CUSTOM_DOMAIN`).
   - Point your domain's DNS to GitHub Pages (`A`/`AAAA` records for an apex domain, or a `CNAME` record targeting `byahmadammar.github.io` for a subdomain) and enable **Enforce HTTPS** in **Settings → Pages**.

2. **Update `siteUrl`**
   - Update `"siteUrl": "https://yourdomain.dev"` in `site.config.json` — *or* set repository variable `SITE_URL=https://yourdomain.dev` in **Settings → Secrets and variables → Actions → Variables**.
   - *(Optional)* Re-render the social preview card footer domain with `node scripts/render-og.mjs` (reads `site.config.json` or `--site-url https://yourdomain.dev`).
   - Push to `main` (or trigger **Deploy Portfolio to GitHub Pages** manually). All canonical links, Open Graph image URLs, JSON-LD `@graph` IDs, `sitemap.xml`, `robots.txt`, and `dist/CNAME` regenerate automatically for the new domain.
