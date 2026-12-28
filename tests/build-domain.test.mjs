import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  buildJsonLd,
  buildSite,
  normalizeBasePath,
  normalizeCustomDomain,
  normalizeSiteUrl,
  renderHtmlTemplate,
  resolveBuildDate,
  resolveConfig,
} from "../scripts/build.mjs";

export async function runBuildDomainTests(repoRoot, distDir) {
  const tests = [];
  const add = (name, fn) => tests.push({ name, fn });

  add("Built dist/ contains core artifacts, GitHub Pages markers, and config-accurate CNAME state", () => {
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
      "scripts/bootstrap.js",
      "scripts/sanitize.js",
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

    const effective = resolveConfig({ repoRoot });
    const cnamePath = path.join(distDir, "CNAME");
    const cnameExists = fs.existsSync(cnamePath);
    assert.equal(
      cnameExists,
      Boolean(effective.customDomain),
      `dist/CNAME presence (${cnameExists}) must match effective customDomain ("${effective.customDomain}")`
    );
    if (effective.customDomain) {
      assert.equal(fs.readFileSync(cnamePath, "utf8").trim(), effective.customDomain);
    }
  });

  add("CNAME.example and hardened SHA-pinned GitHub Actions Pages workflow are valid", () => {
    const cnameExample = path.join(repoRoot, "CNAME.example");
    assert.ok(fs.existsSync(cnameExample), "Missing CNAME.example");
    const cnameContent = fs.readFileSync(cnameExample, "utf8").trim();
    assert.equal(normalizeCustomDomain(cnameContent), cnameContent.toLowerCase());

    const workflowPath = path.join(repoRoot, ".github/workflows/deploy.yml");
    assert.ok(fs.existsSync(workflowPath), "Missing .github/workflows/deploy.yml");
    const workflow = fs.readFileSync(workflowPath, "utf8");

    assert.match(workflow, /^permissions:\s*\{\s*\}\s*$/m, "Workflow root must default to deny-all permissions: {}");
    assert.match(workflow, /persist-credentials:\s*false/, "Checkout must set persist-credentials: false");
    assert.match(workflow, /timeout-minutes:\s*\d+/, "Jobs must declare timeout-minutes");
    assert.match(workflow, /npm run build/, "Workflow must run npm run build");
    assert.match(workflow, /npm test/, "Workflow must run npm test");
    assert.match(workflow, /actions\/configure-pages@[0-9a-f]{40}/, "configure-pages must be SHA-pinned");
    assert.match(workflow, /actions\/upload-pages-artifact@[0-9a-f]{40}/, "upload-pages-artifact must be SHA-pinned");
    assert.match(workflow, /actions\/deploy-pages@[0-9a-f]{40}/, "deploy-pages must be SHA-pinned");
    assert.match(workflow, /vars\.SITE_URL/, "Workflow must support single-config SITE_URL override");

    // Ensure EVERY uses: action in deploy.yml is pinned to a 40-char commit SHA.
    const usesMatches = [...workflow.matchAll(/uses:\s*([^\s#]+)/g)].map((m) => m[1]);
    assert.ok(usesMatches.length >= 5, "Expected >= 5 official actions in deploy.yml");
    for (const ref of usesMatches) {
      assert.match(ref, /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+@[0-9a-f]{40}$/, `Unpinned action reference: ${ref}`);
    }

    // Ensure verify-and-build job does NOT grant pages: write or id-token: write.
    const verifyBlock = workflow.slice(workflow.indexOf("verify-and-build:"), workflow.indexOf("\n  deploy:"));
    assert.equal(/pages:\s*write/.test(verifyBlock), false, "verify-and-build must not have pages: write");
    assert.equal(/id-token:\s*write/.test(verifyBlock), false, "verify-and-build must not have id-token: write");
  });

  add("Isolated default ahmedtechno.info build emits CNAME and clean canonical metadata", () => {
    const tempOut = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-default-"));
    try {
      const summary = buildSite({ repoRoot, outDir: tempOut, env: {}, quiet: true });
      assert.equal(summary.siteUrl, "https://ahmedtechno.info");
      assert.equal(summary.cnameWritten, true);
      assert.equal(fs.readFileSync(path.join(tempOut, "CNAME"), "utf8").trim(), "ahmedtechno.info");

      const html = fs.readFileSync(path.join(tempOut, "index.html"), "utf8");
      assert.ok(html.includes('<link rel="canonical" href="https://ahmedtechno.info/">'));
      assert.ok(html.includes('property="og:image" content="https://ahmedtechno.info/assets/og-card.png"'));
      assert.ok(!html.includes("byahmadammar.github.io"), "Default ahmedtechno.info HTML must not leak github.io canonicals");
    } finally {
      fs.rmSync(tempOut, { recursive: true, force: true });
    }
  });

  add("Single-config custom domain build scales SITE_URL, metadata, sitemap, robots, and CNAME", () => {
    const tempOut = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-custom-domain-"));
    try {
      const summary = buildSite({
        repoRoot,
        outDir: tempOut,
        siteUrl: "https://ahmedammar.dev/",
        basePath: "",
        customDomain: "ahmedammar.dev",
        env: {},
        quiet: true,
      });

      assert.equal(summary.siteUrl, "https://ahmedammar.dev");
      assert.equal(summary.cnameWritten, true);

      const cname = fs.readFileSync(path.join(tempOut, "CNAME"), "utf8").trim();
      assert.equal(cname, "ahmedammar.dev");

      const html = fs.readFileSync(path.join(tempOut, "index.html"), "utf8");
      assert.ok(html.includes('<link rel="canonical" href="https://ahmedammar.dev/">'));
      assert.ok(html.includes('hreflang="ar" href="https://ahmedammar.dev/ar/"'));
      assert.ok(html.includes('property="og:image" content="https://ahmedammar.dev/assets/og-card.png"'));
      assert.ok(html.includes('"url":"https://ahmedammar.dev/"'));
      assert.ok(!html.includes("byahmadammar.github.io"), "Custom domain HTML must not leak github.io canonicals");

      const arHtml = fs.readFileSync(path.join(tempOut, "ar/index.html"), "utf8");
      assert.match(arHtml, /<html\b[^>]*\blang="ar"[^>]*\bdir="rtl"/i);
      assert.ok(arHtml.includes('<link rel="canonical" href="https://ahmedammar.dev/ar/">'));
      assert.ok(arHtml.includes('property="og:locale" content="ar_EG"'));
      assert.ok(arHtml.includes('property="og:locale:alternate" content="en_US"'));
      assert.match(arHtml, new RegExp(`href="\\.\\./styles/tokens\\.css\\?v=${summary.assetHash}"`));
      assert.match(arHtml, new RegExp(`src="\\.\\./scripts/main\\.js\\?v=${summary.assetHash}"`));

      const sitemap = fs.readFileSync(path.join(tempOut, "sitemap.xml"), "utf8");
      assert.ok(sitemap.includes("<loc>https://ahmedammar.dev/</loc>"));
      assert.ok(sitemap.includes("<loc>https://ahmedammar.dev/ar/</loc>"));
      assert.ok(sitemap.includes('hreflang="ar" href="https://ahmedammar.dev/ar/"'));

      const robots = fs.readFileSync(path.join(tempOut, "robots.txt"), "utf8");
      assert.ok(robots.includes("Sitemap: https://ahmedammar.dev/sitemap.xml"));
    } finally {
      fs.rmSync(tempOut, { recursive: true, force: true });
    }
  });

  add("Subpath BASE_PATH build preserves index relative links and anchors 404.html to BASE_PATH", () => {
    const tempOut = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-subpath-"));
    try {
      const summary = buildSite({
        repoRoot,
        outDir: tempOut,
        siteUrl: "https://byahmadammar.github.io",
        basePath: "/preview-site/",
        env: {},
        quiet: true,
      });

      assert.equal(summary.siteUrl, "https://byahmadammar.github.io/preview-site");
      assert.match(summary.assetHash, /^[a-f0-9]{8,16}$/, "Build summary must include deterministic assetHash");
      const html = fs.readFileSync(path.join(tempOut, "index.html"), "utf8");
      assert.match(html, new RegExp(`href="\\./styles/tokens\\.css\\?v=${summary.assetHash}"`));
      assert.match(html, new RegExp(`src="\\./scripts/main\\.js\\?v=${summary.assetHash}"`));
      assert.ok(html.includes('href="https://byahmadammar.github.io/preview-site/"'));

      const html404 = fs.readFileSync(path.join(tempOut, "404.html"), "utf8");
      assert.match(html404, new RegExp(`href="/preview-site/styles/tokens\\.css\\?v=${summary.assetHash}"`), "404.html CSS must anchor to BASE_PATH with ?v=");
      assert.match(html404, new RegExp(`src="/preview-site/scripts/not-found\\.js\\?v=${summary.assetHash}"`), "404.html JS must anchor to BASE_PATH with ?v=");
      assert.ok(html404.includes('href="/preview-site/"'), "404.html Home link must anchor to BASE_PATH");
    } finally {
      fs.rmSync(tempOut, { recursive: true, force: true });
    }
  });

  add("Build security fuzzing: rejects unsafe BASE_PATH, SITE_URL, CUSTOM_DOMAIN, BUILD_DATE, outDir & token re-expansion", () => {
    for (const badBase of ['/sub"x', "/sub\nDisallow: /", "/../../etc", "/a/./b", "/{{BUILD_DATE}}", "/a?b=1", "/a#b"]) {
      assert.throws(() => normalizeBasePath(badBase), `Should reject basePath: ${badBase}`);
    }

    for (const badUrl of [
      "javascript:alert(1)",
      "https://user:pass@example.com",
      "https://example.com?q=1",
      "https://example.com#frag",
      "https://example.com\nDisallow: /",
    ]) {
      assert.throws(() => normalizeSiteUrl(badUrl), `Should reject siteUrl: ${badUrl}`);
    }

    for (const badDomain of [
      "example.com.",
      "-bad.example.com",
      "a..b.com",
      "example.com:8080",
      'a."b".com',
      "example.com\u0000evil",
      "127.0.0.1",
    ]) {
      assert.throws(() => normalizeCustomDomain(badDomain), `Should reject customDomain: ${badDomain}`);
    }

    assert.throws(() => resolveBuildDate({ BUILD_DATE: "9999-99-99" }));
    assert.throws(() => resolveBuildDate({ BUILD_DATE: "2026-02-30" }));
    assert.throws(() => resolveBuildDate({ BUILD_DATE: "2026-12-25extra" }));
    assert.throws(() => resolveBuildDate({ SOURCE_DATE_EPOCH: "999999999999999999" }));

    assert.throws(() => buildSite({ repoRoot, outDir: path.dirname(repoRoot), env: {}, quiet: true }));
    assert.throws(() => buildSite({ repoRoot, outDir: path.join(repoRoot, ".git"), env: {}, quiet: true }));
    assert.throws(() => buildSite({ repoRoot, outDir: path.join(repoRoot, "src/scripts"), env: {}, quiet: true }));

    // Single-pass template replacement must NEVER expand a token returned by another token.
    const singlePass = renderHtmlTemplate(
      "{{A}}|{{B}}",
      { A: "{{B}}", B: "REPLACED" },
      "fuzz.html"
    );
    assert.equal(singlePass, "{{B}}|REPLACED");

    // JSON-LD escaping & sameAs completeness.
    const cfg = resolveConfig({ repoRoot, env: {} });
    const ld = buildJsonLd({ ...cfg, description: "Test </script> & --> \u2028" });
    assert.ok(!ld.includes("</script>"));
    assert.ok(!ld.includes("-->"));
    assert.ok(ld.includes("https://x.com/byahmadammar"));
    assert.ok(ld.includes("Ahmed Ammar"));
  });

  return tests;
}
