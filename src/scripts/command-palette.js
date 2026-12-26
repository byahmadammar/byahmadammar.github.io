/**
 * Interactive Command Palette (Ctrl+K / Cmd+K)
 * Native <dialog id="command-palette"> with instant fuzzy filtering across
 * quick actions, all 10 projects, navigation sections, and verified open-source PRs.
 */

import { escapeHtml, safeHttpUrl } from "./sanitize.js";

export function createCommandPalette({
  dialog,
  projects,
  ossGroups,
  profile,
  uiIcons,
  getLang,
  getStrings,
  onToggleTheme,
  onToggleLang,
  onOpenProject,
  onCopyText,
  onJumpToSection,
  onFocusConsole,
}) {
  if (!dialog) {
    return { open: () => {}, close: () => {}, refresh: () => {} };
  }

  let query = "";
  let selectedIndex = 0;
  let lastTrigger = null;
  let flatItems = [];
  let skipRestoreFocus = false;

  const navigateSection = (href) => {
    skipRestoreFocus = true;
    close();
    if (typeof onJumpToSection === "function") {
      onJumpToSection(href);
    } else {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        if (typeof el.focus === "function") el.focus({ preventScroll: true });
      }
    }
  };

  const statusMeta = (entry, strings) => {
    if (entry.statusType === "shipped") return strings.oss.statusShipped;
    if (entry.statusType === "listing") return strings.oss.statusListing;
    return strings.oss.statusOpen;
  };

  const buildItems = () => {
    const lang = getLang();
    const strings = getStrings();
    const p = strings.palette;

    const actions = [
      {
        id: "action-console",
        group: p.groupActions,
        title: p.actionConsole,
        meta: "cli",
        keywords: "terminal console cli prompt shell run command طرفية أوامر",
        icon: uiIcons.terminal,
        run: () => {
          skipRestoreFocus = true;
          close();
          if (typeof onFocusConsole === "function") onFocusConsole();
        },
      },
      {
        id: "action-theme",
        group: p.groupActions,
        title: p.actionTheme,
        meta: "theme",
        keywords: "theme dark light mode appearance مظهر داكن فاتح",
        icon: uiIcons.sun,
        run: () => {
          close();
          onToggleTheme();
        },
      },
      {
        id: "action-lang",
        group: p.groupActions,
        title: p.actionLang,
        meta: lang === "en" ? "AR / RTL" : "EN / LTR",
        keywords: "language arabic english rtl عربي إنجليزي لغة",
        icon: uiIcons.globe,
        run: () => {
          close();
          onToggleLang();
        },
      },
      {
        id: "action-scoop",
        group: p.groupActions,
        title: p.actionScoop,
        meta: "scoop",
        keywords: "scoop bucket install copy windows نسخ تثبيت",
        icon: uiIcons.copy,
        run: () => {
          close();
          onCopyText(profile.scoopCommand);
        },
      },
      {
        id: "action-projects",
        group: p.groupActions,
        title: p.actionProjects,
        meta: "#projects",
        keywords: "projects case studies agentscrub buildreap aegisfiles مشاريع",
        icon: uiIcons.layers,
        run: () => navigateSection("#projects"),
      },
    ];

    const navItems = [
      { id: "nav-projects", href: "#projects", title: strings.nav.projects, meta: "#projects" },
      { id: "nav-archive", href: "#archive", title: strings.nav.archive, meta: "#archive" },
      { id: "nav-oss", href: "#open-source", title: strings.nav.oss, meta: "#open-source" },
      { id: "nav-contact", href: "#contact", title: strings.nav.contact, meta: "#contact" },
    ].map((item) => ({
      ...item,
      group: p.groupNav,
      keywords: `${item.title} ${item.meta}`,
      icon: uiIcons.arrowRight,
      run: () => navigateSection(item.href),
    }));

    const projectItems = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: p.groupProjects,
      title: proj.name,
      meta: proj.status[lang],
      keywords: `${proj.name} ${proj.id} ${proj.tagline.en} ${proj.tagline.ar} ${proj.tags
        .map((t) => (typeof t === "string" ? t : `${t.en} ${t.ar}`))
        .join(" ")}`,
      icon: uiIcons.layers,
      run: () => {
        skipRestoreFocus = true;
        close();
        onOpenProject(proj.id, lastTrigger);
      },
    }));

    const ossItems = ossGroups.flatMap((group) =>
      group.entries.map((entry) => ({
        id: `oss-${entry.repo}-${entry.prLabel}`,
        group: p.groupOss,
        title: `${entry.repo} (${entry.prLabel})`,
        meta: statusMeta(entry, strings),
        keywords: `${entry.repo} ${entry.prLabel} ${entry.desc.en} ${entry.desc.ar} ${entry.statusType}`,
        icon: entry.statusType === "open" ? uiIcons.gitPullRequest : uiIcons.gitMerge,
        run: () => {
          close();
          const url = safeHttpUrl(entry.prUrl);
          if (url) window.open(url, "_blank", "noopener,noreferrer");
        },
      }))
    );

    return [...actions, ...projectItems, ...navItems, ...ossItems];
  };

  const renderResults = () => {
    const resultsEl = dialog.querySelector("#palette-results");
    if (!resultsEl) return;

    const strings = getStrings().palette;
    const allItems = buildItems();
    const q = query.trim().toLowerCase();

    flatItems = q
      ? allItems.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.meta.toLowerCase().includes(q) ||
            item.keywords.toLowerCase().includes(q)
        )
      : allItems;

    if (selectedIndex >= flatItems.length) {
      selectedIndex = 0;
    }

    if (flatItems.length === 0) {
      resultsEl.innerHTML = `<p class="palette-empty">${escapeHtml(strings.empty)}</p>`;
      return;
    }

    const groups = new Map();
    flatItems.forEach((item, idx) => {
      if (!groups.has(item.group)) groups.set(item.group, []);
      groups.get(item.group).push({ item, idx });
    });

    const markup = [];
    for (const [groupName, entries] of groups.entries()) {
      markup.push(`<div class="palette-group">`);
      markup.push(`<div class="palette-group-title">${escapeHtml(groupName)}</div>`);
      for (const { item, idx } of entries) {
        const selectedCls = idx === selectedIndex ? " is-selected" : "";
        markup.push(`
          <button
            type="button"
            class="palette-item${selectedCls}"
            data-palette-index="${idx}"
          >
            <span class="palette-item-main">
              <span aria-hidden="true">${item.icon}</span>
              <span class="palette-item-title">${escapeHtml(item.title)}</span>
            </span>
            <span class="palette-item-meta">${escapeHtml(item.meta)}</span>
          </button>
        `);
      }
      markup.push(`</div>`);
    }

    resultsEl.innerHTML = markup.join("");

    resultsEl.querySelectorAll("[data-palette-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number.parseInt(btn.getAttribute("data-palette-index") || "0", 10);
        if (flatItems[idx]) flatItems[idx].run();
      });
      btn.addEventListener("mouseenter", () => {
        const idx = Number.parseInt(btn.getAttribute("data-palette-index") || "0", 10);
        if (idx !== selectedIndex) {
          selectedIndex = idx;
          syncSelection();
        }
      });
    });
  };

  const syncSelection = () => {
    const items = dialog.querySelectorAll("[data-palette-index]");
    items.forEach((el) => {
      const idx = Number.parseInt(el.getAttribute("data-palette-index") || "-1", 10);
      const isSelected = idx === selectedIndex;
      el.classList.toggle("is-selected", isSelected);
      if (isSelected && typeof el.scrollIntoView === "function") {
        el.scrollIntoView({ block: "nearest" });
      }
    });
  };

  const renderShell = () => {
    const p = getStrings().palette;
    dialog.setAttribute("aria-label", p.dialogLabel);
    dialog.innerHTML = `
      <div class="palette-surface">
        <div class="palette-search-bar">
          <span aria-hidden="true">${uiIcons.search}</span>
          <input
            type="search"
            id="palette-input"
            class="palette-input"
            autocomplete="off"
            spellcheck="false"
            placeholder="${escapeHtml(p.placeholder)}"
            aria-label="${escapeHtml(p.inputLabel)}"
          >
          <button
            type="button"
            class="dialog-close"
            id="palette-close"
            aria-label="${escapeHtml(p.closeLabel)}"
          >
            ${uiIcons.close}
          </button>
        </div>
        <div class="palette-results" id="palette-results"></div>
        <div class="palette-footer">
          <span>${escapeHtml(p.footerHint)}</span>
          <kbd>Ctrl+K</kbd>
        </div>
      </div>
    `;

    const inputEl = dialog.querySelector("#palette-input");
    const closeBtn = dialog.querySelector("#palette-close");

    if (inputEl) {
      inputEl.value = query;
      inputEl.addEventListener("input", () => {
        query = inputEl.value;
        selectedIndex = 0;
        renderResults();
      });

      inputEl.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (flatItems.length > 0) {
            selectedIndex = (selectedIndex + 1) % flatItems.length;
            syncSelection();
          }
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          if (flatItems.length > 0) {
            selectedIndex = (selectedIndex - 1 + flatItems.length) % flatItems.length;
            syncSelection();
          }
        } else if (event.key === "Enter") {
          event.preventDefault();
          if (flatItems[selectedIndex]) {
            flatItems[selectedIndex].run();
          }
        } else if (event.key === "Escape") {
          event.preventDefault();
          close();
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => close());
    }

    renderResults();
  };

  const open = (trigger = null) => {
    lastTrigger = trigger || document.activeElement;
    skipRestoreFocus = false;
    query = "";
    selectedIndex = 0;
    renderShell();

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    const inputEl = dialog.querySelector("#palette-input");
    if (inputEl) inputEl.focus();
  };

  const close = () => {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  };

  dialog.addEventListener("close", () => {
    if (
      !skipRestoreFocus &&
      lastTrigger &&
      typeof lastTrigger.focus === "function" &&
      document.contains(lastTrigger)
    ) {
      lastTrigger.focus();
    }
    skipRestoreFocus = false;
    lastTrigger = null;
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.open) {
        close();
      } else {
        open(document.activeElement);
      }
    }
  });

  return {
    open,
    close,
    refresh: () => {
      if (dialog.open) renderShell();
      else dialog.setAttribute("aria-label", getStrings().palette.dialogLabel);
    },
  };
}
