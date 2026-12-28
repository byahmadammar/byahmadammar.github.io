#!/usr/bin/env node
/**
 * Zero-dependency automated test runner for byahmadammar.github.io.
 * Always rebuilds dist/ fresh (preventing stale-artifact false positives) and
 * executes every individual test with isolated pass/fail accounting.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSite } from "../scripts/build.mjs";
import { runBuildDomainTests } from "./build-domain.test.mjs";
import { runPreviewServerTests } from "./preview-server.test.mjs";
import { runHtmlValidationTests } from "./html-validate.test.mjs";
import { runCssRtlTests } from "./css-rtl.test.mjs";
import { runI18nContentTests } from "./i18n-content.test.mjs";
import { runLinksAssetsTests } from "./links-assets.test.mjs";
import { runA11yContrastTests } from "./a11y-contrast.test.mjs";
import { runRound5BrandMotionTests } from "./round5-brand-motion.test.mjs";
import { runRound6AntigravityChoreographyTests } from "./round6-antigravity-choreography.test.mjs";
import { runRound10ProjectPagesTests } from "./round10-project-pages.test.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const distDir = path.join(repoRoot, "dist");

if (!process.argv.includes("--skip-build")) {
  buildSite({ repoRoot, outDir: distDir, quiet: true });
}

const suites = [
  ["Build, Workflow & Security Fuzzing", runBuildDomainTests],
  ["Preview Server Security & Routing", runPreviewServerTests],
  ["HTML Semantics, CSP, SEO & JSON-LD", runHtmlValidationTests],
  ["CSS Logical Properties, RTL & Anti-Slop", runCssRtlTests],
  ["JS Syntax, Sanitization, i18n Parity & Grounded Data", runI18nContentTests],
  ["Internal Links, Assets, SVG Security & OG PNG", runLinksAssetsTests],
  ["WCAG 2.1 Contrast Ratios (Light & Dark)", runA11yContrastTests],
  ["Round 5 Brand Faithfulness, Pointer Halo Gates & Halo Contrast", runRound5BrandMotionTests],
  ["Round 6 Luminous Light Default, Arabic Copy, Antigravity Physics & Kinetic Choreography", runRound6AntigravityChoreographyTests],
  ["Round 10 Dedicated Project Pages, 1200x630 Share Cards, Sitemap & Bidirectional Links", runRound10ProjectPagesTests],
];

let totalPassed = 0;
let totalFailed = 0;

for (const [suiteName, runner] of suites) {
  console.log(`\n=== ${suiteName} ===`);
  let entries;
  try {
    entries = await runner(repoRoot, distDir);
  } catch (err) {
    totalFailed += 1;
    console.error(`  [FAIL] Suite setup error: ${err instanceof Error ? err.message : String(err)}`);
    continue;
  }

  for (const item of entries) {
    if (typeof item.fn === "function") {
      try {
        await item.fn();
        totalPassed += 1;
        console.log(`  [PASS] ${item.name}`);
      } catch (err) {
        totalFailed += 1;
        console.error(`  [FAIL] ${item.name}: ${err instanceof Error ? err.message : String(err)}`);
      }
    } else if (item.passed) {
      totalPassed += 1;
      console.log(`  [PASS] ${item.name}`);
    } else {
      totalFailed += 1;
      console.error(`  [FAIL] ${item.name}`);
    }
  }
}

console.log(`\nSummary: ${totalPassed} passed, ${totalFailed} failed`);
if (totalFailed > 0) {
  process.exit(1);
}
