/**
 * Real Release Captures & Restrained Opt-In Browser Checks
 * 1. AegisFiles: Real v1.3.2 Windows 11 & Arabic RTL screenshots first + opt-in Arabic normalization & .rnj v2 journal
 * 2. BuildReap: Real v1.1.0 Desktop GUI & Terminal TUI screenshots first + opt-in Web Crypto SHA-256 plan signer
 * 3. AgentScrub: Verified README capture first + opt-in live log compressor & secret redactor
 */

import { escapeHtml, renderBidiHtml } from "./sanitize.js";

function resolveAssetPath(relPath) {
  try {
    return new URL(`../${relPath}`, import.meta.url).pathname;
  } catch {
    return `./${relPath}`;
  }
}

function restoreFocus(root, selector) {
  if (!root || !selector) return;
  const target = root.querySelector(selector);
  if (target && !target.disabled && typeof target.focus === "function") {
    target.focus({ preventScroll: true });
  }
}

function wireArtifactTabKeyboard(container, onSelectMode) {
  const tabList = container.querySelector('.artifact-tabs[role="tablist"]');
  if (!tabList) return;
  tabList.addEventListener("keydown", (event) => {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1 || tabs.length < 2) return;
    const isRtl = document.documentElement.dir === "rtl";
    let nextIdx = null;
    if (event.key === "ArrowRight") {
      nextIdx = isRtl ? (idx - 1 + tabs.length) % tabs.length : (idx + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIdx = isRtl ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = tabs.length - 1;
    }
    if (nextIdx !== null) {
      event.preventDefault();
      const nextMode = tabs[nextIdx].getAttribute("data-mode");
      if (nextMode) onSelectMode(nextMode);
    }
  });
}

/* ==========================================================================
   1. AgentScrub — Verified README Capture + Opt-In Live Scrubber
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
  "2026-12-25T10:03:20Z INFO worker=200 compiled crate unit in 10ms",
  "OPENAI_API_KEY=[REDACTED:OPENAI_KEY]",
  "DATABASE_URL=postgres://admin:[REDACTED:URL_CREDENTIALS]@db.internal:5432/prod",
  "error[E0382]: borrow of moved value: `payload`",
  "  --> src/worker.rs:42:18",
  "   |",
  "42 |     send(payload);",
  "   |          ^^^^^^^ value used here after move",
  "[AgentScrub: 248 -> 15 lines | ~9,908 -> ~290 tokens (-97.1%) | 2 redacted]",
];

const SOURCED_AGENTSCRUB_STDERR =
  "Lines: 248 -> 15 (-94.0%) | Bytes: 21,524 -> 701 (-96.7%) | Tokens~: 9,908 -> 290 (-97.1%) | Secrets: 2 redacted";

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
      "2026-12-26T08:10:04Z INFO test_store passed in 12ms",
      "STRIPE_KEY=sk_test_51DemoSecretKey0987654321abcdef",
      "FAILED tests/test_vault.py::test_zeroize_key - AssertionError: buffer not cleared",
      "  File \"tests/test_vault.py\", line 88, in test_zeroize_key",
      "    assert key_buf == bytes(32)",
    ].join("\n"),
  },
};

export function runAgentScrubSample(rawText, options = {}) {
  const { redact = true, collapseProgress = true, dedupInfo = true } = options;
  const inputLines = String(rawText || "").split(/\r?\n/);
  const cleaned = [];
  let secretsRedacted = 0;

  const stripAnsi = (line) =>
    line
      .replace(/\\x1b\[[0-9;?]*[ -/]*[@-~]/g, "")
      .replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g, "");

  const applyRedaction = (line) => {
    if (!redact) return line;
    const rules = [
      [/\bsk-(?:proj|demo|live|test)-[A-Za-z0-9_-]{12,}\b/g, "[REDACTED:OPENAI_KEY]"],
      [/\bsk_(?:live|test|demo)_[A-Za-z0-9]{12,}\b/g, "[REDACTED:STRIPE_KEY]"],
      [/\bghp_[A-Za-z0-9]{16,}\b/g, "[REDACTED:GITHUB_TOKEN]"],
      [/\bAKIA[0-9A-Z]{16}\b/g, "[REDACTED:AWS_ACCESS_KEY]"],
      [/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{6,}\b/g, "[REDACTED:JWT]"],
      [/(postgres|mysql|redis|mongodb):\/\/([^:\s]+):([^@\s]+)@/gi, "$1://$2:[REDACTED:URL_CREDENTIALS]@"],
      [/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, "[REDACTED:EMAIL]"],
    ];
    let next = line;
    for (const [pattern, replacement] of rules) {
      next = next.replace(pattern, (...args) => {
        secretsRedacted += 1;
        if (typeof replacement === "string" && replacement.includes("$1")) {
          return `${args[1]}://${args[2]}:[REDACTED:URL_CREDENTIALS]@`;
        }
        return replacement;
      });
    }
    return next;
  };

  for (const raw of inputLines) {
    const stripped = stripAnsi(raw);
    if (!stripped.trim()) continue;
    cleaned.push(stripped);
  }

  let progressOut = cleaned;
  if (collapseProgress) {
    progressOut = [];
    for (const line of cleaned) {
      const prev = progressOut[progressOut.length - 1];
      const isProgressBar = /\[[=>\s]+\]\s*\d+%/.test(line);
      const isSpinner = /^[⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏]\s+/.test(line);
      const isLayerPull = /Pulling fs layer|Pull complete/.test(line);
      const isCollecting = /^collecting \.\.\.\s*\d+\s+items/.test(line);

      const prevProgressBar = prev && /\[[=>\s]+\]\s*\d+%/.test(prev);
      const prevSpinner = prev && /^[⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏]\s+/.test(prev);
      const prevLayerPull = prev && /Pulling fs layer/.test(prev);
      const prevCollecting = prev && /^collecting \.\.\.\s*\d+\s+items/.test(prev);

      if (
        (isProgressBar && prevProgressBar) ||
        (isSpinner && prevSpinner) ||
        (isLayerPull && prevLayerPull) ||
        (isCollecting && prevCollecting)
      ) {
        progressOut[progressOut.length - 1] = line;
      } else {
        progressOut.push(line);
      }
    }
  }

  let finalLines = progressOut;
  if (dedupInfo) {
    finalLines = [];
    let infoRun = [];
    const flushInfo = () => {
      if (infoRun.length >= 4) {
        finalLines.push(infoRun[0]);
        finalLines.push(`  ... [${infoRun.length - 2} similar INFO lines collapsed]`);
        finalLines.push(infoRun[infoRun.length - 1]);
      } else {
        finalLines.push(...infoRun);
      }
      infoRun = [];
    };

    for (const line of progressOut) {
      if (/\bINFO\b/.test(line) && !/\b(?:ERROR|FAILED|error\[)/i.test(line)) {
        infoRun.push(line);
      } else {
        flushInfo();
        finalLines.push(line);
      }
    }
    flushInfo();
  }

  const outputLines = finalLines.map(applyRedaction);
  const rawChars = String(rawText || "").length;
  const outPlain = outputLines.join("\n");
  const outChars = outPlain.length;
  const rawTokens = Math.max(1, Math.round(rawChars / 3.8));
  const outTokens = Math.max(1, Math.round(outChars / 3.8));
  const savedPct = Math.max(0, Math.round(((rawTokens - outTokens) / rawTokens) * 100));

  return {
    lines: outputLines,
    plainText: outPlain,
    rawLines: inputLines.filter((l) => l.trim().length > 0).length,
    outLines: outputLines.length,
    rawTokens,
    outTokens,
    savedPct,
    secretsRedacted,
  };
}

function renderScrubLinesHtml(lines) {
  return lines
    .map((line) => {
      const escaped = escapeHtml(line).replace(
        /(\[REDACTED:[A-Z_]+\])/g,
        '<span class="scrub-redacted">$1</span>'
      );
      let cls = "scrub-line";
      if (/^(?:error\[|ERROR:|FAILED\b|\s*-->|\s*\|\s|\s*\d+\s*\|)/.test(line)) {
        cls += " scrub-line--error";
      } else if (/^\[AgentScrub:/.test(line)) {
        cls += " scrub-line--summary";
      } else if (/^\s*\.\.\./.test(line)) {
        cls += " scrub-line--muted";
      }
      return `<span class="${cls}">${escaped}</span>`;
    })
    .join("\n");
}

export function mountAgentScrubArtifact(container, { getLang, getStrings, onCopyText, onOpenLightbox }) {
  if (!container) return { refresh: () => {} };

  let mode = "stats";
  let presetKey = "cargo";
  let rawText = SCRUB_PRESETS.cargo.raw;
  const options = { redact: true, collapseProgress: true, dedupInfo: true };
  const resolveLang = () => (getLang ? getLang() : document.documentElement.lang || "en");

  const patchLiveOutput = () => {
    const res = runAgentScrubSample(rawText, options);
    const t = getStrings().artifacts.agentscrub;
    const summaryEl = container.querySelector("#scrub-summary-line");
    const rawTokEl = container.querySelector("#scrub-raw-tok");
    const outTokEl = container.querySelector("#scrub-out-tok");
    const outEl = container.querySelector("#scrub-output-code");
    if (summaryEl) {
      summaryEl.innerHTML = `
        <span>${escapeHtml(t.metricLines)}: <bdi dir="ltr">${res.rawLines} → ${res.outLines}</bdi></span>
        <span>${escapeHtml(t.metricTokens)}: <bdi dir="ltr">-${res.savedPct}% (~${res.outTokens})</bdi></span>
        <span>${escapeHtml(t.metricSecrets)}: <bdi dir="ltr">${res.secretsRedacted}</bdi></span>
      `;
    }
    if (rawTokEl) rawTokEl.textContent = `~${res.rawTokens} tok`;
    if (outTokEl) outTokEl.textContent = `~${res.outTokens} tok`;
    if (outEl) outEl.innerHTML = renderScrubLinesHtml(res.lines);
  };

  const render = (focusSelector = null) => {
    const lang = resolveLang();
    const t = getStrings().artifacts.agentscrub;
    const p = getStrings().projects;
    const tabsMarkup = `
      <div class="artifact-header">
        <div class="artifact-tabs" role="tablist" aria-label="AgentScrub views">
          <button type="button" role="tab" class="stage-tab ${mode === "stats" ? "is-active" : ""}" aria-selected="${mode === "stats"}" tabindex="${mode === "stats" ? "0" : "-1"}" data-mode="stats">
            ${escapeHtml(t.tabStats)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "sourced" ? "is-active" : ""}" aria-selected="${mode === "sourced"}" tabindex="${mode === "sourced" ? "0" : "-1"}" data-mode="sourced">
            ${escapeHtml(t.tabSourced)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "sample" ? "is-active" : ""}" aria-selected="${mode === "sample"}" tabindex="${mode === "sample" ? "0" : "-1"}" data-mode="sample">
            ${escapeHtml(t.tabSample)}
          </button>
        </div>
      </div>
    `;

    let bodyMarkup = "";
    if (mode === "stats") {
      const src = resolveAssetPath("assets/screenshots/agentscrub-stats.webp");
      const caption = t.statsCaption;
      bodyMarkup = `
        <div class="artifact-frame">
          <figure class="artifact-figure">
            <button type="button" class="artifact-shot-trigger" data-shot-open aria-label="${escapeHtml(p.openFullSize)}: ${escapeHtml(caption)}">
              <img class="artifact-shot-img" src="${src}" alt="${escapeHtml(caption)}" width="1960" height="800" loading="lazy" decoding="async">
            </button>
            <figcaption class="artifact-figcaption">
              <span>${renderBidiHtml(caption, lang)}</span>
              <button type="button" class="artifact-zoom-btn" data-shot-open>
                ${escapeHtml(p.openFullSize)}
              </button>
            </figcaption>
          </figure>
        </div>
      `;
    } else if (mode === "sourced") {
      bodyMarkup = `
        <div class="artifact-frame">
          <div class="code-specimen" dir="ltr">
            <div class="specimen-meta-bar">
              <span>$ cargo test 2&gt;&amp;1 | agentscrub --stats --summary-footer</span>
              <span class="specimen-stat">248 → 15 lines (-97.1%)</span>
            </div>
            <div class="specimen-split">
              <div class="specimen-pane">
                <div class="scrub-pane-head">
                  <span>${escapeHtml(t.beforeHeading)}</span>
                  <span>~9,908 tok</span>
                </div>
                <pre class="specimen-pre">${escapeHtml(SOURCED_AGENTSCRUB_RAW_EXCERPT)}</pre>
              </div>
              <div class="specimen-pane">
                <div class="scrub-pane-head">
                  <span>${escapeHtml(t.afterHeading)}</span>
                  <span>~290 tok</span>
                </div>
                <pre class="specimen-pre">${renderScrubLinesHtml(SOURCED_AGENTSCRUB_STDOUT)}</pre>
              </div>
            </div>
            <div class="specimen-stderr">${escapeHtml(SOURCED_AGENTSCRUB_STDERR)}</div>
          </div>
          <p class="artifact-figcaption"><span>${renderBidiHtml(t.sourcedCaption, lang)}</span></p>
        </div>
      `;
    } else {
      const res = runAgentScrubSample(rawText, options);
      bodyMarkup = `
        <div class="artifact-frame">
          <div class="sandbox-body">
            <p class="sandbox-note">${renderBidiHtml(t.sampleNote, lang)}</p>
            <div class="sandbox-controls">
              <div class="sandbox-group">
                ${Object.entries(SCRUB_PRESETS)
                  .map(
                    ([key, item]) => `
                      <button type="button" class="sandbox-chip ${presetKey === key ? "is-active" : ""}" data-preset="${key}">
                        ${escapeHtml(item.label)}
                      </button>
                    `
                  )
                  .join("")}
              </div>
              <button type="button" class="sandbox-chip" id="scrub-copy-btn">
                ${escapeHtml(t.copyBtn)}
              </button>
            </div>
            <div class="sandbox-group">
              <button type="button" class="sandbox-chip" data-stage="redact" aria-pressed="${options.redact}">
                ${escapeHtml(t.toggleRedact)}
              </button>
              <button type="button" class="sandbox-chip" data-stage="collapseProgress" aria-pressed="${options.collapseProgress}">
                ${escapeHtml(t.toggleProgress)}
              </button>
              <button type="button" class="sandbox-chip" data-stage="dedupInfo" aria-pressed="${options.dedupInfo}">
                ${escapeHtml(t.toggleDedup)}
              </button>
            </div>
            <div class="scrub-summary-line" id="scrub-summary-line">
              <span>${escapeHtml(t.metricLines)}: <bdi dir="ltr">${res.rawLines} → ${res.outLines}</bdi></span>
              <span>${escapeHtml(t.metricTokens)}: <bdi dir="ltr">-${res.savedPct}% (~${res.outTokens})</bdi></span>
              <span>${escapeHtml(t.metricSecrets)}: <bdi dir="ltr">${res.secretsRedacted}</bdi></span>
            </div>
            <div class="specimen-split">
              <div class="specimen-pane">
                <div class="scrub-pane-head">
                  <label for="scrub-input">${escapeHtml(t.inputLabel)}</label>
                  <span id="scrub-raw-tok">~${res.rawTokens} tok</span>
                </div>
                <textarea id="scrub-input" class="scrub-textarea" spellcheck="false" dir="ltr">${escapeHtml(rawText)}</textarea>
              </div>
              <div class="specimen-pane">
                <div class="scrub-pane-head">
                  <span>${escapeHtml(t.outputLabel)}</span>
                  <span id="scrub-out-tok">~${res.outTokens} tok</span>
                </div>
                <pre class="scrub-output" id="scrub-output-code" dir="ltr">${renderScrubLinesHtml(res.lines)}</pre>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `${tabsMarkup}${bodyMarkup}`;

    const selectMode = (next) => {
      if (next && next !== mode) {
        mode = next;
        render(`[data-mode="${next}"]`);
      }
    };

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => selectMode(btn.getAttribute("data-mode")));
    });
    wireArtifactTabKeyboard(container, selectMode);

    if (mode === "stats") {
      const src = resolveAssetPath("assets/screenshots/agentscrub-stats.webp");
      const caption = t.statsCaption;
      container.querySelectorAll("[data-shot-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (onOpenLightbox) onOpenLightbox({ src, alt: caption, caption }, btn);
        });
      });
    } else if (mode === "sample") {
      container.querySelectorAll("[data-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = btn.getAttribute("data-preset");
          if (next && SCRUB_PRESETS[next]) {
            presetKey = next;
            rawText = SCRUB_PRESETS[next].raw;
            render(`[data-preset="${next}"]`);
          }
        });
      });

      container.querySelectorAll("[data-stage]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-stage");
          if (key && Object.prototype.hasOwnProperty.call(options, key)) {
            options[key] = !options[key];
            btn.setAttribute("aria-pressed", String(options[key]));
            patchLiveOutput();
          }
        });
      });

      const input = container.querySelector("#scrub-input");
      if (input) {
        input.addEventListener("input", () => {
          rawText = input.value;
          patchLiveOutput();
        });
      }

      const copyBtn = container.querySelector("#scrub-copy-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          const res = runAgentScrubSample(rawText, options);
          if (onCopyText) onCopyText(res.plainText, copyBtn);
        });
      }
    }

    restoreFocus(container, focusSelector);
  };

  render();
  return { refresh: () => render() };
}

/* ==========================================================================
   2. BuildReap — Real v1.1.0 GUI/TUI Captures + Opt-In SHA-256 Plan Signer
   ========================================================================== */
const REAP_SAMPLE_TARGETS = [
  { id: "hf", path: "ai-models/huggingface/Llama-3.3-70B-Instruct", rule: "HuggingFace, 74d stale", mib: 640, shielded: false, reason: "" },
  { id: "rust", path: "aurora-engine/target", rule: "Rust, 68d stale", mib: 512, shielded: false, reason: "" },
  { id: "lms", path: "lmstudio/DeepSeek-R1-14B-GGUF", rule: "LM Studio, 63d stale", mib: 384, shielded: false, reason: "" },
  { id: "next", path: "docs-site/.next", rule: "Next.js, 45d stale", mib: 160, shielded: false, reason: "" },
  { id: "git-dirty", path: "active-service/target", rule: "Rust, Dirty Git Tree", mib: 128, shielded: true, reason: "Dirty Git Tree" },
  { id: "open-handle", path: "ml-pipeline/.venv", rule: "Python, Open Win32 Handle", mib: 192, shielded: true, reason: "Open Win32 Handle" },
];

async function sha256Hex(input) {
  const bytes = new TextEncoder().encode(input);
  if (typeof crypto !== "undefined" && crypto.subtle && typeof crypto.subtle.digest === "function") {
    const buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < bytes.length; i += 1) {
    h1 = Math.imul(h1 ^ bytes[i], 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (bytes[i] + i), 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`.repeat(4);
}

function formatMib(mib) {
  if (mib >= 1024) return `${(mib / 1024).toFixed(2)} GiB`;
  return `${mib} MiB`;
}

export function mountBuildReapArtifact(container, { getLang, getStrings, onOpenLightbox }) {
  if (!container) return { refresh: () => {} };

  let mode = "gui";
  const selectedIds = new Set(["hf", "rust", "lms"]);
  let planState = { status: "idle", digest: "", targetCount: 0, mib: 0 };
  const resolveLang = () => (getLang ? getLang() : document.documentElement.lang || "en");

  const computeSelection = () => {
    const chosen = REAP_SAMPLE_TARGETS.filter((t) => !t.shielded && selectedIds.has(t.id));
    const totalMib = chosen.reduce((sum, t) => sum + t.mib, 0);
    const maxMib = REAP_SAMPLE_TARGETS.filter((t) => !t.shielded).reduce((sum, t) => sum + t.mib, 0);
    return { chosen, totalMib, maxMib };
  };

  const renderPlanBoxHtml = (t) => {
    if (planState.status === "ready") {
      return `${escapeHtml(t.planReadyPrefix)} ${escapeHtml(planState.digest.slice(0, 24))}… (${planState.targetCount} ${escapeHtml(t.targetsUnit)}, ${formatMib(planState.mib)})`;
    }
    if (planState.status === "tampered") {
      return `ABORTED: plan_sha256 mismatch detected (expected ${escapeHtml(planState.digest.slice(0, 14))}…, tampered payload rejected before unlink)`;
    }
    if (planState.status === "stale") {
      return escapeHtml(t.planStale);
    }
    return escapeHtml(t.planIdle);
  };

  const updateSampleUi = () => {
    const t = getStrings().artifacts.buildreap;
    const { chosen, totalMib, maxMib } = computeSelection();
    const pct = maxMib > 0 ? Math.round((totalMib / maxMib) * 100) : 0;

    const totalEl = container.querySelector("#reap-selected-total");
    const meterEl = container.querySelector("#reap-meter-fill");
    const planEl = container.querySelector("#reap-plan-box");
    const signBtn = container.querySelector("#reap-sign-btn");
    const tamperBtn = container.querySelector("#reap-tamper-btn");

    if (totalEl) {
      totalEl.textContent = `${formatMib(totalMib)} (${chosen.length} ${t.targetsUnit})`;
    }
    if (meterEl) {
      meterEl.style.inlineSize = `${pct}%`;
    }
    if (signBtn) {
      signBtn.disabled = chosen.length === 0;
    }
    if (tamperBtn) {
      tamperBtn.disabled = planState.status !== "ready";
    }
    if (planEl) {
      planEl.className = `reap-plan-box${planState.status === "ready" ? " is-ready" : planState.status === "tampered" ? " is-tampered" : ""}`;
      planEl.innerHTML = renderPlanBoxHtml(t);
    }
  };

  const resolveShot = (currentMode, t) => {
    if (currentMode === "dark") {
      return {
        src: resolveAssetPath("assets/screenshots/buildreap-dark.webp"),
        caption: t.darkCaption,
        w: 1440,
        h: 900,
      };
    }
    if (currentMode === "tui") {
      return {
        src: resolveAssetPath("assets/screenshots/buildreap-tui.webp"),
        caption: t.tuiCaption,
        w: 1220,
        h: 760,
      };
    }
    return {
      src: resolveAssetPath("assets/screenshots/buildreap-dashboard.webp"),
      caption: t.guiCaption,
      w: 1440,
      h: 900,
    };
  };

  const render = (focusSelector = null) => {
    const lang = resolveLang();
    const t = getStrings().artifacts.buildreap;
    const p = getStrings().projects;

    const tabsMarkup = `
      <div class="artifact-header">
        <div class="artifact-tabs" role="tablist" aria-label="BuildReap views">
          <button type="button" role="tab" class="stage-tab ${mode === "gui" ? "is-active" : ""}" aria-selected="${mode === "gui"}" tabindex="${mode === "gui" ? "0" : "-1"}" data-mode="gui">
            ${escapeHtml(t.tabGui)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "dark" ? "is-active" : ""}" aria-selected="${mode === "dark"}" tabindex="${mode === "dark" ? "0" : "-1"}" data-mode="dark">
            ${escapeHtml(t.tabDark)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "tui" ? "is-active" : ""}" aria-selected="${mode === "tui"}" tabindex="${mode === "tui" ? "0" : "-1"}" data-mode="tui">
            ${escapeHtml(t.tabTui)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "sample" ? "is-active" : ""}" aria-selected="${mode === "sample"}" tabindex="${mode === "sample" ? "0" : "-1"}" data-mode="sample">
            ${escapeHtml(t.tabSample)}
          </button>
        </div>
      </div>
    `;

    let bodyMarkup = "";
    if (mode === "gui" || mode === "dark" || mode === "tui") {
      const shot = resolveShot(mode, t);
      bodyMarkup = `
        <div class="artifact-frame">
          <figure class="artifact-figure">
            <button type="button" class="artifact-shot-trigger" data-shot-open aria-label="${escapeHtml(p.openFullSize)}: ${escapeHtml(shot.caption)}">
              <img class="artifact-shot-img" src="${shot.src}" alt="${escapeHtml(shot.caption)}" width="${shot.w}" height="${shot.h}" loading="lazy" decoding="async">
            </button>
            <figcaption class="artifact-figcaption">
              <span>${renderBidiHtml(shot.caption, lang)}</span>
              <button type="button" class="artifact-zoom-btn" data-shot-open>
                ${escapeHtml(p.openFullSize)}
              </button>
            </figcaption>
          </figure>
        </div>
      `;
    } else {
      const { chosen, totalMib } = computeSelection();
      bodyMarkup = `
        <div class="artifact-frame">
          <div class="sandbox-body">
            <p class="sandbox-note">${renderBidiHtml(t.sampleNote, lang)}</p>
            <div class="reap-summary-row">
              <span>${escapeHtml(t.selectedLabel)}</span>
              <strong class="measured" id="reap-selected-total" dir="ltr">${formatMib(totalMib)} (${chosen.length} ${escapeHtml(t.targetsUnit)})</strong>
            </div>
            <div class="reap-meter" aria-hidden="true">
              <div class="reap-meter-fill" id="reap-meter-fill"></div>
            </div>
            <ul class="reap-list">
              ${REAP_SAMPLE_TARGETS.map((item) => {
                const checked = !item.shielded && selectedIds.has(item.id);
                return `
                  <li class="reap-item ${item.shielded ? "reap-item--shielded" : ""}">
                    <label class="reap-item-left">
                      <input
                        type="checkbox"
                        class="reap-check"
                        data-reap-id="${item.id}"
                        ${checked ? "checked" : ""}
                        ${item.shielded ? "disabled" : ""}
                      >
                      <span>
                        <span class="reap-path" dir="ltr">${escapeHtml(item.path)}</span>
                        <span class="reap-meta">${escapeHtml(item.rule)}</span>
                      </span>
                    </label>
                    ${
                      item.shielded
                        ? `<span class="reap-shield-note">${escapeHtml(t.shieldedTag)} (${escapeHtml(item.reason)})</span>`
                        : `<span class="reap-size" dir="ltr">${formatMib(item.mib)}</span>`
                    }
                  </li>
                `;
              }).join("")}
            </ul>
            <div class="sandbox-group">
              <button type="button" class="sandbox-btn sandbox-btn--primary" id="reap-sign-btn" ${chosen.length === 0 ? "disabled" : ""}>
                ${escapeHtml(t.generateBtn)}
              </button>
              <button type="button" class="sandbox-btn" id="reap-tamper-btn" ${planState.status !== "ready" ? "disabled" : ""}>
                ${escapeHtml(t.tamperBtn)}
              </button>
            </div>
            <div class="reap-plan-box ${planState.status === "ready" ? "is-ready" : planState.status === "tampered" ? "is-tampered" : ""}" id="reap-plan-box" dir="ltr">
              ${renderPlanBoxHtml(t)}
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `${tabsMarkup}${bodyMarkup}`;

    const selectMode = (next) => {
      if (next && next !== mode) {
        mode = next;
        render(`[data-mode="${next}"]`);
      }
    };

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => selectMode(btn.getAttribute("data-mode")));
    });
    wireArtifactTabKeyboard(container, selectMode);

    if (mode === "gui" || mode === "dark" || mode === "tui") {
      const shot = resolveShot(mode, t);
      container.querySelectorAll("[data-shot-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (onOpenLightbox) onOpenLightbox({ src: shot.src, alt: shot.caption, caption: shot.caption }, btn);
        });
      });
    } else {
      updateSampleUi();
      container.querySelectorAll("[data-reap-id]").forEach((input) => {
        input.addEventListener("change", () => {
          const id = input.getAttribute("data-reap-id");
          if (!id) return;
          if (input.checked) selectedIds.add(id);
          else selectedIds.delete(id);
          if (planState.status !== "idle") {
            planState = { status: "stale", digest: "", targetCount: 0, mib: 0 };
          }
          updateSampleUi();
        });
      });

      const signBtn = container.querySelector("#reap-sign-btn");
      if (signBtn) {
        signBtn.addEventListener("click", async () => {
          const { chosen, totalMib } = computeSelection();
          if (chosen.length === 0) return;
          const payload = chosen.map((c) => `${c.path}:${c.mib}`).join("|");
          const digest = await sha256Hex(payload);
          planState = { status: "ready", digest, targetCount: chosen.length, mib: totalMib };
          updateSampleUi();
        });
      }

      const tamperBtn = container.querySelector("#reap-tamper-btn");
      if (tamperBtn) {
        tamperBtn.addEventListener("click", () => {
          if (planState.status !== "ready") return;
          planState = { ...planState, status: "tampered" };
          updateSampleUi();
        });
      }
    }

    restoreFocus(container, focusSelector);
  };

  render();
  return { refresh: () => render() };
}

/* ==========================================================================
   3. AegisFiles — Real v1.3.3 Win11/RTL/Splash Captures + Arabic Search & .rnj v2
   ========================================================================== */
export function normalizeArabicSmart(text) {
  return String(text || "")
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .toLowerCase()
    .trim();
}

const INITIAL_AEGIS_FILES = [
  { id: 1, name: "أحمد_تقرير_الأمان_2026.txt", size: "59 B", note: "sha256:9d4a…" },
  { id: 2, name: "تقارير_المشروع_النهائية.md", size: "4.2 KB", note: "sha256:41bc…" },
  { id: 3, name: "release-v1.3.3-portable.zip.sha256", size: "106 B", note: "verified" },
  { id: 4, name: "Cargo.toml", size: "1.8 KB", note: "sha256:e812…" },
  { id: 5, name: "Launch_AegisFiles_Portable.cmd", size: "412 B", note: "0 reg writes" },
];

export function mountAegisFilesArtifact(container, { getLang, getStrings, onOpenLightbox }) {
  if (!container) return { refresh: () => {} };

  let userPickedMode = false;
  let mode = getLang && getLang() === "ar" ? "rtl" : "win11";
  let query = "";
  let files = INITIAL_AEGIS_FILES.map((item) => ({ ...item }));
  let undoStack = [];
  let journalKey = "journalIdle";

  const renderRowsHtml = (t) => {
    const normQuery = normalizeArabicSmart(query);
    const filtered = normQuery
      ? files.filter(
          (f) =>
            normalizeArabicSmart(f.name).includes(normQuery) ||
            normalizeArabicSmart(f.note).includes(normQuery)
        )
      : files;

    if (filtered.length === 0) {
      return {
        countText: `0/${files.length}`,
        html: `<li class="aegis-row"><span class="aegis-row-meta">${escapeHtml(t.noMatches)} "${escapeHtml(query)}"</span></li>`,
      };
    }

    return {
      countText: `${filtered.length}/${files.length}`,
      html: filtered
        .map(
          (item) => `
            <li class="aegis-row">
              <span class="aegis-filename" dir="auto">${escapeHtml(item.name)}</span>
              <span class="aegis-row-meta" dir="ltr">${escapeHtml(item.size)} (${escapeHtml(item.note)})</span>
            </li>
          `
        )
        .join(""),
    };
  };

  const patchSampleList = () => {
    const lang = getLang ? getLang() : document.documentElement.lang || "en";
    const t = getStrings().artifacts.aegisfiles;
    const { countText, html } = renderRowsHtml(t);
    const listEl = container.querySelector("#aegis-file-list");
    const countEl = container.querySelector("#aegis-count");
    const journalEl = container.querySelector("#aegis-journal-box");
    const undoBtn = container.querySelector("#aegis-undo-btn");
    if (listEl) listEl.innerHTML = html;
    if (countEl) countEl.textContent = countText;
    if (journalEl) {
      journalEl.innerHTML = renderBidiHtml(t[journalKey] || t.journalIdle, lang);
      journalEl.className = `aegis-journal-box${journalKey !== "journalIdle" ? " is-ready" : ""}`;
    }
    if (undoBtn) {
      undoBtn.disabled = undoStack.length === 0;
      undoBtn.textContent = `${t.undoBtn} (${undoStack.length})`;
    }
  };

  const resolveShot = (currentMode, t) => {
    if (currentMode === "rtl") {
      return {
        src: resolveAssetPath("assets/screenshots/aegisfiles-rtl.webp"),
        caption: t.rtlCaption,
        w: 1023,
        h: 607,
      };
    }
    if (currentMode === "splash") {
      return {
        src: resolveAssetPath("assets/screenshots/aegisfiles-splash.webp"),
        caption: t.splashCaption,
        w: 1040,
        h: 600,
      };
    }
    return {
      src: resolveAssetPath("assets/screenshots/aegisfiles-workspace.webp"),
      caption: t.win11Caption,
      w: 1023,
      h: 607,
    };
  };

  const render = (focusSelector = null) => {
    const lang = getLang ? getLang() : document.documentElement.lang || "en";
    if (!userPickedMode && getLang) {
      mode = lang === "ar" ? "rtl" : "win11";
    }
    const t = getStrings().artifacts.aegisfiles;
    const p = getStrings().projects;

    const tabsMarkup = `
      <div class="artifact-header">
        <div class="artifact-tabs" role="tablist" aria-label="AegisFiles views">
          <button type="button" role="tab" class="stage-tab ${mode === "win11" ? "is-active" : ""}" aria-selected="${mode === "win11"}" tabindex="${mode === "win11" ? "0" : "-1"}" data-mode="win11">
            ${escapeHtml(t.tabWin11)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "rtl" ? "is-active" : ""}" aria-selected="${mode === "rtl"}" tabindex="${mode === "rtl" ? "0" : "-1"}" data-mode="rtl">
            ${escapeHtml(t.tabRtl)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "splash" ? "is-active" : ""}" aria-selected="${mode === "splash"}" tabindex="${mode === "splash" ? "0" : "-1"}" data-mode="splash">
            ${escapeHtml(t.tabSplash)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "sample" ? "is-active" : ""}" aria-selected="${mode === "sample"}" tabindex="${mode === "sample" ? "0" : "-1"}" data-mode="sample">
            ${escapeHtml(t.tabSample)}
          </button>
        </div>
      </div>
    `;

    let bodyMarkup = "";
    if (mode === "win11" || mode === "rtl" || mode === "splash") {
      const shot = resolveShot(mode, t);
      bodyMarkup = `
        <div class="artifact-frame">
          <figure class="artifact-figure">
            <button type="button" class="artifact-shot-trigger" data-shot-open aria-label="${escapeHtml(p.openFullSize)}: ${escapeHtml(shot.caption)}">
              <img class="artifact-shot-img" src="${shot.src}" alt="${escapeHtml(shot.caption)}" width="${shot.w}" height="${shot.h}" loading="lazy" decoding="async">
            </button>
            <figcaption class="artifact-figcaption">
              <span>${renderBidiHtml(shot.caption, lang)}</span>
              <button type="button" class="artifact-zoom-btn" data-shot-open>
                ${escapeHtml(p.openFullSize)}
              </button>
            </figcaption>
          </figure>
        </div>
      `;
    } else {
      const { countText, html } = renderRowsHtml(t);
      bodyMarkup = `
        <div class="artifact-frame">
          <div class="sandbox-body">
            <p class="sandbox-note">${renderBidiHtml(t.sampleNote, lang)}</p>
            <div class="aegis-search-row">
              <input
                type="search"
                id="aegis-search-input"
                class="aegis-search-input"
                value="${escapeHtml(query)}"
                placeholder="${escapeHtml(t.searchPlaceholder)}"
                aria-label="${escapeHtml(t.searchAria)}"
                autocomplete="off"
              >
              <span class="aegis-count" id="aegis-count" dir="ltr">${countText}</span>
            </div>
            <div class="sandbox-group">
              <button type="button" class="sandbox-chip ${query === "احمد" ? "is-active" : ""}" data-quick-query="احمد" lang="ar">احمد = أحمد</button>
              <button type="button" class="sandbox-chip ${query === "النهائيه" ? "is-active" : ""}" data-quick-query="النهائيه" lang="ar">النهائيه = النهائية</button>
              <button type="button" class="sandbox-chip ${query === "sha256" ? "is-active" : ""}" data-quick-query="sha256">sha256</button>
              <button type="button" class="sandbox-chip ${query === "" ? "is-active" : ""}" data-quick-query="">${escapeHtml(t.allBtn)}</button>
            </div>
            <ul class="aegis-list" id="aegis-file-list">${html}</ul>
            <div class="sandbox-group">
              <button type="button" class="sandbox-btn sandbox-btn--primary" id="aegis-rename-btn">${escapeHtml(t.renameBtn)}</button>
              <button type="button" class="sandbox-btn" id="aegis-undo-btn" ${undoStack.length === 0 ? "disabled" : ""}>${escapeHtml(t.undoBtn)} (${undoStack.length})</button>
            </div>
            <div class="aegis-journal-box ${journalKey !== "journalIdle" ? "is-ready" : ""}" id="aegis-journal-box">
              ${renderBidiHtml(t[journalKey] || t.journalIdle, lang)}
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `${tabsMarkup}${bodyMarkup}`;

    const selectMode = (next) => {
      if (next && next !== mode) {
        userPickedMode = true;
        mode = next;
        render(`[data-mode="${next}"]`);
      }
    };

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => selectMode(btn.getAttribute("data-mode")));
    });
    wireArtifactTabKeyboard(container, selectMode);

    if (mode === "win11" || mode === "rtl" || mode === "splash") {
      const shot = resolveShot(mode, t);
      container.querySelectorAll("[data-shot-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (onOpenLightbox) onOpenLightbox({ src: shot.src, alt: shot.caption, caption: shot.caption }, btn);
        });
      });
    } else {
      const input = container.querySelector("#aegis-search-input");
      if (input) {
        input.addEventListener("input", () => {
          query = input.value;
          patchSampleList();
        });
      }

      container.querySelectorAll("[data-quick-query]").forEach((btn) => {
        btn.addEventListener("click", () => {
          query = btn.getAttribute("data-quick-query") || "";
          if (input) input.value = query;
          container.querySelectorAll("[data-quick-query]").forEach((b) => {
            b.classList.toggle("is-active", (b.getAttribute("data-quick-query") || "") === query);
          });
          patchSampleList();
        });
      });

      const renameBtn = container.querySelector("#aegis-rename-btn");
      if (renameBtn) {
        renameBtn.addEventListener("click", () => {
          const prevName = files[0].name;
          undoStack.push(prevName);
          const rev = undoStack.length;
          files[0].name = `أحمد_تقرير_الأمان_v${rev + 1}.txt`;
          journalKey = "journalRenamed";
          patchSampleList();
        });
      }

      const undoBtn = container.querySelector("#aegis-undo-btn");
      if (undoBtn) {
        undoBtn.addEventListener("click", () => {
          if (undoStack.length === 0) return;
          files[0].name = undoStack.pop();
          journalKey = "journalUndone";
          patchSampleList();
        });
      }
    }

    restoreFocus(container, focusSelector);
  };

  render();
  return { refresh: () => render() };
}

/* ==========================================================================
   4. ClipAegis — Real v1.2.0 Light/Dark/RTL Captures + Verified Vault & MCP Spec
   ========================================================================== */
const CLIPAEGIS_FIREWALL_SPEC = [
  "1. Win32 clipboard hook (honors Win11 exclusion flags & password managers)",
  "2. 65-rule DFA secret filter + Luhn, BIP-39 & URL-auth checks in RAM",
  "3. Matched secret -> kept off disk, auto-cleared after 30s, BiDi/C1 sanitized",
  "4. DPAPI (CryptProtectData) + AES-256-GCM vault with Zeroizing keys",
  "5. Offline WinRT OCR (EN/AR) · Ctrl+Shift+R Smart Paste · 9.52 ms Panic Wipe",
].join("\n");

const CLIPAEGIS_MCP_TOOLS_SPEC = [
  "list_recent_clips      -> returns metadata & redacted previews only",
  "search_clips           -> local query across encrypted history",
  "get_clip_redacted      -> masks tokens before returning to agent",
  "sanitize_text_for_ai   -> runs 65-rule DFA redactor over arbitrary text",
  "vault_security_status  -> reports DPAPI/AES status & filter counts",
].join("\n");

export function mountClipAegisArtifact(container, { getLang, getStrings, onOpenLightbox }) {
  if (!container) return { refresh: () => {} };

  let userPickedMode = false;
  let mode = getLang && getLang() === "ar" ? "rtl" : "light";

  const resolveShot = (currentMode, t) => {
    if (currentMode === "dark") {
      return {
        src: resolveAssetPath("assets/screenshots/clipaegis-dark.webp"),
        caption: t.darkCaption,
        w: 1360,
        h: 840,
      };
    }
    if (currentMode === "rtl") {
      return {
        src: resolveAssetPath("assets/screenshots/clipaegis-rtl.webp"),
        caption: t.rtlCaption,
        w: 1360,
        h: 840,
      };
    }
    return {
      src: resolveAssetPath("assets/screenshots/clipaegis-light.webp"),
      caption: t.lightCaption,
      w: 1360,
      h: 840,
    };
  };

  const render = (focusSelector = null) => {
    const lang = getLang ? getLang() : document.documentElement.lang || "en";
    if (!userPickedMode && getLang) {
      mode = lang === "ar" ? "rtl" : "light";
    }
    const t = getStrings().artifacts.clipaegis;
    const p = getStrings().projects;

    const tabsMarkup = `
      <div class="artifact-header">
        <div class="artifact-tabs" role="tablist" aria-label="ClipAegis views">
          <button type="button" role="tab" class="stage-tab ${mode === "light" ? "is-active" : ""}" aria-selected="${mode === "light"}" tabindex="${mode === "light" ? "0" : "-1"}" data-mode="light">
            ${escapeHtml(t.tabLight)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "dark" ? "is-active" : ""}" aria-selected="${mode === "dark"}" tabindex="${mode === "dark" ? "0" : "-1"}" data-mode="dark">
            ${escapeHtml(t.tabDark)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "rtl" ? "is-active" : ""}" aria-selected="${mode === "rtl"}" tabindex="${mode === "rtl" ? "0" : "-1"}" data-mode="rtl">
            ${escapeHtml(t.tabRtl)}
          </button>
          <button type="button" role="tab" class="stage-tab ${mode === "vault" ? "is-active" : ""}" aria-selected="${mode === "vault"}" tabindex="${mode === "vault" ? "0" : "-1"}" data-mode="vault">
            ${escapeHtml(t.tabVault)}
          </button>
        </div>
      </div>
    `;

    let bodyMarkup = "";
    if (mode === "light" || mode === "dark" || mode === "rtl") {
      const shot = resolveShot(mode, t);
      bodyMarkup = `
        <div class="artifact-frame">
          <figure class="artifact-figure">
            <button type="button" class="artifact-shot-trigger" data-shot-open aria-label="${escapeHtml(p.openFullSize)}: ${escapeHtml(shot.caption)}">
              <img class="artifact-shot-img" src="${shot.src}" alt="${escapeHtml(shot.caption)}" width="${shot.w}" height="${shot.h}" loading="lazy" decoding="async">
            </button>
            <figcaption class="artifact-figcaption">
              <span>${renderBidiHtml(shot.caption, lang)}</span>
              <button type="button" class="artifact-zoom-btn" data-shot-open>
                ${escapeHtml(p.openFullSize)}
              </button>
            </figcaption>
          </figure>
        </div>
      `;
    } else {
      bodyMarkup = `
        <div class="artifact-frame">
          <div class="code-specimen">
            <div class="specimen-meta-bar">
              <span dir="ltr">byahmadammar/clipaegis · v1.2.0</span>
              <span class="specimen-stat" dir="ltr">65 DFA rules · BiDi/C1 · 5 stdio tools</span>
            </div>
            <div class="specimen-split">
              <div class="specimen-pane">
                <div class="scrub-pane-head">
                  <span>${escapeHtml(t.vaultLeftHeading)}</span>
                  <span dir="ltr">DPAPI + AES-256-GCM</span>
                </div>
                <pre class="specimen-pre" dir="ltr">${escapeHtml(CLIPAEGIS_FIREWALL_SPEC)}</pre>
              </div>
              <div class="specimen-pane">
                <div class="scrub-pane-head">
                  <span>${escapeHtml(t.vaultRightHeading)}</span>
                  <span dir="ltr">clipaegis mcp</span>
                </div>
                <pre class="specimen-pre" dir="ltr">${escapeHtml(CLIPAEGIS_MCP_TOOLS_SPEC)}</pre>
              </div>
            </div>
          </div>
          <div class="artifact-figcaption">
            <span>${renderBidiHtml(t.vaultCaption, lang)}</span>
          </div>
        </div>
      `;
    }

    container.innerHTML = `${tabsMarkup}${bodyMarkup}`;

    const selectMode = (next) => {
      if (next && next !== mode) {
        userPickedMode = true;
        mode = next;
        render(`[data-mode="${next}"]`);
      }
    };

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => selectMode(btn.getAttribute("data-mode")));
    });
    wireArtifactTabKeyboard(container, selectMode);

    if (mode === "light" || mode === "dark" || mode === "rtl") {
      const shot = resolveShot(mode, t);
      container.querySelectorAll("[data-shot-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (onOpenLightbox) onOpenLightbox({ src: shot.src, alt: shot.caption, caption: shot.caption }, btn);
        });
      });
    }

    restoreFocus(container, focusSelector);
  };

  render();
  return { refresh: () => render() };
}


