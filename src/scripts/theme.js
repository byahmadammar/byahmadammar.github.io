/**
 * Theme Controller — Dark (Obsidian Midnight & Electric Cyan) & Light (Sunlit Porcelain & Cobalt)
 * Uses W3C APG toggle button semantics: static accessible label paired with aria-pressed.
 */

const THEME_STORAGE_KEY = "portfolio:theme";
const THEME_COLORS = {
  light: "#F6F8FB",
  dark: "#050811",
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
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  return "dark";
}

export function getCurrentTheme() {
  const attr = document.documentElement.dataset.theme;
  if (attr === "dark" || attr === "light") return attr;
  return getStoredTheme() || getSystemTheme();
}

export function applyTheme(theme, { persist = false } = {}) {
  const normalized = theme === "light" ? "light" : "dark";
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

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolio:themechange", { detail: { theme: normalized } }));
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

  const setTheme = (nextTheme, { persist = true, announce = true } = {}) => {
    current = applyTheme(nextTheme, { persist });
    renderButton();
    if (announce && onAnnounce) {
      const strings = getStrings();
      onAnnounce(
        current === "dark" ? strings.controls.themeAnnounceDark : strings.controls.themeAnnounceLight
      );
    }
    return current;
  };

  const toggleTheme = () => setTheme(current === "dark" ? "light" : "dark", { persist: true, announce: true });

  renderButton();

  if (button) {
    button.addEventListener("click", toggleTheme);
  }

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const handleMediaChange = (event) => {
      if (getStoredTheme() === null) {
        current = applyTheme(event.matches ? "light" : "dark", { persist: false });
        renderButton();
      }
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handleMediaChange);
    }
  }

  return {
    getTheme: () => current,
    setTheme,
    toggleTheme,
    refreshLabels: renderButton,
  };
}
