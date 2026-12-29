/* Anti-FOUC Theme & Language Bootstrap (externalized for strict CSP script-src 'self') */
(function () {
  try {
    var root = document.documentElement;
    var params = new URLSearchParams(window.location.search);
    var rawUrlLang = params.get("lang");
    var urlLang = rawUrlLang ? rawUrlLang.trim().toLowerCase() : "";
    var isArPath = /(?:^|\/)ar(?:\/index\.html|\/)?$/i.test(window.location.pathname || "");
    var storedLang = window.localStorage.getItem("portfolio:lang");
    var lang =
      urlLang === "ar" || urlLang === "en"
        ? urlLang
        : isArPath
          ? "ar"
          : storedLang === "ar" || storedLang === "en"
            ? storedLang
            : root.lang === "ar"
              ? "ar"
              : "en";
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    var storedTheme = window.localStorage.getItem("portfolio:theme");
    var theme = storedTheme === "dark" ? "dark" : "light";
    root.dataset.theme = theme;

    var storedMotion = window.localStorage.getItem("motion");
    root.dataset.motion = storedMotion === "calm" ? "calm" : "full";

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#051026" : "#FFFFFF");
    }

    var activateFonts = function () {
      var fontLink = document.getElementById("google-fonts-css");
      if (!fontLink) return;
      if (fontLink.sheet) {
        fontLink.media = "all";
      } else {
        fontLink.addEventListener(
          "load",
          function () {
            fontLink.media = "all";
          },
          { once: true }
        );
      }
    };
    activateFonts();
    document.addEventListener("DOMContentLoaded", activateFonts, { once: true });
  } catch (e) {
    // Fallback gracefully to default attributes.
  }
})();
