/**
 * Main Portfolio Controller — Ahmed Ammar (@byahmadammar)
 * - Editorial Masthead quick-index (4 Selected Projects wired directly to the horizontal gallery).
 * - Sticky scroll-scrubbed organic ink curtain, contrast-adaptive header, and scroll/swipe gallery via story.js.
 * - 4 Selected Work slides inside deep obsidian horizontal gallery (AegisFiles, BuildReap, AgentScrub, ClipAegis).
 * - Searchable, filterable Project Archive smooth CSS-Grid accordions (remaining 6 projects).
 * - Deduplicated Open-Source Contributions ledger (Shipped Fixes / Merged Listings / Open PRs) + Scoop strip.
 * - Accessible native <dialog> modals (architecture specs + full-size screenshot lightbox) & mobile drawer.
 */

import {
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
import {
  mountAegisFilesArtifact,
  mountAgentScrubArtifact,
  mountBuildReapArtifact,
  mountClipAegisArtifact,
} from "./playgrounds.js";
import { escapeHtml, renderBidiHtml, safeHttpUrl } from "./sanitize.js";
import { initPointerEffects } from "./pointer.js";
import { CHEVRON_DOWN_SVG, initStory, wireAccordion } from "./story.js";
import "./antigravity.js";

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
const ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featured);
const SELECTED_INDEX_IDS = ["aegisfiles", "buildreap", "agentscrub", "clipaegis"];

function createLightbox({ dialog, uiIcons, getLang, getStrings }) {
  if (!dialog) return { open: () => {}, close: () => {}, refresh: () => {} };
  let activeData = null;
  let lastTrigger = null;

  const render = () => {
    if (!activeData) return;
    const lang = getLang();
    const p = getStrings().projects;
    const safeSrc = escapeHtml(activeData.src || "");
    const safeAlt = escapeHtml(activeData.alt || "");
    const safeCaptionHtml = renderBidiHtml(activeData.caption || "", lang);

    dialog.setAttribute("aria-label", p.lightboxLabel);
    dialog.innerHTML = `
      <div class="lightbox-surface">
        <header class="lightbox-header">
          <p class="lightbox-caption" id="lightbox-caption">${safeCaptionHtml}</p>
          <div class="lightbox-header-actions">
            <a class="editorial-link editorial-link--muted" href="${safeSrc}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(p.lightboxOpenRaw)}</span>
              ${uiIcons.arrowUpRight}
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

  const expandedArchiveIds = new Set();
  const expandedCaseDrawerIds = new Set();
  const copyResetTimers = new WeakMap();
  const stageControllers = new Map();
  const desktopGalleryMq =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(min-width: 960px)")
      : null;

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

  // Inject monogram & static inline icons.
  document.querySelectorAll("[data-monogram-slot]").forEach((slot) => {
    slot.innerHTML = MONOGRAM_SVG;
  });
  document.querySelectorAll("[data-icon-slot]").forEach((slot) => {
    const iconName = slot.getAttribute("data-icon-slot");
    if (iconName && UI_ICONS[iconName]) {
      slot.innerHTML = UI_ICONS[iconName];
    }
  });
  const searchIcon = document.getElementById("project-search-icon");
  if (searchIcon) searchIcon.innerHTML = UI_ICONS.search;
  const searchClearBtn = document.getElementById("project-search-clear");
  if (searchClearBtn) searchClearBtn.innerHTML = UI_ICONS.close;

  const parseProjectHash = () => {
    const raw = String(window.location.hash || "").replace(/^#/, "");
    const match = raw.match(/^project=([a-z0-9-]+)$/i);
    if (!match) return null;
    const slug = match[1].toLowerCase();
    const found = PROJECTS.find((item) => item.id.toLowerCase() === slug);
    return found ? found.id : null;
  };

  const setProjectHash = (projectId) => {
    if (!window.history || typeof window.history.replaceState !== "function") return;
    try {
      const targetHash = projectId ? `#project=${encodeURIComponent(projectId)}` : "";
      if (window.location.hash === targetHash) return;
      const url = new URL(window.location.href);
      url.hash = targetHash;
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore history restrictions on non-HTTP origins.
    }
  };

  const modal = createProjectModal({
    dialog: document.getElementById("project-dialog"),
    projects: PROJECTS,
    marks: PROJECT_MARKS,
    uiIcons: UI_ICONS,
    getLang,
    getStrings,
    onCopyText: copyText,
    onOpen: (projectId) => setProjectHash(projectId),
    onClose: () => {
      if (parseProjectHash()) {
        setProjectHash("");
      }
    },
  });

  const lightbox = createLightbox({
    dialog: document.getElementById("lightbox-dialog"),
    uiIcons: UI_ICONS,
    getLang,
    getStrings,
  });

  const themeController = initThemeControl({
    button: document.getElementById("theme-toggle"),
    icons: UI_ICONS,
    getStrings,
    onAnnounce: announce,
  });

  const story = initStory({
    uiIcons: UI_ICONS,
    onSlideChange: (slideIndex, total) => {
      const project = FEATURED_PROJECTS[slideIndex];
      if (!project) return;
      announce(
        getTranslation(getLang(), "projects.railSlideAnnounce", {
          current: slideIndex + 1,
          total,
          name: project.name,
        })
      );
    },
  });

  const pointer = initPointerEffects({
    getInkSweep: () => story.getInkSweep(),
  });

  /* ------------------------------------------------------------------------
     1. Masthead Selected Work Quick-Index (Wired to Horizontal Rail & Archive)
     ------------------------------------------------------------------------ */
  const renderSelectedIndex = () => {
    const list = document.getElementById("selected-index-list");
    if (!list) return;
    const lang = getLang();

    const items = SELECTED_INDEX_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
    list.innerHTML = items
      .map((project, idx) => {
        const featuredIdx = FEATURED_PROJECTS.findIndex((p) => p.id === project.id);
        const isFeaturedSlide = featuredIdx !== -1;
        const href = isFeaturedSlide ? `#case-${project.id}` : "#archive";
        const desc = (project.shortDesc && project.shortDesc[lang]) || project.tagline[lang];
        const ver = project.status[lang];
        return `
          <li class="selected-index-item">
            <a
              class="selected-index-link"
              href="${href}"
              data-index-project="${escapeHtml(project.id)}"
              ${isFeaturedSlide ? `data-rail-slide="${featuredIdx}"` : ""}
            >
              <span class="selected-index-num measured" dir="ltr">0${idx + 1}</span>
              <span class="selected-index-main">
                <span class="selected-index-title-row">
                  <span class="selected-index-name"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></span>
                  <span class="selected-index-ver measured" dir="ltr">${escapeHtml(ver)}</span>
                </span>
                <span class="selected-index-desc">${renderBidiHtml(desc, lang)}</span>
              </span>
              <span class="selected-index-arrow" aria-hidden="true">${UI_ICONS.arrowRight}</span>
            </a>
          </li>
        `;
      })
      .join("");

    list.querySelectorAll(".selected-index-link").forEach((link) => {
      link.addEventListener("click", (event) => {
        const slideAttr = link.getAttribute("data-rail-slide");
        if (slideAttr !== null) {
          event.preventDefault();
          const slideIdx = Number.parseInt(slideAttr, 10);
          if (!Number.isNaN(slideIdx)) {
            story.goToSlide(slideIdx, { scrollToSection: true, announce: true });
          }
          return;
        }

        const projectId = link.getAttribute("data-index-project");
        if (projectId === "clipaegis") {
          event.preventDefault();
          if (activeCategory !== "all" || projectSearchQuery.trim() !== "") {
            activeCategory = "all";
            projectSearchQuery = "";
            const searchInput = document.getElementById("project-search");
            if (searchInput) searchInput.value = "";
            renderArchiveFilters();
          }
          expandedArchiveIds.add("clipaegis");
          renderArchiveGrid();
          const targetRow = document.getElementById("archive-clipaegis") || document.getElementById("archive");
          if (targetRow) {
            const reduced =
              window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            targetRow.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          }
        }
      });
    });
  };

  /* ------------------------------------------------------------------------
     2. Selected Engineering Work Horizontal Gallery (#gallery-track)
     ------------------------------------------------------------------------ */
  const syncCaseDrawers = () => {
    const desktop = !desktopGalleryMq || desktopGalleryMq.matches;
    const t = getStrings().projects;
    const track = document.getElementById("gallery-track");

    for (const project of FEATURED_PROJECTS) {
      const slide = document.getElementById(`case-${project.id}`);
      const drawer = document.getElementById(`drawer-${project.id}`);
      const toggle = document.getElementById(`drawer-toggle-${project.id}`);
      const proseSlot = document.getElementById(`prose-decision-${project.id}`);
      const drawerSlot = document.getElementById(`drawer-decision-${project.id}`);
      const decisionEl = slide ? slide.querySelector(".case-decision") : null;
      const userExpanded = expandedCaseDrawerIds.has(project.id);
      const isVisible = desktop || userExpanded;

      if (decisionEl && proseSlot && drawerSlot) {
        if (desktop) {
          if (decisionEl.parentElement !== proseSlot) proseSlot.appendChild(decisionEl);
          proseSlot.hidden = false;
          drawerSlot.hidden = true;
        } else {
          if (decisionEl.parentElement !== drawerSlot) drawerSlot.appendChild(decisionEl);
          proseSlot.hidden = true;
          drawerSlot.hidden = false;
        }
      }

      if (slide) {
        slide.classList.toggle("is-drawer-open", !desktop && userExpanded);
      }

      if (drawer) {
        drawer.setAttribute("aria-hidden", String(!isVisible));
        drawer.inert = !isVisible;
        if (desktop) {
          drawer.removeAttribute("role");
          drawer.removeAttribute("aria-labelledby");
        } else {
          drawer.setAttribute("role", "region");
          drawer.setAttribute("aria-labelledby", `drawer-toggle-${project.id}`);
        }
      }

      if (toggle) {
        toggle.setAttribute("aria-expanded", String(userExpanded));
        const labelEl = toggle.querySelector("[data-drawer-label]");
        if (labelEl) {
          labelEl.textContent = userExpanded
            ? t.previewClose || t.collapseDetails
            : t.previewOpen || t.expandDetails;
        }
      }
    }

    if (track) {
      track.classList.toggle("has-expanded-drawer", !desktop && expandedCaseDrawerIds.size > 0);
    }
  };

  if (desktopGalleryMq && typeof desktopGalleryMq.addEventListener === "function") {
    desktopGalleryMq.addEventListener("change", () => {
      syncCaseDrawers();
      story.refreshRail();
    });
  }

  const renderCaseStudies = () => {
    const container = document.getElementById("gallery-track") || document.getElementById("case-studies");
    if (!container) return;
    const lang = getLang();
    const t = getStrings().projects;

    if (!container.dataset.hydrated) {
      container.dataset.hydrated = "true";
      container.innerHTML = FEATURED_PROJECTS.map(
        (project, idx) => `
          <article
            class="case-study case-slide"
            id="case-${escapeHtml(project.id)}"
            role="tabpanel"
            aria-labelledby="rail-tab-${idx}"
          >
            <div class="case-study-grid">
              <div class="case-prose-col" id="prose-${escapeHtml(project.id)}"></div>
              <div class="case-drawer" id="drawer-${escapeHtml(project.id)}">
                <div class="case-drawer-inner">
                  <div class="case-decision-slot" id="drawer-decision-${escapeHtml(project.id)}"></div>
                  <div class="case-artifact-col" id="stage-${escapeHtml(project.id)}"></div>
                </div>
              </div>
            </div>
          </article>
        `
      ).join("");

      stageControllers.set(
        "aegisfiles",
        mountAegisFilesArtifact(document.getElementById("stage-aegisfiles"), {
          getLang,
          getStrings,
          onOpenLightbox: (data, trigger) => lightbox.open(data, trigger),
        })
      );
      stageControllers.set(
        "buildreap",
        mountBuildReapArtifact(document.getElementById("stage-buildreap"), {
          getLang,
          getStrings,
          onOpenLightbox: (data, trigger) => lightbox.open(data, trigger),
        })
      );
      stageControllers.set(
        "agentscrub",
        mountAgentScrubArtifact(document.getElementById("stage-agentscrub"), {
          getLang,
          getStrings,
          onCopyText: copyText,
          onOpenLightbox: (data, trigger) => lightbox.open(data, trigger),
        })
      );
      stageControllers.set(
        "clipaegis",
        mountClipAegisArtifact(document.getElementById("stage-clipaegis"), {
          getLang,
          getStrings,
          onOpenLightbox: (data, trigger) => lightbox.open(data, trigger),
        })
      );
    }

    for (const project of FEATURED_PROJECTS) {
      const proseEl = document.getElementById(`prose-${project.id}`);
      if (!proseEl) continue;
      const drawerDecisionSlot = document.getElementById(`drawer-decision-${project.id}`);
      if (drawerDecisionSlot) drawerDecisionSlot.innerHTML = "";

      const safeRepoUrl = safeHttpUrl(project.repoUrl);
      const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
      const cmd = project.installSnippet || project.runSnippet;
      const credit = project.caseStudy?.upstreamCredit;
      const safeCreditUrl = credit ? safeHttpUrl(credit.url) : null;
      const isDrawerOpen = expandedCaseDrawerIds.has(project.id);
      const toggleLabel = isDrawerOpen
        ? t.previewClose || t.collapseDetails
        : t.previewOpen || t.expandDetails;

      proseEl.innerHTML = `
        <header class="case-header">
          <div class="case-title-line">
            <span class="case-num measured" dir="ltr">${escapeHtml(project.index)}</span>
            <h3 class="project-title"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></h3>
          </div>
          <p class="case-meta"><bdi dir="ltr">${escapeHtml(project.stackLine)}</bdi></p>
        </header>

        <p class="case-prose">${renderBidiHtml(project.problemSolved[lang], lang)}</p>

        <div class="case-decision-slot" id="prose-decision-${escapeHtml(project.id)}">
          <p class="case-decision">${renderBidiHtml(project.caseStudy.decision[lang], lang)}</p>
        </div>

        ${
          credit && safeCreditUrl
            ? `<p class="case-credit">${renderBidiHtml(credit[lang], lang)} <a href="${escapeHtml(safeCreditUrl)}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">${escapeHtml(credit.repo)}</bdi></a></p>`
            : ""
        }

        ${
          cmd
            ? `
              <div class="snippet-bar">
                <code class="snippet-code">${escapeHtml(cmd)}</code>
                <button
                  type="button"
                  class="copy-btn"
                  data-copy-cmd="${escapeHtml(cmd)}"
                  aria-label="${escapeHtml(t.copyAriaPrefix)} ${escapeHtml(project.name)}"
                >
                  ${UI_ICONS.copy}
                  <span>${escapeHtml(t.copyBtn)}</span>
                </button>
              </div>
            `
            : ""
        }

        <div class="case-actions">
          <a class="editorial-link" href="${escapeHtml(new URL(`../${project.id}/`, import.meta.url).pathname)}">
            <span>${escapeHtml(getStrings().project?.page?.projectPageLink || (lang === "ar" ? "صفحة المشروع" : "Project page"))}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
            ${UI_ICONS.arrowRight}
          </a>
          ${
            safeRepoUrl
              ? `
                <a class="editorial-link editorial-link--muted" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>${escapeHtml(t.repoBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
                  ${UI_ICONS.arrowUpRight}
                </a>
              `
              : ""
          }
          ${
            safeReleasesUrl
              ? `
                <a class="editorial-link editorial-link--muted" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>${escapeHtml(t.releaseBtn)} (<bdi dir="ltr">${escapeHtml(project.status[lang])}</bdi>)<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
                  ${UI_ICONS.arrowUpRight}
                </a>
              `
              : ""
          }
          <button
            type="button"
            class="editorial-link editorial-link--muted"
            data-open-spec="${escapeHtml(project.id)}"
          >
            <span>${escapeHtml(t.inspectBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
          </button>
        </div>

        <button
          type="button"
          class="case-drawer-toggle"
          id="drawer-toggle-${escapeHtml(project.id)}"
          data-drawer-project="${escapeHtml(project.id)}"
          aria-expanded="${isDrawerOpen}"
          aria-controls="drawer-${escapeHtml(project.id)}"
        >
          <span data-drawer-label>${escapeHtml(toggleLabel)}</span>
          <span class="case-drawer-chevron" aria-hidden="true">${CHEVRON_DOWN_SVG}</span>
        </button>
      `;

      proseEl.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const text = btn.getAttribute("data-copy-cmd");
          if (text) copyText(text, btn);
        });
      });

      proseEl.querySelectorAll("[data-open-spec]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-open-spec");
          if (id) modal.open(id, btn);
        });
      });

      const drawerToggle = proseEl.querySelector("[data-drawer-project]");
      if (drawerToggle) {
        drawerToggle.addEventListener("click", () => {
          const id = drawerToggle.getAttribute("data-drawer-project");
          if (!id) return;
          if (expandedCaseDrawerIds.has(id)) expandedCaseDrawerIds.delete(id);
          else expandedCaseDrawerIds.add(id);
          syncCaseDrawers();
        });
      }
    }

    stageControllers.forEach((ctrl) => ctrl.refresh());
    syncCaseDrawers();
    story.refreshRail();
  };

  /* ------------------------------------------------------------------------
     3. Project Archive Hairline Accordions (#projects-grid — 6 Projects)
     ------------------------------------------------------------------------ */
  const filterArchiveProjects = () => {
    const q = projectSearchQuery.trim().toLowerCase();
    return ARCHIVE_PROJECTS.filter((project) => {
      if (activeCategory !== "all" && project.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = [
        project.name,
        project.primaryLanguage,
        project.stackLine,
        project.repoSlug || "",
        project.tagline.en,
        project.tagline.ar,
        project.problemSolved.en,
        project.problemSolved.ar,
        project.summary.en,
        project.summary.ar,
        ...project.tags.map((t) => `${t.en} ${t.ar}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  };

  const renderArchiveFilters = () => {
    const bar = document.getElementById("project-filters");
    if (!bar) return;
    const lang = getLang();

    bar.innerHTML = PROJECT_CATEGORIES.map((cat) => {
      const count =
        cat.id === "all"
          ? ARCHIVE_PROJECTS.length
          : ARCHIVE_PROJECTS.filter((p) => p.category === cat.id).length;
      const isActive = cat.id === activeCategory;
      return `
        <button
          type="button"
          class="filter-btn ${isActive ? "is-active" : ""}"
          aria-pressed="${isActive}"
          data-category="${escapeHtml(cat.id)}"
        >
          <span>${renderBidiHtml(cat[lang], lang)}</span>
          <span class="filter-count measured" aria-hidden="true">${count}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-category");
        if (next && next !== activeCategory) {
          activeCategory = next;
          renderArchiveFilters();
          renderArchiveGrid();
        }
      });
    });
  };

  const renderArchiveGrid = () => {
    const grid = document.getElementById("projects-grid");
    const statusEl = document.getElementById("projects-filter-status");
    const searchInput = document.getElementById("project-search");
    if (!grid) return;

    const lang = getLang();
    const t = getStrings().projects;
    const pageLabel =
      getStrings().project?.page?.projectPageLink ||
      (lang === "ar" ? "صفحة المشروع" : "Project page");
    const filtered = filterArchiveProjects();

    if (searchInput) {
      searchInput.placeholder = t.searchPlaceholder;
      searchInput.setAttribute("aria-label", t.searchLabel);
    }
    if (searchClearBtn) {
      searchClearBtn.setAttribute("aria-label", t.clearSearchLabel);
      searchClearBtn.hidden = projectSearchQuery.trim().length === 0;
    }

    if (statusEl) {
      statusEl.textContent = getTranslation(lang, "projects.filterStatus", {
        count: filtered.length,
        total: ARCHIVE_PROJECTS.length,
      });
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>${escapeHtml(t.emptyMessage)}</p>
          <button type="button" class="editorial-link" id="reset-archive-filters">
            ${escapeHtml(t.resetFilters)}
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-archive-filters");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeCategory = "all";
          projectSearchQuery = "";
          if (searchInput) searchInput.value = "";
          renderArchiveFilters();
          renderArchiveGrid();
          if (searchInput) searchInput.focus();
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map((project) => {
        const safeId = escapeHtml(project.id);
        const safeRepoUrl = safeHttpUrl(project.repoUrl);
        const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
        const isExpanded = expandedArchiveIds.has(project.id);
        const cmd = project.installSnippet || project.runSnippet;
        const highlightsMarkup = project.highlights[lang]
          .map((item) => `<li>${renderBidiHtml(item, lang)}</li>`)
          .join("");
        const preview = project.previewShot;
        const previewSrc = preview
          ? new URL(`../${preview.src}`, import.meta.url).pathname
          : "";
        const previewAlt = preview
          ? lang === "ar"
            ? preview.altAr
            : preview.altEn
          : "";

        return `
          <article class="accordion-row" id="archive-${safeId}" data-scrub-row>
            <h3 class="sr-only"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></h3>
            <button
              type="button"
              class="accordion-trigger"
              id="archive-trigger-${safeId}"
              data-accordion-id="${safeId}"
              aria-expanded="${isExpanded}"
              aria-controls="archive-panel-${safeId}"
            >
              <span class="archive-identity">
                <span class="archive-title"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></span>
                <span class="archive-meta"><bdi dir="ltr">${escapeHtml(project.stackLine)}</bdi></span>
              </span>
              <span class="archive-summary">${renderBidiHtml(project.problemSolved[lang], lang)}</span>
              <span class="accordion-chevron" aria-hidden="true">${CHEVRON_DOWN_SVG}</span>
            </button>

            <div
              class="accordion-panel ${isExpanded ? "is-open" : ""}"
              id="archive-panel-${safeId}"
              role="region"
              aria-labelledby="archive-trigger-${safeId}"
              aria-hidden="${!isExpanded}"
              ${isExpanded ? "" : "inert"}
            >
              <div class="accordion-panel-inner">
                <div class="accordion-panel-body">
                  ${
                    preview
                      ? `
                        <figure class="archive-preview-figure">
                          <button
                            type="button"
                            class="archive-preview-btn"
                            data-archive-shot="${escapeHtml(previewSrc)}"
                            data-archive-alt="${escapeHtml(previewAlt)}"
                            aria-label="${escapeHtml(t.openFullSize)}: ${escapeHtml(previewAlt)}"
                          >
                            <img
                              class="archive-preview-img"
                              src="${escapeHtml(previewSrc)}"
                              alt="${escapeHtml(previewAlt)}"
                              width="${preview.w}"
                              height="${preview.h}"
                              loading="lazy"
                              decoding="async"
                            >
                          </button>
                        </figure>
                      `
                      : ""
                  }
                  <ul class="archive-highlights">${highlightsMarkup}</ul>

                  ${
                    cmd
                      ? `
                        <div class="snippet-bar">
                          <code class="snippet-code">${escapeHtml(cmd)}</code>
                          <button
                            type="button"
                            class="copy-btn"
                            data-copy-cmd="${escapeHtml(cmd)}"
                            aria-label="${escapeHtml(t.copyAriaPrefix)} ${escapeHtml(project.name)}"
                          >
                            ${UI_ICONS.copy}
                            <span>${escapeHtml(t.copyBtn)}</span>
                          </button>
                        </div>
                      `
                      : ""
                  }

                  <div class="archive-actions">
                    ${
                      project.hasPage
                        ? `
                          <a class="editorial-link" href="${escapeHtml(new URL(`../${project.id}/`, import.meta.url).pathname)}">
                            <span>${escapeHtml(pageLabel)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
                            ${UI_ICONS.arrowRight}
                          </a>
                        `
                        : ""
                    }
                    ${
                      safeRepoUrl
                        ? `
                          <a class="editorial-link${project.hasPage ? " editorial-link--muted" : ""}" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
                            <span>${escapeHtml(t.repoBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
                            ${UI_ICONS.arrowUpRight}
                          </a>
                        `
                        : `<span class="dialog-meta-line">${escapeHtml(t.privateBadgeNote)}</span>`
                    }
                    ${
                      safeReleasesUrl
                        ? `
                          <a class="editorial-link editorial-link--muted" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer">
                            <span>${escapeHtml(t.releaseBtn)} (<bdi dir="ltr">${escapeHtml(project.status[lang])}</bdi>)<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
                            ${UI_ICONS.arrowUpRight}
                          </a>
                        `
                        : ""
                    }
                    <button
                      type="button"
                      class="editorial-link editorial-link--muted"
                      data-open-spec="${safeId}"
                    >
                      <span>${escapeHtml(t.inspectBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    wireAccordion(grid, { expandedIds: expandedArchiveIds });
    story.observeReveals(grid);

    grid.querySelectorAll("[data-archive-shot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-archive-shot");
        const caption = btn.getAttribute("data-archive-alt") || "";
        if (src) lightbox.open({ src, alt: caption, caption }, btn);
      });
    });

    grid.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-copy-cmd");
        if (text) copyText(text, btn);
      });
    });

    grid.querySelectorAll("[data-open-spec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-spec");
        if (id) modal.open(id, btn);
      });
    });
  };

  /* ------------------------------------------------------------------------
     4. Open-Source Contributions Ledger & Scoop Strip
     ------------------------------------------------------------------------ */
  const totalOssEntries = OSS_GROUPS.reduce((sum, g) => sum + g.entries.length, 0);

  const renderOssFilters = () => {
    const bar = document.getElementById("oss-filters");
    if (!bar) return;
    const lang = getLang();

    bar.innerHTML = OSS_FILTERS.map((item) => {
      const count =
        item.id === "all"
          ? totalOssEntries
          : OSS_GROUPS.filter((g) => g.statusType === item.id).reduce(
              (sum, g) => sum + g.entries.length,
              0
            );
      const isActive = item.id === activeOssFilter;
      return `
        <button
          type="button"
          class="filter-btn ${isActive ? "is-active" : ""}"
          aria-pressed="${isActive}"
          data-oss-filter="${escapeHtml(item.id)}"
        >
          <span>${escapeHtml(item[lang])}</span>
          <span class="filter-count measured" aria-hidden="true">${count}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll("[data-oss-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-oss-filter");
        if (next && next !== activeOssFilter) {
          activeOssFilter = next;
          renderOssFilters();
          renderOssWall();
        }
      });
    });
  };

  const renderOssWall = () => {
    const wall = document.getElementById("oss-wall");
    const statusEl = document.getElementById("oss-filter-status");
    if (!wall) return;

    const lang = getLang();
    const ossStrings = getStrings().oss;
    const visibleGroups =
      activeOssFilter === "all"
        ? OSS_GROUPS
        : OSS_GROUPS.filter((g) => g.statusType === activeOssFilter);
    const visibleCount = visibleGroups.reduce((sum, g) => sum + g.entries.length, 0);

    if (statusEl) {
      statusEl.textContent = getTranslation(lang, "oss.filterStatus", {
        count: visibleCount,
        total: totalOssEntries,
      });
    }

    wall.innerHTML = visibleGroups
      .map(
        (group) => `
          <div class="oss-group">
            <header class="oss-group-header">
              <h3 class="oss-group-title">${escapeHtml(group.title[lang])}</h3>
              <span class="oss-group-count measured" dir="ltr">${group.entries.length}</span>
            </header>
            <p class="oss-group-summary">${renderBidiHtml(group.summary[lang], lang)}</p>
            <div class="oss-list">
              ${group.entries
                .map((entry) => {
                  const safePrUrl = safeHttpUrl(entry.prUrl);
                  const safeReleaseUrl = safeHttpUrl(entry.releaseUrl);
                  const repoUrl = safeHttpUrl(`https://github.com/${entry.repo}`);
                  return `
                    <article class="oss-entry" data-scrub-row>
                      <div class="oss-entry-head">
                        <div class="oss-entry-refs">
                          ${
                            repoUrl
                              ? `<a class="oss-repo" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" dir="ltr">${escapeHtml(entry.repo)}</a>`
                              : `<span class="oss-repo" dir="ltr">${escapeHtml(entry.repo)}</span>`
                          }
                          ${
                            safePrUrl
                              ? `<a class="oss-pr" href="${escapeHtml(safePrUrl)}" target="_blank" rel="noopener noreferrer" dir="ltr"><span>${escapeHtml(entry.prLabel)}</span>${UI_ICONS.arrowUpRight}</a>`
                              : ""
                          }
                          ${
                            safeReleaseUrl
                              ? `<a class="oss-version" href="${escapeHtml(safeReleaseUrl)}" target="_blank" rel="noopener noreferrer" dir="ltr" aria-label="${escapeHtml(ossStrings.releaseNotesPrefix)} ${escapeHtml(entry.version.en)}">${escapeHtml(entry.version.en)}</a>`
                              : ""
                          }
                        </div>
                        <time class="oss-date" datetime="${escapeHtml(entry.date)}" dir="ltr">${escapeHtml(entry.date)}</time>
                      </div>
                      <p class="oss-desc">${renderBidiHtml(entry.desc[lang], lang)}</p>
                    </article>
                  `;
                })
                .join("")}
            </div>
          </div>
        `
      )
      .join("");

    story.observeReveals(wall);
  };

  const renderScoopStrip = () => {
    const container = document.getElementById("scoop-controls");
    if (!container) return;
    const lang = getLang();
    const t = getStrings();
    const activePkg = SCOOP_PACKAGES.find((p) => p.id === activeScoopId) || SCOOP_PACKAGES[0];
    const pkgLabel = (pkg) => (lang === "ar" && pkg.labelAr ? pkg.labelAr : pkg.label);

    container.innerHTML = `
      <div class="scoop-tabs" role="group" aria-label="${escapeHtml(t.oss.scoopTabsLabel)}">
        ${SCOOP_PACKAGES.map(
          (pkg) => `
            <button
              type="button"
              class="filter-btn ${pkg.id === activePkg.id ? "is-active" : ""}"
              aria-pressed="${pkg.id === activePkg.id}"
              data-scoop-id="${escapeHtml(pkg.id)}"
            >
              <span>${renderBidiHtml(pkgLabel(pkg), lang)}</span>
            </button>
          `
        ).join("")}
      </div>
      <div class="snippet-bar">
        <code class="snippet-code">${escapeHtml(activePkg.command)}</code>
        <button
          type="button"
          class="copy-btn"
          id="scoop-copy-btn"
          aria-label="${escapeHtml(t.projects.copyAriaPrefix)} ${escapeHtml(pkgLabel(activePkg))}"
        >
          ${UI_ICONS.copy}
          <span>${escapeHtml(t.projects.copyBtn)}</span>
        </button>
      </div>
    `;

    container.querySelectorAll("[data-scoop-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-scoop-id");
        if (next && next !== activeScoopId) {
          activeScoopId = next;
          renderScoopStrip();
        }
      });
    });

    const copyBtn = document.getElementById("scoop-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyText(activePkg.command, copyBtn));
    }
  };

  /* ------------------------------------------------------------------------
     5. Header Controls, Mobile Drawer & Scroll Spy
     ------------------------------------------------------------------------ */
  const langToggle = document.getElementById("lang-toggle");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileBackdrop = document.getElementById("mobile-drawer-backdrop");
  let drawerOpen = false;

  const setDrawerOpen = (open) => {
    drawerOpen = Boolean(open);
    if (mobileDrawer) mobileDrawer.hidden = !drawerOpen;
    if (mobileBackdrop) mobileBackdrop.hidden = !drawerOpen;
    document.documentElement.classList.toggle("is-scroll-locked", drawerOpen);
    if (mobileBtn) {
      const navStrings = getStrings().nav;
      mobileBtn.setAttribute("aria-expanded", String(drawerOpen));
      mobileBtn.setAttribute("aria-label", drawerOpen ? navStrings.closeMenu : navStrings.openMenu);
      mobileBtn.innerHTML = drawerOpen ? UI_ICONS.close : UI_ICONS.menu;
    }
    if (drawerOpen && mobileDrawer) {
      const firstLink = mobileDrawer.querySelector("a");
      if (firstLink) firstLink.focus();
    } else if (!drawerOpen && mobileBtn && document.activeElement && mobileDrawer?.contains(document.activeElement)) {
      mobileBtn.focus();
    }
  };

  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => setDrawerOpen(!drawerOpen));
  }
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener("click", () => setDrawerOpen(false));
  }
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawerOpen) {
      setDrawerOpen(false);
    }
  });

  const searchInput = document.getElementById("project-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      projectSearchQuery = searchInput.value;
      renderArchiveGrid();
    });
  }
  if (searchClearBtn) {
    searchClearBtn.addEventListener("click", () => {
      projectSearchQuery = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      renderArchiveGrid();
    });
  }

  const renderChrome = () => {
    const lang = getLang();
    const t = getStrings();
    const year = new Date().getFullYear();
    updateStaticTranslations(lang);

    // Upgrade marked static prose nodes with <bdi> + atomic .bidi-token HTML in Arabic RTL.
    document.querySelectorAll("[data-i18n][data-bidi-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const raw = getTranslation(lang, key, { year });
      el.innerHTML = renderBidiHtml(raw, lang);
    });

    const brandName = document.getElementById("brand-name");
    if (brandName) brandName.textContent = SITE_PROFILE.name[lang];

    const footerMonogram = document.getElementById("footer-monogram");
    if (footerMonogram) footerMonogram.setAttribute("aria-label", SITE_PROFILE.name[lang]);

    if (langToggle) {
      const targetLang = lang === "en" ? "ar" : "en";
      langToggle.innerHTML = `<span lang="${targetLang}">${escapeHtml(t.controls.langLabel)}</span>`;
      langToggle.setAttribute("aria-label", t.controls.langAria);
      langToggle.setAttribute("title", t.controls.langAria);
    }

    if (mobileBtn) {
      mobileBtn.setAttribute("aria-label", drawerOpen ? t.nav.closeMenu : t.nav.openMenu);
      mobileBtn.innerHTML = drawerOpen ? UI_ICONS.close : UI_ICONS.menu;
    }

    themeController.refreshLabels();
    story.refreshHeaderTone();
  };

  const renderAll = ({ replayHero = false } = {}) => {
    renderChrome();
    renderSelectedIndex();
    pointer.animateHeroEntrance({ replay: replayHero });
    story.prepareScrubHeadings(document);
    story.renderFooterWordmark(SITE_PROFILE.name[getLang()], getLang());
    renderCaseStudies();
    renderArchiveFilters();
    renderArchiveGrid();
    renderOssFilters();
    renderOssWall();
    renderScoopStrip();
    modal.refresh();
    lightbox.refresh();
    story.observeReveals(document);
    pointer.refresh();
  };

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "ar" : "en";
      currentLang = applyLanguageAttributes(nextLang, { persist: true, syncUrl: true });
      renderAll({ replayHero: true });
      announce(getStrings().controls.langAnnounce);
    });
  }

  // Deterministic active section highlight in desktop nav (ZERO layout reads during scroll!)
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
  if (navLinks.length > 0) {
    const trackedSections = navLinks
      .map((link) => {
        const id = (link.getAttribute("href") || "").replace(/^#/, "");
        const el = id ? document.getElementById(id) : null;
        return el ? { id, link, el, docTop: 0, docBottom: 0 } : null;
      })
      .filter(Boolean);

    let cachedNavVh = window.innerHeight || 800;
    let cachedNavDocH = document.documentElement.scrollHeight || cachedNavVh;
    let cachedNavHeaderH = 56;

    const getDocTop = (el) => {
      let top = 0;
      let node = el;
      while (node && node !== document.body && node !== document.documentElement) {
        top += node.offsetTop || 0;
        node = node.offsetParent;
      }
      return top;
    };

    const cacheNavOffsets = () => {
      cachedNavVh = window.innerHeight || 800;
      cachedNavDocH = document.documentElement.scrollHeight || cachedNavVh;
      const hdr = document.querySelector(".site-header");
      cachedNavHeaderH = hdr ? hdr.offsetHeight || 56 : 56;
      for (const item of trackedSections) {
        item.docTop = getDocTop(item.el);
        item.docBottom = item.docTop + (item.el.offsetHeight || 0);
      }
    };

    let lastActiveId = "";
    const applyActiveNav = (nextId) => {
      if (nextId === lastActiveId) return;
      lastActiveId = nextId;
      for (const item of trackedSections) {
        item.link.classList.toggle("is-active", item.id === nextId);
      }
    };

    const syncActiveNav = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const vh = cachedNavVh;
      const docH = cachedNavDocH;
      const headerH = cachedNavHeaderH;

      if (scrollY <= 64 || trackedSections.length === 0) {
        applyActiveNav("");
        return;
      }

      const lastSection = trackedSections[trackedSections.length - 1];
      const lastTop = lastSection.docTop - scrollY;
      const lastBottom = lastSection.docBottom - scrollY;
      if (
        scrollY + vh >= docH - 24 ||
        (lastTop <= vh * 0.62 && lastBottom > headerH)
      ) {
        applyActiveNav(lastSection.id);
        return;
      }

      const probeY = headerH + vh * 0.30;
      let activeId = "";
      for (const item of trackedSections) {
        if (item.docTop - scrollY <= probeY) {
          activeId = item.id;
        }
      }
      applyActiveNav(activeId);
    };

    let navResizeTimer = 0;
    const onNavResize = () => {
      window.clearTimeout(navResizeTimer);
      navResizeTimer = window.setTimeout(() => {
        cacheNavOffsets();
        syncActiveNav();
      }, 90);
    };

    window.addEventListener("scroll", syncActiveNav, { passive: true });
    window.addEventListener("resize", onNavResize, { passive: true });
    window.addEventListener("portfolio:motionchange", () => {
      window.setTimeout(() => {
        cacheNavOffsets();
        syncActiveNav();
      }, 60);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        cacheNavOffsets();
        syncActiveNav();
      });
    }
    cacheNavOffsets();
    syncActiveNav();
  }

  const syncModalFromHash = () => {
    const slug = parseProjectHash();
    if (slug) {
      if (modal.getActiveProjectId() !== slug || !modal.isOpen()) {
        modal.open(slug, null, { syncHash: false });
      }
    } else if (modal.isOpen()) {
      modal.close();
    }
  };

  renderAll();
  syncModalFromHash();
  window.addEventListener("hashchange", syncModalFromHash);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
