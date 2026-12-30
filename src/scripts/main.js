/**
 * Home Page Controller — Ahmed Ammar (@byahmadammar)
 * Round 12 ("White paper, dark windows"):
 * - Bilingual EN/AR live localization without tearing down static <picture> or <video data-inview> nodes.
 * - Real-product screenshot <dialog> lightbox (full-resolution AVIF/WebP).
 * - Plain 6-row 2-column Other tools list and Merged / Open Open-Source rows.
 * - Scoop command copy bar ("Copied" for 1.6s) + polite screen-reader announcements.
 * - Scroll-linked hero 3D fold-flatten, in-view video control, and levitating footer wordmark via story.js.
 */

import { OSS_GROUPS, PROJECT_PAGE_SLUGS, PROJECTS, SITE_PROFILE } from "../data/site-data.js";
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

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
const ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featured);
const PAGE_SLUG_SET = new Set(PROJECT_PAGE_SLUGS);
const SITE_ROOT_PATH = new URL("../", import.meta.url).pathname.replace(/\/$/, "") || "";

function resolveRootPrefix() {
  return SITE_ROOT_PATH || ".";
}

function createLightbox({ dialog, uiIcons, getLang, getStrings }) {
  if (!dialog) return { openById: () => {}, close: () => {}, refresh: () => {} };
  let activeId = null;
  let lastTrigger = null;

  const render = () => {
    if (!activeId) return;
    const item = getMedia(activeId);
    if (!item || item.kind !== "image") return;

    const lang = getLang();
    const p = getStrings().projects;
    const prefix = SITE_ROOT_PATH || "";
    const topAvif = item.avif[item.avif.length - 1];
    const topWebp = item.webp[item.webp.length - 1];
    const avifUrl = mediaUrl(topAvif.src, { prefix: prefix || "." });
    const webpUrl = mediaUrl(topWebp.src, { prefix: prefix || "." });
    const altText = (item.alt && (item.alt[lang] || item.alt.en)) || "";
    const captionText = (item.caption && (item.caption[lang] || item.caption.en)) || altText;
    const isTall = Boolean(item.tall || item.height > item.width);
    const imgCls = isTall ? "lightbox-image lightbox-image--tall" : "lightbox-image";

    dialog.setAttribute("aria-label", p.lightboxLabel);
    dialog.innerHTML = `
      <div class="lightbox-surface">
        <header class="lightbox-header">
          <p class="lightbox-caption" id="lightbox-caption">${renderBidiHtml(captionText, lang)}</p>
          <div class="lightbox-header-actions">
            <a class="text-link small" href="${escapeHtml(webpUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.lightboxOpenRaw)}</a>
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
            <source type="image/avif" srcset="${escapeHtml(avifUrl)}">
            <source type="image/webp" srcset="${escapeHtml(webpUrl)}">
            <img
              class="${imgCls}"
              src="${escapeHtml(webpUrl)}"
              alt="${escapeHtml(altText)}"
              width="${topWebp.w}"
              height="${topWebp.h}"
              decoding="async"
            >
          </picture>
        </div>
      </div>
    `;

    const closeBtn = dialog.querySelector("#lightbox-close");
    if (closeBtn) closeBtn.addEventListener("click", () => close());
  };

  const openById = (mediaId, trigger = null) => {
    const item = getMedia(mediaId);
    if (!item || item.kind !== "image") return;
    activeId = item.id;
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
    activeId = null;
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
    openById,
    close,
    refresh: () => {
      if (dialog.open && activeId) render();
      else dialog.setAttribute("aria-label", getStrings().projects.lightboxLabel);
    },
  };
}

function formatPrNumber(prLabel) {
  const match = String(prLabel || "").match(/#\d+/);
  return match ? match[0] : String(prLabel || "");
}

function buildToolFactsHtml(project, lang) {
  const parts = [];
  const statusVal = project.status?.[lang] || project.status?.en || "";
  if (/^v\d+\.\d+/.test(statusVal)) {
    parts.push(`<bdi class="measured" dir="ltr">${escapeHtml(statusVal)}</bdi>`);
  }
  if (project.license) {
    parts.push(`<bdi dir="ltr">${escapeHtml(project.license)}</bdi>`);
  }
  if (!/^v\d+\.\d+/.test(statusVal) && project.primaryLanguage) {
    parts.push(`<bdi dir="ltr">${escapeHtml(project.primaryLanguage)}</bdi>`);
  }
  const platform = project.facts?.platform?.[lang] || project.facts?.platform?.en;
  if (platform) {
    parts.push(renderBidiHtml(platform, lang));
  }
  const iface = project.facts?.interface?.[lang] || project.facts?.interface?.en;
  if (iface) {
    parts.push(renderBidiHtml(iface, lang));
  }
  if (project.id === "aegisfiles" && project.caseStudy?.upstreamCredit) {
    const credit = project.caseStudy.upstreamCredit;
    const safeCreditUrl = safeHttpUrl(credit.url);
    const prefix = lang === "ar" ? "مبني على " : "Built on ";
    if (safeCreditUrl) {
      parts.push(
        `${escapeHtml(prefix)}<a class="text-link" href="${escapeHtml(safeCreditUrl)}" target="_blank" rel="noopener noreferrer" dir="ltr">${escapeHtml(credit.repo)}</a>`
      );
    }
  }
  return parts.join(" · ");
}

function initPortfolio() {
  let currentLang = applyLanguageAttributes(resolveInitialLang(), {
    persist: false,
    syncUrl: false,
  });

  const copyResetTimers = new WeakMap();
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
      announce(t.controls.copiedToast);
      if (triggerBtn) {
        const labelSpan = triggerBtn.querySelector("[data-copy-label]") || triggerBtn;
        const prevTimer = copyResetTimers.get(triggerBtn);
        if (prevTimer) window.clearTimeout(prevTimer);

        triggerBtn.classList.add("is-copied");
        labelSpan.textContent = t.projects.copiedBtn;

        const timer = window.setTimeout(() => {
          triggerBtn.classList.remove("is-copied");
          labelSpan.textContent = getStrings().projects.copyBtn;
          copyResetTimers.delete(triggerBtn);
        }, 1600);
        copyResetTimers.set(triggerBtn, timer);
      }
    } else {
      announce(t.controls.copyFailedToast);
    }
  };

  // Inject monogram SVG slots.
  document.querySelectorAll("[data-monogram-slot]").forEach((slot) => {
    slot.innerHTML = MONOGRAM_SVG;
  });

  // Sync Section 8 Scoop command bar with PowerShell 5.1-safe SITE_PROFILE.scoopCommand.
  const scoopCmdEl = document.getElementById("scoop-cmd");
  const scoopCopyBtnEl = document.getElementById("scoop-copy-btn");
  if (SITE_PROFILE.scoopCommand) {
    if (scoopCmdEl) scoopCmdEl.textContent = SITE_PROFILE.scoopCommand;
    if (scoopCopyBtnEl) scoopCopyBtnEl.setAttribute("data-copy-cmd", SITE_PROFILE.scoopCommand);
  }

  const lightbox = createLightbox({
    dialog: document.getElementById("lightbox-dialog"),
    uiIcons: UI_ICONS,
    getLang,
    getStrings,
  });

  // Wire screenshot lightbox triggers.
  const heroZoomBtn = document.getElementById("hero-zoom-btn");
  if (heroZoomBtn) {
    heroZoomBtn.addEventListener("click", () => {
      const heroMediaId =
        getLang() === "ar"
          ? "buildreap-gui-arabic"
          : "buildreap-gui-dark";
      lightbox.openById(heroMediaId, heroZoomBtn);
    });
  }

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-lightbox");
      if (id) lightbox.openById(id, btn);
    });
  });

  // Wire command copy buttons.
  document.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-copy-cmd");
      if (cmd) copyText(cmd, btn);
    });
  });

  const themeController = initThemeControl({
    button: document.getElementById("theme-toggle"),
    icons: UI_ICONS,
    getStrings,
    onAnnounce: announce,
  });

  const story = initStory();

  /* ------------------------------------------------------------------------
     1. Live EN/AR Localization for Static Media Figures & Tool Bands
     ------------------------------------------------------------------------ */
  const syncMediaAndToolBands = () => {
    const lang = getLang();
    const strings = getStrings();
    const pageStrings = strings.project?.page || {};
    const projectPageLabel =
      pageStrings.projectPageLink || (lang === "ar" ? "صفحة المشروع" : "Project page");
    const sourceLabel =
      pageStrings.sourceBtn || strings.projects.repoBtn || (lang === "ar" ? "الكود" : "Source");

    // Hero EN/AR screenshot alt text
    const heroEnImg = document.querySelector('#hero-window [data-shot-lang="en"] img');
    const heroArImg = document.querySelector('#hero-window [data-shot-lang="ar"] img');
    if (heroEnImg && CAPTIONS["buildreap-gui-dark"]) {
      heroEnImg.setAttribute("alt", CAPTIONS["buildreap-gui-dark"].alt[lang]);
    }
    if (heroArImg && CAPTIONS["buildreap-gui-arabic"]) {
      heroArImg.setAttribute("alt", CAPTIONS["buildreap-gui-arabic"].alt[lang]);
    }

    // All [data-media] figures (videos + stills): update alt / aria-label & figcaption in place
    document.querySelectorAll("figure[data-media]").forEach((fig) => {
      const id = fig.getAttribute("data-media");
      const cap = id ? CAPTIONS[id] : null;
      if (!cap) return;
      const img = fig.querySelector("img");
      if (img && cap.alt?.[lang]) {
        img.setAttribute("alt", cap.alt[lang]);
      }
      const video = fig.querySelector("video");
      if (video && cap.alt?.[lang]) {
        video.setAttribute("aria-label", cap.alt[lang]);
      }
      const capEl = fig.querySelector("figcaption");
      if (capEl && cap.caption?.[lang]) {
        capEl.innerHTML = renderBidiHtml(cap.caption[lang], lang);
      }
    });

    // Keep [data-en-ar-pair] DOM order aligned with visual order for keyboard Tab focus
    document.querySelectorAll("[data-en-ar-pair]").forEach((pair) => {
      const leadLang = lang === "ar" ? "ar" : "en";
      const leadNode = pair.querySelector(`[data-pair-lang="${leadLang}"]`);
      if (leadNode && pair.firstElementChild !== leadNode) {
        pair.prepend(leadNode);
      }
    });

    const transcriptCap = document.getElementById("agentscrub-transcript-caption");
    if (transcriptCap && TRANSCRIPT_LABEL[lang]) {
      transcriptCap.innerHTML = renderBidiHtml(TRANSCRIPT_LABEL[lang], lang);
    }

    for (const project of FEATURED_PROJECTS) {
      const taglineEl = document.querySelector(`[data-project-tagline="${project.id}"]`);
      if (taglineEl) {
        taglineEl.innerHTML = renderBidiHtml(project.tagline[lang], lang);
      }

      const factsEl = document.querySelector(`[data-project-facts="${project.id}"]`);
      if (factsEl) {
        factsEl.innerHTML = buildToolFactsHtml(project, lang);
      }

      const linksEl = document.querySelector(`[data-project-links="${project.id}"]`);
      if (linksEl) {
        const baseHref = new URL(`../${project.id}/`, import.meta.url).pathname;
        const pageHref = lang === "ar" ? `${baseHref}?lang=ar` : baseHref;
        const safeRepoUrl = safeHttpUrl(project.repoUrl);
        const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
        const version = project.status?.[lang] || project.status?.en || "";
        const downloadLabel = getTranslation(lang, "project.page.downloadBtn", { version });

        const links = [
          `<a class="text-link" href="${escapeHtml(pageHref)}"><span>${escapeHtml(projectPageLabel)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span></a>`,
        ];
        if (safeRepoUrl) {
          links.push(
            `<a class="text-link" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(sourceLabel)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span></a>`
          );
        }
        if (safeReleasesUrl) {
          links.push(
            `<a class="text-link" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer"><span>${renderBidiHtml(downloadLabel, lang)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span></a>`
          );
        }
        linksEl.innerHTML = links.join("");
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. Section 6 — Other Tools (Plain 6-Row 2-Column Hairline List)
     ------------------------------------------------------------------------ */
  const renderOtherTools = () => {
    const list = document.getElementById("projects-grid");
    if (!list) return;
    const lang = getLang();
    const strings = getStrings();
    const sourceLabel =
      strings.project?.page?.sourceBtn || strings.projects?.repoBtn || (lang === "ar" ? "الكود" : "Source");

    list.innerHTML = ARCHIVE_PROJECTS.map((project) => {
      const safeId = escapeHtml(project.id);
      const safeRepoUrl = safeHttpUrl(project.repoUrl);
      const hasDedicatedPage = Boolean(project.hasPage || PAGE_SLUG_SET.has(project.id));

      let nameHtml;
      let metaHtml;

      if (hasDedicatedPage) {
        const baseHref = new URL(`../${project.id}/`, import.meta.url).pathname;
        const pageHref = lang === "ar" ? `${baseHref}?lang=ar` : baseHref;
        nameHtml = `<a class="text-link other-tool-name" href="${escapeHtml(pageHref)}"><bdi lang="en" dir="ltr">${escapeHtml(project.name)}</bdi></a>`;

        const versionVal = project.version || project.status?.[lang] || project.status?.en || "";
        const metaParts = [];
        if (/^v\d+\.\d+/.test(versionVal)) {
          metaParts.push(`<bdi class="measured" dir="ltr">${escapeHtml(versionVal)}</bdi>`);
        }
        if (project.primaryLanguage) {
          metaParts.push(`<bdi dir="ltr">${escapeHtml(project.primaryLanguage)}</bdi>`);
        }
        if (safeRepoUrl) {
          metaParts.push(
            `<a class="text-link other-tool-source" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(sourceLabel)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span></a>`
          );
        }
        metaHtml = metaParts.join('<span aria-hidden="true"> · </span>');
      } else if (safeRepoUrl) {
        nameHtml = `<a class="text-link other-tool-name" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer"><bdi lang="en" dir="ltr">${escapeHtml(project.name)}</bdi></a>`;
        metaHtml = `<bdi dir="ltr">${escapeHtml(project.primaryLanguage)}</bdi>`;
      } else {
        nameHtml = `<span class="other-tool-name other-tool-name--private"><bdi lang="en" dir="ltr">${escapeHtml(project.name)}</bdi></span>`;
        metaHtml = escapeHtml(lang === "ar" ? "خاص" : "Private");
      }

      return `
        <li class="other-tool-row" id="archive-${safeId}">
          <div class="other-tool-head">
            ${nameHtml}
            <span class="other-tool-lang small">${metaHtml}</span>
          </div>
          <p class="other-tool-desc">${renderBidiHtml(project.tagline[lang], lang)}</p>
        </li>
      `;
    }).join("");
  };

  /* ------------------------------------------------------------------------
     3. Section 7 — Open Source (Hairline Rows Under Merged / Open)
     ------------------------------------------------------------------------ */
  const renderOpenSource = () => {
    const wall = document.getElementById("oss-wall");
    if (!wall) return;
    const lang = getLang();
    const ossStrings = getStrings().oss;

    const mergedEntries = OSS_GROUPS.filter((g) => g.statusType !== "open").flatMap(
      (g) => g.entries
    );
    const openEntries = OSS_GROUPS.filter((g) => g.statusType === "open").flatMap(
      (g) => g.entries
    );

    const renderGroup = (heading, entries) => `
      <div class="oss-group-block">
        <h3 class="oss-subhead">${escapeHtml(heading)}</h3>
        <ul class="oss-rows">
          ${entries
            .map((entry) => {
              const safePrUrl = safeHttpUrl(entry.prUrl);
              const label = `${entry.repo} ${formatPrNumber(entry.prLabel)}`.trim();
              const linkHtml = safePrUrl
                ? `<a class="text-link oss-pr-link" href="${escapeHtml(safePrUrl)}" target="_blank" rel="noopener noreferrer" dir="ltr">${escapeHtml(label)}</a>`
                : `<span class="oss-pr-link" dir="ltr">${escapeHtml(label)}</span>`;
              return `
                <li class="oss-row">
                  ${linkHtml}
                  <p class="oss-row-desc">${renderBidiHtml(entry.desc[lang], lang)}</p>
                </li>
              `;
            })
            .join("")}
        </ul>
      </div>
    `;

    wall.innerHTML =
      renderGroup(ossStrings.mergedHeading || (lang === "ar" ? "مدمجة" : "Merged"), mergedEntries) +
      renderGroup(ossStrings.openHeading || (lang === "ar" ? "مفتوحة" : "Open"), openEntries);
  };

  /* ------------------------------------------------------------------------
     4. Header Controls, Mobile Drawer & Active Nav Scroll Spy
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
    } else if (
      !drawerOpen &&
      mobileBtn &&
      document.activeElement &&
      mobileDrawer?.contains(document.activeElement)
    ) {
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

  const renderChrome = () => {
    const lang = getLang();
    const t = getStrings();
    const year = new Date().getFullYear();
    updateStaticTranslations(lang);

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

    const scoopCopyBtn = document.getElementById("scoop-copy-btn");
    if (scoopCopyBtn && !scoopCopyBtn.classList.contains("is-copied")) {
      scoopCopyBtn.setAttribute(
        "aria-label",
        `${t.projects.copyAriaPrefix} Scoop`
      );
    }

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
  };

  const renderAll = () => {
    renderChrome();
    syncMediaAndToolBands();
    renderOtherTools();
    renderOpenSource();
    story.renderFooterWordmark(SITE_PROFILE.name[getLang()], getLang());
    lightbox.refresh();
    story.refreshMetrics();
  };

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "ar" : "en";
      currentLang = applyLanguageAttributes(nextLang, { persist: true, syncUrl: true });
      renderAll();
      announce(getStrings().controls.langAnnounce);
    });
  }

  // Deterministic active section highlight in desktop nav (zero layout reads during scroll).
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
      if (scrollY + vh >= docH - 24 || (lastTop <= vh * 0.62 && lastBottom > headerH)) {
        applyActiveNav(lastSection.id);
        return;
      }

      const probeY = headerH + vh * 0.3;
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
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        cacheNavOffsets();
        syncActiveNav();
      });
    }
    cacheNavOffsets();
    syncActiveNav();
  }

  // Legacy #project=<slug> hash support: scroll cleanly to the tool band or archive row.
  const syncFromProjectHash = (isInitial = false) => {
    const raw = String(window.location.hash || "").replace(/^#/, "");
    const match = raw.match(/^project=([a-z0-9-]+)$/i);
    if (!match) return;
    const slug = match[1].toLowerCase();
    const target =
      document.getElementById(`tool-${slug}`) || document.getElementById(`archive-${slug}`);
    if (!target) return;
    const reduced =
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
      document.documentElement.dataset.motion === "calm";
    target.scrollIntoView({
      behavior: isInitial === true || reduced ? "instant" : "smooth",
      block: "start",
    });
  };

  renderAll();
  syncFromProjectHash(true);
  window.addEventListener("hashchange", () => syncFromProjectHash(false));
}

export { resolveRootPrefix };

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
