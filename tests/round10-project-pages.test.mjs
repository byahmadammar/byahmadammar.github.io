import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const PROJECT_SLUGS = [
  "aegisfiles",
  "buildreap",
  "clipaegis",
  "agentscrub",
  "projmedic",
  "persistwatch",
  "netledger",
  "installdiff",
];
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function assertValid1200x630Png(filePath, label) {
  assert.ok(fs.existsSync(filePath), `${label}: missing PNG at ${filePath}`);
  const buf = fs.readFileSync(filePath);
  assert.ok(buf.length > 1024, `${label}: PNG too small (${buf.length} bytes)`);
  assert.ok(buf.subarray(0, 8).equals(PNG_MAGIC), `${label}: invalid PNG magic header`);
  assert.equal(buf.subarray(12, 16).toString("ascii"), "IHDR", `${label}: missing IHDR chunk`);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  assert.equal(width, 1200, `${label}: expected width 1200, got ${width}`);
  assert.equal(height, 630, `${label}: expected height 630, got ${height}`);
}

export async function runRound10ProjectPagesTests(repoRoot, distDir) {
  const tests = [];
  const add = (name, fn) => tests.push({ name, fn });

  add("All 8 /<slug>/index.html pages exist with valid HTML5, single H1, strict CSP, explicit button types, real AVIF/WebP media, and fingerprinted assets", () => {
    assert.equal(
      fs.existsSync(path.join(distDir, "project.html")),
      false,
      "Raw src/project.html template must not be emitted at dist/project.html"
    );

    for (const slug of PROJECT_SLUGS) {
      const pagePath = path.join(distDir, slug, "index.html");
      assert.ok(fs.existsSync(pagePath), `Missing built project page: dist/${slug}/index.html`);
      const html = fs.readFileSync(pagePath, "utf8");

      assert.match(html, /^<!doctype html>/i, `${slug}: missing DOCTYPE`);
      assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdir="ltr"/i, `${slug}: missing lang/dir on <html>`);
      assert.match(html, new RegExp(`data-project-slug="${slug}"`), `${slug}: missing data-project-slug="${slug}"`);
      assert.match(html, /<meta\s+charset="utf-8"\s*\/?>/i, `${slug}: missing UTF-8 charset`);
      assert.match(html, /<meta\s+name="viewport"/i, `${slug}: missing viewport meta`);
      const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
      assert.ok(cspMatch, `${slug}: missing Content-Security-Policy meta tag`);
      const csp = cspMatch[1];
      assert.match(csp, /script-src 'self'/, `${slug}: CSP must restrict script-src to 'self'`);
      assert.match(csp, /object-src 'none'/, `${slug}: CSP must forbid object-src`);
      assert.match(csp, /base-uri 'self'/, `${slug}: CSP must restrict base-uri`);
      assert.match(csp, /form-action 'none'/, `${slug}: CSP must restrict form-action`);
      assert.equal(/unsafe-inline|unsafe-eval/i.test(csp), false, `${slug}: CSP must not allow unsafe-inline or unsafe-eval`);
      assert.equal(/\bstyle\s*=\s*["']/i.test(html), false, `${slug}: inline style attributes violate strict CSP`);

      // Only external src= scripts and application/ld+json allowed under script-src 'self'
      const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
      assert.ok(scripts.length >= 2, `${slug}: expected bootstrap + module + JSON-LD script tags`);
      for (const [, attrs, body] of scripts) {
        if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) {
          assert.doesNotThrow(() => JSON.parse(body), `${slug}: invalid JSON-LD`);
        } else {
          assert.match(attrs, /\bsrc\s*=\s*["'][^"']+\?v=[0-9a-f]{8,16}["']/i, `${slug}: script src must carry ?v=<hash>`);
          assert.equal(body.trim(), "", `${slug}: inline executable script forbidden`);
        }
      }

      // Single H1 and explicit button types
      const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
      assert.equal(h1Matches.length, 1, `${slug}: must have exactly 1 <h1>, found ${h1Matches.length}`);

      const buttons = [...html.matchAll(/<button\b([^>]*)>/gi)];
      assert.ok(buttons.length >= 4, `${slug}: expected header & showcase buttons`);
      for (const [tag, attrs] of buttons) {
        assert.match(attrs, /\btype\s*=\s*["'](?:button|submit|reset)["']/i, `${slug}: button missing explicit type: ${tag}`);
      }

      // Every dedicated tool page must render real fingerprinted AVIF + WebP product media
      assert.match(
        html,
        /\/assets\/screenshots\/[a-z0-9/-]+\.webp\?v=[0-9a-f]{8,16}/,
        `${slug}: missing fingerprinted WebP screenshot`
      );
      if (slug !== "aegisfiles") {
        assert.match(
          html,
          /\/assets\/screenshots\/[a-z0-9/-]+\.avif\?v=[0-9a-f]{8,16}/,
          `${slug}: missing fingerprinted AVIF screenshot srcset`
        );
      }

      // Single-shot tools (netledger, agentscrub) must omit empty #screens section cleanly
      if (slug === "netledger" || slug === "agentscrub") {
        assert.equal(
          /id="screens"/.test(html),
          false,
          `${slug}: must not render empty #screens section`
        );
      } else {
        assert.match(html, /id="screens"/, `${slug}: expected #screens screenshot section`);
      }

      // Every local asset href/src/poster/data-full-src resolves in dist/ and carries ?v=<hash>
      const assetRefs = [
        ...html.matchAll(/\b(?:href|src|poster|data-full-src)="(\/(?!\/)[^"#]+)"/g),
      ].map((m) => m[1]);
      assert.ok(assetRefs.length >= 8, `${slug}: expected root-anchored asset links`);
      for (const ref of assetRefs) {
        if (ref === "/" || PROJECT_SLUGS.some((s) => ref === `/${s}/`)) continue;
        assert.match(ref, /\?v=[0-9a-f]{8,16}$/, `${slug}: local asset "${ref}" missing ?v=<hash>`);
        const cleanRel = ref.split("?")[0].replace(/^\//, "");
        const diskPath = path.join(distDir, cleanRel);
        assert.ok(fs.existsSync(diskPath), `${slug}: broken asset ref "${ref}" -> ${diskPath}`);
      }
    }
  });

  add("Each of the 8 project pages has canonical https://ahmedtechno.info/<slug>/, hreflang, SoftwareSourceCode JSON-LD, and valid 1200x630 OG PNG", () => {
    for (const slug of PROJECT_SLUGS) {
      const html = fs.readFileSync(path.join(distDir, slug, "index.html"), "utf8");
      const expectedUrl = `https://ahmedtechno.info/${slug}/`;
      const expectedOgImg = `https://ahmedtechno.info/assets/og-${slug}.png`;

      assert.ok(
        html.includes(`<link rel="canonical" href="${expectedUrl}">`),
        `${slug}: canonical must equal ${expectedUrl}`
      );
      assert.ok(
        html.includes(`hreflang="en" href="${expectedUrl}"`) &&
          html.includes(`hreflang="ar" href="${expectedUrl}?lang=ar"`) &&
          html.includes(`hreflang="x-default" href="${expectedUrl}"`),
        `${slug}: missing EN/AR/x-default hreflang links`
      );
      assert.ok(html.includes(`property="og:url" content="${expectedUrl}"`), `${slug}: og:url mismatch`);
      assert.ok(html.includes(`property="og:image" content="${expectedOgImg}"`), `${slug}: og:image mismatch`);
      assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), `${slug}: missing summary_large_image`);
      assert.ok(html.includes(`name="twitter:image" content="${expectedOgImg}"`), `${slug}: twitter:image mismatch`);
      assert.match(html, /property="og:title"\s+content="[^"]{5,}"/, `${slug}: missing og:title`);
      assert.match(html, /property="og:description"\s+content="[^"]{20,}"/, `${slug}: missing og:description`);

      // Verify 1200x630 PNG exists in dist/assets/og-<slug>.png
      assertValid1200x630Png(path.join(distDir, "assets", `og-${slug}.png`), `og-${slug}.png`);

      // Verify SoftwareSourceCode JSON-LD
      const ldMatch = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
      assert.ok(ldMatch, `${slug}: missing application/ld+json block`);
      const ld = JSON.parse(ldMatch[1]);
      const nodes = Array.isArray(ld["@graph"]) ? ld["@graph"] : [ld];
      const swNode = nodes.find((n) => n["@type"] === "SoftwareSourceCode");
      assert.ok(swNode, `${slug}: JSON-LD must include @type SoftwareSourceCode`);
      assert.equal(swNode.url, expectedUrl, `${slug}: SoftwareSourceCode url must equal ${expectedUrl}`);
      assert.match(String(swNode.codeRepository), /^https:\/\/github\.com\/byahmadammar\//, `${slug}: invalid codeRepository`);
    }
  });

  add("sitemap.xml includes all 8 project URLs with EN/AR alternates and 404.html stays intact", () => {
    const sitemap = fs.readFileSync(path.join(distDir, "sitemap.xml"), "utf8");
    assert.ok(sitemap.includes("<loc>https://ahmedtechno.info/</loc>"), "sitemap.xml missing root URL");
    assert.ok(sitemap.includes("<loc>https://ahmedtechno.info/ar/</loc>"), "sitemap.xml missing /ar/ URL");
    for (const slug of PROJECT_SLUGS) {
      assert.ok(
        sitemap.includes(`<loc>https://ahmedtechno.info/${slug}/</loc>`),
        `sitemap.xml missing https://ahmedtechno.info/${slug}/`
      );
      assert.ok(
        sitemap.includes(`https://ahmedtechno.info/${slug}/?lang=ar`),
        `sitemap.xml missing Arabic alternate for ${slug}`
      );
    }

    const notFound = fs.readFileSync(path.join(distDir, "404.html"), "utf8");
    assert.match(notFound, /404/, "404.html must remain intact");
  });

  add("project.page.* EN/AR parity across all 8 tools, Arabic 'الكود' & 'صفحة المشروع', Home->Project links, and PowerShell 5.1-safe Scoop commands", async () => {
    const i18nMod = await import(pathToFileURL(path.join(distDir, "data/i18n.js")).href);
    const enPage = i18nMod.TRANSLATIONS.en.project?.page;
    const arPage = i18nMod.TRANSLATIONS.ar.project?.page;
    assert.ok(enPage && arPage, "Missing project.page namespace in i18n.js");
    assert.equal(enPage.projectPageLink, "Project page");
    assert.equal(arPage.projectPageLink, "صفحة المشروع");
    assert.equal(arPage.sourceBtn, "الكود");

    for (const slug of PROJECT_SLUGS) {
      assert.ok(enPage.meta?.[slug] && arPage.meta?.[slug], `Missing EN/AR project.page.meta.${slug}`);
      assert.ok(
        Array.isArray(enPage.how?.[slug]) &&
          enPage.how[slug].length === 3 &&
          Array.isArray(arPage.how?.[slug]) &&
          arPage.how[slug].length === 3,
        `Expected 3 EN/AR project.page.how.${slug} blocks`
      );
    }

    const aegisHtml = fs.readFileSync(path.join(distDir, "aegisfiles/index.html"), "utf8");
    assert.ok(aegisHtml.includes("gelenmedya/rustyfiles"), "AegisFiles page must credit gelenmedya/rustyfiles");

    const projmedicHtml = fs.readFileSync(path.join(distDir, "projmedic/index.html"), "utf8");
    assert.ok(projmedicHtml.includes("Apache-2.0"), "ProjMedic page must mention MIT / Apache-2.0 dual license");

    const homeHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
    const arHomeHtml = fs.readFileSync(path.join(distDir, "ar/index.html"), "utf8");
    const mainJs = fs.readFileSync(path.join(distDir, "scripts/main.js"), "utf8");
    for (const slug of PROJECT_SLUGS) {
      assert.ok(
        homeHtml.includes(`./${slug}/`),
        `Home index.html must link directly to ./${slug}/`
      );
      assert.ok(
        arHomeHtml.includes(`../${slug}/?lang=ar`),
        `Arabic ar/index.html must link directly to ../${slug}/?lang=ar`
      );
    }
    assert.match(mainJs, /projectPageLink/, "Home bands in main.js must render Project page links");

    // Scoop install snippets must be PowerShell 5.1-safe (no `&&` separator)
    const siteDataJs = fs.readFileSync(path.join(distDir, "data/site-data.js"), "utf8");
    assert.equal(
      /scoop\s+[^"'\n]*&&/.test(siteDataJs),
      false,
      "site-data.js Scoop snippets must not use && (PowerShell 5.1 incompatible)"
    );
    assert.equal(
      /scoop\s+[^<\n]*(?:&&|&amp;&amp;)/.test(homeHtml),
      false,
      "index.html Scoop snippets must not use &&"
    );
    for (const slug of PROJECT_SLUGS) {
      const pageHtml = fs.readFileSync(path.join(distDir, slug, "index.html"), "utf8");
      assert.equal(
        /scoop\s+[^<\n]*(?:&&|&amp;&amp;)/.test(pageHtml),
        false,
        `${slug}/index.html Scoop snippets must not use &&`
      );
    }
  });

  return tests;
}
