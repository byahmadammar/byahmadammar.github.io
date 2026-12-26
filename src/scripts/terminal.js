/**
 * Interactive Hero Developer Terminal Widget
 * Supports real instant commands:
 *   help, projects, oss, skills, about, contact, theme, lang, open <id>, clear
 * Plus clickable command chips, Tab autocomplete, and ↑/↓ command history.
 */

import { escapeHtml, safeHttpUrl } from "./sanitize.js";

const QUICK_COMMANDS = ["help", "projects", "oss", "skills", "about", "contact", "theme", "lang"];

export function initHeroTerminal({
  container,
  projects,
  ossGroups,
  profile,
  getLang,
  getStrings,
  onToggleTheme,
  onToggleLang,
  onOpenProject,
  onCopyText,
}) {
  if (!container) {
    return { focus: () => {}, runCommand: () => {}, refresh: () => {} };
  }

  const outputEl = container.querySelector("#terminal-output");
  const formEl = container.querySelector("#terminal-form");
  const inputEl = container.querySelector("#terminal-input");
  const chipsEl = container.querySelector("#terminal-chips");

  const history = [];
  let historyCursor = -1;

  const appendBlock = (html) => {
    if (!outputEl) return;
    const div = document.createElement("div");
    div.className = "term-line";
    div.innerHTML = html;
    outputEl.appendChild(div);
    outputEl.scrollTop = outputEl.scrollHeight;
  };

  const renderChips = () => {
    if (!chipsEl) return;
    chipsEl.innerHTML = QUICK_COMMANDS.map(
      (cmd) =>
        `<button type="button" class="terminal-chip" data-term-chip="${escapeHtml(cmd)}">${escapeHtml(cmd)}</button>`
    ).join("");

    chipsEl.querySelectorAll("[data-term-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cmd = btn.getAttribute("data-term-chip");
        if (cmd) {
          execute(cmd);
          if (inputEl) inputEl.focus();
        }
      });
    });
  };

  const renderBootMessage = () => {
    if (!outputEl) return;
    const t = getStrings().terminal;
    outputEl.innerHTML = "";
    appendBlock(`<span class="term-signal">●</span> <span class="term-heading">byahmadammar.github.io</span> <span class="term-muted">· Rust · Win32/NTFS · Security · MCP</span>`);
    appendBlock(`<span class="term-muted" dir="auto">${escapeHtml(t.welcome)}</span>`);
  };

  const runHelp = () => {
    appendBlock(
      [
        `<span class="term-heading">Available commands:</span>`,
        `  <span class="term-signal">projects</span>   List all 10 projects (use <span class="term-warm">open &lt;id&gt;</span> to inspect specs)`,
        `  <span class="term-signal">oss</span>        Verified upstream PRs (RustyFiles, jj, osquery, OSV-SCALIBR)`,
        `  <span class="term-signal">skills</span>     Core languages, Win32/NTFS internals, crypto &amp; UI stack`,
        `  <span class="term-signal">about</span>      Profile summary for Ahmed Hassn (@byahmadammar)`,
        `  <span class="term-signal">contact</span>    GitHub, Scoop bucket &amp; X links`,
        `  <span class="term-signal">theme</span>      Toggle Light / Dark theme live`,
        `  <span class="term-signal">lang</span>       Switch English (LTR) ↔ العربية (RTL) live`,
        `  <span class="term-signal">clear</span>      Clear terminal output`,
      ].join("\n")
    );
  };

  const runProjects = () => {
    const lang = getLang();
    const lines = [`<span class="term-heading">Projects (${projects.length} total):</span>`];
    for (const p of projects) {
      const statusText = p.status[lang];
      lines.push(
        `  <span class="term-signal">${escapeHtml(p.index)}</span> <span class="term-prompt-cmd">${escapeHtml(p.name)}</span> <span class="term-muted">[${escapeHtml(statusText)}]</span>` +
          `<button type="button" class="term-inline-btn" data-term-open="${escapeHtml(p.id)}">specs</button>`
      );
    }
    lines.push(`<span class="term-muted">Tip: run 'open aegisfiles' or click any specs button above.</span>`);
    appendBlock(lines.join("\n"));
  };

  const runOss = () => {
    const lines = [`<span class="term-heading">Verified Open-Source Contributions:</span>`];
    for (const group of ossGroups) {
      for (const entry of group.entries) {
        const badge = entry.statusType === "merged" ? "MERGED" : "OPEN  ";
        const cls = entry.statusType === "merged" ? "term-signal" : "term-warm";
        const safeUrl = safeHttpUrl(entry.prUrl) || "#";
        lines.push(
          `  <span class="${cls}">[${badge}]</span> <a class="term-link" href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(entry.repo)} (${escapeHtml(entry.prLabel)})</a>`
        );
      }
    }
    appendBlock(lines.join("\n"));
  };

  const runSkills = () => {
    const lang = getLang();
    const lines = [`<span class="term-heading">Engineering Stack &amp; Focus:</span>`];
    for (const group of profile.skills) {
      lines.push(
        `  <span class="term-signal">${escapeHtml(group.group[lang])}:</span> ${escapeHtml(group.items.join(" · "))}`
      );
    }
    appendBlock(lines.join("\n"));
  };

  const runAbout = () => {
    const lang = getLang();
    appendBlock(
      [
        `<span class="term-heading">${escapeHtml(profile.name[lang])} (@${escapeHtml(profile.handle)})</span>`,
        `  Location : ${escapeHtml(profile.location[lang])}`,
        `  Focus    : Rust, Windows &amp; NTFS internals, defensive cybersecurity, guarded MCP tools`,
        `  Posture  : Local-first, static-CRT portable binaries, zero telemetry, first-class Arabic RTL`,
        `  Scoop    : <span class="term-warm">${escapeHtml(profile.scoopCommand)}</span> <button type="button" class="term-inline-btn" data-term-copy="${escapeHtml(profile.scoopCommand)}">copy</button>`,
      ].join("\n")
    );
  };

  const runContact = () => {
    appendBlock(
      [
        `<span class="term-heading">Verified Links:</span>`,
        `  GitHub : <a class="term-link" href="${escapeHtml(profile.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(profile.githubUrl)}</a>`,
        `  Scoop  : <a class="term-link" href="${escapeHtml(profile.scoopBucketUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(profile.scoopBucketUrl)}</a>`,
        `  X      : <a class="term-link" href="${escapeHtml(profile.xUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(profile.xUrl)}</a>`,
      ].join("\n")
    );
  };

  const execute = (rawInput) => {
    const trimmed = String(rawInput || "").trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyCursor = history.length;

    appendBlock(
      `<span class="term-prompt-sigil">$</span> <span class="term-prompt-cmd">${escapeHtml(trimmed)}</span>`
    );

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(" ").toLowerCase();
    const t = getStrings().terminal;

    switch (cmd) {
      case "help":
      case "?":
        runHelp();
        break;
      case "projects":
      case "ls":
        runProjects();
        break;
      case "oss":
      case "prs":
        runOss();
        break;
      case "skills":
      case "stack":
        runSkills();
        break;
      case "about":
      case "whoami":
        runAbout();
        break;
      case "contact":
      case "links":
        runContact();
        break;
      case "theme": {
        const nextTheme = onToggleTheme();
        appendBlock(
          `<span class="term-signal">✓</span> ${escapeHtml(
            t.themeSwitched.replace("{theme}", nextTheme)
          )}`
        );
        break;
      }
      case "lang":
      case "rtl": {
        onToggleLang();
        const updated = getStrings().terminal;
        appendBlock(`<span class="term-signal">✓</span> ${escapeHtml(updated.langSwitched)}`);
        break;
      }
      case "open":
      case "inspect": {
        const found = projects.find(
          (p) => p.id.toLowerCase() === arg || p.name.toLowerCase() === arg
        );
        if (found) {
          onOpenProject(found.id, inputEl);
          appendBlock(
            `<span class="term-signal">✓</span> ${escapeHtml(
              t.openedProject.replace("{name}", found.name)
            )}`
          );
        } else {
          appendBlock(
            `<span class="term-warm">!</span> ${escapeHtml(
              t.projectNotFound.replace("{name}", arg || "(empty)")
            )}`
          );
        }
        break;
      }
      case "clear":
      case "cls":
        if (outputEl) outputEl.innerHTML = "";
        appendBlock(`<span class="term-muted">${escapeHtml(t.cleared)}</span>`);
        break;
      default:
        appendBlock(
          `<span class="term-warm">!</span> ${escapeHtml(t.unknown.replace("{cmd}", cmdRaw))}`
        );
    }
  };

  if (outputEl) {
    outputEl.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const openBtn = target.closest("[data-term-open]");
      if (openBtn) {
        const id = openBtn.getAttribute("data-term-open");
        if (id) onOpenProject(id, openBtn);
        return;
      }
      const copyBtn = target.closest("[data-term-copy]");
      if (copyBtn) {
        const text = copyBtn.getAttribute("data-term-copy");
        if (text && onCopyText) onCopyText(text, copyBtn);
      }
    });
  }

  if (formEl && inputEl) {
    const runFromInput = () => {
      const val = inputEl.value;
      inputEl.value = "";
      execute(val);
      inputEl.focus();
    };

    formEl.addEventListener("submit", (event) => {
      event.preventDefault();
      runFromInput();
    });

    const submitBtn = container.querySelector("#terminal-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        runFromInput();
      });
    }

    inputEl.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp") {
        if (history.length > 0 && historyCursor > 0) {
          event.preventDefault();
          historyCursor -= 1;
          inputEl.value = history[historyCursor];
        }
      } else if (event.key === "ArrowDown") {
        if (historyCursor < history.length - 1) {
          event.preventDefault();
          historyCursor += 1;
          inputEl.value = history[historyCursor];
        } else if (historyCursor === history.length - 1) {
          event.preventDefault();
          historyCursor = history.length;
          inputEl.value = "";
        }
      } else if (event.key === "Tab") {
        const prefix = inputEl.value.trim().toLowerCase();
        if (!prefix) return;
        const allCandidates = [...QUICK_COMMANDS, "clear", "open", ...projects.map((p) => `open ${p.id}`)];
        const match = allCandidates.find((c) => c.startsWith(prefix));
        if (match) {
          event.preventDefault();
          inputEl.value = match;
        }
      }
    });
  }

  const refresh = () => {
    const t = getStrings().terminal;
    if (history.length === 0) {
      renderBootMessage();
    }
    if (inputEl) {
      inputEl.setAttribute("placeholder", t.placeholder);
      inputEl.setAttribute("aria-label", t.inputLabel);
    }
    const submitBtn = container.querySelector("#terminal-submit");
    if (submitBtn) submitBtn.textContent = t.runBtn;
    const hintEl = container.querySelector("#terminal-hint");
    if (hintEl) hintEl.textContent = t.hint;
    const titleEl = container.querySelector("#terminal-title");
    if (titleEl) titleEl.textContent = t.windowTitle;
  };

  renderChips();
  renderBootMessage();
  refresh();

  return {
    focus: () => {
      if (inputEl) {
        inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
        inputEl.focus();
      }
    },
    runCommand: execute,
    refresh,
  };
}
