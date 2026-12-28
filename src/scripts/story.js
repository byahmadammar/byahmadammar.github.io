/**
 * Round 7 Unified Scroll-Scrubbed Antigravity Choreography Engine
 * - One shared passive scroll reader + self-stopping damped rAF follower (~0.11 follow rate, 0% idle CPU).
 * - Continuously scroll-scrubbed (reversible in both directions) across Desktop (1440x900) and Mobile (390x844):
 *   1. Projects glass theater arrival (scale 0.90 -> 1 + lift) + sticky horizontal glide & touch swipe.
 *   2. Per-word scroll-scrubbed section headline reveals (dim/blurred -> solid, Arabic cursive-safe).
 *   3. Large rounded frosted-glass cards (Archive, Open Source, Contact) + staggered scroll-scrubbed rows.
 *   4. Giant levitating "Ahmed Ammar" / "أحمد عمار" footer wordmark (per-letter EN, whole-word AR) + zero-G bob.
 *   5. Playful footer AA monogram hop & rocket back-to-top launcher.
 * - prefers-reduced-motion: reduce keeps smooth opacity/blur crossfades and gentle (<12px) lifts
 *   while removing big translations, 3D tilt, and idle bobbing.
 * - Strictly CSP-compliant (CSSOM setProperty only, zero inline style attributes), RTL-mirrored, IO-gated.
 */

export const CHEVRON_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 6.75L9 11.25L13.5 6.75"/></svg>`;

const ARROW_LEFT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="icon-directional"><path d="M16.5 10H4.25M8.75 5.5L4.25 10L8.75 14.5"/></svg>`;

let activeStoryController = null;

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
// ("AntigravitY" — subtle early lift building to dramatic buoyant elevation on the trailing glyphs)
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

/**
 * Smooth grid-template-rows accordion controller with aria-expanded + inert.
 */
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

  const toneSections = Array.from(document.querySelectorAll("[data-nav-tone]"));

  if (prevBtn) prevBtn.innerHTML = (uiIcons && uiIcons.arrowLeft) || ARROW_LEFT_SVG;
  if (nextBtn && uiIcons) nextBtn.innerHTML = uiIcons.arrowRight || "";

  let reducedMotion = prefersReducedMotion();
  rootEl.classList.add("has-motion");
  rootEl.classList.toggle("is-reduced-motion", reducedMotion);

  /* ------------------------------------------------------------------------
     State & Shared Damped Scroll Follower Channels
     ------------------------------------------------------------------------ */
  let lastHeaderTone = header?.dataset.headerTone || "light";

  let targetPageProgress = 0;
  let currentPageProgress = 0;

  let targetGalleryEnter = 1;
  let currentGalleryEnter = 1;

  let isStickyGallery = false;
  let galleryMaxX = 0;
  let galleryScrollable = 1;
  let slideTargetX = [0];
  let targetGalleryProgress = 0;
  let currentGalleryProgress = 0;

  let activeSlideIndex = 0;
  let mobileScrollTimer = 0;
  let programmaticTarget = null;
  let programmaticSettleTimer = 0;

  // IO-gated scrub registries
  const visibleHeadings = new Set();
  const headingState = new Map(); // el -> { targetP, currentP, words: HTMLElement[] }

  const visibleCards = new Set();
  const cardState = new Map(); // el -> { targetP, currentP }

  const visibleRows = new Set();
  const rowState = new Map(); // el -> { targetP, currentP, idx }

  let footerVisible = false;
  let targetFooterP = 0;
  let currentFooterP = 0;
  let footerGlyphs = []; // { el, y, rot }

  let rafId = 0;
  let lastFrameTime = 0;

  const getSlides = () => (track ? Array.from(track.querySelectorAll(".case-slide")) : []);
  const getTabs = () => (tabList ? Array.from(tabList.querySelectorAll(".rail-tab")) : []);
  const getHeaderHeight = () => (header ? header.getBoundingClientRect().height || 56 : 56);

  /* ------------------------------------------------------------------------
     1. Contrast-Adaptive Header Tone (Frosted Light over Sky, Dark on Dark)
     ------------------------------------------------------------------------ */
  const syncHeaderTone = () => {
    if (!header) return;
    if (rootEl.dataset.theme === "dark") {
      if (lastHeaderTone !== "dark") {
        header.dataset.headerTone = "dark";
        lastHeaderTone = "dark";
      }
      return;
    }

    const probeY = getHeaderHeight() + 4;
    let nextTone = "light";

    for (const section of toneSections) {
      if (!document.contains(section)) continue;
      const rect = section.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        const mode = section.dataset.navTone;
        if (mode === "dark") nextTone = "dark";
        else if (mode === "blue") nextTone = "blue";
        else nextTone = "light";
        break;
      }
    }

    if (nextTone !== lastHeaderTone) {
      header.dataset.headerTone = nextTone;
      lastHeaderTone = nextTone;
    }
  };

  window.addEventListener("portfolio:themechange", syncHeaderTone);

  /* ------------------------------------------------------------------------
     2. Gallery UI Sync (Tabs, Counter Micro-Tick, Prev/Next, Progress)
     ------------------------------------------------------------------------ */
  const updateRailUi = (index, { announce = false } = {}) => {
    const slides = getSlides();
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
      if (changed && !reducedMotion) {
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
     3. Sticky Gallery Geometry & Runway Height Measurement
     ------------------------------------------------------------------------ */
  const measureGallery = () => {
    if (!projectsSection || !rail || !track) return;
    const slides = getSlides();
    if (slides.length === 0) return;

    const shouldStick = !reducedMotion && supportsStickyGalleryViewport();
    isStickyGallery = shouldStick;
    projectsSection.classList.toggle("is-sticky-gallery", shouldStick);

    if (!shouldStick) {
      projectsSection.style.removeProperty("--gallery-runway-h");
      projectsSection.style.removeProperty("--gallery-slide-max-h");
      projectsSection.style.setProperty("--track-x", "0px");
      slides.forEach((slide) => {
        slide.style.setProperty("--slide-offset", "0");
        slide.style.setProperty("--slide-abs", "0");
      });
      galleryMaxX = 0;
      galleryScrollable = 1;
      slideTargetX = slides.map((_, i) => i);
      return;
    }

    const vh = window.innerHeight || 800;
    const headerH = getHeaderHeight();
    const stageH = Math.max(580, vh - headerH);
    const chromeEl = projectsSection.querySelector(".gallery-chrome");
    const chromeH = chromeEl ? chromeEl.getBoundingClientRect().height : 124;
    const availSlideH = Math.max(360, Math.round(stageH - chromeH - 72));
    projectsSection.style.setProperty("--gallery-slide-max-h", `${availSlideH}px`);

    const railWidth = rail.clientWidth || window.innerWidth || 1200;
    const trackStyle = window.getComputedStyle(track);
    const gap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap || "28") || 28;
    const slideW = slides[0].getBoundingClientRect().width || 960;
    const step = slideW + gap;
    galleryMaxX = Math.max(0, track.scrollWidth - railWidth);

    slideTargetX = slides.map((_, idx) => {
      if (idx === 0) return 0;
      if (idx === slides.length - 1) return galleryMaxX;
      return clamp(idx * step, 0, galleryMaxX);
    });

    galleryScrollable = Math.max(420, Math.round(galleryMaxX * 0.92));
    const runwayH = Math.round(stageH + galleryScrollable);
    projectsSection.style.setProperty("--gallery-runway-h", `${runwayH}px`);
  };

  /* ------------------------------------------------------------------------
     4. Per-Word Scrubbed Headings & Giant Levitating Footer Wordmark Builders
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
      { rootMargin: "160px 0px", threshold: 0 }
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
      { rootMargin: "180px 0px", threshold: 0 }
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
      { rootMargin: "140px 0px", threshold: 0 }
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
        { rootMargin: "160px 0px", threshold: 0 }
      );
      footerObserver.observe(footerEl);
    }
  }

  /**
   * Split [data-scrub-words] headings cleanly on word boundaries (preserving
   * Arabic cursive joining within every word and keeping textContent intact).
   */
  const prepareScrubHeadings = (scope = document) => {
    const headings = Array.from(scope.querySelectorAll("[data-scrub-words]"));
    headings.forEach((el) => {
      const rawText = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!rawText) return;

      const words = rawText.split(" ").filter(Boolean);
      const frag = document.createDocumentFragment();
      const wordSpans = [];
      words.forEach((word, idx) => {
        if (idx > 0) frag.appendChild(document.createTextNode(" "));
        const span = document.createElement("span");
        span.className = "scrub-word";
        span.textContent = word;
        span.style.setProperty("--word-p", "1");
        frag.appendChild(span);
        wordSpans.push(span);
      });

      el.textContent = "";
      el.appendChild(frag);

      const prev = headingState.get(el);
      headingState.set(el, {
        targetP: prev ? prev.targetP : 1,
        currentP: prev ? prev.currentP : 1,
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
   * - English LTR: individual letters ("Ahmed" + "Ammar") with bespoke levitation arc.
   * - Arabic RTL: intact whole words ("أحمد" + "عمار") so Arabic cursive joining never breaks.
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
        span.style.setProperty("--glyph-y", "0px");
        span.style.setProperty("--glyph-rot", "0deg");
        frag.appendChild(span);
        footerGlyphs.push({ el: span, y: prof.y, rot: prof.rot });
      });
    } else {
      const words = clean.split(" ").filter(Boolean);
      let glyphIdx = 0;
      words.forEach((word, wordIdx) => {
        const wordWrap = document.createElement("span");
        wordWrap.className = "wordmark-word";
        Array.from(word).forEach((ch) => {
          const span = document.createElement("span");
          span.className = "wordmark-glyph";
          if (wordIdx === words.length - 1 && glyphIdx === clean.replace(/\s+/g, "").length - 1) {
            span.classList.add("wordmark-glyph--peak");
          }
          span.textContent = ch;
          const prof = EN_GLYPH_PROFILES[glyphIdx % EN_GLYPH_PROFILES.length];
          span.style.setProperty("--glyph-bob-delay", `${((glyphIdx * 0.24) % 2.4).toFixed(2)}s`);
          span.style.setProperty("--glyph-y", "0px");
          span.style.setProperty("--glyph-rot", "0deg");
          wordWrap.appendChild(span);
          footerGlyphs.push({ el: span, y: prof.y, rot: prof.rot });
          glyphIdx += 1;
        });
        frag.appendChild(wordWrap);
      });
    }

    footerWordmarkEl.textContent = "";
    footerWordmarkEl.appendChild(frag);
  };

  /**
   * Register glass scene cards and scrubbed rows (re-called after dynamic renders).
   */
  const observeReveals = (scope = document) => {
    const cards = Array.from(scope.querySelectorAll(".glass-scene-card"));
    cards.forEach((el) => {
      if (!cardState.has(el)) {
        cardState.set(el, { targetP: 1, currentP: 1 });
      }
      if (cardObserver) cardObserver.observe(el);
      else visibleCards.add(el);
    });

    // Clean stale row refs detached during filter re-renders
    for (const el of Array.from(rowState.keys())) {
      if (!document.contains(el)) {
        rowState.delete(el);
        visibleRows.delete(el);
      }
    }

    const rowGroups = [
      Array.from(document.querySelectorAll("#projects-grid .accordion-row")),
      Array.from(document.querySelectorAll("#oss-wall .oss-entry")),
      Array.from(document.querySelectorAll("#contact a.contact-row")),
    ];

    rowGroups.forEach((group) => {
      group.forEach((el, idx) => {
        el.setAttribute("data-scrub-row", "");
        el.style.setProperty("--row-sign", idx % 2 === 0 ? "-1" : "1");
        if (!rowState.has(el)) {
          rowState.set(el, { targetP: 1, currentP: 1, idx });
        } else {
          rowState.get(el).idx = idx;
        }
        if (rowObserver) rowObserver.observe(el);
        else visibleRows.add(el);
      });
    });

    computeTargets();
    snapAllImmediate();
  };

  // Guarantee instant full readability if keyboard Tab focus enters any scrubbed card/row/heading
  document.addEventListener(
    "focusin",
    (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== "function") return;
      const card = target.closest(".glass-scene-card");
      if (card) card.classList.add("is-focus-locked");
      const row = target.closest("[data-scrub-row]");
      if (row) row.classList.add("is-focus-locked");
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     5. Compute Target Scroll Progress Channels (Single Passive Read Phase)
     ------------------------------------------------------------------------ */
  const computeTargets = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || 800;
    const headerH = getHeaderHeight();
    const docH = document.documentElement.scrollHeight || vh;
    const docScrollable = Math.max(1, docH - vh);

    targetPageProgress = clamp01(scrollY / docScrollable);

    // Projects gallery arrival (0 -> 1 as #projects rises into the viewport on desktop & mobile)
    if (projectsSection) {
      const rect = projectsSection.getBoundingClientRect();
      const enterStart = vh * 0.98;
      const enterEnd = headerH + vh * 0.14;
      targetGalleryEnter = easeOutCubic(
        clamp01((enterStart - rect.top) / Math.max(140, enterStart - enterEnd))
      );

      if (galleryStageEl && isStickyGallery) {
        const stageH = galleryStageEl.offsetHeight || Math.max(560, vh - headerH);
        const scrollable = Math.max(1, rect.height - stageH);
        galleryScrollable = scrollable;
        targetGalleryProgress = clamp01((headerH - rect.top) / scrollable);
      }
    }

    // Per-word scrubbed headlines (IO-gated)
    for (const el of visibleHeadings) {
      const st = headingState.get(el);
      if (!st || !document.contains(el)) continue;
      const rect = el.getBoundingClientRect();
      const startY = vh * 0.96;
      const endY = vh * 0.44;
      st.targetP = clamp01((startY - rect.top) / Math.max(140, startY - endY));
    }

    // Big rounded glass scene cards (IO-gated)
    for (const el of visibleCards) {
      const st = cardState.get(el);
      if (!st || !document.contains(el)) continue;
      const rect = el.getBoundingClientRect();
      const startY = vh * 1.0;
      const endY = vh * 0.48;
      st.targetP = easeOutCubic(clamp01((startY - rect.top) / Math.max(160, startY - endY)));
    }

    // Staggered scrubbed rows inside glass cards (IO-gated)
    for (const el of visibleRows) {
      const st = rowState.get(el);
      if (!st || !document.contains(el)) continue;
      const rect = el.getBoundingClientRect();
      const staggerPx = Math.min(st.idx * 16, 80);
      const startY = vh * 1.02 - staggerPx * 0.25;
      const endY = vh * 0.64 - staggerPx * 0.15;
      // Near bottom of document, ensure all bottom rows settle cleanly to 1.0
      if (scrollY + vh >= docH - 28 && rect.top < vh) {
        st.targetP = 1;
      } else {
        st.targetP = easeOutCubic(clamp01((startY - rect.top) / Math.max(120, startY - endY)));
      }
    }

    // Giant levitating footer wordmark (IO-gated)
    if (footerEl && footerVisible) {
      const rect = footerEl.getBoundingClientRect();
      const bottomBoost = scrollY + vh >= docH - 8 ? 1 : 0;
      const rawP = clamp01((vh - rect.top) / Math.max(180, rect.height * 0.88));
      targetFooterP = Math.max(bottomBoost, easeOutCubic(rawP));
    } else if (footerEl) {
      const rect = footerEl.getBoundingClientRect();
      targetFooterP = rect.top >= vh ? 0 : 1;
    }
  };

  /* ------------------------------------------------------------------------
     6. Apply Damped State to GPU CSS Custom Properties (Single Write Phase)
     ------------------------------------------------------------------------ */
  const applyVisualState = () => {
    if (header) {
      header.style.setProperty("--page-progress", currentPageProgress.toFixed(4));
    }

    if (galleryShellEl) {
      galleryShellEl.style.setProperty("--gallery-enter-p", currentGalleryEnter.toFixed(4));
    }

    if (projectsSection && isStickyGallery) {
      const slides = getSlides();
      const count = slides.length;
      const trackX = currentGalleryProgress * galleryMaxX;
      projectsSection.style.setProperty("--gallery-progress", currentGalleryProgress.toFixed(4));
      projectsSection.style.setProperty("--track-x", `${trackX.toFixed(2)}px`);

      if (count > 1) {
        const floatIdx = currentGalleryProgress * (count - 1);
        let nearest = 0;
        let bestDist = Number.POSITIVE_INFINITY;
        slides.forEach((slide, idx) => {
          const offset = clamp(floatIdx - idx, -1, 1);
          slide.style.setProperty("--slide-offset", offset.toFixed(4));
          slide.style.setProperty("--slide-abs", Math.abs(offset).toFixed(4));
          const d = Math.abs(floatIdx - idx);
          if (d < bestDist) {
            bestDist = d;
            nearest = idx;
          }
        });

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

    // Per-word headline reveal scrub
    for (const el of visibleHeadings) {
      const st = headingState.get(el);
      if (!st) continue;
      const n = st.words.length;
      if (n === 0) continue;
      const spread = n > 1 ? 0.52 : 0;
      const win = 1 - spread;
      for (let i = 0; i < n; i += 1) {
        const start = n > 1 ? (i / (n - 1)) * spread : 0;
        const wp = clamp01((st.currentP - start) / Math.max(0.18, win));
        st.words[i].style.setProperty("--word-p", wp.toFixed(4));
      }
    }

    // Frosted-glass scene cards scrub
    for (const el of visibleCards) {
      const st = cardState.get(el);
      if (!st) continue;
      el.style.setProperty("--card-p", st.currentP.toFixed(4));
    }

    // Staggered rows inside glass cards scrub
    for (const el of visibleRows) {
      const st = rowState.get(el);
      if (!st) continue;
      el.style.setProperty("--row-p", st.currentP.toFixed(4));
    }

    // Giant levitating footer wordmark + footer monogram scroll rotation
    if (footerEl && footerVisible) {
      const vw = window.innerWidth || 1280;
      const mobileScale = vw < 640 ? 0.62 : 1;
      footerEl.style.setProperty("--footer-levitate-p", currentFooterP.toFixed(4));

      for (const g of footerGlyphs) {
        if (reducedMotion) {
          // Gentle <10px scrubbed lift, zero rotation, still visibly alive!
          const gentleY = clamp(g.y * 0.22, -9.5, 0) * currentFooterP;
          g.el.style.setProperty("--glyph-y", `${gentleY.toFixed(2)}px`);
          g.el.style.setProperty("--glyph-rot", "0deg");
        } else {
          const yVal = g.y * mobileScale * currentFooterP;
          const rotVal = g.rot * mobileScale * currentFooterP;
          g.el.style.setProperty("--glyph-y", `${yVal.toFixed(2)}px`);
          g.el.style.setProperty("--glyph-rot", `${rotVal.toFixed(2)}deg`);
        }
      }

      if (footerWordmarkEl) {
        footerWordmarkEl.classList.toggle("is-levitating", !reducedMotion && currentFooterP > 0.65);
      }

      if (footerMonogramEl) {
        const rot = reducedMotion ? 0 : (currentFooterP - 0.5) * 22;
        footerMonogramEl.style.setProperty("--footer-mark-rot", `${rot.toFixed(2)}deg`);
      }
    } else if (footerWordmarkEl) {
      footerWordmarkEl.classList.remove("is-levitating");
    }

    syncHeaderTone();
  };

  /* ------------------------------------------------------------------------
     7. 60fps Self-Stopping Damped Follower Loop (~0.11 follow rate, 0% Idle CPU)
     ------------------------------------------------------------------------ */
  const tick = (now) => {
    rafId = 0;
    const dt = lastFrameTime ? Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000)) : 1 / 60;
    lastFrameTime = now;

    // Smooth silky damped follower (~12 rad/s -> responsive yet buttery in both directions)
    const alpha = 1 - Math.exp(-12 * dt);
    const fastAlpha = 1 - Math.exp(-15 * dt);

    currentPageProgress += (targetPageProgress - currentPageProgress) * fastAlpha;
    currentGalleryEnter += (targetGalleryEnter - currentGalleryEnter) * alpha;
    currentGalleryProgress += (targetGalleryProgress - currentGalleryProgress) * fastAlpha;
    currentFooterP += (targetFooterP - currentFooterP) * alpha;

    let maxDelta = Math.max(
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

    if (maxDelta < 0.0008) {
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
      applyVisualState();
      lastFrameTime = 0;
      return;
    }

    applyVisualState();
    rafId = window.requestAnimationFrame(tick);
  };

  const ensureLoop = () => {
    if (!rafId) {
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const snapAllImmediate = () => {
    computeTargets();
    currentPageProgress = targetPageProgress;
    currentGalleryEnter = targetGalleryEnter;
    currentGalleryProgress = targetGalleryProgress;
    currentFooterP = targetFooterP;
    for (const st of headingState.values()) st.currentP = st.targetP;
    for (const st of cardState.values()) st.currentP = st.targetP;
    for (const st of rowState.values()) st.currentP = st.targetP;
    applyVisualState();
  };

  /* ------------------------------------------------------------------------
     8. Mobile / Touch-Swipe Rail Sync & Slide Navigation (Both Modes)
     ------------------------------------------------------------------------ */
  const syncMobileRailFromScroll = () => {
    if (!rail || isStickyGallery) return;
    const slides = getSlides();
    if (slides.length === 0) return;

    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const rawLeft = rail.scrollLeft;
    const progress = maxScroll > 0 ? clamp01(Math.abs(rawLeft) / maxScroll) : 0;

    if (projectsSection) {
      projectsSection.style.setProperty("--gallery-progress", progress.toFixed(4));
    }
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
    const slides = getSlides();
    if (slides.length === 0) return;
    const targetIdx = clamp(index, 0, slides.length - 1);
    updateRailUi(targetIdx, { announce });

    if (isStickyGallery && projectsSection) {
      measureGallery();
      const targetX = slideTargetX[targetIdx] ?? 0;
      const frac = galleryMaxX > 0 ? clamp01(targetX / galleryMaxX) : 0;
      const sectionTop = projectsSection.getBoundingClientRect().top + (window.scrollY || 0);
      const targetY = Math.max(0, Math.round(sectionTop - getHeaderHeight() + frac * galleryScrollable));

      programmaticTarget = targetIdx;
      window.clearTimeout(programmaticSettleTimer);
      programmaticSettleTimer = window.setTimeout(() => {
        programmaticTarget = null;
      }, 1100);

      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? "instant" : "smooth",
      });
      return;
    }

    if (scrollToSection && projectsSection) {
      const top = projectsSection.getBoundingClientRect().top + (window.scrollY || 0) - getHeaderHeight() - 8;
      window.scrollTo({
        top: Math.max(0, Math.round(top)),
        behavior: reducedMotion ? "instant" : "smooth",
      });
    }

    const slide = slides[targetIdx];
    if (rail && slide) {
      const railRect = rail.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const delta = isRtlDoc() ? slideRect.right - railRect.right : slideRect.left - railRect.left;
      rail.scrollTo({
        left: rail.scrollLeft + delta,
        behavior: reducedMotion ? "instant" : "smooth",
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
          // Ignore synthetic pointer events
        }
      }
    });

    rail.addEventListener("pointermove", (event) => {
      if (!dragActive || !isStickyGallery) return;
      const dx = event.clientX - dragStartX;
      if (Math.abs(dx) > 4) dragMoved = true;
      const dirSign = isRtlDoc() ? -1 : 1;
      const deltaY = -dx * dirSign * 1.15;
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
        navigateToSlide(getSlides().length - 1, { announce: true });
      }
    });

    rail.addEventListener("focusin", (event) => {
      if (!isStickyGallery) return;
      const slide = event.target?.closest?.(".case-slide");
      if (!slide) return;
      const idx = getSlides().indexOf(slide);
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
      if (reducedMotion) return;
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
      if (reducedMotion) {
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
     11. Global Passive Scroll / Resize / Reduced-Motion Listeners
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
      snapAllImmediate();
    }, 60);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", () => {
        reducedMotion = prefersReducedMotion();
        rootEl.classList.toggle("is-reduced-motion", reducedMotion);
        measureGallery();
        snapAllImmediate();
      });
    }
  }

  const controller = {
    goToSlide: navigateToSlide,
    getActiveSlide: () => activeSlideIndex,
    getInkSweep: () => 0,
    refreshHeaderTone: syncHeaderTone,
    observeReveals,
    prepareScrubHeadings,
    renderFooterWordmark,
    refreshRail: () => {
      measureGallery();
      updateRailUi(activeSlideIndex, { announce: false });
      window.requestAnimationFrame(() => {
        measureGallery();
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
      snapAllImmediate();
    });
  }

  return controller;
}
