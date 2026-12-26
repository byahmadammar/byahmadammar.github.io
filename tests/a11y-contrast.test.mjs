import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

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

function relativeLuminance(hex) {
  const [r, g, b] = parseHex(hex).map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function extractThemeHexTokens(css, blockHeaderRegex) {
  const match = css.match(blockHeaderRegex);
  assert.ok(match, `Could not find theme block matching ${blockHeaderRegex}`);
  const block = match[1];
  const tokens = {};
  const regex = /(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/g;
  let m;
  while ((m = regex.exec(block)) !== null) {
    tokens[m[1]] = m[2];
  }
  return tokens;
}

export async function runA11yContrastTests(repoRoot, distDir) {
  const results = [];
  const test = (name, fn) => {
    fn();
    results.push({ name, passed: true });
  };

  const tokensCss = fs.readFileSync(path.join(distDir, "styles/tokens.css"), "utf8");
  const light = extractThemeHexTokens(tokensCss, /:root,\s*\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/);
  const dark = extractThemeHexTokens(tokensCss, /\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/);

  const pairs = [
    ["--ink-primary", "--canvas", 7.0],
    ["--ink-primary", "--surface", 7.0],
    ["--ink-primary", "--surface-muted", 7.0],
    ["--ink-secondary", "--canvas", 4.5],
    ["--ink-secondary", "--surface", 4.5],
    ["--ink-secondary", "--surface-muted", 4.5],
    ["--ink-tertiary", "--canvas", 4.5],
    ["--ink-tertiary", "--surface", 4.5],
    ["--accent", "--canvas", 4.5],
    ["--accent", "--surface", 4.5],
    ["--signal", "--canvas", 4.5],
    ["--signal", "--surface", 4.5],
    ["--ink-on-accent", "--accent", 4.5],
    ["--canvas", "--ink-primary", 7.0],
  ];

  test("Light theme meets WCAG 2.1 AA (>=4.5:1) & AAA (>=7:1 primary) across all surface/ink pairs", () => {
    for (const [fg, bg, minRatio] of pairs) {
      assert.ok(light[fg], `Light theme missing ${fg}`);
      assert.ok(light[bg], `Light theme missing ${bg}`);
      const ratio = contrastRatio(light[fg], light[bg]);
      assert.ok(
        ratio >= minRatio,
        `Light contrast fail: ${fg} (${light[fg]}) on ${bg} (${light[bg]}) = ${ratio.toFixed(2)}:1 < ${minRatio}:1`
      );
    }
  });

  test("Dark theme meets WCAG 2.1 AA (>=4.5:1) & AAA (>=7:1 primary) across all surface/ink pairs", () => {
    for (const [fg, bg, minRatio] of pairs) {
      assert.ok(dark[fg], `Dark theme missing ${fg}`);
      assert.ok(dark[bg], `Dark theme missing ${bg}`);
      const ratio = contrastRatio(dark[fg], dark[bg]);
      assert.ok(
        ratio >= minRatio,
        `Dark contrast fail: ${fg} (${dark[fg]}) on ${bg} (${dark[bg]}) = ${ratio.toFixed(2)}:1 < ${minRatio}:1`
      );
    }
  });

  return results;
}
