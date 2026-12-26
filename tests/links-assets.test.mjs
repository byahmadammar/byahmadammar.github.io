import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function extractRelativeRefs(html) {
  const refs = [];
  const regex = /\b(?:href|src)="(\.\/[^"#?]+)"/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    refs.push(match[1]);
  }
  return [...new Set(refs)];
}

function extractFragmentLinks(html) {
  const refs = [];
  const regex = /\bhref="#([a-zA-Z0-9_-]+)"/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    refs.push(match[1]);
  }
  return [...new Set(refs)];
}

export async function runLinksAssetsTests(repoRoot, distDir) {
  const results = [];
  const test = (name, fn) => {
    fn();
    results.push({ name, passed: true });
  };

  const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const notFoundHtml = fs.readFileSync(path.join(distDir, "404.html"), "utf8");

  test("All relative href/src asset links in index.html, 404.html, and manifest resolve in dist/", () => {
    for (const [label, html] of [
      ["index.html", indexHtml],
      ["404.html", notFoundHtml],
    ]) {
      const refs = extractRelativeRefs(html);
      assert.ok(refs.length > 0, `${label}: expected relative asset references`);
      for (const ref of refs) {
        if (ref === "./") continue;
        const target = path.join(distDir, ref.slice(2));
        assert.ok(fs.existsSync(target), `${label}: broken relative reference "${ref}" -> ${target}`);
        assert.ok(fs.statSync(target).size > 0, `${label}: empty referenced file "${ref}"`);
      }
    }

    const manifest = JSON.parse(fs.readFileSync(path.join(distDir, "manifest.webmanifest"), "utf8"));
    assert.equal(manifest.start_url, "./");
    for (const icon of manifest.icons) {
      const rel = icon.src.replace(/^\.\//, "");
      assert.ok(fs.existsSync(path.join(distDir, rel)), `Manifest icon missing: ${icon.src}`);
    }
  });

  test("All in-page anchor links (#id) resolve to existing element IDs", () => {
    const fragments = extractFragmentLinks(indexHtml);
    assert.ok(fragments.length >= 4, "Expected navigation anchor links in index.html");
    for (const frag of fragments) {
      const idRegex = new RegExp(`\\bid="${frag}"`);
      assert.match(indexHtml, idRegex, `Broken internal anchor #${frag} in index.html`);
    }
  });

  test("All SVG files are valid standalone XML with viewBox and zero embedded script tags", () => {
    const svgFiles = [
      ...fs
        .readdirSync(path.join(distDir, "assets/svg"))
        .filter((f) => f.endsWith(".svg"))
        .map((f) => path.join(distDir, "assets/svg", f)),
      path.join(distDir, "assets/og-card.svg"),
    ];

    assert.ok(svgFiles.length >= 9, "Expected at least 9 original SVG files");
    for (const filePath of svgFiles) {
      const content = fs.readFileSync(filePath, "utf8").trim();
      assert.match(content, /<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, `${path.basename(filePath)}: missing xmlns`);
      assert.match(content, /viewBox="[^"]+"/, `${path.basename(filePath)}: missing viewBox`);
      assert.match(content, /<\/svg>\s*$/, `${path.basename(filePath)}: unclosed </svg>`);
      assert.equal(content.match(/<script\b/i), null, `${path.basename(filePath)}: SVG must not contain <script>`);
    }
  });

  test("OpenGraph social card og-card.png is a valid 1200x630 PNG", () => {
    const pngPath = path.join(distDir, "assets/og-card.png");
    const buf = fs.readFileSync(pngPath);
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    assert.ok(buf.subarray(0, 8).equals(pngSig), "og-card.png does not have a valid PNG header");
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    assert.equal(width, 1200, `Expected og-card.png width 1200, got ${width}`);
    assert.equal(height, 630, `Expected og-card.png height 630, got ${height}`);
  });

  test("sitemap.xml and robots.txt are well-formed and aligned", () => {
    const sitemap = fs.readFileSync(path.join(distDir, "sitemap.xml"), "utf8");
    const robots = fs.readFileSync(path.join(distDir, "robots.txt"), "utf8");
    assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(sitemap, /<loc>https?:\/\/[^<]+\/<\/loc>/);
    assert.match(sitemap, /hreflang="ar"/);
    assert.match(sitemap, /hreflang="x-default"/);
    assert.match(robots, /User-agent:\s*\*/);
    assert.match(robots, /Sitemap:\s*https?:\/\/[^\s]+\/sitemap\.xml/);
  });

  return results;
}
