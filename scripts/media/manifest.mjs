#!/usr/bin/env node
// Regenerates the @generated block of src/data/media.js from the encoded files in
// src/assets/screenshots/<repo>/ plus the originals in $MEDIA_SRC (default
// /home/antigravity/media-src). Captions/alt text live OUTSIDE the generated block
// and are never touched here, so copy edits survive a re-run.
//
//   node scripts/media/manifest.mjs
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SHOTS = path.join(ROOT, "src/assets/screenshots");
const SRC = process.env.MEDIA_SRC || "/home/antigravity/media-src";
const MEDIA_JS = path.join(ROOT, "src/data/media.js");

// Story order per project, and the upstream commit the originals were fetched from.
const ORDER = {
  aegisfiles: {
    commit: "a13570fa28957679b086c62253dfbaa1b6ed5ba6",
    demo: "aegisfiles-demo.gif",
    shots: [
      "06_live_v132_workspace_dark_en.png",
      "07_live_v132_arabic_rtl_dark.png",
      "03_live_ui_search_everything.png",
      "04_live_ui_search_native_fallback.png",
      "05_real_archive_opened_dual_pane_dark.png",
      "01_arabic_settings_multiline_cards.png",
    ],
  },
  buildreap: {
    commit: "72e7190d3b97f57b8b5ae808027057f82ae631be",
    demo: "buildreap-demo.gif",
    shots: [
      "buildreap-gui-dashboard.png",
      "buildreap-gui-biggest-wins.png",
      "buildreap-gui-ai-models.png",
      "buildreap-gui-dryrun-modal.png",
      "buildreap-gui-arabic.png",
      "buildreap-tui.png",
    ],
  },
  clipaegis: {
    commit: "ac16994ae180ed04d20e855972c163ed1a719406",
    demo: "clipaegis-demo.gif",
    shots: [
      "01-vault-overview-en.png",
      "06-live-secret-blocked.png",
      "02-secret-firewall-redactor.png",
      "03-offline-ocr-vault.png",
      "04-arabic-rtl-vault.png",
      "05-quick-popup-incognito.png",
    ],
  },
};
const AGENTSCRUB_COMMIT = "b3962289e9a2e74db41f9f7860e8ac721d19e7b1";

const slug = (f) => path.basename(f, path.extname(f)).replace(/_/g, "-").toLowerCase();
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

function imageSet(repo, base, intrinsic) {
  const dir = path.join(SHOTS, repo);
  const re = new RegExp(`^${base}-(\\d+)\\.(avif|webp)$`);
  const found = {};
  for (const f of fs.readdirSync(dir)) {
    const m = f.match(re);
    if (!m) continue;
    const w = Number(m[1]);
    const rel = `assets/screenshots/${repo}/${f}`;
    (found[m[2]] ||= []).push({ src: rel, w, h: Math.round((intrinsic.height / intrinsic.width) * w), bytes: bytes(rel) });
  }
  for (const k of Object.keys(found)) found[k].sort((a, b) => a.w - b.w);
  if (!found.avif?.length || !found.webp?.length) throw new Error(`missing derivatives for ${repo}/${base}`);
  return found;
}

const files = {};
for (const [repo, spec] of Object.entries(ORDER)) {
  const raw = (f) => `https://raw.githubusercontent.com/byahmadammar/${repo}/${spec.commit}/docs/screenshots/${f}`;
  const demoSrc = path.join(SRC, repo, spec.demo);
  const demoBase = slug(spec.demo);
  const d = dims(demoSrc);
  const dur = Number(JSON.parse(probe(path.join(SHOTS, repo, `${demoBase}.mp4`), "format=duration")).format?.duration ?? 0);
  const mp4 = `assets/screenshots/${repo}/${demoBase}.mp4`;
  const webm = `assets/screenshots/${repo}/${demoBase}.webm`;
  const demo = {
    id: `${repo}-demo`,
    kind: "video",
    width: d.width,
    height: d.height,
    duration: Math.round(dur * 10) / 10,
    bg: dominantColor(demoSrc),
    mp4: { src: mp4, bytes: bytes(mp4) },
    webm: { src: webm, bytes: bytes(webm) },
    poster: imageSet(repo, `${demoBase}-poster`, d),
    original: raw(spec.demo),
  };
  const shots = spec.shots.map((f) => {
    const p = path.join(SRC, repo, f);
    const i = dims(p);
    return {
      id: `${repo}-${slug(f)}`,
      kind: "image",
      width: i.width,
      height: i.height,
      bg: dominantColor(p),
      ...imageSet(repo, slug(f), i),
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
  const open = readme.indexOf("```bash\n", start) + "```bash\n".length;
  return readme.slice(open, readme.indexOf("\n```", open));
};
const transcript = {
  id: "agentscrub-transcript",
  kind: "transcript",
  source: {
    repo: "byahmadammar/agentscrub",
    commit: AGENTSCRUB_COMMIT,
    url: `https://github.com/byahmadammar/agentscrub/blob/${AGENTSCRUB_COMMIT}/README.md#real-world-example`,
  },
  command: "agentscrub --stats --summary-footer",
  context: {
    en: line("Piping a noisy 248-line build log"),
    ar: line("عند تمرير سجل بناء صاخب"),
  },
  stdoutLabel: line("**Scrubbed stdout").replace(/\*\*/g, "").replace(/:$/, ""),
  stdout: block("**Scrubbed stdout"),
  stderrLabel: line("**Report printed to stderr").replace(/\*\*/g, "").replace(/:$/, ""),
  stderr: block("**Report printed to stderr"),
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
console.log(`media.js updated: ${Object.values(files).reduce((n, p) => n + p.shots.length + 1, 0)} items + transcript`);
