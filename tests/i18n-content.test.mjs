import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

function flattenKeys(obj, prefix = "") {
  const out = {};
  for (const [key, value] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object") {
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

function assertSafeHttpsUrl(raw, label) {
  assert.equal(typeof raw, "string", `${label}: expected string URL`);
  const parsed = new URL(raw);
  assert.equal(parsed.protocol, "https:", `${label}: must use https:, got ${parsed.protocol}`);
}

export async function runI18nContentTests(repoRoot, distDir) {
  const tests = [];
  const add = (name, fn) => tests.push({ name, fn });

  add("All client, data, and build/preview/render scripts pass Node syntax verification", () => {
    const jsFiles = [
      ...fs.readdirSync(path.join(distDir, "scripts")).filter((f) => f.endsWith(".js")).map((f) => path.join(distDir, "scripts", f)),
      ...fs.readdirSync(path.join(distDir, "data")).filter((f) => f.endsWith(".js")).map((f) => path.join(distDir, "data", f)),
      ...fs.readdirSync(path.join(repoRoot, "scripts")).filter((f) => f.endsWith(".mjs")).map((f) => path.join(repoRoot, "scripts", f)),
    ];
    assert.ok(jsFiles.length >= 10, "Expected >= 10 JS/MJS modules");
    for (const file of jsFiles) {
      execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
    }
  });

  const i18nMod = await import(pathToFileURL(path.join(distDir, "data/i18n.js")).href);
  const dataMod = await import(pathToFileURL(path.join(distDir, "data/site-data.js")).href);
  const iconsMod = await import(pathToFileURL(path.join(distDir, "data/icons.js")).href);
  const sanitizeMod = await import(pathToFileURL(path.join(distDir, "scripts/sanitize.js")).href);

  add("Sanitization module enforces http(s) URL allowlist, HTML escaping, and Arabic BiDi isolation", () => {
    assert.equal(sanitizeMod.safeHttpUrl("https://github.com/byahmadammar"), "https://github.com/byahmadammar");
    assert.equal(sanitizeMod.safeHttpUrl("javascript:alert(1)"), null);
    assert.equal(sanitizeMod.safeHttpUrl("data:text/html,<script>"), null);
    assert.equal(sanitizeMod.escapeHtml('<a "x">'), "&lt;a &quot;x&quot;&gt;");

    const arPlain = sanitizeMod.isolateBidiPlainText("© 2026 أحمد عمار (@byahmadammar)", "ar");
    assert.ok(arPlain.includes("\u2066@byahmadammar\u2069"), "Arabic plain text must isolate @handle");

    const arHtml = sanitizeMod.renderBidiHtml("عبر --stdin وملف .prproj", "ar");
    assert.ok(arHtml.includes('<bdi dir="ltr">--stdin</bdi>'));
    assert.ok(arHtml.includes('<bdi dir="ltr">.prproj</bdi>'));

    // Trailing sentence punctuation (e.g. "RTL.") must stay outside <bdi dir="ltr"> and Unicode PDI.
    const rtlPeriodHtml = sanitizeMod.renderBidiHtml("ودعم اللغة العربية RTL.", "ar");
    assert.ok(
      rtlPeriodHtml.includes('<bdi dir="ltr">RTL</bdi>.'),
      `Expected trailing period outside <bdi>, got: ${rtlPeriodHtml}`
    );
    assert.equal(
      rtlPeriodHtml.includes('<bdi dir="ltr">RTL.</bdi>'),
      false,
      "Trailing period must not be swallowed inside <bdi dir=\"ltr\">"
    );

    const rtlPeriodPlain = sanitizeMod.isolateBidiPlainText("ودعم اللغة العربية RTL.", "ar");
    assert.ok(
      rtlPeriodPlain.includes("\u2066RTL\u2069."),
      `Expected trailing period outside PDI in plain text, got: ${rtlPeriodPlain}`
    );

    // Atomic compound tech tokens must receive class="bidi-token" so they never split across lines.
    const atomicHtml = sanitizeMod.renderBidiHtml("تشفير AES-256-GCM وملفات Static-CRT محمولة.", "ar");
    assert.ok(
      atomicHtml.includes('<bdi class="bidi-token" dir="ltr">AES-256-GCM</bdi>'),
      `Expected atomic .bidi-token for AES-256-GCM, got: ${atomicHtml}`
    );
    assert.ok(
      atomicHtml.includes('<bdi class="bidi-token" dir="ltr">Static-CRT</bdi>'),
      `Expected atomic .bidi-token for Static-CRT, got: ${atomicHtml}`
    );

    // R13-1 compound LTR technical tokens (WCAG AA+/AAA, 64-bit/32-bit, \r, .rnj v2, #![forbid(unsafe_code)], %2e%2e, data\config.json)
    const r13Html = sanitizeMod.renderBidiHtml(
      "تباين WCAG AA+/AAA لنظامي 64-bit و 32-bit وتحديثات \\r وسجلات .rnj v2 تحت #![forbid(unsafe_code)] ومسار (%2e%2e) وملف data\\config.json بنسبة 96.7%.",
      "ar"
    );
    assert.ok(
      r13Html.includes('<bdi dir="ltr">WCAG <span class="bidi-token">AA+/AAA</span></bdi>'),
      `Expected intact WCAG AA+/AAA token, got: ${r13Html}`
    );
    assert.ok(
      r13Html.includes('<bdi class="bidi-token" dir="ltr">64-bit</bdi>') &&
        r13Html.includes('<bdi class="bidi-token" dir="ltr">32-bit</bdi>'),
      `Expected intact 64-bit / 32-bit tokens, got: ${r13Html}`
    );
    assert.ok(
      r13Html.includes('<bdi class="bidi-token" dir="ltr">\\r</bdi>'),
      `Expected intact \\r token, got: ${r13Html}`
    );
    assert.ok(
      r13Html.includes('<bdi dir="ltr">.rnj</bdi> <bdi class="bidi-token" dir="ltr">v2</bdi>'),
      `Expected separate .rnj and v2 BiDi tokens, got: ${r13Html}`
    );
    assert.ok(
      r13Html.includes('<bdi class="bidi-token" dir="ltr">#![forbid(unsafe_code)]</bdi>'),
      `Expected atomic .bidi-token on #![forbid(unsafe_code)], got: ${r13Html}`
    );
    assert.ok(
      r13Html.includes('(<bdi class="bidi-token" dir="ltr">%2e%2e</bdi>)') &&
        r13Html.includes('<bdi class="bidi-token" dir="ltr">data\\config.json</bdi>') &&
        r13Html.includes('<bdi class="bidi-token" dir="ltr">96.7%</bdi>.'),
      `Expected intact %2e%2e, data\\config.json, and 96.7%, got: ${r13Html}`
    );

    // Ensure no Arabic i18n string leaks trailing sentence punctuation inside a <bdi> tag.
    const arFlatCheck = flattenKeys(i18nMod.TRANSLATIONS.ar);
    for (const [key, value] of Object.entries(arFlatCheck)) {
      const rendered = sanitizeMod.renderBidiHtml(value, "ar");
      assert.equal(
        /<bdi\b[^>]*>[^<]*[.,:;!?]<\/bdi>/.test(rendered),
        false,
        `ar.${key} leaked trailing punctuation inside <bdi>: ${rendered}`
      );
    }
  });

  add("i18n dictionary has 100% EN/AR key parity, WCAG 2.5.3 Label-in-Name, placeholder parity, and native Arabic", () => {
    const enFlat = flattenKeys(i18nMod.TRANSLATIONS.en);
    const arFlat = flattenKeys(i18nMod.TRANSLATIONS.ar);

    const enKeys = Object.keys(enFlat).sort();
    const arKeys = Object.keys(arFlat).sort();
    assert.deepEqual(arKeys, enKeys, "EN and AR translation key sets differ");

    // WCAG 2.5.3 Label in Name on language switcher
    assert.ok(
      i18nMod.TRANSLATIONS.en.controls.langAria.includes(i18nMod.TRANSLATIONS.en.controls.langLabel),
      "EN langAria must contain visible langLabel"
    );
    assert.ok(
      i18nMod.TRANSLATIONS.ar.controls.langAria.includes(i18nMod.TRANSLATIONS.ar.controls.langLabel),
      "AR langAria must contain visible langLabel"
    );

    const allowedLatinInAr = new Set([
      "controls.langLabel",
      "hero.ledgerCode",
      "projects.index",
      "projects.bentoIndex",
      "oss.index",
      "pillars.index",
      "error404.code",
    ]);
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

    const serializedI18n = JSON.stringify(i18nMod.TRANSLATIONS);
    const serializedData = JSON.stringify(dataMod);
    assert.equal(/hassn|hassan|أحمد حسن/i.test(serializedI18n), false, "i18n.js must not contain old misspelled name");
    assert.equal(/hassn|hassan|أحمد حسن/i.test(serializedData), false, "site-data.js must not contain old misspelled name");
    assert.ok(serializedI18n.includes("Ahmed Ammar"), "i18n.js must contain Ahmed Ammar");
    assert.ok(serializedI18n.includes("أحمد عمار"), "i18n.js must contain أحمد عمار");

    // Enforce high-school student persona in EN & AR and forbid CS/university student regressions
    assert.match(i18nMod.TRANSLATIONS.en.masthead.bio, /\bhigh[- ]school student\b/i, "EN masthead.bio must present Ahmed as a high-school student");
    assert.match(i18nMod.TRANSLATIONS.ar.masthead.bio, /طالب\s+(?:ثانوي|في المرحلة الثانوية)/, "AR masthead.bio must present Ahmed as طالب ثانوي");

    const personaAuditFiles = [
      ["i18n.js", serializedI18n],
      ["site-data.js", serializedData],
      ["site.config.json", fs.readFileSync(path.join(repoRoot, "site.config.json"), "utf8")],
      ["README.md", fs.readFileSync(path.join(repoRoot, "README.md"), "utf8")],
      ["src/index.html", fs.readFileSync(path.join(repoRoot, "src/index.html"), "utf8")],
    ];
    const forbiddenPersonaRe = /\b(?:computer science|cs student|aspiring|university|undergraduate)\b|علوم\s*حاسب|علوم\s*الحاسب|جامع[ةي]/i;
    for (const [label, text] of personaAuditFiles) {
      assert.equal(
        forbiddenPersonaRe.test(text),
        false,
        `${label} must not contain CS/university/aspiring student wording`
      );
    }
  });

  add("All 10 curated projects and ALL site-data external URLs are verified HTTPS with matching SVG marks", () => {
    assertSafeHttpsUrl(dataMod.SITE_PROFILE.githubUrl, "SITE_PROFILE.githubUrl");
    assertSafeHttpsUrl(dataMod.SITE_PROFILE.scoopBucketUrl, "SITE_PROFILE.scoopBucketUrl");
    assertSafeHttpsUrl(dataMod.SITE_PROFILE.xUrl, "SITE_PROFILE.xUrl");

    const requiredIds = [
      "aegisfiles",
      "buildreap",
      "clipaegis",
      "persistwatch",
      "netledger",
      "agentscrub",
      "installdiff",
      "projmedic",
      "scoop-bucket",
      "xps-command-center",
    ];
    const actualIds = dataMod.PROJECTS.map((p) => p.id);
    for (const id of requiredIds) {
      assert.ok(actualIds.includes(id), `Missing curated project: ${id}`);
      assert.ok(iconsMod.PROJECT_MARKS[id], `Missing SVG brand mark in icons.js for: ${id}`);
    }

    for (const project of dataMod.PROJECTS) {
      assert.ok(project.summary.en.length > 20, `${project.id}: missing EN summary`);
      assert.match(project.summary.ar, /[\u0600-\u06FF]/, `${project.id}: missing AR summary`);
      assert.ok(project.highlights.en.length >= 3, `${project.id}: expected >= 3 EN highlights`);
      assert.equal(project.highlights.ar.length, project.highlights.en.length);
      if (project.publiclyIndexed) {
        assertSafeHttpsUrl(project.repoUrl, `${project.id}.repoUrl`);
        if (project.releasesUrl) {
          assertSafeHttpsUrl(project.releasesUrl, `${project.id}.releasesUrl`);
        }
      } else {
        assert.equal(project.repoUrl, null, `${project.id}: private project must not fabricate a public repo URL`);
        assert.equal(project.releasesUrl, null);
      }
    }
  });

  add("Open-source contributions validate ALL URLs, separate shipped fixes/listings/open PRs, and credit RustyFiles visibly", () => {
    const rusty = dataMod.OSS_GROUPS.find((g) => g.repository === "gelenmedya/rustyfiles");
    assert.ok(rusty && rusty.entries.length === 3, "Expected 3 shipped rustyfiles bug fixes");
    assert.equal(rusty.statusType, "shipped");

    const listings = dataMod.OSS_GROUPS.find((g) => g.statusType === "listing");
    assert.ok(listings && listings.entries.length === 2, "Expected 2 separate merged directory listings");

    const openPrs = dataMod.OSS_GROUPS.find((g) => g.statusType === "open");
    assert.ok(openPrs && openPrs.entries.length === 3, "Expected 3 separate open upstream PRs");

    const aegis = dataMod.PROJECTS.find((p) => p.id === "aegisfiles");
    assert.ok(
      aegis && aegis.caseStudy?.contribution?.en.includes("rustyfiles") && aegis.summary.en.includes("rustyfiles"),
      "AegisFiles must visibly credit RustyFiles in its summary and case study"
    );

    for (const group of dataMod.OSS_GROUPS) {
      assertSafeHttpsUrl(group.repositoryUrl, `${group.id}.repositoryUrl`);
      for (const entry of group.entries) {
        assertSafeHttpsUrl(entry.prUrl, `${group.id}:${entry.prLabel}.prUrl`);
        if (entry.releaseUrl) {
          assertSafeHttpsUrl(entry.releaseUrl, `${group.id}:${entry.prLabel}.releaseUrl`);
        }
        assert.match(entry.desc.ar, /[\u0600-\u06FF]/);
        if (typeof entry.version === "object" && entry.version.isStatus) {
          assert.match(entry.version.ar, /[\u0600-\u06FF]/, `Status pill must be translated in AR: ${entry.version.en}`);
        }
      }
    }
  });

  const playgroundsMod = await import(pathToFileURL(path.join(distDir, "scripts/playgrounds.js")).href);

  add("Interactive playgrounds scrub logs accurately, honor stage toggles, and normalize Arabic queries", () => {
    const dockerRaw = [
      "\\x1b[36m#4 [stage-1 1/4]\\x1b[0m Pulling fs layer 14%",
      "\\x1b[36m#4 [stage-1 1/4]\\x1b[0m Pulling fs layer 82%",
      "\\x1b[36m#4 [stage-1 1/4]\\x1b[0m Pull complete",
      "GITHUB_TOKEN=ghp_DemoToken1234567890abcdefghijklmnop",
      "ERROR: build failed",
    ].join("\n");

    const scrubbed = playgroundsMod.runAgentScrubSample(dockerRaw, {
      redact: true,
      collapseProgress: true,
      dedupInfo: true,
    });
    assert.equal(scrubbed.secretsRedacted, 1, "Expected GitHub token redaction");
    assert.equal(scrubbed.outLines, 3, "Expected Docker layer progress frames to collapse into Pull complete");
    assert.ok(scrubbed.plainText.includes("[REDACTED:GITHUB_TOKEN]"));

    const unredacted = playgroundsMod.runAgentScrubSample(dockerRaw, {
      redact: false,
      collapseProgress: false,
      dedupInfo: false,
    });
    assert.equal(unredacted.secretsRedacted, 0, "Disabling redact toggle must skip secret masking");
    assert.equal(unredacted.outLines, 5, "Disabling collapseProgress must keep all progress lines");

    assert.equal(
      playgroundsMod.normalizeArabicSmart("أحمد_التقرير_النهائية"),
      playgroundsMod.normalizeArabicSmart("احمد_التقرير_النهائيه"),
      "Arabic smart normalization must unify hamza and ta marbuta"
    );

    // Ensure editorial story.js ships while removed decorative widget scripts stay absent in dist/
    const storyJsPath = path.join(distDir, "scripts/story.js");
    assert.equal(fs.existsSync(storyJsPath), true, "Editorial dist/scripts/story.js must be shipped");
    assert.ok(fs.statSync(storyJsPath).size > 0, "Editorial dist/scripts/story.js must be non-empty");
    assert.equal(
      fs.existsSync(path.join(distDir, "scripts/constellation.js")),
      false,
      "Dead constellation.js must not be shipped"
    );
    assert.equal(
      fs.existsSync(path.join(distDir, "scripts/hero-console.js")),
      false,
      "Removed hero-console.js must not be shipped"
    );
    assert.equal(
      fs.existsSync(path.join(distDir, "scripts/command-palette.js")),
      false,
      "Removed command-palette.js must not be shipped"
    );
    const tokensCss = fs.readFileSync(path.join(distDir, "styles/tokens.css"), "utf8");
    assert.equal(/pre-emit critique|Hallmark/i.test(tokensCss), false, "tokens.css must not contain generator meta-comments");
  });

  return tests;
}
