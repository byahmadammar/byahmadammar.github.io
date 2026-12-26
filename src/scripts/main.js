/**
 * Main Portfolio Application Controller
 * - Ambient cursor-reactive aurora canvas (theme-synced & reduced-motion aware).
 * - Live interactive hero developer terminal & Ctrl+K Command Palette.
 * - 10-project Interactive Explorer with domain filters, live search, copy-to-clipboard snippets,
 *   cursor spotlight elevation, and Architecture Specs modal.
 * - Filterable Open-Source Timeline + Interactive Scoop Bucket command switcher.
 * - Full WCAG 2.5.3 Label-in-Name, EN/AR RTL parity, BiDi isolation, and mobile drawer focus trap.
 */

import {
  ENGINEERING_PILLARS,
  OSS_FILTERS,
  OSS_GROUPS,
  PROJECT_CATEGORIES,
  PROJECTS,
  SCOOP_PACKAGES,
  SITE_PROFILE,
} from "../data/site-data.js";
import { MONOGRAM_SVG, PROJECT_MARKS, UI_ICONS } from "../data/icons.js";
import {
  applyLanguageAttributes,
  getStringsForLang,
  getTranslation,
  resolveInitialLang,
  updateStaticTranslations,
} from "./i18n-controller.js";
import { initThemeControl } from "./theme.js";
import { createProjectModal } from "./modal.js";
import { initAmbientCanvas } from "./ambient-canvas.js";
import { initHeroTerminal } from "./terminal.js";
import { createCommandPalette } from "./command-palette.js";
import { escapeHtml, renderBidiHtml, safeHttpUrl } from "./sanitize.js";

function initPortfolio() {
  let currentLang = applyLanguageAttributes(resolveInitialLang(), {
    persist: false,
    syncUrl: false,
  });
  let activeCategory = "all";
  let projectSearchQuery = "";
  let activeOssFilter = "all";
  let activeScoopId = SCOOP_PACKAGES[0].id;
  let toastTimer = 0;

  const announcer = document.getElementById("a11y-announcer");
  const announce = (message) => {
    if (!announcer || !message) return;
    announcer.textContent = "";
    window.requestAnimationFrame(() => {
      announcer.textContent = message;
    });
  };

  const toastEl = document.getElementById("copy-toast");
  const showToast = (message) => {
    if (!toastEl || !message) return;
    toastEl.innerHTML = `${UI_ICONS.check}<span>${escapeHtml(message)}</span>`;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  };

  const getLang = () => currentLang;
  const getStrings = () => getStringsForLang(currentLang);

  // Copy-to-clipboard helper with button feedback + accessible announcement.
  const copyText = async (text, triggerBtn = null) => {
    const t = getStrings();
    let succeeded = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        succeeded = true;
      }
    } catch {
      succeeded = false;
    }

    if (!succeeded) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.className = "sr-only";
        document.body.appendChild(ta);
        ta.select();
        succeeded = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        succeeded = false;
      }
    }

    if (succeeded) {
      showToast(t.controls.copiedToast);
      announce(t.controls.copiedToast);
      if (triggerBtn && triggerBtn.classList.contains("copy-btn")) {
        const originalHtml = triggerBtn.innerHTML;
        triggerBtn.classList.add("is-copied");
        triggerBtn.innerHTML = `${UI_ICONS.check}<span>${escapeHtml(t.projects.copiedBtn)}</span>`;
        window.setTimeout(() => {
          triggerBtn.classList.remove("is-copied");
          triggerBtn.innerHTML = originalHtml;
        }, 1600);
      }
    } else {
      showToast(t.controls.copyFailedToast);
      announce(t.controls.copyFailedToast);
    }
  };

  // Start ambient interactive aurora canvas.
  initAmbientCanvas(document.getElementById("ambient-canvas"));

  // Inject crisp original SVG marks into brand slots.
  document.querySelectorAll("[data-monogram-slot]").forEach((slot) => {
    slot.innerHTML = MONOGRAM_SVG;
  });

  // Inject UI icons into static CTA buttons.
  const iconSlots = {
    "cta-projects-icon": UI_ICONS.arrowRight,
    "cta-palette-icon": UI_ICONS.command,
    "cta-github-icon": UI_ICONS.github,
    "header-palette-icon": UI_ICONS.search,
    "project-search-icon": UI_ICONS.search,
    "contact-github-icon": UI_ICONS.github,
    "contact-scoop-icon": UI_ICONS.terminal,
    "contact-x-icon": UI_ICONS.arrowUpRight,
  };
  for (const [id, svg] of Object.entries(iconSlots)) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = svg;
  }

  const modal = createProjectModal({
    dialog: document.getElementById("project-dialog"),
    projects: PROJECTS,
    marks: PROJECT_MARKS,
    uiIcons: UI_ICONS,
    getLang,
    getStrings,
    onCopyText: copyText,
  });

  const themeController = initThemeControl({
    button: document.getElementById("theme-toggle"),
    icons: UI_ICONS,
    getStrings,
    onAnnounce: announce,
  });

  const toggleLanguage = () => {
    const nextLang = currentLang === "en" ? "ar" : "en";
    currentLang = applyLanguageAttributes(nextLang, { persist: true, syncUrl: true });
    renderAll();
    announce(getStrings().controls.langAnnounce);
    return currentLang;
  };

  // Live Interactive Hero Developer Terminal.
  const terminal = initHeroTerminal({
    container: document.getElementById("hero-terminal"),
    projects: PROJECTS,
    ossGroups: OSS_GROUPS,
    profile: SITE_PROFILE,
    getLang,
    getStrings,
    onToggleTheme: () => themeController.toggleTheme(),
    onToggleLang: () => toggleLanguage(),
    onOpenProject: (id, trigger) => modal.open(id, trigger),
    onCopyText: copyText,
  });

  // Interactive Ctrl+K Command Palette.
  const palette = createCommandPalette({
    dialog: document.getElementById("command-palette"),
    projects: PROJECTS,
    ossGroups: OSS_GROUPS,
    profile: SITE_PROFILE,
    uiIcons: UI_ICONS,
    getLang,
    getStrings,
    onToggleTheme: () => themeController.toggleTheme(),
    onToggleLang: () => toggleLanguage(),
    onOpenProject: (id, trigger) => modal.open(id, trigger),
    onCopyText: copyText,
    onFocusTerminal: () => terminal.focus(),
  });

  const paletteBtn = document.getElementById("palette-toggle");
  if (paletteBtn) {
    paletteBtn.addEventListener("click", () => palette.open(paletteBtn));
  }
  const ctaPaletteBtn = document.getElementById("cta-palette");
  if (ctaPaletteBtn) {
    ctaPaletteBtn.addEventListener("click", () => palette.open(ctaPaletteBtn));
  }

  // Mobile navigation drawer with inert background, focus trap, scroll lock & backdrop dismissal.
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("mobile-drawer-backdrop");
  const mainEl = document.getElementById("main-content");
  const footerEl = document.querySelector(".site-footer");

  const setBackgroundInert = (inertState) => {
    if (mainEl) mainEl.inert = inertState;
    if (footerEl) footerEl.inert = inertState;
    document.documentElement.classList.toggle("is-scroll-locked", inertState);
  };

  const setDrawerOpen = (open, { restoreFocus = false } = {}) => {
    if (!menuBtn || !mobileDrawer) return;
    const t = getStrings().nav;
    mobileDrawer.hidden = !open;
    if (drawerBackdrop) drawerBackdrop.hidden = !open;
    setBackgroundInert(open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? t.closeMenu : t.openMenu);
    menuBtn.innerHTML = open ? UI_ICONS.close : UI_ICONS.menu;

    if (open) {
      const firstLink = mobileDrawer.querySelector("a");
      if (firstLink) firstLink.focus();
    } else if (restoreFocus) {
      menuBtn.focus();
    }
  };

  if (menuBtn && mobileDrawer) {
    setDrawerOpen(false);

    menuBtn.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      setDrawerOpen(!isOpen, { restoreFocus: isOpen });
    });

    if (drawerBackdrop) {
      drawerBackdrop.addEventListener("click", () => {
        if (!mobileDrawer.hidden) {
          setDrawerOpen(false, { restoreFocus: true });
        }
      });
    }

    mobileDrawer.addEventListener("click", (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a")) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (mobileDrawer.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerOpen(false, { restoreFocus: true });
        return;
      }
      if (event.key === "Tab") {
        const focusables = [menuBtn, ...mobileDrawer.querySelectorAll("a, button")].filter(
          (el) => el instanceof HTMLElement && el.offsetParent !== null
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    if (window.matchMedia) {
      const desktopMq = window.matchMedia("(min-width: 768px)");
      const closeOnDesktop = (ev) => {
        if (ev.matches && !mobileDrawer.hidden) {
          setDrawerOpen(false);
        }
      };
      if (typeof desktopMq.addEventListener === "function") {
        desktopMq.addEventListener("change", closeOnDesktop);
      }
    }
  }

  // Render hero domains & factual metrics strip.
  const renderHeroDynamic = () => {
    const domainsList = document.getElementById("hero-domains-list");
    if (domainsList) {
      domainsList.innerHTML = SITE_PROFILE.domains
        .map((domain) => {
          const dirAttr = domain.isTech ? ' dir="ltr"' : "";
          return `<li class="hero-domain"${dirAttr}>${renderBidiHtml(domain[currentLang], domain.isTech ? "en" : currentLang)}</li>`;
        })
        .join("");
    }

    const metricsEl = document.getElementById("hero-metrics");
    if (metricsEl) {
      metricsEl.innerHTML = SITE_PROFILE.metrics
        .map(
          (m) => `
            <div class="hero-metric">
              <span class="hero-metric-value tabular-nums"><bdi dir="ltr">${escapeHtml(m.value)}</bdi></span>
              <span class="hero-metric-label">${escapeHtml(m.label[currentLang])}</span>
            </div>
          `
        )
        .join("");
    }

    const brandNameEl = document.getElementById("brand-name");
    if (brandNameEl) brandNameEl.textContent = SITE_PROFILE.name[currentLang];
    const footerBrandNameEl = document.getElementById("footer-brand-name");
    if (footerBrandNameEl) footerBrandNameEl.textContent = SITE_PROFILE.name[currentLang];
  };

  // Sync active project filter state in-place so focused filter buttons are never destroyed.
  const syncFilterStates = () => {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;
    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      const cat = btn.getAttribute("data-category");
      const isActive = cat === activeCategory;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  };

  const renderFilters = () => {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;

    const previouslyFocusedId =
      document.activeElement && filterBar.contains(document.activeElement)
        ? document.activeElement.id
        : null;

    filterBar.innerHTML = PROJECT_CATEGORIES.map((category) => {
      const count =
        category.id === "all"
          ? PROJECTS.length
          : PROJECTS.filter((project) => project.category === category.id).length;
      const isActive = activeCategory === category.id;
      return `
        <button
          type="button"
          class="filter-btn${isActive ? " is-active" : ""}"
          id="filter-${escapeHtml(category.id)}"
          data-category="${escapeHtml(category.id)}"
          aria-pressed="${isActive ? "true" : "false"}"
        >
          <span>${renderBidiHtml(category[currentLang], currentLang)}</span>
          <span class="filter-count" aria-hidden="true">${count}</span>
        </button>
      `;
    }).join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextCategory = btn.getAttribute("data-category") || "all";
        if (nextCategory === activeCategory) return;
        activeCategory = nextCategory;
        syncFilterStates();
        renderProjects({ announceFilter: true });
      });
    });

    if (previouslyFocusedId) {
      const restored = document.getElementById(previouslyFocusedId);
      if (restored) restored.focus();
    }
  };

  // Wire project keyword search input.
  const searchInput = document.getElementById("project-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      projectSearchQuery = searchInput.value;
      renderProjects({ announceFilter: false });
    });
  }

  // Render interactive project cards with copyable snippets and cursor spotlight.
  const renderProjects = ({ announceFilter = false } = {}) => {
    const grid = document.getElementById("projects-grid");
    const statusEl = document.getElementById("projects-filter-status");
    if (!grid) return;

    const t = getStrings().projects;
    const q = projectSearchQuery.trim().toLowerCase();

    const filtered = PROJECTS.filter((project) => {
      if (activeCategory !== "all" && project.category !== activeCategory) return false;
      if (!q) return true;
      const hay = [
        project.name,
        project.id,
        project.tagline.en,
        project.tagline.ar,
        project.summary.en,
        project.summary.ar,
        project.primaryLanguage,
        ...project.tags.map((tag) => (typeof tag === "string" ? tag : `${tag.en} ${tag.ar}`)),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (statusEl) {
      const statusText = getTranslation(currentLang, "projects.filterStatus", {
        count: filtered.length,
        total: PROJECTS.length,
      });
      statusEl.textContent = statusText;
      if (announceFilter) announce(statusText);
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="projects-empty-state">
          <p>${escapeHtml(t.emptyMessage)}</p>
          <button type="button" class="btn btn--secondary btn--sm" id="reset-project-filters">
            ${escapeHtml(t.resetFilters)}
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-project-filters");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeCategory = "all";
          projectSearchQuery = "";
          if (searchInput) searchInput.value = "";
          syncFilterStates();
          renderProjects({ announceFilter: true });
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map((project) => {
        const cardClasses = ["project-card"];
        if (project.featured) cardClasses.push("project-card--featured");
        if (filtered.length === 1) cardClasses.push("project-card--span");

        const badgeClass =
          project.status.tone === "signal" ? "badge badge--signal" : "badge badge--neutral";
        const markSvg = PROJECT_MARKS[project.id] || "";
        const metaParts = [
          `<span class="tabular-nums" dir="ltr">${escapeHtml(project.index)}</span>`,
          `<span class="project-meta-sep" aria-hidden="true">/</span>`,
          `<span dir="ltr">${escapeHtml(project.primaryLanguage)}</span>`,
        ];
        if (project.license) {
          metaParts.push(
            `<span class="project-meta-sep" aria-hidden="true">·</span>`,
            `<span dir="ltr">${escapeHtml(project.license)}</span>`
          );
        }

        const highlights = project.highlights[currentLang]
          .slice(0, 2)
          .map((bullet) => `<li>${renderBidiHtml(bullet, currentLang)}</li>`)
          .join("");

        const snippetHtml = project.installSnippet
          ? `
            <div class="snippet-bar">
              <code class="snippet-code">${escapeHtml(project.installSnippet)}</code>
              <button
                type="button"
                class="copy-btn"
                data-copy-text="${escapeHtml(project.installSnippet)}"
                aria-label="${escapeHtml(t.copyAriaPrefix)} ${escapeHtml(project.name)}"
              >
                ${UI_ICONS.copy}
                <span>${escapeHtml(t.copyBtn)}</span>
              </button>
            </div>
          `
          : "";

        const tags = project.tags
          .map((tag) => {
            const label = typeof tag === "string" ? tag : tag[currentLang];
            const isTech = typeof tag === "string" ? true : Boolean(tag.isTech);
            const dirAttr = isTech ? ' dir="ltr"' : "";
            return `<li class="tag"${dirAttr}>${renderBidiHtml(label, isTech ? "en" : currentLang)}</li>`;
          })
          .join("");

        const actions = [
          `
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              id="inspect-${escapeHtml(project.id)}"
              data-project-inspect="${escapeHtml(project.id)}"
            >
              ${UI_ICONS.layers}
              <span>${escapeHtml(t.inspectBtn)}<span class="sr-only"> — ${escapeHtml(project.name)}</span></span>
            </button>
          `,
        ];

        const safeRepoUrl = safeHttpUrl(project.repoUrl);
        if (safeRepoUrl) {
          actions.push(`
            <a
              class="btn btn--ghost btn--sm"
              href="${escapeHtml(safeRepoUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${UI_ICONS.github}
              <span>${escapeHtml(t.repoBtn)}<span class="sr-only"> — ${escapeHtml(project.name)}</span></span>
              ${UI_ICONS.arrowUpRight}
            </a>
          `);
        }

        const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
        if (safeReleasesUrl) {
          actions.push(`
            <a
              class="btn btn--ghost btn--sm"
              href="${escapeHtml(safeReleasesUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${escapeHtml(t.releaseBtn)}<span class="sr-only"> — ${escapeHtml(project.name)}</span></span>
              ${UI_ICONS.external}
            </a>
          `);
        }

        return `
          <article class="${cardClasses.join(" ")}" data-project-id="${escapeHtml(project.id)}">
            <header class="project-card-header">
              <div class="project-identity">
                <div class="project-mark" aria-hidden="true">${markSvg}</div>
                <div class="project-heading-group">
                  <h3 class="project-title"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></h3>
                  <div class="project-meta">${metaParts.join("")}</div>
                </div>
              </div>
              <span class="${badgeClass}">${renderBidiHtml(project.status[currentLang], currentLang)}</span>
            </header>

            <p class="project-summary">${renderBidiHtml(project.summary[currentLang], currentLang)}</p>

            <ul class="project-highlights">${highlights}</ul>

            ${snippetHtml}

            <ul class="project-tags">${tags}</ul>

            <div class="project-actions">${actions.join("")}</div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-project-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const projectId = btn.getAttribute("data-project-inspect");
        if (projectId) modal.open(projectId, btn);
      });
    });

    grid.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-copy-text");
        if (text) copyText(text, btn);
      });
    });

    // Subtle cursor-tracked spotlight per card (CSSOM custom properties only).
    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("pointermove", (ev) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${Math.round(ev.clientX - rect.left)}px`);
        card.style.setProperty("--spot-y", `${Math.round(ev.clientY - rect.top)}px`);
      });
    });
  };

  // Flatten verified OSS timeline entries while keeping OSS_GROUPS canonical.
  const allOssEntries = OSS_GROUPS.flatMap((group) =>
    group.entries.map((entry) => ({
      ...entry,
      groupRepo: group.repository,
      groupUrl: group.repositoryUrl,
    }))
  );

  const syncOssFilterStates = () => {
    const bar = document.getElementById("oss-filters");
    if (!bar) return;
    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      const id = btn.getAttribute("data-oss-filter");
      const active = id === activeOssFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  const renderOssFilters = () => {
    const bar = document.getElementById("oss-filters");
    if (!bar) return;

    bar.innerHTML = OSS_FILTERS.map((f) => {
      const count =
        f.id === "all"
          ? allOssEntries.length
          : allOssEntries.filter((e) => e.statusType === f.id).length;
      const active = f.id === activeOssFilter;
      return `
        <button
          type="button"
          class="filter-btn${active ? " is-active" : ""}"
          id="oss-filter-${escapeHtml(f.id)}"
          data-oss-filter="${escapeHtml(f.id)}"
          aria-pressed="${active ? "true" : "false"}"
        >
          <span>${escapeHtml(f[currentLang])}</span>
          <span class="filter-count" aria-hidden="true">${count}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-oss-filter") || "all";
        if (next === activeOssFilter) return;
        activeOssFilter = next;
        syncOssFilterStates();
        renderOssTimeline({ announceFilter: true });
      });
    });
  };

  const renderOssTimeline = ({ announceFilter = false } = {}) => {
    const timelineEl = document.getElementById("oss-timeline");
    const statusEl = document.getElementById("oss-filter-status");
    if (!timelineEl) return;

    const t = getStrings().oss;
    const filtered =
      activeOssFilter === "all"
        ? allOssEntries
        : allOssEntries.filter((e) => e.statusType === activeOssFilter);

    if (statusEl) {
      const text = getTranslation(currentLang, "oss.filterStatus", {
        count: filtered.length,
        total: allOssEntries.length,
      });
      statusEl.textContent = text;
      if (announceFilter) announce(text);
    }

    timelineEl.innerHTML = filtered
      .map((entry) => {
        const isMerged = entry.statusType === "merged";
        const nodeCls = isMerged ? "timeline-node timeline-node--merged" : "timeline-node timeline-node--open";
        const statusCls = isMerged ? "oss-status oss-status--merged" : "oss-status oss-status--open";
        const statusLabel = isMerged ? t.statusMerged : t.statusOpen;
        const statusIcon = isMerged ? UI_ICONS.gitMerge : UI_ICONS.gitPullRequest;

        const versionLabel =
          typeof entry.version === "string" ? entry.version : entry.version[currentLang];
        const safePrUrl = safeHttpUrl(entry.prUrl) || "#";
        const safeReleaseUrl = safeHttpUrl(entry.releaseUrl);
        const safeRepoUrl = safeHttpUrl(`https://github.com/${entry.repo}`) || "#";

        const releasePill = safeReleaseUrl
          ? `<a class="oss-version oss-version-link" href="${escapeHtml(safeReleaseUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t.releaseNotesPrefix)} ${escapeHtml(versionLabel)}">${escapeHtml(versionLabel)}</a>`
          : "";

        return `
          <article class="timeline-card" data-oss-status="${escapeHtml(entry.statusType)}">
            <span class="${nodeCls}" aria-hidden="true"></span>
            <header class="timeline-header">
              <div class="timeline-repo-group">
                <a class="timeline-repo" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
                  <bdi dir="ltr">${escapeHtml(entry.repo)}</bdi>
                </a>
                <span class="${statusCls}">${statusIcon}<span>${escapeHtml(statusLabel)}</span></span>
              </div>
              <time class="timeline-date" datetime="${escapeHtml(entry.date)}">${escapeHtml(entry.date)}</time>
            </header>
            <p class="timeline-desc">${renderBidiHtml(entry.desc[currentLang], currentLang)}</p>
            <div class="timeline-footer">
              ${releasePill}
              <a class="oss-commit-link" href="${escapeHtml(safePrUrl)}" target="_blank" rel="noopener noreferrer">
                <span class="repo-slug">${escapeHtml(entry.prLabel)}</span>
                ${UI_ICONS.arrowUpRight}
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  };

  // Interactive Scoop Bucket switcher panel.
  const renderScoopPanel = () => {
    const panel = document.getElementById("scoop-panel");
    if (!panel) return;
    const t = getStrings();
    const activePkg = SCOOP_PACKAGES.find((p) => p.id === activeScoopId) || SCOOP_PACKAGES[0];
    const safeScoopUrl = safeHttpUrl(SITE_PROFILE.scoopBucketUrl) || "#";

    panel.innerHTML = `
      <div class="scoop-header">
        <span class="scoop-icon" aria-hidden="true">${UI_ICONS.terminal}</span>
        <div>
          <h3 class="scoop-title">${renderBidiHtml(t.oss.scoopNoteTitle, currentLang)}</h3>
          <span class="repo-slug">byahmadammar/scoop-bucket</span>
        </div>
      </div>
      <p class="timeline-desc">${renderBidiHtml(t.oss.scoopNoteDesc, currentLang)}</p>
      <div class="scoop-tabs" role="group" aria-label="${escapeHtml(t.oss.scoopTabsLabel)}">
        ${SCOOP_PACKAGES.map(
          (pkg) => `
            <button
              type="button"
              class="scoop-tab${pkg.id === activePkg.id ? " is-active" : ""}"
              data-scoop-tab="${escapeHtml(pkg.id)}"
              aria-pressed="${pkg.id === activePkg.id ? "true" : "false"}"
            >
              ${escapeHtml(pkg.label)}
            </button>
          `
        ).join("")}
      </div>
      <div class="snippet-bar">
        <code class="snippet-code" id="scoop-active-command">${escapeHtml(activePkg.command)}</code>
        <button
          type="button"
          class="copy-btn"
          id="scoop-copy-btn"
          data-copy-text="${escapeHtml(activePkg.command)}"
          aria-label="${escapeHtml(t.projects.copyAriaPrefix)} ${escapeHtml(activePkg.label)}"
        >
          ${UI_ICONS.copy}
          <span>${escapeHtml(t.projects.copyBtn)}</span>
        </button>
      </div>
      <div>
        <a class="btn btn--secondary btn--sm" href="${escapeHtml(safeScoopUrl)}" target="_blank" rel="noopener noreferrer">
          ${UI_ICONS.github}
          <span>${renderBidiHtml(t.oss.scoopCta, currentLang)}</span>
          ${UI_ICONS.external}
        </a>
      </div>
    `;

    panel.querySelectorAll("[data-scoop-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.getAttribute("data-scoop-tab");
        if (nextId && nextId !== activeScoopId) {
          activeScoopId = nextId;
          renderScoopPanel();
        }
      });
    });

    const scoopCopy = panel.querySelector("#scoop-copy-btn");
    if (scoopCopy) {
      scoopCopy.addEventListener("click", () => {
        copyText(activePkg.command, scoopCopy);
      });
    }
  };

  // Render Engineering Pillars grid.
  const renderPillars = () => {
    const grid = document.getElementById("pillars-grid");
    if (!grid) return;

    grid.innerHTML = ENGINEERING_PILLARS.map(
      (pillar) => `
        <article class="pillar-card">
          <span class="pillar-index">${escapeHtml(pillar.index)}</span>
          <h3 class="pillar-title">${renderBidiHtml(pillar.title[currentLang], currentLang)}</h3>
          <p class="pillar-desc">${renderBidiHtml(pillar.desc[currentLang], currentLang)}</p>
        </article>
      `
    ).join("");
  };

  // Language switcher button wiring (WCAG 2.5.3 Label-in-Name).
  const langToggle = document.getElementById("lang-toggle");
  const renderLangToggle = () => {
    if (!langToggle) return;
    const t = getStrings().controls;
    const targetLang = currentLang === "en" ? "ar" : "en";
    langToggle.innerHTML = `${UI_ICONS.globe}<span lang="${targetLang}">${escapeHtml(t.langLabel)}</span>`;
    langToggle.setAttribute("aria-label", t.langAria);
    langToggle.setAttribute("title", t.langAria);
    langToggle.removeAttribute("aria-pressed");
  };

  const refreshSearchAndPaletteLabels = () => {
    const strings = getStrings();
    if (searchInput) {
      searchInput.setAttribute("placeholder", strings.projects.searchPlaceholder);
      searchInput.setAttribute("aria-label", strings.projects.searchLabel);
    }
    if (paletteBtn) {
      paletteBtn.setAttribute("aria-label", strings.controls.paletteAria);
      paletteBtn.setAttribute("title", strings.controls.paletteAria);
      const lbl = paletteBtn.querySelector(".palette-trigger-label");
      if (lbl) lbl.textContent = strings.controls.paletteLabel;
    }
  };

  const renderAll = () => {
    updateStaticTranslations(currentLang);
    renderLangToggle();
    refreshSearchAndPaletteLabels();
    themeController.refreshLabels();
    if (menuBtn && mobileDrawer) {
      const t = getStrings().nav;
      const isOpen = !mobileDrawer.hidden;
      menuBtn.setAttribute("aria-label", isOpen ? t.closeMenu : t.openMenu);
    }
    renderHeroDynamic();
    renderFilters();
    renderProjects();
    renderOssFilters();
    renderOssTimeline();
    renderScoopPanel();
    renderPillars();
    terminal.refresh();
    palette.refresh();
    modal.refresh();
  };

  if (langToggle) {
    langToggle.addEventListener("click", toggleLanguage);
  }

  // Active nav section spy.
  const navLinks = [...document.querySelectorAll(".site-nav .nav-link")];
  const observedSections = ["projects", "open-source", "engineering", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (typeof IntersectionObserver === "function" && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const activeHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
            });
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  renderAll();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
