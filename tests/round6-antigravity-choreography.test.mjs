import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

function parseHex(hex) {
  const clean = String(hex).replace("#", "").trim();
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
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function extractHexTokens(css, blockHeaderRegex) {
  const match = css.match(blockHeaderRegex);
  assert.ok(match, `Missing CSS block matching ${blockHeaderRegex}`);
  const tokens = {};
  const re = /(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/gi;
  let m;
  while ((m = re.exec(match[1])) !== null) {
    tokens[m[1]] = m[2];
  }
  return tokens;
}

export async function runRound6AntigravityChoreographyTests(repoRoot, distDir) {
  const tests = [];
  const add = (name, fn) => tests.push({ name, fn });

  add("Arabic copy uses natural 'الكود' everywhere with zero 'شيفرة / الشيفرة' and zero ungrounded Cairo claims", async () => {
    const i18nMod = await import(pathToFileURL(path.join(distDir, "data/i18n.js")).href);
    const dataMod = await import(pathToFileURL(path.join(distDir, "data/site-data.js")).href);

    assert.equal(i18nMod.TRANSLATIONS.ar.projects.repoBtn, "الكود", "AR projects.repoBtn must be 'الكود'");
    assert.ok(
      i18nMod.TRANSLATIONS.ar.contact.title.includes("الكود"),
      `AR contact.title must use 'الكود', got "${i18nMod.TRANSLATIONS.ar.contact.title}"`
    );

    const combinedText = `${JSON.stringify(i18nMod.TRANSLATIONS)}\n${JSON.stringify(dataMod)}`;
    // Match شيفرة / الشيفرة / بشيفرة / شفرة / الشفرة while preserving مشفرة / تشفير (encrypted / encryption)
    const words = combinedText.split(/[\s"',.:;!?()[\]{}<>/\\]+/);
    const badWords = words.filter(
      (w) => /(?:شيفرة|شفرة|الشيفرة|الشفرة)/.test(w) && !/(?:مشفر|تشفير)/.test(w)
    );
    assert.deepEqual(badWords, [], `Forbidden stiff Arabic 'شيفرة' terms found: ${badWords.join(", ")}`);
    assert.equal(/\bcairo\b|القاهرة/i.test(combinedText), false, "Ungrounded Cairo city claim must not appear");
  });

  add("Light theme is the unconditional first-visit default across tokens.css, bootstrap.js, and theme.js", async () => {
    const tokensCss = fs.readFileSync(path.join(distDir, "styles/tokens.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const bootstrapJs = fs.readFileSync(path.join(distDir, "scripts/bootstrap.js"), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    const themeJs = fs.readFileSync(path.join(distDir, "scripts/theme.js"), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

    assert.match(indexHtml, /<html\b[^>]*\bdata-theme="light"/i, "index.html must boot with data-theme=\"light\"");
    assert.equal(
      /@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)/.test(tokensCss),
      false,
      "tokens.css must not auto-force dark theme via @media (prefers-color-scheme: dark)"
    );
    assert.equal(
      /prefers-color-scheme\s*:\s*dark/.test(bootstrapJs),
      false,
      "bootstrap.js must ignore OS prefers-color-scheme: dark on first visit"
    );

    // getCurrentTheme() in theme.js must not fall back to getSystemTheme() and initThemeControl must not subscribe to OS dark media changes
    const getCurrentBody = themeJs.match(/export\s+function\s+getCurrentTheme\s*\([^)]*\)\s*\{([\s\S]*?)\n\}/);
    assert.ok(getCurrentBody, "Missing getCurrentTheme() in theme.js");
    assert.equal(
      /getSystemTheme/.test(getCurrentBody[1]),
      false,
      "getCurrentTheme() must default to light rather than getSystemTheme()"
    );
    const themeMod = await import(pathToFileURL(path.join(distDir, "scripts/theme.js")).href);
    globalThis.document = { documentElement: { dataset: {} } };
    try {
      assert.equal(themeMod.getCurrentTheme(), "light", "First-visit getCurrentTheme() with empty storage must return 'light'");
    } finally {
      delete globalThis.document;
    }
  });

  add("Electric-blue curtain, color blocks, and Antigravity hero tiles meet WCAG AA/AAA contrast in Light & Dark", () => {
    const tokensCss = fs.readFileSync(path.join(distDir, "styles/tokens.css"), "utf8");
    const light = extractHexTokens(tokensCss, /:root,\s*\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/);
    const dark = {
      ...light,
      ...extractHexTokens(tokensCss, /\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/),
    };

    const colorBlockPairs = [
      ["--curtain-ink", "--curtain-bg", 7.0],
      ["--curtain-muted", "--curtain-bg", 4.5],
      ["--electric-ink", "--electric-bg", 7.0],
      ["--ag-chip-blue-ink", "--ag-chip-blue-bg", 4.5],
      ["--ink-primary", "--ag-tile-bg", 7.0],
    ];

    for (const [themeLabel, palette] of [
      ["Light", light],
      ["Dark", dark],
    ]) {
      for (const [fg, bg, minRatio] of colorBlockPairs) {
        assert.ok(palette[fg], `${themeLabel} missing ${fg}`);
        assert.ok(palette[bg], `${themeLabel} missing ${bg}`);
        const ratio = contrastRatio(palette[fg], palette[bg]);
        assert.ok(
          ratio >= minRatio,
          `${themeLabel} Round 6 contrast fail: ${fg} (${palette[fg]}) on ${bg} (${palette[bg]}) = ${ratio.toFixed(2)}:1 < ${minRatio}:1`
        );
      }
    }
  });

  add("Antigravity hero playground & kinetic choreography enforce reduced-motion, off-screen pause, keyboard controls, and strict CSP", () => {
    const mainJs = fs.readFileSync(path.join(distDir, "scripts/main.js"), "utf8");
    const agJs = fs.readFileSync(path.join(distDir, "scripts/antigravity.js"), "utf8");
    const baseCss = fs.readFileSync(path.join(distDir, "styles/base.css"), "utf8");
    const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

    assert.match(mainJs, /["']\.\/antigravity\.js["']/, "main.js must import ./antigravity.js");
    assert.match(agJs, /\(prefers-reduced-motion:\s*reduce\)/, "antigravity.js must honor prefers-reduced-motion: reduce");
    assert.match(agJs, /IntersectionObserver/, "antigravity.js must pause off-screen via IntersectionObserver");
    assert.match(agJs, /visibilitychange/, "antigravity.js must pause on hidden tab via visibilitychange");
    assert.match(agJs, /goToSlide/, "antigravity.js project plates must wire to goToSlide()");
    assert.equal(/\bstyle\s*=\s*["']/i.test(agJs), false, "antigravity.js must remain strict-CSP safe");

    assert.match(baseCss, /\/\*\s*===\s*antigravity playground\s*===\s*\*\//i, "base.css must delimit antigravity playground block");
    assert.match(indexHtml, /id="antigravity-stage"/, "index.html must include #antigravity-stage inside #masthead");
    assert.match(indexHtml, /id="kinetic-ribbon-work"/, "index.html must include #kinetic-ribbon-work");
    assert.match(indexHtml, /id="kinetic-ribbon-closing"/, "index.html must include #kinetic-ribbon-closing");
    assert.match(
      indexHtml,
      /<button\b[^>]*type="button"[^>]*id="footer-monogram"|id="footer-monogram"[^>]*type="button"/i,
      "index.html #footer-monogram must be an explicit type=\"button\""
    );
    assert.match(
      indexHtml,
      /<a\b[^>]*id="footer-rocket"[^>]*href="#top"|<a\b[^>]*href="#top"[^>]*id="footer-rocket"/i,
      "index.html #footer-rocket must link to #top"
    );
  });

  return tests;
}
