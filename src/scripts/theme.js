/**
 * Theme Controller — Light (Archival Paper) & Dark (Machined Obsidian)
 * Uses textbook W3C APG toggle button semantics: static accessible label
 * ("Dark theme" / "الوضع الداكن") paired with aria-pressed="true"|"false".
 */

const THEME_STORAGE_KEY = "portfolio:theme";
const THEME_COLORS = {
  light: "#F7F5F0",
  dark: "#111110",
};

export function getStoredTheme() {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function getSystemTheme() {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "light";
}

export function getCurrentTheme() {
  const attr = document.documentElement.dataset.theme;
  if (attr === "dark" || attr === "light") return attr;
  return getStoredTheme() || getSystemTheme();
}

export function applyTheme(theme, { persist = false } = {}) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = normalized;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", THEME_COLORS[normalized]);
  }

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage quota or private-mode errors cleanly.
    }
  }

  return normalized;
}

export function initThemeControl({ button, icons, getStrings, onAnnounce }) {
  let current = applyTheme(getCurrentTheme(), { persist: false });

  const renderButton = () => {
    if (!button) return;
    const strings = getStrings();
    const isDark = current === "dark";
    button.innerHTML = isDark ? icons.sun : icons.moon;
    button.setAttribute("aria-label", strings.controls.themeLabel);
    button.setAttribute("title", strings.controls.themeLabel);
    button.setAttribute("aria-pressed", String(isDark));
  };

  renderButton();

  if (button) {
    button.addEventListener("click", () => {
      current = applyTheme(current === "dark" ? "light" : "dark", { persist: true });
      renderButton();
      const strings = getStrings();
      if (onAnnounce) {
        onAnnounce(
          current === "dark" ? strings.controls.themeAnnounceDark : strings.controls.themeAnnounceLight
        );
      }
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = (event) => {
      if (getStoredTheme() === null) {
        current = applyTheme(event.matches ? "dark" : "light", { persist: false });
        renderButton();
      }
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handleMediaChange);
    }
  }

  return {
    getTheme: () => current,
    refreshLabels: renderButton,
  };
}
