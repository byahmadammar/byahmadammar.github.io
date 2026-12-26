/* Anti-FOUC Theme & Language Bootstrap (externalized for strict CSP script-src 'self') */
(function () {
  try {
    var root = document.documentElement;
    var params = new URLSearchParams(window.location.search);
    var rawUrlLang = params.get("lang");
    var urlLang = rawUrlLang ? rawUrlLang.trim().toLowerCase() : "";
    var storedLang = window.localStorage.getItem("portfolio:lang");
    var lang =
      urlLang === "ar" || urlLang === "en"
        ? urlLang
        : storedLang === "ar" || storedLang === "en"
          ? storedLang
          : "en";
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    var storedTheme = window.localStorage.getItem("portfolio:theme");
    var prefersLight =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    var theme =
      storedTheme === "dark" || storedTheme === "light"
        ? storedTheme
        : prefersLight
          ? "light"
          : "dark";
    root.dataset.theme = theme;

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#050811" : "#F6F8FB");
    }
  } catch (e) {
    // Fallback gracefully to default attributes.
  }
})();
