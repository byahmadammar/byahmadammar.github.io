/**
 * Bilingual & Theme-Aware Controller for 404.html
 */

import { MONOGRAM_SVG, UI_ICONS } from "../data/icons.js";
import { SITE_PROFILE } from "../data/site-data.js";
import {
  applyLanguageAttributes,
  getStringsForLang,
  getTranslation,
  resolveInitialLang,
  updateStaticTranslations,
} from "./i18n-controller.js";
import { initThemeControl } from "./theme.js";
import { escapeHtml, renderBidiHtml } from "./sanitize.js";

function initNotFound() {
  let currentLang = applyLanguageAttributes(resolveInitialLang(), {
    persist: false,
    syncUrl: false,
    isNotFound: true,
  });

  const announcer = document.getElementById("a11y-announcer");
  const announce = (msg) => {
    if (!announcer || !msg) return;
    announcer.textContent = "";
    window.requestAnimationFrame(() => {
      announcer.textContent = msg;
    });
  };

  const getStrings = () => getStringsForLang(currentLang);

  document.querySelectorAll("[data-monogram-slot]").forEach((slot) => {
    slot.innerHTML = MONOGRAM_SVG;
  });

  const homeIcon = document.getElementById("error-home-icon");
  if (homeIcon) homeIcon.innerHTML = UI_ICONS.arrowRight;
  const ghIcon = document.getElementById("error-github-icon");
  if (ghIcon) ghIcon.innerHTML = UI_ICONS.arrowUpRight;

  const header = document.querySelector(".site-header");
  const syncHeaderTone = () => {
    if (!header) return;
    header.dataset.headerTone =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  };

  const themeController = initThemeControl({
    button: document.getElementById("theme-toggle"),
    icons: UI_ICONS,
    getStrings,
    onAnnounce: announce,
  });

  window.addEventListener("portfolio:themechange", syncHeaderTone);
  syncHeaderTone();

  const langToggle = document.getElementById("lang-toggle");
  const render = () => {
    const year = new Date().getFullYear();
    updateStaticTranslations(currentLang);

    document.querySelectorAll("[data-i18n][data-bidi-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const raw = getTranslation(currentLang, key, { year });
      el.innerHTML = renderBidiHtml(raw, currentLang);
    });

    const brandName = document.getElementById("brand-name");
    if (brandName) brandName.textContent = SITE_PROFILE.name[currentLang];

    if (langToggle) {
      const t = getStrings().controls;
      const targetLang = currentLang === "en" ? "ar" : "en";
      langToggle.innerHTML = `<span lang="${targetLang}">${escapeHtml(t.langLabel)}</span>`;
      langToggle.setAttribute("aria-label", t.langAria);
      langToggle.setAttribute("title", t.langAria);
      langToggle.removeAttribute("aria-pressed");
    }
    themeController.refreshLabels();
    syncHeaderTone();
  };

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "ar" : "en";
      currentLang = applyLanguageAttributes(nextLang, {
        persist: true,
        syncUrl: true,
        isNotFound: true,
      });
      render();
      announce(getStrings().controls.langAnnounce);
    });
  }

  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNotFound);
} else {
  initNotFound();
}
