/**
 * Round 12 Real-Product Project Page Runtime (/aegisfiles/, /buildreap/, /agentscrub/, /clipaegis/)
 * - Grounded strictly in src/data/site-data.js, src/data/i18n.js, and src/data/media.js.
 * - Preserves SSR <video> and <picture> nodes across EN <-> AR switches (zero media reloads),
 *   reordering EN/AR screenshot pairs so Arabic leads under lang="ar" in both visual & Tab order.
 * - Accessible native <dialog> lightbox for full-size screenshots, 1.6s "Copied" feedback,
 *   Calm/Full motion toggle (antigravity.js), single-rAF 3D fold + in-view video + footer wordmark (story.js).
 */

import { PROJECT_PAGE_SLUGS, PROJECTS, SITE_PROFILE } from "../data/site-data.js";
import { MONOGRAM_SVG, UI_ICONS } from "../data/icons.js";
import { CAPTIONS, TRANSCRIPT_LABEL, getMedia, mediaUrl } from "../data/media.js";
import {
  applyLanguageAttributes,
  getStringsForLang,
  getTranslation,
  resolveInitialLang,
  updateStaticTranslations,
} from "./i18n-controller.js";
import { initThemeControl } from "./theme.js";
import { escapeHtml, renderBidiHtml, safeHttpUrl } from "./sanitize.js";
import { initStory } from "./story.js";
import "./antigravity.js";

const PAGE_PROJECTS = PROJECT_PAGE_SLUGS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
const SITE_ROOT_PATH = new URL("../", import.meta.url).pathname.replace(/\/$/, "") || "";

function hydrateMonograms() {
  document.querySelectorAll("[data-monogram-slot]").forEach((slot) => {
    slot.innerHTML = MONOGRAM_SVG;
  });
}

function setMetaContent(selector, value) {
  const node = document.querySelector(selector);
  if (node && value) node.setAttribute("content", value);
}

function createLightbox({ dialog, getStrings, getLang, uiIcons }) {
  if (!dialog) return { open: () => {}, close: () => {}, refresh: () => {} };
  let activeItem = null;
  let activeSrc = "";
  let lastTrigger = null;

  const render = () => {
    if (!activeItem || !activeSrc) return;
    const lang = getLang();
    const p = getStrings().projects;
    const capEntry = CAPTIONS[activeItem.id] || activeItem;
    const rawAlt = capEntry.alt?.[lang] || capEntry.alt?.en || "";
    const rawCaption = capEntry.caption?.[lang] || capEntry.caption?.en || rawAlt;

    const topAvif = activeItem.avif?.[activeItem.avif.length - 1];
    const topWebp = activeItem.webp?.[activeItem.webp.length - 1];
    const avifSrc = topAvif
      ? mediaUrl(topAvif.src, { prefix: SITE_ROOT_PATH || ".." })
      : "";
    const webpSrc = topWebp
      ? mediaUrl(topWebp.src, { prefix: SITE_ROOT_PATH || ".." })
      : activeSrc;

    const safeWebpSrc = escapeHtml(webpSrc);
    const safeRawLink = escapeHtml(activeSrc || webpSrc);
    const safeAlt = escapeHtml(rawAlt);
    const safeCaptionHtml = renderBidiHtml(rawCaption, lang);
    const isTall = Boolean(activeItem.tall || activeItem.height > activeItem.width);
    const imgCls = isTall ? "lightbox-image lightbox-image--tall" : "lightbox-image";
    const imgW = topWebp?.w || activeItem.width;
    const imgH = topWebp?.h || activeItem.height;

    dialog.setAttribute("aria-label", p.lightboxLabel);
    dialog.innerHTML = `
      <div class="lightbox-surface">
        <header class="lightbox-header">
          <p class="lightbox-caption" id="lightbox-caption">${safeCaptionHtml}</p>
          <div class="lightbox-header-actions">
            <a class="text-link small" href="${safeRawLink}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.lightboxOpenRaw)}</a>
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
        <div class="lightbox-viewport" tabindex="0">
          <picture class="lightbox-picture">
            ${avifSrc ? `<source type="image/avif" srcset="${escapeHtml(avifSrc)}">` : ""}
            <source type="image/webp" srcset="${safeWebpSrc}">
            <img class="${imgCls}" src="${safeWebpSrc}" alt="${safeAlt}" width="${imgW}" height="${imgH}" decoding="async">
          </picture>
        </div>
      </div>
    `;

    const closeBtn = dialog.querySelector("#lightbox-close");
    if (closeBtn) closeBtn.addEventListener("click", () => close());
  };

  const open = (item, src, trigger = null) => {
    if (!item || !src) return;
    activeItem = item;
    activeSrc = src;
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
    activeItem = null;
    activeSrc = "";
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
      if (dialog.open && activeItem) render();
      else dialog.setAttribute("aria-label", getStrings().projects.lightboxLabel);
    },
  };
}

function bootProjectPage() {
  hydrateMonograms();

  const slug = (
    document.documentElement.dataset.projectSlug ||
    document.body?.dataset?.projectSlug ||
    ""
  ).toLowerCase();

  const projectIdx = PAGE_PROJECTS.findIndex((p) => p.id === slug);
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

  const copyResetTimers = new WeakMap();

  const getPageStrings = (lang) => {
    const strings = getStringsForLang(lang);
    const pp = strings.project?.page || {};
    const pr = strings.projects || {};
    const isAr = lang === "ar";
    return {
      backToWork: pp.backToWork || (isAr ? "كل الأعمال" : "All work"),
      sourceBtn: pp.sourceBtn || pr.repoBtn || (isAr ? "الكود" : "Source"),
      downloadBtn: pp.downloadBtn || (isAr ? "تحميل {version}" : "Download {version}"),
      copyBtn: pr.copyBtn || (isAr ? "نسخ" : "Copy"),
      copiedBtn: pr.copiedBtn || (isAr ? "تم النسخ" : "Copied"),
      copyAriaPrefix: pr.copyAriaPrefix || (isAr ? "نسخ أمر مشروع" : "Copy install command for"),
      screensTitle: pp.screensTitle || (isAr ? "لقطات من البرنامج" : "Screens"),
      transcriptLabel:
        pp.transcriptLabel ||
        (isAr ? "نص من الطرفية من ملف README" : "Terminal transcript from the README"),
      howItWorksTitle: pp.howItWorksTitle || (isAr ? "كيف يعمل" : "How it works"),
      factsTitle: pp.factsTitle || (isAr ? "المواصفات" : "Specs"),
      factVersion: pp.factVersion || (isAr ? "الإصدار" : "Version"),
      factLicense: pp.factLicense || pr.dialogFactLicense || (isAr ? "الترخيص" : "License"),
      factPlatform: pp.factPlatform || (isAr ? "النظام" : "Platform"),
      factInterfaces: pp.factInterfaces || pr.dialogFactInterface || (isAr ? "الواجهات" : "Interfaces"),
      factPackaging: pp.factPackaging || pr.dialogFactDistribution || (isAr ? "التوزيع" : "Packaging"),
      factChecks: pp.factChecks || pr.dialogFactSafety || (isAr ? "فحوصات الأمان" : "Safety checks"),
      factMcp: pp.factMcp || pp.mcpToolsLabel || (isAr ? "أدوات MCP" : "MCP tools"),
      factRun: pp.factRun || pp.runLabel || (isAr ? "التشغيل" : "Run"),
      nextProjectLabel: pp.nextProjectLabel || (isAr ? "التالي" : "Next"),
      mitLicenseNote:
        pp.mitLicenseNote ||
        (isAr
          ? "مشروع مفتوح المصدر برخصة MIT. الكود الكامل والإصدارات على GitHub في المستودع:"
          : "Open source under the MIT license. Full source code and releases are on GitHub:"),
      dualLicenseNote:
        pp.dualLicenseNote ||
        (isAr
          ? "مشروع مفتوح المصدر برخصة MIT أو Apache-2.0. الكود الكامل والإصدارات على GitHub في المستودع:"
          : "Open source under MIT or Apache-2.0. Full source code and releases are on GitHub:"),
      how: Array.isArray(pp.how?.[project.id]) ? pp.how[project.id].slice(0, 3) : [],
      meta: pp.meta?.[project.id] || null,
    };
  };

  /* ------------------------------------------------------------------------
     Clipboard Helper (1.6s "Copied" label feedback + polite announcement)
     ------------------------------------------------------------------------ */
  const copyText = async (text, triggerBtn = null) => {
    const t = getStrings();
    const ps = getPageStrings(currentLang);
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
      announce(t.controls.copiedToast);
      if (triggerBtn) {
        const labelSpan = triggerBtn.querySelector("[data-copy-label]") || triggerBtn;
        const prevTimer = copyResetTimers.get(triggerBtn);
        if (prevTimer) window.clearTimeout(prevTimer);

        triggerBtn.classList.add("is-copied");
        labelSpan.textContent = ps.copiedBtn;

        const timer = window.setTimeout(() => {
          triggerBtn.classList.remove("is-copied");
          labelSpan.textContent = getPageStrings(currentLang).copyBtn;
          copyResetTimers.delete(triggerBtn);
        }, 1600);
        copyResetTimers.set(triggerBtn, timer);
      }
    } else {
      announce(t.controls.copyFailedToast);
    }
  };

  /* ------------------------------------------------------------------------
     Theme, Language, Mobile Drawer & Lightbox
     ------------------------------------------------------------------------ */
  const themeController = initThemeControl({
    button: document.getElementById("theme-toggle"),
    icons: UI_ICONS,
    getStrings,
    onAnnounce: announce,
  });

  const lightbox = createLightbox({
    dialog: document.getElementById("lightbox-dialog"),
    getStrings,
    getLang,
    uiIcons: UI_ICONS,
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

  /* ------------------------------------------------------------------------
     Bilingual Section Renderers (Preserving SSR <video>/<picture> Nodes)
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

    // Sync home, section, and back links so Arabic stays in /ar/ inside root or /preview/
    const homeBase = lang === "ar" ? `${SITE_ROOT_PATH}/ar/` : `${SITE_ROOT_PATH}/`;
    const brandLink = document.querySelector(".brand-link");
    if (brandLink) brandLink.setAttribute("href", homeBase);

    document
      .querySelectorAll(".site-nav .nav-link, .mobile-drawer-link, .footer-link, .project-back-link")
      .forEach((link) => {
        const rawHref = link.getAttribute("href") || "";
        const hashIdx = rawHref.indexOf("#");
        if (hashIdx !== -1) {
          link.setAttribute("href", `${homeBase}${rawHref.slice(hashIdx)}`);
        }
      });

    themeController.refreshLabels();
    lightbox.refresh();
  };

  const renderIntro = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);

    const backLink = document.querySelector("[data-project-back-label]");
    if (backLink) backLink.textContent = ps.backToWork;

    const pitchEl = document.getElementById("project-hero-pitch");
    if (pitchEl) {
      pitchEl.innerHTML = renderBidiHtml(project.tagline[lang], lang);
    }

    const factsLineEl = document.getElementById("project-facts-line");
    if (factsLineEl) {
      const hasRelease = Boolean(project.releasesUrl);
      const parts = [
        hasRelease && project.status?.[lang]
          ? `<span class="measured" dir="ltr">${escapeHtml(project.status[lang])}</span>`
          : "",
        project.license ? `<span dir="ltr">${escapeHtml(project.license)}</span>` : "",
        project.primaryLanguage ? `<span dir="ltr">${escapeHtml(project.primaryLanguage)}</span>` : "",
        project.facts?.platform?.[lang] ? renderBidiHtml(project.facts.platform[lang], lang) : "",
        project.facts?.interface?.[lang] ? renderBidiHtml(project.facts.interface[lang], lang) : "",
      ].filter(Boolean);
      factsLineEl.innerHTML = parts.join(" · ");
    }

    const actionsEl = document.getElementById("project-hero-actions");
    if (actionsEl) {
      const safeRepoUrl = safeHttpUrl(project.repoUrl);
      const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
      const buttons = [];
      if (safeReleasesUrl) {
        const dlLabel = ps.downloadBtn.replace("{version}", project.status?.[lang] || "");
        buttons.push(
          `<a class="btn-primary" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer"><span>${renderBidiHtml(dlLabel, lang)}</span></a>`
        );
        if (safeRepoUrl) {
          buttons.push(
            `<a class="text-link project-action-link" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(ps.sourceBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span></a>`
          );
        }
      } else if (safeRepoUrl) {
        buttons.push(
          `<a class="btn-primary" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(ps.sourceBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span></a>`
        );
      }
      actionsEl.innerHTML = buttons.join("");
    }

    const copyBtn = document.getElementById("project-install-copy");
    if (copyBtn) {
      copyBtn.setAttribute("aria-label", `${ps.copyAriaPrefix} ${project.name}`);
      if (!copyBtn.classList.contains("is-copied")) {
        const labelSpan = copyBtn.querySelector("[data-copy-label]");
        if (labelSpan) labelSpan.textContent = ps.copyBtn;
      }
    }
  };

  const renderMediaTextAndPairOrder = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);

    const screensHeading = document.getElementById("screens-heading");
    if (screensHeading) screensHeading.textContent = ps.screensTitle;

    document.querySelectorAll("figure[data-media]").forEach((fig) => {
      const id = fig.getAttribute("data-media");
      const entry = id ? CAPTIONS[id] : null;
      if (!entry) return;

      const altText = entry.alt?.[lang] || entry.alt?.en || "";
      const img = fig.querySelector("img");
      if (img && altText) img.setAttribute("alt", altText);

      const video = fig.querySelector("video");
      if (video && altText) video.setAttribute("aria-label", altText);

      const capEl = fig.querySelector("[data-media-caption]");
      const capText = entry.caption?.[lang] || entry.caption?.en || "";
      if (capEl && capText) {
        capEl.innerHTML = renderBidiHtml(capText, lang);
      }
    });

    const transcriptLabelEl = document.querySelector("[data-transcript-label]");
    if (transcriptLabelEl) transcriptLabelEl.textContent = ps.transcriptLabel;

    const transcriptCapEl = document.querySelector("[data-transcript-caption]");
    if (transcriptCapEl) {
      const cap = TRANSCRIPT_LABEL?.[lang] || ps.transcriptLabel;
      transcriptCapEl.innerHTML = renderBidiHtml(cap, lang);
    }

    // Reorder EN/AR screenshot pair in DOM so Tab order matches visual order (AR leads in lang=ar)
    document.querySelectorAll("[data-en-ar-pair]").forEach((pair) => {
      const enFig = pair.querySelector('[data-pair-lang="en"]');
      const arFig = pair.querySelector('[data-pair-lang="ar"]');
      if (!enFig || !arFig) return;
      const leadFig = lang === "ar" ? arFig : enFig;
      if (pair.firstElementChild !== leadFig) {
        pair.insertBefore(leadFig, pair.firstElementChild);
      }
    });
  };

  const renderHow = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);

    const headingEl = document.getElementById("steps-heading");
    if (headingEl) headingEl.textContent = ps.howItWorksTitle;

    const grid = document.getElementById("project-steps");
    if (!grid) return;

    if (ps.how.length > 0) {
      grid.innerHTML = ps.how
        .map(
          (item) => `
            <div class="project-how-item">
              <h3 class="project-how-heading">${renderBidiHtml(item.title, lang)}</h3>
              <p class="project-how-body">${renderBidiHtml(item.body, lang)}</p>
            </div>
          `
        )
        .join("");
    }
  };

  const renderSpecs = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);

    const headingEl = document.getElementById("details-heading");
    if (headingEl) headingEl.textContent = ps.factsTitle;

    const dl = document.getElementById("project-details");
    if (dl) {
      const hasRelease = Boolean(project.releasesUrl);
      const rows = [
        hasRelease && project.status?.[lang]
          ? {
              label: ps.factVersion,
              html: `<span class="measured" dir="ltr">${escapeHtml(project.status[lang])}</span>`,
            }
          : null,
        project.license
          ? {
              label: ps.factLicense,
              html: `<span dir="ltr">${escapeHtml(project.license)}</span>`,
            }
          : null,
        project.facts?.platform?.[lang]
          ? {
              label: ps.factPlatform,
              html: renderBidiHtml(project.facts.platform[lang], lang),
            }
          : null,
        project.facts?.interface?.[lang]
          ? {
              label: ps.factInterfaces,
              html: renderBidiHtml(project.facts.interface[lang], lang),
            }
          : null,
        project.facts?.distribution?.[lang]
          ? {
              label: ps.factPackaging,
              html: renderBidiHtml(project.facts.distribution[lang], lang),
            }
          : null,
        project.facts?.safety?.[lang]
          ? {
              label: ps.factChecks,
              html: renderBidiHtml(project.facts.safety[lang], lang),
            }
          : null,
        Array.isArray(project.mcpTools) && project.mcpTools.length > 0
          ? {
              label: ps.factMcp,
              html: `<span dir="ltr">${project.mcpTools.map((t) => `<code>${escapeHtml(t)}</code>`).join(" · ")}</span>`,
            }
          : null,
        project.runSnippet
          ? {
              label: ps.factRun,
              html: `<code class="project-dl-code" dir="ltr" tabindex="0">${escapeHtml(project.runSnippet)}</code>`,
            }
          : null,
      ].filter(Boolean);

      dl.innerHTML = rows
        .map(
          (row) => `
            <div class="project-dl-row">
              <dt class="project-dl-term">${escapeHtml(row.label)}</dt>
              <dd class="project-dl-desc">${row.html}</dd>
            </div>
          `
        )
        .join("");
    }

    const creditsEl = document.getElementById("project-credits");
    if (creditsEl) {
      const credit = project.caseStudy?.upstreamCredit;
      const safeCreditUrl = credit ? safeHttpUrl(credit.url) : null;
      const safeRepoUrl = safeHttpUrl(project.repoUrl);
      const licenseNote = /apache/i.test(project.license || "") ? ps.dualLicenseNote : ps.mitLicenseNote;
      if (credit && safeCreditUrl) {
        creditsEl.innerHTML = `<p class="project-credits-copy">${renderBidiHtml(credit[lang], lang)} <a class="text-link" href="${escapeHtml(safeCreditUrl)}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">${escapeHtml(credit.repo)}</bdi></a></p>`;
      } else if (safeRepoUrl) {
        creditsEl.innerHTML = `<p class="project-credits-copy">${renderBidiHtml(licenseNote, lang)} <a class="text-link" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">${escapeHtml(project.repoSlug)}</bdi></a></p>`;
      }
    }
  };

  const renderNext = () => {
    const lang = getLang();
    const ps = getPageStrings(lang);
    const kicker = document.querySelector("[data-project-next-kicker]");
    if (kicker) kicker.textContent = ps.nextProjectLabel;

    const nextLink = document.getElementById("project-next-link");
    if (nextLink && nextProject) {
      const baseNextHref = `${SITE_ROOT_PATH}/${nextProject.id}/`;
      nextLink.setAttribute("href", lang === "ar" ? `${baseNextHref}?lang=ar` : baseNextHref);
    }

    const pitch = document.getElementById("project-next-pitch");
    if (pitch && nextProject) {
      pitch.innerHTML = renderBidiHtml(nextProject.tagline[lang], lang);
    }
  };

  let story = null;

  const renderAll = () => {
    renderChrome();
    renderIntro();
    renderMediaTextAndPairOrder();
    renderHow();
    renderSpecs();
    renderNext();
    if (story) {
      story.renderFooterWordmark(SITE_PROFILE.name[getLang()], getLang());
      story.refreshMetrics();
    }
  };

  renderAll();
  story = initStory({ uiIcons: UI_ICONS });
  story.renderFooterWordmark(SITE_PROFILE.name[getLang()], getLang());

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const next = currentLang === "en" ? "ar" : "en";
      currentLang = applyLanguageAttributes(next, { persist: true, syncUrl: true });
      renderAll();
      announce(getStrings().controls.langAnnounce);
    });
  }

  document.addEventListener("click", (event) => {
    const copyBtn = event.target.closest("[data-copy-cmd]");
    if (copyBtn) {
      const cmd = copyBtn.getAttribute("data-copy-cmd");
      if (cmd) copyText(cmd, copyBtn);
      return;
    }

    const shotBtn = event.target.closest("[data-lightbox-id]");
    if (shotBtn) {
      const mediaId = shotBtn.getAttribute("data-lightbox-id");
      const fullSrc = shotBtn.getAttribute("data-full-src");
      const item = getMedia(mediaId);
      if (item && fullSrc) {
        lightbox.open(item, fullSrc, shotBtn);
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootProjectPage, { once: true });
} else {
  bootProjectPage();
}
