import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

function flattenKeys(obj, prefix = "") {
  const out = {};
  for (const [key, value] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(out, flattenKeys(value, nextKey));
    } else {
      out[nextKey] = value;
    }
  }
  return out;
}

function extractPlaceholders(str) {
  return [...new Set((String(str).match(/\{[a-zA-Z0-9_]+\}/g) || []).sort())];
}

export async function runI18nContentTests(repoRoot, distDir) {
  const results = [];
  const test = async (name, fn) => {
    await fn();
    results.push({ name, passed: true });
  };

  await test("All JavaScript modules pass Node syntax verification", async () => {
    const dirs = [path.join(distDir, "scripts"), path.join(distDir, "data")];
    for (const dir of dirs) {
      const files = fs.readdirSync(dir).filter((f) => f.endsWith(".js"));
      assert.ok(files.length > 0, `Expected JS modules in ${dir}`);
      for (const file of files) {
        execFileSync(process.execPath, ["--check", path.join(dir, file)], { stdio: "pipe" });
      }
    }
  });

  const i18nMod = await import(pathToFileURL(path.join(distDir, "data/i18n.js")).href);
  const dataMod = await import(pathToFileURL(path.join(distDir, "data/site-data.js")).href);
  const iconsMod = await import(pathToFileURL(path.join(distDir, "data/icons.js")).href);

  await test("i18n dictionary has 100% EN/AR key parity, placeholder parity, and native Arabic script", async () => {
    const enFlat = flattenKeys(i18nMod.TRANSLATIONS.en);
    const arFlat = flattenKeys(i18nMod.TRANSLATIONS.ar);

    const enKeys = Object.keys(enFlat).sort();
    const arKeys = Object.keys(arFlat).sort();
    assert.deepEqual(arKeys, enKeys, "EN and AR translation key sets differ");

    const allowedLatinInAr = new Set(["controls.langLabel", "hero.ledgerCode", "projects.index", "oss.index", "pillars.index", "error404.code"]);
    for (const key of enKeys) {
      assert.equal(typeof enFlat[key], "string", `en.${key} must be string`);
      assert.equal(typeof arFlat[key], "string", `ar.${key} must be string`);
      assert.ok(enFlat[key].trim().length > 0, `en.${key} is empty`);
      assert.ok(arFlat[key].trim().length > 0, `ar.${key} is empty`);

      assert.deepEqual(
        extractPlaceholders(arFlat[key]),
        extractPlaceholders(enFlat[key]),
        `Placeholder mismatch on ${key}`
      );

      if (!allowedLatinInAr.has(key)) {
        assert.match(arFlat[key], /[\u0600-\u06FF]/, `ar.${key} must contain Arabic text: "${arFlat[key]}"`);
      }
    }
  });

  await test("All 6 featured projects exist with bilingual copy, grounded URLs, and matching SVG marks", async () => {
    const requiredIds = [
      "aegisfiles",
      "buildreap",
      "clipaegis",
      "persistwatch",
      "projmedic",
      "xps-command-center",
    ];
    const actualIds = dataMod.PROJECTS.map((p) => p.id);
    for (const id of requiredIds) {
      assert.ok(actualIds.includes(id), `Missing featured project: ${id}`);
      assert.ok(iconsMod.PROJECT_MARKS[id], `Missing SVG brand mark in icons.js for: ${id}`);
    }

    for (const project of dataMod.PROJECTS) {
      assert.ok(project.summary.en.length > 20, `${project.id}: missing EN summary`);
      assert.match(project.summary.ar, /[\u0600-\u06FF]/, `${project.id}: missing AR summary`);
      assert.ok(project.highlights.en.length >= 3, `${project.id}: expected >= 3 EN highlights`);
      assert.equal(
        project.highlights.ar.length,
        project.highlights.en.length,
        `${project.id}: EN/AR highlights length mismatch`
      );
      if (project.publiclyIndexed) {
        assert.match(project.repoUrl || "", /^https:\/\/github\.com\/byahmadammar\//, `${project.id}: invalid public repo URL`);
      } else {
        assert.equal(project.repoUrl, null, `${project.id}: private project must not fabricate a public repo URL`);
      }
    }
  });

  await test("Open-source contributions include verified gelenmedya/rustyfiles merged PRs", async () => {
    const rusty = dataMod.OSS_GROUPS.find((g) => g.repository === "gelenmedya/rustyfiles");
    assert.ok(rusty, "Missing gelenmedya/rustyfiles OSS group");
    assert.ok(rusty.entries.length >= 3, "Expected 3 merged rustyfiles PRs");
    for (const entry of rusty.entries) {
      assert.match(entry.prUrl, /^https:\/\/github\.com\/gelenmedya\/rustyfiles\/pull\/\d+$/);
      assert.match(entry.desc.ar, /[\u0600-\u06FF]/);
    }
  });

  return results;
}
