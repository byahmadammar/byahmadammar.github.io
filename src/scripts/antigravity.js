/**
 * Hero Antigravity Physics Playground — Ahmed Ammar (@byahmadammar)
 * - Weightless editorial specimens, project jump plates, and interlocked AA logo shards
 *   floating in zero-gravity inside #masthead.
 * - Staggered harmonic-spring pop-in on load, gentle multi-frequency buoyancy drift,
 *   fine-pointer cursor repulsion + velocity wake, pointer/touch grab & fling with
 *   inertia, wall & object-to-object elastic collisions, and dynamic calm-zone bumpers
 *   around hero typography/links so floating items never obscure readable text.
 * - Layered scroll-exit liftoff parallax (upward + outward horizontal spread, RTL mirrored).
 * - Clicking/activating a project plate navigates directly to its Selected Work slide
 *   via goToSlide() from story.js.
 * - Single rAF loop, transform/opacity writes only (zero layout thrash), paused off-screen
 *   (IntersectionObserver) and on hidden tabs (visibilitychange), static composed layout
 *   under prefers-reduced-motion: reduce, and full EN/AR RTL mirroring.
 */

import { MONOGRAM_SVG, PROJECT_MARKS } from "../data/icons.js";
import { getTranslation } from "./i18n-controller.js";
import { goToSlide } from "./story.js";

const REDUCED_MOTION_MQ = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_MQ = "(hover: hover) and (pointer: fine)";
const MOBILE_BREAKPOINT = 900;
const WIDE_WING_BREAKPOINT = 1240;
const DRAG_THRESHOLD_PX = 6;
const MAX_FLING_SPEED = 1420;

const AA_BLUE_SHARD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 9 32 30" width="44" height="40" fill="none" aria-hidden="true" focusable="false" class="ag-shard-svg"><path d="M30.38 11.95L43.78 36.05L38.89 36.05L36.06 30.95L29.38 30.95L27.33 27.26L34.00 27.26L30.38 20.73L27.04 26.73L24.60 22.34Z M20.96 28.88L23.40 33.27L21.86 36.05L16.97 36.05Z" fill="var(--ag-shard-fill, #0096FD)"/></svg>`;

const AA_NAVY_SHARD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 9 32 30" width="38" height="35" fill="none" aria-hidden="true" focusable="false" class="ag-shard-svg"><path d="M17.62 11.95L31.03 36.05L26.14 36.05L17.62 20.73L14.00 27.26L20.67 27.26L18.62 30.95L11.94 30.95L9.11 36.05L4.22 36.05Z" fill="var(--ag-shard-ink, #051026)"/></svg>`;

const AA_APEX_WEDGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" width="28" height="24" fill="none" aria-hidden="true" focusable="false" class="ag-shard-svg"><path d="M14 1.5L26.5 22.5H20.1L14 11.9L7.9 22.5H1.5Z" fill="var(--ag-shard-fill, #0096FD)"/></svg>`;

const RTL_MIRROR_GLYPH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 14" width="14" height="11" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="ag-token-glyph"><path d="M13.5 4.25H3.5M6.25 1.75L3.5 4.25L6.25 6.75"/><path d="M4.5 9.75H14.5M11.75 7.25L14.5 9.75L11.75 12.25"/></svg>`;

const OBJECT_SPECS = [
  // 4 Interactive Project Editorial Plates (Buttons -> jump to Selected Work slide)
  {
    id: "proj-aegisfiles",
    kind: "project",
    projectId: "aegisfiles",
    slideIndex: 0,
    indexLabel: "01",
    name: "AegisFiles",
    meta: "v1.3.2 · GPUI",
    mobile: true,
    u: 0.19,
    v: 0.11,
    mu: 0.22,
    mv: 0.28,
    baseRot: -2.1,
    depth: 1.32,
    mass: 1.48,
    ampX: 9,
    ampY: 7,
    ampR: 1.5,
    freqX: 0.44,
    freqY: 0.57,
    freqR: 0.31,
    waveBand: "top",
    popDelay: 45,
  },
  {
    id: "proj-buildreap",
    kind: "project",
    projectId: "buildreap",
    slideIndex: 1,
    indexLabel: "02",
    name: "BuildReap",
    meta: "v1.1.0 · NTFS",
    mobile: true,
    u: 0.69,
    v: 0.105,
    mu: 0.78,
    mv: 0.28,
    baseRot: 1.8,
    depth: 1.18,
    mass: 1.48,
    ampX: 8,
    ampY: 8,
    ampR: 1.4,
    freqX: 0.49,
    freqY: 0.41,
    freqR: 0.35,
    waveBand: "top",
    popDelay: 135,
  },
  {
    id: "proj-agentscrub",
    kind: "project",
    projectId: "agentscrub",
    slideIndex: 2,
    indexLabel: "03",
    name: "AgentScrub",
    meta: "CLI · MCP",
    mobile: true,
    u: 0.22,
    v: 0.825,
    mu: 0.22,
    mv: 0.74,
    baseRot: 1.5,
    depth: 1.42,
    mass: 1.42,
    ampX: 10,
    ampY: 6.5,
    ampR: 1.5,
    freqX: 0.39,
    freqY: 0.53,
    freqR: 0.29,
    waveBand: "bottom",
    popDelay: 180,
  },
  {
    id: "proj-clipaegis",
    kind: "project",
    projectId: "clipaegis",
    slideIndex: 3,
    indexLabel: "04",
    name: "ClipAegis",
    meta: "DPAPI · AES-256",
    mobile: true,
    u: 0.77,
    v: 0.825,
    mu: 0.78,
    mv: 0.74,
    baseRot: -1.9,
    depth: 1.24,
    mass: 1.42,
    ampX: 8.5,
    ampY: 7.5,
    ampR: 1.3,
    freqX: 0.47,
    freqY: 0.45,
    freqR: 0.33,
    waveBand: "bottom",
    popDelay: 270,
  },

  // 6 Pill-less Technical Specimen Plates (Decorative aria-hidden, playful physics)
  {
    id: "tok-rust",
    kind: "token",
    variant: "accent",
    label: "Rust",
    mobile: true,
    u: 0.45,
    v: 0.11,
    mu: 0.5,
    mv: 0.74,
    baseRot: -3.4,
    depth: 1.64,
    mass: 0.92,
    ampX: 12,
    ampY: 9,
    ampR: 2.6,
    freqX: 0.56,
    freqY: 0.64,
    freqR: 0.42,
    waveBand: "top",
    popDelay: 90,
  },
  {
    id: "tok-win32",
    kind: "token",
    variant: "drafting",
    label: "Win32",
    mobile: false,
    u: 0.885,
    v: 0.115,
    baseRot: 2.9,
    depth: 1.48,
    mass: 0.88,
    ampX: 10,
    ampY: 9.5,
    ampR: 2.3,
    freqX: 0.52,
    freqY: 0.61,
    freqR: 0.37,
    waveBand: "top",
    popDelay: 225,
  },
  {
    id: "tok-ntfs",
    kind: "token",
    variant: "drafting",
    label: "NTFS",
    mobile: false,
    wingOnly: true,
    u: 0.058,
    v: 0.35,
    baseRot: -4.1,
    depth: 1.22,
    mass: 0.84,
    ampX: 7.5,
    ampY: 11,
    ampR: 2.4,
    freqX: 0.45,
    freqY: 0.55,
    freqR: 0.34,
    waveBand: "wing",
    popDelay: 315,
  },
  {
    id: "tok-mcp",
    kind: "token",
    variant: "cobalt",
    label: "MCP",
    mobile: false,
    wingOnly: true,
    u: 0.942,
    v: 0.42,
    baseRot: 3.5,
    depth: 1.54,
    mass: 0.84,
    ampX: 7.5,
    ampY: 11.5,
    ampR: 2.8,
    freqX: 0.58,
    freqY: 0.48,
    freqR: 0.4,
    waveBand: "wing",
    popDelay: 360,
  },
  {
    id: "tok-rtl",
    kind: "token",
    variant: "rtl",
    label: "RTL",
    mobile: false,
    u: 0.535,
    v: 0.825,
    baseRot: -1.7,
    depth: 1.34,
    mass: 0.88,
    ampX: 11,
    ampY: 7.5,
    ampR: 2.1,
    freqX: 0.46,
    freqY: 0.59,
    freqR: 0.36,
    waveBand: "bottom",
    popDelay: 405,
  },
  {
    id: "tok-arabic",
    kind: "token",
    variant: "arabic",
    label: "عربي",
    lang: "ar",
    mobile: false,
    wingOnly: true,
    u: 0.065,
    v: 0.66,
    baseRot: 3.2,
    depth: 1.38,
    mass: 0.9,
    ampX: 8,
    ampY: 10.5,
    ampR: 2.2,
    freqX: 0.43,
    freqY: 0.52,
    freqR: 0.31,
    waveBand: "wing",
    popDelay: 450,
  },

  // 4 Interlocked AA Monogram Geometric Shards (Derived from MONOGRAM_SVG)
  {
    id: "shard-aa-blue",
    kind: "shard",
    shardType: "blue",
    svg: AA_BLUE_SHARD_SVG,
    mobile: true,
    u: 0.34,
    v: 0.105,
    mu: 0.5,
    mv: 0.28,
    baseRot: 11,
    depth: 1.76,
    mass: 0.58,
    ampX: 13,
    ampY: 11,
    ampR: 5.5,
    freqX: 0.62,
    freqY: 0.71,
    freqR: 0.48,
    waveBand: "top",
    popDelay: 110,
  },
  {
    id: "shard-aa-navy",
    kind: "shard",
    shardType: "navy",
    svg: AA_NAVY_SHARD_SVG,
    mobile: false,
    u: 0.56,
    v: 0.115,
    baseRot: -13,
    depth: 0.96,
    mass: 0.64,
    ampX: 11,
    ampY: 9.5,
    ampR: 4.8,
    freqX: 0.48,
    freqY: 0.66,
    freqR: 0.41,
    waveBand: "top",
    popDelay: 250,
  },
  {
    id: "shard-aa-prism",
    kind: "shard",
    shardType: "prism",
    svg: MONOGRAM_SVG,
    mobile: false,
    wingOnly: true,
    u: 0.938,
    v: 0.68,
    baseRot: -6.5,
    depth: 1.58,
    mass: 0.86,
    ampX: 8,
    ampY: 10,
    ampR: 3.4,
    freqX: 0.51,
    freqY: 0.44,
    freqR: 0.34,
    waveBand: "wing",
    popDelay: 495,
  },
  {
    id: "shard-aa-wedge",
    kind: "shard",
    shardType: "wedge",
    svg: AA_APEX_WEDGE_SVG,
    mobile: false,
    u: 0.405,
    v: 0.82,
    baseRot: 20,
    depth: 1.72,
    mass: 0.5,
    ampX: 14,
    ampY: 10,
    ampR: 6.5,
    freqX: 0.67,
    freqY: 0.58,
    freqR: 0.53,
    waveBand: "bottom",
    popDelay: 540,
  },
];

function clamp(value, min, max) {
  if (value <= min) return min;
  if (value >= max) return max;
  return value;
}

function clamp01(value) {
  return clamp(value, 0, 1);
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

function resolveLocalizedText(lang, key, fallbackEn, fallbackAr, vars = {}) {
  const translated = getTranslation(lang, key, vars);
  if (translated && translated !== key) {
    return translated;
  }
  const template = lang === "ar" ? fallbackAr : fallbackEn;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, token) =>
    Object.prototype.hasOwnProperty.call(vars, token) ? String(vars[token]) : `{${token}}`
  );
}

function buildObjectElement(spec) {
  if (spec.kind === "project") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ag-obj ag-obj--project";
    btn.dataset.agId = spec.id;
    btn.dataset.agProject = spec.projectId;
    btn.dataset.agSlide = String(spec.slideIndex);

    const mark = PROJECT_MARKS[spec.projectId] || "";
    btn.innerHTML =
      `<span class="ag-proj-mark" aria-hidden="true">${mark}</span>` +
      `<span class="ag-proj-copy">` +
      `<span class="ag-proj-head">` +
      `<span class="ag-proj-name"><bdi dir="ltr">${spec.name}</bdi></span>` +
      `<span class="ag-proj-idx measured" dir="ltr">${spec.indexLabel}</span>` +
      `</span>` +
      `<span class="ag-proj-meta measured" dir="ltr">${spec.meta}</span>` +
      `</span>`;
    return btn;
  }

  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  el.dataset.agId = spec.id;

  if (spec.kind === "token") {
    el.className = `ag-obj ag-obj--token ag-obj--${spec.variant}`;
    if (spec.variant === "rtl") {
      el.innerHTML = `${RTL_MIRROR_GLYPH_SVG}<span class="ag-token-label" dir="ltr">${spec.label}</span>`;
    } else if (spec.lang) {
      el.innerHTML = `<span class="ag-token-label" lang="${spec.lang}" dir="${spec.lang === "ar" ? "rtl" : "ltr"}">${spec.label}</span>`;
    } else {
      el.innerHTML = `<span class="ag-token-label" dir="ltr">${spec.label}</span>`;
    }
    return el;
  }

  el.className = `ag-obj ag-obj--shard ag-obj--shard-${spec.shardType}`;
  el.innerHTML = spec.svg;
  return el;
}

/**
 * Push an object center (x, y) cleanly outside an exclusion box if overlapping,
 * choosing the shortest valid escape inside stage bounds.
 */
function resolveEscapeFromBox(x, y, halfW, halfH, box, stageW, stageH, edgePad) {
  const objLeft = x - halfW;
  const objRight = x + halfW;
  const objTop = y - halfH;
  const objBottom = y + halfH;

  if (objRight <= box.left || objLeft >= box.right || objBottom <= box.top || objTop >= box.bottom) {
    return null;
  }

  const minX = edgePad + halfW;
  const maxX = Math.max(minX, stageW - edgePad - halfW);
  const minY = edgePad + halfH;
  const maxY = Math.max(minY, stageH - edgePad - halfH);

  const candidates = [
    { nx: x, ny: box.top - halfH, cost: Math.abs(box.top - halfH - y), axis: "y", dir: -1 },
    { nx: x, ny: box.bottom + halfH, cost: Math.abs(box.bottom + halfH - y), axis: "y", dir: 1 },
    { nx: box.left - halfW, ny: y, cost: Math.abs(box.left - halfW - x), axis: "x", dir: -1 },
    { nx: box.right + halfW, ny: y, cost: Math.abs(box.right + halfW - x), axis: "x", dir: 1 },
  ].filter((c) => c.nx >= minX && c.nx <= maxX && c.ny >= minY && c.ny <= maxY);

  if (candidates.length === 0) {
    // Fallback: pick whichever side has the most open space within the stage
    const topSpace = box.top - edgePad;
    const bottomSpace = stageH - edgePad - box.bottom;
    if (topSpace >= bottomSpace) {
      return { nx: clamp(x, minX, maxX), ny: minY, axis: "y", dir: -1 };
    }
    return { nx: clamp(x, minX, maxX), ny: maxY, axis: "y", dir: 1 };
  }

  candidates.sort((a, b) => a.cost - b.cost);
  return candidates[0];
}

export function initAntigravityPlayground() {
  const masthead = document.getElementById("masthead");
  const stage = document.getElementById("antigravity-stage");
  if (!masthead || !stage) return null;
  if (stage.dataset.agMounted === "true") return null;
  stage.dataset.agMounted = "true";

  let reducedMotion = isReducedMotion();
  let finePointer = isFinePointer();
  let isMobileMode = (window.innerWidth || 1280) < MOBILE_BREAKPOINT;
  let hasWideWings = (window.innerWidth || 1280) >= WIDE_WING_BREAKPOINT;
  let rtl = isRtlDoc();

  let stageW = 0;
  let stageH = 0;
  let stagePageLeft = 0;
  let stagePageTop = 0;
  let keepOutBoxes = [];

  let isStageVisible = true;
  let isTabHidden = Boolean(document.hidden);
  let rafId = 0;
  let lastFrameTime = 0;
  let mountTime = performance.now();
  let simTime = 0;

  // Scroll state (read passively, zero layout reads in rAF)
  let scrollY = window.scrollY || window.pageYOffset || 0;
  let targetHeroExit = 0;
  let currentHeroExit = 0;

  // Pointer state in stage-local coordinates
  let ptrActive = false;
  let ptrClientX = -999;
  let ptrClientY = -999;
  let ptrStageX = -999;
  let ptrStageY = -999;
  let ptrVx = 0;
  let ptrVy = 0;
  let lastPtrTime = 0;

  // Gentle mobile tilt bias from deviceorientation (clamped)
  let tiltBiasX = 0;
  let tiltBiasY = 0;

  // Active grab/fling session
  let drag = null;

  // Create body instances & mount DOM elements in a single fragment
  const frag = document.createDocumentFragment();
  const bodies = OBJECT_SPECS.map((spec, idx) => {
    const el = buildObjectElement(spec);
    frag.appendChild(el);
    return {
      spec,
      el,
      active: true,
      w: 112,
      h: 44,
      homeX: 0,
      homeY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: spec.baseRot,
      vr: 0,
      phaseX: idx * 1.37 + 0.4,
      phaseY: idx * 1.91 + 1.1,
      phaseR: idx * 0.89 + 0.7,
      popScale: reducedMotion ? 1 : 0.72,
      popVel: 0,
      popOpacity: reducedMotion ? 1 : 0,
      popSettled: reducedMotion,
      liftScale: 1,
      hovered: false,
      focused: false,
      pressed: false,
      justDraggedUntil: 0,
      impactTimer: 0,
    };
  });
  stage.textContent = "";
  stage.appendChild(frag);
  masthead.classList.add("has-ag-playground");

  const triggerImpactGlow = (body) => {
    if (reducedMotion) return;
    body.el.classList.add("is-impact");
    if (body.impactTimer) window.clearTimeout(body.impactTimer);
    body.impactTimer = window.setTimeout(() => {
      body.el.classList.remove("is-impact");
      body.impactTimer = 0;
    }, 170);
  };

  /* ------------------------------------------------------------------------
     1. Bilingual Accessible Labels (EN + AR)
     ------------------------------------------------------------------------ */
  const syncLocalizedLabels = () => {
    const lang = getDocLang();
    stage.setAttribute(
      "aria-label",
      resolveLocalizedText(
        lang,
        "masthead.playgroundLabel",
        "Interactive hero playground — click a project tile to jump to its case study, or drag and fling floating elements",
        "مساحة تفاعلية — اضغط على أي مشروع للانتقال إليه، أو اسحب العناصر الطافية وحرّكها"
      )
    );

    for (const body of bodies) {
      if (body.spec.kind !== "project") continue;
      body.el.setAttribute(
        "aria-label",
        resolveLocalizedText(
          lang,
          "masthead.playgroundOpenProject",
          "Open {name} in Selected Work",
          "فتح مشروع {name} في الأعمال المختارة",
          { name: body.spec.name }
        )
      );
    }
  };

  /* ------------------------------------------------------------------------
     2. Geometry Measurement & Calm-Zone Keep-Out Solver (Called ONLY on Init / Resize / Dir Change)
     ------------------------------------------------------------------------ */
  const updateStageCoords = () => {
    const rect = stage.getBoundingClientRect();
    stageW = rect.width || masthead.clientWidth || window.innerWidth || 1280;
    stageH = rect.height || masthead.clientHeight || 640;
    stagePageLeft = rect.left + (window.scrollX || window.pageXOffset || 0);
    stagePageTop = rect.top + (window.scrollY || window.pageYOffset || 0);
  };

  const measureLayout = ({ snapPositions = false } = {}) => {
    const vw = window.innerWidth || 1280;
    isMobileMode = vw < MOBILE_BREAKPOINT;
    hasWideWings = vw >= WIDE_WING_BREAKPOINT;
    rtl = isRtlDoc();

    stage.classList.toggle("is-mobile-deck", isMobileMode);
    stage.classList.toggle("is-reduced-motion", reducedMotion);

    // Toggle active set before measuring individual object sizes
    for (const body of bodies) {
      const visible = isMobileMode
        ? Boolean(body.spec.mobile)
        : !body.spec.wingOnly || hasWideWings;
      body.active = visible;
      body.el.hidden = !visible;
    }

    updateStageCoords();

    // Measure keep-out zones inside #masthead (desktop overlay mode only; mobile deck is in-flow above text)
    keepOutBoxes = [];
    if (!isMobileMode) {
      const stageRect = stage.getBoundingClientRect();
      const targets = [
        { el: masthead.querySelector(".masthead-intro"), padX: 24, padY: 18 },
        { el: masthead.querySelector(".masthead-selected"), padX: 24, padY: 18 },
        { el: masthead.querySelector(".masthead-cue-row"), padX: 14, padY: 12 },
      ];
      for (const item of targets) {
        if (!item.el) continue;
        const r = item.el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        keepOutBoxes.push({
          left: r.left - stageRect.left - item.padX,
          top: r.top - stageRect.top - item.padY,
          right: r.right - stageRect.left + item.padX,
          bottom: r.bottom - stageRect.top + item.padY,
        });
      }
    }

    const edgePad = isMobileMode ? 8 : 16;

    // Measure intrinsic un-transformed dimensions of every visible object
    for (const body of bodies) {
      if (!body.active) continue;
      body.w = body.el.offsetWidth || body.w;
      body.h = body.el.offsetHeight || body.h;
    }

    // Resolve clean, non-overlapping standing-wave home anchors (mirrored in RTL)
    const activeBodies = bodies.filter((b) => b.active);
    for (const body of activeBodies) {
      const rawU = isMobileMode ? body.spec.mu : body.spec.u;
      const rawV = isMobileMode ? body.spec.mv : body.spec.v;
      const u = rtl ? 1 - rawU : rawU;
      const halfW = body.w / 2;
      const halfH = body.h / 2;

      // Standing sine wave across the sky (antigravity.google .bouncer rhythm)
      // so both live float and static reduced-motion feel unmistakably weightless
      let waveOffset = 0;
      if (isMobileMode) {
        waveOffset = Math.sin(u * Math.PI * 2 + 0.35) * 6;
      } else if (body.spec.waveBand === "top") {
        waveOffset = Math.sin(u * Math.PI * 2) * 20;
      } else if (body.spec.waveBand === "bottom") {
        waveOffset = Math.sin(u * Math.PI * 2 + Math.PI * 0.65) * 16;
      }

      let hx = clamp(u * stageW, edgePad + halfW, Math.max(edgePad + halfW, stageW - edgePad - halfW));
      let hy = clamp(
        rawV * stageH + waveOffset,
        edgePad + halfH,
        Math.max(edgePad + halfH, stageH - edgePad - halfH)
      );

      for (const box of keepOutBoxes) {
        const escaped = resolveEscapeFromBox(hx, hy, halfW, halfH, box, stageW, stageH, edgePad);
        if (escaped) {
          hx = escaped.nx;
          hy = escaped.ny;
        }
      }

      body.homeX = hx;
      body.homeY = hy;

      if (snapPositions || body.x === 0) {
        body.x = hx;
        body.y = hy;
        body.rot = rtl ? -body.spec.baseRot : body.spec.baseRot;
        body.vx = 0;
        body.vy = 0;
        body.vr = 0;
      }
    }

    // Relax pairwise home-anchor overlaps so rest & reduced-motion layout is always crisp
    const gap = isMobileMode ? 6 : 14;
    for (let iter = 0; iter < 12; iter += 1) {
      for (let i = 0; i < activeBodies.length; i += 1) {
        const a = activeBodies[i];
        for (let j = i + 1; j < activeBodies.length; j += 1) {
          const b = activeBodies[j];
          const dx = b.homeX - a.homeX;
          const dy = b.homeY - a.homeY;
          const overlapX = (a.w + b.w) / 2 + gap - Math.abs(dx);
          const overlapY = (a.h + b.h) / 2 + gap - Math.abs(dy);
          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const push = (overlapX / 2) * (dx >= 0 ? 1 : -1);
              a.homeX -= push;
              b.homeX += push;
            } else {
              const push = (overlapY / 2) * (dy >= 0 ? 1 : -1);
              a.homeY -= push;
              b.homeY += push;
            }
          }
        }
      }
      for (const body of activeBodies) {
        const halfW = body.w / 2;
        const halfH = body.h / 2;
        body.homeX = clamp(body.homeX, edgePad + halfW, Math.max(edgePad + halfW, stageW - edgePad - halfW));
        body.homeY = clamp(body.homeY, edgePad + halfH, Math.max(edgePad + halfH, stageH - edgePad - halfH));
        for (const box of keepOutBoxes) {
          const escaped = resolveEscapeFromBox(body.homeX, body.homeY, halfW, halfH, box, stageW, stageH, edgePad);
          if (escaped) {
            body.homeX = escaped.nx;
            body.homeY = escaped.ny;
          }
        }
      }
    }

    if (snapPositions) {
      for (const body of activeBodies) {
        body.x = body.homeX;
        body.y = body.homeY;
        body.rot = rtl ? -body.spec.baseRot : body.spec.baseRot;
      }
    }

    computeScrollTarget();
    renderBodiesStaticOrLive();
  };

  /* ------------------------------------------------------------------------
     3. Pure Transform + Opacity Commit (Zero Layout Reads)
     ------------------------------------------------------------------------ */
  const renderBodiesStaticOrLive = () => {
    const exit = reducedMotion ? 0 : currentHeroExit;
    const midX = stageW * 0.5;

    for (const body of bodies) {
      if (!body.active) continue;

      if (reducedMotion) {
        const tx = body.homeX - body.w / 2;
        const ty = body.homeY - body.h / 2;
        const rot = rtl ? -body.spec.baseRot : body.spec.baseRot;
        body.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(1)`;
        body.el.style.opacity = "1";
        continue;
      }

      const sideSign = body.homeX < midX ? -1 : 1;
      const isBottomBand = body.spec.waveBand === "bottom";
      const scrollYOffset = isMobileMode
        ? -exit * 30 * body.spec.depth
        : isBottomBand
          ? exit * 20 * body.spec.depth
          : -exit * 135 * body.spec.depth;
      const scrollXOffset = isMobileMode
        ? sideSign * exit * 20 * body.spec.depth
        : sideSign * exit * (isBottomBand ? 155 : 92) * body.spec.depth;
      const scrollRot = sideSign * exit * 16 * (body.spec.depth - 0.5);
      const scrollFade = isMobileMode
        ? clamp01(1 - exit * 0.55)
        : clamp01(1 - exit * 0.88);

      // Subtle rising entrance offset during initial spring pop-in
      const popLiftY = (1 - clamp01(body.popOpacity)) * 18;

      const tx = body.x - body.w / 2 + scrollXOffset;
      const ty = body.y - body.h / 2 + scrollYOffset + popLiftY;
      const rot = body.rot + scrollRot;
      const scale = Math.max(0.05, body.popScale * body.liftScale);
      const opacity = clamp01(body.popOpacity * scrollFade);

      body.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      body.el.style.opacity = opacity.toFixed(3);
    }
  };

  /* ------------------------------------------------------------------------
     4. Single 60fps Zero-G Physics Loop
     ------------------------------------------------------------------------ */
  const stepPhysics = (now) => {
    rafId = 0;
    if (reducedMotion || !isStageVisible || isTabHidden) {
      lastFrameTime = 0;
      return;
    }

    const rawDt = lastFrameTime ? (now - lastFrameTime) / 1000 : 1 / 60;
    const dt = clamp(rawDt, 0.004, 0.032);
    lastFrameTime = now;
    simTime += dt;

    // Smooth scroll-exit channel
    const scrollAlpha = 1 - Math.exp(-12 * dt);
    currentHeroExit += (targetHeroExit - currentHeroExit) * scrollAlpha;

    // Decay pointer wake velocity smoothly
    const wakeDecay = Math.exp(-10 * dt);
    ptrVx *= wakeDecay;
    ptrVy *= wakeDecay;

    const activeBodies = bodies.filter((b) => b.active);
    const edgePad = isMobileMode ? 8 : 14;
    const elapsedSinceMount = now - mountTime;
    const pointerSpeed = Math.hypot(ptrVx, ptrVy);

    // Phase 1: Integrate forces, buoyancy, cursor repulsion, and pop-in springs
    for (const body of activeBodies) {
      const { spec } = body;
      const isDragged = drag && drag.body === body && drag.moved;

      // Staggered spring pop-in on load
      if (!body.popSettled) {
        const sincePop = elapsedSinceMount - spec.popDelay;
        if (sincePop >= 0) {
          body.popOpacity = clamp01(sincePop / 190);
          const springForce = (1 - body.popScale) * 285;
          const dampForce = -body.popVel * 17.5;
          body.popVel += (springForce + dampForce) * dt;
          body.popScale += body.popVel * dt;
          if (Math.abs(1 - body.popScale) < 0.002 && Math.abs(body.popVel) < 0.01 && body.popOpacity >= 1) {
            body.popScale = 1;
            body.popVel = 0;
            body.popOpacity = 1;
            body.popSettled = true;
          }
        }
      }

      // Smooth hover / focus / press / drag lift scale
      const targetLift = isDragged
        ? 1.07
        : body.pressed
          ? 0.975
          : body.hovered || body.focused
            ? 1.04
            : 1;
      body.liftScale += (targetLift - body.liftScale) * (1 - Math.exp(-18 * dt));

      if (isDragged) {
        continue;
      }

      const ampScale = isMobileMode ? 0.42 : 1;
      const baseRot = rtl ? -spec.baseRot : spec.baseRot;

      // Poise clickable project tiles cleanly when hovered or keyboard-focused
      const poiseFreeze =
        body.focused ? 0.08 : body.hovered && spec.kind === "project" ? 0.14 : 1;
      const targetX =
        body.homeX +
        Math.sin(simTime * spec.freqX + body.phaseX) * spec.ampX * ampScale * poiseFreeze +
        tiltBiasX * spec.depth;
      const targetY =
        body.homeY +
        Math.cos(simTime * spec.freqY + body.phaseY) * spec.ampY * ampScale * poiseFreeze +
        tiltBiasY * spec.depth;
      const targetRot =
        baseRot + Math.sin(simTime * spec.freqR + body.phaseR) * spec.ampR * poiseFreeze;

      const speed = Math.hypot(body.vx, body.vy);
      // Let freshly flung objects glide & bounce freely before lazily drifting back home
      const springGain = speed > 170 ? 0.24 : speed > 75 ? 0.58 : 1.0;
      const kSpring = isMobileMode ? 11.5 : 8.2;

      let ax = ((targetX - body.x) * kSpring * springGain) / spec.mass;
      let ay = ((targetY - body.y) * kSpring * springGain) / spec.mass;
      let ar = (targetRot - body.rot) * (spec.kind === "shard" ? 7.5 : 10.5);

      // Fine-pointer cursor repulsion + velocity wake
      if (ptrActive && finePointer && !drag && !body.focused) {
        const dx = body.x - ptrStageX;
        const dy = body.y - ptrStageY;
        const dist = Math.hypot(dx, dy);
        const radius = spec.kind === "project" ? 165 : 225;

        if (dist > 1 && dist < radius) {
          const proximity = 1 - dist / radius;
          const nx = dx / dist;
          const ny = dy / dist;

          if (spec.kind === "project") {
            // Project plates never flee a direct click; they tilt & gently buoy when swiped past
            if (!body.hovered) {
              const swipeBoost = clamp01(pointerSpeed / 650);
              const gentleForce = (320 + 700 * swipeBoost) * proximity * proximity;
              ax += (nx * gentleForce) / spec.mass;
              ay += (ny * gentleForce) / spec.mass;
              ar += (nx * ptrVy - ny * ptrVx) * 0.018 * proximity;
            }
          } else {
            // Decorative tokens & AA shards scatter & spin playfully on cursor approach/swipe
            const radialForce = (1550 + Math.min(1650, pointerSpeed * 1.25)) * proximity * proximity;
            ax += (nx * radialForce) / spec.mass;
            ay += (ny * radialForce) / spec.mass;
            // Wake entrainment along cursor travel + realistic rotational torque
            ax += (ptrVx * 0.78 * proximity) / spec.mass;
            ay += (ptrVy * 0.78 * proximity) / spec.mass;
            ar += (nx * ptrVy - ny * ptrVx) * 0.068 * proximity;
          }
        }
      }

      // Semi-implicit Euler integration with airy zero-g drag
      body.vx += ax * dt;
      body.vy += ay * dt;
      body.vr += ar * dt;

      const linDrag = Math.exp(-(speed > 180 ? 1.45 : 3.2) * dt);
      const angDrag = Math.exp(-3.6 * dt);
      body.vx *= linDrag;
      body.vy *= linDrag;
      body.vr *= angDrag;

      body.x += body.vx * dt;
      body.y += body.vy * dt;
      body.rot = clamp(body.rot + body.vr * dt, -360, 360);
    }

    // Phase 2: Pairwise elastic object-to-object collisions
    const pairPad = isMobileMode ? 4 : 6;
    for (let i = 0; i < activeBodies.length; i += 1) {
      const a = activeBodies[i];
      for (let j = i + 1; j < activeBodies.length; j += 1) {
        const b = activeBodies[j];
        const aDragged = drag && drag.body === a && drag.moved;
        const bDragged = drag && drag.body === b && drag.moved;

        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ox = (a.w + b.w) / 2 + pairPad - Math.abs(dx);
        const oy = (a.h + b.h) / 2 + pairPad - Math.abs(dy);

        if (ox <= 0 || oy <= 0) continue;

        let nx = 0;
        let ny = 0;
        let pen = 0;
        if (ox < oy) {
          nx = dx >= 0 ? 1 : -1;
          pen = ox;
        } else {
          ny = dy >= 0 ? 1 : -1;
          pen = oy;
        }

        const invMassA = aDragged ? 0 : 1 / a.spec.mass;
        const invMassB = bDragged ? 0 : 1 / b.spec.mass;
        const invSum = invMassA + invMassB;
        if (invSum <= 0) continue;

        a.x -= nx * pen * (invMassA / invSum);
        a.y -= ny * pen * (invMassA / invSum);
        b.x += nx * pen * (invMassB / invSum);
        b.y += ny * pen * (invMassB / invSum);

        const rvx = b.vx - a.vx;
        const rvy = b.vy - a.vy;
        const relVel = rvx * nx + rvy * ny;
        if (relVel < 0) {
          const restitution = 0.68;
          const jImpulse = (-(1 + restitution) * relVel) / invSum;
          a.vx -= jImpulse * nx * invMassA;
          a.vy -= jImpulse * ny * invMassA;
          b.vx += jImpulse * nx * invMassB;
          b.vy += jImpulse * ny * invMassB;

          const spinKick = clamp(-relVel * 0.28, -140, 140);
          a.vr -= spinKick * invMassA;
          b.vr += spinKick * invMassB;

          if (-relVel > 190) {
            triggerImpactGlow(a);
            triggerImpactGlow(b);
          }
        }
      }
    }

    // Phase 3: Outer wall bounces & calm-zone typographic bumpers (never cover text/links)
    for (const body of activeBodies) {
      const halfW = body.w / 2;
      const halfH = body.h / 2;
      const minX = edgePad + halfW;
      const maxX = Math.max(minX, stageW - edgePad - halfW);
      const minY = edgePad + halfH;
      const maxY = Math.max(minY, stageH - edgePad - halfH);

      const isDragged = drag && drag.body === body && drag.moved;

      if (body.x < minX) {
        body.x = minX;
        if (!isDragged && body.vx < 0) {
          if (Math.abs(body.vx) > 220) triggerImpactGlow(body);
          body.vx = -body.vx * 0.72;
          body.vr += clamp(body.vy * 0.14, -90, 90);
        }
      } else if (body.x > maxX) {
        body.x = maxX;
        if (!isDragged && body.vx > 0) {
          if (Math.abs(body.vx) > 220) triggerImpactGlow(body);
          body.vx = -body.vx * 0.72;
          body.vr -= clamp(body.vy * 0.14, -90, 90);
        }
      }

      if (body.y < minY) {
        body.y = minY;
        if (!isDragged && body.vy < 0) {
          if (Math.abs(body.vy) > 220) triggerImpactGlow(body);
          body.vy = -body.vy * 0.72;
          body.vr += clamp(body.vx * 0.14, -90, 90);
        }
      } else if (body.y > maxY) {
        body.y = maxY;
        if (!isDragged && body.vy > 0) {
          if (Math.abs(body.vy) > 220) triggerImpactGlow(body);
          body.vy = -body.vy * 0.72;
          body.vr -= clamp(body.vx * 0.14, -90, 90);
        }
      }

      // Elastic collision against measured calm text/link zones
      for (const box of keepOutBoxes) {
        const escaped = resolveEscapeFromBox(body.x, body.y, halfW, halfH, box, stageW, stageH, edgePad);
        if (!escaped) continue;
        body.x = escaped.nx;
        body.y = escaped.ny;
        if (!isDragged) {
          if (escaped.axis === "x" && body.vx * escaped.dir < 0) {
            if (Math.abs(body.vx) > 190) triggerImpactGlow(body);
            body.vx = -body.vx * 0.66;
            body.vr += clamp(body.vy * 0.15, -100, 100);
          } else if (escaped.axis === "y" && body.vy * escaped.dir < 0) {
            if (Math.abs(body.vy) > 190) triggerImpactGlow(body);
            body.vy = -body.vy * 0.66;
            body.vr += clamp(body.vx * 0.15, -100, 100);
          }
        }
      }
    }

    // Phase 4: Single GPU transform/opacity write pass
    renderBodiesStaticOrLive();

    rafId = window.requestAnimationFrame(stepPhysics);
  };

  const startLoop = () => {
    if (rafId || reducedMotion || !isStageVisible || isTabHidden) return;
    lastFrameTime = 0;
    rafId = window.requestAnimationFrame(stepPhysics);
  };

  const stopLoop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastFrameTime = 0;
  };

  /* ------------------------------------------------------------------------
     5. Pointer Repulsion, Grab & Fling, Tap/Click Navigation & Keyboard
     ------------------------------------------------------------------------ */
  const clientToStage = (clientX, clientY) => {
    const sx = window.scrollX || window.pageXOffset || 0;
    const sy = window.scrollY || window.pageYOffset || 0;
    return {
      x: clientX + sx - stagePageLeft,
      y: clientY + sy - stagePageTop,
    };
  };

  const onStagePointerMove = (event) => {
    if (reducedMotion || event.pointerType === "touch") return;
    if (!isStageVisible || isTabHidden) return;

    const now = performance.now();
    ptrClientX = event.clientX;
    ptrClientY = event.clientY;
    const pos = clientToStage(ptrClientX, ptrClientY);

    if (ptrActive && lastPtrTime > 0) {
      const dt = Math.max(0.008, (now - lastPtrTime) / 1000);
      const instVx = clamp((pos.x - ptrStageX) / dt, -1800, 1800);
      const instVy = clamp((pos.y - ptrStageY) / dt, -1800, 1800);
      ptrVx = ptrVx * 0.45 + instVx * 0.55;
      ptrVy = ptrVy * 0.45 + instVy * 0.55;
    }

    ptrStageX = pos.x;
    ptrStageY = pos.y;
    ptrActive = true;
    lastPtrTime = now;
  };

  const onMastheadLeave = () => {
    ptrActive = false;
    ptrVx = 0;
    ptrVy = 0;
    lastPtrTime = 0;
  };

  for (const body of bodies) {
    const { el, spec } = body;

    el.addEventListener("pointerenter", () => {
      body.hovered = true;
    });

    el.addEventListener("pointerleave", () => {
      body.hovered = false;
    });

    if (spec.kind === "project") {
      el.addEventListener("focus", () => {
        body.focused = true;
      });
      el.addEventListener("blur", () => {
        body.focused = false;
      });

      el.addEventListener("click", (event) => {
        if (performance.now() < body.justDraggedUntil) {
          event.preventDefault();
          return;
        }
        el.classList.add("is-launched");
        window.setTimeout(() => el.classList.remove("is-launched"), 320);
        if (!reducedMotion) {
          body.vy -= 140;
          body.popScale = 0.94;
          body.popVel = 2.6;
          body.popSettled = false;
        }
        goToSlide(spec.slideIndex, { scrollToSection: true, announce: true });
      });
    }

    el.addEventListener("pointerdown", (event) => {
      if (reducedMotion) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      body.pressed = true;
      const pos = clientToStage(event.clientX, event.clientY);
      const now = performance.now();

      drag = {
        body,
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        offsetX: body.x - pos.x,
        offsetY: body.y - pos.y,
        moved: false,
        samples: [{ t: now, x: body.x, y: body.y }],
      };

      if (typeof el.setPointerCapture === "function") {
        try {
          el.setPointerCapture(event.pointerId);
        } catch {
          // Synthetic pointer events in automated tests may not support capture
        }
      }
    });

    el.addEventListener("pointermove", (event) => {
      if (!drag || drag.body !== body || drag.pointerId !== event.pointerId) return;

      const dxClient = event.clientX - drag.startClientX;
      const dyClient = event.clientY - drag.startClientY;

      if (!drag.moved && Math.hypot(dxClient, dyClient) > DRAG_THRESHOLD_PX) {
        drag.moved = true;
        body.pressed = false;
        body.el.classList.add("is-dragging");
        stage.classList.add("is-dragging");
      }

      if (!drag.moved) return;

      const pos = clientToStage(event.clientX, event.clientY);
      const edgePad = isMobileMode ? 8 : 14;
      const halfW = body.w / 2;
      const halfH = body.h / 2;

      let nextX = clamp(pos.x + drag.offsetX, edgePad + halfW, Math.max(edgePad + halfW, stageW - edgePad - halfW));
      let nextY = clamp(pos.y + drag.offsetY, edgePad + halfH, Math.max(edgePad + halfH, stageH - edgePad - halfH));

      // Slide cleanly along calm-zone boundaries while dragging so text stays uncovered
      for (const box of keepOutBoxes) {
        const escaped = resolveEscapeFromBox(nextX, nextY, halfW, halfH, box, stageW, stageH, edgePad);
        if (escaped) {
          nextX = escaped.nx;
          nextY = escaped.ny;
        }
      }

      const prevX = body.x;
      body.x = nextX;
      body.y = nextY;
      body.vx = 0;
      body.vy = 0;
      body.rot = clamp(body.rot * 0.8 + (nextX - prevX) * 0.45, -24, 24);

      const now = performance.now();
      drag.samples.push({ t: now, x: nextX, y: nextY });
      while (drag.samples.length > 6 || (drag.samples.length > 2 && now - drag.samples[0].t > 75)) {
        drag.samples.shift();
      }
    });

    const endDrag = (event) => {
      body.pressed = false;
      if (!drag || drag.body !== body || drag.pointerId !== event.pointerId) return;
      const session = drag;
      drag = null;

      body.el.classList.remove("is-dragging");
      stage.classList.remove("is-dragging");

      if (typeof el.releasePointerCapture === "function") {
        try {
          if (el.hasPointerCapture && el.hasPointerCapture(event.pointerId)) {
            el.releasePointerCapture(event.pointerId);
          }
        } catch {
          // Ignore if capture was already released
        }
      }

      if (session.moved) {
        body.justDraggedUntil = performance.now() + 260;
        const first = session.samples[0];
        const last = session.samples[session.samples.length - 1];
        const dt = Math.max(0.016, (last.t - first.t) / 1000);
        const rawVx = (last.x - first.x) / dt;
        const rawVy = (last.y - first.y) / dt;
        const speed = Math.hypot(rawVx, rawVy);
        const cap = speed > MAX_FLING_SPEED ? MAX_FLING_SPEED / speed : 1;

        body.vx = rawVx * cap;
        body.vy = rawVy * cap;
        body.vr = clamp(body.vx * 0.16, -240, 240);
      } else if (spec.kind !== "project") {
        // Playful zero-g hop & spin when tapping/clicking decorative tokens or AA shards
        const spinSign = Math.random() < 0.5 ? -1 : 1;
        body.vy -= 260 / spec.mass;
        body.vx += ((Math.random() - 0.5) * 160) / spec.mass;
        body.vr += spinSign * (spec.kind === "shard" ? 185 : 95);
        triggerImpactGlow(body);
      }
    };

    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
  }

  masthead.addEventListener("pointermove", onStagePointerMove, { passive: true });
  masthead.addEventListener("pointerleave", onMastheadLeave, { passive: true });

  /* ------------------------------------------------------------------------
     6. Passive Scroll Parallax, Mobile Tilt, Visibility & Off-Screen Gating
     ------------------------------------------------------------------------ */
  const computeScrollTarget = () => {
    scrollY = window.scrollY || window.pageYOffset || 0;
    const mastheadH = masthead.offsetHeight || window.innerHeight || 720;
    targetHeroExit = clamp01(scrollY / Math.max(260, mastheadH * 0.86));
  };

  const onScroll = () => {
    computeScrollTarget();
    if (ptrActive && finePointer) {
      const pos = clientToStage(ptrClientX, ptrClientY);
      ptrStageX = pos.x;
      ptrStageY = pos.y;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // Gentle mobile tilt bias when DeviceOrientationEvent is available
  const onDeviceOrientation = (event) => {
    if (!isMobileMode || reducedMotion || !isStageVisible) return;
    if (typeof event.gamma !== "number" || typeof event.beta !== "number") return;
    tiltBiasX = clamp(event.gamma, -25, 25) * 0.55;
    tiltBiasY = clamp(event.beta - 42, -25, 25) * 0.35;
  };
  if (typeof window.DeviceOrientationEvent !== "undefined") {
    window.addEventListener("deviceorientation", onDeviceOrientation, { passive: true });
  }

  // Pause rAF when #masthead is off-screen
  let stageObserver = null;
  if (typeof IntersectionObserver === "function") {
    stageObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target !== masthead) continue;
          isStageVisible = entry.isIntersecting;
          if (isStageVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        }
      },
      { rootMargin: "80px 0px", threshold: 0 }
    );
    stageObserver.observe(masthead);
  }

  // Pause rAF when browser tab is hidden
  const onVisibilityChange = () => {
    isTabHidden = Boolean(document.hidden);
    if (isTabHidden) {
      stopLoop();
    } else {
      startLoop();
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  // Responsive re-measurement on ResizeObserver (debounced to rAF)
  let resizeRaf = 0;
  const scheduleMeasure = ({ snapPositions = false } = {}) => {
    if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
    resizeRaf = window.requestAnimationFrame(() => {
      resizeRaf = 0;
      measureLayout({ snapPositions });
    });
  };

  let resizeObserver = null;
  if (typeof ResizeObserver === "function") {
    resizeObserver = new ResizeObserver(() => scheduleMeasure({ snapPositions: false }));
    resizeObserver.observe(masthead);
  } else {
    window.addEventListener("resize", () => scheduleMeasure({ snapPositions: false }), {
      passive: true,
    });
  }

  // React to EN/AR language toggle & RTL mirror automatically
  let lastLang = getDocLang();
  let lastDir = document.documentElement.dir || "ltr";
  const docObserver = new MutationObserver(() => {
    const nextLang = getDocLang();
    const nextDir = document.documentElement.dir || "ltr";
    if (nextLang !== lastLang || nextDir !== lastDir) {
      lastLang = nextLang;
      lastDir = nextDir;
      syncLocalizedLabels();
      scheduleMeasure({ snapPositions: reducedMotion });
    }
  });
  docObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang", "dir"],
  });

  // React live to reduced-motion and pointer capability media changes
  const reducedMq = window.matchMedia ? window.matchMedia(REDUCED_MOTION_MQ) : null;
  const fineMq = window.matchMedia ? window.matchMedia(FINE_POINTER_MQ) : null;

  const syncCapabilities = () => {
    reducedMotion = isReducedMotion();
    finePointer = isFinePointer();
    stage.classList.toggle("is-reduced-motion", reducedMotion);

    if (reducedMotion) {
      stopLoop();
      for (const body of bodies) {
        body.popScale = 1;
        body.popOpacity = 1;
        body.popSettled = true;
        body.liftScale = 1;
        body.vx = 0;
        body.vy = 0;
        body.vr = 0;
      }
      renderBodiesStaticOrLive();
    } else {
      startLoop();
    }
  };

  if (reducedMq && typeof reducedMq.addEventListener === "function") {
    reducedMq.addEventListener("change", syncCapabilities);
  }
  if (fineMq && typeof fineMq.addEventListener === "function") {
    fineMq.addEventListener("change", syncCapabilities);
  }

  // Initial localized labels, layout measurement & launch
  syncLocalizedLabels();
  measureLayout({ snapPositions: true });
  mountTime = performance.now();

  // Re-measure once web fonts finish loading so text keep-out boxes are exact
  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
    document.fonts.ready.then(() => {
      scheduleMeasure({ snapPositions: reducedMotion });
    });
  }

  if (!reducedMotion) {
    startLoop();
  }

  return {
    refresh: () => {
      syncLocalizedLabels();
      scheduleMeasure({ snapPositions: reducedMotion });
    },
    destroy: () => {
      stopLoop();
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      if (stageObserver) stageObserver.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      docObserver.disconnect();
      masthead.removeEventListener("pointermove", onStagePointerMove);
      masthead.removeEventListener("pointerleave", onMastheadLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("deviceorientation", onDeviceOrientation);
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
  initAntigravityPlayground();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMount, { once: true });
  } else {
    autoMount();
  }
}
