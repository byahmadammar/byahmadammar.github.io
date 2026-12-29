/**
 * Motion Mode Toggle Controller — Ahmed Ammar (@byahmadammar)
 * Wires the header #motion-toggle button (Full <-> Calm motion, persisted in localStorage["motion"]).
 * Scroll-linked 3D fold-flatten ([data-fold]), in-view video playback (video[data-inview]),
 * and the levitating footer wordmark (#footer-wordmark) live in src/scripts/story.js.
 */

import { UI_ICONS } from "../data/icons.js";
import { getTranslation } from "./i18n-controller.js";

const MOTION_STORAGE_KEY = "motion";

const FALLBACK_MOTION_FULL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 12C3.8 6 6.2 6 8 11C9.2 14 10.8 14 12 11C13.8 6 16.2 6 18 12"/></svg>`;
const FALLBACK_MOTION_CALM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 8.5H17.5"/><path d="M5 12.5H15"/></svg>`;

function getDocLang() {
  return document.documentElement.lang === "ar" ? "ar" : "en";
}

function resolveText(lang, key, fallbackEn, fallbackAr) {
  const val = getTranslation(lang, key);
  if (val && val !== key) return val;
  return lang === "ar" ? fallbackAr : fallbackEn;
}

export function getStoredMotionMode() {
  try {
    const val = window.localStorage.getItem(MOTION_STORAGE_KEY);
    return val === "calm" || val === "full" ? val : null;
  } catch {
    return null;
  }
}

export function getCurrentMotionMode() {
  const stored = getStoredMotionMode();
  if (stored) return stored;
  const attr = document.documentElement.dataset.motion;
  if (attr === "calm" || attr === "full") return attr;
  return "full";
}

export function applyMotionMode(mode, { persist = false } = {}) {
  const normalized = mode === "calm" ? "calm" : "full";
  document.documentElement.dataset.motion = normalized;

  if (persist) {
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage errors cleanly in restricted contexts.
    }
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("portfolio:motionchange", {
        detail: { motion: normalized, mode: normalized },
      })
    );
  }

  return normalized;
}

export function initMotionToggleControl() {
  const btn = document.getElementById("motion-toggle");
  const announcer = document.getElementById("a11y-announcer");
  let mode = applyMotionMode(getCurrentMotionMode(), { persist: false });

  if (btn && btn.dataset.motionMounted === "true") {
    return null;
  }
  if (btn) {
    btn.dataset.motionMounted = "true";
  }

  const renderButton = () => {
    if (!btn) return;
    const lang = getDocLang();
    const isCalm = mode === "calm";
    const iconFull = UI_ICONS.motionFull || UI_ICONS.motion || FALLBACK_MOTION_FULL_SVG;
    const iconCalm = UI_ICONS.motionCalm || UI_ICONS.motionQuiet || FALLBACK_MOTION_CALM_SVG;
    btn.innerHTML = isCalm ? iconCalm : iconFull;

    const label = isCalm
      ? resolveText(
          lang,
          "motion.toggle.ariaCalm",
          "Motion: Calm (switch to Full)",
          "الحركة: هادئة (التبديل للكاملة)"
        )
      : resolveText(
          lang,
          "motion.toggle.ariaFull",
          "Motion: Full (switch to Calm)",
          "الحركة: كاملة (التبديل للهادئة)"
        );

    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", String(isCalm));
  };

  const toggle = () => {
    mode = applyMotionMode(mode === "calm" ? "full" : "calm", { persist: true });
    renderButton();
    if (announcer) {
      const lang = getDocLang();
      const msg =
        mode === "calm"
          ? resolveText(lang, "motion.toggle.announceCalm", "Calm motion on", "تم تفعيل الحركة الهادئة")
          : resolveText(lang, "motion.toggle.announceFull", "Full motion on", "تم تفعيل الحركة الكاملة");
      announcer.textContent = "";
      window.requestAnimationFrame(() => {
        announcer.textContent = msg;
      });
    }
  };

  renderButton();
  if (btn) {
    btn.addEventListener("click", toggle);
  }

  const langObserver =
    typeof MutationObserver === "function"
      ? new MutationObserver(() => {
          mode = getCurrentMotionMode();
          renderButton();
        })
      : null;

  if (langObserver) {
    langObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "data-motion"],
    });
  }

  return {
    getMode: () => mode,
    refreshLabels: renderButton,
    destroy: () => {
      if (btn) {
        btn.removeEventListener("click", toggle);
        delete btn.dataset.motionMounted;
      }
      if (langObserver) langObserver.disconnect();
    },
  };
}

export function initAntigravityExperience() {
  return initMotionToggleControl();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initMotionToggleControl(), { once: true });
  } else {
    initMotionToggleControl();
  }
}
