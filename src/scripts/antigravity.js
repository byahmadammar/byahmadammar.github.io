/**
 * Round 7 Antigravity Hero & Scroll-Scrubbed 3D Product-Window Showcase — Ahmed Ammar (@byahmadammar)
 * - Subtle edge-anchored halftone dot-wave Canvas (dots only, zero connecting lines/grids)
 *   drifting slowly along the sky edges and gently parting around the fine pointer cursor.
 * - Damped bidirectional scroll-scrubbed choreography (zero scroll-jacking, single shared rAF):
 *   1. Hero content lifts & dissolves smoothly as scroll begins.
 *   2. Pinned 3D product window peeks up at scrollY = 0 (rotateX ~25deg, scale ~0.80, translateY ~14vh),
 *      dramatically rises, flattens to 0deg, and expands to full showcase width within the first 0..560px.
 *   3. While pinned across a 280svh runway, continuously crossfades through Ahmed's 4 real WebP
 *      screenshots (AegisFiles Win11, AegisFiles Arabic RTL, BuildReap GUI, BuildReap TUI) with
 *      a synchronized glass caption deck, live progress-fill dots, and direct goToSlide() navigation.
 * - prefers-reduced-motion: reduce keeps smooth scroll-scrubbed opacity/blur crossfades and
 *   small (<= 10px) settling shifts while disabling 3D perspective tilt, large leaps, and idle dot animation.
 * - Zero layout reads inside rAF, paused off-screen (IntersectionObserver) and on hidden tabs (visibilitychange),
 *   strict CSP safe (CSSOM only), and full EN/AR RTL support.
 */

import { getTranslation } from "./i18n-controller.js";
import { renderBidiHtml } from "./sanitize.js";
import { goToSlide } from "./story.js";

const REDUCED_MOTION_MQ = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_MQ = "(hover: hover) and (pointer: fine)";
const MOBILE_BREAKPOINT = 900;

const SHOWCASE_SLIDES = [
  {
    index: 0,
    projectSlide: 0,
    titleKey: "showcase.aegisWinTitle",
    descKey: "showcase.aegisWinDesc",
    titleEn: "AegisFiles",
    titleAr: "AegisFiles",
    descEn: "Portable Windows 11 file manager with Everything IPC search and crash-recovery journals.",
    descAr: "مدير ملفات محمول لنظام Windows 11 مع بحث Everything IPC وسجلات استرداد الأعطال.",
    dotEn: "01: AegisFiles",
    dotAr: "01: AegisFiles",
  },
  {
    index: 1,
    projectSlide: 0,
    titleKey: "showcase.aegisRtlTitle",
    descKey: "showcase.aegisRtlDesc",
    titleEn: "AegisFiles · Arabic RTL",
    titleAr: "AegisFiles · واجهة عربية RTL",
    descEn: "Native Arabic right-to-left workspace with smart search normalization and F2 BiDi cleanup.",
    descAr: "واجهة عربية RTL أصيلة مع توحيد أحرف البحث العربي وتنظيف علامات BiDi عند إعادة التسمية.",
    dotEn: "02: AegisFiles Arabic RTL",
    dotAr: "02: AegisFiles بالعربية RTL",
  },
  {
    index: 2,
    projectSlide: 1,
    titleKey: "showcase.buildGuiTitle",
    descKey: "showcase.buildGuiDesc",
    titleEn: "BuildReap · Desktop GUI",
    titleAr: "BuildReap · واجهة سطح المكتب",
    descEn: "NTFS build-artifact and local AI cache reclaimer with hardlink-deduped math across 74 rules.",
    descAr: "منظّف مخلفات البناء وكاش النماذج المحلية على NTFS مع حساب الروابط الصلبة عبر 74 قاعدة.",
    dotEn: "03: BuildReap Desktop GUI",
    dotAr: "03: واجهة BuildReap",
  },
  {
    index: 3,
    projectSlide: 1,
    titleKey: "showcase.buildTuiTitle",
    descKey: "showcase.buildTuiDesc",
    titleEn: "BuildReap · Terminal TUI",
    titleAr: "BuildReap · واجهة الطرفية TUI",
    descEn: "Single static-CRT binary uniting egui desktop, ratatui TUI, CLI, and guarded stdio MCP.",
    descAr: "ملف محمول واحد بـ Static-CRT يجمع واجهة egui و ratatui TUI و CLI وخادم MCP محمي.",
    dotEn: "04: BuildReap Terminal TUI",
    dotAr: "04: طرفية BuildReap TUI",
  },
];

// Normalized pinned progress ranges for the 4 real screenshots (0.00 -> 0.95; 0.95 -> 1.00 releases)
const SLIDE_BOUNDS = [
  { start: 0.0, end: 0.17, center: 0.06 },
  { start: 0.17, end: 0.44, center: 0.3 },
  { start: 0.44, end: 0.72, center: 0.58 },
  { start: 0.72, end: 0.95, center: 0.85 },
];
const CROSSFADE_HALF = 0.035;

function clamp(value, min, max) {
  if (value <= min) return min;
  if (value >= max) return max;
  return value;
}

function clamp01(value) {
  return clamp(value, 0, 1);
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * (3 - 2 * t);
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

function getDocLang() {
  return document.documentElement.lang === "ar" ? "ar" : "en";
}

function isRtlDoc() {
  return document.documentElement.dir === "rtl";
}

function resolveText(lang, key, fallbackEn, fallbackAr) {
  const val = getTranslation(lang, key);
  if (val && val !== key) return val;
  return lang === "ar" ? fallbackAr : fallbackEn;
}

/**
 * Compute smooth overlapping crossfade weights (0..1) for each of the 4 screenshots
 * at continuous pinned progress `pinP` (0..1), ensuring 100% seamless reversible scrubbing.
 */
function computeSlideWeights(pinP) {
  const weights = [0, 0, 0, 0];
  const p = clamp01(pinP);

  // Compute transition blend factors at the 3 boundaries
  const b01 = smoothstep(SLIDE_BOUNDS[0].end - CROSSFADE_HALF, SLIDE_BOUNDS[0].end + CROSSFADE_HALF, p);
  const b12 = smoothstep(SLIDE_BOUNDS[1].end - CROSSFADE_HALF, SLIDE_BOUNDS[1].end + CROSSFADE_HALF, p);
  const b23 = smoothstep(SLIDE_BOUNDS[2].end - CROSSFADE_HALF, SLIDE_BOUNDS[2].end + CROSSFADE_HALF, p);

  weights[0] = 1 - b01;
  weights[1] = b01 * (1 - b12);
  weights[2] = b12 * (1 - b23);
  weights[3] = b23;

  let activeIdx = 0;
  let best = -1;
  for (let i = 0; i < 4; i += 1) {
    if (weights[i] > best) {
      best = weights[i];
      activeIdx = i;
    }
  }

  return { weights, activeIdx };
}

export function initAntigravityExperience() {
  const masthead = document.getElementById("masthead");
  const canvas = document.getElementById("antigravity-stage");
  const heroCopy = document.getElementById("hero-stage-copy");
  const showcase = document.getElementById("showcase");
  const showcaseSticky = document.getElementById("showcase-sticky");
  const windowFrame = document.getElementById("showcase-window");
  const showcaseDeck = document.getElementById("showcase-deck");
  const dotsWrap = document.getElementById("showcase-dots");

  if (!masthead || !showcase || !windowFrame) return null;
  if (showcase.dataset.agMounted === "true") return null;
  showcase.dataset.agMounted = "true";

  const slideEls = Array.from(windowFrame.querySelectorAll(".ag-window-slide"));
  const captionEls = showcaseDeck ? Array.from(showcaseDeck.querySelectorAll(".ag-caption-item")) : [];
  const dotBtns = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".ag-dot")) : [];
  const dotFills = dotBtns.map((btn) => btn.querySelector(".ag-dot-fill"));

  let reducedMotion = isReducedMotion();
  let finePointer = isFinePointer();
  let isMobile = (window.innerWidth || 1280) < MOBILE_BREAKPOINT;
  let rtl = isRtlDoc();

  // Cached layout geometry (measured ONLY on init & ResizeObserver — ZERO reads inside rAF)
  let vw = window.innerWidth || 1280;
  let vh = window.innerHeight || 800;
  let headerH = 56;
  let heroH = 560;
  let showcaseTop = 560;
  let showcaseH = 2400;
  let stickyH = 744;
  let pinStartY = 504;
  let pinScrollable = 1656;

  // Damped scroll follower state (reversible both directions)
  let targetScrollY = window.scrollY || window.pageYOffset || 0;
  let smoothScrollY = targetScrollY;
  let activeSlideIdx = 0;

  // Visibility & rAF gating
  let isHeroVisible = true;
  let isShowcaseVisible = true;
  let isTabHidden = Boolean(document.hidden);
  let rafId = 0;
  let lastFrameTime = 0;
  let simTime = 0;

  // Pointer coordinates (viewport-relative for fixed/hero halftone dot-wave parting)
  let ptrActive = false;
  let ptrX = -999;
  let ptrY = -999;

  // Halftone dot-wave canvas state
  const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
  let canvasW = 0;
  let canvasH = 0;
  let canvasDpr = 1;
  let dots = [];
  let dotColorPrimary = "rgba(255, 255, 255, 0.72)";
  let dotColorTint = "rgba(92, 198, 252, 0.42)";
  let dotWaveNeedsRedraw = true;

  /* ------------------------------------------------------------------------
     1. Read Theme-Aware Halftone Dot Colors & Alpha from Round 7 CSS Tokens
     ------------------------------------------------------------------------ */
  let dotAlphaPrimary = 0.62;
  let dotAlphaAccent = 0.24;

  const syncDotColors = () => {
    const cs = window.getComputedStyle(document.documentElement);
    const isDark = document.documentElement.dataset.theme === "dark";
    const tokenPrimary = cs.getPropertyValue("--dot-wave-color").trim();
    const tokenAccent = cs.getPropertyValue("--dot-wave-accent").trim();
    const rawAlpha = Number.parseFloat(cs.getPropertyValue("--dot-wave-alpha").trim());
    const rawAccentAlpha = Number.parseFloat(cs.getPropertyValue("--dot-wave-accent-alpha").trim());

    dotColorPrimary = tokenPrimary || (isDark ? "#7CCBFF" : "#FFFFFF");
    dotColorTint = tokenAccent || "#0096FD";
    dotAlphaPrimary = Number.isFinite(rawAlpha) ? rawAlpha : isDark ? 0.42 : 0.68;
    dotAlphaAccent = Number.isFinite(rawAccentAlpha) ? rawAccentAlpha : isDark ? 0.34 : 0.24;
    dotWaveNeedsRedraw = true;
  };

  /* ------------------------------------------------------------------------
     2. Build Edge-Weighted Curved Halftone Dot-Wave Field (Dots ONLY, Zero Lines)
     ------------------------------------------------------------------------ */
  const rebuildDotField = () => {
    if (!canvas || !ctx) return;
    canvasDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvasW = vw;
    canvasH = vh;

    canvas.width = Math.max(1, Math.round(canvasW * canvasDpr));
    canvas.height = Math.max(1, Math.round(canvasH * canvasDpr));
    ctx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);

    dots = [];
    const rings = isMobile ? 9 : 14;
    const perRing = isMobile ? 12 : 20;

    // Two organic concentric halftone sweeps framing the edges (leaving center typography calm)
    const anchors = [
      {
        cx: rtl ? -canvasW * 0.06 : canvasW * 1.06,
        cy: -canvasH * 0.08,
        minR: Math.min(canvasW, canvasH) * 0.14,
        maxR: Math.min(canvasW, canvasH) * (isMobile ? 0.62 : 0.72),
        aStart: rtl ? 0.04 : Math.PI * 0.52,
        aEnd: rtl ? Math.PI * 0.48 : Math.PI * 0.96,
        tint: rtl,
      },
      {
        cx: rtl ? canvasW * 1.05 : -canvasW * 0.05,
        cy: canvasH * 1.04,
        minR: Math.min(canvasW, canvasH) * 0.12,
        maxR: Math.min(canvasW, canvasH) * (isMobile ? 0.52 : 0.62),
        aStart: rtl ? Math.PI * 1.04 : -Math.PI * 0.46,
        aEnd: rtl ? Math.PI * 1.46 : -Math.PI * 0.04,
        tint: !rtl,
      },
    ];

    for (const anchor of anchors) {
      for (let rIdx = 0; rIdx < rings; rIdx += 1) {
        const rf = rIdx / Math.max(1, rings - 1);
        const radius = anchor.minR + rf * (anchor.maxR - anchor.minR);
        // Taper dot size & opacity smoothly toward inner center edge
        const edgeFade = Math.sin(rf * Math.PI) * (1 - rf * 0.35);
        if (edgeFade < 0.08) continue;

        const count = Math.max(6, Math.round(perRing * (0.55 + rf * 0.65)));
        for (let aIdx = 0; aIdx < count; aIdx += 1) {
          const af = aIdx / Math.max(1, count - 1);
          const angle = anchor.aStart + af * (anchor.aEnd - anchor.aStart);
          // Subtle wave curvature along each ring
          const waveRadial = Math.sin(af * Math.PI * 3 + rIdx * 0.4) * (isMobile ? 8 : 14);
          const bx = anchor.cx + Math.cos(angle) * (radius + waveRadial);
          const by = anchor.cy + Math.sin(angle) * (radius + waveRadial);

          if (bx < -20 || bx > canvasW + 20 || by < -20 || by > canvasH + 20) continue;

          // Keep the central headline corridor airy & completely calm
          const dxCenter = (bx - canvasW * 0.5) / (canvasW * 0.34);
          const dyCenter = (by - canvasH * 0.36) / (canvasH * 0.28);
          const centerDist = Math.hypot(dxCenter, dyCenter);
          const centerClear = smoothstep(0.75, 1.35, centerDist);
          if (centerClear < 0.05) continue;

          dots.push({
            bx,
            by,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            band: rIdx,
            af,
            baseR: (isMobile ? 1.4 : 1.75) + (1 - rf) * (isMobile ? 1.15 : 1.55),
            baseA: clamp01(edgeFade * centerClear * (anchor.tint ? 0.72 : 0.92)),
            tint: anchor.tint,
          });
        }
      }
    }

    dotWaveNeedsRedraw = true;
  };

  const renderDotWave = (dt) => {
    if (!ctx || canvasW <= 0 || canvasH <= 0) return;

    // Fade dot-wave gently out once user has moved well into lower bands
    const showcaseEndY = showcaseTop + showcaseH;
    const fieldFade = clamp01(1 - smoothstep(showcaseEndY - vh * 0.4, showcaseEndY + vh * 0.3, smoothScrollY));
    if (fieldFade <= 0.01) {
      if (dotWaveNeedsRedraw) {
        ctx.clearRect(0, 0, canvasW, canvasH);
        dotWaveNeedsRedraw = false;
      }
      return;
    }

    ctx.clearRect(0, 0, canvasW, canvasH);

    const scrollDriftY = reducedMotion ? 0 : -(smoothScrollY * 0.08) % (canvasH * 0.45);
    const scrollPhase = reducedMotion ? 0 : smoothScrollY * 0.0022;
    const partRadius = 155;
    const kSpring = 18;
    const damp = Math.exp(-9 * dt);

    for (let i = 0; i < dots.length; i += 1) {
      const d = dots[i];
      const waveT = reducedMotion
        ? 0.55 + 0.35 * Math.sin(d.band * 0.58 + d.af * 6.2)
        : 0.5 + 0.5 * Math.sin(d.band * 0.58 + d.af * 6.2 - simTime * 0.85 + scrollPhase);

      const drawYBase = d.by + scrollDriftY * (d.tint ? 0.55 : 0.85);

      if (!reducedMotion && ptrActive && finePointer) {
        const dx = d.bx + d.ox - ptrX;
        const dy = drawYBase + d.oy - ptrY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.5 && dist < partRadius) {
          const push = (1 - dist / partRadius);
          const force = 260 * push * push;
          d.vx += (dx / dist) * force * dt;
          d.vy += (dy / dist) * force * dt;
        }
      }

      if (!reducedMotion) {
        d.vx = (d.vx - d.ox * kSpring * dt) * damp;
        d.vy = (d.vy - d.oy * kSpring * dt) * damp;
        d.ox = clamp(d.ox + d.vx * dt, -26, 26);
        d.oy = clamp(d.oy + d.vy * dt, -26, 26);
      } else {
        d.ox = 0;
        d.oy = 0;
      }

      const r = d.baseR * (0.6 + 0.62 * waveT);
      const tokenAlpha = d.tint ? dotAlphaAccent : dotAlphaPrimary;
      const alpha = d.baseA * tokenAlpha * (0.48 + 0.52 * waveT) * fieldFade;
      if (alpha < 0.015 || r < 0.35) continue;

      ctx.globalAlpha = alpha;
      ctx.fillStyle = d.tint ? dotColorTint : dotColorPrimary;
      ctx.beginPath();
      ctx.arc(d.bx + d.ox, drawYBase + d.oy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    dotWaveNeedsRedraw = true;
  };

  /* ------------------------------------------------------------------------
     3. Bilingual Localization Sync (EN + AR RTL)
     ------------------------------------------------------------------------ */
  const syncLocalization = () => {
    const lang = getDocLang();
    rtl = isRtlDoc();

    const headingEl = document.getElementById("showcase-heading");
    if (headingEl) {
      headingEl.textContent = resolveText(
        lang,
        "showcase.regionLabel",
        "Featured software preview",
        "استعراض البرامج المختارة"
      );
    }

    if (dotsWrap) {
      dotsWrap.setAttribute(
        "aria-label",
        resolveText(lang, "showcase.dotsLabel", "Switch featured screenshot", "تبديل لقطة البرنامج")
      );
    }

    const ctaText = resolveText(
      lang,
      "showcase.openProject",
      "Explore in Selected Work",
      "استكشف في الأعمال المختارة"
    );
    showcase.querySelectorAll("[data-ag-cap-cta]").forEach((span) => {
      span.textContent = ctaText;
    });

    for (const slide of SHOWCASE_SLIDES) {
      const titleEl = showcase.querySelector(`[data-ag-cap-title="${slide.index}"]`);
      const descEl = showcase.querySelector(`[data-ag-cap-desc="${slide.index}"]`);
      const dotBtn = dotBtns[slide.index];

      if (titleEl) {
        const rawTitle = resolveText(lang, slide.titleKey, slide.titleEn, slide.titleAr);
        titleEl.innerHTML = renderBidiHtml(rawTitle, lang);
      }
      if (descEl) {
        const rawDesc = resolveText(lang, slide.descKey, slide.descEn, slide.descAr);
        descEl.innerHTML = renderBidiHtml(rawDesc, lang);
      }
      if (dotBtn) {
        dotBtn.setAttribute("aria-label", lang === "ar" ? slide.dotAr : slide.dotEn);
      }
    }
  };

  /* ------------------------------------------------------------------------
     4. Measure Layout Geometry (Init & Resize Only — Zero Reads Inside rAF)
     ------------------------------------------------------------------------ */
  const measureGeometry = () => {
    vw = window.innerWidth || 1280;
    vh = window.innerHeight || 800;
    isMobile = vw < MOBILE_BREAKPOINT;
    rtl = isRtlDoc();

    const headerEl = document.querySelector(".site-header");
    headerH = headerEl ? headerEl.offsetHeight || 56 : 56;
    heroH = masthead.offsetHeight || Math.round(vh * 0.62);

    const scrollNow = window.scrollY || window.pageYOffset || 0;
    const rect = showcase.getBoundingClientRect();
    showcaseTop = rect.top + scrollNow;
    showcaseH = showcase.offsetHeight || Math.round(vh * 2.6);
    stickyH = showcaseSticky ? showcaseSticky.offsetHeight || Math.max(480, vh - headerH) : Math.max(480, vh - headerH);

    pinStartY = Math.max(180, showcaseTop - headerH);
    pinScrollable = Math.max(300, showcaseH - stickyH);

    rebuildDotField();
    applyScrollVisuals();
    if (reducedMotion) {
      renderDotWave(1 / 60);
    }
  };

  /* ------------------------------------------------------------------------
     5. Apply Scroll-Scrubbed Visual State (Transform, Opacity & Filter ONLY)
     ------------------------------------------------------------------------ */
  const syncActiveCaption = (nextIdx) => {
    if (nextIdx === activeSlideIdx) return;
    activeSlideIdx = nextIdx;

    captionEls.forEach((cap, idx) => {
      const active = idx === nextIdx;
      cap.classList.toggle("is-active", active);
      cap.setAttribute("aria-hidden", String(!active));
      const linkBtn = cap.querySelector("button, a");
      if (linkBtn) {
        linkBtn.setAttribute("tabindex", active ? "0" : "-1");
      }
    });

    dotBtns.forEach((btn, idx) => {
      const active = idx === nextIdx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  };

  const applyScrollVisuals = () => {
    const sy = smoothScrollY;

    // 1. Hero smooth scrubbed exit (0 -> pinStartY)
    const heroP = clamp01(sy / Math.max(240, pinStartY * 0.92));
    if (heroCopy) {
      if (reducedMotion) {
        // Reduced motion still stays subtly alive: <= 10px vertical shift + clean opacity/blur fade
        const dy = -heroP * 10;
        const op = clamp01(1 - heroP * 0.58);
        heroCopy.style.transform = `translate3d(0, ${dy.toFixed(2)}px, 0)`;
        heroCopy.style.opacity = op.toFixed(3);
      } else {
        const dy = -heroP * (isMobile ? 36 : 56);
        const sc = 1 - heroP * 0.045;
        const op = clamp01(1 - heroP * 0.82);
        heroCopy.style.transform = `translate3d(0, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
        heroCopy.style.opacity = op.toFixed(3);
      }
    }

    // 2. Product Window 3D Rise, Flatten & Expand (0 -> pinStartY) + Release (pinP 0.94 -> 1.0)
    const riseP = clamp01(sy / Math.max(180, pinStartY));
    const riseEase = 1 - Math.pow(1 - riseP, 2.15);

    const pinP = clamp01((sy - pinStartY) / pinScrollable);
    const releaseP = smoothstep(0.93, 1.0, pinP);

    if (reducedMotion) {
      // No 3D rotateX or big translations; crisp <= 10px rise + subtle blur/opacity clear
      const yPx = (1 - riseEase) * 10 - releaseP * 8;
      const blurPx = (1 - riseEase) * 2.5;
      const op = clamp01(0.76 + riseEase * 0.24 - releaseP * 0.14);
      windowFrame.style.transform = `translate3d(0, ${yPx.toFixed(2)}px, 0)`;
      windowFrame.style.opacity = op.toFixed(3);
      windowFrame.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : "none";
    } else {
      const maxRotX = isMobile ? 16 : 26;
      const startScale = isMobile ? 0.85 : 0.78;
      const startLiftVh = isMobile ? 6.5 : 10.5;

      const rotX = (1 - riseEase) * maxRotX;
      const scale = startScale + riseEase * (1 - startScale) - releaseP * 0.03;
      const yVh = (1 - riseEase) * startLiftVh;
      const releaseY = -releaseP * 22;

      windowFrame.style.transform =
        `perspective(1400px) translate3d(0, calc(${yVh.toFixed(3)}vh + ${releaseY.toFixed(2)}px), 0) ` +
        `rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      windowFrame.style.opacity = clamp01(0.92 + riseEase * 0.08).toFixed(3);
      windowFrame.style.filter = "none";
    }

    // 3. Glass Caption Deck & Progress Dots Reveal
    const deckP = smoothstep(0.45, 0.92, riseP);
    if (showcaseDeck) {
      const deckY = reducedMotion ? (1 - deckP) * 8 : (1 - deckP) * 22;
      const deckOp = clamp01(deckP * (1 - releaseP * 0.4));
      showcaseDeck.style.transform = `translate3d(0, ${deckY.toFixed(2)}px, 0)`;
      showcaseDeck.style.opacity = deckOp.toFixed(3);
    }

    // 4. Scrubbed 4-Screenshot Crossfade inside the Pinned Product Window
    const { weights, activeIdx } = computeSlideWeights(pinP);
    syncActiveCaption(activeIdx);

    for (let i = 0; i < slideEls.length; i += 1) {
      const el = slideEls[i];
      const w = weights[i] || 0;
      el.style.opacity = w.toFixed(4);
      if (reducedMotion) {
        const blur = (1 - w) * 4;
        el.style.transform = "none";
        el.style.filter = w > 0.01 && blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : "none";
      } else {
        const sc = 1 + (1 - w) * 0.032;
        el.style.transform = `scale(${sc.toFixed(4)})`;
        el.style.filter = "none";
      }
      el.classList.toggle("is-active", i === activeIdx);
    }

    // Scrub individual progress dot fills
    for (let i = 0; i < dotFills.length; i += 1) {
      const fill = dotFills[i];
      if (!fill) continue;
      const seg = SLIDE_BOUNDS[i];
      const fillP = clamp01((pinP - seg.start) / Math.max(0.01, seg.end - seg.start));
      fill.style.transform = `scaleX(${fillP.toFixed(4)})`;
    }
  };

  /* ------------------------------------------------------------------------
     6. Single Shared rAF Engine (Damped Scroll Follower + Edge Dot-Wave)
     ------------------------------------------------------------------------ */
  const tick = (now) => {
    rafId = 0;
    if (isTabHidden) {
      lastFrameTime = 0;
      return;
    }

    const rawDt = lastFrameTime ? (now - lastFrameTime) / 1000 : 1 / 60;
    const dt = clamp(rawDt, 0.004, 0.032);
    lastFrameTime = now;
    simTime += dt;

    // Buttery damped scroll follower (~0.15 lerp at 60fps, instant snap once < 0.25px)
    const alpha = reducedMotion ? 1 - Math.exp(-16 * dt) : 1 - Math.exp(-10.5 * dt);
    const delta = targetScrollY - smoothScrollY;
    if (Math.abs(delta) < 0.25) {
      smoothScrollY = targetScrollY;
    } else {
      smoothScrollY += delta * alpha;
    }

    applyScrollVisuals();

    const anyVisible = isHeroVisible || isShowcaseVisible;
    if (anyVisible && !reducedMotion) {
      renderDotWave(dt);
    }

    // Keep ticking while damped scroll is still settling OR while normal-motion halftone wave is visible
    const scrollSettled = Math.abs(targetScrollY - smoothScrollY) < 0.25;
    if (!scrollSettled || (anyVisible && !reducedMotion)) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      lastFrameTime = 0;
    }
  };

  const ensureLoop = () => {
    if (rafId || isTabHidden) return;
    lastFrameTime = 0;
    rafId = window.requestAnimationFrame(tick);
  };

  const stopLoop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastFrameTime = 0;
  };

  /* ------------------------------------------------------------------------
     7. Event Listeners: Passive Scroll, Pointer Parting, Progress Dots, Gallery Jump
     ------------------------------------------------------------------------ */
  const onScroll = () => {
    targetScrollY = window.scrollY || window.pageYOffset || 0;
    ensureLoop();
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  const onPointerMove = (event) => {
    if (reducedMotion || !finePointer || event.pointerType === "touch") return;
    ptrActive = true;
    ptrX = event.clientX;
    ptrY = event.clientY;
    if (isHeroVisible || isShowcaseVisible) {
      ensureLoop();
    }
  };

  const onPointerLeave = () => {
    ptrActive = false;
  };

  document.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerleave", onPointerLeave, { passive: true });

  // Interactive progress dots: jump smoothly to exact runway position for each screenshot
  const jumpToShowcaseSlide = (idx) => {
    const seg = SLIDE_BOUNDS[clamp(idx, 0, SLIDE_BOUNDS.length - 1)];
    if (!seg) return;
    const targetY = Math.round(pinStartY + seg.center * pinScrollable);
    window.scrollTo({
      top: targetY,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  dotBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => jumpToShowcaseSlide(idx));
  });

  if (dotsWrap) {
    dotsWrap.addEventListener("keydown", (event) => {
      const current = dotBtns.indexOf(document.activeElement);
      if (current === -1) return;
      let next = null;
      if (event.key === "ArrowRight") {
        next = rtl ? (current - 1 + dotBtns.length) % dotBtns.length : (current + 1) % dotBtns.length;
      } else if (event.key === "ArrowLeft") {
        next = rtl ? (current + 1) % dotBtns.length : (current - 1 + dotBtns.length) % dotBtns.length;
      } else if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = dotBtns.length - 1;
      }
      if (next !== null) {
        event.preventDefault();
        dotBtns[next].focus();
        jumpToShowcaseSlide(next);
      }
    });
  }

  // Caption CTA buttons jump straight into Selected Work gallery slide
  showcase.querySelectorAll("[data-showcase-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slideIdx = Number.parseInt(btn.getAttribute("data-showcase-goto") || "0", 10);
      if (!Number.isNaN(slideIdx)) {
        goToSlide(slideIdx, { scrollToSection: true, announce: true });
      }
    });
  });

  // Pause idle canvas loop when both hero and showcase are off-screen
  let io = null;
  if (typeof IntersectionObserver === "function") {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === masthead) isHeroVisible = entry.isIntersecting;
          if (entry.target === showcase) isShowcaseVisible = entry.isIntersecting;
        }
        if ((isHeroVisible || isShowcaseVisible) && !reducedMotion) {
          ensureLoop();
        }
      },
      { rootMargin: "120px 0px", threshold: 0 }
    );
    io.observe(masthead);
    io.observe(showcase);
  }

  const onVisibilityChange = () => {
    isTabHidden = Boolean(document.hidden);
    if (isTabHidden) {
      stopLoop();
    } else if (isHeroVisible || isShowcaseVisible) {
      ensureLoop();
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  // ResizeObserver (debounced to rAF)
  let resizeRaf = 0;
  const scheduleMeasure = () => {
    if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
    resizeRaf = window.requestAnimationFrame(() => {
      resizeRaf = 0;
      measureGeometry();
    });
  };

  let ro = null;
  if (typeof ResizeObserver === "function") {
    ro = new ResizeObserver(scheduleMeasure);
    ro.observe(masthead);
    ro.observe(showcase);
  } else {
    window.addEventListener("resize", scheduleMeasure, { passive: true });
  }

  // React to EN/AR lang/dir and Light/Dark theme toggles automatically
  let lastLang = getDocLang();
  let lastDir = document.documentElement.dir || "ltr";
  let lastTheme = document.documentElement.dataset.theme || "light";
  const docObserver = new MutationObserver(() => {
    const nextLang = getDocLang();
    const nextDir = document.documentElement.dir || "ltr";
    const nextTheme = document.documentElement.dataset.theme || "light";

    if (nextLang !== lastLang || nextDir !== lastDir) {
      lastLang = nextLang;
      lastDir = nextDir;
      syncLocalization();
      scheduleMeasure();
    }
    if (nextTheme !== lastTheme) {
      lastTheme = nextTheme;
      syncDotColors();
      if (reducedMotion) renderDotWave(1 / 60);
    }
  });
  docObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang", "dir", "data-theme"],
  });

  // React live to reduced-motion / pointer changes
  const reducedMq = window.matchMedia ? window.matchMedia(REDUCED_MOTION_MQ) : null;
  const fineMq = window.matchMedia ? window.matchMedia(FINE_POINTER_MQ) : null;
  const syncCapabilities = () => {
    reducedMotion = isReducedMotion();
    finePointer = isFinePointer();
    applyScrollVisuals();
    if (reducedMotion) {
      stopLoop();
      renderDotWave(1 / 60);
    } else if (isHeroVisible || isShowcaseVisible) {
      ensureLoop();
    }
  };
  if (reducedMq && typeof reducedMq.addEventListener === "function") {
    reducedMq.addEventListener("change", syncCapabilities);
  }
  if (fineMq && typeof fineMq.addEventListener === "function") {
    fineMq.addEventListener("change", syncCapabilities);
  }

  // Boot cleanly
  syncDotColors();
  syncLocalization();
  measureGeometry();
  masthead.classList.add("is-ag-ready");

  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
    document.fonts.ready.then(scheduleMeasure);
  }

  if (!reducedMotion) {
    ensureLoop();
  }

  return {
    refresh: () => {
      syncDotColors();
      syncLocalization();
      scheduleMeasure();
    },
    destroy: () => {
      stopLoop();
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      docObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (reducedMq && typeof reducedMq.removeEventListener === "function") {
        reducedMq.removeEventListener("change", syncCapabilities);
      }
      if (fineMq && typeof fineMq.removeEventListener === "function") {
        fineMq.removeEventListener("change", syncCapabilities);
      }
    },
  };
}

function autoMount() {
  initAntigravityExperience();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMount, { once: true });
  } else {
    autoMount();
  }
}
