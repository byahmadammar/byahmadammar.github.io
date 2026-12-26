import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const CSS_FILES = ["tokens.css", "base.css", "layout.css", "components.css", "rtl.css"];

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

export async function runCssRtlTests(repoRoot, distDir) {
  const results = [];
  const test = (name, fn) => {
    fn();
    results.push({ name, passed: true });
  };

  const stylesDir = path.join(distDir, "styles");
  const contents = Object.fromEntries(
    CSS_FILES.map((file) => [file, fs.readFileSync(path.join(stylesDir, file), "utf8")])
  );
  const combinedClean = CSS_FILES.map((file) => stripComments(contents[file])).join("\n");

  test("All stylesheets use logical properties with zero physical directional leaks", () => {
    const forbiddenPhysical = [
      /\bmargin-(left|right)\s*:/gi,
      /\bpadding-(left|right)\s*:/gi,
      /\bborder-(left|right)(?:-(width|style|color))?\s*:/gi,
      /\btext-align\s*:\s*(left|right)\b/gi,
      /(?:^|[;{\s])(left|right)\s*:/gm,
    ];

    for (const file of CSS_FILES) {
      const clean = stripComments(contents[file]);
      for (const pattern of forbiddenPhysical) {
        const matches = clean.match(pattern);
        assert.equal(
          matches,
          null,
          `${file} contains forbidden physical directional property: ${matches?.join(", ")}`
        );
      }
    }
  });

  test("RTL stylesheet enforces zero letter-spacing on Arabic, Arabic line-height, BiDi isolation, and icon flipping", () => {
    const rtl = stripComments(contents["rtl.css"]);
    assert.match(rtl, /\[dir="rtl"\][\s\S]*?letter-spacing:\s*0\s*!important/, "RTL must zero letter-spacing");
    assert.match(rtl, /\[lang="ar"\][\s\S]*?letter-spacing:\s*0\s*!important/, "Inline [lang=ar] must zero letter-spacing");
    assert.match(rtl, /--font-arabic/, "RTL must route Arabic typography to --font-arabic");
    assert.match(rtl, /line-height:\s*1\.75/, "RTL must enforce comfortable Arabic 1.75 body line-height");
    assert.match(rtl, /direction:\s*ltr;[\s\S]*?unicode-bidi:\s*isolate;/, "RTL must isolate LTR code/tokens");
    assert.match(rtl, /\[dir="rtl"\]\s+\.icon-directional[\s\S]*?transform:\s*scaleX\(-1\)/, "RTL must mirror directional icons");
  });

  test("Accessibility CSS: focus-visible rings, reduced motion, hit targets, and forced colors", () => {
    const base = stripComments(contents["base.css"]);
    const tokens = stripComments(contents["tokens.css"]);
    assert.match(base, /:focus-visible\s*\{[\s\S]*?outline:/, "Missing :focus-visible outline rule");
    assert.match(base, /@media\s*\(prefers-reduced-motion:\s*reduce\)/, "Missing prefers-reduced-motion rule");
    assert.match(base, /@media\s*\(forced-colors:\s*active\)/, "Missing forced-colors support");
    assert.match(tokens, /--hit-target:\s*(?:44px|2\.75rem)/, "Minimum 44px (--hit-target) token missing");
  });

  test("Anti-slop design discipline: zero headline gradient text, zero purple/violet accents, all tokens defined", () => {
    assert.equal(
      combinedClean.match(/background-clip\s*:\s*text/gi),
      null,
      "Forbidden CSS gradient text clip found"
    );
    assert.equal(
      combinedClean.match(/#(8b5cf6|7c3aed|a855f7|9333ea|6d28d9|c084fc)/gi),
      null,
      "Forbidden purple/violet slop hex found"
    );

    const definedTokens = new Set();
    const defRegex = /(--[a-z0-9-]+)\s*:/gi;
    let m;
    while ((m = defRegex.exec(stripComments(contents["tokens.css"]))) !== null) {
      definedTokens.add(m[1]);
    }
    while ((m = defRegex.exec(stripComments(contents["rtl.css"]))) !== null) {
      definedTokens.add(m[1]);
    }

    const undefinedTokens = new Set();
    const useRegex = /var\(\s*(--[a-z0-9-]+)\s*(?:,[^)]+)?\)/gi;
    while ((m = useRegex.exec(combinedClean)) !== null) {
      if (!definedTokens.has(m[1])) {
        undefinedTokens.add(m[1]);
      }
    }
    assert.deepEqual([...undefinedTokens], [], `Undefined CSS custom properties: ${[...undefinedTokens].join(", ")}`);
  });

  return results;
}
