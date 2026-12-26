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
  const results = [];
  const test = (name, fn) => {
    fn();
    results.push({ name, passed: true });
  };

  const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const notFoundHtml = fs.readFileSync(path.join(distDir, "404.html"), "utf8");

  test("HTML documents have DOCTYPE, charset, viewport, lang, dir, and zero unreplaced tokens", () => {
    for (const [label, html] of [
      ["index.html", indexHtml],
      ["404.html", notFoundHtml],
    ]) {
      assert.match(html, /^<!DOCTYPE html>/i, `${label}: missing DOCTYPE`);
      assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdir="ltr"/i, `${label}: missing initial lang/dir`);
      assert.match(html, /<meta\s+charset="UTF-8"/i, `${label}: missing UTF-8 charset`);
      assert.match(html, /<meta\s+name="viewport"/i, `${label}: missing viewport meta`);
      assert.equal(
        html.match(/\{\{[A-Z][A-Z0-9_]*\}\}/g),
        null,
        `${label}: contains unreplaced build template tokens`
      );
    }
  });

  test("index.html includes complete SEO, hreflang, OpenGraph, Twitter Card, and valid JSON-LD", () => {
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

  test("Semantic landmarks, skip link, single H1, and non-skipping heading hierarchy", () => {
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
    }

    assert.match(indexHtml, /<nav\b[^>]*class="site-nav"/, "index.html: missing primary nav landmark");
    assert.match(indexHtml, /<footer\b[^>]*class="site-footer"/, "index.html: missing footer landmark");
    assert.match(indexHtml, /<dialog\b[^>]*id="project-dialog"/, "index.html: missing project dialog");
    assert.match(indexHtml, /id="a11y-announcer"[^>]*aria-live="polite"/, "index.html: missing polite live region");
  });

  test("Zero duplicate IDs, safe external link rel attributes, and explicit button types", () => {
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
          /\brel="[^"]*noopener[^"]*noreferrer[^"]*"/i,
          `${label}: target="_blank" link missing rel="noopener noreferrer": ${linkTag}`
        );
      }

      const buttons = html.match(/<button\b[^>]*>/gi) || [];
      for (const btnTag of buttons) {
        assert.match(btnTag, /\btype="button"/i, `${label}: button missing explicit type="button": ${btnTag}`);
      }
    }
  });

  return results;
}
