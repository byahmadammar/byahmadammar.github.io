/**
 * Round 10 Dedicated Project Story Page Runtime (/aegisfiles/, /buildreap/, /agentscrub/, /clipaegis/)
 * - Reuses the exact same single shared rAF loop (story.js + antigravity.js + pointer.js).
 * - 100% grounded in src/data/site-data.js & src/data/i18n.js (zero invented facts).
 * - Full EN/AR live toggling, theme toggle, Calm/Full motion toggle (via antigravity.js),
 *   copy-to-clipboard, mobile drawer, staggered 3D "How it works" step fold-ins,
 *   Details grid, Credits, Next-project fold-in card, and giant levitating footer wordmark.
 */

import { PROJECT_PAGE_SLUGS, PROJECTS, SITE_PROFILE } from "../data/site-data.js";
import { MONOGRAM_SVG, PROJECT_MARKS, UI_ICONS } from "../data/icons.js";
import {
  applyLanguageAttributes,
  getStringsForLang,
  getTranslation,
  resolveInitialLang,
  updateStaticTranslations,
} from "./i18n-controller.js";
import { initThemeControl } from "./theme.js";
import { escapeHtml, renderBidiHtml, safeHttpUrl } from "./sanitize.js";
import { initPointerEffects } from "./pointer.js";
import { initStory } from "./story.js";
import "./antigravity.js";

const PAGE_PROJECTS = PROJECT_PAGE_SLUGS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
const PAGE_SLUGS = PAGE_PROJECTS.map((p) => p.id);

function hydrateIcons() {
  document.querySelectorAll("[data-monogram-slot]").forEach((slot) => {
    slot.innerHTML = MONOGRAM_SVG;
  });
  document.querySelectorAll("[data-icon-slot]").forEach((slot) => {
    const key = slot.getAttribute("data-icon-slot");
    if (key && UI_ICONS[key]) {
      slot.innerHTML = UI_ICONS[key];
    }
  });
}

function setMetaContent(selector, value) {
  const node = document.querySelector(selector);
  if (node && value) node.setAttribute("content", value);
}

function bootProjectPage() {
  hydrateIcons();

  const slug = (
    document.documentElement.dataset.projectSlug ||
    document.body?.dataset?.projectSlug ||
    ""
  ).toLowerCase();

  const projectIdx = PAGE_SLUGS.indexOf(slug);
  const project =
    (projectIdx !== -1 ? PAGE_PROJECTS[projectIdx] : PROJECTS.find((p) => p.id === slug)) ||
    PAGE_PROJECTS[0];
  const nextProject =
    PAGE_PROJECTS[(Math.max(0, projectIdx) + 1) % PAGE_PROJECTS.length];

  let currentLang = applyLanguageAttributes(resolveInitialLang(), {
    persist: false,
    syncUrl: false,
  });

  const getLang = () => currentLang;
  const getStrings = () => getStringsForLang(currentLang);

  const announcer = document.getElementById("a11y-announcer");
  const announce = (msg) => {
    if (!announcer || !msg) return;
    announcer.textContent = "";
    window.requestAnimationFrame(() => {
      announcer.textContent = msg;
    });
  };

  let toastTimer = 0;
  const copyResetTimers = new WeakMap();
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

  const getPageStrings = (lang) => {
    const strings = getStringsForLang(lang);
    const pp = strings.project?.page || {};
    const pr = strings.projects || {};
    const isAr = lang === "ar";
    return {
      backToWork: pp.backToWork || (isAr ? "الأعمال المختارة" : "Selected Work"),
      sourceBtn: pp.sourceBtn || pr.repoBtn || (isAr ? "الكود" : "Source"),
      releaseBtn: pp.releaseBtn || pr.releaseBtn || (isAr ? "أحدث إصدار" : "Latest release"),
      copyBtn: pr.copyBtn || (isAr ? "نسخ" : "Copy"),
      copiedBtn: pr.copiedBtn || (isAr ? "تم النسخ" : "Copied"),
      copyAriaPrefix: pr.copyAriaPrefix || (isAr ? "نسخ أمر التثبيت لمشروع" : "Copy command for"),
      howItWorksEyebrow: pp.howItWorksEyebrow || (isAr ? "المعمارية" : "Architecture"),
      howItWorksTitle: pp.howItWorksTitle || (isAr ? "كيف يعمل المشروع" : "How it works"),
      howItWorksSubtitle:
        pp.howItWorksSubtitle ||
        (isAr
          ? "أبرز القرارات المعمارية وخطوات العمل داخل البرنامج."
          : "Key architecture decisions and local safeguards inside the binary."),
      stepLabel: pp.stepLabel || (isAr ? "الخطوة {num}" : "Step {num}"),
      detailsEyebrow: pp.detailsEyebrow || (isAr ? "المواصفات والتحقق" : "Specs & verification"),
      detailsTitle: pp.detailsTitle || (isAr ? "التفاصيل والتحقق" : "Details & checks"),
      detailsSubtitle:
        pp.detailsSubtitle ||
        (isAr
          ? "معلومات المنصة والأمان والاختبارات والتوزيع."
          : "Platform, security, testing, and distribution facts."),
      decisionHeading: pp.decisionLabel || (isAr ? "القرار الهندسي" : "Engineering decision"),
      architectureHeading:
        pp.architectureHeading || pr.dialogArchitectureTitle || (isAr ? "ملاحظة معمارية" : "Architecture"),
      mcpHeading: pp.mcpToolsLabel || pr.mcpHeading || (isAr ? "أدوات MCP" : "MCP tools"),
      runLabel: pp.runLabel || (isAr ? "التشغيل" : "Run"),
      creditsHeading: pp.creditsTitle || (isAr ? "الإسناد والترخيص" : "Credits & license"),
      licenseLabel: pr.dialogFactLicense || (isAr ? "الترخيص" : "License"),
      interfaceLabel: pr.dialogFactInterface || (isAr ? "الواجهة" : "Interface"),
      distributionLabel: pr.dialogFactDistribution || (isAr ? "التوزيع" : "Distribution"),
      safetyLabel: pr.dialogFactSafety || (isAr ? "الأمان والاختبارات" : "Safety & tests"),
      nextProjectLabel: pp.nextProjectLabel || (isAr ? "التالي" : "Next"),
      mitLicenseNote:
        pp.mitLicenseNote ||
        (isAr
          ? "مفتوح المصدر برخصة MIT، والكود الكامل والإصدارات متاحة على GitHub:"
          : "Open source under the MIT license. Full source code and releases live on GitHub:"),
      dualLicenseNote:
        pp.dualLicenseNote ||
        (isAr
          ? "مرخّص بترخيص مزدوج MIT أو Apache-2.0. الكود الكامل والإصدارات على GitHub:"
          : "Dual-licensed under MIT or Apache-2.0. Full source code and releases are on GitHub:"),
      meta: pp.meta?.[project.id] || null,
    };
  };

  /* ------------------------------------------------------------------------
     Clipboard Helper (CSP-safe with accessible status announcement)
     ------------------------------------------------------------------------ */
  const copyText = async (text, triggerBtn = null) => {
    const t = getStrings();
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.className = "sr-only";
        document.body.appendChild(helper);
        helper.select();
        ok = document.execCommand("copy");
        document.body.removeChild(helper);
      } catch {
        ok = false;
      }
    }

    if (ok) {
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

  /* ------------------------------------------------------------------------
     Theme, Language, Mobile Drawer, Single-rAF Story & Pointer
     ------------------------------------------------------------------------ */
  const themeController = initThemeControl({
    button: document.getElementById("theme-toggle"),
    icons: UI_ICONS,
    getStrings,
    onAnnounce: announce,
  });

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
    } else if (
      !drawerOpen &&
      mobileBtn &&
      document.activeElement &&
      mobileDrawer?.contains(document.activeElement)
    ) {
      mobileBtn.focus();
    }
  };

  if (mobileBtn) mobileBtn.addEventListener("click", () => setDrawerOpen(!drawerOpen));
  if (mobileBackdrop) mobileBackdrop.addEventListener("click", () => setDrawerOpen(false));
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawerOpen) setDrawerOpen(false);
  });

  const story = initStory({ uiIcons: UI_ICONS });
  const pointer = initPointerEffects();

  /* ------------------------------------------------------------------------
     Render Chrome & Grounded Bilingual Project Story Sections
     ------------------------------------------------------------------------ */
  const renderChrome = () => {
    const lang = getLang();
    const t = getStrings();
    const ps = getPageStrings(lang);
    const year = new Date().getFullYear();

    updateStaticTranslations(lang);
    document.querySelectorAll("[data-i18n][data-bidi-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const raw = getTranslation(lang, key, { year });
      if (raw !== key) {
        el.innerHTML = renderBidiHtml(raw, lang);
      }
    });

    // Guard optional section eyebrows so missing keys never leak raw key strings
    const stepsEyebrow = document.querySelector('[data-i18n="project.page.howItWorksEyebrow"]');
    if (stepsEyebrow) stepsEyebrow.textContent = ps.howItWorksEyebrow;
    const detailsEyebrow = document.querySelector('[data-i18n="project.page.detailsEyebrow"]');
    if (detailsEyebrow) detailsEyebrow.textContent = ps.detailsEyebrow;

    // Keep project-specific document & share metadata intact across EN <-> AR switches
    const projectTitle = ps.meta?.title || `${project.name} — ${SITE_PROFILE.name[lang]}`;
    const projectDesc = ps.meta?.description || project.tagline[lang] || project.problemSolved[lang];
    document.title = projectTitle;
    setMetaContent('meta[name="description"]', projectDesc);
    setMetaContent('meta[property="og:title"]', projectTitle);
    setMetaContent('meta[property="og:description"]', projectDesc);
    setMetaContent('meta[name="twitter:title"]', projectTitle);
    setMetaContent('meta[name="twitter:description"]', projectDesc);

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

  const renderHero = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);

    const markEl = document.getElementById("project-hero-mark");
    if (markEl && PROJECT_MARKS[project.id]) {
      markEl.innerHTML = PROJECT_MARKS[project.id];
    }

    const backSpan = document.querySelector("[data-project-back-label]");
    if (backSpan) backSpan.textContent = ps.backToWork;

    const titleEl = document.getElementById("hero-title");
    if (titleEl) {
      titleEl.textContent = project.name;
    }

    const pitchEl = document.getElementById("project-hero-pitch");
    if (pitchEl) {
      pitchEl.innerHTML = renderBidiHtml(project.problemSolved[lang], lang);
    }

    const chipsEl = document.getElementById("project-meta-chips");
    if (chipsEl) {
      const chips = Array.from(
        new Set(
          [
            project.primaryLanguage,
            project.license,
            project.status?.[lang],
            project.facts?.interface?.[lang],
          ].filter(Boolean)
        )
      );
      chipsEl.innerHTML = chips
        .map((chip) => `<li class="project-meta-chip">${renderBidiHtml(chip, lang)}</li>`)
        .join("");
    }

    const actionsEl = document.getElementById("project-hero-actions");
    if (actionsEl) {
      const safeRepoUrl = safeHttpUrl(project.repoUrl);
      const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
      const buttons = [];
      if (safeRepoUrl) {
        buttons.push(`
          <a class="ag-cta ag-cta--primary" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(ps.sourceBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
            ${UI_ICONS.arrowUpRight}
          </a>
        `);
      }
      if (safeReleasesUrl) {
        buttons.push(`
          <a class="ag-cta ag-cta--glass" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(ps.releaseBtn)} (<bdi dir="ltr">${escapeHtml(project.status[lang])}</bdi>)</span>
            ${UI_ICONS.arrowUpRight}
          </a>
        `);
      }
      actionsEl.innerHTML = buttons.join("");
    }

    const installBar = document.getElementById("project-install-bar");
    const cmd = project.installSnippet || project.runSnippet;
    if (installBar && cmd) {
      installBar.innerHTML = `
        <div class="snippet-bar">
          <code class="snippet-code">${escapeHtml(cmd)}</code>
          <button
            type="button"
            class="copy-btn"
            id="project-install-copy"
            data-copy-cmd="${escapeHtml(cmd)}"
            aria-label="${escapeHtml(ps.copyAriaPrefix)} ${escapeHtml(project.name)}"
          >
            ${UI_ICONS.copy}
            <span>${escapeHtml(ps.copyBtn)}</span>
          </button>
        </div>
      `;
    }
  };

  const renderSteps = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);

    const headingEl = document.getElementById("steps-heading");
    if (headingEl) headingEl.textContent = ps.howItWorksTitle;
    const summaryEl = document.getElementById("project-steps-summary");
    if (summaryEl) summaryEl.innerHTML = renderBidiHtml(project.summary[lang], lang);

    const grid = document.getElementById("project-steps");
    if (!grid) return;

    const highlights = project.highlights?.[lang] || [];
    grid.innerHTML = highlights
      .map((text, idx) => {
        const num = `0${idx + 1}`;
        return `
          <article class="glass-scene-card project-step-card" data-fold-stagger="${idx}">
            <header class="project-step-head">
              <span class="project-step-num measured" dir="ltr">${num}</span>
            </header>
            <p class="project-step-body">${renderBidiHtml(text, lang)}</p>
          </article>
        `;
      })
      .join("");
  };

  const renderDetails = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);

    const headingEl = document.getElementById("details-heading");
    if (headingEl) headingEl.textContent = ps.detailsTitle;
    const subEl = document.getElementById("details-subtitle");
    if (subEl) subEl.innerHTML = renderBidiHtml(ps.detailsSubtitle, lang);

    const card = document.getElementById("project-details");
    if (!card) return;

    const facts = [
      { label: ps.licenseLabel, value: `<bdi dir="ltr">${escapeHtml(project.license)}</bdi>` },
      { label: ps.interfaceLabel, value: renderBidiHtml(project.facts.interface[lang], lang) },
      { label: ps.distributionLabel, value: renderBidiHtml(project.facts.distribution[lang], lang) },
      { label: ps.safetyLabel, value: renderBidiHtml(project.facts.safety[lang], lang) },
    ];

    const runBarMarkup = project.runSnippet
      ? `
        <div class="snippet-bar">
          <code class="snippet-code">${escapeHtml(project.runSnippet)}</code>
          <button
            type="button"
            class="copy-btn"
            data-copy-cmd="${escapeHtml(project.runSnippet)}"
            aria-label="${escapeHtml(ps.copyAriaPrefix)} ${escapeHtml(project.name)}"
          >
            ${UI_ICONS.copy}
            <span>${escapeHtml(ps.copyBtn)}</span>
          </button>
        </div>
      `
      : "";

    const hasMcp = Array.isArray(project.mcpTools) && project.mcpTools.length > 0;
    const mcpMarkup = hasMcp
      ? `
        <div class="project-tools-block">
          <h3 class="project-detail-subhead">${escapeHtml(ps.mcpHeading)}</h3>
          <p class="project-mcp-inline"><bdi dir="ltr">${escapeHtml(project.mcpTools.join(" · "))}</bdi></p>
          ${runBarMarkup}
        </div>
      `
      : runBarMarkup
        ? `
          <div class="project-tools-block">
            <h3 class="project-detail-subhead">${escapeHtml(ps.runLabel)}</h3>
            ${runBarMarkup}
          </div>
        `
        : "";

    const credit = project.caseStudy?.upstreamCredit;
    const safeCreditUrl = credit ? safeHttpUrl(credit.url) : null;
    const safeRepoUrl = safeHttpUrl(project.repoUrl);
    const licenseNote =
      project.license === "MIT OR Apache-2.0" ? ps.dualLicenseNote : ps.mitLicenseNote;
    const creditsMarkup =
      credit && safeCreditUrl
        ? `
          <div class="project-credits-box" id="project-credits">
            <p class="project-credits-copy">
              <strong>${escapeHtml(ps.creditsHeading)}:</strong>
              ${renderBidiHtml(credit[lang], lang)}
            </p>
            <a class="project-credits-link" href="${escapeHtml(safeCreditUrl)}" target="_blank" rel="noopener noreferrer">
              <bdi dir="ltr">${escapeHtml(credit.repo)}</bdi>
            </a>
          </div>
        `
        : safeRepoUrl
          ? `
            <div class="project-credits-box" id="project-credits">
              <p class="project-credits-copy">
                <strong>${escapeHtml(ps.creditsHeading)}:</strong>
                ${renderBidiHtml(licenseNote, lang)}
              </p>
              <a class="project-credits-link" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
                <bdi dir="ltr">${escapeHtml(project.repoSlug)}</bdi>
              </a>
            </div>
          `
          : "";

    const decisionCopy = project.caseStudy?.decision?.[lang] || project.problemSolved?.[lang] || "";
    card.innerHTML = `
      <dl class="project-facts-grid">
        ${facts
          .map(
            (f) => `
              <div class="project-fact-item" data-scrub-row>
                <dt class="project-fact-label">${escapeHtml(f.label)}</dt>
                <dd class="project-fact-value">${f.value}</dd>
              </div>
            `
          )
          .join("")}
      </dl>

      <div class="project-details-columns">
        <div class="project-arch-block">
          <h3 class="project-detail-subhead">${escapeHtml(ps.decisionHeading)}</h3>
          <p class="project-arch-copy">${renderBidiHtml(decisionCopy, lang)}</p>
          <h3 class="project-detail-subhead">${escapeHtml(ps.architectureHeading)}</h3>
          <p class="project-arch-copy">${renderBidiHtml(project.architectureNote[lang], lang)}</p>
        </div>
        ${mcpMarkup}
      </div>

      ${creditsMarkup}
    `;
  };

  const renderNextCard = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);
    const link = document.getElementById("project-next-link");
    if (!link || !nextProject) return;

    link.innerHTML = `
      <div class="project-next-copy">
        <span class="project-next-eyebrow">${escapeHtml(ps.nextProjectLabel)}</span>
        <div class="project-next-title-row">
          <span class="project-next-mark" aria-hidden="true">${PROJECT_MARKS[nextProject.id] || ""}</span>
          <span class="project-next-title"><bdi dir="ltr">${escapeHtml(nextProject.name)}</bdi></span>
        </div>
        <p class="project-next-desc">${renderBidiHtml(nextProject.shortDesc[lang] || nextProject.tagline[lang], lang)}</p>
      </div>
      <span class="project-next-arrow" aria-hidden="true">${UI_ICONS.arrowRight}</span>
    `;
  };

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const next = currentLang === "en" ? "ar" : "en";
      currentLang = applyLanguageAttributes(next, { persist: true, syncUrl: true });
      renderAll({ replayHero: false });
      announce(getStrings().controls.langAnnounce);
    });
  }

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-copy-cmd]");
    if (!btn) return;
    const cmd = btn.getAttribute("data-copy-cmd");
    if (cmd) copyText(cmd, btn);
  });

  const renderAll = ({ replayHero = false } = {}) => {
    renderChrome();
    renderHero();
    renderSteps();
    renderDetails();
    renderNextCard();
    pointer.animateHeroEntrance({ replay: replayHero });
    story.prepareScrubHeadings(document);
    story.renderFooterWordmark(SITE_PROFILE.name[getLang()], getLang());
    story.observeReveals(document);
    pointer.refresh();
  };

  renderAll();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootProjectPage, { once: true });
} else {
  bootProjectPage();
}
