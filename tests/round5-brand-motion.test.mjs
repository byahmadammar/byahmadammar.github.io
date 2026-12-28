import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const FORBIDDEN_WARM_OR_SLOP_HEX_RE =
  /#(?:A83B1D|A83B17|8C2E14|E57A54|EE9372|C98D79|F2DFD8|F5F1EB|EAE3D7|FCF9F4|EFE9DF|E2DACB|CFC6B7|D8D0C2|E6DFD3|E9D2C6|F7F5F0|FCFBF8|EFECE4|BDB5A5|D8D2C5|E6E1D6|F3F0EA|D4CFC5|141311|1B1A17|171512|171614|2C1D16|73422D|472B1D|C2410C|6E3C2B|241A16|8B5CF6|7C3AED|A855F7|9333EA|6D28D9|C084FC)\b/gi;

const FORBIDDEN_WARM_RGBA_RE =
  /rgba?\(\s*(?:168\s*,\s*59|229\s*,\s*122|245\s*,\s*241\s*,\s*235|20\s*,\s*19\s*,\s*17|13\s*,\s*12\s*,\s*11|194\s*,\s*65\s*,\s*12)\b/gi;

function parseHex(hex) {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  return [
    Number.parseInt(full.slice(0, 2), 16),
    Number.parseInt(full.slice(2, 4), 16),
    Number.parseInt(full.slice(4, 6), 16),
  ];
}

function parseRgba(val) {
  const m = String(val)
    .trim()
    .match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
  assert.ok(m, `Expected rgb/rgba() value, got "${val}"`);
  return {
    rgb: [Number(m[1]), Number(m[2]), Number(m[3])],
    alpha: m[4] !== undefined ? Number(m[4]) : 1,
  };
}

function relativeLuminanceRgb([r, g, b]) {
  const [rl, gl, bl] = [r, g, b].map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
}

function contrastRgb(rgbA, rgbB) {
  const l1 = relativeLuminanceRgb(rgbA);
  const l2 = relativeLuminanceRgb(rgbB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function blendOver(bgRgb, fgRgb, alpha) {
  return bgRgb.map((b, i) => Math.round(b * (1 - alpha) + fgRgb[i] * alpha));
}

function blendScreen(bgRgb, fgRgb, alpha) {
  return bgRgb.map((b, i) => {
    const cb = b / 255;
    const cs = fgRgb[i] / 255;
    return Math.round(255 * (cb + alpha * cs * (1 - cb)));
  });
}

function blendMultiply(bgRgb, fgRgb, alpha) {
  return bgRgb.map((b, i) => {
    const cb = b / 255;
    const cs = fgRgb[i] / 255;
    return Math.round(255 * ((1 - alpha) * cb + alpha * (cb * cs)));
  });
}

function extractBlockTokens(css, blockHeaderRegex) {
  const match = css.match(blockHeaderRegex);
  assert.ok(match, `Missing CSS block matching ${blockHeaderRegex}`);
  const tokens = {};
  const re = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let m;
  while ((m = re.exec(match[1])) !== null) {
    tokens[m[1]] = m[2].trim();
  }
  return tokens;
}

function walkTextFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkTextFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

export async function runRound5BrandMotionTests(repoRoot, distDir) {
  const tests = [];
  const add = (name, fn) => tests.push({ name, fn });

  add("Zero leftover orange, terracotta, warm-sand, brown-black, or purple hex/rgba values in src/, dist/, or config", () => {
    const exts = [".html", ".css", ".js", ".svg", ".json", ".webmanifest"];
    const files = [
      path.join(repoRoot, "site.config.json"),
      ...walkTextFiles(path.join(repoRoot, "src"), exts),
      ...walkTextFiles(distDir, exts),
    ];

    const hits = [];
    for (const file of files) {
      const rel = path.relative(repoRoot, file);
      const text = fs.readFileSync(file, "utf8");
      const hexMatches = text.match(FORBIDDEN_WARM_OR_SLOP_HEX_RE);
      if (hexMatches) {
        hits.push(`${rel}: forbidden hex ${[...new Set(hexMatches)].join(", ")}`);
      }
      const rgbaMatches = text.match(FORBIDDEN_WARM_RGBA_RE);
      if (rgbaMatches) {
        hits.push(`${rel}: forbidden warm rgba ${[...new Set(rgbaMatches)].join(", ")}`);
      }
    }
    assert.deepEqual(hits, [], `Leftover pre-rebrand or slop colors found:\n${hits.join("\n")}`);
  });

  add("Brand palette matches logo-avatar.png (navy + #0096FD electric blue + crisp white) across tokens, meta, and monogram SVGs", async () => {
    const tokensCss = fs.readFileSync(path.join(distDir, "styles/tokens.css"), "utf8");
    const light = extractBlockTokens(tokensCss, /:root,\s*\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/);
    const dark = extractBlockTokens(tokensCss, /\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/);

    const assertNavyHex = (hex, label) => {
      const [r, g, b] = parseHex(hex);
      assert.ok(
        b >= 34 && b > r * 2 && b > g && r <= 24,
        `${label} (${hex}) must read as true deep/lively navy (blue-dominant, non-brown)`
      );
    };
    assertNavyHex(dark["--canvas"], "Dark --canvas");
    assertNavyHex(light["--obsidian-canvas"], "Obsidian --obsidian-canvas");
    assert.equal(light["--ink-primary"].toUpperCase(), "#051026", "Light primary ink must be deep logo navy #051026");

    const lightCanvas = light["--canvas"].toUpperCase();
    const darkCanvas = dark["--canvas"].toUpperCase();
    const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
    const notFoundHtml = fs.readFileSync(path.join(distDir, "404.html"), "utf8");
    const bootstrapJs = fs.readFileSync(path.join(distDir, "scripts/bootstrap.js"), "utf8");
    const themeJs = fs.readFileSync(path.join(distDir, "scripts/theme.js"), "utf8");
    const manifest = JSON.parse(fs.readFileSync(path.join(distDir, "manifest.webmanifest"), "utf8"));

    assert.match(indexHtml, new RegExp(`<meta\\s+name="theme-color"\\s+content="${lightCanvas}"`, "i"));
    assert.match(notFoundHtml, new RegExp(`<meta\\s+name="theme-color"\\s+content="${lightCanvas}"`, "i"));
    assert.ok(
      bootstrapJs.toUpperCase().includes(darkCanvas) && bootstrapJs.toUpperCase().includes(lightCanvas),
      `bootstrap.js theme-color must match light (${lightCanvas}) and dark (${darkCanvas}) --canvas`
    );
    assert.ok(
      themeJs.toUpperCase().includes(darkCanvas) && themeJs.toUpperCase().includes(lightCanvas),
      `theme.js THEME_COLORS must match light (${lightCanvas}) and dark (${darkCanvas}) --canvas`
    );
    assert.equal(manifest.theme_color.toUpperCase(), lightCanvas);
    assert.equal(manifest.background_color.toUpperCase(), lightCanvas);

    // Interlocked AA monogram consistency across standalone SVGs and CSP-safe inline icons.js
    const monogramSvg = fs.readFileSync(path.join(distDir, "assets/svg/monogram.svg"), "utf8");
    const faviconSvg = fs.readFileSync(path.join(distDir, "assets/svg/favicon.svg"), "utf8");
    const { pathToFileURL } = await import("node:url");
    const iconsMod = await import(pathToFileURL(path.join(distDir, "data/icons.js")).href);
    assert.ok(monogramSvg.toUpperCase().includes("#051026") && monogramSvg.toUpperCase().includes("#0096FD"));
    assert.ok(faviconSvg.toUpperCase().includes("#051026") && faviconSvg.toUpperCase().includes("#0096FD"));
    assert.ok(iconsMod.MONOGRAM_SVG.toUpperCase().includes("#051026"));
    for (const svgStr of [
      iconsMod.MONOGRAM_SVG,
      iconsMod.HERO_BLUEPRINT_SVG,
      ...Object.values(iconsMod.PROJECT_MARKS),
      ...Object.values(iconsMod.UI_ICONS),
    ]) {
      assert.equal(/<style\b/i.test(svgStr), false, "icons.js inline SVGs must not inject <style> under strict CSP");
    }
  });

  add("Pointer halo module enforces fine-pointer media gate, reduced-motion opt-out, and pointer-events: none", () => {
    const mainJs = fs.readFileSync(path.join(distDir, "scripts/main.js"), "utf8");
    const pointerJs = fs.readFileSync(path.join(distDir, "scripts/pointer.js"), "utf8");
    const layoutCss = fs.readFileSync(path.join(distDir, "styles/layout.css"), "utf8");

    assert.match(mainJs, /from\s+["']\.\/pointer\.js(?:\?v=[a-f0-9]+)?["']/, "main.js must import ./pointer.js");
    assert.match(pointerJs, /\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)/, "pointer.js must gate on fine pointer");
    assert.match(pointerJs, /\(prefers-reduced-motion:\s*reduce\)/, "pointer.js must gate on prefers-reduced-motion");
    assert.equal(/\bstyle\s*=\s*["']/i.test(pointerJs), false, "pointer.js must remain strict-CSP safe");

    assert.match(
      layoutCss,
      /\.cursor-halo-layer\s*\{[\s\S]*?display:\s*none;[\s\S]*?pointer-events:\s*none;/,
      ".cursor-halo-layer must default to display:none and pointer-events:none"
    );
    assert.match(
      layoutCss,
      /@media\s*\(hover:\s*none\)\s*,\s*\(pointer:\s*coarse\)\s*\{[\s\S]*?\.cursor-halo-layer\s*\{[\s\S]*?display:\s*none\s*!important/,
      "Coarse/touch pointers must force-hide .cursor-halo-layer"
    );
    assert.match(
      layoutCss,
      /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\.cursor-halo-layer\s*\{[\s\S]*?display:\s*none\s*!important/,
      "prefers-reduced-motion: reduce must force-hide .cursor-halo-layer"
    );
  });

  add("Cursor halo and card spotlight never lower text or accent contrast below WCAG 2.1 AA (4.5:1)", () => {
    const tokensCss = fs.readFileSync(path.join(distDir, "styles/tokens.css"), "utf8");
    const light = extractBlockTokens(tokensCss, /:root,\s*\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/);
    const dark = {
      ...light,
      ...extractBlockTokens(tokensCss, /\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/),
    };

    const lightOuter = parseRgba(light["--halo-glow"]);
    const lightCore = parseRgba(light["--halo-core"]);
    const lightSpot = parseRgba(light["--spotlight-glow"]);
    // .cursor-halo-layer uses opacity: calc(var(--halo-opacity) * 0.62) (or lower) in light mode
    const layoutCss = fs.readFileSync(path.join(distDir, "styles/layout.css"), "utf8");
    const lightScaleMatch = layoutCss.match(
      /\.cursor-halo-layer\s*\{[\s\S]*?opacity:\s*calc\(var\(--halo-opacity\)\s*\*\s*([\d.]+)\)/
    );
    const lightLayerScale = lightScaleMatch ? Number(lightScaleMatch[1]) : 1;
    const lightHaloAlpha = lightLayerScale * (lightCore.alpha + lightOuter.alpha * (1 - lightCore.alpha));

    for (const surfToken of ["--canvas", "--surface", "--surface-muted"]) {
      const baseBg = parseHex(light[surfToken]);
      const bgWithSpot = blendOver(baseBg, lightSpot.rgb, lightSpot.alpha);
      const bgFinal = blendMultiply(bgWithSpot, lightOuter.rgb, lightHaloAlpha);
      for (const fgToken of ["--ink-primary", "--ink-secondary", "--ink-tertiary", "--accent"]) {
        const fgFinal = blendMultiply(parseHex(light[fgToken]), lightOuter.rgb, lightHaloAlpha);
        const ratio = contrastRgb(fgFinal, bgFinal);
        assert.ok(
          ratio >= 4.5,
          `Light ${fgToken} (${light[fgToken]}) on ${surfToken} (${light[surfToken]}) under halo+spotlight drops to ${ratio.toFixed(2)}:1 < 4.5:1`
        );
      }
    }

    const darkOuter = parseRgba(light["--obsidian-halo-glow"]);
    const darkCore = parseRgba(light["--obsidian-halo-core"]);
    const darkSpot = parseRgba(light["--obsidian-spotlight-glow"]);
    const darkHaloAlpha = darkCore.alpha + darkOuter.alpha * (1 - darkCore.alpha);

    // Check dark & obsidian surfaces under full cursor halo, and card surfaces under spotlight + cursor halo
    const pointerJs = fs.readFileSync(path.join(distDir, "scripts/pointer.js"), "utf8");
    const attenMatch = pointerJs.match(/SPOTLIGHT_HALO_SCALE\s*=\s*([\d.]+)/);
    const cardHaloScale = attenMatch ? Number(attenMatch[1]) : 1;

    for (const [label, surfHex, fgs, hasSpotlight] of [
      ["dark --canvas", dark["--canvas"], [dark["--ink-primary"], dark["--ink-secondary"], dark["--ink-tertiary"], dark["--accent"]], false],
      ["dark --canvas row", dark["--canvas"], [dark["--ink-primary"], dark["--ink-secondary"], dark["--ink-tertiary"], dark["--accent"]], true],
      ["dark --surface card", dark["--surface"], [dark["--ink-primary"], dark["--ink-secondary"], dark["--ink-tertiary"], dark["--accent"]], true],
      ["obsidian --obsidian-surface card", light["--obsidian-surface"], [light["--obsidian-ink-primary"], light["--obsidian-ink-secondary"], light["--obsidian-ink-tertiary"], light["--obsidian-accent"]], true],
      ["dark --obsidian-surface card", dark["--obsidian-surface"], [light["--obsidian-ink-primary"], light["--obsidian-ink-secondary"], light["--obsidian-ink-tertiary"], light["--obsidian-accent"]], true],
    ]) {
      const baseBg = parseHex(surfHex);
      const bg1 = hasSpotlight ? blendOver(baseBg, darkSpot.rgb, darkSpot.alpha) : baseBg;
      const effHaloAlpha = darkHaloAlpha * (hasSpotlight ? cardHaloScale : 1);
      const bgFinal = blendScreen(bg1, darkOuter.rgb, effHaloAlpha);
      for (const fgHex of fgs) {
        const fgFinal = blendScreen(parseHex(fgHex), darkOuter.rgb, effHaloAlpha);
        const ratio = contrastRgb(fgFinal, bgFinal);
        assert.ok(
          ratio >= 4.5,
          `Dark/Obsidian ${fgHex} on ${label} (${surfHex}) under halo${hasSpotlight ? "+spotlight" : ""} drops to ${ratio.toFixed(2)}:1 < 4.5:1`
        );
      }
    }
  });

  return tests;
}
