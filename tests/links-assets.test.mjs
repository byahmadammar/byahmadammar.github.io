import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { resolveConfig } from "../scripts/build.mjs";

function extractLocalRefs(html) {
  const refs = [];
  const regex = /\b(?:href|src)="((?:\.\/|\/)[^"#?]*)(?:\?[^"#]*)?"/g;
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
  const arIndexHtml = fs.readFileSync(path.join(distDir, "ar/index.html"), "utf8");
  const notFoundHtml = fs.readFileSync(path.join(distDir, "404.html"), "utf8");

  add("All local href/src/poster/srcset asset links in index.html, ar/index.html, 404.html, and manifest resolve in dist/", () => {
    const extractAnyLocalRefs = (html) => {
      const refs = [];
      const regex = /\b(?:href|src|poster)="((?:\.{1,2}\/|\/)[^"#?]*)(?:\?[^"#]*)?"/g;
      let match;
      while ((match = regex.exec(html)) !== null) {
        refs.push(match[1]);
      }
      const srcsetRe = /\b(?:srcset|imagesrcset)="([^"]+)"/g;
      while ((match = srcsetRe.exec(html)) !== null) {
        for (const item of match[1].split(",")) {
          const urlPart = item.trim().split(/\s+/)[0] || "";
          const clean = urlPart.split("?")[0];
          if (/^(?:\.{1,2}\/|\/)/.test(clean)) refs.push(clean);
        }
      }
      return [...new Set(refs)];
    };

    for (const [label, html, baseDir] of [
      ["index.html", indexHtml, distDir],
      ["ar/index.html", arIndexHtml, path.join(distDir, "ar")],
      ["404.html", notFoundHtml, distDir],
    ]) {
      const refs = extractAnyLocalRefs(html);
      assert.ok(refs.length > 0, `${label}: expected local asset references`);
      for (const ref of refs) {
        if (ref === "./" || ref === "../" || ref === "/" || (basePrefix && ref === `${basePrefix}/`)) continue;
        let target;
        if (ref.startsWith("/")) {
          let normalized = ref;
          if (basePrefix && normalized.startsWith(`${basePrefix}/`)) {
            normalized = normalized.slice(basePrefix.length);
          }
          target = path.join(distDir, normalized.replace(/^\//, ""));
        } else {
          target = path.resolve(baseDir, ref);
        }
        assert.ok(fs.existsSync(target), `${label}: broken local reference "${ref}" -> ${target}`);
        assert.ok(fs.statSync(target).size > 0, `${label}: empty referenced file "${ref}"`);
      }
    }

    const manifest = JSON.parse(fs.readFileSync(path.join(distDir, "manifest.webmanifest"), "utf8"));
    assert.equal(manifest.start_url, "./");
    for (const icon of manifest.icons) {
      const rel = icon.src.replace(/^\.\//, "").split("?")[0];
      assert.ok(fs.existsSync(path.join(distDir, rel)), `Manifest icon missing: ${icon.src}`);
    }
  });

  add("Every local asset URL in dist HTML and every relative ES-module import in dist JS carries consistent ?v=<hash>", () => {
    const hashes = new Set();
    const assetExtRe = /\.(?:css|js|mjs|svg|webp|avif|png|jpg|jpeg|gif|mp4|webm|ico|webmanifest)$/i;
    const htmlUrlRe = /\b(?:href|src|poster)="((?:\.{1,2}\/|\/)[^"#]+)"/g;
    const srcsetRe = /\b(?:srcset|imagesrcset)="([^"]+)"/g;

    for (const [label, html] of [
      ["index.html", indexHtml],
      ["ar/index.html", arIndexHtml],
      ["404.html", notFoundHtml],
    ]) {
      let checked = 0;
      let m;
      while ((m = htmlUrlRe.exec(html)) !== null) {
        const rawUrl = m[1];
        const [pathname, query = ""] = rawUrl.split("?");
        if (!assetExtRe.test(pathname)) continue;
        checked += 1;
        const vMatch = query.match(/^v=([a-f0-9]{8,16})$/);
        assert.ok(vMatch, `${label}: local asset "${rawUrl}" must carry ?v=<hash> cache-buster`);
        hashes.add(vMatch[1]);
      }
      srcsetRe.lastIndex = 0;
      while ((m = srcsetRe.exec(html)) !== null) {
        for (const candidate of m[1].split(",")) {
          const rawUrl = candidate.trim().split(/\s+/)[0] || "";
          if (!/^(?:\.{1,2}\/|\/)/.test(rawUrl)) continue;
          const [pathname, query = ""] = rawUrl.split("?");
          if (!assetExtRe.test(pathname)) continue;
          checked += 1;
          const vMatch = query.match(/^v=([a-f0-9]{8,16})$/);
          assert.ok(vMatch, `${label}: srcset candidate "${rawUrl}" must carry ?v=<hash> cache-buster`);
          hashes.add(vMatch[1]);
        }
      }
      assert.ok(checked >= 8, `${label}: expected >= 8 fingerprinted local asset refs, found ${checked}`);
    }

    // Verify every relative ES-module import/export specifier inside dist/scripts/*.js and dist/data/*.js
    const staticImportRe = /\b(?:from|import)\s*["'](\.{1,2}\/[^"'#]+)["']/g;
    const dynamicImportRe = /\bimport\s*\(\s*["'](\.{1,2}\/[^"'#]+)["']\s*\)/g;
    let totalImportsChecked = 0;

    for (const dirName of ["scripts", "data"]) {
      const dirPath = path.join(distDir, dirName);
      if (!fs.existsSync(dirPath)) continue;
      for (const file of fs.readdirSync(dirPath).filter((f) => f.endsWith(".js") || f.endsWith(".mjs"))) {
        const filePath = path.join(dirPath, file);
        const code = fs.readFileSync(filePath, "utf8");
        for (const regex of [staticImportRe, dynamicImportRe]) {
          regex.lastIndex = 0;
          let m;
          while ((m = regex.exec(code)) !== null) {
            const spec = m[1];
            const [specPath, query = ""] = spec.split("?");
            if (!/\.(?:m?js)$/i.test(specPath)) continue;
            totalImportsChecked += 1;
            const vMatch = query.match(/^v=([a-f0-9]{8,16})$/);
            assert.ok(vMatch, `${dirName}/${file}: ES-module import "${spec}" must carry ?v=<hash>`);
            hashes.add(vMatch[1]);

            const resolvedTarget = path.resolve(dirPath, specPath);
            assert.ok(
              fs.existsSync(resolvedTarget),
              `${dirName}/${file}: ES-module import "${spec}" points to missing file ${resolvedTarget}`
            );
          }
        }
      }
    }

    assert.ok(totalImportsChecked >= 15, `Expected >= 15 fingerprinted relative ES-module imports, found ${totalImportsChecked}`);
    assert.equal(
      hashes.size,
      1,
      `All HTML asset refs and JS module imports must share one build hash, got: ${[...hashes].join(", ")}`
    );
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

  add("Real product WebP screenshots across all 8 tools exist with valid WebP headers and removed cairo-window.webp is absent", () => {
    assert.equal(
      fs.existsSync(path.join(distDir, "assets/screenshots/cairo-window.webp")),
      false,
      "Removed cairo-window.webp must not be emitted into dist/"
    );
    const requiredWebps = [
      "assets/screenshots/aegisfiles/06-live-v132-workspace-dark-en-1023.webp",
      "assets/screenshots/aegisfiles/08-aegis-native-splash-v133-1040.webp",
      "assets/screenshots/buildreap/buildreap-gui-dark-1440.webp",
      "assets/screenshots/buildreap/buildreap-gui-arabic-1440.webp",
      "assets/screenshots/clipaegis/07-vault-dark-mode-1360.webp",
      "assets/screenshots/agentscrub/agentscrub-stats-1920.webp",
      "assets/screenshots/projmedic/projmedic-gui-dark-1240.webp",
      "assets/screenshots/persistwatch/persistwatch-tui-1120.webp",
      "assets/screenshots/netledger/netledger-tui-1200.webp",
      "assets/screenshots/installdiff/installdiff-cli-1180.webp",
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
