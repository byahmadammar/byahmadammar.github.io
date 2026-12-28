/**
 * Kinetic Scroll Storytelling, Organic Ink Curtain, Scroll/Swipe Horizontal Gallery & Smooth Accordion Engine
 * - Strictly passive scroll/resize + IntersectionObserver (zero wheel/touch scroll-jacking).
 * - Frame-rate independent exponential damping (60fps silk, 0% idle CPU once settled).
 * - Desktop sticky scroll-scrubbed horizontal Selected Works gallery with pointer drag-to-swipe & image parallax.
 * - Mobile native touch-swipe horizontal gallery with next-card peek & live progress sync.
 * - Full LTR + Arabic RTL mirroring via --dir-sign and full prefers-reduced-motion: reduce static parity.
 */

const ARROW_LEFT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="icon-directional"><path d="M16.5 10H4.25M8.75 5.5L4.25 10L8.75 14.5"/></svg>`;

export const CHEVRON_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5.5 7.75L10 12.25L14.5 7.75"/></svg>`;

let activeStoryController = null;

function clamp(value, min, max) {
  if (value <= min) return min;
  if (value >= max) return max;
  return value;
}

function clamp01(value) {
  return clamp(value, 0, 1);
}

function easeInOutCubic(t) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutCubic(t) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function segment(value, start, end) {
  if (end <= start) return value >= end ? 1 : 0;
  return clamp01((value - start) / (end - start));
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

/**
 * Programmatically navigate to a Selected Work slide (0..N-1), optionally
 * scrolling smoothly to the exact runway position inside #projects.
 */
export function goToSlide(index, options = {}) {
  if (activeStoryController) {
    activeStoryController.goToSlide(index, options);
  }
}

/**
 * Accessible smooth CSS-Grid accordion wiring for #projects-grid rows.
 * Uses aria-hidden + inert (instead of abrupt [hidden]) so grid-template-rows transitions smoothly.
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
      panel.classList.toggle("is-open", nextExpanded);
      panel.setAttribute("aria-hidden", String(!nextExpanded));
      panel.inert = !nextExpanded;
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
 * Initialize all kinetic scroll storytelling, ink-curtain transitions,
 * scroll/swipe Selected Works gallery, header tone adaptation, and progressive reveals.
 */
export function initStory({ uiIcons = {}, onSlideChange } = {}) {
  const rootEl = document.documentElement;
  const header = document.querySelector(".site-header");
  const mastheadEl = document.getElementById("masthead") || document.querySelector(".masthead");
  const toneSections = Array.from(document.querySelectorAll("[data-nav-tone]"));
  const positioningEl = document.getElementById("positioning");
  const inkStageEl = document.getElementById("ink-sticky-stage");
  const manifestoLayer = document.getElementById("ink-manifesto-layer");

  const projectsSection = document.getElementById("projects");
  const galleryStageEl = document.getElementById("gallery-sticky-stage");
  const rail = document.getElementById("case-studies");
  const track = document.getElementById("gallery-track");
  const tabList = document.getElementById("rail-tabs");
  const prevBtn = document.getElementById("rail-prev");
  const nextBtn = document.getElementById("rail-next");
  const counterEl = document.getElementById("rail-counter");

  if (prevBtn) prevBtn.innerHTML = ARROW_LEFT_SVG;
  if (nextBtn && uiIcons.arrowRight) nextBtn.innerHTML = uiIcons.arrowRight;

  let motionEnabled = !prefersReducedMotion();
  rootEl.classList.toggle("has-motion", motionEnabled);

  /* ------------------------------------------------------------------------
     State & Damped Physics Channels
     ------------------------------------------------------------------------ */
  let lastHeaderTone = header?.dataset.headerTone || "light";
  let currentInkSweep = 0.5;

  let targetPageProgress = 0;
  let currentPageProgress = 0;

  let targetHeroExit = 0;
  let currentHeroExit = 0;

  let targetInkApproach = 0;
  let currentInkApproach = 0;
  let targetInkProgress = 0;
  let currentInkProgress = 0;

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

  // Scroll velocity & IntersectionObserver-gated kinetic ribbons + playful footer
  let lastScrollY = window.scrollY || window.pageYOffset || 0;
  let lastScrollTime = 0;
  let targetScrollVel = 0;
  let currentScrollVel = 0;

  const ribbonEls = Array.from(document.querySelectorAll(".kinetic-ribbon"));
  const visibleRibbons = new Set();
  const ribbonState = new Map(
    ribbonEls.map((el) => [el, { targetX: 0, currentX: 0, targetAlt: 0, currentAlt: 0 }])
  );

  const footerEl = document.querySelector(".site-footer");
  const footerMonogramEl = document.getElementById("footer-monogram");
  const footerRocketEl = document.getElementById("footer-rocket");
  let footerVisible = false;
  let targetFooterRot = 0;
  let currentFooterRot = 0;

  let rafId = 0;
  let lastFrameTime = 0;

  if (typeof IntersectionObserver === "function") {
    if (ribbonEls.length > 0) {
      const ribbonObserver = new IntersectionObserver(
        (entries) => {
          let entered = false;
          for (const entry of entries) {
            if (entry.isIntersecting) {
              visibleRibbons.add(entry.target);
              entered = true;
            } else {
              visibleRibbons.delete(entry.target);
            }
          }
          if (entered && motionEnabled) {
            computeTargets();
            ensureLoop();
          }
        },
        { rootMargin: "220px 0px", threshold: 0 }
      );
      ribbonEls.forEach((el) => ribbonObserver.observe(el));
    }

    if (footerEl) {
      const footerObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            footerVisible = entry.isIntersecting;
            footerEl.classList.toggle("is-footer-visible", footerVisible);
            if (footerVisible && motionEnabled) {
              computeTargets();
              ensureLoop();
            }
          }
        },
        { rootMargin: "140px 0px", threshold: 0 }
      );
      footerObserver.observe(footerEl);
    }
  }

  const getSlides = () => (track ? Array.from(track.querySelectorAll(".case-slide")) : []);
  const getTabs = () => (tabList ? Array.from(tabList.querySelectorAll(".rail-tab")) : []);
  const getHeaderHeight = () => (header ? header.getBoundingClientRect().height || 56 : 56);

  /* ------------------------------------------------------------------------
     1. Contrast-Adaptive Header Tone (Syncs Live with Ink Curtain Sweep!)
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
      const rect = section.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        const mode = section.dataset.navTone;
        if (mode === "dynamic") {
          nextTone = motionEnabled ? (currentInkSweep >= 0.72 ? "blue" : "light") : "light";
        } else if (mode === "blue") {
          nextTone = "blue";
        } else {
          nextTone = mode === "dark" ? "dark" : "light";
        }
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
     2. Gallery UI Sync (Tabs, Counter, Prev/Next, Progress Hairline)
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
      if (changed && motionEnabled) {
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
    if (!projectsSection || !galleryStageEl || !track) return;
    const slides = getSlides();
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const headerH = getHeaderHeight();

    const shouldStick = motionEnabled && vw >= 960 && vh >= 680 && slides.length >= 2;
    isStickyGallery = shouldStick;
    projectsSection.classList.toggle("is-sticky-gallery", shouldStick);

    if (!shouldStick) {
      projectsSection.style.removeProperty("--gallery-runway-h");
      projectsSection.style.removeProperty("--gallery-slide-max-h");
      projectsSection.style.setProperty("--track-x", "0px");
      galleryMaxX = 0;
      galleryScrollable = 1;
      slideTargetX = slides.map(() => 0);
      slides.forEach((slide) => {
        slide.style.setProperty("--slide-offset", "0");
        slide.style.setProperty("--slide-abs", "0");
      });
      syncMobileRailProgress();
      return;
    }

    const stageW = galleryStageEl.clientWidth || vw;
    const stageH = Math.max(560, vh - headerH);
    const chromeEl = projectsSection.querySelector(".gallery-chrome");
    const chromeH = chromeEl ? Math.ceil(chromeEl.getBoundingClientRect().height) : 108;
    const stageStyle = window.getComputedStyle(galleryStageEl);
    const padTop = Number.parseFloat(stageStyle.paddingTop || "14") || 14;
    const padBottom = Number.parseFloat(stageStyle.paddingBottom || "14") || 14;
    const stageGap = Number.parseFloat(stageStyle.rowGap || stageStyle.gap || "12") || 12;
    const availSlideH = Math.max(360, Math.floor(stageH - chromeH - padTop - padBottom - stageGap - 8));
    projectsSection.style.setProperty("--gallery-slide-max-h", `${availSlideH}px`);

    const totalTrackW = track.scrollWidth;
    galleryMaxX = Math.max(0, totalTrackW - stageW);

    const trackStyle = window.getComputedStyle(track);
    const gap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap || "32") || 32;
    const slideW = slides[0]?.offsetWidth || Math.min(1080, vw * 0.82);
    const step = slideW + gap;

    slideTargetX = slides.map((_, idx) => {
      if (idx === 0) return 0;
      if (idx === slides.length - 1) return galleryMaxX;
      return clamp(idx * step, 0, galleryMaxX);
    });

    // Natural ~0.92:1 vertical scroll to horizontal glide travel distance
    galleryScrollable = Math.max(420, Math.round(galleryMaxX * 0.92));
    const runwayH = Math.round(stageH + galleryScrollable);
    projectsSection.style.setProperty("--gallery-runway-h", `${runwayH}px`);
  };

  /* ------------------------------------------------------------------------
     4. Compute Target Scroll Progress Channels (Passive Read Phase)
     ------------------------------------------------------------------------ */
  const computeTargets = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const nowTs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const vh = window.innerHeight || 800;
    const headerH = getHeaderHeight();
    const docScrollable = Math.max(1, document.documentElement.scrollHeight - vh);

    if (lastScrollTime > 0 && motionEnabled) {
      const dtMs = Math.max(8, nowTs - lastScrollTime);
      const rawVel = ((scrollY - lastScrollY) / dtMs) * 16;
      targetScrollVel = clamp(rawVel / 32, -1, 1);
    } else {
      targetScrollVel = 0;
    }
    lastScrollY = scrollY;
    lastScrollTime = nowTs;

    targetPageProgress = clamp01(scrollY / docScrollable);

    if (mastheadEl && motionEnabled) {
      const mastheadH = mastheadEl.offsetHeight || vh * 0.7;
      targetHeroExit = clamp01(scrollY / Math.max(260, mastheadH * 0.88));
    } else {
      targetHeroExit = 0;
    }

    if (positioningEl && inkStageEl && motionEnabled) {
      const rect = positioningEl.getBoundingClientRect();
      const stageH = inkStageEl.offsetHeight || Math.max(480, vh - headerH);
      const scrollable = Math.max(1, rect.height - stageH);
      // Gate teaser wave until real scrolling begins (prevents stray ink corner at scrollY = 0)
      const scrollGate = clamp01((scrollY - 8) / 72);
      // Pre-sticky approach as Band 2 rises into viewport (0..1)
      targetInkApproach = clamp01((vh - rect.top) / Math.max(1, vh - headerH)) * scrollGate;
      // Pinned runway progress (0..1)
      targetInkProgress = clamp01((headerH - rect.top) / scrollable);
    } else {
      targetInkApproach = 1;
      targetInkProgress = 0.5;
    }

    if (projectsSection && galleryStageEl && isStickyGallery) {
      const rect = projectsSection.getBoundingClientRect();
      const stageH = galleryStageEl.offsetHeight || Math.max(560, vh - headerH);
      const scrollable = Math.max(1, rect.height - stageH);
      galleryScrollable = scrollable;
      targetGalleryProgress = clamp01((headerH - rect.top) / scrollable);
    }

    // IntersectionObserver-gated kinetic typography drift ribbons
    if (motionEnabled && visibleRibbons.size > 0) {
      for (const el of visibleRibbons) {
        const st = ribbonState.get(el);
        if (!st) continue;
        const rect = el.getBoundingClientRect();
        const progress = clamp01((vh - rect.top) / Math.max(1, vh + rect.height)) - 0.5;
        st.targetX = progress * 320;
        st.targetAlt = progress * 260;
      }
    }

    // IntersectionObserver-gated footer monogram scroll rotation
    if (motionEnabled && footerVisible && footerEl && footerMonogramEl) {
      const rect = footerEl.getBoundingClientRect();
      const fp = clamp01((vh - rect.top) / Math.max(1, rect.height + vh * 0.35));
      targetFooterRot = (fp - 0.5) * 28;
    } else {
      targetFooterRot = 0;
    }
  };

  /* ------------------------------------------------------------------------
     5. Apply Interpolated State to GPU CSS Custom Properties (Write Phase)
     ------------------------------------------------------------------------ */
  const applyVisualState = () => {
    if (header) {
      header.style.setProperty("--page-progress", currentPageProgress.toFixed(4));
    }

    if (!motionEnabled) {
      currentInkSweep = 0.5;
      for (const el of ribbonEls) {
        el.style.setProperty("--drift-x", "0px");
        el.style.setProperty("--drift-x-alt", "0px");
        el.style.setProperty("--scroll-vel", "0");
      }
      if (footerMonogramEl) {
        footerMonogramEl.style.setProperty("--footer-mark-rot", "0deg");
      }
      syncHeaderTone();
      return;
    }

    if (mastheadEl) {
      mastheadEl.style.setProperty("--hero-exit", currentHeroExit.toFixed(4));
    }

    if (positioningEl) {
      const approach = currentInkApproach;
      const p = currentInkProgress;

      // Sweep choreography:
      // - Approach (entering viewport): subtle teaser edge 0 -> 0.14
      // - Phase 1 (p 0.00 -> 0.34): organic brush-wave sweeps 0.14 -> 0.50 (50/50 split)
      // - Phase 2 (p 0.34 -> 0.62): balanced 50/50 hold with opposing vertical parallax
      // - Phase 3 (p 0.62 -> 0.88): electric-blue curtain floods 0.50 -> 1.00 & manifesto rises
      let sweep;
      let waveAmp;
      if (p <= 0.0001) {
        sweep = easeOutCubic(approach) * 0.14;
        waveAmp = Math.min(0.85, approach * 0.9);
      } else if (p < 0.34) {
        const t = segment(p, 0, 0.34);
        sweep = 0.14 + easeInOutCubic(t) * 0.36;
        waveAmp = Math.sin(t * Math.PI) * 0.95;
      } else if (p < 0.62) {
        sweep = 0.5;
        waveAmp = 0;
      } else if (p < 0.88) {
        const t = segment(p, 0.62, 0.88);
        sweep = 0.5 + easeInOutCubic(t) * 0.5;
        waveAmp = Math.sin(t * Math.PI) * 1.0;
      } else {
        sweep = 1;
        waveAmp = 0;
      }

      // Add buoyant scroll-velocity energy to the leading organic wave while sweeping
      if (waveAmp > 0.02) {
        waveAmp = Math.min(1.24, waveAmp + Math.abs(currentScrollVel) * 0.22);
      }

      currentInkSweep = sweep;

      // Contrast-safe text choreography (zero light text on dark or dark text on light!)
      const lightEnter = easeOutCubic(segment(approach, 0.18, 0.72));
      const lightExit = 1 - easeOutCubic(segment(p, 0.56, 0.67));
      const splitLightOpacity = lightEnter * lightExit;

      const darkEnter = easeOutCubic(segment(sweep, 0.34, 0.49));
      const darkExit = 1 - easeOutCubic(segment(p, 0.64, 0.77));
      const splitDarkOpacity = darkEnter * darkExit;

      const splitOverallOpacity = 1 - easeOutCubic(segment(p, 0.66, 0.79));
      const seamEnter = easeOutCubic(segment(p, 0.2, 0.38));
      const seamExit = 1 - easeOutCubic(segment(p, 0.6, 0.72));
      const seamScale = seamEnter * seamExit;

      // Poised opposing parallax drift across the split hold zone
      const splitLightY = (1 - lightEnter) * 18 - segment(p, 0.28, 0.72) * 10;
      const splitDarkY = (1 - darkEnter) * 22 + (segment(p, 0.34, 0.62) * 10) - segment(p, 0.62, 0.78) * 20;

      // Manifesto emerges cleanly ONLY once curtain covers >= 76% of the stage
      const manifestoT = easeOutCubic(segment(p, 0.76, 0.95));
      const manifestoY = (1 - manifestoT) * 34;

      positioningEl.style.setProperty("--ink-p", p.toFixed(4));
      positioningEl.style.setProperty("--ink-sweep", sweep.toFixed(4));
      positioningEl.style.setProperty("--ink-wave-amp", waveAmp.toFixed(4));
      positioningEl.style.setProperty("--split-opacity", splitOverallOpacity.toFixed(4));
      positioningEl.style.setProperty("--split-light-opacity", splitLightOpacity.toFixed(4));
      positioningEl.style.setProperty("--split-dark-opacity", splitDarkOpacity.toFixed(4));
      positioningEl.style.setProperty("--split-seam-scale", seamScale.toFixed(4));
      positioningEl.style.setProperty("--split-light-y", `${splitLightY.toFixed(2)}px`);
      positioningEl.style.setProperty("--split-dark-y", `${splitDarkY.toFixed(2)}px`);
      positioningEl.style.setProperty("--manifesto-opacity", manifestoT.toFixed(4));
      positioningEl.style.setProperty("--manifesto-y", `${manifestoY.toFixed(2)}px`);

      if (manifestoLayer) {
        manifestoLayer.classList.toggle("is-active", manifestoT > 0.6);
      }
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

    if (visibleRibbons.size > 0) {
      for (const el of visibleRibbons) {
        const st = ribbonState.get(el);
        if (!st) continue;
        el.style.setProperty("--drift-x", `${st.currentX.toFixed(2)}px`);
        el.style.setProperty("--drift-x-alt", `${st.currentAlt.toFixed(2)}px`);
        el.style.setProperty("--scroll-vel", currentScrollVel.toFixed(4));
      }
    }

    if (footerVisible && footerMonogramEl) {
      const rot = currentFooterRot + currentScrollVel * 8;
      footerMonogramEl.style.setProperty("--footer-mark-rot", `${rot.toFixed(2)}deg`);
    }

    syncHeaderTone();
  };

  /* ------------------------------------------------------------------------
     6. 60fps Self-Stopping Damping Loop
     ------------------------------------------------------------------------ */
  const tick = (now) => {
    rafId = 0;
    const dt = lastFrameTime ? Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000)) : 1 / 60;
    lastFrameTime = now;

    // Smooth responsive damping (~14 rad/s feels silky yet instantaneous)
    const alpha = 1 - Math.exp(-14 * dt);
    const velDecay = Math.exp(-9 * dt);

    // Decay scroll velocity target back toward rest smoothly
    targetScrollVel *= velDecay;
    if (Math.abs(targetScrollVel) < 0.002) targetScrollVel = 0;
    currentScrollVel += (targetScrollVel - currentScrollVel) * alpha;

    currentPageProgress += (targetPageProgress - currentPageProgress) * alpha;
    currentHeroExit += (targetHeroExit - currentHeroExit) * alpha;
    currentInkApproach += (targetInkApproach - currentInkApproach) * alpha;
    currentInkProgress += (targetInkProgress - currentInkProgress) * alpha;
    currentGalleryProgress += (targetGalleryProgress - currentGalleryProgress) * alpha;
    currentFooterRot += (targetFooterRot - currentFooterRot) * alpha;

    let maxRibbonDelta = 0;
    if (visibleRibbons.size > 0) {
      const ribbonAlpha = 1 - Math.exp(-11 * dt);
      for (const el of visibleRibbons) {
        const st = ribbonState.get(el);
        if (!st) continue;
        st.currentX += (st.targetX - st.currentX) * ribbonAlpha;
        st.currentAlt += (st.targetAlt - st.currentAlt) * ribbonAlpha;
        maxRibbonDelta = Math.max(
          maxRibbonDelta,
          Math.abs(st.targetX - st.currentX) / 240,
          Math.abs(st.targetAlt - st.currentAlt) / 190
        );
      }
    }

    const maxDelta = Math.max(
      Math.abs(targetPageProgress - currentPageProgress),
      Math.abs(targetHeroExit - currentHeroExit),
      Math.abs(targetInkApproach - currentInkApproach),
      Math.abs(targetInkProgress - currentInkProgress),
      isStickyGallery ? Math.abs(targetGalleryProgress - currentGalleryProgress) : 0,
      Math.abs(currentScrollVel) * 0.25,
      footerVisible ? Math.abs(targetFooterRot - currentFooterRot) / 28 : 0,
      maxRibbonDelta
    );

    if (maxDelta < 0.0005) {
      currentPageProgress = targetPageProgress;
      currentHeroExit = targetHeroExit;
      currentInkApproach = targetInkApproach;
      currentInkProgress = targetInkProgress;
      currentGalleryProgress = targetGalleryProgress;
      currentScrollVel = 0;
      targetScrollVel = 0;
      currentFooterRot = targetFooterRot;
      for (const el of visibleRibbons) {
        const st = ribbonState.get(el);
        if (!st) continue;
        st.currentX = st.targetX;
        st.currentAlt = st.targetAlt;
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
    currentHeroExit = targetHeroExit;
    currentInkApproach = targetInkApproach;
    currentInkProgress = targetInkProgress;
    currentGalleryProgress = targetGalleryProgress;
    currentScrollVel = 0;
    targetScrollVel = 0;
    currentFooterRot = targetFooterRot;
    for (const el of visibleRibbons) {
      const st = ribbonState.get(el);
      if (!st) continue;
      st.currentX = st.targetX;
      st.currentAlt = st.targetAlt;
    }
    applyVisualState();
  };

  /* ------------------------------------------------------------------------
     7. Mobile / Touch-Swipe Rail Sync & Slide Navigation (Both Modes)
     ------------------------------------------------------------------------ */
  const getSlideOffsetDelta = (slide) => {
    if (!rail || !slide) return 0;
    const railRect = rail.getBoundingClientRect();
    const slideRect = slide.getBoundingClientRect();
    const pad = Number.parseFloat(window.getComputedStyle(track || rail).paddingInlineStart || "16") || 16;
    if (isRtlDoc()) {
      return slideRect.right - (railRect.right - pad);
    }
    return slideRect.left - (railRect.left + pad);
  };

  const detectNearestMobileSlide = () => {
    const slides = getSlides();
    if (!rail || slides.length === 0) return activeSlideIndex;
    const railRect = rail.getBoundingClientRect();
    const railCenter = railRect.left + railRect.width / 2;
    let bestIdx = activeSlideIndex;
    let bestDist = Number.POSITIVE_INFINITY;
    slides.forEach((slide, idx) => {
      const rect = slide.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(center - railCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  };

  function syncMobileRailProgress() {
    if (!rail || !projectsSection || isStickyGallery) return;
    const maxScroll = Math.max(1, rail.scrollWidth - rail.clientWidth);
    const ratio = clamp01(Math.abs(rail.scrollLeft) / maxScroll);
    projectsSection.style.setProperty("--gallery-progress", ratio.toFixed(4));
  }

  const navigateToSlide = (index, { instant = false, scrollToSection = false, announce = false } = {}) => {
    const slides = getSlides();
    if (!projectsSection || slides.length === 0) return;

    const clamped = clamp(index, 0, slides.length - 1);
    updateRailUi(clamped, { announce });

    const useInstant = instant || !motionEnabled;
    const behavior = useInstant ? "instant" : "smooth";

    if (isStickyGallery) {
      const headerH = getHeaderHeight();
      const runwayTop = projectsSection.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
      const frac = galleryMaxX > 0 ? clamp01((slideTargetX[clamped] || 0) / galleryMaxX) : 0;
      const targetY = Math.max(0, Math.round(runwayTop - headerH + frac * galleryScrollable));
      window.clearTimeout(programmaticSettleTimer);
      programmaticTarget = clamped;
      window.scrollTo({ top: targetY, behavior });
      if (useInstant) {
        snapAllImmediate();
        programmaticTarget = null;
      } else {
        programmaticSettleTimer = window.setTimeout(() => {
          programmaticTarget = null;
        }, 780);
      }
      return;
    }

    if (scrollToSection) {
      projectsSection.scrollIntoView({ behavior, block: "start" });
    }

    if (!rail) return;
    const targetSlide = slides[clamped];
    window.clearTimeout(mobileScrollTimer);
    window.clearTimeout(programmaticSettleTimer);

    if (targetSlide) {
      const deltaX = getSlideOffsetDelta(targetSlide);
      if (Math.abs(deltaX) > 2) {
        programmaticTarget = clamped;
        const targetScrollLeft = Math.round(rail.scrollLeft + deltaX);
        if (typeof rail.scrollTo === "function") {
          rail.scrollTo({ left: targetScrollLeft, behavior });
        } else {
          rail.scrollLeft = targetScrollLeft;
        }
        programmaticSettleTimer = window.setTimeout(
          () => {
            programmaticTarget = null;
            syncMobileRailProgress();
          },
          useInstant ? 50 : 540
        );
      } else {
        programmaticTarget = null;
        syncMobileRailProgress();
      }
    }
  };

  /* ------------------------------------------------------------------------
     8. Desktop Pointer Drag-to-Swipe on Sticky Horizontal Gallery
     ------------------------------------------------------------------------ */
  if (rail) {
    let dragging = false;
    let dragStartX = 0;
    let dragLastX = 0;
    let dragMoved = false;

    const isInteractiveTarget = (el) =>
      Boolean(el && el.closest("a, button, input, textarea, select, label, code, pre, [role='tab']"));

    rail.addEventListener("pointerdown", (event) => {
      if (!isStickyGallery || event.pointerType === "touch" || event.button !== 0) return;
      if (isInteractiveTarget(event.target)) return;
      programmaticTarget = null;
      dragging = true;
      dragMoved = false;
      dragStartX = event.clientX;
      dragLastX = event.clientX;
      rail.classList.add("is-dragging");
      if (typeof rail.setPointerCapture === "function") {
        try {
          rail.setPointerCapture(event.pointerId);
        } catch {
          // Ignore synthetic pointer events without active capture
        }
      }
    });

    rail.addEventListener("pointermove", (event) => {
      if (!dragging || !isStickyGallery) return;
      const dx = event.clientX - dragLastX;
      if (!dragMoved && Math.abs(event.clientX - dragStartX) > 6) {
        dragMoved = true;
      }
      if (dragMoved && Math.abs(dx) > 0) {
        const dirSign = isRtlDoc() ? -1 : 1;
        window.scrollBy({ top: -dx * dirSign * 1.15, behavior: "instant" });
        dragLastX = event.clientX;
      }
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      rail.classList.remove("is-dragging");
    };

    rail.addEventListener("pointerup", endDrag);
    rail.addEventListener("pointercancel", endDrag);

    // Mobile native touch-swipe scroll listener
    rail.addEventListener(
      "scroll",
      () => {
        if (isStickyGallery) return;
        syncMobileRailProgress();
        if (programmaticTarget !== null) return;
        window.clearTimeout(mobileScrollTimer);
        mobileScrollTimer = window.setTimeout(() => {
          const nearest = detectNearestMobileSlide();
          if (nearest !== activeSlideIndex) {
            updateRailUi(nearest, { announce: false });
          }
        }, 90);
      },
      { passive: true }
    );

    // Keyboard arrow support on gallery region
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

    // Bring focused slide cleanly into view during keyboard Tab traversal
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
     9. Bidirectional Springy Viewport Reveals (Enter AND Exit Choreography)
     ------------------------------------------------------------------------ */
  let revealObserver = null;
  if (typeof IntersectionObserver === "function") {
    revealObserver = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight || 800;
        for (const entry of entries) {
          const el = entry.target;
          if (!motionEnabled) {
            el.classList.add("is-revealed");
            el.classList.remove("is-exited-top", "is-exited-bottom");
            continue;
          }
          if (entry.isIntersecting) {
            el.classList.remove("is-exited-top", "is-exited-bottom");
            el.classList.add("is-revealed");
          } else {
            const rect = entry.boundingClientRect;
            if (rect.bottom <= 0) {
              el.classList.remove("is-revealed", "is-exited-bottom");
              el.classList.add("is-exited-top");
            } else if (rect.top >= vh) {
              el.classList.remove("is-revealed", "is-exited-top");
              el.classList.add("is-exited-bottom");
            }
          }
        }
      },
      { rootMargin: "-2% 0px -2% 0px", threshold: [0, 0.04] }
    );
  }

  const observeReveals = (scope = document) => {
    const nodes = Array.from(scope.querySelectorAll("[data-reveal]"));
    const vh = window.innerHeight || 800;
    let altCounter = 0;
    let dealCounter = 0;
    let genericStagger = 0;

    nodes.forEach((el) => {
      const variant = el.getAttribute("data-reveal") || "";
      if (variant === "slide-alt") {
        el.style.setProperty("--row-sign", altCounter % 2 === 0 ? "-1" : "1");
        el.style.setProperty("--reveal-delay", `${Math.min(altCounter * 42, 210)}ms`);
        altCounter += 1;
      } else if (variant === "deal") {
        el.style.setProperty("--row-sign", dealCounter % 2 === 0 ? "-1" : "1");
        const delay = Math.min(dealCounter * 52, 260);
        el.style.setProperty("--deal-delay", `${delay}ms`);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        dealCounter += 1;
      } else if (el.hasAttribute("data-reveal-stagger")) {
        el.style.setProperty("--reveal-delay", `${Math.min(genericStagger * 45, 180)}ms`);
        genericStagger += 1;
      } else {
        el.style.setProperty("--reveal-delay", "0ms");
      }

      if (!motionEnabled || !revealObserver) {
        el.classList.add("is-revealed");
        el.classList.remove("is-exited-top", "is-exited-bottom");
        return;
      }

      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.02 && rect.bottom > 0) {
        el.classList.add("is-revealed");
        el.classList.remove("is-exited-top", "is-exited-bottom");
      } else if (rect.bottom <= 0) {
        el.classList.remove("is-revealed", "is-exited-bottom");
        el.classList.add("is-exited-top");
      } else {
        el.classList.remove("is-revealed", "is-exited-top");
        el.classList.add("is-exited-bottom");
      }
      revealObserver.observe(el);
    });
  };

  // Guarantee instant visibility when keyboard focus lands inside any reveal container
  document.addEventListener(
    "focusin",
    (event) => {
      const revealHost = event.target?.closest?.("[data-reveal]");
      if (revealHost) {
        revealHost.classList.remove("is-exited-top", "is-exited-bottom");
        revealHost.classList.add("is-revealed");
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     9b. Playful Footer Controls — Antigravity AA Hop & Rocket Back-to-Top
     ------------------------------------------------------------------------ */
  if (footerMonogramEl) {
    footerMonogramEl.addEventListener("click", () => {
      if (!motionEnabled) return;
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
      if (!motionEnabled) {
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
     10. Global Passive Scroll / Resize / Reduced-Motion Listeners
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
      observeReveals(document);
    }, 60);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", () => {
        motionEnabled = !prefersReducedMotion();
        rootEl.classList.toggle("has-motion", motionEnabled);
        measureGallery();
        snapAllImmediate();
        observeReveals(document);
      });
    }
  }

  const controller = {
    goToSlide: navigateToSlide,
    getActiveSlide: () => activeSlideIndex,
    getInkSweep: () => currentInkSweep,
    refreshHeaderTone: syncHeaderTone,
    observeReveals,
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
  measureGallery();
  updateRailUi(0, { announce: false });
  snapAllImmediate();
  observeReveals(document);

  if (typeof document !== "undefined" && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measureGallery();
      snapAllImmediate();
    });
  }

  return controller;
}
