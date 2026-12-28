/**
 * Editorial Scroll Storytelling, Contrast-Adaptive Header, Horizontal Rail & Accordion Controller
 * - Zero wheel/touch scroll-jacking: strictly passive IntersectionObserver + passive rAF scroll listeners.
 * - Full prefers-reduced-motion: reduce parity (locks --reveal & --window-progress to 1).
 * - RTL-safe horizontal rail scroll math (absolute target scrollTo + programmatic lock immune to snap/mid-flight drift).
 */

const ARROW_LEFT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="icon-directional"><path d="M16.5 10H4.25M8.75 5.5L4.25 10L8.75 14.5"/></svg>`;

export const CHEVRON_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5.5 7.75L10 12.25L14.5 7.75"/></svg>`;

let activeRailController = null;

function clamp01(value) {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function prefersReducedMotion() {
  return Boolean(
    typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Programmatically navigate to a Selected Work slide (0..2), optionally
 * scrolling smoothly to the #projects section first.
 */
export function goToSlide(index, options = {}) {
  if (activeRailController) {
    activeRailController.goToSlide(index, options);
  }
}

/**
 * Accessible hairline accordion wiring for Band 5 (#projects-grid) rows.
 */
export function wireAccordion(container, { expandedIds, onToggle } = {}) {
  if (!container) return;
  container.querySelectorAll(".accordion-trigger[aria-controls]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const rowId = trigger.getAttribute("data-accordion-id") || panelId;
      const nextExpanded = trigger.getAttribute("aria-expanded") !== "true";
      trigger.setAttribute("aria-expanded", String(nextExpanded));
      panel.hidden = !nextExpanded;
      if (expandedIds) {
        if (nextExpanded) expandedIds.add(rowId);
        else expandedIds.delete(rowId);
      }
      if (typeof onToggle === "function") {
        onToggle(rowId, nextExpanded, trigger);
      }
    });
  });
}

/**
 * Initialize all editorial scroll storytelling behaviors:
 * 1. Contrast-adaptive header tone (data-header-tone="light" | "dark")
 * 2. Passive rAF-throttled CSS custom property progress (--reveal, --window-progress)
 * 3. Native scroll-snap horizontal case-study rail (#case-studies) with prev/next/tabs & RTL keyboard nav
 */
export function initStory({ uiIcons = {}, onSlideChange } = {}) {
  const header = document.querySelector(".site-header");
  const toneSections = Array.from(document.querySelectorAll("[data-nav-tone]"));
  const positioningEl = document.getElementById("positioning");
  const windowStageEl = document.querySelector(".window-stage");

  /* ------------------------------------------------------------------------
     1. Contrast-Adaptive Header Tone (Passive Observer + Probe)
     ------------------------------------------------------------------------ */
  let lastHeaderTone = header?.dataset.headerTone || "light";

  const syncHeaderTone = () => {
    if (!header) return;
    if (document.documentElement.dataset.theme === "dark") {
      if (lastHeaderTone !== "dark") {
        header.dataset.headerTone = "dark";
        lastHeaderTone = "dark";
      }
      return;
    }

    const headerHeight = header.getBoundingClientRect().height || 56;
    const probeY = Math.min(headerHeight * 0.5, 28);
    let nextTone = "light";

    for (const section of toneSections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        nextTone = section.dataset.navTone === "dark" ? "dark" : "light";
        break;
      }
    }

    if (nextTone !== lastHeaderTone) {
      header.dataset.headerTone = nextTone;
      lastHeaderTone = nextTone;
    }
  };

  if (header && toneSections.length > 0 && typeof IntersectionObserver === "function") {
    const toneObserver = new IntersectionObserver(
      () => {
        syncHeaderTone();
      },
      {
        rootMargin: "0px 0px -88% 0px",
        threshold: [0, 0.01, 0.25, 0.5, 1],
      }
    );
    toneSections.forEach((sec) => toneObserver.observe(sec));
  }

  window.addEventListener("portfolio:themechange", syncHeaderTone);

  /* ------------------------------------------------------------------------
     2. Passive rAF Scroll Progress (--reveal on #positioning, --window-progress on .window-stage)
     - Guarantees full unclipped legibility at top of page (scrollY <= 4),
       mid-scroll, and under prefers-reduced-motion: reduce.
     ------------------------------------------------------------------------ */
  let lastRevealStr = "";
  let lastWindowStr = "";
  let rafId = 0;

  const applyProgress = () => {
    rafId = 0;
    syncHeaderTone();

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const staticFull = prefersReducedMotion() || scrollY <= 4;
    const vh = window.innerHeight || 800;

    if (positioningEl) {
      // Completes full reveal as soon as Band 2 text enters the viewport,
      // preventing any clip-path text slicing at scrollY=0 or mid-scroll.
      const reveal = staticFull
        ? 1
        : clamp01((vh * 1.05 - positioningEl.getBoundingClientRect().top) / (vh * 0.25));
      const str = reveal.toFixed(4);
      if (str !== lastRevealStr) {
        positioningEl.style.setProperty("--reveal", str);
        lastRevealStr = str;
      }
    }

    if (windowStageEl) {
      const progress = staticFull
        ? 1
        : clamp01((vh * 0.98 - windowStageEl.getBoundingClientRect().top) / (vh * 0.62));
      const str = progress.toFixed(4);
      if (str !== lastWindowStr) {
        windowStageEl.style.setProperty("--window-progress", str);
        lastWindowStr = str;
      }
    }
  };

  const scheduleProgress = () => {
    if (rafId) return;
    rafId = window.requestAnimationFrame(applyProgress);
  };

  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress, { passive: true });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", () => {
        lastRevealStr = "";
        lastWindowStr = "";
        applyProgress();
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Horizontal Selected Works Rail (#case-studies)
     ------------------------------------------------------------------------ */
  const projectsSection = document.getElementById("projects");
  const rail = document.getElementById("case-studies");
  const tabList = document.getElementById("rail-tabs");
  const prevBtn = document.getElementById("rail-prev");
  const nextBtn = document.getElementById("rail-next");
  const counterEl = document.getElementById("rail-counter");

  if (prevBtn) {
    prevBtn.innerHTML = ARROW_LEFT_SVG;
  }
  if (nextBtn && uiIcons.arrowRight) {
    nextBtn.innerHTML = uiIcons.arrowRight;
  }

  let activeSlideIndex = 0;
  let scrollSyncTimer = 0;
  let programmaticTarget = null;
  let programmaticSettleTimer = 0;

  const getSlides = () => (rail ? Array.from(rail.querySelectorAll(".case-slide")) : []);
  const getTabs = () => (tabList ? Array.from(tabList.querySelectorAll(".rail-tab")) : []);

  const updateRailUi = (index, { announce = false } = {}) => {
    const slides = getSlides();
    const tabs = getTabs();
    const count = slides.length || tabs.length || 3;
    const clamped = Math.max(0, Math.min(count - 1, index));
    const changed = clamped !== activeSlideIndex;
    activeSlideIndex = clamped;

    tabs.forEach((tab, idx) => {
      const isSelected = idx === clamped;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
      tab.setAttribute("tabindex", isSelected ? "0" : "-1");
    });

    if (counterEl) {
      const cur = String(clamped + 1).padStart(2, "0");
      const tot = String(count).padStart(2, "0");
      counterEl.textContent = `${cur} / ${tot}`;
    }

    if (prevBtn) prevBtn.disabled = clamped <= 0;
    if (nextBtn) nextBtn.disabled = clamped >= count - 1;

    if (announce && changed && typeof onSlideChange === "function") {
      onSlideChange(clamped, count);
    }
  };

  const getSlideOffsetDelta = (slide) => {
    if (!rail || !slide) return 0;
    return slide.getBoundingClientRect().left - rail.getBoundingClientRect().left;
  };

  const scrollRailToSlide = (index, { instant = false, scrollToSection = false, announce = false } = {}) => {
    const slides = getSlides();
    if (!rail || slides.length === 0) return;

    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    const targetSlide = slides[clamped];
    updateRailUi(clamped, { announce });

    const useInstant = instant || prefersReducedMotion();
    const behavior = useInstant ? "instant" : "smooth";

    if (scrollToSection && projectsSection) {
      projectsSection.scrollIntoView({ behavior, block: "start" });
    }

    window.clearTimeout(scrollSyncTimer);
    window.clearTimeout(programmaticSettleTimer);

    if (targetSlide) {
      const deltaX = getSlideOffsetDelta(targetSlide);
      if (Math.abs(deltaX) > 1) {
        programmaticTarget = clamped;
        const targetScrollLeft = Math.round(rail.scrollLeft + deltaX);
        if (typeof rail.scrollTo === "function") {
          rail.scrollTo({ left: targetScrollLeft, behavior });
        } else {
          rail.scrollLeft = targetScrollLeft;
        }

        programmaticSettleTimer = window.setTimeout(
          () => {
            if (programmaticTarget === clamped) {
              const residual = getSlideOffsetDelta(targetSlide);
              if (Math.abs(residual) > 2) {
                const snapLeft = Math.round(rail.scrollLeft + residual);
                if (typeof rail.scrollTo === "function") {
                  rail.scrollTo({ left: snapLeft, behavior: "instant" });
                } else {
                  rail.scrollLeft = snapLeft;
                }
              }
              updateRailUi(clamped, { announce: false });
              programmaticTarget = null;
            }
          },
          useInstant ? 60 : 620
        );
      } else {
        programmaticTarget = null;
      }
    }
  };

  const detectNearestSlide = () => {
    const slides = getSlides();
    if (!rail || slides.length === 0) return activeSlideIndex;
    const railRect = rail.getBoundingClientRect();
    const railCenter = railRect.left + railRect.width / 2;
    let bestIdx = activeSlideIndex;
    let bestDist = Number.POSITIVE_INFINITY;

    slides.forEach((slide, idx) => {
      const rect = slide.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const dist = Math.abs(slideCenter - railCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    return bestIdx;
  };

  const syncFromScroll = () => {
    if (programmaticTarget !== null) return;
    const nearest = detectNearestSlide();
    if (nearest !== activeSlideIndex) {
      updateRailUi(nearest, { announce: false });
    }
  };

  if (rail) {
    rail.addEventListener(
      "scroll",
      () => {
        if (programmaticTarget !== null) return;
        window.clearTimeout(scrollSyncTimer);
        scrollSyncTimer = window.setTimeout(syncFromScroll, 110);
      },
      { passive: true }
    );

    if ("onscrollend" in window) {
      rail.addEventListener(
        "scrollend",
        () => {
          if (programmaticTarget !== null) {
            const targetSlide = getSlides()[programmaticTarget];
            if (targetSlide && Math.abs(getSlideOffsetDelta(targetSlide)) <= 3) {
              window.clearTimeout(programmaticSettleTimer);
              programmaticTarget = null;
            }
            return;
          }
          syncFromScroll();
        },
        { passive: true }
      );
    }

    rail.addEventListener("keydown", (event) => {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const isRtl = document.documentElement.dir === "rtl";
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollRailToSlide(isRtl ? activeSlideIndex - 1 : activeSlideIndex + 1, { announce: true });
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollRailToSlide(isRtl ? activeSlideIndex + 1 : activeSlideIndex - 1, { announce: true });
      } else if (event.key === "Home") {
        event.preventDefault();
        scrollRailToSlide(0, { announce: true });
      } else if (event.key === "End") {
        event.preventDefault();
        scrollRailToSlide(getSlides().length - 1, { announce: true });
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      scrollRailToSlide(activeSlideIndex - 1, { announce: true });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      scrollRailToSlide(activeSlideIndex + 1, { announce: true });
    });
  }

  if (tabList) {
    tabList.addEventListener("click", (event) => {
      const tab = event.target.closest(".rail-tab[data-rail-target]");
      if (!tab) return;
      const idx = Number.parseInt(tab.getAttribute("data-rail-target") || "0", 10);
      if (!Number.isNaN(idx)) {
        scrollRailToSlide(idx, { announce: true });
      }
    });

    tabList.addEventListener("keydown", (event) => {
      const tabs = getTabs();
      const currentIdx = tabs.indexOf(document.activeElement);
      if (currentIdx === -1) return;

      const isRtl = document.documentElement.dir === "rtl";
      let nextIdx = null;
      if (event.key === "ArrowRight") {
        nextIdx = isRtl
          ? (currentIdx - 1 + tabs.length) % tabs.length
          : (currentIdx + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIdx = isRtl
          ? (currentIdx + 1) % tabs.length
          : (currentIdx - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIdx = 0;
      } else if (event.key === "End") {
        nextIdx = tabs.length - 1;
      }

      if (nextIdx !== null) {
        event.preventDefault();
        tabs[nextIdx].focus();
        scrollRailToSlide(nextIdx, { announce: true });
      }
    });
  }

  const controller = {
    goToSlide: scrollRailToSlide,
    getActiveSlide: () => activeSlideIndex,
    refreshHeaderTone: syncHeaderTone,
    refreshRail: () => {
      updateRailUi(activeSlideIndex, { announce: false });
      window.requestAnimationFrame(() => {
        scrollRailToSlide(activeSlideIndex, { instant: true, scrollToSection: false });
      });
    },
    updateProgress: applyProgress,
  };

  activeRailController = controller;
  updateRailUi(0, { announce: false });
  applyProgress();

  return controller;
}
