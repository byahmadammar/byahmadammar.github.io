import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { resolveConfig } from "../scripts/build.mjs";

function extractLocalRefs(html) {
  const refs = [];
  const regex = /\b(?:href|src)="((?:\.\/|\/)[^"#?]*)"/g;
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

function assertSafeSvg(svgString, label) {
  const content = String(svgString).trim();
  assert.match(content, /<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, `${label}: missing xmlns`);
  assert.match(content, /viewBox="[^"]+"/, `${label}: missing viewBox`);
  assert.match(content, /<\/svg>\s*$/, `${label}: unclosed </svg>`);

  const forbidden = [
    /<script\b/i,
    /\bon[a-z]+\s*=/i,
    /<foreignObject\b/i,
    /javascript:/i,
    /<!ENTITY\b/i,
    /<animate\b/i,
  ];
  for (const pattern of forbidden) {
    assert.equal(pattern.test(content), false, `${label}: contains forbidden SVG construct matching ${pattern}`);
  }
}

export async function runLinksAssetsTests(repoRoot, distDir) {
  const tests = [];
  const add = (name, fn) => tests.push({ name, fn });

  const effective = resolveConfig({ repoRoot });
  const basePrefix = effective.basePath || "";
  const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const notFoundHtml = fs.readFileSync(path.join(distDir, "404.html"), "utf8");

  add("All local href/src asset links in index.html, 404.html, and manifest resolve in dist/", () => {
    for (const [label, html] of [
      ["index.html", indexHtml],
      ["404.html", notFoundHtml],
    ]) {
      const refs = extractLocalRefs(html);
      assert.ok(refs.length > 0, `${label}: expected local asset references`);
      for (const ref of refs) {
        if (ref === "./" || ref === "/" || (basePrefix && ref === `${basePrefix}/`)) continue;
        let normalized = ref;
        if (basePrefix && normalized.startsWith(`${basePrefix}/`)) {
          normalized = normalized.slice(basePrefix.length);
        }
        const rel = normalized.replace(/^\.?\//, "");
        const target = path.join(distDir, rel);
        assert.ok(fs.existsSync(target), `${label}: broken local reference "${ref}" -> ${target}`);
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

  add("All in-page anchor links (#id) resolve to existing element IDs", () => {
    const fragments = extractFragmentLinks(indexHtml);
    assert.ok(fragments.length >= 4, "Expected navigation anchor links in index.html");
    for (const frag of fragments) {
      const idRegex = new RegExp(`\\bid="${frag}"`);
      assert.match(indexHtml, idRegex, `Broken internal anchor #${frag} in index.html`);
    }
  });

  add("All standalone SVGs and inline SVGs in icons.js pass strict XML and XSS sanitization checks", async () => {
    const svgFiles = [
      ...fs
        .readdirSync(path.join(distDir, "assets/svg"))
        .filter((f) => f.endsWith(".svg"))
        .map((f) => path.join(distDir, "assets/svg", f)),
      path.join(distDir, "assets/og-card.svg"),
    ];

    assert.ok(svgFiles.length >= 9, "Expected at least 9 original SVG files");
    for (const filePath of svgFiles) {
      assertSafeSvg(fs.readFileSync(filePath, "utf8"), path.basename(filePath));
    }

    const iconsMod = await import(pathToFileURL(path.join(distDir, "data/icons.js")).href);
    assertSafeSvg(iconsMod.MONOGRAM_SVG, "icons.MONOGRAM_SVG");
    assertSafeSvg(iconsMod.HERO_BLUEPRINT_SVG, "icons.HERO_BLUEPRINT_SVG");
    for (const [k, svg] of Object.entries(iconsMod.PROJECT_MARKS)) {
      assertSafeSvg(svg, `icons.PROJECT_MARKS.${k}`);
    }
    for (const [k, svg] of Object.entries(iconsMod.UI_ICONS)) {
      assertSafeSvg(svg, `icons.UI_ICONS.${k}`);
    }
  });

  add("OpenGraph social card og-card.png is a valid 1200x630 PNG", () => {
    const pngPath = path.join(distDir, "assets/og-card.png");
    const buf = fs.readFileSync(pngPath);
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    assert.ok(buf.subarray(0, 8).equals(pngSig), "og-card.png does not have a valid PNG header");
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    assert.equal(width, 1200, `Expected og-card.png width 1200, got ${width}`);
    assert.equal(height, 630, `Expected og-card.png height 630, got ${height}`);
  });

  add("Showcase software WebP screenshots exist with valid WebP headers and removed cairo-window.webp is absent", () => {
    assert.equal(
      fs.existsSync(path.join(distDir, "assets/screenshots/cairo-window.webp")),
      false,
      "Removed cairo-window.webp must not be emitted into dist/"
    );
    const requiredWebps = [
      "assets/screenshots/aegisfiles-workspace.webp",
      "assets/screenshots/aegisfiles-rtl.webp",
      "assets/screenshots/buildreap-dashboard.webp",
      "assets/screenshots/buildreap-tui.webp",
    ];
    for (const rel of requiredWebps) {
      const fullPath = path.join(distDir, rel);
      assert.ok(fs.existsSync(fullPath), `Missing WebP asset: dist/${rel}`);
      const stat = fs.statSync(fullPath);
      assert.ok(stat.size > 0, `Empty WebP asset: dist/${rel}`);
      const buf = fs.readFileSync(fullPath);
      assert.equal(buf.subarray(0, 4).toString("ascii"), "RIFF", `dist/${rel} missing RIFF header`);
      assert.equal(buf.subarray(8, 12).toString("ascii"), "WEBP", `dist/${rel} missing WEBP signature`);
    }
  });

  add("sitemap.xml and robots.txt are well-formed and aligned", () => {
    const sitemap = fs.readFileSync(path.join(distDir, "sitemap.xml"), "utf8");
    const robots = fs.readFileSync(path.join(distDir, "robots.txt"), "utf8");
    assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(sitemap, /<loc>https?:\/\/[^<]+\/<\/loc>/);
    assert.match(sitemap, /hreflang="ar"/);
    assert.match(sitemap, /hreflang="x-default"/);
    assert.match(robots, /User-agent:\s*\*/);
    assert.match(robots, /Sitemap:\s*https?:\/\/[^\s]+\/sitemap\.xml/);
  });

  return tests;
}
