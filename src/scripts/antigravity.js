/**
 * Round 9 Antigravity Hero, Motion Toggle & 60fps 3D Fold Product-Window Showcase — Ahmed Ammar (@byahmadammar)
 * - Scroll-LINKED choreography (3D fold -> flatten window, hero exit, 4 real screenshot crossfades)
 *   runs at FULL strength by default for all visitors, including OS prefers-reduced-motion: reduce.
 *   OS reduce suppresses ONLY autoplay/idle animations (hero auto-entrance, idle canvas drift).
 * - Header #motion-toggle button (localStorage["motion"] = "full" | "calm", default "full") lets any
 *   visitor opt into Calm mode (flat window, <= 10px settling shifts, pure opacity crossfades).
 * - Strict 60fps perf discipline:
 *   - Zero backdrop-filter on scrolling cards, zero filter/blur animation (transform + opacity ONLY).
 *   - Subscribes to story.js's single shared rAF loop when available (1 rAF loop total).
 *   - Zero layout reads inside rAF (all rects cached on init + ResizeObserver).
 *   - Hero halftone dot-wave Canvas scoped strictly inside #masthead, DPR capped at 1.5 (1 on mobile/coarse),
 *     halved dot count on mobile/coarse, redraws ONLY when hero is in view AND (scrolling or pointer moved)
 *     — never during showcase pin and never idling.
 *   - Strict CSP safe (CSSOM only), full EN/AR RTL support, and accessible keyboard controls.
 */

import { UI_ICONS } from "../data/icons.js";
import { getTranslation } from "./i18n-controller.js";
import { renderBidiHtml } from "./sanitize.js";
import * as Story from "./story.js";

const REDUCED_MOTION_MQ = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_MQ = "(hover: hover) and (pointer: fine)";
const MOTION_STORAGE_KEY = "motion";
const MOBILE_BREAKPOINT = 900;

const FALLBACK_MOTION_FULL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 10c2.2-4.2 4.8-4.2 7 0s4.8 4.2 7 0"/><circle cx="10" cy="10" r="1.4" fill="currentColor" stroke="none"/></svg>`;
const FALLBACK_MOTION_CALM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 10h13"/><circle cx="10" cy="10" r="1.6" fill="currentColor" stroke="none"/></svg>`;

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

// Dynamic pinned progress ranges (0.00 -> 0.96) for any showcase slide count (N = 1, 2, 4, ...)
function buildSlideBounds(count) {
  if (count <= 1) {
    return [{ start: 0.0, end: 1.0, center: 0.5 }];
  }
  if (count === 2) {
    return [
      { start: 0.0, end: 0.48, center: 0.2 },
      { start: 0.48, end: 0.96, center: 0.74 },
    ];
  }
  if (count === 4) {
    return [
      { start: 0.0, end: 0.22, center: 0.1 },
      { start: 0.22, end: 0.48, center: 0.35 },
      { start: 0.48, end: 0.74, center: 0.61 },
      { start: 0.74, end: 0.96, center: 0.86 },
    ];
  }
  const span = 0.96 / count;
  return Array.from({ length: count }, (_, i) => ({
    start: i * span,
    end: (i + 1) * span,
    center: (i + 0.5) * span,
  }));
}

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

function isOsReducedMotion() {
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

export function getStoredMotionMode() {
  try {
    const val = window.localStorage.getItem(MOTION_STORAGE_KEY);
    return val === "calm" || val === "full" ? val : null;
  } catch {
    return null;
  }
}

export function getCurrentMotionMode() {
  const stored = getStoredMotionMode();
  if (stored) return stored;
  const attr = document.documentElement.dataset.motion;
  if (attr === "calm" || attr === "full") return attr;
  return "full";
}

export function applyMotionMode(mode, { persist = false } = {}) {
  const normalized = mode === "calm" ? "calm" : "full";
  document.documentElement.dataset.motion = normalized;

  if (persist) {
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage errors cleanly in restricted contexts
    }
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("portfolio:motionchange", {
        detail: { motion: normalized, mode: normalized },
      })
    );
  }

  return normalized;
}

function computeSlideWeights(pinP, bounds) {
  const count = bounds.length;
  if (count <= 1) {
    return { weights: [1], activeIdx: 0 };
  }

  const p = clamp01(pinP);
  const transitions = new Array(count - 1);
  for (let i = 0; i < count - 1; i += 1) {
    const edge = bounds[i].end;
    transitions[i] = smoothstep(edge - CROSSFADE_HALF, edge + CROSSFADE_HALF, p);
  }

  const weights = new Array(count);
  weights[0] = 1 - transitions[0];
  for (let i = 1; i < count - 1; i += 1) {
    weights[i] = transitions[i - 1] * (1 - transitions[i]);
  }
  weights[count - 1] = transitions[count - 2];

  let activeIdx = 0;
  let best = -1;
  for (let i = 0; i < count; i += 1) {
    if (weights[i] > best) {
      best = weights[i];
      activeIdx = i;
    }
  }

  return { weights, activeIdx };
}

function initMotionToggleControl() {
  const btn = document.getElementById("motion-toggle");
  const announcer = document.getElementById("a11y-announcer");
  let mode = applyMotionMode(getCurrentMotionMode(), { persist: false });

  const renderButton = () => {
    if (!btn) return;
    const lang = getDocLang();
    const isCalm = mode === "calm";
    const iconFull = UI_ICONS.motionFull || UI_ICONS.motion || FALLBACK_MOTION_FULL_SVG;
    const iconCalm = UI_ICONS.motionCalm || UI_ICONS.motionQuiet || FALLBACK_MOTION_CALM_SVG;
    btn.innerHTML = isCalm ? iconCalm : iconFull;

    const label = isCalm
      ? resolveText(
          lang,
          "motion.toggle.ariaCalm",
          "Motion: Calm (switch to Full motion)",
          "الحركة: هادئة (التبديل إلى الحركة الكاملة)"
        )
      : resolveText(
          lang,
          "motion.toggle.ariaFull",
          "Motion: Full (switch to Calm motion)",
          "الحركة: كاملة (التبديل إلى الحركة الهادئة)"
        );

    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", String(isCalm));
  };

  const toggle = () => {
    mode = applyMotionMode(mode === "calm" ? "full" : "calm", { persist: true });
    renderButton();
    if (announcer) {
      const lang = getDocLang();
      const msg =
        mode === "calm"
          ? resolveText(lang, "motion.toggle.announceCalm", "Calm motion enabled", "تم تفعيل الحركة الهادئة")
          : resolveText(lang, "motion.toggle.announceFull", "Full scroll motion enabled", "تم تفعيل الحركة الكاملة");
      announcer.textContent = "";
      window.requestAnimationFrame(() => {
        announcer.textContent = msg;
      });
    }
  };

  renderButton();
  if (btn) {
    btn.addEventListener("click", toggle);
  }

  return {
    getMode: () => mode,
    refreshLabels: renderButton,
    destroy: () => {
      if (btn) btn.removeEventListener("click", toggle);
    },
  };
}

export function initAntigravityExperience() {
  const masthead = document.getElementById("masthead");
  const canvas = document.getElementById("antigravity-stage");
  const heroCopy = document.getElementById("hero-stage-copy");
  const showcase = document.getElementById("showcase");
  const showcaseSticky = document.getElementById("showcase-sticky");
  const windowFrame = document.getElementById("showcase-window");
  const windowShadow = document.getElementById("showcase-window-shadow");
  const showcaseDeck = document.getElementById("showcase-deck");
  const dotsWrap = document.getElementById("showcase-dots");

  if (!masthead || !showcase || !windowFrame) return null;
  if (showcase.dataset.agMounted === "true") return null;
  showcase.dataset.agMounted = "true";

  const motionToggle = initMotionToggleControl();

  const slideEls = Array.from(windowFrame.querySelectorAll(".ag-window-slide"));
  const captionEls = showcaseDeck ? Array.from(showcaseDeck.querySelectorAll(".ag-caption-item")) : [];
  const dotBtns = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".ag-dot")) : [];
  const dotFills = dotBtns.map((btn) => btn.querySelector(".ag-dot-fill"));
  const slideBounds = buildSlideBounds(Math.max(1, slideEls.length));
  const isProjectPage =
    document.documentElement.dataset.page === "project" ||
    Boolean(document.body && document.body.dataset.projectSlug);

  let osReduced = isOsReducedMotion();
  let calmMode = getCurrentMotionMode() === "calm";
  let finePointer = isFinePointer();
  let isMobile = (window.innerWidth || 1280) < MOBILE_BREAKPOINT;
  let rtl = isRtlDoc();

  // Cached layout geometry (updated ONLY on init / ResizeObserver — ZERO reads inside rAF)
  let vw = window.innerWidth || 1280;
  let vh = window.innerHeight || 800;
  let headerH = 56;
  let heroW = vw;
  let heroH = 480;
  let heroPageTop = 56;
  let heroPageLeft = 0;
  let showcaseTop = 536;
  let showcaseH = 2600;
  let stickyH = 844;
  let pinStartY = 480;
  let foldEndY = 740;
  let pinScrollable = 1756;

  // Damped scroll follower state (reversible both directions)
  let targetScrollY = window.scrollY || window.pageYOffset || 0;
  let smoothScrollY = targetScrollY;
  let activeSlideIdx = 0;

  // Visibility & shared-loop gating
  let isHeroVisible = true;
  let isShowcaseVisible = true;
  let isTabHidden = Boolean(document.hidden);
  let usingSharedLoop = false;
  let fallbackRafId = 0;
  let lastFrameTime = 0;

  // Pointer state inside #masthead (only triggers canvas redraw while moving inside hero)
  let ptrActive = false;
  let ptrHeroX = -999;
  let ptrHeroY = -999;
  let canvasDirty = true;
  let dotMotionEnergy = 0;

  // Hero-scoped halftone dot-wave Canvas (dots only, zero lines, never renders during showcase pin)
  const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
  let canvasW = 0;
  let canvasH = 0;
  let canvasDpr = 1;
  let primaryDots = [];
  let accentDots = [];
  let dotColorPrimary = "#FFFFFF";
  let dotColorAccent = "#0096FD";
  let dotAlphaPrimary = 0.62;
  let dotAlphaAccent = 0.24;

  /* ------------------------------------------------------------------------
     1. Read Theme-Aware Halftone Dot Colors from Round 7/9 CSS Tokens
     ------------------------------------------------------------------------ */
  const syncDotColors = () => {
    const cs = window.getComputedStyle(document.documentElement);
    const isDark = document.documentElement.dataset.theme === "dark";
    const tokenPrimary = cs.getPropertyValue("--dot-wave-color").trim();
    const tokenAccent = cs.getPropertyValue("--dot-wave-accent").trim();
    const rawAlpha = Number.parseFloat(cs.getPropertyValue("--dot-wave-alpha").trim());
    const rawAccentAlpha = Number.parseFloat(cs.getPropertyValue("--dot-wave-accent-alpha").trim());

    dotColorPrimary = tokenPrimary || (isDark ? "#7CCBFF" : "#FFFFFF");
    dotColorAccent = tokenAccent || "#0096FD";
    dotAlphaPrimary = Number.isFinite(rawAlpha) ? rawAlpha : isDark ? 0.42 : 0.68;
    dotAlphaAccent = Number.isFinite(rawAccentAlpha) ? rawAccentAlpha : isDark ? 0.34 : 0.24;
    canvasDirty = true;
  };

  /* ------------------------------------------------------------------------
     2. Build Lean Edge Halftone Dot-Wave Field (Scoped Strictly to #masthead)
     ------------------------------------------------------------------------ */
  const rebuildDotField = () => {
    if (!canvas || !ctx) return;
    const coarse = isMobile || !finePointer;
    canvasDpr = coarse ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    canvasW = Math.max(1, Math.round(heroW));
    canvasH = Math.max(1, Math.round(heroH));

    canvas.width = Math.max(1, Math.round(canvasW * canvasDpr));
    canvas.height = Math.max(1, Math.round(canvasH * canvasDpr));
    ctx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);

    primaryDots = [];
    accentDots = [];

    // Halved dot count on coarse/mobile for silky 60fps under 4x CPU throttle
    const rings = coarse ? 6 : 11;
    const perRing = coarse ? 9 : 16;

    const anchors = [
      {
        cx: rtl ? -canvasW * 0.05 : canvasW * 1.05,
        cy: -canvasH * 0.12,
        minR: Math.min(canvasW, canvasH) * 0.16,
        maxR: Math.min(canvasW, canvasH) * (coarse ? 0.68 : 0.86),
        aStart: rtl ? 0.04 : Math.PI * 0.52,
        aEnd: rtl ? Math.PI * 0.48 : Math.PI * 0.96,
        accent: rtl,
      },
      {
        cx: rtl ? canvasW * 1.04 : -canvasW * 0.04,
        cy: canvasH * 1.08,
        minR: Math.min(canvasW, canvasH) * 0.14,
        maxR: Math.min(canvasW, canvasH) * (coarse ? 0.56 : 0.72),
        aStart: rtl ? Math.PI * 1.04 : -Math.PI * 0.46,
        aEnd: rtl ? Math.PI * 1.46 : -Math.PI * 0.04,
        accent: !rtl,
      },
    ];

    for (const anchor of anchors) {
      const targetBucket = anchor.accent ? accentDots : primaryDots;
      for (let rIdx = 0; rIdx < rings; rIdx += 1) {
        const rf = rIdx / Math.max(1, rings - 1);
        const radius = anchor.minR + rf * (anchor.maxR - anchor.minR);
        const edgeFade = Math.sin(rf * Math.PI) * (1 - rf * 0.32);
        if (edgeFade < 0.1) continue;

        const count = Math.max(5, Math.round(perRing * (0.55 + rf * 0.6)));
        for (let aIdx = 0; aIdx < count; aIdx += 1) {
          const af = aIdx / Math.max(1, count - 1);
          const angle = anchor.aStart + af * (anchor.aEnd - anchor.aStart);
          const waveRadial = Math.sin(af * Math.PI * 3 + rIdx * 0.4) * (coarse ? 6 : 12);
          const bx = anchor.cx + Math.cos(angle) * (radius + waveRadial);
          const by = anchor.cy + Math.sin(angle) * (radius + waveRadial);

          if (bx < -16 || bx > canvasW + 16 || by < -16 || by > canvasH + 16) continue;

          // Keep central headline & CTA corridor calm
          const dxCenter = (bx - canvasW * 0.5) / (canvasW * 0.34);
          const dyCenter = (by - canvasH * 0.48) / (canvasH * 0.4);
          const centerClear = smoothstep(0.76, 1.32, Math.hypot(dxCenter, dyCenter));
          if (centerClear < 0.06) continue;

          targetBucket.push({
            bx,
            by,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            phase: rIdx * 0.58 + af * 6.2,
            baseR: (coarse ? 1.45 : 1.7) + (1 - rf) * (coarse ? 1.1 : 1.5),
            baseA: clamp01(edgeFade * centerClear * (anchor.accent ? 0.78 : 0.94)),
          });
        }
      }
    }

    canvasDirty = true;
  };

  /**
   * Draw halftone dot-wave ONLY when hero is visible AND (dirty, scrolling in hero, or cursor parting).
   * Never runs during showcase pin and never runs idle loops.
   */
  const renderDotWave = (dt, isScrollingInHero) => {
    if (!ctx || canvasW <= 0 || canvasH <= 0 || !isHeroVisible) return;
    if (!canvasDirty && !isScrollingInHero && dotMotionEnergy <= 0.01) return;

    ctx.clearRect(0, 0, canvasW, canvasH);

    const scrollPhase = calmMode ? 0 : smoothScrollY * 0.0042;
    const allowCursorPart = !calmMode && !osReduced && ptrActive && finePointer;
    const partRadius = 140;
    const kSpring = 20;
    const damp = Math.exp(-10 * dt);

    let maxEnergy = 0;

    const drawBucket = (bucket, fillStyle, tokenAlpha) => {
      if (bucket.length === 0) return;
      ctx.fillStyle = fillStyle;
      for (let i = 0; i < bucket.length; i += 1) {
        const d = bucket[i];
        const waveT = 0.5 + 0.5 * Math.sin(d.phase + scrollPhase);

        if (allowCursorPart) {
          const dx = d.bx + d.ox - ptrHeroX;
          const dy = d.by + d.oy - ptrHeroY;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.5 && dist < partRadius) {
            const push = 1 - dist / partRadius;
            const force = 260 * push * push;
            d.vx += (dx / dist) * force * dt;
            d.vy += (dy / dist) * force * dt;
          }
        }

        if (Math.abs(d.ox) > 0.05 || Math.abs(d.oy) > 0.05 || Math.abs(d.vx) > 0.1 || Math.abs(d.vy) > 0.1) {
          d.vx = (d.vx - d.ox * kSpring * dt) * damp;
          d.vy = (d.vy - d.oy * kSpring * dt) * damp;
          d.ox = clamp(d.ox + d.vx * dt, -24, 24);
          d.oy = clamp(d.oy + d.vy * dt, -24, 24);
          const e = Math.abs(d.ox) + Math.abs(d.oy) + Math.abs(d.vx) * 0.05 + Math.abs(d.vy) * 0.05;
          if (e > maxEnergy) maxEnergy = e;
        } else {
          d.ox = 0;
          d.oy = 0;
          d.vx = 0;
          d.vy = 0;
        }

        const r = d.baseR * (0.62 + 0.58 * waveT);
        const alpha = d.baseA * tokenAlpha * (0.48 + 0.52 * waveT);
        if (alpha < 0.015 || r < 0.35) continue;

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(d.bx + d.ox, d.by + d.oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawBucket(primaryDots, dotColorPrimary, dotAlphaPrimary);
    drawBucket(accentDots, dotColorAccent, dotAlphaAccent);
    ctx.globalAlpha = 1;

    dotMotionEnergy = maxEnergy;
    canvasDirty = false;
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

    const pageLinkText = resolveText(
      lang,
      "project.page.projectPageLink",
      "Project page",
      "صفحة المشروع"
    );
    showcase.querySelectorAll("[data-ag-cap-page-link]").forEach((span) => {
      span.textContent = pageLinkText;
    });

    if (!isProjectPage) {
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
    } else {
      const slug = (
        document.documentElement.dataset.projectSlug ||
        document.body?.dataset?.projectSlug ||
        ""
      ).toLowerCase();
      const projectSlides = {
        aegisfiles: [
          {
            titleEn: "AegisFiles · Windows 11 Workspace",
            titleAr: "AegisFiles · مساحة عمل Windows 11",
            descEn:
              "Portable GPUI + Direct3D 11 workspace with Everything WM_COPYDATA search, streaming SHA-256 verification, and zero Registry writes.",
            descAr:
              "مساحة عمل محمولة بـ GPUI و Direct3D 11 مع بحث Everything IPC والتحقق المباشر بـ SHA-256 بدون أي كتابة في Registry.",
          },
          {
            titleEn: "AegisFiles · Native Arabic RTL",
            titleAr: "AegisFiles · واجهة عربية RTL أصيلة",
            descEn:
              "Mirrored right-to-left interface with Smart Arabic search normalization, F2 BiDi isolate-mark cleanup, and .rnj v2 recovery journals.",
            descAr:
              "واجهة عربية RTL أصيلة مع توحيد أحرف البحث العربي وتنظيف علامات BiDi عند F2 وسجلات استرداد .rnj v2.",
          },
        ],
        buildreap: [
          {
            titleEn: "BuildReap · Desktop GUI",
            titleAr: "BuildReap · واجهة سطح المكتب",
            descEn:
              "Bilingual EN/AR egui interface reporting true physical NTFS reclaim bytes across 74 verified ecosystem and local AI cache rules.",
            descAr:
              "واجهة egui ثنائية اللغة تحسب المساحة الفعلية على NTFS عبر 74 قاعدة موثّقة لمخلفات البناء وكاش النماذج المحلية.",
          },
          {
            titleEn: "BuildReap · Terminal TUI",
            titleAr: "BuildReap · واجهة الطرفية TUI",
            descEn:
              "Single static-CRT binary uniting egui desktop, ratatui TUI, clap CLI, and guarded stdio MCP with SHA-256 signed dry-run plans.",
            descAr:
              "ملف محمول واحد بـ Static-CRT يجمع egui و ratatui TUI و CLI وخادم MCP مع خطط معاينة موقّعة بـ SHA-256.",
          },
        ],
        agentscrub: [
          {
            titleEn: "Terminal Log Compression & Redaction",
            titleAr: "ضغط سجلات الطرفية وإخفاء الأسرار",
            descEn:
              "Strips ANSI spinner floods and collapses repetitive INFO bursts while keeping compiler diagnostics intact and redacting leaked credentials.",
            descAr:
              "يزيل ضوضاء ANSI وشرائط التقدم ويضغط سطور INFO المتكررة مع الحفاظ على أخطاء البناء وإخفاء مفاتيح API وبيانات الدخول.",
          },
          {
            titleEn: "Guarded MCP stdio Server & Safety Rules",
            titleAr: "خادم MCP عبر stdio وقواعد الأمان",
            descEn:
              "Optional local stdio MCP server with 25+ secret rules + Shannon entropy checks, zero runtime dependencies, and opt-in execution (--allow-exec).",
            descAr:
              "خادم MCP محلي اختياري عبر stdio مع أكثر من 25 قاعدة لكشف الأسرار وتحليل Entropy وسياسة forbid(unsafe_code) وتنفيذ اختياري عبر --allow-exec.",
          },
        ],
        clipaegis: [
          {
            titleEn: "RAM-Only Secret Firewall & Encrypted Vault",
            titleAr: "فلتر أسرار بالذاكرة وخزنة مشفرة",
            descEn:
              "Filters 65 secret patterns plus Luhn and BIP-39 in RAM before disk persistence, wrapping vault keys with Windows DPAPI + AES-256-GCM.",
            descAr:
              "يفلتر 65 نمطًا من الأسرار مع Luhn و BIP-39 في الذاكرة قبل الحفظ على القرص ويشفر الخزنة بـ DPAPI و AES-256-GCM مع مسح طارئ في 9.52 ms.",
          },
          {
            titleEn: "Redacting Local MCP Server",
            titleAr: "خادم MCP محلي مع إخفاء الأسرار",
            descEn:
              "Exposes encrypted clipboard search over local stdio with zero open ports while ensuring raw secrets are never persisted or returned to agents.",
            descAr:
              "يوفر بحثًا محليًا في الحافظة المشفرة عبر stdio بدون منافذ مفتوحة مع ضمان عدم حفظ أو إرجاع أي سر خام لوكلاء البرمجة.",
          },
        ],
      }[slug];

      if (projectSlides) {
        projectSlides.forEach((ps, idx) => {
          const titleEl = showcase.querySelector(`[data-project-slide-title="${idx}"]`);
          const descEl = showcase.querySelector(`[data-project-slide-desc="${idx}"]`);
          const dotBtn = dotBtns[idx];
          const title = lang === "ar" ? ps.titleAr : ps.titleEn;
          const desc = lang === "ar" ? ps.descAr : ps.descEn;
          if (titleEl) titleEl.innerHTML = renderBidiHtml(title, lang);
          if (descEl) descEl.innerHTML = renderBidiHtml(desc, lang);
          if (dotBtn) dotBtn.setAttribute("aria-label", `0${idx + 1}: ${title}`);
        });
      }
    }

    motionToggle.refreshLabels();
  };

  /* ------------------------------------------------------------------------
     4. Measure Layout Geometry (Init & ResizeObserver ONLY — Zero Reads in rAF)
     ------------------------------------------------------------------------ */
  const measureGeometry = () => {
    vw = window.innerWidth || 1280;
    vh = window.innerHeight || 800;
    isMobile = vw < MOBILE_BREAKPOINT;
    rtl = isRtlDoc();

    const headerEl = document.querySelector(".site-header");
    headerH = headerEl ? headerEl.offsetHeight || 56 : 56;

    const scrollNow = window.scrollY || window.pageYOffset || 0;
    const heroRect = masthead.getBoundingClientRect();
    heroW = heroRect.width || vw;
    heroH = heroRect.height || Math.round(vh * 0.56);
    heroPageTop = heroRect.top + scrollNow;
    heroPageLeft = heroRect.left + (window.scrollX || window.pageXOffset || 0);

    const scRect = showcase.getBoundingClientRect();
    showcaseTop = scRect.top + scrollNow;
    showcaseH = showcase.offsetHeight || Math.round(vh * 2.8);
    stickyH = showcaseSticky ? showcaseSticky.offsetHeight || Math.max(480, vh - headerH) : Math.max(480, vh - headerH);

    pinStartY = Math.max(180, showcaseTop - headerH);
    // Straighten dramatically over the first ~84% of a viewport (0deg by y <= 0.9vh)
    foldEndY = Math.max(pinStartY, Math.round(vh * (isMobile ? 0.8 : 0.84)));
    pinScrollable = Math.max(300, showcaseH - stickyH);

    rebuildDotField();
    applyScrollVisuals();
    renderDotWave(1 / 60, false);
  };

  /* ------------------------------------------------------------------------
     5. Apply Scroll-Scrubbed Visuals (Pure Transform + Opacity ONLY — Zero Filter/Blur)
     ------------------------------------------------------------------------ */
  const syncActiveCaption = (nextIdx) => {
    if (nextIdx === activeSlideIdx) return;
    activeSlideIdx = nextIdx;

    captionEls.forEach((cap, idx) => {
      const active = idx === nextIdx;
      cap.classList.toggle("is-active", active);
      cap.setAttribute("aria-hidden", String(!active));
      cap.querySelectorAll("button, a").forEach((ctrl) => {
        ctrl.setAttribute("tabindex", active ? "0" : "-1");
      });
    });

    dotBtns.forEach((btn, idx) => {
      const active = idx === nextIdx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  };

  const prevStyles = {
    heroT: "",
    heroO: "",
    winT: "",
    winO: "",
    shT: "",
    shO: "",
    deckT: "",
    deckO: "",
    slideO: new Array(slideEls.length).fill(""),
    slideT: new Array(slideEls.length).fill(""),
    dotT: new Array(dotFills.length).fill(""),
  };

  const applyScrollVisuals = () => {
    const sy = smoothScrollY;

    // 1. Hero scrubbed exit (FULL strength in Full mode including OS reduce; gentle <=10px in Calm mode)
    const heroP = clamp01(sy / Math.max(220, pinStartY * 0.95));
    if (heroCopy) {
      let nextHeroT;
      let nextHeroO;
      if (calmMode) {
        const dy = -heroP * 10;
        nextHeroT = `translate3d(0, ${dy.toFixed(2)}px, 0)`;
        nextHeroO = clamp01(1 - heroP * 0.58).toFixed(3);
      } else {
        const dy = -heroP * (isMobile ? 42 : 64);
        const sc = 1 - heroP * 0.05;
        nextHeroT = `translate3d(0, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
        nextHeroO = clamp01(1 - heroP * 0.86).toFixed(3);
      }
      if (nextHeroT !== prevStyles.heroT) {
        heroCopy.style.transform = nextHeroT;
        prevStyles.heroT = nextHeroT;
      }
      if (nextHeroO !== prevStyles.heroO) {
        heroCopy.style.opacity = nextHeroO;
        prevStyles.heroO = nextHeroO;
      }
    }

    // 2. Unmissable 3D Fold -> Flatten Product Window (runs at FULL strength even under OS reduce!)
    //    Desktop: rotateX(42deg -> 0deg), scale(0.72 -> 1.0), perspective(1100px), transform-origin: center bottom
    //    Mobile:  rotateX(32deg -> 0deg), scale(0.78 -> 1.0), perspective(1100px), transform-origin: center bottom
    const foldP = clamp01(sy / Math.max(220, foldEndY));
    const foldEase = 1 - Math.pow(1 - foldP, 1.85);

    const crossfadeStartY = Math.max(pinStartY, foldEndY - 80);
    const crossfadeRange = Math.max(300, showcaseTop + showcaseH - stickyH - crossfadeStartY);
    const pinP = clamp01((sy - crossfadeStartY) / crossfadeRange);
    const releaseP = smoothstep(0.94, 1.0, pinP);

    let nextWinT;
    let nextWinO;
    let nextShO = "0";
    let nextShT = "scale3d(1, 1, 1)";

    if (calmMode) {
      const yPx = (1 - foldEase) * 10 - releaseP * 8;
      nextWinT = `translate3d(0, ${yPx.toFixed(2)}px, 0)`;
      nextWinO = clamp01(0.78 + foldEase * 0.22 - releaseP * 0.14).toFixed(3);
    } else {
      const maxRotX = isMobile ? 32 : 42;
      const startScale = isMobile ? 0.78 : 0.72;
      const startLiftVh = isMobile ? -4.5 : -11.5;

      const rotX = (1 - foldEase) * maxRotX;
      const scale = startScale + foldEase * (1 - startScale) - releaseP * 0.025;
      const totalY = ((1 - foldEase) * startLiftVh * vh) / 100 - releaseP * 20;

      nextWinT =
        `perspective(1100px) translate3d(0, ${totalY.toFixed(2)}px, 0) ` +
        `rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      nextWinO = clamp01(0.92 + foldEase * 0.08).toFixed(3);

      nextShO = clamp01((1 - foldEase * 0.62) * (1 - releaseP)).toFixed(3);
      nextShT = `scale3d(${(0.78 + foldEase * 0.18).toFixed(3)}, 1, 1)`;
    }

    if (nextWinT !== prevStyles.winT) {
      windowFrame.style.transform = nextWinT;
      prevStyles.winT = nextWinT;
    }
    if (nextWinO !== prevStyles.winO) {
      windowFrame.style.opacity = nextWinO;
      prevStyles.winO = nextWinO;
    }
    if (windowShadow) {
      if (nextShO !== prevStyles.shO) {
        windowShadow.style.opacity = nextShO;
        prevStyles.shO = nextShO;
      }
      if (nextShT !== prevStyles.shT) {
        windowShadow.style.transform = nextShT;
        prevStyles.shT = nextShT;
      }
    }

    // 3. Glass Caption Deck & Progress Dots Reveal
    const deckP = smoothstep(0.42, 0.92, foldP);
    if (showcaseDeck) {
      const deckY = calmMode ? (1 - deckP) * 8 : (1 - deckP) * 24;
      const nextDeckT = `translate3d(0, ${deckY.toFixed(2)}px, 0)`;
      const nextDeckO = clamp01(deckP * (1 - releaseP * 0.45)).toFixed(3);
      if (nextDeckT !== prevStyles.deckT) {
        showcaseDeck.style.transform = nextDeckT;
        prevStyles.deckT = nextDeckT;
      }
      if (nextDeckO !== prevStyles.deckO) {
        showcaseDeck.style.opacity = nextDeckO;
        prevStyles.deckO = nextDeckO;
      }
    }

    // 4. Scrubbed N-Slide Crossfade inside Pinned Product Window (Transform + Opacity ONLY!)
    const { weights, activeIdx } = computeSlideWeights(pinP, slideBounds);
    syncActiveCaption(activeIdx);

    for (let i = 0; i < slideEls.length; i += 1) {
      const el = slideEls[i];
      const w = weights[i] || 0;
      const nextO = w.toFixed(3);
      const nextT = calmMode ? "none" : `scale(${(1 + (1 - w) * 0.028).toFixed(4)})`;
      if (nextO !== prevStyles.slideO[i]) {
        el.style.opacity = nextO;
        prevStyles.slideO[i] = nextO;
      }
      if (nextT !== prevStyles.slideT[i]) {
        el.style.transform = nextT;
        prevStyles.slideT[i] = nextT;
      }
      el.classList.toggle("is-active", i === activeIdx);
    }

    // Scrub progress dot fills
    for (let i = 0; i < dotFills.length; i += 1) {
      const fill = dotFills[i];
      const seg = slideBounds[i];
      if (!fill || !seg) continue;
      const fillP = clamp01((pinP - seg.start) / Math.max(0.01, seg.end - seg.start));
      const nextDotT = `scaleX(${fillP.toFixed(3)})`;
      if (nextDotT !== prevStyles.dotT[i]) {
        fill.style.transform = nextDotT;
        prevStyles.dotT[i] = nextDotT;
      }
    }
  };

  /* ------------------------------------------------------------------------
     6. Single Shared rAF Integration (Zero Idle Loops, Zero Duplicate rAF)
     ------------------------------------------------------------------------ */
  const stepFrame = ({ dt, targetScrollY: sharedTarget, smoothScrollY: sharedSmooth }) => {
    if (isTabHidden) return false;

    const prevScroll = smoothScrollY;
    if (typeof sharedSmooth === "number") {
      targetScrollY = sharedTarget;
      smoothScrollY = sharedSmooth;
    } else {
      const alpha = calmMode ? 1 - Math.exp(-16 * dt) : 1 - Math.exp(-11 * dt);
      const delta = targetScrollY - smoothScrollY;
      smoothScrollY = Math.abs(delta) < 0.25 ? targetScrollY : smoothScrollY + delta * alpha;
    }

    const scrollChanged = Math.abs(smoothScrollY - prevScroll) > 0.05 || Math.abs(targetScrollY - smoothScrollY) >= 0.25;
    if (scrollChanged && (isShowcaseVisible || isHeroVisible || smoothScrollY < showcaseTop + showcaseH + 120)) {
      applyScrollVisuals();
    }

    // Canvas ONLY redraws when hero is in view AND (actively scrolling in hero OR cursor parting)
    const scrollingInHero = scrollChanged && smoothScrollY < pinStartY + 120;
    if (isHeroVisible && (canvasDirty || scrollingInHero || dotMotionEnergy > 0.01)) {
      renderDotWave(dt, scrollingInHero);
    }

    return Math.abs(targetScrollY - smoothScrollY) >= 0.25 || (isHeroVisible && dotMotionEnergy > 0.01);
  };

  const fallbackTick = (now) => {
    fallbackRafId = 0;
    if (isTabHidden) {
      lastFrameTime = 0;
      return;
    }
    const rawDt = lastFrameTime ? (now - lastFrameTime) / 1000 : 1 / 60;
    const dt = clamp(rawDt, 0.004, 0.032);
    lastFrameTime = now;

    const keepGoing = stepFrame({ dt });
    if (keepGoing) {
      fallbackRafId = window.requestAnimationFrame(fallbackTick);
    } else {
      lastFrameTime = 0;
    }
  };

  const wakeLoop = () => {
    if (isTabHidden) return;
    if (usingSharedLoop && typeof Story.wakeSharedLoop === "function") {
      Story.wakeSharedLoop();
      return;
    }
    if (!fallbackRafId) {
      lastFrameTime = 0;
      fallbackRafId = window.requestAnimationFrame(fallbackTick);
    }
  };

  // Subscribe to story.js's single shared rAF loop when available (1 rAF loop total!)
  let unregisterShared = null;
  if (typeof Story.registerFrameConsumer === "function") {
    usingSharedLoop = true;
    unregisterShared = Story.registerFrameConsumer(stepFrame);
  }

  /* ------------------------------------------------------------------------
     7. Passive Scroll, Hero Pointer Parting, Progress Dots & Gallery Navigation
     ------------------------------------------------------------------------ */
  const onScroll = () => {
    targetScrollY = window.scrollY || window.pageYOffset || 0;
    wakeLoop();
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  const onMastheadPointerMove = (event) => {
    if (calmMode || osReduced || !finePointer || event.pointerType === "touch" || !isHeroVisible) return;
    const sx = window.scrollX || window.pageXOffset || 0;
    const sy = window.scrollY || window.pageYOffset || 0;
    ptrHeroX = event.clientX + sx - heroPageLeft;
    ptrHeroY = event.clientY + sy - heroPageTop;
    ptrActive = true;
    canvasDirty = true;
    wakeLoop();
  };

  const onMastheadPointerLeave = () => {
    ptrActive = false;
  };

  masthead.addEventListener("pointermove", onMastheadPointerMove, { passive: true });
  masthead.addEventListener("pointerleave", onMastheadPointerLeave, { passive: true });

  const jumpToShowcaseSlide = (idx) => {
    const seg = slideBounds[clamp(idx, 0, slideBounds.length - 1)];
    if (!seg) return;
    const crossfadeStartY = Math.max(pinStartY, foldEndY - 80);
    const crossfadeRange = Math.max(300, showcaseTop + showcaseH - stickyH - crossfadeStartY);
    const targetY = Math.round(crossfadeStartY + seg.center * crossfadeRange);
    window.scrollTo({
      top: targetY,
      behavior: calmMode || osReduced ? "auto" : "smooth",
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

  showcase.querySelectorAll("[data-showcase-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slideIdx = Number.parseInt(btn.getAttribute("data-showcase-goto") || "0", 10);
      if (!Number.isNaN(slideIdx) && typeof Story.goToSlide === "function") {
        Story.goToSlide(slideIdx, { scrollToSection: true, announce: true });
      }
    });
  });

  // Gate hero canvas strictly to when #masthead is visible
  let io = null;
  if (typeof IntersectionObserver === "function") {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === masthead) {
            isHeroVisible = entry.isIntersecting;
            if (isHeroVisible) canvasDirty = true;
          }
          if (entry.target === showcase) {
            isShowcaseVisible = entry.isIntersecting;
          }
        }
      },
      { rootMargin: "80px 0px", threshold: 0 }
    );
    io.observe(masthead);
    io.observe(showcase);
  }

  const onVisibilityChange = () => {
    isTabHidden = Boolean(document.hidden);
    if (isTabHidden && fallbackRafId) {
      window.cancelAnimationFrame(fallbackRafId);
      fallbackRafId = 0;
      lastFrameTime = 0;
    } else if (!isTabHidden) {
      canvasDirty = true;
      wakeLoop();
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  // Debounced ResizeObserver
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

  // React to EN/AR lang/dir, Light/Dark theme, and Full/Calm motion toggles
  const onMotionChange = (event) => {
    const next = event && event.detail ? event.detail.motion || event.detail.mode : getCurrentMotionMode();
    calmMode = next === "calm";
    canvasDirty = true;
    applyScrollVisuals();
    renderDotWave(1 / 60, false);
  };
  window.addEventListener("portfolio:motionchange", onMotionChange);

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
      renderDotWave(1 / 60, false);
    }
  });
  docObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang", "dir", "data-theme"],
  });

  const reducedMq = window.matchMedia ? window.matchMedia(REDUCED_MOTION_MQ) : null;
  const fineMq = window.matchMedia ? window.matchMedia(FINE_POINTER_MQ) : null;
  const syncCapabilities = () => {
    osReduced = isOsReducedMotion();
    finePointer = isFinePointer();
    scheduleMeasure();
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

  return {
    refresh: () => {
      syncDotColors();
      syncLocalization();
      scheduleMeasure();
    },
    destroy: () => {
      if (unregisterShared) unregisterShared();
      if (fallbackRafId) window.cancelAnimationFrame(fallbackRafId);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      docObserver.disconnect();
      motionToggle.destroy();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("portfolio:motionchange", onMotionChange);
      masthead.removeEventListener("pointermove", onMastheadPointerMove);
      masthead.removeEventListener("pointerleave", onMastheadPointerLeave);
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
