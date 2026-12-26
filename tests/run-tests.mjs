#!/usr/bin/env node
/**
 * Zero-dependency automated test runner for byahmadammar.github.io.
 * Executes build/domain scaling, HTML/SEO, CSS/RTL/anti-slop, JS/i18n parity,
 * links/assets/SVG/PNG, and WCAG 2.1 contrast verification suites.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSite } from "../scripts/build.mjs";
import { runBuildDomainTests } from "./build-domain.test.mjs";
import { runHtmlValidationTests } from "./html-validate.test.mjs";
import { runCssRtlTests } from "./css-rtl.test.mjs";
import { runI18nContentTests } from "./i18n-content.test.mjs";
import { runLinksAssetsTests } from "./links-assets.test.mjs";
import { runA11yContrastTests } from "./a11y-contrast.test.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const distDir = path.join(repoRoot, "dist");

if (!fs.existsSync(path.join(distDir, "index.html"))) {
  buildSite({ repoRoot, outDir: distDir, quiet: true });
}

const suites = [
  ["Build & Custom-Domain Scaling", runBuildDomainTests],
  ["HTML Semantics, SEO & JSON-LD", runHtmlValidationTests],
  ["CSS Logical Properties, RTL & Anti-Slop", runCssRtlTests],
  ["JS Syntax, i18n Parity & Grounded Data", runI18nContentTests],
  ["Internal Links, Assets, SVGs & OG PNG", runLinksAssetsTests],
  ["WCAG 2.1 Contrast Ratios (Light & Dark)", runA11yContrastTests],
];

let totalPassed = 0;
let totalFailed = 0;

for (const [suiteName, runner] of suites) {
  console.log(`\n=== ${suiteName} ===`);
  try {
    const results = await runner(repoRoot, distDir);
    for (const item of results) {
      totalPassed += 1;
      console.log(`  [PASS] ${item.name}`);
    }
  } catch (err) {
    totalFailed += 1;
    console.error(`  [FAIL] ${suiteName}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

console.log(`\nSummary: ${totalPassed} passed, ${totalFailed} failed`);
if (totalFailed > 0) {
  process.exit(1);
}
