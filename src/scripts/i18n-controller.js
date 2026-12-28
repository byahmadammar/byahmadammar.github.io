/**
 * Bilingual i18n & True RTL Direction Controller (English LTR <-> Arabic RTL)
 * Precedence: ?lang= query (case-insensitive) -> localStorage -> documentElement.lang -> "en".
 * Syncs lang/dir, document title, description, OpenGraph/Twitter locale & metadata,
 * URL parameter, and Unicode LRI/PDI BiDi isolation on static text nodes.
 */

import { TRANSLATIONS } from "../data/i18n.js";
import { isolateBidiPlainText } from "./sanitize.js";

const LANG_STORAGE_KEY = "portfolio:lang";
const SUPPORTED_LANGS = new Set(["en", "ar"]);

function normalizeLang(raw) {
  if (!raw || typeof raw !== "string") return null;
  const lower = raw.trim().toLowerCase();
  return SUPPORTED_LANGS.has(lower) ? lower : null;
}

function isArabicPathname(pathname) {
  return /(?:^|\/)ar(?:\/index\.html|\/)?$/i.test(String(pathname || ""));
}

export function resolveInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = normalizeLang(params.get("lang"));
    if (paramLang) return paramLang;
  } catch {
    // Fall back safely if URL parsing is unavailable.
  }

  try {
    if (isArabicPathname(window.location.pathname)) {
      return "ar";
    }
  } catch {
    // Ignore pathname access issues.
  }

  try {
    const stored = normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
    if (stored) return stored;
  } catch {
    // Ignore private-mode storage errors.
  }

  const htmlLang = normalizeLang(document.documentElement.lang);
  if (htmlLang) return htmlLang;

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

function setMetaContent(selector, value) {
  const node = document.querySelector(selector);
  if (node && value) {
    node.setAttribute("content", value);
  }
}

export function applyLanguageAttributes(
  lang,
  { persist = false, syncUrl = false, isNotFound = false } = {}
) {
  const normalized = normalizeLang(lang) || "en";
  const dir = normalized === "ar" ? "rtl" : "ltr";

  document.documentElement.lang = normalized;
  document.documentElement.dir = dir;

  const strings = TRANSLATIONS[normalized];
  const title = isNotFound ? strings.meta.notFoundTitle : strings.meta.title;
  const desc = isNotFound ? strings.meta.notFoundDescription : strings.meta.description;

  document.title = title;
  setMetaContent('meta[name="description"]', desc);

  if (!isNotFound) {
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', desc);
    setMetaContent('meta[property="og:locale"]', normalized === "ar" ? "ar_EG" : "en_US");
    setMetaContent('meta[property="og:locale:alternate"]', normalized === "ar" ? "en_US" : "ar_EG");
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', desc);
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
      const onArPath = isArabicPathname(url.pathname);
      if ((onArPath && normalized === "ar") || (!onArPath && normalized === "en")) {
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
    const raw = getTranslation(lang, key, { year });
    el.textContent = isolateBidiPlainText(raw, lang);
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
