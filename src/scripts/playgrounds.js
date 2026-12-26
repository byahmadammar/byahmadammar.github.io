/**
 * Inspectable Engineering Artifacts & Clearly Labeled Sample Simulations
 * 1. AgentScrub: Sourced README before/after log (248 -> 15 lines) + optional JS sample simulator
 * 2. BuildReap: Versioned v1.1.0 GUI/TUI static screenshots (full-size lightbox) + sample plan simulator
 * 3. AegisFiles: Versioned v1.3.2 Arabic RTL / Win11 static screenshots (full-size lightbox) + sample search/journal
 *
 * Focus guarantee: Every interactive button/control retains keyboard focus after state updates
 * (never dropping focus to document.body on Enter or Space).
 */

import { escapeHtml } from "./sanitize.js";

function restoreFocus(root, selector) {
  if (!root || !selector) return;
  const target = root.querySelector(selector);
  if (target && !target.disabled && typeof target.focus === "function") {
    target.focus({ preventScroll: true });
  }
}

/* ==========================================================================
   1. AgentScrub — Sourced README Example + Sample JS Simulator
   ========================================================================== */
const SOURCED_AGENTSCRUB_BEFORE = [
  "Input (248 raw lines · 21,524 bytes · ~9,908 tokens):",
  "  - 100 inline \\r progress frames & 604 ANSI escape codes",
  "  - 40 Braille spinner frames",
  "  - 200 timestamped INFO worker lines",
  "  - 1 OpenAI API key + 1 PostgreSQL URL with password",
  "  - 1 Rust compiler diagnostic (error[E0382])",
].join("\n");

const SOURCED_AGENTSCRUB_STDOUT = [
  "Downloading registry index [==========] 100%",
  "⠏ Building workspace (7.8s)",
  "2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms",
  "  ... [195 similar lines collapsed]",
  "2026-12-25T10:03:17Z INFO worker=197 compiled crate unit in 57ms",
  "2026-12-25T10:03:20Z INFO worker=200 compiled crate unit in 10ms",
  "OPENAI_API_KEY=[REDACTED:OPENAI_KEY]",
  "DATABASE_URL=postgres://admin:[REDACTED:URL_CREDENTIALS]@db.internal:5432/prod",
  "error[E0382]: borrow of moved value: `payload`",
  "  --> src/worker.rs:42:18",
  "   |     send(payload); // value used here after move",
  "[AgentScrub: 248 -> 15 lines | ~9,908 -> ~290 tokens (-97.1%) | 2 secret(s) redacted]",
];

const SOURCED_AGENTSCRUB_STDERR = [
  "AgentScrub Report",
  "  Lines:   248 -> 15 (-233, 94.0%)",
  "  Bytes:   21,524 -> 701 (-20,823, 96.7%)",
  "  Tokens~: 9,908 -> 290 (-9,618, 97.1%)",
  "  Stages:  ANSI=604 | Progress=139 | Dedup=194 | ErrorCtx=10",
  "  Secrets: 2 redacted (OPENAI_KEY=1, URL_CREDENTIALS=1)",
].join("\n");

const SCRUB_PRESETS = {
  cargo: {
    label: "Cargo + Secrets",
    raw: [
      "\\x1b[32mDownloading\\x1b[0m crates.io index [==>       ] 24%",
      "\\x1b[32mDownloading\\x1b[0m crates.io index [======>   ] 68%",
      "\\x1b[32mDownloading\\x1b[0m crates.io index [==========] 100%",
      "⠋ Building workspace (1.1s)",
      "⠙ Building workspace (2.4s)",
      "⠹ Building workspace (3.9s)",
      "2026-12-26T08:01:01Z INFO worker=1 compiled crate core in 14ms",
      "2026-12-26T08:01:02Z INFO worker=2 compiled crate ipc in 18ms",
      "2026-12-26T08:01:03Z INFO worker=3 compiled crate crypto in 22ms",
      "2026-12-26T08:01:04Z INFO worker=4 compiled crate parser in 15ms",
      "2026-12-26T08:01:05Z INFO worker=5 compiled crate ui in 31ms",
      "2026-12-26T08:01:06Z INFO worker=6 compiled crate cli in 12ms",
      "OPENAI_API_KEY=sk-demo-9f8e7d6c5b4a3210fedcba987654",
      "DATABASE_URL=postgres://admin:demo_pw_2026@db.internal:5432/prod",
      "NOTIFY_EMAIL=ops-demo@example.com",
      "error[E0382]: borrow of moved value: `payload`",
      "  --> src/worker.rs:42:18",
      "   |     send(payload); // value used here after move",
    ].join("\n"),
  },
  docker: {
    label: "Docker + Tokens",
    raw: [
      "\\x1b[36m#4 [stage-1 1/4]\\x1b[0m Pulling fs layer 14%",
      "\\x1b[36m#4 [stage-1 1/4]\\x1b[0m Pulling fs layer 82%",
      "\\x1b[36m#4 [stage-1 1/4]\\x1b[0m Pull complete",
      "2026-12-26T08:04:10Z INFO layer=a12 verified digest",
      "2026-12-26T08:04:11Z INFO layer=b34 verified digest",
      "2026-12-26T08:04:12Z INFO layer=c56 verified digest",
      "2026-12-26T08:04:13Z INFO layer=d78 verified digest",
      "GITHUB_TOKEN=ghp_DemoToken1234567890abcdefghijklmnop",
      "AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE",
      "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkZW1vIn0.sigdemo123",
      'ERROR: failed to solve: process "/bin/sh -c cargo test" exited with code 101',
    ].join("\n"),
  },
  pytest: {
    label: "Pytest + Trace",
    raw: [
      "collecting ... 12 items",
      "collecting ... 48 items",
      "2026-12-26T08:10:01Z INFO test_auth passed in 9ms",
      "2026-12-26T08:10:02Z INFO test_cache passed in 11ms",
      "2026-12-26T08:10:03Z INFO test_sync passed in 8ms",
      "2026-12-26T08:10:04Z INFO test_hash passed in 10ms",
      "2026-12-26T08:10:05Z INFO test_rtl passed in 12ms",
      "PAYMENT_API_KEY=sk-demo-99887766554433221100",
      "ALERT_TO=security@example.org",
      "FAILED tests/test_parser.py::test_toml_trailing_comment",
      "AssertionError: expected key 'version', got comment '# pinned'",
    ].join("\n"),
  },
};

function runAgentScrubSample(rawText) {
  const inputLines = String(rawText || "").split(/\r?\n/);
  const ansiRe = /(?:\x1b|\\x1b)\[[0-9;]*[A-Za-z]/g;
  const spinnerRe = /^[⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏]\s+/;
  const progressRe = /\[\s*[=>#\-]+\s*\]\s*\d+%/;
  const infoBurstRe = /^\d{4}-\d{2}-\d{2}T\S+\s+INFO\s+/;

  let secretsRedacted = 0;
  const redactLine = (line) => {
    let out = line;
    const rules = [
      { re: /\bsk-(?:proj-|demo-|test-|live-)?[A-Za-z0-9_-]{16,}\b/g, tag: "[REDACTED:API_KEY]" },
      { re: /\bgh[pousr]_[A-Za-z0-9]{16,}\b/g, tag: "[REDACTED:GITHUB_TOKEN]" },
      { re: /\bAKIA[0-9A-Z]{16}\b/g, tag: "[REDACTED:AWS_KEY]" },
      { re: /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{4,}\b/g, tag: "[REDACTED:JWT]" },
      { re: /(postgres|mysql|redis|mongodb):\/\/([^:\s]+):([^@\s]+)@/gi, tag: "$1://$2:[REDACTED:URL_CREDENTIALS]@" },
      { re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, tag: "[REDACTED:EMAIL]" },
    ];
    for (const r of rules) {
      out = out.replace(r.re, (...args) => {
        secretsRedacted += 1;
        if (r.tag.includes("$1")) {
          return `${args[1]}://${args[2]}:[REDACTED:URL_CREDENTIALS]@`;
        }
        return r.tag;
      });
    }
    return out;
  };

  const outLines = [];
  let infoBuffer = [];
  let spinnerCount = 0;
  let lastProgressLine = null;

  const flushInfo = () => {
    if (infoBuffer.length === 0) return;
    if (infoBuffer.length <= 2) {
      outLines.push(...infoBuffer);
    } else {
      outLines.push(infoBuffer[0]);
      outLines.push(`  ... [${infoBuffer.length - 2} similar INFO lines collapsed]`);
      outLines.push(infoBuffer[infoBuffer.length - 1]);
    }
    infoBuffer = [];
  };

  const flushProgress = () => {
    if (lastProgressLine) {
      outLines.push(lastProgressLine);
      lastProgressLine = null;
    }
  };

  for (const rawLine of inputLines) {
    const clean = rawLine.replace(ansiRe, "").replace(/\r/g, "");
    if (!clean.trim()) continue;

    if (spinnerRe.test(clean)) {
      spinnerCount += 1;
      continue;
    }
    if (spinnerCount > 0) {
      outLines.push(`  ... [${spinnerCount} spinner frames collapsed]`);
      spinnerCount = 0;
    }

    if (progressRe.test(clean) && !clean.includes("100%")) {
      lastProgressLine = clean;
      continue;
    }
    if (clean.includes("100%") || clean.includes("Pull complete")) {
      lastProgressLine = null;
      flushInfo();
      outLines.push(redactLine(clean));
      continue;
    }

    if (infoBurstRe.test(clean)) {
      flushProgress();
      infoBuffer.push(redactLine(clean));
      continue;
    }

    flushProgress();
    flushInfo();
    outLines.push(redactLine(clean));
  }

  if (spinnerCount > 0) outLines.push(`  ... [${spinnerCount} spinner frames collapsed]`);
  flushProgress();
  flushInfo();

  const rawTokens = Math.max(1, Math.round(rawText.length / 3.4));
  const outText = outLines.join("\n");
  const outTokens = Math.max(1, Math.round(outText.length / 3.8));
  const pctSaved = Math.max(0, Math.round((1 - outTokens / rawTokens) * 100));

  return {
    inLines: inputLines.filter((l) => l.trim()).length,
    outLines: outLines.length,
    rawTokens,
    outTokens,
    pctSaved,
    secretsRedacted,
    lines: outLines,
    plainText: outText,
  };
}

function renderScrubFormatted(lines) {
  return lines
    .map((line) => {
      let html = escapeHtml(line);
      html = html.replace(/\[REDACTED:[A-Z_]+\]/g, (m) => `<span class="tok-redacted">${m}</span>`);
      if (line.includes("collapsed]") || line.startsWith("[AgentScrub:")) {
        return `<span class="tok-collapsed">${html}</span>`;
      }
      if (/^(error\[|ERROR:|FAILED|AssertionError)/i.test(line.trim())) {
        return `<span class="tok-error">${html}</span>`;
      }
      return html;
    })
    .join("\n");
}

export function mountAgentScrubArtifact(stageEl, { getStrings, onCopyText }) {
  if (!stageEl) return;
  let mode = "sourced"; // sourced | sample
  let activePreset = "cargo";
  let currentRaw = SCRUB_PRESETS.cargo.raw;
  let lastResult = runAgentScrubSample(currentRaw);

  const render = (focusSelector = null) => {
    const t = getStrings().artifacts.agentscrub;

    let bodyHtml = "";
    if (mode === "sourced") {
      bodyHtml = `
        <p class="artifact-caption">${escapeHtml(t.sourcedCaption)}</p>
        <div class="sourced-log-grid">
          <div class="scrub-pane">
            <div class="scrub-pane-head">
              <span>${escapeHtml(t.beforeHeading)}</span>
              <span>~9,908 tok</span>
            </div>
            <pre class="scrub-pre scrub-pre--compact">${escapeHtml(SOURCED_AGENTSCRUB_BEFORE)}</pre>
          </div>
          <div class="scrub-pane">
            <div class="scrub-pane-head">
              <span>${escapeHtml(t.stderrHeading)}</span>
              <span>-97.1%</span>
            </div>
            <pre class="scrub-pre scrub-pre--compact">${escapeHtml(SOURCED_AGENTSCRUB_STDERR)}</pre>
          </div>
        </div>
        <div class="scrub-pane">
          <div class="scrub-pane-head">
            <span>${escapeHtml(t.afterHeading)}</span>
            <span>~290 tok</span>
          </div>
          <pre class="scrub-pre">${renderScrubFormatted(SOURCED_AGENTSCRUB_STDOUT)}</pre>
        </div>
      `;
    } else {
      const presetButtons = Object.entries(SCRUB_PRESETS)
        .map(
          ([key, item]) => `
            <button
              type="button"
              class="stage-tab${key === activePreset ? " is-active" : ""}"
              data-scrub-preset="${key}"
              aria-pressed="${key === activePreset ? "true" : "false"}"
            >
              ${escapeHtml(item.label)}
            </button>
          `
        )
        .join("");

      bodyHtml = `
        <p class="sample-disclaimer">${escapeHtml(t.sampleNote)}</p>
        <div class="scrub-toolbar">
          <div class="stage-tabs" role="group" aria-label="Sample input presets">${presetButtons}</div>
          <div class="scrub-controls">
            <button type="button" class="scrub-action-btn" id="scrub-run-btn">
              ${escapeHtml(t.runBtn)}
            </button>
            <button type="button" class="stage-tab" id="scrub-copy-btn">
              ${escapeHtml(t.copyBtn)}
            </button>
          </div>
        </div>

        <div class="scrub-metrics">
          <div class="scrub-metric-box">
            <span class="scrub-metric-label">${escapeHtml(t.metricLines)}</span>
            <span class="scrub-metric-val" id="scrub-lines-metric">${lastResult.inLines} → ${lastResult.outLines}</span>
          </div>
          <div class="scrub-metric-box">
            <span class="scrub-metric-label">${escapeHtml(t.metricTokens)}</span>
            <span class="scrub-metric-val" id="scrub-tokens-metric">-${lastResult.pctSaved}% (~${lastResult.outTokens})</span>
          </div>
          <div class="scrub-metric-box">
            <span class="scrub-metric-label">${escapeHtml(t.metricSecrets)}</span>
            <span class="scrub-metric-val" id="scrub-secrets-metric">${lastResult.secretsRedacted}</span>
          </div>
        </div>

        <div class="scrub-panes">
          <div class="scrub-pane">
            <div class="scrub-pane-head">
              <label for="scrub-input">${escapeHtml(t.inputLabel)}</label>
              <span>~${lastResult.rawTokens} tok</span>
            </div>
            <textarea id="scrub-input" class="scrub-textarea" spellcheck="false"></textarea>
          </div>
          <div class="scrub-pane">
            <div class="scrub-pane-head">
              <span>${escapeHtml(t.outputLabel)}</span>
              <span>~${lastResult.outTokens} tok</span>
            </div>
            <pre id="scrub-output" class="scrub-pre">${renderScrubFormatted(lastResult.lines)}</pre>
          </div>
        </div>
      `;
    }

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">agentscrub --stats --summary-footer</span>
        <div class="stage-tabs" role="group" aria-label="AgentScrub evidence mode">
          <button
            type="button"
            class="stage-tab${mode === "sourced" ? " is-active" : ""}"
            data-scrub-mode="sourced"
            aria-pressed="${mode === "sourced" ? "true" : "false"}"
          >
            ${escapeHtml(t.tabSourced)}
          </button>
          <button
            type="button"
            class="stage-tab${mode === "sample" ? " is-active" : ""}"
            data-scrub-mode="sample"
            aria-pressed="${mode === "sample" ? "true" : "false"}"
          >
            ${escapeHtml(t.tabSample)}
          </button>
        </div>
      </div>
      <div class="stage-body">${bodyHtml}</div>
    `;

    stageEl.querySelectorAll("[data-scrub-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-scrub-mode") || "sourced";
        if (nextMode !== mode) {
          mode = nextMode;
          render(`[data-scrub-mode="${nextMode}"]`);
        }
      });
    });

    const textarea = stageEl.querySelector("#scrub-input");
    if (textarea) {
      textarea.value = currentRaw;
      textarea.addEventListener("input", () => {
        currentRaw = textarea.value;
      });
    }

    stageEl.querySelectorAll("[data-scrub-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-scrub-preset");
        if (key && SCRUB_PRESETS[key]) {
          activePreset = key;
          currentRaw = SCRUB_PRESETS[key].raw;
          lastResult = runAgentScrubSample(currentRaw);
          render(`[data-scrub-preset="${key}"]`);
        }
      });
    });

    const runBtn = stageEl.querySelector("#scrub-run-btn");
    if (runBtn) {
      runBtn.addEventListener("click", () => {
        if (textarea) currentRaw = textarea.value;
        lastResult = runAgentScrubSample(currentRaw);
        render("#scrub-run-btn");
      });
    }

    const copyBtn = stageEl.querySelector("#scrub-copy-btn");
    if (copyBtn && onCopyText) {
      copyBtn.addEventListener("click", () => onCopyText(lastResult.plainText, copyBtn));
    }

    restoreFocus(stageEl, focusSelector);
  };

  stageEl.__setArtifactMode = (nextMode, focusTarget = null) => {
    mode = nextMode;
    render(focusTarget || `[data-scrub-mode="${nextMode}"]`);
  };

  render();
}

/* ==========================================================================
   2. BuildReap — Versioned Static Screenshots + Sample Plan Simulator
   ========================================================================== */
const REAP_ITEMS = [
  { id: "hf-llama", eco: "HuggingFace", path: "ai-models/huggingface/Llama-3.3-70B-Instruct", mb: 640, stale: "74d stale", shielded: false, selected: true },
  { id: "rust-target", eco: "Rust", path: "aurora-engine/target", mb: 512, stale: "68d stale", shielded: false, selected: true },
  { id: "lm-gguf", eco: "LM Studio", path: "lmstudio/DeepSeek-R1-14B-GGUF", mb: 384, stale: "63d stale", shielded: false, selected: true },
  { id: "next-cache", eco: "Next.js", path: "nexus-web/.next", mb: 160, stale: "45d stale", shielded: false, selected: false },
  { id: "dirty-git", eco: "Rust", path: "active-service/target", mb: 128, stale: "Dirty Git Tree", shielded: true, shieldReason: "Sample rule: Active-Project Shield blocks dirty Git repositories.", selected: false },
  { id: "open-venv", eco: "Python", path: "ml-pipeline/.venv", mb: 192, stale: "Open Win32 Handle", shielded: true, shieldReason: "Sample rule: Active-Project Shield blocks paths with active process handles.", selected: false },
];

async function computeSha256Hex(payload) {
  try {
    if (window.crypto && window.crypto.subtle) {
      const bytes = new TextEncoder().encode(payload);
      const digest = await window.crypto.subtle.digest("SHA-256", bytes);
      return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
  } catch {
    // Fallback deterministic 64-hex hash if crypto.subtle is unavailable
  }
  let h1 = 0x811c9dc5;
  let h2 = 0x1000193;
  for (let i = 0; i < payload.length; i += 1) {
    h1 = Math.imul(h1 ^ payload.charCodeAt(i), 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (payload.charCodeAt(i) + i), 0x01000193) >>> 0;
  }
  return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`.repeat(4);
}

export function mountBuildReapArtifact(stageEl, { getStrings, onOpenLightbox }) {
  if (!stageEl) return;
  let mode = "gui"; // gui | tui | sample
  const state = REAP_ITEMS.map((item) => ({ ...item }));
  let shieldNotice = "";
  let planDigest = null;
  let planChosenCount = 0;
  let planTotalGiB = "0.00";

  const totalMaxMb = state.filter((i) => !i.shielded).reduce((acc, i) => acc + i.mb, 0);

  const render = (focusSelector = null) => {
    const strings = getStrings();
    const t = strings.artifacts.buildreap;
    const p = strings.projects;
    const selectedItems = state.filter((i) => i.selected && !i.shielded);
    const selectedMb = selectedItems.reduce((acc, i) => acc + i.mb, 0);
    const selectedGiB = (selectedMb / 1024).toFixed(2);
    const pct = totalMaxMb > 0 ? Math.round((selectedMb / totalMaxMb) * 100) : 0;

    let bodyHtml = "";
    if (mode === "gui" || mode === "tui") {
      const isGui = mode === "gui";
      const src = isGui
        ? "./assets/screenshots/buildreap-dashboard.webp"
        : "./assets/screenshots/buildreap-tui.webp";
      const alt = isGui
        ? "BuildReap v1.1.0 desktop egui GUI showing NTFS disk accounting"
        : "BuildReap v1.1.0 ratatui terminal user interface";
      const caption = isGui ? t.guiCaption : t.tuiCaption;
      const w = isGui ? 1120 : 992;
      const h = isGui ? 700 : 574;

      bodyHtml = `
        <figure class="artifact-figure">
          <button
            type="button"
            class="screenshot-trigger"
            id="buildreap-img-trigger"
            data-lightbox-src="${src}"
            data-lightbox-alt="${escapeHtml(alt)}"
            data-lightbox-caption="${escapeHtml(caption)}"
            aria-label="${escapeHtml(p.openFullSize)} — ${escapeHtml(alt)}"
          >
            <img src="${src}" alt="${escapeHtml(alt)}" width="${w}" height="${h}" loading="lazy">
          </button>
          <figcaption class="artifact-figcaption">
            <span>${escapeHtml(caption)}</span>
            <button
              type="button"
              class="btn btn--secondary btn--sm screenshot-expand-btn"
              id="buildreap-fullsize-btn"
              data-lightbox-src="${src}"
              data-lightbox-alt="${escapeHtml(alt)}"
              data-lightbox-caption="${escapeHtml(caption)}"
            >
              ${escapeHtml(p.openFullSize)}
            </button>
          </figcaption>
        </figure>
      `;
    } else {
      const planLine = planDigest
        ? `${t.planReadyPrefix} ${planDigest.slice(0, 32)}… | ${planChosenCount} ${t.targetsUnit} | ${planTotalGiB} GiB`
        : t.planIdle;

      bodyHtml = `
        <p class="sample-disclaimer">${escapeHtml(t.sampleNote)}</p>
        <div class="reap-bar-wrap">
          <div class="reap-bar-top">
            <span>${escapeHtml(t.selectedLabel)}: <strong id="reap-selected-gb">${selectedGiB} GiB</strong> (${selectedItems.length} ${escapeHtml(t.targetsUnit)})</span>
          </div>
          <div class="reap-bar-track">
            <div class="reap-bar-fill" id="reap-bar-fill"></div>
          </div>
        </div>

        <div class="reap-items" id="reap-items">
          ${state
            .map((item) => {
              const cls = item.shielded
                ? "reap-row is-shielded"
                : item.selected
                  ? "reap-row is-selected"
                  : "reap-row";
              const icon = item.shielded ? "!" : item.selected ? "✓" : "";
              const badge = item.shielded
                ? `<span class="reap-shield-tag">${escapeHtml(t.shieldedTag)} · ${escapeHtml(item.stale)}</span>`
                : `<span class="reap-size">${item.mb} MiB</span>`;
              return `
                <button
                  type="button"
                  class="${cls}"
                  data-reap-id="${item.id}"
                  aria-pressed="${item.selected ? "true" : "false"}"
                >
                  <span class="reap-row-left">
                    <span class="reap-check" aria-hidden="true">${icon}</span>
                    <span>
                      <span class="reap-path">${escapeHtml(item.path)}</span>
                      <span class="reap-sub">${escapeHtml(item.eco)} · ${escapeHtml(item.stale)}</span>
                    </span>
                  </span>
                  ${badge}
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="scrub-controls">
          <button type="button" class="scrub-action-btn" id="reap-plan-btn">
            ${escapeHtml(t.generateBtn)}
          </button>
        </div>

        <div class="reap-plan-box" id="reap-plan-output">
          ${shieldNotice ? `<div class="tok-error">${escapeHtml(shieldNotice)}</div>` : ""}
          <div>${escapeHtml(planLine)}</div>
        </div>
      `;
    }

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">buildreap v1.1.0 · NTFS accounting</span>
        <div class="stage-tabs" role="group" aria-label="BuildReap evidence mode">
          <button type="button" class="stage-tab${mode === "gui" ? " is-active" : ""}" data-reap-mode="gui" aria-pressed="${mode === "gui" ? "true" : "false"}">${escapeHtml(t.tabGui)}</button>
          <button type="button" class="stage-tab${mode === "tui" ? " is-active" : ""}" data-reap-mode="tui" aria-pressed="${mode === "tui" ? "true" : "false"}">${escapeHtml(t.tabTui)}</button>
          <button type="button" class="stage-tab${mode === "sample" ? " is-active" : ""}" data-reap-mode="sample" aria-pressed="${mode === "sample" ? "true" : "false"}">${escapeHtml(t.tabSample)}</button>
        </div>
      </div>
      <div class="stage-body">${bodyHtml}</div>
    `;

    const fillEl = stageEl.querySelector("#reap-bar-fill");
    if (fillEl) fillEl.style.inlineSize = `${pct}%`;

    stageEl.querySelectorAll("[data-reap-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-reap-mode") || "gui";
        if (nextMode !== mode) {
          mode = nextMode;
          render(`[data-reap-mode="${nextMode}"]`);
        }
      });
    });

    stageEl.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (onOpenLightbox) {
          onOpenLightbox(
            {
              src: btn.getAttribute("data-lightbox-src"),
              alt: btn.getAttribute("data-lightbox-alt"),
              caption: btn.getAttribute("data-lightbox-caption"),
            },
            btn
          );
        }
      });
    });

    stageEl.querySelectorAll("[data-reap-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-reap-id");
        const item = state.find((x) => x.id === id);
        if (!item) return;
        if (item.shielded) {
          shieldNotice = item.shieldReason;
        } else {
          shieldNotice = "";
          item.selected = !item.selected;
        }
        render(`[data-reap-id="${id}"]`);
      });
    });

    const planBtn = stageEl.querySelector("#reap-plan-btn");
    if (planBtn) {
      planBtn.addEventListener("click", async () => {
        const chosen = state.filter((i) => i.selected && !i.shielded);
        const totalMb = chosen.reduce((acc, i) => acc + i.mb, 0);
        const manifest = chosen.map((i) => `${i.path}:${i.mb}MiB`).join("|") || "EMPTY_PLAN";
        planDigest = await computeSha256Hex(manifest);
        planChosenCount = chosen.length;
        planTotalGiB = (totalMb / 1024).toFixed(2);
        shieldNotice = "";
        render("#reap-plan-btn");
      });
    }

    restoreFocus(stageEl, focusSelector);
  };

  stageEl.__setArtifactMode = (nextMode, focusTarget = null) => {
    mode = nextMode;
    render(focusTarget || `[data-reap-mode="${nextMode}"]`);
  };

  render();
}

/* ==========================================================================
   3. AegisFiles — Versioned Arabic RTL / Win11 Screenshots + Sample Search
   ========================================================================== */
const INITIAL_AEGIS_FILES = [
  { id: "f1", name: "أحمد_تقرير_الأمان_2026.txt", size: "59 B", kind: "Arabic · UTF-8", hash: "sha256:9d4a…" },
  { id: "f2", name: "تقارير_المشروع_النهائية.md", size: "4.2 KB", kind: "Arabic · RTL", hash: "sha256:41bc…" },
  { id: "f3", name: "release-v1.3.2-portable.zip.sha256", size: "106 B", kind: "SHA-256 Sidecar", hash: "verified" },
  { id: "f4", name: "Cargo.toml", size: "1.8 KB", kind: "Rust Manifest", hash: "sha256:e812…" },
  { id: "f5", name: "Launch_AegisFiles_Portable.cmd", size: "412 B", kind: "Portable Launcher", hash: "0 reg writes" },
];

function normalizeArabicSmart(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

export function mountAegisFilesArtifact(stageEl, { getStrings, onOpenLightbox }) {
  if (!stageEl) return;
  let mode = "rtl"; // rtl | win11 | sample
  let query = "";
  let files = INITIAL_AEGIS_FILES.map((f) => ({ ...f }));
  let undoStack = [];
  let journalState = "idle"; // idle | renamed | undone

  const render = (focusSelector = null, cursorPos = null) => {
    const strings = getStrings();
    const t = strings.artifacts.aegisfiles;
    const p = strings.projects;

    const normQ = normalizeArabicSmart(query.trim());
    const matches = normQ
      ? files.filter(
          (f) =>
            normalizeArabicSmart(f.name).includes(normQ) ||
            normalizeArabicSmart(f.kind).includes(normQ)
        )
      : files;

    const journalText =
      journalState === "renamed"
        ? t.journalRenamed
        : journalState === "undone"
          ? t.journalUndone
          : t.journalIdle;

    let bodyHtml = "";
    if (mode === "rtl" || mode === "win11") {
      const isRtl = mode === "rtl";
      const src = isRtl
        ? "./assets/screenshots/aegisfiles-rtl.webp"
        : "./assets/screenshots/aegisfiles-workspace.webp";
      const alt = isRtl
        ? "AegisFiles v1.3.2 native Arabic RTL layout on Windows 11"
        : "AegisFiles v1.3.2 dark workspace on Windows 11";
      const caption = isRtl ? t.rtlCaption : t.win11Caption;

      bodyHtml = `
        <figure class="artifact-figure">
          <button
            type="button"
            class="screenshot-trigger"
            id="aegis-img-trigger"
            data-lightbox-src="${src}"
            data-lightbox-alt="${escapeHtml(alt)}"
            data-lightbox-caption="${escapeHtml(caption)}"
            aria-label="${escapeHtml(p.openFullSize)} — ${escapeHtml(alt)}"
          >
            <img src="${src}" alt="${escapeHtml(alt)}" width="1023" height="607" loading="lazy">
          </button>
          <figcaption class="artifact-figcaption">
            <span>${escapeHtml(caption)}</span>
            <button
              type="button"
              class="btn btn--secondary btn--sm screenshot-expand-btn"
              id="aegis-fullsize-btn"
              data-lightbox-src="${src}"
              data-lightbox-alt="${escapeHtml(alt)}"
              data-lightbox-caption="${escapeHtml(caption)}"
            >
              ${escapeHtml(p.openFullSize)}
            </button>
          </figcaption>
        </figure>
      `;
    } else {
      bodyHtml = `
        <p class="sample-disclaimer">${escapeHtml(t.sampleNote)}</p>
        <div class="aegis-search-row">
          <input
            type="text"
            id="aegis-search-input"
            class="aegis-search-input"
            placeholder="${escapeHtml(t.searchPlaceholder)}"
            aria-label="${escapeHtml(t.searchAria)}"
            autocomplete="off"
          >
          <span class="aegis-latency" id="aegis-latency">${matches.length}/${files.length}</span>
        </div>

        <div class="stage-tabs" role="group" aria-label="Sample search queries">
          <button type="button" class="stage-tab" data-aegis-q="احمد">احمد → أحمد</button>
          <button type="button" class="stage-tab" data-aegis-q="sha256">sha256</button>
          <button type="button" class="stage-tab" data-aegis-q="تقارير">تقارير</button>
          <button type="button" class="stage-tab" data-aegis-q="">${escapeHtml(t.allBtn)}</button>
        </div>

        <div class="aegis-file-list" id="aegis-file-list">
          ${
            matches.length === 0
              ? `<div class="aegis-file-row"><span class="aegis-file-meta">${escapeHtml(t.noMatches)} "${escapeHtml(query)}".</span></div>`
              : matches
                  .map(
                    (f) => `
                      <div class="aegis-file-row">
                        <span class="aegis-file-name" dir="auto">${escapeHtml(f.name)}</span>
                        <span class="aegis-file-meta">${escapeHtml(f.size)} · ${escapeHtml(f.hash)}</span>
                      </div>
                    `
                  )
                  .join("")
          }
        </div>

        <div class="scrub-controls">
          <button type="button" class="scrub-action-btn" id="aegis-rename-btn">
            ${escapeHtml(t.renameBtn)}
          </button>
          <button type="button" class="stage-tab" id="aegis-undo-btn"${undoStack.length === 0 ? " disabled" : ""}>
            ${escapeHtml(t.undoBtn)} (${undoStack.length})
          </button>
        </div>

        <div class="aegis-journal-bar" id="aegis-journal-status">
          <span>${escapeHtml(journalText)}</span>
        </div>
      `;
    }

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">aegisfiles v1.3.2 · --portable</span>
        <div class="stage-tabs" role="group" aria-label="AegisFiles evidence mode">
          <button type="button" class="stage-tab${mode === "rtl" ? " is-active" : ""}" data-aegis-mode="rtl" aria-pressed="${mode === "rtl" ? "true" : "false"}">${escapeHtml(t.tabRtl)}</button>
          <button type="button" class="stage-tab${mode === "win11" ? " is-active" : ""}" data-aegis-mode="win11" aria-pressed="${mode === "win11" ? "true" : "false"}">${escapeHtml(t.tabWin11)}</button>
          <button type="button" class="stage-tab${mode === "sample" ? " is-active" : ""}" data-aegis-mode="sample" aria-pressed="${mode === "sample" ? "true" : "false"}">${escapeHtml(t.tabSample)}</button>
        </div>
      </div>
      <div class="stage-body">${bodyHtml}</div>
    `;

    stageEl.querySelectorAll("[data-aegis-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-aegis-mode") || "rtl";
        if (nextMode !== mode) {
          mode = nextMode;
          render(`[data-aegis-mode="${nextMode}"]`);
        }
      });
    });

    stageEl.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (onOpenLightbox) {
          onOpenLightbox(
            {
              src: btn.getAttribute("data-lightbox-src"),
              alt: btn.getAttribute("data-lightbox-alt"),
              caption: btn.getAttribute("data-lightbox-caption"),
            },
            btn
          );
        }
      });
    });

    const inputEl = stageEl.querySelector("#aegis-search-input");
    if (inputEl) {
      inputEl.value = query;
      inputEl.addEventListener("input", () => {
        query = inputEl.value;
        const pos = inputEl.selectionStart;
        render("#aegis-search-input", pos);
      });
    }

    stageEl.querySelectorAll("[data-aegis-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qVal = btn.getAttribute("data-aegis-q") || "";
        query = qVal;
        render(`[data-aegis-q="${qVal.replace(/"/g, '\\"')}"]`);
      });
    });

    const renameBtn = stageEl.querySelector("#aegis-rename-btn");
    if (renameBtn) {
      renameBtn.addEventListener("click", () => {
        undoStack.push(files.map((f) => ({ ...f })));
        const step = undoStack.length;
        files = files.map((f, idx) =>
          idx === 0 ? { ...f, name: `أحمد_تقرير_الأمان_v${step}.txt`, hash: "journaled (.rnj)" } : f
        );
        journalState = "renamed";
        render("#aegis-rename-btn");
      });
    }

    const undoBtn = stageEl.querySelector("#aegis-undo-btn");
    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        if (undoStack.length === 0) return;
        files = undoStack.pop();
        journalState = "undone";
        render(undoStack.length > 0 ? "#aegis-undo-btn" : "#aegis-rename-btn");
      });
    }

    if (focusSelector === "#aegis-search-input") {
      const refocused = stageEl.querySelector("#aegis-search-input");
      if (refocused) {
        refocused.focus({ preventScroll: true });
        if (typeof cursorPos === "number") refocused.setSelectionRange(cursorPos, cursorPos);
      }
    } else {
      restoreFocus(stageEl, focusSelector);
    }
  };

  stageEl.__setArtifactMode = (nextMode, focusTarget = null) => {
    mode = nextMode;
    render(focusTarget || `[data-aegis-mode="${nextMode}"]`);
  };

  render();
}
