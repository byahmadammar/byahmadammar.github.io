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
    var prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme =
      storedTheme === "dark" || storedTheme === "light"
        ? storedTheme
        : prefersDark
          ? "dark"
          : "light";
    root.dataset.theme = theme;

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#111110" : "#F7F5F0");
    }
  } catch (e) {
    // Fallback gracefully to default light LTR attributes.
  }
})();
