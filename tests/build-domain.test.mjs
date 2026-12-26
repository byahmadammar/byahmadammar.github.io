import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { buildSite } from "../scripts/build.mjs";

export async function runBuildDomainTests(repoRoot, distDir) {
  const results = [];
  const test = (name, fn) => {
    fn();
    results.push({ name, passed: true });
  };

  test("Default dist/ contains core built artifacts and GitHub Pages markers", () => {
    const required = [
      "index.html",
      "404.html",
      "sitemap.xml",
      "robots.txt",
      "manifest.webmanifest",
      ".nojekyll",
      "styles/tokens.css",
      "styles/base.css",
      "styles/layout.css",
      "styles/components.css",
      "styles/rtl.css",
      "scripts/main.js",
      "scripts/theme.js",
      "scripts/i18n-controller.js",
      "scripts/modal.js",
      "scripts/not-found.js",
      "data/site-data.js",
      "data/i18n.js",
      "data/icons.js",
      "assets/og-card.png",
      "assets/svg/favicon.svg",
    ];
    for (const rel of required) {
      const full = path.join(distDir, rel);
      assert.ok(fs.existsSync(full), `Missing build artifact: dist/${rel}`);
    }
    assert.equal(
      fs.existsSync(path.join(distDir, "CNAME")),
      false,
      "Default github.io build must not emit CNAME unless configured"
    );
  });

  test("CNAME.example and GitHub Actions Pages workflow exist and are valid", () => {
    const cnameExample = path.join(repoRoot, "CNAME.example");
    assert.ok(fs.existsSync(cnameExample), "Missing CNAME.example");
    const cnameContent = fs.readFileSync(cnameExample, "utf8").trim();
    assert.match(cnameContent, /^[a-z0-9.-]+\.[a-z]{2,}$/i, "CNAME.example must hold a bare example domain");

    const workflowPath = path.join(repoRoot, ".github/workflows/deploy.yml");
    assert.ok(fs.existsSync(workflowPath), "Missing .github/workflows/deploy.yml");
    const workflow = fs.readFileSync(workflowPath, "utf8");
    assert.match(workflow, /npm run build/, "Workflow must run npm run build");
    assert.match(workflow, /npm test/, "Workflow must run npm test");
    assert.match(workflow, /actions\/upload-pages-artifact/, "Workflow must upload Pages artifact");
    assert.match(workflow, /actions\/deploy-pages/, "Workflow must deploy via actions/deploy-pages");
    assert.match(workflow, /vars\.SITE_URL/, "Workflow must support single-config SITE_URL override");
  });

  test("Single-config custom domain build scales SITE_URL, metadata, sitemap, robots, and CNAME", () => {
    const tempOut = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-custom-domain-"));
    try {
      const summary = buildSite({
        repoRoot,
        outDir: tempOut,
        siteUrl: "https://ahmedhassn.dev/",
        customDomain: "ahmedhassn.dev",
        quiet: true,
      });

      assert.equal(summary.siteUrl, "https://ahmedhassn.dev");
      assert.equal(summary.cnameWritten, true);

      const cname = fs.readFileSync(path.join(tempOut, "CNAME"), "utf8").trim();
      assert.equal(cname, "ahmedhassn.dev");

      const html = fs.readFileSync(path.join(tempOut, "index.html"), "utf8");
      assert.ok(html.includes('<link rel="canonical" href="https://ahmedhassn.dev/">'), "Canonical must scale to custom domain");
      assert.ok(html.includes('hreflang="ar" href="https://ahmedhassn.dev/?lang=ar"'), "Arabic hreflang must scale to custom domain");
      assert.ok(html.includes('property="og:image" content="https://ahmedhassn.dev/assets/og-card.png"'), "OG image must scale to custom domain");
      assert.ok(html.includes('"url":"https://ahmedhassn.dev/"'), "JSON-LD URL must scale to custom domain");
      assert.ok(!html.includes("byahmadammar.github.io"), "Custom domain HTML must not leak github.io canonicals");

      const sitemap = fs.readFileSync(path.join(tempOut, "sitemap.xml"), "utf8");
      assert.ok(sitemap.includes("<loc>https://ahmedhassn.dev/</loc>"), "sitemap.xml must scale to custom domain");
      assert.ok(sitemap.includes("https://ahmedhassn.dev/?lang=ar"), "sitemap.xml must include Arabic alternate");

      const robots = fs.readFileSync(path.join(tempOut, "robots.txt"), "utf8");
      assert.ok(robots.includes("Sitemap: https://ahmedhassn.dev/sitemap.xml"), "robots.txt must scale to custom domain");
    } finally {
      fs.rmSync(tempOut, { recursive: true, force: true });
    }
  });

  test("Subpath BASE_PATH build preserves relative asset links", () => {
    const tempOut = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-subpath-"));
    try {
      const summary = buildSite({
        repoRoot,
        outDir: tempOut,
        siteUrl: "https://byahmadammar.github.io",
        basePath: "/preview-site/",
        quiet: true,
      });

      assert.equal(summary.siteUrl, "https://byahmadammar.github.io/preview-site");
      const html = fs.readFileSync(path.join(tempOut, "index.html"), "utf8");
      assert.ok(html.includes('href="./styles/tokens.css"'), "Stylesheet refs must remain portable relative paths");
      assert.ok(html.includes('src="./scripts/main.js"'), "Script refs must remain portable relative paths");
      assert.ok(html.includes('href="https://byahmadammar.github.io/preview-site/"'), "Canonical must include normalized basePath");
    } finally {
      fs.rmSync(tempOut, { recursive: true, force: true });
    }
  });

  return results;
}
