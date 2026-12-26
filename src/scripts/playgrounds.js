/**
 * Live Interactive Engineering Sandboxes & Verified Captures
 * 1. AgentScrub: Live-as-you-type log compressor/redactor with stage toggles + exact README capture
 * 2. BuildReap: Live NTFS reclaim target picker, Web Crypto SHA-256 plan signer & tamper guard + v1.1.0 screenshots
 * 3. AegisFiles: IME-safe Arabic normalization search & .rnj v2 rename/undo journal + v1.3.2 screenshots
 *
 * All playgrounds default to interactive mode, patch DOM in place while typing or toggling
 * (preserving focus, IME composition, and CSS transitions), and keep state across EN/AR switches.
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
   1. AgentScrub — Live Browser Sandbox + Exact README Capture
   ========================================================================== */
const SOURCED_AGENTSCRUB_RAW_EXCERPT = [
  "\\x1b[32mDownloading\\x1b[0m registry index [=>        ] 12%",
  "  ... (98 inline \\r progress redraws, 604 ANSI codes) ...",
  "\\x1b[32mDownloading\\x1b[0m registry index [==========] 100%",
  "⠋ Building workspace (0.2s) ... (39 spinner frames) ... ⠏ (7.8s)",
  "2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms",
  "  ... (195 similar timestamped INFO worker lines) ...",
  "2026-12-25T10:03:20Z INFO worker=200 compiled crate unit in 10ms",
  "OPENAI_API_KEY=sk-proj-9f8e7d6c5b4a3210fedcba987654",
  "DATABASE_URL=postgres://admin:s3cr3t_pw@db.internal:5432/prod",
  "error[E0382]: borrow of moved value: `payload`",
  "  --> src/worker.rs:42:18",
  "   |",
  "42 |     send(payload);",
  "   |          ^^^^^^^ value used here after move",
].join("\n");

const SOURCED_AGENTSCRUB_STDOUT = [
  "Downloading registry index [==========] 100%",
  "⠏ Building workspace (7.8s)",
  "2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms",
  "  ... [195 similar lines collapsed]",
  "2026-12-25T10:03:17Z INFO worker=197 compiled crate unit in 57ms",
  "2026-12-25T10:03:18Z INFO worker=198 compiled crate unit in 58ms",
  "2026-12-25T10:03:19Z INFO worker=199 compiled crate unit in 59ms",
  "2026-12-25T10:03:20Z INFO worker=200 compiled crate unit in 10ms",
  "OPENAI_API_KEY=[REDACTED:OPENAI_KEY]",
  "DATABASE_URL=postgres://admin:[REDACTED:URL_CREDENTIALS]@db.internal:5432/prod",
  "error[E0382]: borrow of moved value: `payload`",
  "  --> src/worker.rs:42:18",
  "   |",
  "42 |     send(payload);",
  "   |          ^^^^^^^ value used here after move",
  "[AgentScrub: 248 -> 15 lines | ~9,908 -> ~290 tokens (-97.1%) | 2 secret(s) redacted]",
];

const SOURCED_AGENTSCRUB_STDERR = [
  "AgentScrub Report",
  "  Lines:    248 -> 15 (-233, 94.0%)",
  "  Bytes:    21,524 -> 701 (-20,823, 96.7%)",
  "  Tokens~:  9,908 -> 290 (-9,618, 97.1%)",
  "  Stages:   ANSI=604 | Progress=139 | Dedup=194 | ErrorCtx=10",
  "  Secrets:  2 redacted (OPENAI_KEY=1, URL_CREDENTIALS=1)",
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
      "   |",
      "42 |     send(payload);",
      "   |          ^^^^^^^ value used here after move",
    ].join("\n"),
  },
  docker: {
    label: "Docker + Tokens",
    raw: [
      "\\x1b[36m#4 [stage-1 1/4]\\x1b[0m Pulling fs layer 14%",
      "\\x1b[36m#4 [stage-1 1/4]\\x1b[0m Pulling fs layer 54%",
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
      "collecting ... 31 items",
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

export function runAgentScrubSample(rawText, options = {}) {
  const { redact = true, collapseProgress = true, dedupInfo = true } = options;
  const inputLines = String(rawText || "").split(/\r?\n/);
  const ansiRe = /(?:\x1b|\\x1b)\[[0-9;]*[A-Za-z]/g;
  const spinnerRe = /^[⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏]\s+/;
  const barProgressRe = /\[\s*[=>#\-]+\s*\]\s*\d+%/;
  const layerProgressRe = /Pulling fs layer\s+\d+%/i;
  const collectProgressRe = /^collecting\s+\.\.\.\s+\d+\s+items$/i;
  const infoBurstRe = /^\d{4}-\d{2}-\d{2}T\S+\s+INFO\s+/;

  let secretsRedacted = 0;
  let ansiStripped = 0;

  const redactLine = (line) => {
    if (!redact) return line;
    let out = line;
    const rules = [
      { re: /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, tag: "[REDACTED:PRIVATE_KEY]" },
      { re: /\bsk-(?:proj-|ant-|demo-|test-|live-)?[A-Za-z0-9_-]{16,}\b/g, tag: "[REDACTED:API_KEY]" },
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
  let lastSpinnerLine = null;
  let spinnerCount = 0;
  let lastProgressLine = null;

  const flushSpinner = () => {
    if (lastSpinnerLine) {
      outLines.push(redactLine(lastSpinnerLine));
      lastSpinnerLine = null;
      spinnerCount = 0;
    }
  };

  const flushInfo = () => {
    if (infoBuffer.length === 0) return;
    if (!dedupInfo || infoBuffer.length <= 2) {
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
      outLines.push(redactLine(lastProgressLine));
      lastProgressLine = null;
    }
  };

  for (const rawLine of inputLines) {
    const clean = rawLine
      .replace(ansiRe, () => {
        ansiStripped += 1;
        return "";
      })
      .replace(/\r/g, "");
    if (!clean.trim()) continue;

    if (collapseProgress && spinnerRe.test(clean)) {
      flushProgress();
      flushInfo();
      lastSpinnerLine = clean;
      spinnerCount += 1;
      continue;
    }
    if (spinnerCount > 0) {
      flushSpinner();
    }

    if (
      collapseProgress &&
      ((barProgressRe.test(clean) && !clean.includes("100%")) ||
        layerProgressRe.test(clean) ||
        collectProgressRe.test(clean))
    ) {
      flushInfo();
      lastProgressLine = clean;
      continue;
    }

    if (collapseProgress && (clean.includes("100%") || clean.includes("Pull complete"))) {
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

  flushSpinner();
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
    ansiStripped,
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
      if (/^\s*\d+\s*\|/.test(line) || /^\s*\|\s+\^/.test(line) || /^\s*-->\s+/.test(line)) {
        return `<span class="tok-code-ctx">${html}</span>`;
      }
      return html;
    })
    .join("\n");
}

export function mountAgentScrubArtifact(stageEl, { getStrings, onCopyText }) {
  if (!stageEl) return { refresh: () => {}, setMode: () => {} };
  let mode = "sample"; // sample (live by default) | sourced
  let activePreset = "cargo";
  let currentRaw = SCRUB_PRESETS.cargo.raw;
  const stages = { redact: true, collapseProgress: true, dedupInfo: true };
  let lastResult = runAgentScrubSample(currentRaw, stages);

  const patchLiveOutputs = () => {
    lastResult = runAgentScrubSample(currentRaw, stages);
    const outEl = stageEl.querySelector("#scrub-output");
    const linesEl = stageEl.querySelector("#scrub-lines-metric");
    const tokensEl = stageEl.querySelector("#scrub-tokens-metric");
    const secretsEl = stageEl.querySelector("#scrub-secrets-metric");
    const rawTokEl = stageEl.querySelector("#scrub-raw-tok");
    const outTokEl = stageEl.querySelector("#scrub-out-tok");

    if (outEl) outEl.innerHTML = renderScrubFormatted(lastResult.lines);
    if (linesEl) linesEl.textContent = `${lastResult.inLines} -> ${lastResult.outLines}`;
    if (tokensEl) tokensEl.textContent = `-${lastResult.pctSaved}% (~${lastResult.outTokens})`;
    if (secretsEl) secretsEl.textContent = String(lastResult.secretsRedacted);
    if (rawTokEl) rawTokEl.textContent = `~${lastResult.rawTokens} tok`;
    if (outTokEl) outTokEl.textContent = `~${lastResult.outTokens} tok`;
  };

  const render = (focusSelector = null) => {
    const t = getStrings().artifacts.agentscrub;
    lastResult = runAgentScrubSample(currentRaw, stages);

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
            <pre class="scrub-pre scrub-pre--compact">${escapeHtml(SOURCED_AGENTSCRUB_RAW_EXCERPT)}</pre>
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

      const stageToggles = [
        { key: "redact", label: t.toggleRedact },
        { key: "collapseProgress", label: t.toggleProgress },
        { key: "dedupInfo", label: t.toggleDedup },
      ]
        .map(
          (item) => `
            <button
              type="button"
              class="stage-chip${stages[item.key] ? " is-on" : ""}"
              data-scrub-stage="${item.key}"
              aria-pressed="${stages[item.key] ? "true" : "false"}"
            >
              <span class="stage-chip-dot" aria-hidden="true"></span>
              <span>${escapeHtml(item.label)}</span>
            </button>
          `
        )
        .join("");

      bodyHtml = `
        <p class="sample-disclaimer">${escapeHtml(t.sampleNote)}</p>
        <div class="scrub-toolbar">
          <div class="stage-tabs" role="group" aria-label="Sample input presets">${presetButtons}</div>
          <div class="scrub-controls">
            <button type="button" class="stage-tab copy-btn" id="scrub-copy-btn">
              <span>${escapeHtml(t.copyBtn)}</span>
            </button>
          </div>
        </div>

        <div class="stage-chip-row" role="group" aria-label="Pipeline stage toggles">
          ${stageToggles}
        </div>

        <div class="scrub-metrics">
          <div class="scrub-metric-box">
            <span class="scrub-metric-label">${escapeHtml(t.metricLines)}</span>
            <span class="scrub-metric-val" id="scrub-lines-metric">${lastResult.inLines} -> ${lastResult.outLines}</span>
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
              <span id="scrub-raw-tok">~${lastResult.rawTokens} tok</span>
            </div>
            <textarea id="scrub-input" class="scrub-textarea" spellcheck="false"></textarea>
          </div>
          <div class="scrub-pane">
            <div class="scrub-pane-head">
              <span>${escapeHtml(t.outputLabel)}</span>
              <span id="scrub-out-tok">~${lastResult.outTokens} tok</span>
            </div>
            <pre id="scrub-output" class="scrub-pre">${renderScrubFormatted(lastResult.lines)}</pre>
          </div>
        </div>
      `;
    }

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">agentscrub --stats --summary-footer</span>
        <div class="stage-tabs" role="group" aria-label="AgentScrub view mode">
          <button
            type="button"
            class="stage-tab${mode === "sample" ? " is-active" : ""}"
            data-scrub-mode="sample"
            aria-pressed="${mode === "sample" ? "true" : "false"}"
          >
            ${escapeHtml(t.tabSample)}
          </button>
          <button
            type="button"
            class="stage-tab${mode === "sourced" ? " is-active" : ""}"
            data-scrub-mode="sourced"
            aria-pressed="${mode === "sourced" ? "true" : "false"}"
          >
            ${escapeHtml(t.tabSourced)}
          </button>
        </div>
      </div>
      <div class="stage-body">${bodyHtml}</div>
    `;

    stageEl.querySelectorAll("[data-scrub-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-scrub-mode") || "sample";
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
        patchLiveOutputs();
      });
    }

    stageEl.querySelectorAll("[data-scrub-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-scrub-preset");
        if (key && SCRUB_PRESETS[key]) {
          activePreset = key;
          currentRaw = SCRUB_PRESETS[key].raw;
          stageEl.querySelectorAll("[data-scrub-preset]").forEach((b) => {
            const on = b.getAttribute("data-scrub-preset") === key;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-pressed", String(on));
          });
          if (textarea) textarea.value = currentRaw;
          patchLiveOutputs();
        }
      });
    });

    stageEl.querySelectorAll("[data-scrub-stage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-scrub-stage");
        if (key && Object.prototype.hasOwnProperty.call(stages, key)) {
          stages[key] = !stages[key];
          btn.classList.toggle("is-on", stages[key]);
          btn.setAttribute("aria-pressed", String(stages[key]));
          patchLiveOutputs();
        }
      });
    });

    const copyBtn = stageEl.querySelector("#scrub-copy-btn");
    if (copyBtn && onCopyText) {
      copyBtn.addEventListener("click", () => onCopyText(lastResult.plainText, copyBtn));
    }

    restoreFocus(stageEl, focusSelector);
  };

  const setMode = (nextMode, focusTarget = null) => {
    mode = nextMode;
    render(focusTarget || `[data-scrub-mode="${nextMode}"]`);
  };

  stageEl.__setArtifactMode = setMode;
  render();

  return {
    refresh: () => render(),
    setMode,
  };
}

/* ==========================================================================
   2. BuildReap — Live Plan Simulator + Versioned v1.1.0 Screenshots
   ========================================================================== */
const REAP_ITEMS = [
  { id: "hf-llama", eco: "HuggingFace", path: "ai-models/huggingface/Llama-3.3-70B-Instruct", mb: 640, stale: "74d stale", shielded: false, selected: true },
  { id: "rust-target", eco: "Rust", path: "aurora-engine/target", mb: 512, stale: "68d stale", shielded: false, selected: true },
  { id: "lm-gguf", eco: "LM Studio", path: "lmstudio/DeepSeek-R1-14B-GGUF", mb: 384, stale: "63d stale", shielded: false, selected: true },
  { id: "next-cache", eco: "Next.js", path: "docs-site/.next", mb: 160, stale: "45d stale", shielded: false, selected: false },
  { id: "dirty-git", eco: "Rust", path: "active-service/target", mb: 128, stale: "Dirty Git Tree", shielded: true, shieldReason: "Active-Project Shield blocked active-service/target (uncommitted Git changes).", selected: false },
  { id: "open-venv", eco: "Python", path: "ml-pipeline/.venv", mb: 192, stale: "Open Win32 Handle", shielded: true, shieldReason: "Active-Project Shield blocked ml-pipeline/.venv (open process handle via Restart Manager).", selected: false },
];

async function computeSha256Hex(payload) {
  try {
    if (window.crypto && window.crypto.subtle) {
      const bytes = new TextEncoder().encode(payload);
      const digest = await window.crypto.subtle.digest("SHA-256", bytes);
      return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
  } catch {
    // Deterministic fallback if Web Crypto is unavailable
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
  if (!stageEl) return { refresh: () => {}, setMode: () => {} };
  let mode = "sample"; // sample (live by default) | gui | tui
  const state = REAP_ITEMS.map((item) => ({ ...item }));
  let shieldNotice = "";
  let tamperNotice = "";
  let planDigest = null;
  let planStale = false;
  let planChosenCount = 0;
  let planTotalGiB = "0.00";

  const totalMaxMb = state.filter((i) => !i.shielded).reduce((acc, i) => acc + i.mb, 0);

  const patchSampleState = () => {
    const t = getStrings().artifacts.buildreap;
    const selectedItems = state.filter((i) => i.selected && !i.shielded);
    const selectedMb = selectedItems.reduce((acc, i) => acc + i.mb, 0);
    const selectedGiB = (selectedMb / 1024).toFixed(2);
    const pct = totalMaxMb > 0 ? Math.round((selectedMb / totalMaxMb) * 100) : 0;

    const gbEl = stageEl.querySelector("#reap-selected-gb");
    const countEl = stageEl.querySelector("#reap-selected-count");
    const fillEl = stageEl.querySelector("#reap-bar-fill");
    const planOutEl = stageEl.querySelector("#reap-plan-output");
    const tamperBtn = stageEl.querySelector("#reap-tamper-btn");

    if (gbEl) gbEl.textContent = `${selectedGiB} GiB`;
    if (countEl) countEl.textContent = `${selectedItems.length} ${t.targetsUnit}`;
    if (fillEl) fillEl.style.inlineSize = `${pct}%`;

    state.forEach((item) => {
      const btn = stageEl.querySelector(`[data-reap-id="${item.id}"]`);
      if (!btn) return;
      btn.classList.toggle("is-selected", item.selected && !item.shielded);
      btn.setAttribute("aria-pressed", String(item.selected && !item.shielded));
      const checkEl = btn.querySelector(".reap-check");
      if (checkEl) checkEl.textContent = item.shielded ? "!" : item.selected ? "✓" : "";
    });

    if (tamperBtn) {
      tamperBtn.disabled = !planDigest || planStale;
    }

    if (planOutEl) {
      const planLine = planDigest
        ? planStale
          ? `${t.planStale}`
          : `${t.planReadyPrefix} ${planDigest.slice(0, 32)}… | ${planChosenCount} ${t.targetsUnit} | ${planTotalGiB} GiB`
        : t.planIdle;
      planOutEl.innerHTML = `
        ${shieldNotice ? `<div class="tok-error">${escapeHtml(shieldNotice)}</div>` : ""}
        ${tamperNotice ? `<div class="tok-error">${escapeHtml(tamperNotice)}</div>` : ""}
        <div class="${planDigest && !planStale ? "tok-ok" : ""}">${escapeHtml(planLine)}</div>
      `;
    }
  };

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
            aria-label="${escapeHtml(p.openFullSize)}: ${escapeHtml(alt)}"
          >
            <img src="${src}" alt="${escapeHtml(alt)}" width="${w}" height="${h}" decoding="async">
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
      bodyHtml = `
        <p class="sample-disclaimer">${escapeHtml(t.sampleNote)}</p>
        <div class="reap-bar-wrap">
          <div class="reap-bar-top">
            <span>${escapeHtml(t.selectedLabel)}: <strong id="reap-selected-gb">${selectedGiB} GiB</strong> (<span id="reap-selected-count">${selectedItems.length} ${escapeHtml(t.targetsUnit)}</span>)</span>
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
                ? `<span class="reap-shield-tag">${escapeHtml(t.shieldedTag)} (${escapeHtml(item.stale)})</span>`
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
                      <span class="reap-sub">${escapeHtml(item.eco)}, ${escapeHtml(item.stale)}</span>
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
          <button type="button" class="stage-tab" id="reap-tamper-btn"${!planDigest || planStale ? " disabled" : ""}>
            ${escapeHtml(t.tamperBtn)}
          </button>
        </div>

        <div class="reap-plan-box" id="reap-plan-output"></div>
      `;
    }

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">buildreap v1.1.0 (NTFS accounting)</span>
        <div class="stage-tabs" role="group" aria-label="BuildReap view mode">
          <button type="button" class="stage-tab${mode === "sample" ? " is-active" : ""}" data-reap-mode="sample" aria-pressed="${mode === "sample" ? "true" : "false"}">${escapeHtml(t.tabSample)}</button>
          <button type="button" class="stage-tab${mode === "gui" ? " is-active" : ""}" data-reap-mode="gui" aria-pressed="${mode === "gui" ? "true" : "false"}">${escapeHtml(t.tabGui)}</button>
          <button type="button" class="stage-tab${mode === "tui" ? " is-active" : ""}" data-reap-mode="tui" aria-pressed="${mode === "tui" ? "true" : "false"}">${escapeHtml(t.tabTui)}</button>
        </div>
      </div>
      <div class="stage-body">${bodyHtml}</div>
    `;

    if (mode === "sample") {
      const fillEl = stageEl.querySelector("#reap-bar-fill");
      if (fillEl) fillEl.style.inlineSize = `${pct}%`;
      patchSampleState();
    }

    stageEl.querySelectorAll("[data-reap-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-reap-mode") || "sample";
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
        tamperNotice = "";
        if (item.shielded) {
          shieldNotice = item.shieldReason;
        } else {
          shieldNotice = "";
          item.selected = !item.selected;
          if (planDigest) planStale = true;
        }
        patchSampleState();
      });
    });

    const planBtn = stageEl.querySelector("#reap-plan-btn");
    if (planBtn) {
      planBtn.addEventListener("click", async () => {
        const chosen = state.filter((i) => i.selected && !i.shielded);
        const totalMb = chosen.reduce((acc, i) => acc + i.mb, 0);
        const manifest = chosen.map((i) => `${i.path}:${i.mb}MiB`).join("|") || "EMPTY_PLAN";
        planDigest = await computeSha256Hex(manifest);
        planStale = false;
        planChosenCount = chosen.length;
        planTotalGiB = (totalMb / 1024).toFixed(2);
        shieldNotice = "";
        tamperNotice = "";
        patchSampleState();
      });
    }

    const tamperBtn = stageEl.querySelector("#reap-tamper-btn");
    if (tamperBtn) {
      tamperBtn.addEventListener("click", () => {
        if (!planDigest || planStale) return;
        const flippedChar = planDigest[0] === "0" ? "f" : "0";
        const tampered = `${flippedChar}${planDigest.slice(1, 16)}…`;
        tamperNotice = `InvalidPlanHash: modified digest ${tampered} rejected before deletion (0 bytes touched).`;
        shieldNotice = "";
        patchSampleState();
      });
    }

    restoreFocus(stageEl, focusSelector);
  };

  const setMode = (nextMode, focusTarget = null) => {
    mode = nextMode;
    render(focusTarget || `[data-reap-mode="${nextMode}"]`);
  };

  stageEl.__setArtifactMode = setMode;
  render();

  return {
    refresh: () => render(),
    setMode,
  };
}

/* ==========================================================================
   3. AegisFiles — Live Arabic Search & .rnj v2 Journal + v1.3.2 Screenshots
   ========================================================================== */
const INITIAL_AEGIS_FILES = [
  { id: "f1", name: "أحمد_تقرير_الأمان_2026.txt", size: "59 B", kind: "Arabic (UTF-8)", hash: "sha256:9d4a…" },
  { id: "f2", name: "تقارير_المشروع_النهائية.md", size: "4.2 KB", kind: "Arabic (RTL)", hash: "sha256:41bc…" },
  { id: "f3", name: "release-v1.3.2-portable.zip.sha256", size: "106 B", kind: "SHA-256 Sidecar", hash: "verified" },
  { id: "f4", name: "Cargo.toml", size: "1.8 KB", kind: "Rust Manifest", hash: "sha256:e812…" },
  { id: "f5", name: "Launch_AegisFiles_Portable.cmd", size: "412 B", kind: "Portable Launcher", hash: "0 reg writes" },
];

export function normalizeArabicSmart(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

export function mountAegisFilesArtifact(stageEl, { getStrings, onOpenLightbox }) {
  if (!stageEl) return { refresh: () => {}, setMode: () => {} };
  let mode = "sample"; // sample (live by default) | rtl | win11
  let query = "";
  let files = INITIAL_AEGIS_FILES.map((f) => ({ ...f }));
  let undoStack = [];
  let journalState = "idle"; // idle | renamed | undone

  const patchSearchAndFiles = () => {
    const t = getStrings().artifacts.aegisfiles;
    const rawTrim = query.trim();
    const normQ = normalizeArabicSmart(rawTrim);
    const matches = normQ
      ? files.filter(
          (f) =>
            normalizeArabicSmart(f.name).includes(normQ) ||
            normalizeArabicSmart(f.kind).includes(normQ)
        )
      : files;

    const listEl = stageEl.querySelector("#aegis-file-list");
    const latencyEl = stageEl.querySelector("#aegis-latency");
    const journalEl = stageEl.querySelector("#aegis-journal-status");
    const undoBtn = stageEl.querySelector("#aegis-undo-btn");

    if (latencyEl) latencyEl.textContent = `${matches.length}/${files.length}`;

    if (listEl) {
      if (matches.length === 0) {
        listEl.innerHTML = `<div class="aegis-file-row"><span class="aegis-file-meta">${escapeHtml(t.noMatches)} "${escapeHtml(query)}".</span></div>`;
      } else {
        listEl.innerHTML = matches
          .map((f) => {
            const matchedViaNorm =
              rawTrim.length > 0 &&
              !f.name.toLowerCase().includes(rawTrim.toLowerCase()) &&
              normalizeArabicSmart(f.name).includes(normQ);
            const normTag = matchedViaNorm
              ? `<span class="aegis-norm-pill" dir="ltr">norm match</span>`
              : "";
            return `
              <div class="aegis-file-row">
                <span class="aegis-file-name" dir="auto">${escapeHtml(f.name)}</span>
                <span class="aegis-file-meta">${normTag}${escapeHtml(f.size)} (${escapeHtml(f.hash)})</span>
              </div>
            `;
          })
          .join("");
      }
    }

    if (undoBtn) {
      undoBtn.disabled = undoStack.length === 0;
      undoBtn.textContent = `${t.undoBtn} (${undoStack.length})`;
    }

    if (journalEl) {
      const journalText =
        journalState === "renamed"
          ? t.journalRenamed
          : journalState === "undone"
            ? t.journalUndone
            : t.journalIdle;
      journalEl.innerHTML = `<span>${escapeHtml(journalText)}</span>`;
    }

    stageEl.querySelectorAll("[data-aegis-q]").forEach((btn) => {
      const val = btn.getAttribute("data-aegis-q") || "";
      const active = val === query;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  const render = (focusSelector = null) => {
    const strings = getStrings();
    const t = strings.artifacts.aegisfiles;
    const p = strings.projects;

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
            aria-label="${escapeHtml(p.openFullSize)}: ${escapeHtml(alt)}"
          >
            <img src="${src}" alt="${escapeHtml(alt)}" width="1023" height="607" decoding="async">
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
          <span class="aegis-latency" id="aegis-latency">${files.length}/${files.length}</span>
        </div>

        <div class="stage-tabs" role="group" aria-label="Sample search queries">
          <button type="button" class="stage-tab" data-aegis-q="احمد" aria-pressed="false">احمد = أحمد</button>
          <button type="button" class="stage-tab" data-aegis-q="النهائيه" aria-pressed="false">النهائيه = النهائية</button>
          <button type="button" class="stage-tab" data-aegis-q="sha256" aria-pressed="false">sha256</button>
          <button type="button" class="stage-tab" data-aegis-q="" aria-pressed="true">${escapeHtml(t.allBtn)}</button>
        </div>

        <div class="aegis-file-list" id="aegis-file-list"></div>

        <div class="scrub-controls">
          <button type="button" class="scrub-action-btn" id="aegis-rename-btn">
            ${escapeHtml(t.renameBtn)}
          </button>
          <button type="button" class="stage-tab" id="aegis-undo-btn"${undoStack.length === 0 ? " disabled" : ""}>
            ${escapeHtml(t.undoBtn)} (${undoStack.length})
          </button>
        </div>

        <div class="aegis-journal-bar" id="aegis-journal-status"></div>
      `;
    }

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">aegisfiles v1.3.2 (--portable)</span>
        <div class="stage-tabs" role="group" aria-label="AegisFiles view mode">
          <button type="button" class="stage-tab${mode === "sample" ? " is-active" : ""}" data-aegis-mode="sample" aria-pressed="${mode === "sample" ? "true" : "false"}">${escapeHtml(t.tabSample)}</button>
          <button type="button" class="stage-tab${mode === "rtl" ? " is-active" : ""}" data-aegis-mode="rtl" aria-pressed="${mode === "rtl" ? "true" : "false"}">${escapeHtml(t.tabRtl)}</button>
          <button type="button" class="stage-tab${mode === "win11" ? " is-active" : ""}" data-aegis-mode="win11" aria-pressed="${mode === "win11" ? "true" : "false"}">${escapeHtml(t.tabWin11)}</button>
        </div>
      </div>
      <div class="stage-body">${bodyHtml}</div>
    `;

    stageEl.querySelectorAll("[data-aegis-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-aegis-mode") || "sample";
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
        patchSearchAndFiles();
      });
    }

    stageEl.querySelectorAll("[data-aegis-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        query = btn.getAttribute("data-aegis-q") || "";
        if (inputEl) inputEl.value = query;
        patchSearchAndFiles();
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
        patchSearchAndFiles();
      });
    }

    const undoBtn = stageEl.querySelector("#aegis-undo-btn");
    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        if (undoStack.length === 0) return;
        files = undoStack.pop();
        journalState = "undone";
        patchSearchAndFiles();
        if (undoStack.length === 0 && renameBtn) renameBtn.focus({ preventScroll: true });
      });
    }

    if (mode === "sample") {
      patchSearchAndFiles();
    }

    restoreFocus(stageEl, focusSelector);
  };

  const setMode = (nextMode, focusTarget = null) => {
    mode = nextMode;
    render(focusTarget || `[data-aegis-mode="${nextMode}"]`);
  };

  stageEl.__setArtifactMode = setMode;
  render();

  return {
    refresh: () => render(),
    setMode,
  };
}
