/**
 * Main Portfolio Application Controller
 * - Preserves keyboard focus across category filter activations (no DOM destruction of focused button).
 * - Implements full mobile drawer focus trap, background inertness, backdrop outside-click & scroll lock.
 * - Enforces WCAG 2.4.4 distinct link/button names, WCAG 2.5.3 Label-in-Name, and single polite live announcements.
 * - Isolates LTR technical tokens inside Arabic RTL prose via renderBidiHtml() & <bdi dir="ltr">.
 */

import {
  ENGINEERING_PILLARS,
  OSS_GROUPS,
  PROJECT_CATEGORIES,
  PROJECTS,
  SITE_PROFILE,
} from "../data/site-data.js";
import { HERO_BLUEPRINT_SVG, MONOGRAM_SVG, PROJECT_MARKS, UI_ICONS } from "../data/icons.js";
import {
  applyLanguageAttributes,
  getStringsForLang,
  getTranslation,
  resolveInitialLang,
  updateStaticTranslations,
} from "./i18n-controller.js";
import { initThemeControl } from "./theme.js";
import { createProjectModal } from "./modal.js";
import { escapeHtml, renderBidiHtml, safeHttpUrl } from "./sanitize.js";

function initPortfolio() {
  let currentLang = applyLanguageAttributes(resolveInitialLang(), {
    persist: false,
    syncUrl: false,
  });
  let activeCategory = "all";

  const announcer = document.getElementById("a11y-announcer");
  const announce = (message) => {
    if (!announcer || !message) return;
    announcer.textContent = "";
    window.requestAnimationFrame(() => {
      announcer.textContent = message;
    });
  };

  const getLang = () => currentLang;
  const getStrings = () => getStringsForLang(currentLang);

  // Inject crisp original SVG marks once into static brand/hero slots.
  document.querySelectorAll("[data-monogram-slot]").forEach((slot) => {
    slot.innerHTML = MONOGRAM_SVG;
  });

  const blueprintSlot = document.getElementById("hero-blueprint-slot");
  if (blueprintSlot) {
    blueprintSlot.innerHTML = HERO_BLUEPRINT_SVG;
  }

  // Inject UI icons into static CTA buttons.
  const iconSlots = {
    "cta-projects-icon": UI_ICONS.arrowRight,
    "cta-github-icon": UI_ICONS.github,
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
  });

  const themeController = initThemeControl({
    button: document.getElementById("theme-toggle"),
    icons: UI_ICONS,
    getStrings,
    onAnnounce: announce,
  });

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

  // Render hero domains & specification ledger.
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

    const ledgerList = document.getElementById("system-ledger-list");
    if (ledgerList) {
      ledgerList.innerHTML = SITE_PROFILE.ledger
        .map((row) => {
          const valClass = row.isCode ? "system-ledger-value repo-slug" : "system-ledger-value";
          const dirAttr = row.isCode ? ' dir="ltr"' : "";
          return `
            <div class="system-ledger-row">
              <dt class="system-ledger-label">${escapeHtml(row.label[currentLang])}</dt>
              <dd class="${valClass}"${dirAttr}>${renderBidiHtml(row.value[currentLang], row.isCode ? "en" : currentLang)}</dd>
            </div>
          `;
        })
        .join("");
    }

    const brandNameEl = document.getElementById("brand-name");
    if (brandNameEl) {
      brandNameEl.textContent = SITE_PROFILE.name[currentLang];
    }
    const footerBrandNameEl = document.getElementById("footer-brand-name");
    if (footerBrandNameEl) {
      footerBrandNameEl.textContent = SITE_PROFILE.name[currentLang];
    }
  };

  // Sync active filter state in-place so focused filter buttons are never destroyed.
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

  // Render category filter bar (only rebuilt on initial load or language change).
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

  // Render project monograph cards.
  const renderProjects = ({ announceFilter = false } = {}) => {
    const grid = document.getElementById("projects-grid");
    const statusEl = document.getElementById("projects-filter-status");
    if (!grid) return;

    const t = getStrings().projects;
    const filtered =
      activeCategory === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeCategory);

    if (statusEl) {
      const statusText = getTranslation(currentLang, "projects.filterStatus", {
        count: filtered.length,
        total: PROJECTS.length,
      });
      statusEl.textContent = statusText;
      if (announceFilter) {
        announce(statusText);
      }
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="projects-empty">${escapeHtml(t.emptyMessage)}</p>`;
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
          .slice(0, 3)
          .map((bullet) => `<li>${renderBidiHtml(bullet, currentLang)}</li>`)
          .join("");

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

            <ul class="project-tags">${tags}</ul>

            <div class="project-actions">${actions.join("")}</div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-project-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const projectId = btn.getAttribute("data-project-inspect");
        if (projectId) {
          modal.open(projectId, btn);
        }
      });
    });
  };

  // Render Open-Source Contributions ledger + Scoop distribution row.
  const renderOss = () => {
    const list = document.getElementById("oss-list");
    if (!list) return;

    const t = getStrings().oss;

    const groupsHtml = OSS_GROUPS.map((group) => {
      const badgeClass = group.badge.tone === "signal" ? "oss-badge" : "badge badge--neutral";
      const safeGroupUrl = safeHttpUrl(group.repositoryUrl) || "#";

      const rowsHtml = group.entries
        .map((entry) => {
          const safePrUrl = safeHttpUrl(entry.prUrl) || "#";
          const safeReleaseUrl = safeHttpUrl(entry.releaseUrl);
          const versionLabel =
            typeof entry.version === "string" ? entry.version : entry.version[currentLang];
          const isStatus = typeof entry.version === "object" && Boolean(entry.version.isStatus);
          const versionClass = isStatus ? "oss-status" : "oss-version";

          const versionEl = safeReleaseUrl
            ? `<a class="${versionClass} oss-version-link" href="${escapeHtml(safeReleaseUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t.releaseNotesPrefix)} ${escapeHtml(versionLabel)}">${escapeHtml(versionLabel)}</a>`
            : `<span class="${versionClass}">${escapeHtml(versionLabel)}</span>`;

          return `
            <li class="oss-commit">
              ${versionEl}
              <span class="oss-commit-desc">${renderBidiHtml(entry.desc[currentLang], currentLang)}</span>
              <a
                class="oss-commit-link"
                href="${escapeHtml(safePrUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="repo-slug">${escapeHtml(entry.prLabel)}</span>
                ${UI_ICONS.arrowUpRight}
              </a>
            </li>
          `;
        })
        .join("");

      const headingLabel = group.title ? group.title[currentLang] : group.repository;
      const headingContent = group.title
        ? renderBidiHtml(headingLabel, currentLang)
        : `<bdi dir="ltr">${escapeHtml(headingLabel)}</bdi>`;

      return `
        <article class="oss-item">
          <header class="oss-header">
            <h3 class="oss-title">
              <a
                class="oss-repo"
                href="${escapeHtml(safeGroupUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${UI_ICONS.gitPullRequest}
                <span>${headingContent}</span>
                ${UI_ICONS.arrowUpRight}
              </a>
            </h3>
            <span class="${badgeClass}">${renderBidiHtml(group.badge[currentLang], currentLang)}</span>
          </header>
          <p class="oss-summary">${renderBidiHtml(group.summary[currentLang], currentLang)}</p>
          <ul class="oss-commits">${rowsHtml}</ul>
        </article>
      `;
    }).join("");

    const safeScoopUrl = safeHttpUrl(SITE_PROFILE.scoopBucketUrl) || "#";
    const scoopHtml = `
      <article class="oss-item">
        <header class="oss-header">
          <h3 class="oss-title">
            <a
              class="oss-repo"
              href="${escapeHtml(safeScoopUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${UI_ICONS.terminal}
              <span>${renderBidiHtml(t.scoopNoteTitle, currentLang)}</span>
              ${UI_ICONS.arrowUpRight}
            </a>
          </h3>
          <span class="oss-badge" dir="ltr">byahmadammar/scoop-bucket</span>
        </header>
        <p class="oss-summary">${renderBidiHtml(t.scoopNoteDesc, currentLang)}</p>
        <ul class="oss-commits">
          <li class="oss-commit">
            <span class="oss-version">Scoop</span>
            <span class="oss-commit-desc">
              <code>${escapeHtml(SITE_PROFILE.scoopCommand)}</code>
            </span>
            <a
              class="oss-commit-link"
              href="${escapeHtml(safeScoopUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${renderBidiHtml(t.scoopCta, currentLang)}</span>
              ${UI_ICONS.external}
            </a>
          </li>
        </ul>
      </article>
    `;

    list.innerHTML = `${groupsHtml}${scoopHtml}`;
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

  // Language switcher button wiring (WCAG 2.5.3 Label-in-Name, no contradictory aria-pressed).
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

  const renderAll = () => {
    updateStaticTranslations(currentLang);
    renderLangToggle();
    themeController.refreshLabels();
    if (menuBtn && mobileDrawer) {
      const t = getStrings().nav;
      const isOpen = !mobileDrawer.hidden;
      menuBtn.setAttribute("aria-label", isOpen ? t.closeMenu : t.openMenu);
    }
    renderHeroDynamic();
    renderFilters();
    renderProjects();
    renderOss();
    renderPillars();
    modal.refresh();
  };

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "ar" : "en";
      currentLang = applyLanguageAttributes(nextLang, { persist: true, syncUrl: true });
      renderAll();
      announce(getStrings().controls.langAnnounce);
    });
  }

  renderAll();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
