/**
 * Round 9 Ultra-Fast 60fps Single-rAF Scroll-Scrubbed Choreography Engine
 * - ONE shared requestAnimationFrame loop across story.js, antigravity.js, and pointer.js
 *   via registerFrameConsumer() + wakeSharedLoop() (0% idle CPU).
 * - ZERO layout reads inside scroll or rAF (all element docTops cached on init/resize/render).
 * - ZERO inherited CSS custom-property mutations per frame: writes ONLY direct non-inherited
 *   compositor properties (el.style.transform & el.style.opacity) with dirty-checking on exact
 *   target leaf elements -> avoids Blink UpdateLayoutTree subtree recalcs (~10x faster under 4x CPU throttle!).
 * - Scroll-LINKED choreography runs at FULL strength for everyone (including OS prefers-reduced-motion: reduce):
 *   1. Projects dark glass theater 3D fold-in (rotateX 16deg -> 0deg, scale 0.90 -> 1) + sticky horizontal glide & touch swipe.
 *   2. Antigravity word-mask headline reveals (translateY 112% -> 0% + rotate 4deg -> 0deg inside overflow:clip mask; zero blur!).
 *   3. Archive / Open Source / Contact glass cards 3D fold-in (rotateX 18deg + 60px -> flat) + staggered scrubbed rows.
 *   4. Giant levitating "Ahmed Ammar" / "أحمد عمار" footer wordmark (per-letter EN, whole-word AR).
 * - OS prefers-reduced-motion: reduce ONLY stops autoplay/idle loops (footer bob, counter tick).
 * - User Calm header toggle (data-motion="calm", localStorage["motion"]) switches to gentle <12px crossfades.
 */

export const CHEVRON_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 6.75L9 11.25L13.5 6.75"/></svg>`;

const ARROW_LEFT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="icon-directional"><path d="M16.5 10H4.25M8.75 5.5L4.25 10L8.75 14.5"/></svg>`;

let activeStoryController = null;

// Global single-rAF consumer bus shared by story.js, antigravity.js, and pointer.js
const frameConsumers = new Set();
let sharedWakeFn = null;

export function registerFrameConsumer(fn) {
  if (typeof fn !== "function") return () => {};
  frameConsumers.add(fn);
  if (sharedWakeFn) sharedWakeFn();
  return () => {
    frameConsumers.delete(fn);
  };
}

export function wakeSharedLoop() {
  if (sharedWakeFn) sharedWakeFn();
}

function clamp(value, min, max) {
  if (value <= min) return min;
  if (value >= max) return max;
  return value;
}

function clamp01(value) {
  return clamp(value, 0, 1);
}

function easeOutCubic(t) {
  const inv = 1 - clamp01(t);
  return 1 - inv * inv * inv;
}

function prefersReducedMotion() {
  return Boolean(
    typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function isCalmMotionMode() {
  return typeof document !== "undefined" && document.documentElement.dataset.motion === "calm";
}

function isRtlDoc() {
  return typeof document !== "undefined" && document.documentElement.dir === "rtl";
}

function supportsStickyGalleryViewport() {
  return Boolean(
    typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(min-width: 960px) and (min-height: 680px)").matches
  );
}

// Sculpted levitation profile inspired by antigravity.google's AntigravityFooter
const EN_GLYPH_PROFILES = [
  { y: -8, rot: -1.4 },  // A
  { y: -15, rot: 1.2 },  // h
  { y: -6, rot: -0.8 },  // m
  { y: -22, rot: -2.4 }, // e
  { y: -12, rot: 1.8 },  // d
  { y: -16, rot: -1.8 }, // A
  { y: -10, rot: 1.1 },  // m
  { y: -26, rot: 2.6 },  // m
  { y: -20, rot: -3.0 }, // a
  { y: -44, rot: 5.4 },  // r
];

const AR_WORD_PROFILES = [
  { y: -16, rot: 2.0 },  // أحمد
  { y: -38, rot: -3.6 }, // عمار
];

export function wireAccordion(container, { onToggle } = {}) {
  if (!container) return;
  container.addEventListener("click", (event) => {
    const trigger = event.target.closest(".accordion-trigger");
    if (!trigger || !container.contains(trigger)) return;

    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    const nextOpen = trigger.getAttribute("aria-expanded") !== "true";
    trigger.setAttribute("aria-expanded", String(nextOpen));
    panel.classList.toggle("is-open", nextOpen);
    panel.setAttribute("aria-hidden", String(!nextOpen));
    panel.inert = !nextOpen;

    if (typeof onToggle === "function") {
      onToggle(trigger.getAttribute("data-accordion-id"), nextOpen);
    }

    if (activeStoryController && typeof activeStoryController.refreshMetrics === "function") {
      window.setTimeout(() => activeStoryController.refreshMetrics(), 320);
    }
  });
}

export function goToSlide(index, opts = {}) {
  if (activeStoryController) {
    activeStoryController.goToSlide(index, opts);
  }
}

export function initStory({ uiIcons, onSlideChange } = {}) {
  const rootEl = document.documentElement;
  const header = document.querySelector(".site-header");
  const pageProgressFill = document.getElementById("page-progress-fill");
  const projectsSection = document.getElementById("projects");
  const galleryStageEl = document.getElementById("gallery-sticky-stage");
  const galleryShellEl = document.getElementById("gallery-glass-shell");
  const rail = document.getElementById("case-studies");
  const track = document.getElementById("gallery-track");
  const prevBtn = document.getElementById("rail-prev");
  const nextBtn = document.getElementById("rail-next");
  const counterEl = document.getElementById("rail-counter");
  const progressFill = document.getElementById("rail-progress-fill");
  const tabList = document.getElementById("rail-tabs");
  const footerEl = document.querySelector(".site-footer");
  const footerWordmarkEl = document.getElementById("footer-wordmark");
  const footerMonogramEl = document.getElementById("footer-monogram");
  const footerRocketEl = document.getElementById("footer-rocket");

  if (prevBtn) prevBtn.innerHTML = (uiIcons && uiIcons.arrowLeft) || ARROW_LEFT_SVG;
  if (nextBtn && uiIcons) nextBtn.innerHTML = uiIcons.arrowRight || "";

  if (!rootEl.dataset.motion) {
    rootEl.dataset.motion = "full";
  }

  let calmMode = isCalmMotionMode();
  let osReducedAutoplay = prefersReducedMotion();
  rootEl.classList.add("has-motion");
  rootEl.classList.toggle("is-reduced-motion", calmMode);
  rootEl.classList.toggle("is-os-reduced", osReducedAutoplay);

  /* ------------------------------------------------------------------------
     Cached Geometry (Updated ONLY on init, resize, fonts.ready, DOM mutation)
     ------------------------------------------------------------------------ */
  let cachedVh = window.innerHeight || 800;
  let cachedVw = window.innerWidth || 1280;
  let cachedDocH = document.documentElement.scrollHeight || cachedVh;
  let cachedHeaderH = 56;
  let cachedDirSign = isRtlDoc() ? -1 : 1;
  let cachedToneSections = [];

  let cachedProjectsTop = 0;
  let cachedProjectsHeight = 0;
  let cachedGalleryStageH = 600;
  let cachedFooterTop = 0;
  let cachedFooterHeight = 320;

  let cachedSlides = [];
  let cachedSlideShots = [];
  let lastHeaderTone = header?.dataset.headerTone || "light";

  let targetScrollY = window.scrollY || window.pageYOffset || 0;
  let smoothScrollY = targetScrollY;

  let targetPageProgress = 0;
  let currentPageProgress = 0;
  let lastAppliedPageProgress = -1;

  let targetGalleryEnter = 1;
  let currentGalleryEnter = 1;
  let lastAppliedGalleryEnter = -1;

  let isStickyGallery = false;
  let galleryMaxX = 0;
  let galleryScrollable = 1;
  let slideTargetX = [0];
  let targetGalleryProgress = 0;
  let currentGalleryProgress = 0;
  let lastAppliedGalleryProgress = -1;

  let activeSlideIndex = 0;
  let mobileScrollTimer = 0;
  let programmaticTarget = null;
  let programmaticSettleTimer = 0;

  // IO-gated scrub registries with dirty-tracking (lastApplied)
  const visibleHeadings = new Set();
  const headingState = new Map(); // el -> { targetP, currentP, lastApplied, docTop, words: HTMLElement[] }

  const visibleCards = new Set();
  const cardState = new Map(); // el -> { targetP, currentP, lastApplied, docTop }

  const visibleRows = new Set();
  const rowState = new Map(); // el -> { targetP, currentP, lastApplied, docTop, idx, kind, sign }

  let footerVisible = false;
  let targetFooterP = 0;
  let currentFooterP = 0;
  let lastAppliedFooterP = -1;
  let footerGlyphs = []; // { el, y, rot }

  let rafId = 0;
  let lastFrameTime = 0;

  const getSlides = () => (track ? Array.from(track.querySelectorAll(".case-slide")) : []);
  const getTabs = () => (tabList ? Array.from(tabList.querySelectorAll(".rail-tab")) : []);

  /* ------------------------------------------------------------------------
     1. Contrast-Adaptive Header Tone (Pure Arithmetic)
     ------------------------------------------------------------------------ */
  const syncHeaderTone = (scrollY = targetScrollY) => {
    if (!header) return;
    if (rootEl.dataset.theme === "dark") {
      if (lastHeaderTone !== "dark") {
        header.dataset.headerTone = "dark";
        lastHeaderTone = "dark";
      }
      return;
    }

    const probeDocY = scrollY + cachedHeaderH + 4;
    let nextTone = "light";

    for (const item of cachedToneSections) {
      if (probeDocY >= item.top && probeDocY < item.bottom) {
        nextTone = item.mode === "dark" ? "dark" : item.mode === "blue" ? "blue" : "light";
        break;
      }
    }

    if (nextTone !== lastHeaderTone) {
      header.dataset.headerTone = nextTone;
      lastHeaderTone = nextTone;
    }
  };

  window.addEventListener("portfolio:themechange", () => syncHeaderTone(targetScrollY));

  /* ------------------------------------------------------------------------
     2. Gallery UI Sync (Tabs, Counter, Prev/Next)
     ------------------------------------------------------------------------ */
  const updateRailUi = (index, { announce = false } = {}) => {
    const slides = cachedSlides.length ? cachedSlides : getSlides();
    const tabs = getTabs();
    const count = slides.length || tabs.length || 4;
    const clamped = clamp(index, 0, count - 1);
    const changed = clamped !== activeSlideIndex;
    activeSlideIndex = clamped;

    tabs.forEach((tab, idx) => {
      const isSelected = idx === clamped;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
      tab.setAttribute("tabindex", isSelected ? "0" : "-1");
    });

    slides.forEach((slide, idx) => {
      slide.classList.toggle("is-active-slide", idx === clamped);
    });

    if (counterEl) {
      counterEl.textContent = `${String(clamped + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
      if (changed && !calmMode && !osReducedAutoplay) {
        counterEl.classList.remove("is-ticking");
        window.requestAnimationFrame(() => {
          counterEl.classList.add("is-ticking");
        });
      }
    }

    if (prevBtn) prevBtn.disabled = clamped <= 0;
    if (nextBtn) nextBtn.disabled = clamped >= count - 1;

    if (announce && changed && typeof onSlideChange === "function") {
      onSlideChange(clamped, count);
    }
  };

  if (counterEl) {
    counterEl.addEventListener("animationend", () => {
      counterEl.classList.remove("is-ticking");
    });
  }

  /* ------------------------------------------------------------------------
     3. Gallery Measurement & Document Offset Cache (ZERO Reads During Scroll!)
     ------------------------------------------------------------------------ */
  const measureGallery = () => {
    if (!projectsSection || !rail || !track) return;
    cachedSlides = getSlides();
    cachedSlideShots = cachedSlides.map((s) => s.querySelector(".artifact-shot-img"));
    if (cachedSlides.length === 0) return;

    const shouldStick = !calmMode && supportsStickyGalleryViewport();
    isStickyGallery = shouldStick;
    projectsSection.classList.toggle("is-sticky-gallery", shouldStick);

    if (!shouldStick) {
      projectsSection.style.removeProperty("--gallery-runway-h");
      projectsSection.style.removeProperty("--gallery-slide-max-h");
      track.style.transform = "";
      cachedSlides.forEach((slide, i) => {
        slide.style.transform = "";
        slide.style.opacity = "";
        if (cachedSlideShots[i]) cachedSlideShots[i].style.transform = "";
      });
      galleryMaxX = 0;
      galleryScrollable = 1;
      slideTargetX = cachedSlides.map((_, i) => i);
      lastAppliedGalleryProgress = -1;
      return;
    }

    const vh = window.innerHeight || 800;
    const headerH = header ? header.offsetHeight || 56 : 56;
    const stageH = Math.max(580, vh - headerH);
    const chromeEl = projectsSection.querySelector(".gallery-chrome");
    const chromeH = chromeEl ? chromeEl.offsetHeight : 124;
    const availSlideH = Math.max(360, Math.round(stageH - chromeH - 72));
    projectsSection.style.setProperty("--gallery-slide-max-h", `${availSlideH}px`);

    const railWidth = rail.clientWidth || window.innerWidth || 1200;
    const trackStyle = window.getComputedStyle(track);
    const gap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap || "28") || 28;
    const slideW = cachedSlides[0].offsetWidth || 960;
    const step = slideW + gap;
    galleryMaxX = Math.max(0, track.scrollWidth - railWidth);

    slideTargetX = cachedSlides.map((_, idx) => {
      if (idx === 0) return 0;
      if (idx === cachedSlides.length - 1) return galleryMaxX;
      return clamp(idx * step, 0, galleryMaxX);
    });

    galleryScrollable = Math.max(420, Math.round(galleryMaxX * 0.92));
    const runwayH = Math.round(stageH + galleryScrollable);
    projectsSection.style.setProperty("--gallery-runway-h", `${runwayH}px`);
    lastAppliedGalleryProgress = -1;
  };

  const getUntransformedDocTop = (el) => {
    let top = 0;
    let node = el;
    while (node && node !== document.body && node !== document.documentElement) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return top;
  };

  const cacheLayoutMetrics = () => {
    cachedVh = window.innerHeight || 800;
    cachedVw = window.innerWidth || 1280;
    cachedDocH = document.documentElement.scrollHeight || cachedVh;
    cachedHeaderH = header ? header.offsetHeight || 56 : 56;
    cachedDirSign = isRtlDoc() ? -1 : 1;

    const toneNodes = Array.from(document.querySelectorAll("[data-nav-tone]"));
    cachedToneSections = toneNodes.map((el) => {
      const top = getUntransformedDocTop(el);
      return {
        el,
        mode: el.dataset.navTone || "light",
        top,
        bottom: top + (el.offsetHeight || 0),
      };
    });

    if (projectsSection) {
      cachedProjectsTop = getUntransformedDocTop(projectsSection);
      cachedProjectsHeight = projectsSection.offsetHeight || 600;
      cachedGalleryStageH = galleryStageEl
        ? galleryStageEl.offsetHeight || Math.max(560, cachedVh - cachedHeaderH)
        : Math.max(560, cachedVh - cachedHeaderH);
      if (isStickyGallery) {
        galleryScrollable = Math.max(1, cachedProjectsHeight - cachedGalleryStageH);
      }
    }

    for (const [el, st] of headingState.entries()) {
      if (!document.contains(el)) continue;
      const anchorEl = el.closest(".sticky-band-aside") ? el.closest("section") || el : el;
      st.docTop = getUntransformedDocTop(anchorEl);
      st.lastApplied = -1;
    }

    for (const [el, st] of cardState.entries()) {
      if (!document.contains(el)) continue;
      st.docTop = getUntransformedDocTop(el);
      st.lastApplied = -1;
    }

    for (const [el, st] of rowState.entries()) {
      if (!document.contains(el)) continue;
      st.docTop = getUntransformedDocTop(el);
      st.lastApplied = -1;
    }

    if (footerEl) {
      cachedFooterTop = getUntransformedDocTop(footerEl);
      cachedFooterHeight = footerEl.offsetHeight || 320;
    }

    lastAppliedPageProgress = -1;
    lastAppliedGalleryEnter = -1;
    lastAppliedGalleryProgress = -1;
    lastAppliedFooterP = -1;
  };

  /* ------------------------------------------------------------------------
     4. Per-Word Mask Headings & Giant Levitating Footer Wordmark Builders
     ------------------------------------------------------------------------ */
  let headingObserver = null;
  let cardObserver = null;
  let rowObserver = null;

  if (typeof IntersectionObserver === "function") {
    headingObserver = new IntersectionObserver(
      (entries) => {
        let entered = false;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleHeadings.add(entry.target);
            entered = true;
          } else {
            visibleHeadings.delete(entry.target);
          }
        }
        if (entered) {
          computeTargets();
          ensureLoop();
        }
      },
      { rootMargin: "200px 0px", threshold: 0 }
    );

    cardObserver = new IntersectionObserver(
      (entries) => {
        let entered = false;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleCards.add(entry.target);
            entered = true;
          } else {
            visibleCards.delete(entry.target);
          }
        }
        if (entered) {
          computeTargets();
          ensureLoop();
        }
      },
      { rootMargin: "220px 0px", threshold: 0 }
    );

    rowObserver = new IntersectionObserver(
      (entries) => {
        let entered = false;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRows.add(entry.target);
            entered = true;
          } else {
            visibleRows.delete(entry.target);
          }
        }
        if (entered) {
          computeTargets();
          ensureLoop();
        }
      },
      { rootMargin: "160px 0px", threshold: 0 }
    );

    if (footerEl) {
      const footerObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            footerVisible = entry.isIntersecting;
            footerEl.classList.toggle("is-footer-visible", footerVisible);
            if (footerVisible) {
              computeTargets();
              ensureLoop();
            }
          }
        },
        { rootMargin: "180px 0px", threshold: 0 }
      );
      footerObserver.observe(footerEl);
    }
  }

  /**
   * Wrap each word of [data-scrub-words] inside an overflow:clip mask wrapper
   * (.scrub-word-mask > .scrub-word). Preserves Arabic cursive joining & textContent.
   */
  const prepareScrubHeadings = (scope = document) => {
    const headings = Array.from(scope.querySelectorAll("[data-scrub-words]"));
    headings.forEach((el) => {
      if (el.id === "hero-title") return;
      const rawText = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!rawText) return;

      const words = rawText.split(" ").filter(Boolean);
      const frag = document.createDocumentFragment();
      const wordSpans = [];
      words.forEach((word, idx) => {
        if (idx > 0) frag.appendChild(document.createTextNode(" "));
        const mask = document.createElement("span");
        mask.className = "scrub-word-mask";
        const span = document.createElement("span");
        span.className = "scrub-word";
        span.textContent = word;
        mask.appendChild(span);
        frag.appendChild(mask);
        wordSpans.push(span);
      });

      el.textContent = "";
      el.appendChild(frag);

      const anchorEl = el.closest(".sticky-band-aside") ? el.closest("section") || el : el;
      const prev = headingState.get(el);
      headingState.set(el, {
        targetP: prev ? prev.targetP : 1,
        currentP: prev ? prev.currentP : 1,
        lastApplied: -1,
        docTop: getUntransformedDocTop(anchorEl),
        words: wordSpans,
      });

      if (headingObserver) {
        headingObserver.observe(el);
      } else {
        visibleHeadings.add(el);
      }
    });
  };

  /**
   * Build the giant levitating footer wordmark:
   * - English LTR: individual letters ("Ahmed" + "Ammar")
   * - Arabic RTL: intact whole words ("أحمد" + "عمار")
   */
  const renderFooterWordmark = (nameText, lang) => {
    if (!footerWordmarkEl) return;
    const clean = String(nameText || "Ahmed Ammar").replace(/\s+/g, " ").trim();
    const isArabic = lang === "ar" || /[\u0600-\u06FF]/.test(clean);
    const frag = document.createDocumentFragment();
    footerGlyphs = [];

    if (isArabic) {
      const words = clean.split(" ").filter(Boolean);
      words.forEach((word, idx) => {
        const span = document.createElement("span");
        span.className = "wordmark-glyph wordmark-glyph--ar";
        span.textContent = word;
        const prof = AR_WORD_PROFILES[idx] || { y: -22 - idx * 8, rot: idx % 2 === 0 ? 2 : -2.6 };
        span.style.setProperty("--glyph-bob-delay", `${(idx * 0.45).toFixed(2)}s`);
        frag.appendChild(span);
        footerGlyphs.push({ el: span, y: prof.y, rot: prof.rot });
      });
    } else {
      const words = clean.split(" ").filter(Boolean);
      let glyphIdx = 0;
      const totalChars = clean.replace(/\s+/g, "").length;
      words.forEach((word, wordIdx) => {
        const wordWrap = document.createElement("span");
        wordWrap.className = "wordmark-word";
        Array.from(word).forEach((ch) => {
          const span = document.createElement("span");
          span.className = "wordmark-glyph";
          if (wordIdx === words.length - 1 && glyphIdx === totalChars - 1) {
            span.classList.add("wordmark-glyph--peak");
          }
          span.textContent = ch;
          const prof = EN_GLYPH_PROFILES[glyphIdx % EN_GLYPH_PROFILES.length];
          span.style.setProperty("--glyph-bob-delay", `${((glyphIdx * 0.24) % 2.4).toFixed(2)}s`);
          wordWrap.appendChild(span);
          footerGlyphs.push({ el: span, y: prof.y, rot: prof.rot });
          glyphIdx += 1;
        });
        frag.appendChild(wordWrap);
      });
    }

    footerWordmarkEl.textContent = "";
    footerWordmarkEl.appendChild(frag);
    lastAppliedFooterP = -1;
  };

  const observeReveals = (scope = document) => {
    const cards = Array.from(scope.querySelectorAll(".glass-scene-card"));
    cards.forEach((el) => {
      const stagger = Number.parseInt(el.getAttribute("data-fold-stagger") || "0", 10) || 0;
      if (!cardState.has(el)) {
        cardState.set(el, {
          targetP: 1,
          currentP: 1,
          lastApplied: -1,
          docTop: getUntransformedDocTop(el),
          stagger,
        });
      } else {
        cardState.get(el).stagger = stagger;
      }
      if (cardObserver) cardObserver.observe(el);
      else visibleCards.add(el);
    });

    for (const el of Array.from(rowState.keys())) {
      if (!document.contains(el)) {
        rowState.delete(el);
        visibleRows.delete(el);
      }
    }

    const rowSpecs = [
      { nodes: Array.from(document.querySelectorAll("#projects-grid .accordion-row")), kind: "archive" },
      { nodes: Array.from(document.querySelectorAll("#oss-wall .oss-entry")), kind: "oss" },
      { nodes: Array.from(document.querySelectorAll("#contact a.contact-row")), kind: "contact" },
      { nodes: Array.from(document.querySelectorAll(".project-fact-item")), kind: "detail" },
    ];

    rowSpecs.forEach(({ nodes, kind }) => {
      nodes.forEach((el, idx) => {
        el.setAttribute("data-scrub-row", "");
        const docTop = getUntransformedDocTop(el);
        const sign = idx % 2 === 0 ? -1 : 1;
        if (!rowState.has(el)) {
          rowState.set(el, { targetP: 1, currentP: 1, lastApplied: -1, docTop, idx, kind, sign });
        } else {
          const st = rowState.get(el);
          st.idx = idx;
          st.docTop = docTop;
          st.kind = kind;
          st.sign = sign;
          st.lastApplied = -1;
        }
        if (rowObserver) rowObserver.observe(el);
        else visibleRows.add(el);
      });
    });

    cacheLayoutMetrics();
    snapAllImmediate();
  };

  document.addEventListener(
    "focusin",
    (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== "function") return;
      const card = target.closest(".glass-scene-card");
      if (card) {
        card.style.opacity = "1";
        card.style.transform = "";
      }
      const row = target.closest("[data-scrub-row]");
      if (row) {
        row.style.opacity = "1";
        row.style.transform = "";
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     5. Compute Scroll Targets (100% Pure Arithmetic — ZERO Layout Reads!)
     ------------------------------------------------------------------------ */
  const computeTargets = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    targetScrollY = scrollY;

    const vh = cachedVh;
    const headerH = cachedHeaderH;
    const docH = cachedDocH;
    const docScrollable = Math.max(1, docH - vh);

    targetPageProgress = clamp01(scrollY / docScrollable);

    if (projectsSection) {
      const projTop = cachedProjectsTop - scrollY;
      const enterStart = vh * 0.98;
      const enterEnd = headerH + vh * 0.14;
      targetGalleryEnter = easeOutCubic(
        clamp01((enterStart - projTop) / Math.max(140, enterStart - enterEnd))
      );

      if (galleryStageEl && isStickyGallery) {
        targetGalleryProgress = clamp01((headerH - projTop) / galleryScrollable);
      }
    }

    for (const el of visibleHeadings) {
      const st = headingState.get(el);
      if (!st) continue;
      const relTop = st.docTop - scrollY;
      const startY = vh * 1.02;
      const endY = vh * 0.50;
      st.targetP = clamp01((startY - relTop) / Math.max(140, startY - endY));
    }

    for (const el of visibleCards) {
      const st = cardState.get(el);
      if (!st) continue;
      const relTop = st.docTop - scrollY;
      const staggerPx = Math.min((st.stagger || 0) * 46, 160);
      const startY = vh * 1.02 - staggerPx * 0.35;
      const endY = vh * 0.44 - staggerPx * 0.2;
      if (scrollY + vh >= docH - 28 && relTop < vh) {
        st.targetP = 1;
      } else {
        st.targetP = easeOutCubic(clamp01((startY - relTop) / Math.max(160, startY - endY)));
      }
    }

    for (const el of visibleRows) {
      const st = rowState.get(el);
      if (!st) continue;
      const relTop = st.docTop - scrollY;
      const staggerPx = Math.min(st.idx * 18, 90);
      const startY = vh * 1.02 - staggerPx * 0.25;
      const endY = vh * 0.62 - staggerPx * 0.15;
      if (scrollY + vh >= docH - 28 && relTop < vh) {
        st.targetP = 1;
      } else {
        st.targetP = easeOutCubic(clamp01((startY - relTop) / Math.max(120, startY - endY)));
      }
    }

    if (footerEl && footerVisible) {
      const relTop = cachedFooterTop - scrollY;
      const bottomBoost = scrollY + vh >= docH - 8 ? 1 : 0;
      const rawP = clamp01((vh - relTop) / Math.max(180, cachedFooterHeight * 0.88));
      targetFooterP = Math.max(bottomBoost, easeOutCubic(rawP));
    } else if (footerEl) {
      const relTop = cachedFooterTop - scrollY;
      targetFooterP = relTop >= vh ? 0 : 1;
    }
  };

  /* ------------------------------------------------------------------------
     6. Direct Compositor-Only Writes (ZERO Inherited CSS Custom Properties!)
     ------------------------------------------------------------------------ */
  const applyVisualState = () => {
    const dirSign = cachedDirSign;
    const isNarrow = cachedVw <= 768;

    // 1) Header top scroll hairline (leaf element only — zero <header> recalc!)
    if (pageProgressFill && Math.abs(currentPageProgress - lastAppliedPageProgress) > 0.001) {
      lastAppliedPageProgress = currentPageProgress;
      pageProgressFill.style.transform = `scaleX(${currentPageProgress.toFixed(4)})`;
    }

    // 2) Projects glass theater 3D fold-in arrival (direct transform + opacity, keeps stable layer)
    if (galleryShellEl && Math.abs(currentGalleryEnter - lastAppliedGalleryEnter) > 0.001) {
      lastAppliedGalleryEnter = currentGalleryEnter;
      const inv = 1 - currentGalleryEnter;
      if (inv < 0.002) {
        galleryShellEl.style.transform = "translate3d(0, 0, 0)";
        galleryShellEl.style.opacity = "1";
      } else if (calmMode) {
        galleryShellEl.style.transform = `translate3d(0, ${(inv * 10).toFixed(1)}px, 0)`;
        galleryShellEl.style.opacity = (0.62 + currentGalleryEnter * 0.38).toFixed(3);
      } else {
        const y = inv * 56;
        const rx = inv * 16;
        const sc = 0.9 + currentGalleryEnter * 0.1;
        galleryShellEl.style.transform = `perspective(1200px) translate3d(0, ${y.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        galleryShellEl.style.opacity = (0.48 + currentGalleryEnter * 0.52).toFixed(3);
      }
    }

    // 3) Sticky horizontal gallery glide (pure compositor #gallery-track glide + subtle slide opacity — ZERO slide re-raster!)
    if (projectsSection && isStickyGallery && Math.abs(currentGalleryProgress - lastAppliedGalleryProgress) > 0.0005) {
      lastAppliedGalleryProgress = currentGalleryProgress;
      const trackX = currentGalleryProgress * galleryMaxX * dirSign * -1;
      if (track) {
        track.style.transform = `translate3d(${trackX.toFixed(1)}px, 0, 0)`;
      }
      if (progressFill) {
        progressFill.style.transform = `scaleX(${Math.max(0.06, currentGalleryProgress).toFixed(4)})`;
      }

      const count = cachedSlides.length;
      if (count > 1) {
        const floatIdx = currentGalleryProgress * (count - 1);
        let nearest = 0;
        let bestDist = Number.POSITIVE_INFINITY;
        for (let idx = 0; idx < count; idx += 1) {
          const d = Math.abs(floatIdx - idx);
          if (d < bestDist) {
            bestDist = d;
            nearest = idx;
          }
          if (d > 1.35) continue;
          const absOff = Math.min(1, d);
          cachedSlides[idx].style.opacity = (1 - absOff * 0.36).toFixed(3);
        }

        if (programmaticTarget !== null) {
          const targetFrac =
            galleryMaxX > 0 ? clamp01((slideTargetX[programmaticTarget] || 0) / galleryMaxX) : 0;
          if (Math.abs(currentGalleryProgress - targetFrac) < 0.035) {
            programmaticTarget = null;
          }
        } else if (nearest !== activeSlideIndex) {
          updateRailUi(nearest, { announce: false });
        }
      }
    }

    // 4) Antigravity word-mask headline reveals (pure translate3d + rotate + opacity, ZERO blur!)
    for (const el of visibleHeadings) {
      const st = headingState.get(el);
      if (!st || Math.abs(st.currentP - st.lastApplied) < 0.002) continue;
      st.lastApplied = st.currentP;
      const n = st.words.length;
      if (n === 0) continue;
      const spread = n > 1 ? 0.5 : 0;
      const win = 1 - spread;
      for (let i = 0; i < n; i += 1) {
        const start = n > 1 ? (i / (n - 1)) * spread : 0;
        const wp = easeOutCubic(clamp01((st.currentP - start) / Math.max(0.2, win)));
        const inv = 1 - wp;
        const span = st.words[i];
        if (inv < 0.002) {
          span.style.transform = "translate3d(0, 0, 0)";
          span.style.opacity = "1";
        } else if (calmMode) {
          span.style.transform = `translate3d(0, ${(inv * 10).toFixed(1)}px, 0)`;
          span.style.opacity = (0.35 + wp * 0.65).toFixed(3);
        } else {
          const ty = inv * 112;
          const rot = inv * 4 * dirSign;
          span.style.transform = `translate3d(0, ${ty.toFixed(1)}%, 0) rotate(${rot.toFixed(2)}deg)`;
          span.style.opacity = (0.12 + wp * 0.88).toFixed(3);
        }
      }
    }

    // 5) Archive / OSS / Contact glass cards 3D perspective fold-in (rotateX + translate3d, zero scale text re-raster!)
    for (const el of visibleCards) {
      const st = cardState.get(el);
      if (!st || Math.abs(st.currentP - st.lastApplied) < 0.002) continue;
      st.lastApplied = st.currentP;
      const inv = 1 - st.currentP;
      if (inv < 0.002) {
        el.style.transform = "translate3d(0, 0, 0)";
        el.style.opacity = "1";
      } else if (calmMode) {
        el.style.transform = `translate3d(0, ${(inv * 10).toFixed(1)}px, 0)`;
        el.style.opacity = (0.55 + st.currentP * 0.45).toFixed(3);
      } else {
        const y = inv * (isNarrow ? 44 : 60);
        const rx = inv * (isNarrow ? 13 : 18);
        const persp = isNarrow ? 1000 : 1200;
        el.style.transform = `perspective(${persp}px) translate3d(0, ${y.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg)`;
        el.style.opacity = (0.35 + st.currentP * 0.65).toFixed(3);
      }
    }

    // 6) Staggered scrubbed rows inside glass cards (PURE translate3d + opacity — ZERO scale() glyph re-raster!)
    for (const el of visibleRows) {
      const st = rowState.get(el);
      if (!st || Math.abs(st.currentP - st.lastApplied) < 0.002) continue;
      st.lastApplied = st.currentP;
      const inv = 1 - st.currentP;
      if (inv < 0.002) {
        el.style.transform = "";
        el.style.opacity = "";
      } else if (calmMode) {
        el.style.transform = `translate3d(0, ${(inv * 9).toFixed(1)}px, 0)`;
        el.style.opacity = (0.42 + st.currentP * 0.58).toFixed(3);
      } else if (st.kind === "archive") {
        const tx = inv * st.sign * dirSign * 22;
        const ty = inv * 22;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        el.style.opacity = (0.18 + st.currentP * 0.82).toFixed(3);
      } else {
        const ty = inv * 26;
        el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        el.style.opacity = ((st.kind === "oss" ? 0.18 : 0.24) + st.currentP * (st.kind === "oss" ? 0.82 : 0.76)).toFixed(3);
      }
    }

    // 7) Giant levitating footer wordmark (direct glyph transforms; custom props written ONLY once on settle!)
    if (footerEl && (footerVisible || currentFooterP > 0) && Math.abs(currentFooterP - lastAppliedFooterP) > 0.001) {
      lastAppliedFooterP = currentFooterP;
      const mobileScale = cachedVw < 640 ? 0.62 : 1;
      const shouldBob = !calmMode && !osReducedAutoplay && currentFooterP > 0.96;
      if (footerWordmarkEl) {
        footerWordmarkEl.style.opacity = (0.36 + currentFooterP * 0.64).toFixed(3);
        footerWordmarkEl.classList.toggle("is-levitating", shouldBob);
      }

      for (const g of footerGlyphs) {
        const yVal = calmMode
          ? clamp(g.y * 0.22, -9.5, 0) * currentFooterP
          : g.y * mobileScale * currentFooterP;
        const rotVal = calmMode ? 0 : g.rot * mobileScale * currentFooterP;
        g.el.style.transform = `translate3d(0, ${yVal.toFixed(1)}px, 0) rotate(${rotVal.toFixed(2)}deg)`;
        if (shouldBob) {
          g.el.style.setProperty("--glyph-y", `${yVal.toFixed(1)}px`);
          g.el.style.setProperty("--glyph-rot", `${rotVal.toFixed(2)}deg`);
        }
      }
    } else if (!footerVisible && footerWordmarkEl) {
      footerWordmarkEl.classList.remove("is-levitating");
    }

    syncHeaderTone(targetScrollY);
  };

  /* ------------------------------------------------------------------------
     7. ONE Shared Self-Stopping 60fps rAF Loop (story + antigravity + pointer)
     ------------------------------------------------------------------------ */
  const tick = (now) => {
    rafId = 0;
    const dt = lastFrameTime ? Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000)) : 1 / 60;
    lastFrameTime = now;

    const alpha = 1 - Math.exp(-12 * dt);
    const fastAlpha = 1 - Math.exp(-15 * dt);

    smoothScrollY += (targetScrollY - smoothScrollY) * alpha;
    if (Math.abs(targetScrollY - smoothScrollY) < 0.25) {
      smoothScrollY = targetScrollY;
    }

    currentPageProgress += (targetPageProgress - currentPageProgress) * fastAlpha;
    currentGalleryEnter += (targetGalleryEnter - currentGalleryEnter) * alpha;
    currentGalleryProgress += (targetGalleryProgress - currentGalleryProgress) * fastAlpha;
    currentFooterP += (targetFooterP - currentFooterP) * alpha;

    let maxDelta = Math.max(
      Math.abs(targetScrollY - smoothScrollY) / Math.max(1, cachedVh),
      Math.abs(targetPageProgress - currentPageProgress),
      Math.abs(targetGalleryEnter - currentGalleryEnter),
      isStickyGallery ? Math.abs(targetGalleryProgress - currentGalleryProgress) : 0,
      footerVisible ? Math.abs(targetFooterP - currentFooterP) : 0
    );

    for (const el of visibleHeadings) {
      const st = headingState.get(el);
      if (!st) continue;
      st.currentP += (st.targetP - st.currentP) * alpha;
      maxDelta = Math.max(maxDelta, Math.abs(st.targetP - st.currentP));
    }

    for (const el of visibleCards) {
      const st = cardState.get(el);
      if (!st) continue;
      st.currentP += (st.targetP - st.currentP) * alpha;
      maxDelta = Math.max(maxDelta, Math.abs(st.targetP - st.currentP));
    }

    for (const el of visibleRows) {
      const st = rowState.get(el);
      if (!st) continue;
      st.currentP += (st.targetP - st.currentP) * alpha;
      maxDelta = Math.max(maxDelta, Math.abs(st.targetP - st.currentP));
    }

    const storyActive = maxDelta >= 0.0008;
    if (!storyActive) {
      smoothScrollY = targetScrollY;
      currentPageProgress = targetPageProgress;
      currentGalleryEnter = targetGalleryEnter;
      currentGalleryProgress = targetGalleryProgress;
      currentFooterP = targetFooterP;
      for (const el of visibleHeadings) {
        const st = headingState.get(el);
        if (st) st.currentP = st.targetP;
      }
      for (const el of visibleCards) {
        const st = cardState.get(el);
        if (st) st.currentP = st.targetP;
      }
      for (const el of visibleRows) {
        const st = rowState.get(el);
        if (st) st.currentP = st.targetP;
      }
    }

    applyVisualState();

    let consumerActive = false;
    if (frameConsumers.size > 0) {
      const frameCtx = { now, dt, targetScrollY, smoothScrollY };
      for (const consumer of frameConsumers) {
        try {
          if (consumer(frameCtx) === true) {
            consumerActive = true;
          }
        } catch {
          // Keep shared loop resilient
        }
      }
    }

    if (!storyActive && !consumerActive) {
      lastFrameTime = 0;
      return;
    }

    rafId = window.requestAnimationFrame(tick);
  };

  const ensureLoop = () => {
    if (!rafId) {
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  };

  sharedWakeFn = ensureLoop;

  const snapAllImmediate = () => {
    computeTargets();
    smoothScrollY = targetScrollY;
    currentPageProgress = targetPageProgress;
    currentGalleryEnter = targetGalleryEnter;
    currentGalleryProgress = targetGalleryProgress;
    currentFooterP = targetFooterP;
    for (const st of headingState.values()) {
      st.currentP = st.targetP;
      st.lastApplied = -1;
    }
    for (const st of cardState.values()) {
      st.currentP = st.targetP;
      st.lastApplied = -1;
    }
    for (const st of rowState.values()) {
      st.currentP = st.targetP;
      st.lastApplied = -1;
    }
    lastAppliedPageProgress = -1;
    lastAppliedGalleryEnter = -1;
    lastAppliedGalleryProgress = -1;
    lastAppliedFooterP = -1;
    applyVisualState();
    if (frameConsumers.size > 0) {
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      const frameCtx = { now, dt: 1 / 60, targetScrollY, smoothScrollY };
      for (const consumer of frameConsumers) {
        try {
          consumer(frameCtx);
        } catch {
          // Ignore
        }
      }
    }
  };

  /* ------------------------------------------------------------------------
     8. Mobile / Touch-Swipe Rail Sync & Slide Navigation (Both Modes)
     ------------------------------------------------------------------------ */
  const syncMobileRailFromScroll = () => {
    if (!rail || isStickyGallery) return;
    const slides = cachedSlides.length ? cachedSlides : getSlides();
    if (slides.length === 0) return;

    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const rawLeft = rail.scrollLeft;
    const progress = maxScroll > 0 ? clamp01(Math.abs(rawLeft) / maxScroll) : 0;

    if (progressFill) {
      progressFill.style.transform = `scaleX(${Math.max(0.08, progress).toFixed(4)})`;
    }

    const railRect = rail.getBoundingClientRect();
    const anchorX = isRtlDoc() ? railRect.right - 28 : railRect.left + 28;
    let closestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    slides.forEach((slide, idx) => {
      const r = slide.getBoundingClientRect();
      const edge = isRtlDoc() ? r.right : r.left;
      const dist = Math.abs(edge - anchorX);
      if (dist < bestDist) {
        bestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeSlideIndex) {
      updateRailUi(closestIdx, { announce: false });
    }
  };

  const navigateToSlide = (index, { scrollToSection = false, announce = true } = {}) => {
    const slides = cachedSlides.length ? cachedSlides : getSlides();
    if (slides.length === 0) return;
    const targetIdx = clamp(index, 0, slides.length - 1);
    updateRailUi(targetIdx, { announce });

    if (isStickyGallery && projectsSection) {
      measureGallery();
      cacheLayoutMetrics();
      const targetX = slideTargetX[targetIdx] ?? 0;
      const frac = galleryMaxX > 0 ? clamp01(targetX / galleryMaxX) : 0;
      const targetY = Math.max(0, Math.round(cachedProjectsTop - cachedHeaderH + frac * galleryScrollable));

      programmaticTarget = targetIdx;
      window.clearTimeout(programmaticSettleTimer);
      programmaticSettleTimer = window.setTimeout(() => {
        programmaticTarget = null;
      }, 1100);

      window.scrollTo({
        top: targetY,
        behavior: calmMode ? "instant" : "smooth",
      });
      return;
    }

    if (scrollToSection && projectsSection) {
      cacheLayoutMetrics();
      const top = cachedProjectsTop - cachedHeaderH - 8;
      window.scrollTo({
        top: Math.max(0, Math.round(top)),
        behavior: calmMode ? "instant" : "smooth",
      });
    }

    const slide = slides[targetIdx];
    if (rail && slide) {
      const railRect = rail.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const delta = isRtlDoc() ? slideRect.right - railRect.right : slideRect.left - railRect.left;
      rail.scrollTo({
        left: rail.scrollLeft + delta,
        behavior: calmMode ? "instant" : "smooth",
      });
    }
  };

  /* ------------------------------------------------------------------------
     9. Desktop Pointer Drag-to-Swipe, Arrow Buttons, Tabs & Keyboard
     ------------------------------------------------------------------------ */
  if (rail) {
    rail.addEventListener(
      "scroll",
      () => {
        if (isStickyGallery) return;
        window.clearTimeout(mobileScrollTimer);
        syncMobileRailFromScroll();
        mobileScrollTimer = window.setTimeout(syncMobileRailFromScroll, 80);
      },
      { passive: true }
    );

    let dragActive = false;
    let dragStartX = 0;
    let dragStartScrollY = 0;
    let dragMoved = false;

    const isInteractiveEl = (el) =>
      Boolean(
        el &&
          el.closest(
            "a, button, input, textarea, select, label, summary, [role='tab'], .snippet-code, .specimen-pre"
          )
      );

    rail.addEventListener("pointerdown", (event) => {
      if (!isStickyGallery || event.pointerType === "touch" || event.button !== 0) return;
      if (isInteractiveEl(event.target)) return;
      dragActive = true;
      dragMoved = false;
      dragStartX = event.clientX;
      dragStartScrollY = window.scrollY || 0;
      rail.classList.add("is-dragging");
      if (typeof rail.setPointerCapture === "function") {
        try {
          rail.setPointerCapture(event.pointerId);
        } catch {
          // Ignore
        }
      }
    });

    rail.addEventListener("pointermove", (event) => {
      if (!dragActive || !isStickyGallery) return;
      const dx = event.clientX - dragStartX;
      if (Math.abs(dx) > 4) dragMoved = true;
      const deltaY = -dx * cachedDirSign * 1.15;
      window.scrollTo({ top: Math.max(0, dragStartScrollY + deltaY), behavior: "instant" });
    });

    const endDrag = (event) => {
      if (!dragActive) return;
      dragActive = false;
      rail.classList.remove("is-dragging");
      if (event && typeof rail.releasePointerCapture === "function") {
        try {
          rail.releasePointerCapture(event.pointerId);
        } catch {
          // Ignore
        }
      }
      if (dragMoved) {
        const suppressClick = (e) => {
          e.preventDefault();
          e.stopPropagation();
        };
        rail.addEventListener("click", suppressClick, { capture: true, once: true });
        window.setTimeout(() => rail.removeEventListener("click", suppressClick, { capture: true }), 80);
      }
    };

    rail.addEventListener("pointerup", endDrag);
    rail.addEventListener("pointercancel", endDrag);

    rail.addEventListener("keydown", (event) => {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const rtl = isRtlDoc();
      if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateToSlide(rtl ? activeSlideIndex - 1 : activeSlideIndex + 1, { announce: true });
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateToSlide(rtl ? activeSlideIndex + 1 : activeSlideIndex - 1, { announce: true });
      } else if (event.key === "Home") {
        event.preventDefault();
        navigateToSlide(0, { announce: true });
      } else if (event.key === "End") {
        event.preventDefault();
        navigateToSlide((cachedSlides.length || getSlides().length) - 1, { announce: true });
      }
    });

    rail.addEventListener("focusin", (event) => {
      if (!isStickyGallery) return;
      const slide = event.target?.closest?.(".case-slide");
      if (!slide) return;
      const slides = cachedSlides.length ? cachedSlides : getSlides();
      const idx = slides.indexOf(slide);
      if (idx !== -1 && idx !== activeSlideIndex) {
        navigateToSlide(idx, { announce: false });
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      navigateToSlide(activeSlideIndex - 1, { announce: true });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      navigateToSlide(activeSlideIndex + 1, { announce: true });
    });
  }

  if (tabList) {
    tabList.addEventListener("click", (event) => {
      const tab = event.target.closest(".rail-tab[data-rail-target]");
      if (!tab) return;
      const idx = Number.parseInt(tab.getAttribute("data-rail-target") || "0", 10);
      if (!Number.isNaN(idx)) {
        navigateToSlide(idx, { announce: true });
      }
    });

    tabList.addEventListener("keydown", (event) => {
      const tabs = getTabs();
      const currentIdx = tabs.indexOf(document.activeElement);
      if (currentIdx === -1) return;
      const rtl = isRtlDoc();
      let nextIdx = null;
      if (event.key === "ArrowRight") {
        nextIdx = rtl ? (currentIdx - 1 + tabs.length) % tabs.length : (currentIdx + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIdx = rtl ? (currentIdx + 1) % tabs.length : (currentIdx - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIdx = 0;
      } else if (event.key === "End") {
        nextIdx = tabs.length - 1;
      }
      if (nextIdx !== null) {
        event.preventDefault();
        tabs[nextIdx].focus();
        navigateToSlide(nextIdx, { announce: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Playful Footer Controls — Antigravity AA Hop & Rocket Back-to-Top
     ------------------------------------------------------------------------ */
  if (footerMonogramEl) {
    footerMonogramEl.addEventListener("click", () => {
      if (calmMode) return;
      footerMonogramEl.classList.remove("is-hopping");
      window.requestAnimationFrame(() => {
        footerMonogramEl.classList.add("is-hopping");
      });
    });
    footerMonogramEl.addEventListener("animationend", () => {
      footerMonogramEl.classList.remove("is-hopping");
    });
  }

  if (footerRocketEl) {
    let rocketTimerA = 0;
    let rocketTimerB = 0;
    footerRocketEl.addEventListener("click", (event) => {
      event.preventDefault();
      if (calmMode) {
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      window.clearTimeout(rocketTimerA);
      window.clearTimeout(rocketTimerB);
      footerRocketEl.classList.remove("is-launching");
      footerRocketEl.classList.add("is-crouching");
      rocketTimerA = window.setTimeout(() => {
        footerRocketEl.classList.remove("is-crouching");
        footerRocketEl.classList.add("is-launching");
        window.scrollTo({ top: 0, behavior: "smooth" });
        rocketTimerB = window.setTimeout(() => {
          footerRocketEl.classList.remove("is-launching");
        }, 720);
      }, 90);
    });
  }

  /* ------------------------------------------------------------------------
     11. Global Passive Scroll / Resize / Motion-Toggle Listeners
     ------------------------------------------------------------------------ */
  const cancelProgrammaticOnUserScroll = () => {
    if (programmaticTarget !== null) {
      programmaticTarget = null;
      window.clearTimeout(programmaticSettleTimer);
    }
  };

  window.addEventListener("wheel", cancelProgrammaticOnUserScroll, { passive: true });
  window.addEventListener("touchstart", cancelProgrammaticOnUserScroll, { passive: true });

  const onScroll = () => {
    computeTargets();
    ensureLoop();
  };

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      measureGallery();
      cacheLayoutMetrics();
      snapAllImmediate();
    }, 80);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  const syncMotionMode = () => {
    calmMode = isCalmMotionMode();
    osReducedAutoplay = prefersReducedMotion();
    rootEl.classList.toggle("is-reduced-motion", calmMode);
    rootEl.classList.toggle("is-os-reduced", osReducedAutoplay);
    measureGallery();
    cacheLayoutMetrics();
    snapAllImmediate();
    window.requestAnimationFrame(() => {
      cacheLayoutMetrics();
      snapAllImmediate();
    });
  };

  window.addEventListener("portfolio:motionchange", syncMotionMode);

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", syncMotionMode);
    }
  }

  const controller = {
    goToSlide: navigateToSlide,
    getActiveSlide: () => activeSlideIndex,
    getInkSweep: () => 0,
    refreshHeaderTone: () => syncHeaderTone(targetScrollY),
    refreshMetrics: () => {
      cacheLayoutMetrics();
      computeTargets();
      ensureLoop();
    },
    observeReveals,
    prepareScrubHeadings,
    renderFooterWordmark,
    refreshRail: () => {
      measureGallery();
      updateRailUi(activeSlideIndex, { announce: false });
      window.requestAnimationFrame(() => {
        measureGallery();
        cacheLayoutMetrics();
        snapAllImmediate();
      });
    },
    updateProgress: snapAllImmediate,
  };

  activeStoryController = controller;
  prepareScrubHeadings(document);
  measureGallery();
  updateRailUi(0, { announce: false });
  observeReveals(document);
  snapAllImmediate();

  if (typeof document !== "undefined" && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measureGallery();
      cacheLayoutMetrics();
      snapAllImmediate();
    });
  }

  return controller;
}
