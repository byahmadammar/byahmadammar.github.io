/**
 * Bilingual i18n & True RTL Direction Controller (English LTR <-> Arabic RTL)
 * Persists preference, syncs `?lang=` query parameter cleanly, updates document
 * language/direction/meta tags, and supports template token interpolation.
 */

import { TRANSLATIONS } from "../data/i18n.js";

const LANG_STORAGE_KEY = "portfolio:lang";
const SUPPORTED_LANGS = new Set(["en", "ar"]);

export function resolveInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang && SUPPORTED_LANGS.has(paramLang)) {
      return paramLang;
    }
  } catch {
    // Fall back safely if URL parsing is unavailable.
  }

  const htmlLang = document.documentElement.lang;
  if (htmlLang && SUPPORTED_LANGS.has(htmlLang)) {
    return htmlLang;
  }

  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && SUPPORTED_LANGS.has(stored)) {
      return stored;
    }
  } catch {
    // Ignore private-mode storage errors.
  }

  return "en";
}

export function getTranslation(lang, keyPath, vars = {}) {
  const bundle = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const parts = keyPath.split(".");
  let cursor = bundle;
  for (const part of parts) {
    if (cursor && Object.prototype.hasOwnProperty.call(cursor, part)) {
      cursor = cursor[part];
    } else {
      cursor = undefined;
      break;
    }
  }

  if (typeof cursor !== "string") {
    return keyPath;
  }

  return cursor.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, token) =>
    Object.prototype.hasOwnProperty.call(vars, token) ? String(vars[token]) : `{${token}}`
  );
}

export function applyLanguageAttributes(lang, { persist = false, syncUrl = false, isNotFound = false } = {}) {
  const normalized = SUPPORTED_LANGS.has(lang) ? lang : "en";
  const dir = normalized === "ar" ? "rtl" : "ltr";

  document.documentElement.lang = normalized;
  document.documentElement.dir = dir;

  const strings = TRANSLATIONS[normalized];
  document.title = isNotFound ? strings.meta.notFoundTitle : strings.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      "content",
      isNotFound ? strings.meta.notFoundDescription : strings.meta.description
    );
  }

  if (persist) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage errors.
    }
  }

  if (syncUrl && window.history && typeof window.history.replaceState === "function") {
    try {
      const url = new URL(window.location.href);
      if (normalized === "en") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", normalized);
      }
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore history restrictions on non-HTTP origins.
    }
  }

  return normalized;
}

export function updateStaticTranslations(lang) {
  const year = new Date().getFullYear();

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    el.textContent = getTranslation(lang, key, { year });
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (!key) return;
    el.setAttribute("aria-label", getTranslation(lang, key, { year }));
  });
}

export function getStringsForLang(lang) {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
