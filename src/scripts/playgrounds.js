/**
 * Real Interactive In-Browser Product Playgrounds
 * 1. AgentScrub Live Redaction & Log-Compression Playground
 * 2. BuildReap Live Disk-Reclaim & Web-Crypto SHA-256 Plan Simulator
 * 3. AegisFiles Live Instant-Search (EN + Smart Arabic Normalization) & .rnj v2 Recovery Journal
 */

import { escapeHtml } from "./sanitize.js";

/* ==========================================================================
   1. AgentScrub Live Redaction & Compression Engine (runs in-browser)
   ========================================================================== */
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
      "ERROR: failed to solve: process \"/bin/sh -c cargo test\" exited with code 101",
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

function runAgentScrubEngine(rawText) {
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
      if (line.includes("collapsed]")) {
        return `<span class="tok-collapsed">${html}</span>`;
      }
      if (/^(error\[|ERROR:|FAILED|AssertionError)/i.test(line.trim())) {
        return `<span class="tok-error">${html}</span>`;
      }
      return html;
    })
    .join("\n");
}

export function mountAgentScrubPlayground(stageEl, { onCopyText }) {
  if (!stageEl) return;
  let activePreset = "cargo";
  let currentRaw = SCRUB_PRESETS.cargo.raw;
  let lastResult = runAgentScrubEngine(currentRaw);

  const render = () => {
    const presetButtons = Object.entries(SCRUB_PRESETS)
      .map(
        ([key, item]) => `
          <button type="button" class="stage-tab${key === activePreset ? " is-active" : ""}" data-scrub-preset="${key}">
            ${escapeHtml(item.label)}
          </button>
        `
      )
      .join("");

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">ahmed@ammar:~$ agentscrub --stats</span>
        <div class="stage-tabs" role="group" aria-label="Select sample agent log">${presetButtons}</div>
      </div>
      <div class="stage-body">
        <div class="scrub-controls">
          <button type="button" class="scrub-action-btn" id="scrub-run-btn">
            Scrub &amp; Compress
          </button>
          <button type="button" class="stage-tab" id="scrub-copy-btn">
            Copy Scrubbed Output
          </button>
        </div>

        <div class="scrub-metrics">
          <div class="scrub-metric-box">
            <span class="scrub-metric-label">Lines</span>
            <span class="scrub-metric-val" id="scrub-lines-metric">${lastResult.inLines} → ${lastResult.outLines}</span>
          </div>
          <div class="scrub-metric-box">
            <span class="scrub-metric-label">Token Reduction</span>
            <span class="scrub-metric-val" id="scrub-tokens-metric">-${lastResult.pctSaved}% (~${lastResult.outTokens} tok)</span>
          </div>
          <div class="scrub-metric-box">
            <span class="scrub-metric-label">Secrets Redacted</span>
            <span class="scrub-metric-val" id="scrub-secrets-metric">${lastResult.secretsRedacted} blocked</span>
          </div>
        </div>

        <div class="scrub-panes">
          <div class="scrub-pane">
            <div class="scrub-pane-head">
              <span>Raw Terminal Input (Editable)</span>
              <span>${lastResult.rawTokens} tok~</span>
            </div>
            <textarea id="scrub-input" class="scrub-textarea" spellcheck="false" aria-label="Raw terminal log input"></textarea>
          </div>
          <div class="scrub-pane">
            <div class="scrub-pane-head">
              <span>Scrubbed Output (Agent-Safe)</span>
              <span>${lastResult.outTokens} tok~</span>
            </div>
            <pre id="scrub-output" class="scrub-pre">${renderScrubFormatted(lastResult.lines)}</pre>
          </div>
        </div>
      </div>
    `;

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
          lastResult = runAgentScrubEngine(currentRaw);
          render();
        }
      });
    });

    const runBtn = stageEl.querySelector("#scrub-run-btn");
    if (runBtn) {
      runBtn.addEventListener("click", () => {
        if (textarea) currentRaw = textarea.value;
        lastResult = runAgentScrubEngine(currentRaw);
        render();
      });
    }

    const copyBtn = stageEl.querySelector("#scrub-copy-btn");
    if (copyBtn && onCopyText) {
      copyBtn.addEventListener("click", () => onCopyText(lastResult.plainText, copyBtn));
    }
  };

  render();
}

/* ==========================================================================
   2. BuildReap Live Disk-Reclaim & SHA-256 Plan Simulator
   ========================================================================== */
const REAP_ITEMS = [
  { id: "hf-llama", eco: "HuggingFace", path: "ai-models/huggingface/Llama-3.3-70B-Instruct", mb: 640, stale: "74d stale", shielded: false, selected: true },
  { id: "rust-target", eco: "Rust", path: "aurora-engine/target", mb: 512, stale: "68d stale", shielded: false, selected: true },
  { id: "lm-gguf", eco: "LM Studio", path: "lmstudio/DeepSeek-R1-14B-GGUF", mb: 384, stale: "63d stale", shielded: false, selected: true },
  { id: "next-cache", eco: "Next.js", path: "nexus-web/.next", mb: 160, stale: "45d stale", shielded: false, selected: false },
  { id: "dirty-git", eco: "Rust", path: "active-service/target", mb: 128, stale: "Dirty Git Tree", shielded: true, shieldReason: "Blocked by Active-Project Shield: uncommitted Git changes detected.", selected: false },
  { id: "open-venv", eco: "Python", path: "ml-pipeline/.venv", mb: 192, stale: "Open Win32 Handle", shielded: true, shieldReason: "Blocked by Active-Project Shield: Restart Manager detected active python.exe handle.", selected: false },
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

export function mountBuildReapPlayground(stageEl) {
  if (!stageEl) return;
  let mode = "simulator"; // simulator | gui | tui
  const state = REAP_ITEMS.map((item) => ({ ...item }));
  let shieldNotice = "";
  let planSummary = "Click 'Generate SHA-256 Plan' to sign a verified dry-run reclaim plan.";

  const totalMaxMb = state.filter((i) => !i.shielded).reduce((acc, i) => acc + i.mb, 0);

  const render = () => {
    const selectedItems = state.filter((i) => i.selected && !i.shielded);
    const selectedMb = selectedItems.reduce((acc, i) => acc + i.mb, 0);
    const selectedGiB = (selectedMb / 1024).toFixed(2);
    const pct = totalMaxMb > 0 ? Math.round((selectedMb / totalMaxMb) * 100) : 0;

    let bodyHtml = "";
    if (mode === "gui") {
      bodyHtml = `
        <div class="stage-screenshot">
          <img src="./assets/screenshots/buildreap-dashboard.webp" alt="BuildReap v1.1.0 desktop egui GUI showing NTFS disk accounting" width="1120" height="700" loading="lazy">
        </div>
      `;
    } else if (mode === "tui") {
      bodyHtml = `
        <div class="stage-screenshot">
          <img src="./assets/screenshots/buildreap-tui.webp" alt="BuildReap ratatui terminal user interface" width="992" height="574" loading="lazy">
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="reap-bar-wrap">
          <div class="reap-bar-top">
            <span>Selected Reclaim: <strong id="reap-selected-gb">${selectedGiB} GiB</strong> (${selectedItems.length} targets)</span>
            <span>Projected Free: ${(87.5 + selectedMb / 1024).toFixed(2)} GiB</span>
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
                ? `<span class="reap-shield-tag">SHIELDED · ${escapeHtml(item.stale)}</span>`
                : `<span class="reap-size">${item.mb} MiB</span>`;
              return `
                <button type="button" class="${cls}" data-reap-id="${item.id}" aria-pressed="${item.selected ? "true" : "false"}">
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
            Generate SHA-256 Dry-Run Plan
          </button>
        </div>

        <div class="reap-plan-box" id="reap-plan-output">
          ${shieldNotice ? `<div class="tok-error">${escapeHtml(shieldNotice)}</div>` : ""}
          <div>${escapeHtml(planSummary)}</div>
        </div>
      `;
    }

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">ahmed@ammar:~$ buildreap plan --ntfs-dedup</span>
        <div class="stage-tabs" role="group" aria-label="BuildReap preview mode">
          <button type="button" class="stage-tab${mode === "simulator" ? " is-active" : ""}" data-reap-mode="simulator">Simulator</button>
          <button type="button" class="stage-tab${mode === "gui" ? " is-active" : ""}" data-reap-mode="gui">Live GUI</button>
          <button type="button" class="stage-tab${mode === "tui" ? " is-active" : ""}" data-reap-mode="tui">Live TUI</button>
        </div>
      </div>
      <div class="stage-body">${bodyHtml}</div>
    `;

    const fillEl = stageEl.querySelector("#reap-bar-fill");
    if (fillEl) fillEl.style.inlineSize = `${pct}%`;

    stageEl.querySelectorAll("[data-reap-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-reap-mode") || "simulator";
        render();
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
        render();
      });
    });

    const planBtn = stageEl.querySelector("#reap-plan-btn");
    if (planBtn) {
      planBtn.addEventListener("click", async () => {
        const chosen = state.filter((i) => i.selected && !i.shielded);
        const totalMb = chosen.reduce((acc, i) => acc + i.mb, 0);
        const manifest = chosen.map((i) => `${i.path}:${i.mb}MiB`).join("|") || "EMPTY_PLAN";
        const digest = await computeSha256Hex(manifest);
        shieldNotice = "";
        planSummary = `plan_sha256: ${digest.slice(0, 32)}… | targets: ${chosen.length} | reclaim: ${(totalMb / 1024).toFixed(2)} GiB | TOCTOU locks: ARMED`;
        render();
      });
    }
  };

  render();
}

/* ==========================================================================
   3. AegisFiles Live Instant-Search (Smart Arabic Normalization) & Journal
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

export function mountAegisFilesPlayground(stageEl) {
  if (!stageEl) return;
  let mode = "explorer"; // explorer | win11 | rtl
  let query = "";
  let files = INITIAL_AEGIS_FILES.map((f) => ({ ...f }));
  let undoStack = [];
  let journalStatus = "Journal clean (.rnj v2 idle) · Portable mode: 0 Registry writes";

  const render = () => {
    const t0 = performance.now();
    const normQ = normalizeArabicSmart(query.trim());
    const matches = normQ
      ? files.filter(
          (f) =>
            normalizeArabicSmart(f.name).includes(normQ) ||
            normalizeArabicSmart(f.kind).includes(normQ)
        )
      : files;
    const elapsedMs = Math.max(0.1, performance.now() - t0).toFixed(1);

    let bodyHtml = "";
    if (mode === "win11") {
      bodyHtml = `
        <div class="stage-screenshot">
          <img src="./assets/screenshots/aegisfiles-workspace.webp" alt="AegisFiles v1.3.2 dark workspace on Windows 11" width="1023" height="607" loading="lazy">
        </div>
      `;
    } else if (mode === "rtl") {
      bodyHtml = `
        <div class="stage-screenshot">
          <img src="./assets/screenshots/aegisfiles-rtl.webp" alt="AegisFiles v1.3.2 native Arabic RTL layout" width="1023" height="607" loading="lazy">
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="aegis-search-row">
          <input
            type="text"
            id="aegis-search-input"
            class="aegis-search-input"
            placeholder="Try English or Arabic: احمد  or  sha256  or  تقرير"
            aria-label="Filter portable workspace files"
            autocomplete="off"
          >
          <span class="aegis-latency" id="aegis-latency">${matches.length}/${files.length} · ${elapsedMs} ms</span>
        </div>

        <div class="stage-tabs" role="group" aria-label="Quick search queries">
          <button type="button" class="stage-tab" data-aegis-q="احمد">احمد (matches أحمد)</button>
          <button type="button" class="stage-tab" data-aegis-q="sha256">sha256</button>
          <button type="button" class="stage-tab" data-aegis-q="تقارير">تقارير</button>
          <button type="button" class="stage-tab" data-aegis-q="">All</button>
        </div>

        <div class="aegis-file-list" id="aegis-file-list">
          ${
            matches.length === 0
              ? `<div class="aegis-file-row"><span class="aegis-file-meta">No files match "${escapeHtml(query)}".</span></div>`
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
            Simulate F2 Safe Rename (.rnj v2)
          </button>
          <button type="button" class="stage-tab" id="aegis-undo-btn"${undoStack.length === 0 ? " disabled" : ""}>
            Undo (Ctrl+Z) · ${undoStack.length}
          </button>
        </div>

        <div class="aegis-journal-bar" id="aegis-journal-status">
          <span>${escapeHtml(journalStatus)}</span>
        </div>
      `;
    }

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-title">ahmed@ammar:~$ aegisfiles --portable</span>
        <div class="stage-tabs" role="group" aria-label="AegisFiles preview mode">
          <button type="button" class="stage-tab${mode === "explorer" ? " is-active" : ""}" data-aegis-mode="explorer">Live Search</button>
          <button type="button" class="stage-tab${mode === "win11" ? " is-active" : ""}" data-aegis-mode="win11">Win11 UI</button>
          <button type="button" class="stage-tab${mode === "rtl" ? " is-active" : ""}" data-aegis-mode="rtl">Arabic RTL</button>
        </div>
      </div>
      <div class="stage-body">${bodyHtml}</div>
    `;

    stageEl.querySelectorAll("[data-aegis-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-aegis-mode") || "explorer";
        render();
      });
    });

    const inputEl = stageEl.querySelector("#aegis-search-input");
    if (inputEl) {
      inputEl.value = query;
      inputEl.addEventListener("input", () => {
        query = inputEl.value;
        const pos = inputEl.selectionStart;
        render();
        const refocused = stageEl.querySelector("#aegis-search-input");
        if (refocused) {
          refocused.focus();
          if (typeof pos === "number") refocused.setSelectionRange(pos, pos);
        }
      });
    }

    stageEl.querySelectorAll("[data-aegis-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        query = btn.getAttribute("data-aegis-q") || "";
        render();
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
        journalStatus = `.rnj v2 committed: renamed #1 safely (BiDi marks stripped) · Undo ready`;
        render();
      });
    }

    const undoBtn = stageEl.querySelector("#aegis-undo-btn");
    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        if (undoStack.length === 0) return;
        files = undoStack.pop();
        journalStatus = `Handle-bound Undo restored previous filename cleanly (.rnj v2 rolled back)`;
        render();
      });
    }
  };

  render();
}
