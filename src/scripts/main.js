/**
 * Main Portfolio Application Controller
 * Hydrates and keeps in sync:
 * - Bilingual English (LTR) & Arabic (RTL) switching
 * - Light & Dark theme toggle
 * - Mobile navigation drawer with Escape & focus return
 * - Domain-based project category filtering
 * - Accessible project architecture specification modal
 * - Open-source contributions ledger & Scoop copy helper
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

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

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

  // Mobile navigation drawer with Escape + focus return + viewport cleanup.
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const setDrawerOpen = (open, { restoreFocus = false } = {}) => {
    if (!menuBtn || !mobileDrawer) return;
    const t = getStrings().nav;
    mobileDrawer.hidden = !open;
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

    mobileDrawer.addEventListener("click", (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a")) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        event.preventDefault();
        setDrawerOpen(false, { restoreFocus: true });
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
          return `<li class="hero-domain"${dirAttr}>${escapeHtml(domain[currentLang])}</li>`;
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
              <dd class="${valClass}"${dirAttr}>${escapeHtml(row.value[currentLang])}</dd>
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

  // Render category filter bar.
  const renderFilters = () => {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;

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
          <span>${escapeHtml(category[currentLang])}</span>
          <span class="filter-count" aria-hidden="true">${count}</span>
        </button>
      `;
    }).join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextCategory = btn.getAttribute("data-category") || "all";
        if (nextCategory === activeCategory) return;
        activeCategory = nextCategory;
        renderFilters();
        renderProjects({ announceFilter: true });
      });
    });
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
          .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
          .join("");

        const tags = project.tags
          .map((tag) => `<li class="tag" dir="ltr">${escapeHtml(tag)}</li>`)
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
              <span>${escapeHtml(t.inspectBtn)}</span>
            </button>
          `,
        ];

        if (project.repoUrl) {
          actions.push(`
            <a
              class="btn btn--ghost btn--sm"
              href="${escapeHtml(project.repoUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${UI_ICONS.github}
              <span>${escapeHtml(t.repoBtn)}</span>
              ${UI_ICONS.arrowUpRight}
            </a>
          `);
        }

        if (project.releasesUrl) {
          actions.push(`
            <a
              class="btn btn--ghost btn--sm"
              href="${escapeHtml(project.releasesUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${escapeHtml(t.releaseBtn)}</span>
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
                  <h3 class="project-title" dir="ltr">${escapeHtml(project.name)}</h3>
                  <div class="project-meta">${metaParts.join("")}</div>
                </div>
              </div>
              <span class="${badgeClass}">${escapeHtml(project.status[currentLang])}</span>
            </header>

            <p class="project-summary">${escapeHtml(project.summary[currentLang])}</p>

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
      const rowsHtml = group.entries
        .map((entry) => {
          const linkTarget = entry.prUrl;
          return `
            <li class="oss-commit">
              <span class="oss-version">${escapeHtml(entry.version)}</span>
              <span class="oss-commit-desc">${escapeHtml(entry.desc[currentLang])}</span>
              <a
                class="oss-commit-link"
                href="${escapeHtml(linkTarget)}"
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
      const headingDirAttr = group.title ? "" : ' dir="ltr"';

      return `
        <article class="oss-item">
          <header class="oss-header">
            <a
              class="oss-repo"
              href="${escapeHtml(group.repositoryUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${UI_ICONS.gitPullRequest}
              <span${headingDirAttr}>${escapeHtml(headingLabel)}</span>
              ${UI_ICONS.arrowUpRight}
            </a>
            <span class="${badgeClass}">${escapeHtml(group.badge[currentLang])}</span>
          </header>
          <p class="oss-summary">${escapeHtml(group.summary[currentLang])}</p>
          <ul class="oss-commits">${rowsHtml}</ul>
        </article>
      `;
    }).join("");

    const scoopHtml = `
      <article class="oss-item">
        <header class="oss-header">
          <a
            class="oss-repo"
            href="${escapeHtml(SITE_PROFILE.scoopBucketUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${UI_ICONS.terminal}
            <span>${escapeHtml(t.scoopNoteTitle)}</span>
            ${UI_ICONS.arrowUpRight}
          </a>
          <span class="oss-badge" dir="ltr">byahmadammar/scoop-bucket</span>
        </header>
        <p class="oss-summary">${escapeHtml(t.scoopNoteDesc)}</p>
        <ul class="oss-commits">
          <li class="oss-commit">
            <span class="oss-version">Scoop</span>
            <span class="oss-commit-desc">
              <code>${escapeHtml(SITE_PROFILE.scoopCommand)}</code>
            </span>
            <a
              class="oss-commit-link"
              href="${escapeHtml(SITE_PROFILE.scoopBucketUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${escapeHtml(t.scoopCta)}</span>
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
          <h3 class="pillar-title">${escapeHtml(pillar.title[currentLang])}</h3>
          <p class="pillar-desc">${escapeHtml(pillar.desc[currentLang])}</p>
        </article>
      `
    ).join("");
  };

  // Language toggle button wiring.
  const langToggle = document.getElementById("lang-toggle");
  const renderLangToggle = () => {
    if (!langToggle) return;
    const t = getStrings().controls;
    const targetLang = currentLang === "en" ? "ar" : "en";
    langToggle.innerHTML = `${UI_ICONS.globe}<span lang="${targetLang}">${escapeHtml(t.langLabel)}</span>`;
    langToggle.setAttribute("aria-label", t.langAria);
    langToggle.setAttribute("title", t.langAria);
    langToggle.setAttribute("aria-pressed", String(currentLang === "ar"));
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
