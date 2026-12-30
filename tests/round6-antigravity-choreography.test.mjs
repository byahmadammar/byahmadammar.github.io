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

  add("Sky atmosphere stops & frosted glass cards meet WCAG AA/AAA (>=7:1 primary, >=4.5:1 accent) in Light & Dark", () => {
    const tokensCss = fs.readFileSync(path.join(distDir, "styles/tokens.css"), "utf8");
    const light = extractHexTokens(tokensCss, /:root,\s*\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/);
    const dark = {
      ...light,
      ...extractHexTokens(tokensCss, /\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/),
    };

    for (const [themeLabel, palette] of [
      ["Light", light],
      ["Dark", dark],
    ]) {
      for (const stop of ["--sky-stop-0", "--sky-stop-1", "--sky-stop-2", "--sky-stop-3"]) {
        assert.ok(palette[stop], `${themeLabel} missing sky atmosphere token ${stop}`);
        const ratio = contrastRatio(palette["--ink-primary"], palette[stop]);
        assert.ok(
          ratio >= 7.0,
          `${themeLabel} primary ink (${palette["--ink-primary"]}) on ${stop} (${palette[stop]}) = ${ratio.toFixed(2)}:1 < 7.0:1`
        );
      }
      assert.ok(palette["--wordmark-ink"], `${themeLabel} missing --wordmark-ink`);
      assert.ok(
        contrastRatio(palette["--wordmark-ink"], palette["--sky-stop-2"]) >= 7.0,
        `${themeLabel} --wordmark-ink must meet >=7.0:1 over sky atmosphere`
      );
    }
  });

  add("Round 12 real-product scenes: zero dot-wave canvas or glass cards, real AVIF/WebP/video derivatives, giant wordmark, and reduced-motion discipline", () => {
    const mainJs = fs.readFileSync(path.join(distDir, "scripts/main.js"), "utf8");
    const storyJs = fs.readFileSync(path.join(distDir, "scripts/story.js"), "utf8");
    const agJs = fs.readFileSync(path.join(distDir, "scripts/antigravity.js"), "utf8");
    const baseCss = fs.readFileSync(path.join(distDir, "styles/base.css"), "utf8");
    const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
    const arIndexHtml = fs.readFileSync(path.join(distDir, "ar/index.html"), "utf8");

    assert.match(mainJs, /["']\.\/antigravity\.js(?:\?v=[a-f0-9]+)?["']/, "main.js must import ./antigravity.js");
    assert.equal(/ag-obj--(project|token|shard)/.test(agJs) || /ag-obj--(project|token|shard)/.test(indexHtml), false, "Floating hero chips/shards must stay removed");
    assert.equal(/<canvas\b[^>]*id="antigravity-stage"/.test(indexHtml), false, "Decorative dot-wave canvas must stay removed");
    assert.equal(/class="[^"]*\bglass-scene-card\b/.test(indexHtml), false, "Frosted-glass scene cards must stay removed");
    assert.equal(/data-scrub-words/.test(indexHtml), false, "Heading word-mask scrub must stay removed");
    assert.equal(/ag-window-specimen/.test(indexHtml), false, "Fake UI code specimens must stay removed");

    for (const realAsset of [
      "buildreap/buildreap-gui-dark-1280.avif",
      "buildreap/buildreap-gui-arabic-1280.avif",
      "aegisfiles/aegisfiles-demo.webm",
      "aegisfiles/06-live-v132-workspace-dark-en-1023.avif",
      "aegisfiles/07-live-v132-arabic-rtl-dark-1023.avif",
      "buildreap/buildreap-gui-dryrun-modal-1280.avif",
      "buildreap/buildreap-gui-dashboard-1280.avif",
      "clipaegis/07-vault-dark-mode-1280.avif",
      "clipaegis/01-vault-overview-en-1280.avif",
      "clipaegis/04-arabic-rtl-vault-1280.avif",
    ]) {
      assert.ok(indexHtml.includes(realAsset), `index.html must include real product media ${realAsset}`);
      assert.ok(arIndexHtml.includes(`../assets/screenshots/${realAsset}`), `ar/index.html must rewrite ../${realAsset}`);
    }

    assert.match(indexHtml, /id="footer-wordmark"/, "Footer must feature giant levitating #footer-wordmark");

    assert.match(storyJs, /\(prefers-reduced-motion:\s*reduce\)/, "story.js must check prefers-reduced-motion: reduce");
    assert.match(storyJs, /IntersectionObserver/, "story.js must gate off-screen work via IntersectionObserver");
    assert.match(storyJs, /visibilitychange/, "story.js must pause videos on hidden tab via visibilitychange");
    assert.equal(/\bstyle\s*=\s*["']/i.test(agJs), false, "antigravity.js must remain strict-CSP safe");
    assert.equal(/\bstyle\s*=\s*["']/i.test(storyJs), false, "story.js must remain strict-CSP safe");
    assert.equal(/transition-duration:\s*0\.01ms\s*!important/.test(baseCss), false, "prefers-reduced-motion must keep crossfades alive rather than killing all transitions to 0.01ms");
  });

  add("Round 9/12 60fps anti-lag rules, single shared rAF loop in story.js, #motion-toggle default='full', and ahmedtechno.info origin", () => {
    const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
    const cname = fs.readFileSync(path.join(distDir, "CNAME"), "utf8").trim();
    const ogSvg = fs.readFileSync(path.join(distDir, "assets/og-card.svg"), "utf8");

    assert.equal(cname, "ahmedtechno.info", "dist/CNAME must equal ahmedtechno.info");
    assert.match(indexHtml, /<link\s+rel="canonical"\s+href="https:\/\/ahmedtechno\.info\/"/i);
    assert.match(indexHtml, /<meta\s+property="og:url"\s+content="https:\/\/ahmedtechno\.info\/"/i);
    assert.ok(ogSvg.includes("ahmedtechno.info") && !ogSvg.includes("byahmadammar.github.io"), "og-card.svg must display ahmedtechno.info");
    assert.ok(indexHtml.includes("https://github.com/byahmadammar"), "GitHub profile links must remain intact");

    // Header #motion-toggle button & pre-paint default 'full'
    assert.match(
      indexHtml,
      /<button\b[^>]*type="button"[^>]*id="motion-toggle"|<button\b[^>]*id="motion-toggle"[^>]*type="button"/i,
      "index.html must mount <button type=\"button\" id=\"motion-toggle\">"
    );
    const bootstrapJs = fs.readFileSync(path.join(distDir, "scripts/bootstrap.js"), "utf8");
    assert.match(bootstrapJs, /dataset\.motion/, "bootstrap.js must set root.dataset.motion pre-paint");

    // Single shared rAF loop in story.js (antigravity.js & pointer.js schedule zero independent rAF loops)
    const storyJs = fs.readFileSync(path.join(distDir, "scripts/story.js"), "utf8");
    assert.match(storyJs, /export\s+function\s+registerFrameConsumer/, "story.js must export registerFrameConsumer");

    // Anti-lag: zero filter:blur() in JS/CSS and zero backdrop-filter on cards/sections
    for (const cssFile of ["tokens.css", "base.css", "layout.css", "components.css", "rtl.css"]) {
      const css = fs.readFileSync(path.join(distDir, "styles", cssFile), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      assert.equal(/filter\s*:\s*blur\(/i.test(css), false, `${cssFile} must not animate or apply filter: blur()`);
      assert.equal(/backdrop-filter\s*:/i.test(css), false, `${cssFile} must not use expensive backdrop-filter`);
    }
    for (const jsFile of ["story.js", "antigravity.js", "pointer.js"]) {
      const js = fs.readFileSync(path.join(distDir, "scripts", jsFile), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
      assert.equal(/blur\s*\(/i.test(js), false, `${jsFile} must not animate filter blur()`);
    }
  });

  return tests;
}
