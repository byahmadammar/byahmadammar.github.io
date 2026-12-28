/**
 * Pointer Light Field, Card Spotlights, Magnetic Controls, Gallery Tilt,
 * Hero Word-Mask Entrance & Touch Tap Ripples
 * - Fine-pointer only (@media (hover: hover) and (pointer: fine)) for cursor halo,
 *   card spotlights, magnetic hover, and gallery screenshot tilt.
 * - Full prefers-reduced-motion: reduce opt-out (stops rAF loop, clears transforms, hides halo).
 * - Touch / coarse-pointer devices receive lightweight tap ripples and active-slide ambient glow
 *   instead of a desktop cursor halo.
 * - Strictly passive listeners, single read-then-write rAF batch (zero layout thrash),
 *   self-stopping idle loop (0% idle CPU), and strict CSP compliance (CSSOM only).
 */

const FINE_POINTER_MQ = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_MQ = "(prefers-reduced-motion: reduce)";

const SPOTLIGHT_SELECTOR =
  ".case-slide, .accordion-row, .oss-entry, a.contact-row, .selected-index-link, .scoop-strip, .artifact-frame";

const MAGNETIC_SELECTOR =
  ".masthead-links .editorial-link, .rail-arrow, .rail-tab, .control-btn, .masthead-scroll-cue, .btn--primary, .btn--secondary, .sandbox-btn--primary, a.contact-row, .footer-rocket";

const INTERACTIVE_BOOST_SELECTOR =
  "a, button, [role='tab'], .case-slide, .accordion-row, .oss-entry, .selected-index-link, .footer-monogram";

const TOUCH_RIPPLE_SELECTOR =
  ".selected-index-link, .accordion-trigger, a.contact-row, .rail-tab, .rail-arrow, .filter-btn, .btn, .sandbox-btn, .control-btn, .case-drawer-toggle, .artifact-shot-trigger, .footer-rocket, .footer-monogram";

const DARK_SURFACE_SELECTOR =
  '[data-surface="obsidian"], [data-surface="electric"], .split-panel--obsidian, .ink-manifesto-layer.is-active, .site-header[data-header-tone="dark"], .site-header[data-header-tone="blue"]';

const OUTER_HALF = 280; // matches 560px .cursor-halo-outer
const CORE_HALF = 100; // matches 200px .cursor-halo-core
const MAX_TILT_DEG = 2.2; // restrained <= 3deg screenshot tilt
const SPOTLIGHT_HALO_SCALE = 0.45; // attenuates halo over spotlighted cards/rows to preserve WCAG AA contrast
const FOOTER_PROXIMITY_PX = 240;

function clamp(value, min, max) {
  if (value <= min) return min;
  if (value >= max) return max;
  return value;
}

function matchesMedia(query) {
  return Boolean(
    typeof window !== "undefined" && window.matchMedia && window.matchMedia(query).matches
  );
}

function isReducedMotion() {
  return matchesMedia(REDUCED_MOTION_MQ);
}

function isFinePointer() {
  return matchesMedia(FINE_POINTER_MQ);
}

function isRtlDoc() {
  return typeof document !== "undefined" && document.documentElement.dir === "rtl";
}

function getMagneticBounds(el) {
  if (el.classList.contains("contact-row")) {
    return { maxX: 10.0, maxY: 4.5 };
  }
  if (el.classList.contains("footer-rocket")) {
    return { maxX: 6.0, maxY: 4.0 };
  }
  if (
    el.classList.contains("rail-arrow") ||
    el.classList.contains("btn--primary") ||
    el.classList.contains("btn--secondary") ||
    el.classList.contains("sandbox-btn--primary")
  ) {
    return { maxX: 4.5, maxY: 3.0 };
  }
  if (
    el.classList.contains("editorial-link") ||
    el.classList.contains("masthead-scroll-cue")
  ) {
    return { maxX: 3.8, maxY: 2.2 };
  }
  return { maxX: 3.0, maxY: 2.0 };
}

function collectSpotlightAncestors(startEl) {
  const found = [];
  let cursor = startEl && typeof startEl.closest === "function" ? startEl : null;
  while (cursor && found.length < 2) {
    const match = cursor.closest(SPOTLIGHT_SELECTOR);
    if (!match) break;
    found.push(match);
    cursor = match.parentElement;
  }
  return found;
}

function findTiltFrame(target) {
  if (!target || typeof target.closest !== "function") return null;
  // Never tilt interactive code/form sandboxes while typing or clicking controls
  if (target.closest(".sandbox-body, textarea, input, select")) return null;
  const frame = target.closest(".case-slide .artifact-frame");
  if (!frame) return null;
  // Tilt only screenshot exhibit frames (not code specimens or sandboxes)
  if (!frame.querySelector(".artifact-shot-trigger")) return null;
  return frame;
}

function hasOpenDialog() {
  return Boolean(document.querySelector("dialog[open]"));
}

/**
 * Splits #hero-title into masked words so the owner's name rises smoothly out of
 * baseline clip-masks on load (works identically in English LTR and Arabic RTL
 * without breaking cursive word ligatures or clipping Arabic ascenders/descenders).
 */
export function animateHeroEntrance({ replay = false } = {}) {
  const heading = document.getElementById("hero-title");
  const masthead = document.getElementById("masthead") || document.querySelector(".masthead");
  if (!heading) return;

  const rawText = (heading.textContent || "").replace(/\s+/g, " ").trim();
  if (!rawText) return;

  if (isReducedMotion()) {
    heading.textContent = rawText;
    if (masthead) masthead.classList.remove("is-hero-animated");
    return;
  }

  const words = rawText.split(" ").filter(Boolean);
  const frag = document.createDocumentFragment();
  words.forEach((word, idx) => {
    if (idx > 0) {
      frag.appendChild(document.createTextNode(" "));
    }
    const mask = document.createElement("span");
    mask.className = "hero-word-mask";

    const inner = document.createElement("span");
    inner.className = "hero-word";
    inner.textContent = word;
    inner.style.setProperty("--word-delay", `${60 + idx * 95}ms`);

    mask.appendChild(inner);
    frag.appendChild(mask);
  });

  heading.textContent = "";
  heading.appendChild(frag);

  // Stagger masthead Selected Work quick-index items subtly
  const indexItems = document.querySelectorAll("#selected-index-list .selected-index-item");
  indexItems.forEach((item, idx) => {
    item.style.setProperty("--reveal-delay", `${130 + idx * 55}ms`);
  });

  if (masthead) {
    if (replay) {
      masthead.classList.remove("is-hero-animated");
      window.requestAnimationFrame(() => {
        masthead.classList.add("is-hero-animated");
      });
    } else {
      masthead.classList.add("is-hero-animated");
    }
  }
}

/**
 * Initialize pointer-driven light field, card spotlights, magnetic controls,
 * screenshot tilt, and mobile tap ripples.
 */
export function initPointerEffects({ getInkSweep } = {}) {
  const rootEl = document.documentElement;

  let haloLayer = document.getElementById("cursor-halo");
  if (!haloLayer && document.body) {
    haloLayer = document.createElement("div");
    haloLayer.id = "cursor-halo";
    haloLayer.className = "cursor-halo-layer";
    haloLayer.setAttribute("data-halo-tone", "light");
    haloLayer.setAttribute("aria-hidden", "true");
    haloLayer.innerHTML =
      '<span class="cursor-halo-outer"></span><span class="cursor-halo-core"></span>';
    document.body.prepend(haloLayer);
  }

  let fineActive = isFinePointer() && !isReducedMotion();
  rootEl.classList.toggle("has-pointer-halo", fineActive);

  // Pointer & halo physics state
  let pointerX = -999;
  let pointerY = -999;
  let outerX = -999;
  let outerY = -999;
  let coreX = -999;
  let coreY = -999;
  let hasEntered = false;
  let isVisible = false;
  let targetScale = 1;
  let currentScale = 1;
  let lastHaloTone = haloLayer?.dataset.haloTone || "light";

  // Active interactive targets
  let activeSpotlights = [];
  let spotlightDirty = false;

  let activeMagnetic = null;
  let targetMagX = 0;
  let targetMagY = 0;
  let currentMagX = 0;
  let currentMagY = 0;
  let magneticDirty = false;

  let activeTilt = null;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let targetTiltLift = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let currentTiltLift = 0;
  let tiltDirty = false;

  const footerEl = document.querySelector(".site-footer");
  const footerMarkEl = document.getElementById("footer-monogram");
  let footerInView = false;
  let footerMarkDirty = false;
  let targetFmX = 0;
  let targetFmY = 0;
  let targetFmRx = 0;
  let targetFmRy = 0;
  let currentFmX = 0;
  let currentFmY = 0;
  let currentFmRx = 0;
  let currentFmRy = 0;
  let footerObserver = null;

  if (footerEl && typeof IntersectionObserver === "function") {
    footerObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          footerInView = entry.isIntersecting;
          if (!footerInView && footerMarkEl) {
            targetFmX = 0;
            targetFmY = 0;
            targetFmRx = 0;
            targetFmRy = 0;
            currentFmX = 0;
            currentFmY = 0;
            currentFmRx = 0;
            currentFmRy = 0;
            footerMarkEl.classList.remove("is-proximity-active");
            footerMarkEl.style.setProperty("--footer-mark-x", "0px");
            footerMarkEl.style.setProperty("--footer-mark-y", "0px");
            footerMarkEl.style.setProperty("--footer-mark-rx", "0deg");
            footerMarkEl.style.setProperty("--footer-mark-ry", "0deg");
          }
        }
      },
      { rootMargin: "120px 0px", threshold: 0 }
    );
    footerObserver.observe(footerEl);
  }

  let lastPointerTarget = null;
  let lastHaloOpacity = 0;
  let scrollSyncDirty = false;
  let rafId = 0;
  let lastFrameTime = 0;

  const setHaloOpacity = (opacity) => {
    if (!haloLayer || opacity === lastHaloOpacity) return;
    lastHaloOpacity = opacity;
    haloLayer.style.setProperty("--halo-opacity", String(opacity));
  };

  const detectHaloTone = (target, x, y) => {
    if (rootEl.dataset.theme === "dark") return "dark";

    const probe = target && target.nodeType === 1 ? target : null;
    if (probe && typeof probe.closest === "function") {
      if (probe.closest(DARK_SURFACE_SELECTOR)) return "dark";

      const inkStage = probe.closest("#ink-sticky-stage");
      if (inkStage) {
        const sweep = typeof getInkSweep === "function" ? getInkSweep() : 0.5;
        if (sweep >= 0.96) return "dark";
        if (sweep <= 0.04) return "light";
        const vw = window.innerWidth || 1280;
        if (vw >= 840) {
          if (isRtlDoc()) {
            return x <= vw * sweep ? "dark" : "light";
          }
          return x >= vw * (1 - sweep) ? "dark" : "light";
        }
        const vh = window.innerHeight || 800;
        const headerH = 56;
        const stageH = Math.max(480, vh - headerH);
        return y >= headerH + stageH * (1 - sweep) ? "dark" : "light";
      }
    }

    return "light";
  };

  const syncHaloTone = (target = lastPointerTarget) => {
    if (!haloLayer) return;
    const nextTone = detectHaloTone(target, pointerX, pointerY);
    if (nextTone !== lastHaloTone) {
      haloLayer.dataset.haloTone = nextTone;
      lastHaloTone = nextTone;
    }
  };

  const clearSpotlights = () => {
    for (const el of activeSpotlights) {
      el.style.setProperty("--spotlight-opacity", "0");
    }
    activeSpotlights = [];
    spotlightDirty = false;
  };

  const syncActiveSpotlights = (target) => {
    const nextSpotlights = collectSpotlightAncestors(target);
    for (const prevEl of activeSpotlights) {
      if (!nextSpotlights.includes(prevEl)) {
        prevEl.style.setProperty("--spotlight-opacity", "0");
      }
    }
    activeSpotlights = nextSpotlights;
    if (activeSpotlights.length > 0) {
      spotlightDirty = true;
    }
    if (isVisible) {
      setHaloOpacity(activeSpotlights.length > 0 ? SPOTLIGHT_HALO_SCALE : 1);
    }
  };

  const releaseMagnetic = (el = activeMagnetic) => {
    if (!el) return;
    el.classList.remove("is-magnetic-active");
    el.style.setProperty("--mag-x", "0px");
    el.style.setProperty("--mag-y", "0px");
    if (el === activeMagnetic) {
      activeMagnetic = null;
      targetMagX = 0;
      targetMagY = 0;
      currentMagX = 0;
      currentMagY = 0;
      magneticDirty = false;
    }
  };

  const releaseTilt = (el = activeTilt) => {
    if (!el) return;
    el.classList.remove("is-tilt-active");
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--tilt-lift", "0px");
    if (el === activeTilt) {
      activeTilt = null;
      targetTiltX = 0;
      targetTiltY = 0;
      targetTiltLift = 0;
      currentTiltX = 0;
      currentTiltY = 0;
      currentTiltLift = 0;
      tiltDirty = false;
    }
  };

  const resetFooterMark = () => {
    targetFmX = 0;
    targetFmY = 0;
    targetFmRx = 0;
    targetFmRy = 0;
    currentFmX = 0;
    currentFmY = 0;
    currentFmRx = 0;
    currentFmRy = 0;
    footerMarkDirty = false;
    if (footerMarkEl) {
      footerMarkEl.classList.remove("is-proximity-active");
      footerMarkEl.style.setProperty("--footer-mark-x", "0px");
      footerMarkEl.style.setProperty("--footer-mark-y", "0px");
      footerMarkEl.style.setProperty("--footer-mark-rx", "0deg");
      footerMarkEl.style.setProperty("--footer-mark-ry", "0deg");
    }
  };

  const hideHalo = () => {
    isVisible = false;
    hasEntered = false;
    targetScale = 1;
    scrollSyncDirty = false;
    setHaloOpacity(0);
    clearSpotlights();
    releaseMagnetic();
    releaseTilt();
    resetFooterMark();
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      lastFrameTime = 0;
    }
  };

  const tick = (now) => {
    rafId = 0;
    if (!fineActive || !haloLayer) {
      lastFrameTime = 0;
      return;
    }

    const dt = lastFrameTime
      ? Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000))
      : 1 / 60;
    lastFrameTime = now;

    // ------------------------------------------------------------------
    // READ PHASE: All DOM hit-testing & bounding-box reads happen first
    // ------------------------------------------------------------------
    if (scrollSyncDirty && isVisible) {
      scrollSyncDirty = false;
      if (typeof document.elementFromPoint === "function" && pointerX >= 0 && pointerY >= 0) {
        const hit = document.elementFromPoint(pointerX, pointerY);
        if (hit) lastPointerTarget = hit;
      }
      syncHaloTone(lastPointerTarget);
      syncActiveSpotlights(lastPointerTarget);
      if (activeMagnetic) magneticDirty = true;
      if (footerInView && footerMarkEl) footerMarkDirty = true;
      if (activeTilt) {
        if (!activeTilt.querySelector(".artifact-shot-trigger")) {
          releaseTilt(activeTilt);
        } else {
          tiltDirty = true;
        }
      }
    }

    const spotlightReads = [];
    if (spotlightDirty && activeSpotlights.length > 0) {
      for (const el of activeSpotlights) {
        if (document.contains(el)) {
          spotlightReads.push({ el, rect: el.getBoundingClientRect() });
        }
      }
      spotlightDirty = false;
    }

    let magRect = null;
    if (magneticDirty && activeMagnetic && document.contains(activeMagnetic)) {
      magRect = activeMagnetic.getBoundingClientRect();
      magneticDirty = false;
    }

    let tiltRect = null;
    if (tiltDirty && activeTilt && document.contains(activeTilt)) {
      tiltRect = activeTilt.getBoundingClientRect();
      tiltDirty = false;
    }

    let fmRect = null;
    if (footerMarkDirty && footerInView && footerMarkEl && document.contains(footerMarkEl)) {
      fmRect = footerMarkEl.getBoundingClientRect();
      footerMarkDirty = false;
    }

    // Compute magnetic target using un-translated origin center (prevents oscillation)
    if (magRect && activeMagnetic) {
      const originCx = magRect.left + magRect.width / 2 - currentMagX;
      const originCy = magRect.top + magRect.height / 2 - currentMagY;
      const nx = magRect.width > 0 ? clamp((pointerX - originCx) / (magRect.width / 2), -1, 1) : 0;
      const ny = magRect.height > 0 ? clamp((pointerY - originCy) / (magRect.height / 2), -1, 1) : 0;
      const bounds = getMagneticBounds(activeMagnetic);
      targetMagX = nx * bounds.maxX;
      targetMagY = ny * bounds.maxY;
    }

    // Compute screenshot tilt target (clamped <= 2.2deg)
    if (tiltRect && activeTilt) {
      const cx = tiltRect.left + tiltRect.width / 2;
      const cy = tiltRect.top + tiltRect.height / 2;
      const nx = tiltRect.width > 0 ? clamp((pointerX - cx) / (tiltRect.width / 2), -1, 1) : 0;
      const ny = tiltRect.height > 0 ? clamp((pointerY - cy) / (tiltRect.height / 2), -1, 1) : 0;
      targetTiltX = -ny * MAX_TILT_DEG;
      targetTiltY = nx * MAX_TILT_DEG;
      targetTiltLift = -2;
    }

    // Compute playful footer AA monogram proximity pull & 3D lean
    if (fmRect && footerMarkEl) {
      const originCx = fmRect.left + fmRect.width / 2 - currentFmX;
      const originCy = fmRect.top + fmRect.height / 2 - currentFmY;
      const dx = pointerX - originCx;
      const dy = pointerY - originCy;
      const dist = Math.hypot(dx, dy);
      if (dist < FOOTER_PROXIMITY_PX) {
        const strength = Math.pow(1 - dist / FOOTER_PROXIMITY_PX, 1.35);
        const nx = clamp(dx / FOOTER_PROXIMITY_PX, -1, 1);
        const ny = clamp(dy / FOOTER_PROXIMITY_PX, -1, 1);
        targetFmX = nx * 16 * strength;
        targetFmY = ny * 12 * strength;
        targetFmRx = -ny * 18 * strength;
        targetFmRy = nx * 18 * strength;
        footerMarkEl.classList.add("is-proximity-active");
      } else {
        targetFmX = 0;
        targetFmY = 0;
        targetFmRx = 0;
        targetFmRy = 0;
        footerMarkEl.classList.remove("is-proximity-active");
      }
    }

    // Frame-rate independent exponential smoothing
    const outerAlpha = 1 - Math.exp(-9.5 * dt);
    const coreAlpha = 1 - Math.exp(-19 * dt);
    const scaleAlpha = 1 - Math.exp(-10 * dt);
    const microAlpha = 1 - Math.exp(-14 * dt);

    outerX += (pointerX - outerX) * outerAlpha;
    outerY += (pointerY - outerY) * outerAlpha;
    coreX += (pointerX - coreX) * coreAlpha;
    coreY += (pointerY - coreY) * coreAlpha;
    currentScale += (targetScale - currentScale) * scaleAlpha;

    if (activeMagnetic) {
      currentMagX += (targetMagX - currentMagX) * microAlpha;
      currentMagY += (targetMagY - currentMagY) * microAlpha;
    }

    if (activeTilt) {
      currentTiltX += (targetTiltX - currentTiltX) * microAlpha;
      currentTiltY += (targetTiltY - currentTiltY) * microAlpha;
      currentTiltLift += (targetTiltLift - currentTiltLift) * microAlpha;
    }

    if (footerInView && footerMarkEl) {
      currentFmX += (targetFmX - currentFmX) * microAlpha;
      currentFmY += (targetFmY - currentFmY) * microAlpha;
      currentFmRx += (targetFmRx - currentFmRx) * microAlpha;
      currentFmRy += (targetFmRy - currentFmRy) * microAlpha;
    }

    // ------------------------------------------------------------------
    // WRITE PHASE: Pure CSSOM custom-property writes (GPU composited)
    // ------------------------------------------------------------------
    haloLayer.style.setProperty("--halo-x", `${(outerX - OUTER_HALF).toFixed(2)}px`);
    haloLayer.style.setProperty("--halo-y", `${(outerY - OUTER_HALF).toFixed(2)}px`);
    haloLayer.style.setProperty("--halo-core-x", `${(coreX - CORE_HALF).toFixed(2)}px`);
    haloLayer.style.setProperty("--halo-core-y", `${(coreY - CORE_HALF).toFixed(2)}px`);
    haloLayer.style.setProperty("--halo-scale", currentScale.toFixed(4));

    for (const { el, rect } of spotlightReads) {
      const mx = clamp(pointerX - rect.left, 0, rect.width);
      const my = clamp(pointerY - rect.top, 0, rect.height);
      el.style.setProperty("--mx", `${mx.toFixed(1)}px`);
      el.style.setProperty("--my", `${my.toFixed(1)}px`);
      el.style.setProperty("--spotlight-opacity", "1");
    }

    if (activeMagnetic && document.contains(activeMagnetic)) {
      activeMagnetic.style.setProperty("--mag-x", `${currentMagX.toFixed(2)}px`);
      activeMagnetic.style.setProperty("--mag-y", `${currentMagY.toFixed(2)}px`);
    }

    if (activeTilt && document.contains(activeTilt)) {
      activeTilt.style.setProperty("--tilt-x", `${currentTiltX.toFixed(2)}deg`);
      activeTilt.style.setProperty("--tilt-y", `${currentTiltY.toFixed(2)}deg`);
      activeTilt.style.setProperty("--tilt-lift", `${currentTiltLift.toFixed(2)}px`);
    }

    if (footerInView && footerMarkEl && document.contains(footerMarkEl)) {
      footerMarkEl.style.setProperty("--footer-mark-x", `${currentFmX.toFixed(2)}px`);
      footerMarkEl.style.setProperty("--footer-mark-y", `${currentFmY.toFixed(2)}px`);
      footerMarkEl.style.setProperty("--footer-mark-rx", `${currentFmRx.toFixed(2)}deg`);
      footerMarkEl.style.setProperty("--footer-mark-ry", `${currentFmRy.toFixed(2)}deg`);
    }

    // Self-stop once settled (0% idle CPU)
    const haloDelta =
      Math.hypot(pointerX - outerX, pointerY - outerY) +
      Math.hypot(pointerX - coreX, pointerY - coreY);
    const scaleDelta = Math.abs(targetScale - currentScale);
    const magDelta = activeMagnetic
      ? Math.abs(targetMagX - currentMagX) + Math.abs(targetMagY - currentMagY)
      : 0;
    const tiltDelta = activeTilt
      ? Math.abs(targetTiltX - currentTiltX) +
        Math.abs(targetTiltY - currentTiltY) +
        Math.abs(targetTiltLift - currentTiltLift)
      : 0;
    const fmDelta =
      footerInView && footerMarkEl
        ? Math.abs(targetFmX - currentFmX) +
          Math.abs(targetFmY - currentFmY) +
          Math.abs(targetFmRx - currentFmRx) +
          Math.abs(targetFmRy - currentFmRy)
        : 0;

    if (haloDelta < 0.25 && scaleDelta < 0.002 && magDelta < 0.05 && tiltDelta < 0.02 && fmDelta < 0.05) {
      outerX = pointerX;
      outerY = pointerY;
      coreX = pointerX;
      coreY = pointerY;
      currentScale = targetScale;
      haloLayer.style.setProperty("--halo-x", `${(outerX - OUTER_HALF).toFixed(2)}px`);
      haloLayer.style.setProperty("--halo-y", `${(outerY - OUTER_HALF).toFixed(2)}px`);
      haloLayer.style.setProperty("--halo-core-x", `${(coreX - CORE_HALF).toFixed(2)}px`);
      haloLayer.style.setProperty("--halo-core-y", `${(coreY - CORE_HALF).toFixed(2)}px`);
      haloLayer.style.setProperty("--halo-scale", currentScale.toFixed(4));
      lastFrameTime = 0;
      return;
    }

    rafId = window.requestAnimationFrame(tick);
  };

  const ensureLoop = () => {
    if (!rafId && fineActive) {
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  };

  /* ------------------------------------------------------------------------
     Fine-Pointer Event Handlers
     ------------------------------------------------------------------------ */
  const onPointerMove = (event) => {
    if (!fineActive || !haloLayer) return;
    if (event.pointerType === "touch") {
      if (isVisible) hideHalo();
      return;
    }

    if (hasOpenDialog()) {
      if (isVisible) {
        isVisible = false;
        setHaloOpacity(0);
      }
      return;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;
    lastPointerTarget = event.target;
    if (footerInView && footerMarkEl) {
      footerMarkDirty = true;
    }

    if (!hasEntered) {
      hasEntered = true;
      outerX = pointerX;
      outerY = pointerY;
      coreX = pointerX;
      coreY = pointerY;
    }

    isVisible = true;
    syncHaloTone(event.target);

    // Subtle bloom when over interactive targets
    const interactiveEl =
      event.target && typeof event.target.closest === "function"
        ? event.target.closest(INTERACTIVE_BOOST_SELECTOR)
        : null;
    targetScale = interactiveEl ? 1.12 : 1;

    // Update spotlight containers (up to 2 nested) & attenuate halo over spotlighted cards
    syncActiveSpotlights(event.target);

    // Update magnetic hover target
    let nextMagnetic =
      event.target && typeof event.target.closest === "function"
        ? event.target.closest(MAGNETIC_SELECTOR)
        : null;
    if (nextMagnetic && (nextMagnetic.disabled || nextMagnetic.getAttribute("aria-disabled") === "true")) {
      nextMagnetic = null;
    }
    if (nextMagnetic !== activeMagnetic) {
      releaseMagnetic(activeMagnetic);
      activeMagnetic = nextMagnetic;
      if (activeMagnetic) {
        activeMagnetic.classList.add("is-magnetic-active");
        currentMagX = 0;
        currentMagY = 0;
      }
    }
    if (activeMagnetic) {
      magneticDirty = true;
    }

    // Update gallery screenshot tilt target
    const nextTilt = findTiltFrame(event.target);
    if (nextTilt !== activeTilt) {
      releaseTilt(activeTilt);
      activeTilt = nextTilt;
      if (activeTilt) {
        activeTilt.classList.add("is-tilt-active");
        currentTiltX = 0;
        currentTiltY = 0;
        currentTiltLift = 0;
      }
    }
    if (activeTilt) {
      tiltDirty = true;
    }

    ensureLoop();
  };

  /* ------------------------------------------------------------------------
     Mobile / Touch Tap Ripple (Touch-Appropriate Equivalent, Never Cursor)
     ------------------------------------------------------------------------ */
  const onPointerDown = (event) => {
    if (isReducedMotion()) return;
    if (event.pointerType !== "touch" && fineActive) return;

    const target =
      event.target && typeof event.target.closest === "function"
        ? event.target.closest(TOUCH_RIPPLE_SELECTOR)
        : null;
    if (!target || target.disabled || target.getAttribute("aria-disabled") === "true") return;

    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const rx = isRtlDoc()
      ? clamp(rect.right - event.clientX, 0, rect.width)
      : clamp(event.clientX - rect.left, 0, rect.width);
    const ry = clamp(event.clientY - rect.top, 0, rect.height);

    // Keep at most one active ripple per target
    const existing = target.querySelector(":scope > .tap-ripple");
    if (existing) existing.remove();

    target.classList.add("has-tap-ripple");
    const ripple = document.createElement("span");
    ripple.className = "tap-ripple";
    ripple.setAttribute("aria-hidden", "true");
    ripple.style.setProperty("--ripple-x", `${rx.toFixed(1)}px`);
    ripple.style.setProperty("--ripple-y", `${ry.toFixed(1)}px`);

    const cleanup = () => {
      ripple.remove();
    };
    ripple.addEventListener("animationend", cleanup, { once: true });
    window.setTimeout(cleanup, 620);

    target.appendChild(ripple);
  };

  const onDocumentLeave = () => {
    if (isVisible) hideHalo();
  };

  const onScrollSync = () => {
    if (!fineActive || !isVisible) return;
    scrollSyncDirty = true;
    ensureLoop();
  };

  const onThemeChange = () => {
    syncHaloTone(lastPointerTarget);
  };

  const syncCapabilities = () => {
    const nextFine = isFinePointer() && !isReducedMotion();
    if (nextFine !== fineActive) {
      fineActive = nextFine;
      rootEl.classList.toggle("has-pointer-halo", fineActive);
      if (!fineActive) {
        hideHalo();
      }
    }
    if (isReducedMotion()) {
      const heading = document.getElementById("hero-title");
      if (heading && heading.querySelector(".hero-word-mask")) {
        heading.textContent = (heading.textContent || "").replace(/\s+/g, " ").trim();
      }
      const masthead = document.getElementById("masthead");
      if (masthead) masthead.classList.remove("is-hero-animated");
    }
  };

  document.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerdown", onPointerDown, { passive: true });
  document.addEventListener("pointerleave", onDocumentLeave, { passive: true });
  window.addEventListener("blur", onDocumentLeave, { passive: true });
  window.addEventListener("scroll", onScrollSync, { passive: true });
  window.addEventListener("portfolio:themechange", onThemeChange);

  const fineMq = window.matchMedia ? window.matchMedia(FINE_POINTER_MQ) : null;
  const reducedMq = window.matchMedia ? window.matchMedia(REDUCED_MOTION_MQ) : null;
  if (fineMq && typeof fineMq.addEventListener === "function") {
    fineMq.addEventListener("change", syncCapabilities);
  }
  if (reducedMq && typeof reducedMq.addEventListener === "function") {
    reducedMq.addEventListener("change", syncCapabilities);
  }

  return {
    animateHeroEntrance,
    refresh: () => {
      syncCapabilities();
      syncHaloTone(lastPointerTarget);
    },
    destroy: () => {
      hideHalo();
      if (footerObserver) footerObserver.disconnect();
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onDocumentLeave);
      window.removeEventListener("blur", onDocumentLeave);
      window.removeEventListener("scroll", onScrollSync);
      window.removeEventListener("portfolio:themechange", onThemeChange);
      if (fineMq && typeof fineMq.removeEventListener === "function") {
        fineMq.removeEventListener("change", syncCapabilities);
      }
      if (reducedMq && typeof reducedMq.removeEventListener === "function") {
        reducedMq.removeEventListener("change", syncCapabilities);
      }
    },
  };
}
