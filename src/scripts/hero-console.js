/**
 * Interactive Hero Systems Console — Ahmed Ammar (@byahmadammar)
 * Real, hands-on command runner and tool inspector directly above the fold.
 * - Click any tool tab to execute its grounded CLI inspection output immediately.
 * - Type real commands (help, ls, whoami, agentscrub, buildreap, aegisfiles, clipaegis,
 *   persistwatch, netledger, installdiff, projmedic, scoop, oss, open <tool>, demo <tool>,
 *   theme, lang, clear) with Tab autocomplete and Up/Down command history.
 * - Zero external dependencies; strict XSS escaping; full EN/AR bilingual chrome.
 */

import { escapeHtml } from "./sanitize.js";

const CONSOLE_TOOLS = [
  {
    id: "agentscrub",
    cmd: "agentscrub --stats --summary-footer",
    metric: "248 -> 15 lines",
    delta: "-97.1% tokens",
    hasDemo: true,
    lines: [
      { kind: "cmd", text: "$ cargo test 2>&1 | agentscrub --stats --summary-footer" },
      { kind: "muted", text: "  ANSI=604 stripped | Progress=139 collapsed | Dedup=194 | ErrorCtx=10" },
      { kind: "warn", text: "  OPENAI_API_KEY=[REDACTED:OPENAI_KEY]" },
      { kind: "warn", text: "  DATABASE_URL=postgres://admin:[REDACTED:URL_CREDENTIALS]@db.internal:5432/prod" },
      { kind: "err", text: "  error[E0382]: borrow of moved value: `payload` (src/worker.rs:42:18)" },
      { kind: "ok", text: "  [AgentScrub: 248 -> 15 lines | ~9,908 -> ~290 tokens (-97.1%) | 2 redacted]" },
    ],
  },
  {
    id: "buildreap",
    cmd: "buildreap scan D:\\Projects --older-than 14d",
    metric: "74 rules",
    delta: "SHA-256 + TOCTOU",
    hasDemo: true,
    lines: [
      { kind: "cmd", text: "$ buildreap scan D:\\Projects --older-than 14d" },
      { kind: "info", text: "  engine: Win32 GetCompressedFileSizeW + GetFileInformationByHandle" },
      { kind: "muted", text: "  rules:  59 project manifests | 10 package caches | 5 local AI caches" },
      { kind: "ok", text: "  dedup:  NTFS hardlinks & pnpm stores excluded from reclaim total" },
      { kind: "warn", text: "  shield: dirty Git trees, Restart Manager handles, keep_list.json locked" },
      { kind: "ok", text: "  guard:  dry-run plan_sha256 + FILE_FLAG_OPEN_REPARSE_POINT (56 tests)" },
    ],
  },
  {
    id: "aegisfiles",
    cmd: "aegisfiles --ce-doctor",
    metric: "v1.3.2",
    delta: "0 reg writes",
    hasDemo: true,
    lines: [
      { kind: "cmd", text: "$ aegisfiles --ce-doctor" },
      { kind: "ok", text: "  [OK] static CRT (+crt-static) | .portable mode | 0 Registry / AppData writes" },
      { kind: "ok", text: "  [OK] Everything WM_COPYDATA IPC (~1 ms search, native fallback armed)" },
      { kind: "ok", text: "  [OK] Arabic RTL: normalization (أ/إ/آ -> ا, ة <-> ه) & F2 BiDi strip" },
      { kind: "ok", text: "  [OK] Recovery journals clean (.rnj v2 rename, .jrn copy/move, handle Ctrl+Z)" },
      { kind: "info", text: "  [OK] MCP stdio (--ce-mcp): read-only (search_everything, ce_doctor, verify_sha256)" },
    ],
  },
  {
    id: "clipaegis",
    cmd: "clipaegis mcp --status",
    metric: "65 DFA rules",
    delta: "9.52 ms wipe",
    hasDemo: false,
    lines: [
      { kind: "cmd", text: "$ clipaegis mcp" },
      { kind: "ok", text: "  vault:  DPAPI (CryptProtectData) + AES-256-GCM | Zeroizing key schedules" },
      { kind: "warn", text: "  filter: 65-rule DFA Secret Firewall + Luhn/BIP-39 -> 0 raw secrets on disk" },
      { kind: "info", text: "  ocr:    offline WinRT Windows.Media.Ocr (EN & AR) + Smart Paste (Ctrl+Shift+R)" },
      { kind: "ok", text: "  wipe:   Panic Wipe armed (Ctrl+Alt+Backspace x2, 9.52 ms measured v1.1.0)" },
      { kind: "muted", text: "  tests:  78/78 workspace & adversarial tests passing | 5 redacted MCP tools" },
    ],
  },
  {
    id: "persistwatch",
    cmd: "persistwatch scan --collectors run-keys,services,ifeo",
    metric: "7 collectors",
    delta: "KEY_READ only",
    hasDemo: false,
    lines: [
      { kind: "cmd", text: "$ persistwatch scan --collectors run-keys,services,ifeo,winlogon --min-risk high" },
      { kind: "info", text: "  mode:   strictly read-only (KEY_READ / GENERIC_READ, zero binary execution)" },
      { kind: "muted", text: "  scope:  Run/RunOnce, .lnk/.url parser, Tasks XML, Services, Winlogon, IFEO, Ext" },
      { kind: "ok", text: "  trust:  WinVerifyTrust + CryptCATAdmin Authenticode & 64 KiB streaming SHA-256" },
      { kind: "warn", text: "  score:  explainable 0-100 MITRE ATT&CK risk engine + baseline drift diffing" },
    ],
  },
  {
    id: "netledger",
    cmd: "netledger --no-dns watch --json",
    metric: "0 drivers",
    delta: "SQLite WAL",
    hasDemo: false,
    lines: [
      { kind: "cmd", text: "$ netledger --no-dns watch --json" },
      { kind: "ok", text: "  capture: Windows IP Helper APIs (TCPv4/TCPv6) | no kernel driver, no SetTcpEntry" },
      { kind: "info", text: "  verify:  owning binary SHA-256 + offline WinVerifyTrust (cache-only)" },
      { kind: "muted", text: "  store:   per-process SQLite WAL baseline | --no-dns air-gap safe" },
      { kind: "ok", text: "  output:  ratatui TUI + CSV / JSON / NDJSON alert exports" },
    ],
  },
  {
    id: "installdiff",
    cmd: "installdiff watch -- .\\MyAppSetup.exe /S",
    metric: "8 scopes",
    delta: "undo .reg",
    hasDemo: false,
    lines: [
      { kind: "cmd", text: "$ installdiff watch -- .\\MyAppSetup.exe /S" },
      { kind: "info", text: "  scopes: Uninstall keys (x64/x86), Services, Tasks XML, Startup, Reg, PATH, hosts, dirs" },
      { kind: "muted", text: "  filter: MuiCache, BagMRU, UserAssist, RecentDocs & transient mtime noise dropped" },
      { kind: "ok", text: "  diff:   semantic PATH & hosts delta + reviewable rollback.reg generated" },
    ],
  },
  {
    id: "projmedic",
    cmd: "projmedic inspect MyEdit.prproj -s /media/raid --lang ar",
    metric: "BLAKE3",
    delta: "0 unsafe",
    hasDemo: false,
    lines: [
      { kind: "cmd", text: "$ projmedic inspect MyEdit.prproj -s /media/raid --lang ar" },
      { kind: "ok", text: "  parse:  offline gzip/XML .prproj graph (nested sequences) | #![forbid(unsafe_code)]" },
      { kind: "info", text: "  relink: parallel rayon + partial BLAKE3 (head/mid/tail 64 KiB) for moved/renamed media" },
      { kind: "ok", text: "  repair: byte-span XML patch preserving untouched Adobe XML + BLAKE3 backup" },
      { kind: "muted", text: "  ui:     CLI + bilingual EN/AR RTL egui desktop app + offline HTML/MD/JSON reports" },
    ],
  },
];

const COMMAND_NAMES = [
  "help",
  "ls",
  "whoami",
  "oss",
  "scoop",
  "agentscrub",
  "buildreap",
  "aegisfiles",
  "clipaegis",
  "persistwatch",
  "netledger",
  "installdiff",
  "projmedic",
  "open",
  "demo",
  "theme",
  "lang",
  "clear",
];

function renderLinesHtml(lines) {
  return lines
    .map((line) => {
      const cls = line.kind ? `hc-line hc-line--${line.kind}` : "hc-line";
      return `<div class="${cls}">${escapeHtml(line.text)}</div>`;
    })
    .join("");
}

export function mountHeroConsole(rootEl, {
  projects,
  ossGroups,
  profile,
  uiIcons,
  getStrings,
  onOpenProject,
  onJumpToDemo,
  onCopyText,
  onToggleTheme,
  onToggleLang,
}) {
  if (!rootEl) {
    return { refresh: () => {}, focusInput: () => {}, runCommand: () => {} };
  }

  let activeToolId = CONSOLE_TOOLS[0].id;
  let outputLines = [...CONSOLE_TOOLS[0].lines];
  let activeMetric = CONSOLE_TOOLS[0].metric;
  let activeDelta = CONSOLE_TOOLS[0].delta;
  const history = [];
  let historyIdx = -1;

  const findTool = (id) => CONSOLE_TOOLS.find((t) => t.id === id) || null;
  const findProject = (id) => projects.find((p) => p.id === id) || null;

  const selectTool = (toolId, { focusTab = false } = {}) => {
    const tool = findTool(toolId);
    if (!tool) return;
    activeToolId = tool.id;
    outputLines = [...tool.lines];
    activeMetric = tool.metric;
    activeDelta = tool.delta;
    renderOutputOnly();
    syncToolTabs();
    syncFooterActions();
    if (focusTab) {
      const tab = rootEl.querySelector(`[data-hc-tool="${tool.id}"]`);
      if (tab) tab.focus({ preventScroll: true });
    }
  };

  const executeCommand = (rawInput) => {
    const trimmed = String(rawInput || "").trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyIdx = history.length;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = (parts[1] || "").toLowerCase();

    if (cmd === "clear" || cmd === "cls") {
      outputLines = [{ kind: "muted", text: "Buffer cleared. Type `help` or click a tool above." }];
      activeMetric = "ready";
      activeDelta = "idle";
      renderOutputOnly();
      return;
    }

    if (cmd === "help" || cmd === "?") {
      outputLines = [
        { kind: "cmd", text: `$ ${trimmed}` },
        { kind: "info", text: "  tools:   agentscrub | buildreap | aegisfiles | clipaegis" },
        { kind: "info", text: "           persistwatch | netledger | installdiff | projmedic" },
        { kind: "muted", text: "  inspect: ls | whoami | oss | scoop | open <tool> | demo <tool>" },
        { kind: "muted", text: "  shell:   theme | lang | clear  (Tab completes, Up/Down history)" },
      ];
      activeMetric = `${CONSOLE_TOOLS.length} tools`;
      activeDelta = "interactive";
      renderOutputOnly();
      return;
    }

    if (cmd === "ls" || cmd === "tools") {
      outputLines = [
        { kind: "cmd", text: `$ ${trimmed}` },
        ...projects.map((p) => ({
          kind: p.publiclyIndexed ? "ok" : "muted",
          text: `  ${p.id.padEnd(19)} ${String(p.primaryLanguage).padEnd(8)} ${p.status.en}`,
        })),
      ];
      activeMetric = `${projects.length} repos`;
      activeDelta = "9 public";
      renderOutputOnly();
      return;
    }

    if (cmd === "whoami") {
      outputLines = [
        { kind: "cmd", text: `$ ${trimmed}` },
        { kind: "ok", text: "  Ahmed Ammar (@byahmadammar) — Egypt" },
        { kind: "info", text: "  Focus: Rust, Windows/NTFS internals, defensive security, Arabic RTL" },
        { kind: "muted", text: "  OSS:   3 shipped fixes in gelenmedya/rustyfiles, 3 open PRs (jj, osv-scalibr, osquery)" },
        { kind: "muted", text: `  Web:   ${profile.githubUrl}` },
      ];
      activeMetric = "Rust / Win32";
      activeDelta = "Egypt";
      renderOutputOnly();
      return;
    }

    if (cmd === "scoop") {
      outputLines = [
        { kind: "cmd", text: `$ ${trimmed}` },
        { kind: "ok", text: `  ${profile.scoopCommand}` },
        { kind: "info", text: "  scoop install byahmadammar/aegisfiles byahmadammar/buildreap byahmadammar/clipaegis" },
        { kind: "muted", text: "  Pinned SHA-256 verification + isolated portable data\\ directories." },
      ];
      activeMetric = "3 packages";
      activeDelta = "SHA-256";
      renderOutputOnly();
      return;
    }

    if (cmd === "oss") {
      const shipped = ossGroups.find((g) => g.statusType === "shipped")?.entries || [];
      const openPrs = ossGroups.find((g) => g.statusType === "open")?.entries || [];
      outputLines = [
        { kind: "cmd", text: `$ ${trimmed}` },
        ...shipped.map((e) => ({ kind: "ok", text: `  [SHIPPED] ${e.repo} ${e.prLabel} (${e.version.en})` })),
        ...openPrs.map((e) => ({ kind: "warn", text: `  [OPEN]    ${e.repo} ${e.prLabel}` })),
      ];
      activeMetric = "3 shipped";
      activeDelta = "3 open PRs";
      renderOutputOnly();
      return;
    }

    if (cmd === "theme") {
      const next = onToggleTheme ? onToggleTheme() : "dark";
      outputLines = [
        { kind: "cmd", text: `$ ${trimmed}` },
        { kind: "ok", text: `  theme switched -> ${next}` },
      ];
      renderOutputOnly();
      return;
    }

    if (cmd === "lang") {
      const next = onToggleLang ? onToggleLang() : "en";
      outputLines = [
        { kind: "cmd", text: `$ ${trimmed}` },
        { kind: "ok", text: `  language switched -> ${next === "ar" ? "ar (RTL)" : "en (LTR)"}` },
      ];
      renderOutputOnly();
      return;
    }

    if (cmd === "open" || cmd === "inspect") {
      const target = findProject(arg || activeToolId);
      if (target) {
        outputLines = [
          { kind: "cmd", text: `$ ${trimmed}` },
          { kind: "ok", text: `  opening architecture spec: ${target.name}` },
        ];
        renderOutputOnly();
        if (onOpenProject) onOpenProject(target.id, rootEl.querySelector("#hc-input"));
      } else {
        outputLines = [
          { kind: "cmd", text: `$ ${trimmed}` },
          { kind: "err", text: `  unknown project "${arg}". Run \`ls\` to list valid ids.` },
        ];
        renderOutputOnly();
      }
      return;
    }

    if (cmd === "demo") {
      const targetId = arg || activeToolId;
      const tool = findTool(targetId);
      if (tool && tool.hasDemo) {
        outputLines = [
          { kind: "cmd", text: `$ ${trimmed}` },
          { kind: "ok", text: `  jumping to interactive ${tool.id} sandbox…` },
        ];
        renderOutputOnly();
        if (onJumpToDemo) onJumpToDemo(tool.id);
      } else {
        outputLines = [
          { kind: "cmd", text: `$ ${trimmed}` },
          { kind: "warn", text: "  live browser demos available for: agentscrub, buildreap, aegisfiles" },
        ];
        renderOutputOnly();
      }
      return;
    }

    const matchedTool = findTool(cmd);
    if (matchedTool) {
      activeToolId = matchedTool.id;
      outputLines = [
        { kind: "cmd", text: `$ ${trimmed}` },
        ...matchedTool.lines.slice(1),
      ];
      activeMetric = matchedTool.metric;
      activeDelta = matchedTool.delta;
      renderOutputOnly();
      syncToolTabs();
      syncFooterActions();
      return;
    }

    outputLines = [
      { kind: "cmd", text: `$ ${trimmed}` },
      { kind: "err", text: `  command not found: ${cmd}` },
      { kind: "muted", text: "  Try `help`, `ls`, `agentscrub`, `buildreap`, `aegisfiles`, or `clipaegis`." },
    ];
    renderOutputOnly();
  };

  const renderOutputOnly = () => {
    const outEl = rootEl.querySelector("#hc-output");
    const metricEl = rootEl.querySelector("#hc-metric");
    const deltaEl = rootEl.querySelector("#hc-delta");
    if (outEl) {
      outEl.innerHTML = renderLinesHtml(outputLines);
      outEl.scrollTop = outEl.scrollHeight;
    }
    if (metricEl) metricEl.textContent = activeMetric;
    if (deltaEl) deltaEl.textContent = activeDelta;
  };

  const syncToolTabs = () => {
    rootEl.querySelectorAll("[data-hc-tool]").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-hc-tool") === activeToolId;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", String(isCurrent));
    });
  };

  const syncFooterActions = () => {
    const t = getStrings().hero;
    const tool = findTool(activeToolId) || CONSOLE_TOOLS[0];
    const project = findProject(tool.id);
    const demoBtn = rootEl.querySelector("#hc-demo-btn");
    const specsBtn = rootEl.querySelector("#hc-specs-btn");
    const copyBtn = rootEl.querySelector("#hc-copy-btn");

    if (specsBtn && project) {
      specsBtn.setAttribute("data-hc-inspect", project.id);
      const span = specsBtn.querySelector("span");
      if (span) span.textContent = `${t.consoleSpecs}: ${project.name}`;
    }
    if (copyBtn && project) {
      const cmdToCopy = project.runSnippet || project.installSnippet || tool.cmd;
      copyBtn.setAttribute("data-copy-text", cmdToCopy);
    }
    if (demoBtn) {
      demoBtn.hidden = !tool.hasDemo;
    }
  };

  const renderShell = () => {
    const t = getStrings().hero;
    const activeTool = findTool(activeToolId) || CONSOLE_TOOLS[0];
    const activeProject = findProject(activeTool.id);
    const copyCmd = activeProject?.runSnippet || activeProject?.installSnippet || activeTool.cmd;

    rootEl.innerHTML = `
      <div class="instrument-head">
        <div class="hc-head-id">
          <span class="instrument-handle measured" dir="ltr">@byahmadammar</span>
          <span class="instrument-location">${escapeHtml(t.location)}</span>
        </div>
        <div class="hc-head-readout" dir="ltr">
          <span class="hc-metric measured" id="hc-metric">${escapeHtml(activeMetric)}</span>
          <span class="hc-delta measured" id="hc-delta">${escapeHtml(activeDelta)}</span>
        </div>
      </div>

      <div class="hc-tool-strip" role="group" aria-label="${escapeHtml(t.consoleToolsAria)}">
        ${CONSOLE_TOOLS.map(
          (tool) => `
            <button
              type="button"
              class="hc-tool-pill${tool.id === activeToolId ? " is-active" : ""}"
              data-hc-tool="${escapeHtml(tool.id)}"
              aria-pressed="${tool.id === activeToolId ? "true" : "false"}"
              dir="ltr"
            >${escapeHtml(tool.id)}</button>
          `
        ).join("")}
      </div>

      <div
        class="hc-output"
        id="hc-output"
        dir="ltr"
        role="log"
        aria-live="polite"
        aria-label="${escapeHtml(t.consoleOutputAria)}"
      >${renderLinesHtml(outputLines)}</div>

      <form class="hc-prompt-bar" id="hc-form" autocomplete="off">
        <label class="sr-only" for="hc-input">${escapeHtml(t.consoleInputLabel)}</label>
        <span class="hc-prompt-sigil measured" aria-hidden="true" dir="ltr">$</span>
        <input
          type="text"
          id="hc-input"
          class="hc-input"
          dir="ltr"
          spellcheck="false"
          autocomplete="off"
          placeholder="${escapeHtml(t.consolePlaceholder)}"
        >
        <button type="submit" class="hc-run-btn" id="hc-run-btn">
          ${escapeHtml(t.consoleRun)}
        </button>
      </form>

      <div class="hc-footer-bar">
        <div class="hc-footer-actions">
          <button
            type="button"
            class="hc-foot-btn"
            id="hc-specs-btn"
            data-hc-inspect="${escapeHtml(activeTool.id)}"
          >
            ${uiIcons.layers}
            <span>${escapeHtml(t.consoleSpecs)}: ${escapeHtml(activeProject ? activeProject.name : activeTool.id)}</span>
          </button>
          <button
            type="button"
            class="hc-foot-btn"
            id="hc-demo-btn"
            ${activeTool.hasDemo ? "" : "hidden"}
          >
            ${uiIcons.terminal}
            <span>${escapeHtml(t.consoleTryDemo)}</span>
          </button>
          <button
            type="button"
            class="hc-foot-btn copy-btn"
            id="hc-copy-btn"
            data-copy-text="${escapeHtml(copyCmd)}"
          >
            ${uiIcons.copy}
            <span>${escapeHtml(t.consoleCopyCmd)}</span>
          </button>
        </div>
        <span class="hc-hint measured" dir="ltr">Tab / ↑↓ / help</span>
      </div>
    `;

    rootEl.querySelectorAll("[data-hc-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-hc-tool");
        if (id) selectTool(id, { focusTab: true });
      });
    });

    const form = rootEl.querySelector("#hc-form");
    const input = rootEl.querySelector("#hc-input");

    if (form && input) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const val = input.value;
        input.value = "";
        executeCommand(val);
      });

      input.addEventListener("keydown", (event) => {
        if (event.key === "ArrowUp") {
          if (history.length > 0) {
            event.preventDefault();
            historyIdx = Math.max(0, historyIdx - 1);
            input.value = history[historyIdx] || "";
          }
        } else if (event.key === "ArrowDown") {
          if (history.length > 0) {
            event.preventDefault();
            historyIdx = Math.min(history.length, historyIdx + 1);
            input.value = historyIdx < history.length ? history[historyIdx] : "";
          }
        } else if (event.key === "Tab") {
          const val = input.value.trim().toLowerCase();
          if (!val) return;
          const parts = val.split(/\s+/);
          if (parts.length === 1) {
            const match = COMMAND_NAMES.find((c) => c.startsWith(parts[0]));
            if (match) {
              event.preventDefault();
              input.value = match;
            }
          } else if (parts.length === 2 && (parts[0] === "open" || parts[0] === "inspect" || parts[0] === "demo")) {
            const match = projects.find((p) => p.id.startsWith(parts[1]));
            if (match) {
              event.preventDefault();
              input.value = `${parts[0]} ${match.id}`;
            }
          }
        }
      });
    }

    const specsBtn = rootEl.querySelector("#hc-specs-btn");
    if (specsBtn) {
      specsBtn.addEventListener("click", () => {
        const id = specsBtn.getAttribute("data-hc-inspect") || activeToolId;
        if (onOpenProject) onOpenProject(id, specsBtn);
      });
    }

    const demoBtn = rootEl.querySelector("#hc-demo-btn");
    if (demoBtn) {
      demoBtn.addEventListener("click", () => {
        if (onJumpToDemo) onJumpToDemo(activeToolId);
      });
    }

    const copyBtn = rootEl.querySelector("#hc-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = copyBtn.getAttribute("data-copy-text");
        if (text && onCopyText) onCopyText(text, copyBtn);
      });
    }
  };

  renderShell();

  return {
    refresh: () => {
      const inputVal = rootEl.querySelector("#hc-input")?.value || "";
      renderShell();
      const nextInput = rootEl.querySelector("#hc-input");
      if (nextInput && inputVal) nextInput.value = inputVal;
    },
    focusInput: () => {
      const input = rootEl.querySelector("#hc-input");
      if (input) input.focus();
    },
    runCommand: executeCommand,
  };
}
