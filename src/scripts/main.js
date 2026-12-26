/**
 * Main Portfolio Application Controller — Ahmed Ammar (@byahmadammar)
 * - Interactive 3D-feel Hero Systems Constellation / Topology Graph.
 * - 3 Real In-Browser Interactive Product Playgrounds (AgentScrub, BuildReap, AegisFiles).
 * - Asymmetric Spotlight Bento Showcase for remaining repos + Architecture Specs Modal.
 * - Factual Open-Source Impact Wall (5 Merged vs 3 Pending Review) + Scoop Switcher.
 * - Desktop Ctrl+K Command Palette + Compact Mobile Drawer with integrated search.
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
import { initHeroConstellation } from "./constellation.js";
import {
  mountAegisFilesPlayground,
  mountAgentScrubPlayground,
  mountBuildReapPlayground,
} from "./playgrounds.js";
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

  // Spotlight cursor tracking for Bento cards & Playgrounds (CSSOM custom properties only).
  const attachSpotlight = (root) => {
    if (!root) return;
    root.querySelectorAll(".bento-card, .playground-shell").forEach((card) => {
      if (card.dataset.spotBound === "1") return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (ev) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${Math.round(ev.clientX - rect.left)}px`);
        card.style.setProperty("--my", `${Math.round(ev.clientY - rect.top)}px`);
      });
    });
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
    "contact-github-icon": UI_ICONS.github,
    "contact-scoop-icon": UI_ICONS.terminal,
    "contact-x-icon": UI_ICONS.arrowUpRight,
  };
  for (const [id, svg] of Object.entries(iconSlots)) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = svg;
  }

  // Initialize Hero 3D Systems Constellation centerpiece.
  initHeroConstellation(document.getElementById("hero-constellation"));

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

  // Desktop Ctrl+K Command Palette.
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
    onFocusTerminal: () => {
      const el = document.getElementById("playgrounds");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    },
  });

  const paletteBtn = document.getElementById("palette-toggle");
  if (paletteBtn) {
    paletteBtn.addEventListener("click", () => palette.open(paletteBtn));
  }

  // Mobile navigation drawer with integrated search & focus trap.
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("mobile-drawer-backdrop");
  const mainEl = document.getElementById("main-content");
  const footerEl = document.querySelector(".site-footer");
  const searchInput = document.getElementById("project-search");
  const mobileSearchForm = document.getElementById("mobile-search-form");
  const mobileSearchInput = document.getElementById("mobile-project-search");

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
      setDrawerOpen(false);
      renderBentoGrid({ announceFilter: true });
      const target = document.getElementById("bento-repos");
      if (target) target.scrollIntoView({ behavior: "smooth" });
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
      if (target instanceof Element && target.closest("a")) setDrawerOpen(false);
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

  // Render hero telemetry stats & brand name.
  const renderHeroDynamic = () => {
    const statsEl = document.getElementById("hero-telemetry");
    if (statsEl) {
      statsEl.innerHTML = SITE_PROFILE.heroStats
        .map(
          (item) => `
            <a class="hero-stat" href="${escapeHtml(item.href)}">
              <span class="hero-stat-num tabular-nums"><bdi dir="ltr">${escapeHtml(item.value)}</bdi></span>
              <span class="hero-stat-label">${escapeHtml(item.label[currentLang])}</span>
            </a>
          `
        )
        .join("");
    }

    const brandNameEl = document.getElementById("brand-name");
    if (brandNameEl) brandNameEl.textContent = SITE_PROFILE.name[currentLang];
    const footerBrandNameEl = document.getElementById("footer-brand-name");
    if (footerBrandNameEl) footerBrandNameEl.textContent = SITE_PROFILE.name[currentLang];
  };

  const buildMetaHtml = (project) => {
    const parts = [
      `<span class="tabular-nums" dir="ltr">${escapeHtml(project.index)}</span>`,
      `<span class="project-meta-sep" aria-hidden="true">/</span>`,
      `<span dir="ltr">${escapeHtml(project.primaryLanguage)}</span>`,
    ];
    if (project.license) {
      parts.push(
        `<span class="project-meta-sep" aria-hidden="true">·</span>`,
        `<span dir="ltr">${escapeHtml(project.license)}</span>`
      );
    }
    return parts.join("");
  };

  const buildSnippetHtml = (project) => {
    const t = getStrings().projects;
    if (!project.installSnippet) return "";
    return `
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
  };

  const buildTagsHtml = (project) =>
    project.tags
      .slice(0, 4)
      .map((tag) => {
        const label = typeof tag === "string" ? tag : tag[currentLang];
        const isTech = typeof tag === "string" ? true : Boolean(tag.isTech);
        const dirAttr = isTech ? ' dir="ltr"' : "";
        return `<li class="tag"${dirAttr}>${renderBidiHtml(label, isTech ? "en" : currentLang)}</li>`;
      })
      .join("");

  const buildActionsHtml = (project) => {
    const t = getStrings().projects;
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
        <a class="btn btn--ghost btn--sm" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
          ${UI_ICONS.github}
          <span>${escapeHtml(t.repoBtn)}<span class="sr-only"> — ${escapeHtml(project.name)}</span></span>
          ${UI_ICONS.arrowUpRight}
        </a>
      `);
    }

    const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
    if (safeReleasesUrl) {
      actions.push(`
        <a class="btn btn--ghost btn--sm" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t.releaseBtn)}<span class="sr-only"> — ${escapeHtml(project.name)}</span></span>
          ${UI_ICONS.external}
        </a>
      `);
    }
    return actions.join("");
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
  };

  // Render the 3 Interactive Live Product Playgrounds (AgentScrub, BuildReap, AegisFiles)
  const renderPlaygrounds = () => {
    const stack = document.getElementById("playgrounds-stack");
    if (!stack) return;
    const t = getStrings().projects;
    const flagships = PROJECTS.filter((p) => p.featured);

    stack.innerHTML = flagships
      .map((project) => {
        const markSvg = PROJECT_MARKS[project.id] || "";
        return `
          <article class="playground-shell" id="playground-${escapeHtml(project.id)}">
            <div class="playground-grid">
              <div class="playground-info">
                <div class="playground-kicker">
                  <span class="playground-num">${escapeHtml(project.index)} / PLAYGROUND</span>
                  <span class="badge badge--signal">${renderBidiHtml(project.status[currentLang], currentLang)}</span>
                </div>

                <div class="playground-title-row">
                  <div class="project-mark" aria-hidden="true">${markSvg}</div>
                  <div class="project-heading-group">
                    <h3 class="project-title"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></h3>
                    <div class="project-meta">${buildMetaHtml(project)}</div>
                  </div>
                </div>

                <div class="problem-callout">
                  <span class="problem-callout-label">${escapeHtml(t.problemLabel)}</span>
                  ${renderBidiHtml(project.problemSolved[currentLang], currentLang)}
                </div>

                <p class="project-summary">${renderBidiHtml(project.summary[currentLang], currentLang)}</p>

                ${buildSnippetHtml(project)}

                <ul class="project-tags">${buildTagsHtml(project)}</ul>

                <div class="project-actions">${buildActionsHtml(project)}</div>
              </div>

              <div class="playground-stage" id="stage-${escapeHtml(project.id)}"></div>
            </div>
          </article>
        `;
      })
      .join("");

    mountAgentScrubPlayground(document.getElementById("stage-agentscrub"), { onCopyText: copyText });
    mountBuildReapPlayground(document.getElementById("stage-buildreap"));
    mountAegisFilesPlayground(document.getElementById("stage-aegisfiles"));

    wireCommonButtons(stack);
    attachSpotlight(stack);
  };

  // Filterable Asymmetric Bento Grid for remaining repos (or all 10 when searching/filtering)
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

    const prevId = document.activeElement && bar.contains(document.activeElement) ? document.activeElement.id : null;

    bar.innerHTML = PROJECT_CATEGORIES.map((category) => {
      const count =
        category.id === "all"
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.category === category.id).length;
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
          <span class="filter-count" aria-hidden="true">${count}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-category") || "all";
        if (next === activeCategory) return;
        activeCategory = next;
        syncFilterStates();
        renderBentoGrid({ announceFilter: true });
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
      renderBentoGrid({ announceFilter: false });
    });
  }

  const renderBentoGrid = ({ announceFilter = false } = {}) => {
    const grid = document.getElementById("projects-grid");
    const statusEl = document.getElementById("projects-filter-status");
    if (!grid) return;

    const t = getStrings().projects;
    const q = projectSearchQuery.trim().toLowerCase();
    const isFiltered = activeCategory !== "all" || q !== "";

    const allMatches = PROJECTS.filter((project) => {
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

    const displayed = isFiltered ? allMatches : allMatches.filter((p) => !p.featured);

    if (statusEl) {
      const statusText = getTranslation(currentLang, "projects.filterStatus", {
        count: allMatches.length,
        total: PROJECTS.length,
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
          syncFilterStates();
          renderBentoGrid({ announceFilter: true });
        });
      }
      return;
    }

    grid.innerHTML = displayed
      .map((project) => {
        const spanClass =
          displayed.length === 1
            ? "bento-span-6"
            : isFiltered
              ? "bento-span-3"
              : project.bentoSpan || "bento-span-3";
        const badgeClass =
          project.status.tone === "signal" ? "badge badge--signal" : "badge badge--neutral";
        const markSvg = PROJECT_MARKS[project.id] || "";

        return `
          <article class="bento-card bento-repo-card ${spanClass}" data-project-id="${escapeHtml(project.id)}">
            <header class="project-card-header">
              <div class="project-identity">
                <div class="project-mark" aria-hidden="true">${markSvg}</div>
                <div class="project-heading-group">
                  <h3 class="project-title"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></h3>
                  <div class="project-meta">${buildMetaHtml(project)}</div>
                </div>
              </div>
              <span class="${badgeClass}">${renderBidiHtml(project.status[currentLang], currentLang)}</span>
            </header>

            <p class="project-summary">${renderBidiHtml(project.problemSolved[currentLang], currentLang)}</p>

            ${buildSnippetHtml(project)}

            <ul class="project-tags">${buildTagsHtml(project)}</ul>

            <div class="project-actions">${buildActionsHtml(project)}</div>
          </article>
        `;
      })
      .join("");

    wireCommonButtons(grid);
    attachSpotlight(grid);
  };

  // Open-Source Impact Wall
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
        renderOssWall({ announceFilter: true });
      });
    });
  };

  const renderOssWall = ({ announceFilter = false } = {}) => {
    const wallEl = document.getElementById("oss-wall");
    const statusEl = document.getElementById("oss-filter-status");
    if (!wallEl) return;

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

    wallEl.innerHTML = filtered
      .map((entry) => {
        const isMerged = entry.statusType === "merged";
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
          <article class="bento-card oss-card" data-oss-status="${escapeHtml(entry.statusType)}">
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

    attachSpotlight(wallEl);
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
      scoopCopy.addEventListener("click", () => copyText(activePkg.command, scoopCopy));
    }
  };

  // Engineering Pillars Bento
  const renderPillars = () => {
    const grid = document.getElementById("pillars-grid");
    if (!grid) return;

    grid.innerHTML = ENGINEERING_PILLARS.map(
      (pillar) => `
        <article class="bento-card pillar-card">
          <span class="pillar-index">${escapeHtml(pillar.index)}</span>
          <h3 class="pillar-title">${renderBidiHtml(pillar.title[currentLang], currentLang)}</h3>
          <p class="pillar-desc">${renderBidiHtml(pillar.desc[currentLang], currentLang)}</p>
        </article>
      `
    ).join("");
    attachSpotlight(grid);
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
    renderHeroDynamic();
    renderPlaygrounds();
    renderFilters();
    renderBentoGrid();
    renderOssFilters();
    renderOssWall();
    renderScoopPanel();
    renderPillars();
    palette.refresh();
    modal.refresh();
  };

  if (langToggle) {
    langToggle.addEventListener("click", toggleLanguage);
  }

  // Active nav spy & subtle scroll-linked reveal
  const navLinks = [...document.querySelectorAll(".site-nav .nav-link")];
  const observedSections = ["playgrounds", "bento-repos", "open-source", "engineering", "contact"]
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
      { rootMargin: "-30% 0px -58% 0px" }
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
