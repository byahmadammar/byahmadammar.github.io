import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function extractIds(html) {
  const ids = [];
  const regex = /\bid="([^"]+)"/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    ids.push(match[1]);
  }
  return ids;
}

function extractHeadings(html) {
  const headings = [];
  const regex = /<h([1-6])\b[^>]*>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    headings.push(Number.parseInt(match[1], 10));
  }
  return headings;
}

export async function runHtmlValidationTests(repoRoot, distDir) {
  const tests = [];
  const add = (name, fn) => tests.push({ name, fn });

  const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const notFoundHtml = fs.readFileSync(path.join(distDir, "404.html"), "utf8");

  add("HTML documents have DOCTYPE, charset, viewport, lang, dir, referrer, strict CSP, and zero inline executable scripts", () => {
    for (const [label, html] of [
      ["index.html", indexHtml],
      ["404.html", notFoundHtml],
    ]) {
      assert.match(html, /^<!DOCTYPE html>/i, `${label}: missing DOCTYPE`);
      assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdir="ltr"/i, `${label}: missing initial lang/dir`);
      assert.match(html, /<meta\s+charset="UTF-8"/i, `${label}: missing UTF-8 charset`);
      assert.match(html, /<meta\s+name="viewport"/i, `${label}: missing viewport meta`);
      assert.match(html, /<meta\s+name="referrer"\s+content="strict-origin-when-cross-origin"/i, `${label}: missing referrer meta`);
      assert.match(html, /http-equiv="Content-Security-Policy"[\s\S]*?script-src 'self'/i, `${label}: missing strict CSP`);
      assert.equal(html.includes("'unsafe-inline'"), false, `${label}: CSP must not allow 'unsafe-inline'`);
      assert.equal(
        html.match(/\{\{[A-Z][A-Z0-9_]*\}\}/g),
        null,
        `${label}: contains unreplaced build template tokens`
      );

      // Verify zero executable inline <script> blocks (JSON-LD and src=... scripts allowed).
      const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
      for (const [, attrs, body] of scripts) {
        const isJsonLd = /type="application\/ld\+json"/i.test(attrs);
        const hasSrc = /\bsrc="/i.test(attrs);
        assert.ok(isJsonLd || hasSrc, `${label}: unexpected inline executable <script>: ${body.slice(0, 60)}`);
      }

      // Verify zero inline style="..." attributes (blocked by strict CSP style-src 'self').
      assert.equal(/\bstyle\s*=\s*["']/i.test(html), false, `${label}: inline style="..." attribute violates strict CSP`);
    }

    const clientScriptsDir = path.join(distDir, "scripts");
    for (const file of fs.readdirSync(clientScriptsDir).filter((f) => f.endsWith(".js"))) {
      const code = fs.readFileSync(path.join(clientScriptsDir, file), "utf8");
      assert.equal(
        /\bstyle\s*=\s*["']/i.test(code),
        false,
        `scripts/${file}: inline style="..." in HTML template violates strict CSP`
      );
    }
  });

  add("index.html includes complete SEO, hreflang, OpenGraph, Twitter Card, and valid JSON-LD", () => {
    assert.match(indexHtml, /<title>[^<]+<\/title>/, "Missing <title>");
    assert.match(indexHtml, /<meta\s+name="description"[\s\S]*?content="[^"]+"/i, "Missing meta description");
    assert.match(indexHtml, /<link\s+rel="canonical"\s+href="https?:\/\/[^"]+"/i, "Missing canonical link");
    assert.match(indexHtml, /rel="alternate"\s+hreflang="en"/i, "Missing en hreflang");
    assert.match(indexHtml, /rel="alternate"\s+hreflang="ar"/i, "Missing ar hreflang");
    assert.match(indexHtml, /rel="alternate"\s+hreflang="x-default"/i, "Missing x-default hreflang");
    assert.match(indexHtml, /property="og:title"/i, "Missing og:title");
    assert.match(indexHtml, /property="og:description"/i, "Missing og:description");
    assert.match(indexHtml, /property="og:url"/i, "Missing og:url");
    assert.match(indexHtml, /property="og:image"\s+content="https?:\/\/[^"]+\.png"/i, "Missing PNG og:image");
    assert.match(indexHtml, /name="twitter:card"\s+content="summary_large_image"/i, "Missing Twitter card");

    const jsonLdMatch = indexHtml.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(jsonLdMatch, "Missing JSON-LD script block");
    const parsed = JSON.parse(jsonLdMatch[1]);
    assert.equal(parsed["@context"], "https://schema.org");
    assert.ok(Array.isArray(parsed["@graph"]), "JSON-LD must contain @graph");
    assert.ok(parsed["@graph"].some((node) => node["@type"] === "Person"), "JSON-LD missing Person node");
    assert.ok(parsed["@graph"].some((node) => node["@type"] === "WebSite"), "JSON-LD missing WebSite node");
  });

  add("Semantic landmarks, skip link, single H1, non-skipping headings, and zero dangling aria-labelledby IDREFs", () => {
    for (const [label, html] of [
      ["index.html", indexHtml],
      ["404.html", notFoundHtml],
    ]) {
      const headings = extractHeadings(html);
      const h1Count = headings.filter((level) => level === 1).length;
      assert.equal(h1Count, 1, `${label}: expected exactly 1 <h1>, found ${h1Count}`);

      for (let i = 1; i < headings.length; i += 1) {
        assert.ok(
          headings[i] <= headings[i - 1] + 1,
          `${label}: heading level skipped from h${headings[i - 1]} to h${headings[i]}`
        );
      }

      assert.match(html, /class="skip-link"\s+href="#main-content"/, `${label}: missing skip link`);
      assert.match(html, /<header\b[^>]*class="site-header"/, `${label}: missing header landmark`);
      assert.match(html, /<main\b[^>]*id="main-content"/, `${label}: missing main landmark`);
      assert.match(html, /<footer\b[^>]*class="site-footer"/, `${label}: missing footer landmark`);

      // Verify every aria-labelledby and aria-controls references an existing ID.
      const idSet = new Set(extractIds(html));
      const refMatches = [...html.matchAll(/\b(?:aria-labelledby|aria-controls)="([^"]+)"/g)];
      for (const [, refList] of refMatches) {
        for (const refId of refList.trim().split(/\s+/)) {
          assert.ok(idSet.has(refId), `${label}: dangling IDREF "${refId}"`);
        }
      }
    }

    assert.match(indexHtml, /<nav\b[^>]*class="site-nav"/, "index.html: missing primary nav landmark");
    assert.match(indexHtml, /<dialog\b[^>]*id="project-dialog"/, "index.html: missing project dialog");
    assert.match(indexHtml, /<dialog\b[^>]*id="lightbox-dialog"/, "index.html: missing screenshot lightbox dialog");
    assert.equal(/id="hero-console"/.test(indexHtml), false, "index.html: decorative hero-console should be removed");
    assert.equal(/id="command-palette"/.test(indexHtml), false, "index.html: decorative command-palette should be removed");
    assert.equal(/id="selected-index"/.test(indexHtml), false, "index.html: removed #selected-index hero sidebar must stay absent");
    assert.equal(/id="positioning"/.test(indexHtml), false, "index.html: removed #positioning ink-curtain section must stay absent");
    assert.match(indexHtml, /<section\b[^>]*id="showcase"/, "index.html: missing #showcase pinned 3D product-window section");
    assert.equal(/id="story"/.test(indexHtml), false, "index.html: removed #story Cairo window band must stay absent");
    assert.equal(/cairo-window\.webp/.test(indexHtml), false, "index.html: removed cairo-window.webp must stay absent");
    assert.match(indexHtml, /<section\b[^>]*class="gallery-runway[^"]*"[^>]*id="projects"/, "index.html: missing #projects gallery-runway section");
    assert.match(indexHtml, /id="gallery-track"/, "index.html: missing #gallery-track horizontal strip");
    assert.match(indexHtml, /id="rail-progress"/, "index.html: missing #rail-progress live hairline");
    assert.match(indexHtml, /id="rail-prev"/, "index.html: missing #rail-prev control");
    assert.match(indexHtml, /id="rail-next"/, "index.html: missing #rail-next control");
    assert.match(indexHtml, /id="rail-counter"/, "index.html: missing #rail-counter readout");
    assert.match(indexHtml, /id="case-studies"/, "index.html: missing featured case studies container");
    assert.match(indexHtml, /<section\b[^>]*id="archive"/, "index.html: missing #archive section");
    assert.match(indexHtml, /id="project-search"/, "index.html: missing project search input");
    assert.match(indexHtml, /id="project-search-clear"/, "index.html: missing archive search clear button");
    assert.match(indexHtml, /id="oss-filters"/, "index.html: missing open-source filter bar");
    assert.match(indexHtml, /id="oss-wall"/, "index.html: missing open-source contributions wall");
    assert.match(indexHtml, /id="a11y-announcer"[^>]*aria-live="polite"/, "index.html: missing polite live region");
    assert.equal(
      /id="projects-filter-status"[^>]*aria-live/.test(indexHtml),
      false,
      "projects-filter-status must not duplicate aria-live announcements"
    );

    // Strictly enforce personal name Ahmed Ammar everywhere in built HTML
    for (const [label, html] of [
      ["index.html", indexHtml],
      ["404.html", notFoundHtml],
    ]) {
      assert.ok(html.includes("Ahmed Ammar"), `${label}: must contain Ahmed Ammar`);
      assert.equal(/hassn|hassan|أحمد حسن/i.test(html), false, `${label}: must not contain old misspelled name`);
    }
  });

  add("Zero duplicate IDs, safe external link rel attributes, explicit button types, and anchored 404.html routes", () => {
    for (const [label, html] of [
      ["index.html", indexHtml],
      ["404.html", notFoundHtml],
    ]) {
      const ids = extractIds(html);
      const seen = new Set();
      const dupes = [];
      for (const id of ids) {
        if (seen.has(id)) dupes.push(id);
        seen.add(id);
      }
      assert.deepEqual(dupes, [], `${label}: duplicate IDs found: ${dupes.join(", ")}`);

      const blankLinks = html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || [];
      for (const linkTag of blankLinks) {
        assert.match(
          linkTag,
          /\brel="[^"]*(?:noopener[^"]*noreferrer|noreferrer[^"]*noopener)[^"]*"/i,
          `${label}: target="_blank" link missing rel="noopener noreferrer": ${linkTag}`
        );
      }

      const buttons = html.match(/<button\b[^>]*>/gi) || [];
      for (const btnTag of buttons) {
        assert.match(btnTag, /\btype="button"/i, `${label}: button missing explicit type="button": ${btnTag}`);
      }
    }

    // 404.html must NOT use directory-relative ./ paths that break on nested routes (/a/b).
    assert.equal(/\b(?:href|src)="\.\//.test(notFoundHtml), false, "404.html must use root/BASE_PATH-anchored URLs, not ./");
  });

  return tests;
}
