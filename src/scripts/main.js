/**
 * Main Portfolio Application Controller — Ahmed Ammar (@byahmadammar)
 * - Hero Interactive Systems Console (click tools or type real CLI commands above the fold).
 * - 3 live interactive Rust sandboxes (#projects) whose state persists across EN/AR switches.
 * - Searchable archive (#archive) with clear button, clickable rows, and exact counts.
 * - Separated Open-Source Contributions (#open-source) with interactive stat filter triggers.
 * - Engineering Principles linked directly to each project's Architecture Spec dialog.
 * - Native Screenshot Lightbox, Architecture Specs Dialog, Command Palette (Ctrl+K), Mobile Drawer.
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
import { createCommandPalette } from "./command-palette.js";
import { mountHeroConsole } from "./hero-console.js";
import {
  mountAegisFilesArtifact,
  mountAgentScrubArtifact,
  mountBuildReapArtifact,
} from "./playgrounds.js";
import { escapeHtml, renderBidiHtml, safeHttpUrl } from "./sanitize.js";

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
const ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featured);

function createLightbox({ dialog, uiIcons, getStrings }) {
  if (!dialog) return { open: () => {}, close: () => {}, refresh: () => {} };
  let activeData = null;
  let lastTrigger = null;

  const render = () => {
    if (!activeData) return;
    const p = getStrings().projects;
    const safeSrc = escapeHtml(activeData.src || "");
    const safeAlt = escapeHtml(activeData.alt || "");
    const safeCaption = escapeHtml(activeData.caption || "");

    dialog.setAttribute("aria-label", p.lightboxLabel);
    dialog.innerHTML = `
      <div class="lightbox-surface">
        <header class="lightbox-header">
          <p class="lightbox-caption" id="lightbox-caption">${safeCaption}</p>
          <div class="lightbox-header-actions">
            <a class="btn btn--secondary btn--sm" href="${safeSrc}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(p.lightboxOpenRaw)}</span>
              ${uiIcons.external}
            </a>
            <button
              type="button"
              class="dialog-close"
              id="lightbox-close"
              aria-label="${escapeHtml(p.lightboxClose)}"
            >
              ${uiIcons.close}
            </button>
          </div>
        </header>
        <div class="lightbox-viewport">
          <img class="lightbox-image" src="${safeSrc}" alt="${safeAlt}">
        </div>
      </div>
    `;

    const closeBtn = dialog.querySelector("#lightbox-close");
    if (closeBtn) closeBtn.addEventListener("click", () => close());
  };

  const open = (data, trigger = null) => {
    if (!data || !data.src) return;
    activeData = data;
    lastTrigger = trigger || document.activeElement;
    render();
    dialog.setAttribute("aria-labelledby", "lightbox-caption");
    dialog.removeAttribute("aria-label");

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    const closeBtn = dialog.querySelector("#lightbox-close");
    if (closeBtn) closeBtn.focus();
  };

  const close = () => {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  };

  dialog.addEventListener("close", () => {
    activeData = null;
    dialog.removeAttribute("aria-labelledby");
    dialog.setAttribute("aria-label", getStrings().projects.lightboxLabel);
    if (lastTrigger && typeof lastTrigger.focus === "function" && document.contains(lastTrigger)) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  return {
    open,
    close,
    refresh: () => {
      if (dialog.open && activeData) render();
      else dialog.setAttribute("aria-label", getStrings().projects.lightboxLabel);
    },
  };
}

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

  const copyResetTimers = new WeakMap();
  const stageControllers = new Map();
  let caseStudiesMounted = false;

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

  const jumpToSection = (href) => {
    if (!href || !href.startsWith("#")) return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    if (window.history && typeof window.history.pushState === "function") {
      try {
        window.history.pushState(null, "", href);
      } catch {
        // Ignore non-HTTP history errors
      }
    }
    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
    }
    target.scrollIntoView({ behavior: "smooth" });
    target.focus({ preventScroll: true });
  };

  const jumpToDemo = (id) => {
    const stage = document.getElementById(`stage-${id}`);
    if (!stage) return;
    const focusTarget =
      id === "agentscrub"
        ? "#scrub-input"
        : id === "buildreap"
          ? "[data-reap-id]"
          : "#aegis-search-input";
    if (typeof stage.__setArtifactMode === "function") {
      stage.__setArtifactMode("sample", focusTarget);
    }
    stage.scrollIntoView({ behavior: "smooth", block: "center" });
  };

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
        if (!triggerBtn.dataset.idleHtml) {
          triggerBtn.dataset.idleHtml = triggerBtn.innerHTML;
        }
        const prevTimer = copyResetTimers.get(triggerBtn);
        if (prevTimer) window.clearTimeout(prevTimer);

        triggerBtn.classList.add("is-copied");
        triggerBtn.innerHTML = `${UI_ICONS.check}<span>${escapeHtml(t.projects.copiedBtn)}</span>`;

        const timer = window.setTimeout(() => {
          triggerBtn.classList.remove("is-copied");
          if (triggerBtn.dataset.idleHtml) {
            triggerBtn.innerHTML = triggerBtn.dataset.idleHtml;
          }
          delete triggerBtn.dataset.idleHtml;
          copyResetTimers.delete(triggerBtn);
        }, 1600);
        copyResetTimers.set(triggerBtn, timer);
      }
    } else {
      showToast(t.controls.copyFailedToast);
      announce(t.controls.copyFailedToast);
    }
  };

  // Inject AA monogram SVG into brand slots.
  document.querySelectorAll("[data-monogram-slot]").forEach((slot) => {
    slot.innerHTML = MONOGRAM_SVG;
  });

  // Inject UI icons into static slots.
  const iconSlots = {
    "cta-projects-icon": UI_ICONS.arrowRight,
    "cta-github-icon": UI_ICONS.github,
    "header-palette-icon": UI_ICONS.search,
    "mobile-search-icon": UI_ICONS.search,
    "project-search-icon": UI_ICONS.search,
    "project-search-clear": UI_ICONS.close,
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

  const lightbox = createLightbox({
    dialog: document.getElementById("lightbox-dialog"),
    uiIcons: UI_ICONS,
    getStrings,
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

  // Hero Interactive Systems Console (above the fold).
  const heroConsole = mountHeroConsole(document.getElementById("hero-console"), {
    projects: PROJECTS,
    ossGroups: OSS_GROUPS,
    profile: SITE_PROFILE,
    uiIcons: UI_ICONS,
    getStrings,
    onOpenProject: (id, trigger) => modal.open(id, trigger),
    onJumpToDemo: jumpToDemo,
    onCopyText: copyText,
    onToggleTheme: () => themeController.toggleTheme(),
    onToggleLang: () => toggleLanguage(),
  });

  // Command Palette (Ctrl+K / Cmd+K).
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
    onJumpToSection: jumpToSection,
    onFocusConsole: () => {
      const heroEl = document.getElementById("hero-console");
      if (heroEl) heroEl.scrollIntoView({ behavior: "smooth", block: "center" });
      heroConsole.focusInput();
    },
  });

  const paletteBtn = document.getElementById("palette-toggle");
  if (paletteBtn) {
    paletteBtn.addEventListener("click", () => palette.open(paletteBtn));
  }

  // Pressing "/" outside text fields focuses the Hero Console when near the top or opens the Command Palette.
  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    const active = document.activeElement;
    if (
      active &&
      (active.tagName === "INPUT" ||
        active.tagName === "TEXTAREA" ||
        active.tagName === "SELECT" ||
        active.isContentEditable)
    ) {
      return;
    }
    if (document.querySelector("dialog[open]")) return;
    event.preventDefault();
    if (window.scrollY < 500) {
      heroConsole.focusInput();
    } else {
      palette.open(active);
    }
  });

  // Mobile navigation drawer with integrated archive search & destination focus transfer.
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("mobile-drawer-backdrop");
  const mainEl = document.getElementById("main-content");
  const footerEl = document.querySelector(".site-footer");
  const searchInput = document.getElementById("project-search");
  const searchClearBtn = document.getElementById("project-search-clear");
  const mobileSearchForm = document.getElementById("mobile-search-form");
  const mobileSearchInput = document.getElementById("mobile-project-search");

  const syncSearchClearBtn = () => {
    if (searchClearBtn) {
      searchClearBtn.hidden = projectSearchQuery.length === 0;
    }
  };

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
      const firstFocus = mobileDrawer.querySelector("a, input");
      if (firstFocus) firstFocus.focus();
    } else if (restoreFocus) {
      menuBtn.focus();
    }
  };

  if (mobileSearchForm && mobileSearchInput) {
    mobileSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      projectSearchQuery = mobileSearchInput.value.trim();
      if (searchInput) searchInput.value = projectSearchQuery;
      syncSearchClearBtn();
      setDrawerOpen(false, { restoreFocus: false });
      renderArchiveGrid({ announceFilter: true });
      jumpToSection("#archive");
    });
  }

  if (menuBtn && mobileDrawer) {
    setDrawerOpen(false);

    menuBtn.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      setDrawerOpen(!isOpen, { restoreFocus: isOpen });
    });

    if (drawerBackdrop) {
      drawerBackdrop.addEventListener("click", () => {
        if (!mobileDrawer.hidden) setDrawerOpen(false, { restoreFocus: true });
      });
    }

    mobileDrawer.addEventListener("click", (event) => {
      const target = event.target;
      const link = target instanceof Element ? target.closest("a[href^='#']") : null;
      if (!link) return;
      event.preventDefault();
      const href = link.getAttribute("href");
      setDrawerOpen(false, { restoreFocus: false });
      jumpToSection(href);
    });

    document.addEventListener("keydown", (event) => {
      if (mobileDrawer.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerOpen(false, { restoreFocus: true });
      }
    });

    if (window.matchMedia) {
      const desktopMq = window.matchMedia("(min-width: 900px)");
      if (typeof desktopMq.addEventListener === "function") {
        desktopMq.addEventListener("change", (ev) => {
          if (ev.matches && !mobileDrawer.hidden) setDrawerOpen(false);
        });
      }
    }
  }

  const renderBrandNames = () => {
    const brandNameEl = document.getElementById("brand-name");
    if (brandNameEl) brandNameEl.textContent = SITE_PROFILE.name[currentLang];
    const footerBrandNameEl = document.getElementById("footer-brand-name");
    if (footerBrandNameEl) footerBrandNameEl.textContent = SITE_PROFILE.name[currentLang];
  };

  const buildMetaHtml = (project) => {
    const parts = [`<span class="project-meta-item" dir="ltr">${escapeHtml(project.primaryLanguage)}</span>`];
    if (project.license) {
      parts.push(`<span class="project-meta-item" dir="ltr">${escapeHtml(project.license)}</span>`);
    }
    if (project.releasesUrl) {
      parts.push(`<span class="project-meta-item measured" dir="ltr">${escapeHtml(project.status[currentLang])}</span>`);
    }
    return parts.join("");
  };

  const buildSnippetHtml = (project, { collapsible = false } = {}) => {
    const t = getStrings().projects;
    if (!project.installSnippet) return "";
    const bar = `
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
    `;
    if (!collapsible) return bar;
    return `
      <details class="install-disclosure">
        <summary class="install-disclosure-summary">${escapeHtml(t.labelInstall)}</summary>
        <div class="install-disclosure-body">${bar}</div>
      </details>
    `;
  };

  const wireCommonButtons = (root) => {
    if (!root) return;
    root.querySelectorAll("[data-project-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-project-inspect");
        if (id) modal.open(id, btn);
      });
    });
    root.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-copy-text");
        if (text) copyText(text, btn);
      });
    });
    root.querySelectorAll("[data-demo-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-demo-jump");
        if (id) jumpToDemo(id);
      });
    });
  };

  const buildCaseNarrativeHtml = (project) => {
    const t = getStrings().projects;
    const markSvg = PROJECT_MARKS[project.id] || "";
    const cs = project.caseStudy;
    const safeRepoUrl = safeHttpUrl(project.repoUrl);
    const safeReleasesUrl = safeHttpUrl(project.releasesUrl);

    const creditHtml =
      cs && cs.upstreamCredit
        ? `
          <p class="upstream-credit">
            ${renderBidiHtml(cs.upstreamCredit[currentLang], currentLang)}
            <a href="${escapeHtml(safeHttpUrl(cs.upstreamCredit.url) || "#")}" target="_blank" rel="noopener noreferrer" dir="ltr">
              ${escapeHtml(cs.upstreamCredit.repo)}
            </a>
          </p>
        `
        : "";

    const actionItems = [];
    if (safeRepoUrl) {
      actionItems.push(`
        <a class="btn btn--secondary btn--sm" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
          ${UI_ICONS.github}
          <span>${escapeHtml(t.repoBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
          ${UI_ICONS.arrowUpRight}
        </a>
      `);
    }
    if (safeReleasesUrl) {
      actionItems.push(`
        <a class="btn btn--secondary btn--sm" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t.releaseBtn)} (${escapeHtml(project.status[currentLang])})<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
          ${UI_ICONS.external}
        </a>
      `);
    }
    actionItems.push(`
      <button
        type="button"
        class="btn btn--secondary btn--sm"
        data-demo-jump="${escapeHtml(project.id)}"
      >
        ${UI_ICONS.terminal}
        <span>${escapeHtml(t.demoBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
      </button>
    `);
    actionItems.push(`
      <button
        type="button"
        class="btn btn--ghost btn--sm"
        id="inspect-${escapeHtml(project.id)}"
        data-project-inspect="${escapeHtml(project.id)}"
      >
        ${UI_ICONS.layers}
        <span>${escapeHtml(t.inspectBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
      </button>
    `);

    const evidenceHtml =
      cs && cs.evidence
        ? `<p class="case-evidence">${renderBidiHtml(cs.evidence[currentLang], currentLang)}</p>`
        : "";

    return `
      <header class="case-study-header">
        <div class="project-mark" aria-hidden="true">${markSvg}</div>
        <div class="project-heading-group">
          <h3 class="project-title"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></h3>
          <div class="project-meta">${buildMetaHtml(project)}</div>
        </div>
      </header>

      ${evidenceHtml}

      <dl class="case-facts">
        <div class="case-fact">
          <dt class="case-fact-label">${escapeHtml(t.labelProblem)}</dt>
          <dd class="case-fact-text">${renderBidiHtml(cs.problem[currentLang], currentLang)}</dd>
        </div>
        <div class="case-fact">
          <dt class="case-fact-label">${escapeHtml(t.labelBuilt)}</dt>
          <dd class="case-fact-text">${renderBidiHtml(cs.contribution[currentLang], currentLang)}</dd>
        </div>
        <div class="case-fact">
          <dt class="case-fact-label">${escapeHtml(t.labelDecision)}</dt>
          <dd class="case-fact-text">${renderBidiHtml(cs.decision[currentLang], currentLang)}</dd>
        </div>
      </dl>

      ${creditHtml}

      <div class="project-actions">${actionItems.join("")}</div>

      ${buildSnippetHtml(project, { collapsible: true })}
    `;
  };

  // Render the 3 Interactive Case Studies while preserving sandbox state across language switches.
  const renderCaseStudies = () => {
    const stack = document.getElementById("case-studies");
    if (!stack) return;

    if (!caseStudiesMounted) {
      stack.innerHTML = FEATURED_PROJECTS.map(
        (project) => `
          <article class="case-study" id="case-${escapeHtml(project.id)}">
            <div class="case-study-grid">
              <div class="case-study-narrative" id="narrative-${escapeHtml(project.id)}">
                ${buildCaseNarrativeHtml(project)}
              </div>
              <div class="artifact-stage" id="stage-${escapeHtml(project.id)}"></div>
            </div>
          </article>
        `
      ).join("");

      stageControllers.set(
        "agentscrub",
        mountAgentScrubArtifact(document.getElementById("stage-agentscrub"), {
          getStrings,
          onCopyText: copyText,
        })
      );
      stageControllers.set(
        "buildreap",
        mountBuildReapArtifact(document.getElementById("stage-buildreap"), {
          getStrings,
          onOpenLightbox: (data, trigger) => lightbox.open(data, trigger),
        })
      );
      stageControllers.set(
        "aegisfiles",
        mountAegisFilesArtifact(document.getElementById("stage-aegisfiles"), {
          getStrings,
          onOpenLightbox: (data, trigger) => lightbox.open(data, trigger),
        })
      );

      wireCommonButtons(stack);
      caseStudiesMounted = true;
      return;
    }

    // Update narratives and refresh mounted sandboxes in-place without losing user edits/state.
    for (const project of FEATURED_PROJECTS) {
      const narrativeEl = document.getElementById(`narrative-${project.id}`);
      if (narrativeEl) {
        narrativeEl.innerHTML = buildCaseNarrativeHtml(project);
        wireCommonButtons(narrativeEl);
      }
      const ctrl = stageControllers.get(project.id);
      if (ctrl) ctrl.refresh();
    }
  };

  // Searchable Engineering Index (Remaining 7 projects; visible count == rendered rows)
  const syncFilterStates = () => {
    const bar = document.getElementById("project-filters");
    if (!bar) return;
    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      const cat = btn.getAttribute("data-category");
      const active = cat === activeCategory;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  const renderFilters = () => {
    const bar = document.getElementById("project-filters");
    if (!bar) return;

    const prevId =
      document.activeElement && bar.contains(document.activeElement)
        ? document.activeElement.id
        : null;

    bar.innerHTML = PROJECT_CATEGORIES.map((category) => {
      const count =
        category.id === "all"
          ? ARCHIVE_PROJECTS.length
          : ARCHIVE_PROJECTS.filter((p) => p.category === category.id).length;
      const active = activeCategory === category.id;
      return `
        <button
          type="button"
          class="filter-btn${active ? " is-active" : ""}"
          id="filter-${escapeHtml(category.id)}"
          data-category="${escapeHtml(category.id)}"
          aria-pressed="${active ? "true" : "false"}"
        >
          <span>${renderBidiHtml(category[currentLang], currentLang)}</span>
          <span class="filter-count measured" aria-hidden="true">${count}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-category") || "all";
        if (next === activeCategory) return;
        activeCategory = next;
        syncFilterStates();
        renderArchiveGrid({ announceFilter: true });
      });
    });

    if (prevId) {
      const restored = document.getElementById(prevId);
      if (restored) restored.focus();
    }
  };

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      projectSearchQuery = searchInput.value;
      if (mobileSearchInput) mobileSearchInput.value = projectSearchQuery;
      syncSearchClearBtn();
      renderArchiveGrid({ announceFilter: false });
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener("click", () => {
      projectSearchQuery = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      if (mobileSearchInput) mobileSearchInput.value = "";
      syncSearchClearBtn();
      renderArchiveGrid({ announceFilter: true });
    });
  }

  const renderArchiveGrid = ({ announceFilter = false } = {}) => {
    const grid = document.getElementById("projects-grid");
    const statusEl = document.getElementById("projects-filter-status");
    if (!grid) return;

    const t = getStrings().projects;
    const q = projectSearchQuery.trim().toLowerCase();

    const displayed = ARCHIVE_PROJECTS.filter((project) => {
      if (activeCategory !== "all" && project.category !== activeCategory) return false;
      if (!q) return true;
      const hay = [
        project.name,
        project.id,
        project.tagline.en,
        project.tagline.ar,
        project.problemSolved.en,
        project.problemSolved.ar,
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
        count: displayed.length,
        total: ARCHIVE_PROJECTS.length,
      });
      statusEl.textContent = statusText;
      if (announceFilter) announce(statusText);
    }

    if (displayed.length === 0) {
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
          if (mobileSearchInput) mobileSearchInput.value = "";
          syncSearchClearBtn();
          syncFilterStates();
          renderArchiveGrid({ announceFilter: true });
          const allBtn = document.getElementById("filter-all");
          if (allBtn) allBtn.focus();
        });
      }
      return;
    }

    grid.innerHTML = displayed
      .map((project) => {
        const badgeClass =
          project.publiclyIndexed ? "status-pill status-pill--public" : "status-pill status-pill--private";
        const safeRepoUrl = safeHttpUrl(project.repoUrl);
        const safeReleasesUrl = safeHttpUrl(project.releasesUrl);

        const actions = [];
        if (safeRepoUrl) {
          actions.push(`
            <a class="archive-link" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
              ${UI_ICONS.github}
              <span>${escapeHtml(t.repoBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
              ${UI_ICONS.arrowUpRight}
            </a>
          `);
        }
        if (safeReleasesUrl) {
          actions.push(`
            <a class="archive-link" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(t.releaseBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
              ${UI_ICONS.external}
            </a>
          `);
        }
        actions.push(`
          <button
            type="button"
            class="archive-link archive-link--btn"
            id="inspect-${escapeHtml(project.id)}"
            data-project-inspect="${escapeHtml(project.id)}"
          >
            ${UI_ICONS.layers}
            <span>${escapeHtml(t.inspectBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
          </button>
        `);

        return `
          <article class="archive-row" data-project-id="${escapeHtml(project.id)}">
            <div class="archive-row-identity">
              <h3 class="archive-title">
                <button
                  type="button"
                  class="archive-title-btn"
                  data-project-inspect="${escapeHtml(project.id)}"
                >
                  <bdi dir="ltr">${escapeHtml(project.name)}</bdi>
                </button>
              </h3>
              <div class="project-meta">${buildMetaHtml(project)}</div>
              <div><span class="${badgeClass}">${renderBidiHtml(project.status[currentLang], currentLang)}</span></div>
            </div>

            <div class="archive-row-body">
              <p class="archive-summary">${renderBidiHtml(project.problemSolved[currentLang], currentLang)}</p>
              ${buildSnippetHtml(project, { collapsible: true })}
            </div>

            <div class="archive-row-actions">
              <div class="archive-actions">${actions.join("")}</div>
            </div>
          </article>
        `;
      })
      .join("");

    wireCommonButtons(grid);
  };

  // Open-Source Contributions — Strictly Separated: Shipped Bug Fixes, Merged Listings, Open PRs
  const allOssEntries = OSS_GROUPS.flatMap((group) =>
    group.entries.map((entry) => ({
      ...entry,
      groupId: group.id,
      groupTitle: group.title,
    }))
  );

  const syncOssFilterStates = () => {
    const bar = document.getElementById("oss-filters");
    if (bar) {
      bar.querySelectorAll(".filter-btn").forEach((btn) => {
        const id = btn.getAttribute("data-oss-filter");
        const active = id === activeOssFilter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }
    document.querySelectorAll("[data-oss-stat-filter]").forEach((btn) => {
      const id = btn.getAttribute("data-oss-stat-filter");
      const active = id === activeOssFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  // Wire clickable summary stat buttons to filter the OSS audit trail.
  document.querySelectorAll("[data-oss-stat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-oss-stat-filter") || "all";
      activeOssFilter = activeOssFilter === target ? "all" : target;
      syncOssFilterStates();
      renderOssWall({ announceFilter: true });
    });
  });

  const renderOssFilters = () => {
    const bar = document.getElementById("oss-filters");
    if (!bar) return;

    const prevId =
      document.activeElement && bar.contains(document.activeElement)
        ? document.activeElement.id
        : null;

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
        renderOssWall({ announceFilter: true });
      });
    });

    syncOssFilterStates();

    if (prevId) {
      const restored = document.getElementById(prevId);
      if (restored) restored.focus();
    }
  };

  const renderOssEntry = (entry, t) => {
    const statusCls =
      entry.statusType === "shipped"
        ? "oss-status oss-status--shipped"
        : entry.statusType === "listing"
          ? "oss-status oss-status--listing"
          : "oss-status oss-status--open";
    const statusLabel =
      entry.statusType === "shipped"
        ? t.statusShipped
        : entry.statusType === "listing"
          ? t.statusListing
          : t.statusOpen;
    const statusIcon = entry.statusType === "open" ? UI_ICONS.gitPullRequest : UI_ICONS.gitMerge;

    const versionLabel =
      typeof entry.version === "string" ? entry.version : entry.version[currentLang];
    const safePrUrl = safeHttpUrl(entry.prUrl) || "#";
    const safeReleaseUrl = safeHttpUrl(entry.releaseUrl);
    const safeRepoUrl = safeHttpUrl(`https://github.com/${entry.repo}`) || "#";

    const releasePill = safeReleaseUrl
      ? `<a class="oss-version oss-version-link" href="${escapeHtml(safeReleaseUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t.releaseNotesPrefix)} ${escapeHtml(versionLabel)}">${escapeHtml(versionLabel)}</a>`
      : "";

    return `
      <article class="oss-entry" data-oss-status="${escapeHtml(entry.statusType)}">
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
  };

  const renderOssWall = ({ announceFilter = false } = {}) => {
    const wallEl = document.getElementById("oss-wall");
    const statusEl = document.getElementById("oss-filter-status");
    if (!wallEl) return;

    const t = getStrings().oss;
    const groupsToShow =
      activeOssFilter === "all"
        ? OSS_GROUPS
        : OSS_GROUPS.filter((g) => g.statusType === activeOssFilter);

    const visibleCount = groupsToShow.reduce((acc, g) => acc + g.entries.length, 0);

    if (statusEl) {
      const text = getTranslation(currentLang, "oss.filterStatus", {
        count: visibleCount,
        total: allOssEntries.length,
      });
      statusEl.textContent = text;
      if (announceFilter) announce(text);
    }

    wallEl.innerHTML = groupsToShow
      .map(
        (group) => `
          <div class="oss-group" data-oss-group="${escapeHtml(group.id)}">
            <div class="oss-group-head">
              <h3 class="oss-group-title">${renderBidiHtml(group.title[currentLang], currentLang)}</h3>
              <span class="oss-group-count tabular-nums"><bdi dir="ltr">${group.entries.length}</bdi></span>
            </div>
            <p class="oss-group-summary">${renderBidiHtml(group.summary[currentLang], currentLang)}</p>
            <div class="oss-group-list">
              ${group.entries.map((entry) => renderOssEntry(entry, t)).join("")}
            </div>
          </div>
        `
      )
      .join("");
  };

  // Portable Scoop Bucket switcher panel (focus-preserving).
  const renderScoopPanel = (focusScoopId = null) => {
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
          renderScoopPanel(nextId);
        }
      });
    });

    const scoopCopy = panel.querySelector("#scoop-copy-btn");
    if (scoopCopy) {
      scoopCopy.addEventListener("click", () => copyText(activePkg.command, scoopCopy));
    }

    if (focusScoopId) {
      const targetBtn = panel.querySelector(`[data-scoop-tab="${focusScoopId}"]`);
      if (targetBtn) targetBtn.focus({ preventScroll: true });
    }
  };

  // Engineering Principles with live spec-inspection chips linking to each implementing tool.
  const renderPillars = () => {
    const grid = document.getElementById("pillars-grid");
    if (!grid) return;

    grid.innerHTML = ENGINEERING_PILLARS.map((pillar) => {
      const chips = (pillar.relatedProjects || [])
        .map((id) => PROJECTS.find((p) => p.id === id))
        .filter(Boolean)
        .map(
          (proj) => `
            <button
              type="button"
              class="pillar-chip"
              data-project-inspect="${escapeHtml(proj.id)}"
              dir="ltr"
            >
              ${escapeHtml(proj.name)}
            </button>
          `
        )
        .join("");

      return `
        <article class="pillar-item">
          <h3 class="pillar-title">${renderBidiHtml(pillar.title[currentLang], currentLang)}</h3>
          <p class="pillar-desc">${renderBidiHtml(pillar.desc[currentLang], currentLang)}</p>
          ${chips ? `<div class="pillar-links">${chips}</div>` : ""}
        </article>
      `;
    }).join("");

    wireCommonButtons(grid);
  };

  // Language switcher button (WCAG 2.5.3 Label-in-Name).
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

  const refreshControls = () => {
    const strings = getStrings();
    if (searchInput) {
      searchInput.setAttribute("placeholder", strings.projects.searchPlaceholder);
      searchInput.setAttribute("aria-label", strings.projects.searchLabel);
    }
    if (searchClearBtn) {
      searchClearBtn.setAttribute("aria-label", strings.projects.clearSearchLabel);
    }
    if (mobileSearchInput) {
      mobileSearchInput.setAttribute("placeholder", strings.nav.mobileSearchPlaceholder);
      mobileSearchInput.setAttribute("aria-label", strings.nav.mobileSearchLabel);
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
    refreshControls();
    themeController.refreshLabels();
    if (menuBtn && mobileDrawer) {
      const t = getStrings().nav;
      menuBtn.setAttribute("aria-label", !mobileDrawer.hidden ? t.closeMenu : t.openMenu);
    }
    renderBrandNames();
    heroConsole.refresh();
    renderCaseStudies();
    renderFilters();
    renderArchiveGrid();
    renderOssFilters();
    renderOssWall();
    renderScoopPanel();
    renderPillars();
    palette.refresh();
    modal.refresh();
    lightbox.refresh();
    syncSearchClearBtn();
  };

  if (langToggle) {
    langToggle.addEventListener("click", toggleLanguage);
  }

  // Active nav spy (clears active state when back at the top hero)
  const navLinks = [...document.querySelectorAll(".site-nav .nav-link")];
  const heroSection = document.querySelector(".hero");
  const observedSections = ["projects", "archive", "open-source", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (typeof IntersectionObserver === "function" && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target === heroSection) {
            navLinks.forEach((link) => link.classList.remove("is-active"));
            continue;
          }
          const activeHref = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
          });
        }
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    if (heroSection) navObserver.observe(heroSection);
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  renderAll();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
