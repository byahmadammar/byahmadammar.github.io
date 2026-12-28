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
  // Mirror CSS inheritance: [data-theme="dark"] inherits non-overridden tokens from :root.
  const darkResolved = { ...light, ...dark };

  const pairs = [
    ["--ink-primary", "--canvas", 7.0],
    ["--ink-primary", "--surface", 7.0],
    ["--ink-primary", "--surface-muted", 7.0],
    ["--ink-secondary", "--canvas", 4.5],
    ["--ink-secondary", "--surface", 4.5],
    ["--ink-secondary", "--surface-muted", 4.5],
    ["--ink-tertiary", "--canvas", 4.5],
    ["--ink-tertiary", "--surface", 4.5],
    ["--ink-tertiary", "--surface-muted", 4.5],
    ["--accent", "--canvas", 4.5],
    ["--accent", "--surface", 4.5],
    ["--accent", "--surface-muted", 4.5],
    ["--accent-hover", "--canvas", 4.5],
    ["--accent-hover", "--surface", 4.5],
    ["--signal", "--canvas", 4.5],
    ["--signal", "--surface", 4.5],
    ["--ok", "--canvas", 4.5],
    ["--ok", "--surface", 4.5],
    ["--danger", "--canvas", 4.5],
    ["--danger", "--surface", 4.5],
    ["--code-fg", "--code-bg", 7.0],
    ["--code-muted", "--code-bg", 4.5],
    ["--ink-on-accent", "--accent", 4.5],
    ["--border-strong", "--canvas", 3.0],
    ["--border-strong", "--surface", 3.0],
    ["--canvas", "--ink-primary", 7.0],
  ];

  const obsidianPairs = [
    ["--obsidian-ink-primary", "--obsidian-canvas", 7.0],
    ["--obsidian-ink-primary", "--obsidian-surface", 7.0],
    ["--obsidian-ink-primary", "--obsidian-elevated", 7.0],
    ["--obsidian-ink-primary", "--obsidian-muted", 7.0],
    ["--obsidian-ink-primary", "--obsidian-code-bg", 7.0],
    ["--obsidian-ink-secondary", "--obsidian-canvas", 4.5],
    ["--obsidian-ink-secondary", "--obsidian-surface", 4.5],
    ["--obsidian-ink-secondary", "--obsidian-elevated", 4.5],
    ["--obsidian-ink-tertiary", "--obsidian-canvas", 4.5],
    ["--obsidian-ink-tertiary", "--obsidian-surface", 4.5],
    ["--obsidian-ink-tertiary", "--obsidian-elevated", 4.5],
    ["--obsidian-ink-tertiary", "--obsidian-code-bg", 4.5],
    ["--obsidian-accent", "--obsidian-canvas", 4.5],
    ["--obsidian-accent", "--obsidian-surface", 4.5],
    ["--obsidian-accent", "--obsidian-elevated", 4.5],
    ["--obsidian-accent", "--obsidian-accent-subtle", 4.5],
    ["--obsidian-accent-hover", "--obsidian-canvas", 4.5],
    ["--obsidian-accent-hover", "--obsidian-surface", 4.5],
    ["--obsidian-ink-on-accent", "--obsidian-accent", 4.5],
    ["--obsidian-signal", "--obsidian-canvas", 4.5],
    ["--obsidian-signal", "--obsidian-surface", 4.5],
    ["--obsidian-ok", "--obsidian-canvas", 4.5],
    ["--obsidian-ok", "--obsidian-surface", 4.5],
    ["--obsidian-danger", "--obsidian-canvas", 4.5],
    ["--obsidian-danger", "--obsidian-surface", 4.5],
    ["--obsidian-border-strong", "--obsidian-canvas", 3.0],
    ["--obsidian-border-strong", "--obsidian-surface", 3.0],
    ["--obsidian-border-strong", "--obsidian-elevated", 3.0],
  ];

  const splitPairs = [
    ["--split-light-ink", "--split-light-bg", 7.0],
    ["--split-light-muted", "--split-light-bg", 4.5],
    ["--split-dark-ink", "--split-dark-bg", 7.0],
    ["--split-dark-muted", "--split-dark-bg", 4.5],
  ];

  test("Light theme meets WCAG 2.1 AA (>=4.5:1) & AAA (>=7:1 primary) across warm paper & soft-sand #EAE3D7 surfaces", () => {
    assert.equal(light["--surface"].toUpperCase(), "#EAE3D7", "Light --surface must be soft-sand #EAE3D7");
    for (const [fg, bg, minRatio] of pairs) {
      assert.ok(light[fg], `Light theme missing ${fg}`);
      assert.ok(light[bg], `Light theme missing ${bg}`);
      const ratio = contrastRatio(light[fg], light[bg]);
      assert.ok(
        ratio >= minRatio,
        `Light contrast fail: ${fg} (${light[fg]}) on ${bg} (${light[bg]}) = ${ratio.toFixed(2)}:1 < ${minRatio}:1`
      );
    }
    const sandAccentRatio = contrastRatio(light["--accent"], "#EAE3D7");
    assert.ok(
      sandAccentRatio >= 4.5,
      `Soft-sand #EAE3D7 accent contrast fail: ${light["--accent"]} = ${sandAccentRatio.toFixed(2)}:1 < 4.5:1`
    );
    const sandSubtleAccentRatio = contrastRatio(light["--accent"], light["--accent-subtle"]);
    assert.ok(
      sandSubtleAccentRatio >= 4.5,
      `Light --accent on --accent-subtle contrast fail: ${sandSubtleAccentRatio.toFixed(2)}:1 < 4.5:1`
    );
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

  test("Inverted obsidian showcase tokens (--obsidian-*) meet WCAG AA/AAA in both Light and Dark themes", () => {
    assert.match(tokensCss, /\[data-surface="obsidian"\]\s*\{[\s\S]*?--canvas:\s*var\(--obsidian-canvas\)/);
    for (const [themeLabel, palette] of [
      ["Light obsidian", light],
      ["Dark obsidian", darkResolved],
    ]) {
      for (const [fg, bg, minRatio] of obsidianPairs) {
        assert.ok(palette[fg], `${themeLabel} missing ${fg}`);
        assert.ok(palette[bg], `${themeLabel} missing ${bg}`);
        const ratio = contrastRatio(palette[fg], palette[bg]);
        assert.ok(
          ratio >= minRatio,
          `${themeLabel} contrast fail: ${fg} (${palette[fg]}) on ${bg} (${palette[bg]}) = ${ratio.toFixed(2)}:1 < ${minRatio}:1`
        );
      }
    }
  });

  test("Split-band surfaces and Cairo window overlay inks meet WCAG AA/AAA in Light and Dark themes", () => {
    for (const [themeLabel, palette] of [
      ["Light split-band", light],
      ["Dark split-band", darkResolved],
    ]) {
      for (const [fg, bg, minRatio] of splitPairs) {
        assert.ok(palette[fg], `${themeLabel} missing ${fg}`);
        assert.ok(palette[bg], `${themeLabel} missing ${bg}`);
        const ratio = contrastRatio(palette[fg], palette[bg]);
        assert.ok(
          ratio >= minRatio,
          `${themeLabel} contrast fail: ${fg} (${palette[fg]}) on ${bg} (${palette[bg]}) = ${ratio.toFixed(2)}:1 < ${minRatio}:1`
        );
      }
    }

    assert.ok(light["--window-ink"], "Missing --window-ink token");
    assert.ok(light["--window-kicker-ink"], "Missing --window-kicker-ink token");
    assert.match(tokensCss, /--window-scrim\s*:\s*linear-gradient\(/, "Missing --window-scrim gradient");
    assert.ok(
      contrastRatio(light["--window-ink"], light["--obsidian-canvas"]) >= 7.0,
      "Cairo window title ink must meet AAA >=7:1 over obsidian sill"
    );
    assert.ok(
      contrastRatio(light["--window-kicker-ink"], light["--obsidian-canvas"]) >= 7.0,
      "Cairo window kicker ink must meet AAA >=7:1 over obsidian sill"
    );
  });

  return results;
}
