#!/usr/bin/env node
// Regenerates the @generated block of src/data/media.js from the encoded files in
// src/assets/screenshots/<repo>/ plus the originals in $MEDIA_SRC (default
// /home/antigravity/media-src-r13). Captions/alt text live OUTSIDE the generated block
// and are never touched here, so copy edits survive a re-run.
//
//   node scripts/media/manifest.mjs
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SHOTS = path.join(ROOT, "src/assets/screenshots");
const SRC = process.env.MEDIA_SRC || "/home/antigravity/media-src-r13";
const MEDIA_JS = path.join(ROOT, "src/data/media.js");

// Story order per project, and the upstream commit the originals were fetched from.
const ORDER = {
  aegisfiles: {
    commit: "40a28f256d337db1155b20f2ee6644270771b238",
    demo: "aegisfiles-demo.gif",
    shots: [
      "06_live_v132_workspace_dark_en.png",
      "07_live_v132_arabic_rtl_dark.png",
      "08_aegis_native_splash_v133.png",
      "05_real_archive_opened_dual_pane_dark.png",
      "03_live_ui_search_everything.png",
      "04_live_ui_search_native_fallback.png",
      "01_arabic_settings_multiline_cards.png",
    ],
  },
  buildreap: {
    commit: "1c6b106c248c23a49a8afe82c8012d1a956d970f",
    demo: null,
    shots: [
      "buildreap-gui-dark.png",
      "buildreap-gui-dashboard.png",
      "buildreap-gui-arabic.png",
      "buildreap-gui-ai-models.png",
      "buildreap-gui-dryrun-modal.png",
      "buildreap-tui.png",
      "buildreap-html-report-dark.png",
      "buildreap-html-report.png",
    ],
  },
  clipaegis: {
    commit: "8cc177ae353bd1808bc5de60f484ef1bda6cdcdd",
    demo: null,
    shots: [
      "07-vault-dark-mode.png",
      "01-vault-overview-en.png",
      "04-arabic-rtl-vault.png",
      "06-live-secret-blocked.png",
      "02-secret-firewall-redactor.png",
      "03-offline-ocr-vault.png",
      "05-quick-popup-incognito.png",
    ],
  },
  agentscrub: {
    commit: "3ae75804e3679d1d6ad17589a4a5b9e631998cf2",
    demo: null,
    shots: ["agentscrub-stats.png"],
  },
  projmedic: {
    commit: "ba005a7646da2c8e7bc5086bf59fef2bc483bd60",
    demo: null,
    shots: [
      "projmedic-gui-dark.png",
      "projmedic-gui-light.png",
      "projmedic-gui-arabic-rtl.png",
      "projmedic-html-report.png",
    ],
  },
  persistwatch: {
    commit: "34d44f9a69abf81e3a6efb04a1e890ba500316b3",
    demo: null,
    shots: [
      "persistwatch-tui.png",
      "persistwatch-html-dark.png",
      "persistwatch-html-light.png",
    ],
  },
  netledger: {
    commit: "6d3572cffcfc45f62ed63365853a9593fe8320d7",
    demo: null,
    shots: ["netledger-tui.png"],
  },
  installdiff: {
    commit: "77f54027a445d51a39b4424ec92124044f0de242",
    demo: null,
    shots: [
      "installdiff-cli.png",
      "installdiff-html-dark.png",
      "installdiff-html-light.png",
    ],
  },
};
const AGENTSCRUB_COMMIT = ORDER.agentscrub.commit;

const slug = (f) => path.basename(f, path.extname(f)).replace(/_/g, "-").toLowerCase();
const canonicalId = (repo, f) => {
  const s = slug(f);
  return s.startsWith(`${repo}-`) ? s : `${repo}-${s}`;
};
const probe = (file, entries) =>
  execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", entries, "-of", "json", file], {
    encoding: "utf8",
  });
const dims = (file) => {
  const s = JSON.parse(probe(file, "stream=width,height")).streams[0];
  return { width: s.width, height: s.height };
};
const bytes = (rel) => fs.statSync(path.join(ROOT, "src", rel)).size;

/** Dominant colour: most populated 4-bit-per-channel bin, averaged over its real pixels. */
function dominantColor(file) {
  const w = 192;
  const { width, height } = dims(file);
  const h = Math.max(1, Math.round((height / width) * w));
  const raw = execFileSync(
    "ffmpeg",
    ["-v", "error", "-i", file, "-frames:v", "1", "-vf", `scale=${w}:${h}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
    { maxBuffer: 64 * 1024 * 1024 }
  );
  const bins = new Map();
  for (let i = 0; i + 2 < raw.length; i += 3) {
    const key = ((raw[i] >> 4) << 8) | ((raw[i + 1] >> 4) << 4) | (raw[i + 2] >> 4);
    const b = bins.get(key) || [0, 0, 0, 0];
    b[0] += raw[i];
    b[1] += raw[i + 1];
    b[2] += raw[i + 2];
    b[3] += 1;
    bins.set(key, b);
  }
  const [r, g, bl, n] = [...bins.values()].sort((a, b) => b[3] - a[3])[0];
  return "#" + [r, g, bl].map((v) => Math.round(v / n).toString(16).padStart(2, "0")).join("");
}

function imageSet(repo, base) {
  const dir = path.join(SHOTS, repo);
  const re = new RegExp(`^${base}-(\\d+)\\.(avif|webp)$`);
  const found = {};
  for (const f of fs.readdirSync(dir)) {
    const m = f.match(re);
    if (!m) continue;
    const w = Number(m[1]);
    const rel = `assets/screenshots/${repo}/${f}`;
    const d = dims(path.join(dir, f));
    (found[m[2]] ||= []).push({ src: rel, w, h: d.height, bytes: bytes(rel) });
  }
  for (const k of Object.keys(found)) found[k].sort((a, b) => a.w - b.w);
  if (!found.avif?.length || !found.webp?.length) throw new Error(`missing derivatives for ${repo}/${base}`);
  return found;
}

const files = {};
for (const [repo, spec] of Object.entries(ORDER)) {
  const raw = (f) => `https://raw.githubusercontent.com/byahmadammar/${repo}/${spec.commit}/docs/screenshots/${f}`;
  let demo = null;
  if (spec.demo) {
    const demoSrc = path.join(SRC, repo, spec.demo);
    const demoBase = slug(spec.demo);
    const d = dims(demoSrc);
    const dur = Number(JSON.parse(probe(path.join(SHOTS, repo, `${demoBase}.mp4`), "format=duration")).format?.duration ?? 0);
    const mp4 = `assets/screenshots/${repo}/${demoBase}.mp4`;
    const webm = `assets/screenshots/${repo}/${demoBase}.webm`;
    demo = {
      id: `${repo}-demo`,
      kind: "video",
      width: d.width,
      height: d.height,
      duration: Math.round(dur * 10) / 10,
      bg: dominantColor(demoSrc),
      mp4: { src: mp4, bytes: bytes(mp4) },
      webm: { src: webm, bytes: bytes(webm) },
      poster: imageSet(repo, `${demoBase}-poster`),
      original: raw(spec.demo),
    };
  }
  const shots = spec.shots.map((f) => {
    const p = path.join(SRC, repo, f);
    const i = dims(p);
    const s = slug(f);
    const isTallReport = i.height > i.width && s.includes("html");
    return {
      id: canonicalId(repo, f),
      kind: "image",
      width: i.width,
      height: i.height,
      ...(isTallReport ? { tall: true } : {}),
      bg: dominantColor(p),
      ...imageSet(repo, s),
      original: raw(f),
    };
  });
  files[repo] = { demo, shots };
}

// ---- AgentScrub transcript: lifted verbatim from the README, never retyped ----
const readme = fs.readFileSync(path.join(SRC, "agentscrub-README.md"), "utf8");
const block = (after) => {
  const start = readme.indexOf(after);
  if (start < 0) throw new Error(`README marker not found: ${after}`);
  const open = readme.indexOf("```text\n", start) + "```text\n".length;
  return readme.slice(open, readme.indexOf("\n```", open));
};
const line = (prefix) => {
  const l = readme.split("\n").find((x) => x.startsWith(prefix));
  if (!l) throw new Error(`README line not found: ${prefix}`);
  return l.trim();
};
const bash = (heading) => {
  const start = readme.indexOf(heading);
  if (start < 0) throw new Error(`README heading not found: ${heading}`);
  const open = readme.indexOf("```bash\n", start) + "```bash\n".length;
  return readme.slice(open, readme.indexOf("\n```", open));
};
const stderrHeadingPrefix = readme.includes("**Aegis Native report printed to")
  ? "**Aegis Native report printed to"
  : "**Report printed to stderr";

const transcript = {
  id: "agentscrub-transcript",
  kind: "transcript",
  source: {
    repo: "byahmadammar/agentscrub",
    commit: AGENTSCRUB_COMMIT,
    url: `https://github.com/byahmadammar/agentscrub/blob/${AGENTSCRUB_COMMIT}/README.md#real-world-example--aegis-native-terminal-report`,
  },
  command: "agentscrub --stats --summary-footer",
  context: {
    en: line("Piping a noisy 248-line build log"),
    ar: line("عند تمرير سجل بناء صاخب"),
  },
  stdoutLabel: line("**Scrubbed stdout").replace(/\*\*/g, "").replace(/:$/, ""),
  stdout: block("**Scrubbed stdout"),
  stderrLabel: line(stderrHeadingPrefix).replace(/\*\*/g, "").replace(/`/g, "").replace(/:$/, ""),
  stderr: block(stderrHeadingPrefix),
  audit: readme.includes("**Aligned `agentscrub audit` report")
    ? block("**Aligned `agentscrub audit` report")
    : undefined,
  examples: [
    { title: "Pipe any noisy command directly", commands: bash("#### 1. Pipe any noisy command directly") },
    { title: "Wrap a command cross-platform (`exec`) — preserves exit code!", commands: bash("#### 2. Wrap a command cross-platform") },
    { title: "Audit logs for leaked secrets in CI (`audit`)", commands: bash("#### 4. Audit logs for leaked secrets") },
  ],
};

const generated =
  "// @generated:start (scripts/media/manifest.mjs — do not hand-edit inside this block)\n" +
  `export const MEDIA_FILES = ${JSON.stringify(files, null, 2)};\n\n` +
  `export const AGENTSCRUB_TRANSCRIPT = ${JSON.stringify(transcript, null, 2)};\n` +
  "// @generated:end";

const current = fs.readFileSync(MEDIA_JS, "utf8");
const next = current.replace(/\/\/ @generated:start[\s\S]*?\/\/ @generated:end/, generated);
if (next === current && !current.includes(generated)) throw new Error("generated markers not found in media.js");
fs.writeFileSync(MEDIA_JS, next);
const totalItems = Object.values(files).reduce((n, p) => n + p.shots.length + (p.demo ? 1 : 0), 0);
console.log(`media.js updated: ${totalItems} items across ${Object.keys(files).length} projects + transcript`);
