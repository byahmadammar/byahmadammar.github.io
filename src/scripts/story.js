/**
 * Motion system (Round 12, preview).
 *
 * Every animation here has a job; decorative motion was removed.
 *  - ONE shared requestAnimationFrame loop for the whole site (registerFrameConsumer +
 *    wakeSharedLoop). It stops itself when nothing moves, so idle CPU is 0%.
 *  - Zero layout reads inside scroll handlers or the rAF loop: element offsets are cached on
 *    init, resize, fonts.ready and ResizeObserver; frames only do arithmetic + transform writes.
 *  - Writes are transform / opacity only, dirty-checked, on leaf elements.
 *
 * Hooks (markup owned by home / pages, motion owned here):
 *  1. [data-fold]       Scroll-linked fold-flatten of the real product shot: the screenshot or
 *                       demo video starts tilted back from its bottom hinge and lands flat as you
 *                       scroll, handing you the real app window. Calm or OS reduced motion = flat.
 *  2. video[data-inview]  Muted demo loops play only while >=35% visible and the tab is visible.
 *                       Calm mode or OS reduced motion = paused on the poster.
 *                       A real <button type="button" class="video-toggle"> pause/play control is
 *                       injected into the video's parent container.
 *  3. Footer wordmark   The levitating "Ahmed Ammar" / "أحمد عمار" (owner's favourite):
 *                       EN staggered wave with the electric-blue final r capped at -22px / 3deg,
 *                       AR both words level (0deg). Rises as the footer scrolls in, then bobs.
 *
 * Removed in Round 12 (decorative, no job): halftone dot-wave canvas, word-mask heading reveals,
 * glass-card fold-ins and row scrubs, sticky horizontal gallery glide, uniform fade-up entrances
 * on figures, page progress hairline, header tone switching, counter tick, footer rocket launch,
 * and every pointer effect (cursor halo, card spotlights, magnetic buttons, tilt, tap ripples).
 *
 * Motion modes:
 *  - data-motion="calm" (header toggle, localStorage["motion"]): no fold, no rise, no bob,
 *    videos paused on the poster. Explicit user actions (the video play button) still work.
 *  - OS prefers-reduced-motion: reduce: no scroll movement, no bob, videos paused on the poster.
 */

export const CHEVRON_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 6.75L9 11.25L13.5 6.75"/></svg>`;

const PAUSE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false"><rect x="3.5" y="2.5" width="3" height="11" rx="0.75"/><rect x="9.5" y="2.5" width="3" height="11" rx="0.75"/></svg>`;

const PLAY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false"><path d="M4.5 2.9v10.2a.6.6 0 0 0 .92.5l7.7-5.1a.6.6 0 0 0 0-1L5.42 2.4a.6.6 0 0 0-.92.5z"/></svg>`;

const VIDEO_LABELS = {
  en: { pause: "Pause demo video", play: "Play demo video" },
  ar: { pause: "إيقاف الفيديو", play: "تشغيل الفيديو" },
};

let activeStoryController = null;

// Global single-rAF consumer bus shared by every script on the page.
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

function docLang() {
  const lang = (typeof document !== "undefined" && document.documentElement.lang) || "en";
  return lang.toLowerCase().startsWith("ar") ? "ar" : "en";
}

// Signature float profile: EN staggered wave (-6..-17px, <=1.5deg) + electric-blue final r capped
// at -22px / 3deg; AR words level (0deg, equal height) so the Arabic baseline stays level.
const EN_GLYPH_PROFILES = [
  { y: -6, rot: -0.9 }, // A
  { y: -12, rot: 0.8 }, // h
  { y: -8, rot: -0.6 }, // m
  { y: -15, rot: -1.3 }, // e
  { y: -10, rot: 1.0 }, // d
  { y: -13, rot: -1.1 }, // A
  { y: -9, rot: 0.7 }, // m
  { y: -17, rot: 1.4 }, // m
  { y: -14, rot: -1.5 }, // a
  { y: -22, rot: 3.0 }, // r (signature electric-blue float)
];

const AR_WORD_PROFILES = [
  { y: -14, rot: 0 }, // أحمد
  { y: -14, rot: 0 }, // عمار
];

// Fold-flatten geometry (desktop / narrow). Origin is 50% 100% (bottom center, set in CSS):
// bottom width never exceeds element width (0px horizontal overflow at any viewport), and
// negative liftRatio compensates perspective foreshortening so the top edge stays right below
// the intro text without leaving a gap or overlapping text above.
const FOLD_DESKTOP = { rot: 28, scale: 0.88, liftRatio: -0.32, maxLift: -260, persp: 1400 };
const FOLD_NARROW = { rot: 20, scale: 0.92, liftRatio: -0.14, maxLift: -96, persp: 1100 };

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

// The gallery rail was removed; kept as a no-op so older callers don't throw.
export function goToSlide() {}

export function initStory() {
  const rootEl = document.documentElement;
  const footerEl = document.querySelector(".site-footer");
  const footerWordmarkEl = document.getElementById("footer-wordmark");
  const footerMonogramEl = document.getElementById("footer-monogram");

  if (!rootEl.dataset.motion) {
    rootEl.dataset.motion = "full";
  }

  let calmMode = isCalmMotionMode();
  let osReduced = prefersReducedMotion();
  // "still" = no scroll movement, no idle bob, videos paused on their poster.
  let still = calmMode || osReduced;
  rootEl.classList.add("has-motion");
  rootEl.classList.toggle("is-reduced-motion", calmMode);
  rootEl.classList.toggle("is-os-reduced", osReduced);

  /* ------------------------------------------------------------------------
     Cached geometry (updated ONLY on init, resize, fonts.ready, ResizeObserver)
     ------------------------------------------------------------------------ */
  let cachedVh = window.innerHeight || 800;
  let cachedVw = window.innerWidth || 1280;
  let cachedDocH = document.documentElement.scrollHeight || cachedVh;
  let cachedFooterTop = 0;
  let cachedFooterHeight = 320;

  let targetScrollY = window.scrollY || window.pageYOffset || 0;
  let smoothScrollY = targetScrollY;

  // [data-fold] registry: el -> { docTop, height, targetP, currentP, lastApplied, inView }
  const foldState = new Map();

  let footerVisible = false;
  let targetFooterP = 0;
  let currentFooterP = 0;
  let lastAppliedFooterP = -1;
  let footerGlyphs = []; // { el, y, rot }

  let rafId = 0;
  let lastFrameTime = 0;

  const getUntransformedDocTop = (el) => {
    let top = 0;
    let node = el;
    while (node && node !== document.body && node !== document.documentElement) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return top;
  };

  /* ------------------------------------------------------------------------
     1. Layout cache
     ------------------------------------------------------------------------ */
  const cacheLayoutMetrics = () => {
    cachedVh = window.innerHeight || 800;
    cachedVw = window.innerWidth || 1280;
    cachedDocH = document.documentElement.scrollHeight || cachedVh;

    for (const [el, st] of foldState.entries()) {
      if (!el.isConnected) {
        foldState.delete(el);
        continue;
      }
      st.docTop = getUntransformedDocTop(el);
      st.height = el.offsetHeight || 0;
      st.lastApplied = -1;
    }

    if (footerEl) {
      cachedFooterTop = getUntransformedDocTop(footerEl);
      cachedFooterHeight = footerEl.offsetHeight || 320;
    }

    lastAppliedFooterP = -1;
  };

  /* ------------------------------------------------------------------------
     2. Observers: fold visibility, footer, in-view video
     ------------------------------------------------------------------------ */
  const hasIO = typeof IntersectionObserver === "function";

  const foldObserver = hasIO
    ? new IntersectionObserver(
        (entries) => {
          let entered = false;
          for (const entry of entries) {
            const st = foldState.get(entry.target);
            if (!st) continue;
            st.inView = entry.isIntersecting;
            if (entry.isIntersecting) entered = true;
          }
          if (entered) {
            computeTargets();
            ensureLoop();
          }
        },
        { rootMargin: "160px 0px", threshold: 0 }
      )
    : null;

  if (footerEl && hasIO) {
    new IntersectionObserver(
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
    ).observe(footerEl);
  } else if (footerEl) {
    footerVisible = true;
  }

  const videoState = new Map(); // video -> { ratio, userPaused, userPlay, btn }

  const videoObserver = hasIO
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const st = videoState.get(entry.target);
            if (!st) continue;
            st.ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
            syncVideo(entry.target);
          }
        },
        { threshold: [0, 0.35, 0.6] }
      )
    : null;

  const renderVideoButton = (video) => {
    const st = videoState.get(video);
    if (!st || !st.btn) return;
    const labels = VIDEO_LABELS[docLang()];
    const playing = !video.paused && !video.ended;
    const label = playing ? labels.pause : labels.play;
    st.btn.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
    st.btn.setAttribute("aria-label", label);
    st.btn.setAttribute("title", label);
    st.btn.dataset.state = playing ? "playing" : "paused";
  };

  const showPoster = (video) => {
    // Setting preload="none" and calling load() resets the HTML5 show-poster flag to true
    // and drops decoded frames without re-downloading the media file.
    if (video.currentTime > 0 || video.readyState > 0) {
      try {
        video.preload = "none";
        video.load();
      } catch {
        // Ignore
      }
    }
  };

  const syncVideo = (video) => {
    const st = videoState.get(video);
    if (!st) return;
    const tabVisible = document.visibilityState !== "hidden";
    const inView = st.ratio >= 0.35 || (!hasIO && tabVisible);
    const allowed = st.userPlay || (!still && !st.userPaused);
    if (inView && tabVisible && allowed) {
      if (video.paused) {
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(() => renderVideoButton(video));
      }
    } else if (!video.paused) {
      video.pause();
    }
    renderVideoButton(video);
  };

  const registerVideo = (video) => {
    if (videoState.has(video)) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    video.removeAttribute("autoplay");
    video.autoplay = false;
    if (!video.getAttribute("preload")) video.preload = "none";

    const st = { ratio: 0, userPaused: false, userPlay: false, btn: null };
    videoState.set(video, st);

    let host = video.parentElement;
    if (host && host.querySelector(":scope > figcaption") && !host.classList.contains("video-stage")) {
      const stage = document.createElement("div");
      stage.className = "video-stage";
      host.insertBefore(stage, video);
      stage.appendChild(video);
      host = stage;
    }
    if (host) {
      let btn = host.querySelector(":scope > .video-toggle");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "video-toggle";
        host.classList.add("has-video-toggle");
        host.appendChild(btn);
      }
      if (video.id) btn.setAttribute("aria-controls", video.id);
      st.btn = btn;
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        if (video.paused) {
          st.userPaused = false;
          st.userPlay = true; // explicit user action overrides Calm / reduced motion
          const p = video.play();
          if (p && typeof p.catch === "function") p.catch(() => renderVideoButton(video));
        } else {
          st.userPaused = true;
          st.userPlay = false;
          video.pause();
        }
        renderVideoButton(video);
      });
    }

    video.addEventListener("play", () => renderVideoButton(video));
    video.addEventListener("pause", () => renderVideoButton(video));

    if (videoObserver) videoObserver.observe(video);
    syncVideo(video);
  };

  document.addEventListener("visibilitychange", () => {
    for (const video of videoState.keys()) syncVideo(video);
  });

  /**
   * Scan a scope for motion hooks ([data-fold], video[data-inview]).
   * Safe to call repeatedly after re-render or language switch.
   */
  const observeReveals = (scope = document) => {
    const root = scope && typeof scope.querySelectorAll === "function" ? scope : document;

    for (const el of Array.from(foldState.keys())) {
      if (!el.isConnected) {
        foldState.delete(el);
        if (foldObserver) foldObserver.unobserve(el);
      }
    }
    for (const video of Array.from(videoState.keys())) {
      if (!video.isConnected) {
        videoState.delete(video);
        if (videoObserver) videoObserver.unobserve(video);
      }
    }

    root.querySelectorAll("[data-fold]").forEach((el) => {
      if (foldState.has(el)) return;
      foldState.set(el, {
        docTop: getUntransformedDocTop(el),
        height: el.offsetHeight || 0,
        targetP: 1,
        currentP: 1,
        lastApplied: -1,
        inView: !foldObserver,
      });
      if (foldObserver) foldObserver.observe(el);
    });

    root.querySelectorAll("video[data-inview]").forEach(registerVideo);

    cacheLayoutMetrics();
    snapAllImmediate();
  };

  /* ------------------------------------------------------------------------
     3. Giant levitating footer wordmark builder
     ------------------------------------------------------------------------ */
  const renderFooterWordmark = (nameText, lang) => {
    if (!footerWordmarkEl) return;
    const clean = String(nameText || "Ahmed Ammar").replace(/\s+/g, " ").trim();
    const isArabic = lang === "ar" || /[\u0600-\u06FF]/.test(clean);
    const frag = document.createDocumentFragment();
    footerGlyphs = [];

    if (isArabic) {
      // Intact whole words preserve Arabic cursive joining and keep both words level.
      clean
        .split(" ")
        .filter(Boolean)
        .forEach((word, idx) => {
          const span = document.createElement("span");
          span.className = "wordmark-glyph wordmark-glyph--ar";
          span.textContent = word;
          const prof = AR_WORD_PROFILES[idx] || AR_WORD_PROFILES[AR_WORD_PROFILES.length - 1];
          span.style.setProperty("--glyph-bob-delay", `${(idx * 0.45).toFixed(2)}s`);
          frag.appendChild(span);
          footerGlyphs.push({ el: span, y: prof.y, rot: prof.rot });
        });
    } else {
      const words = clean.split(" ").filter(Boolean);
      const totalChars = clean.replace(/\s+/g, "").length;
      let glyphIdx = 0;
      words.forEach((word) => {
        const wordWrap = document.createElement("span");
        wordWrap.className = "wordmark-word";
        Array.from(word).forEach((ch) => {
          const span = document.createElement("span");
          span.className = "wordmark-glyph";
          if (glyphIdx === totalChars - 1) span.classList.add("wordmark-glyph--peak");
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
    applyVisualState();
  };

  /* ------------------------------------------------------------------------
     4. Scroll targets (pure arithmetic, zero layout reads)
     ------------------------------------------------------------------------ */
  const computeTargets = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    targetScrollY = scrollY;
    const vh = cachedVh;
    const docH = cachedDocH;
    const maxScroll = Math.max(0, docH - vh);

    for (const st of foldState.values()) {
      if (still || maxScroll < 100) {
        st.targetP = 1;
        continue;
      }
      if (st.docTop < vh) {
        // Shot starts in the first screen (home hero or project lead video):
        // flattens smoothly over the first ~0.68vh of scroll (or available scroll room).
        const desiredEnd = Math.max(220, Math.min(vh * 0.68, st.docTop + st.height * 0.5 - vh * 0.32));
        const end = Math.min(desiredEnd, maxScroll);
        st.targetP = easeOutCubic(clamp01(scrollY / Math.max(100, end)));
      } else {
        // Shot starts below the first screen: tilts in as its top enters, flat by ~30% vh.
        const relTop = st.docTop - scrollY;
        const span = Math.min(Math.max(200, vh * 0.68), Math.max(120, docH - st.docTop));
        st.targetP = easeOutCubic(clamp01((vh - relTop) / span));
      }
    }

    if (footerEl) {
      const relTop = cachedFooterTop - scrollY;
      if (still) {
        targetFooterP = 1;
      } else if (footerVisible) {
        const atBottom = scrollY + vh >= docH - 8 ? 1 : 0;
        const rawP = clamp01((vh - relTop) / Math.max(180, cachedFooterHeight * 0.88));
        targetFooterP = Math.max(atBottom, easeOutCubic(rawP));
      } else {
        targetFooterP = relTop >= vh ? 0 : 1;
      }
    }
  };

  /* ------------------------------------------------------------------------
     5. Compositor-only writes (transform only on fold & wordmark — full contrast!)
     ------------------------------------------------------------------------ */
  const applyVisualState = () => {
    const fold = cachedVw <= 768 ? FOLD_NARROW : FOLD_DESKTOP;
    for (const [el, st] of foldState.entries()) {
      if (!st.inView && st.lastApplied !== -1) continue;
      if (Math.abs(st.currentP - st.lastApplied) < 0.0015) continue;
      st.lastApplied = st.currentP;
      const inv = 1 - st.currentP;
      if (inv < 0.002) {
        el.style.transform = "none";
        el.classList.add("is-flat");
      } else {
        el.classList.remove("is-flat");
        const rx = inv * fold.rot;
        const sc = fold.scale + st.currentP * (1 - fold.scale);
        const h = st.height || (cachedVw <= 768 ? 220 : 680);
        const baseLift = clamp(h * fold.liftRatio, fold.maxLift, 0);
        const y = inv * baseLift;
        el.style.transform = `perspective(${fold.persp}px) translate3d(0, ${y.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      }
    }

    if (footerEl && (footerVisible || currentFooterP > 0 || lastAppliedFooterP === -1) && Math.abs(currentFooterP - lastAppliedFooterP) > 0.001) {
      lastAppliedFooterP = currentFooterP;
      const mobileScale = cachedVw < 640 ? 0.62 : 1;
      const shouldBob = !still && footerVisible && currentFooterP > 0.96;
      if (footerWordmarkEl) {
        footerWordmarkEl.style.opacity = "";
        footerWordmarkEl.classList.toggle("is-levitating", shouldBob);
      }
      for (const g of footerGlyphs) {
        const yVal = calmMode ? clamp(g.y * 0.22, -9.5, 0) * currentFooterP : g.y * mobileScale * currentFooterP;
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
  };

  /* ------------------------------------------------------------------------
     6. ONE shared self-stopping rAF loop
     ------------------------------------------------------------------------ */
  const tick = (now) => {
    rafId = 0;
    const dt = lastFrameTime ? Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000)) : 1 / 60;
    lastFrameTime = now;

    // Critically damped follow: smooths discrete wheel ticks without trailing behind the hand.
    const alpha = 1 - Math.exp(-12 * dt);

    smoothScrollY += (targetScrollY - smoothScrollY) * alpha;
    if (Math.abs(targetScrollY - smoothScrollY) < 0.25) smoothScrollY = targetScrollY;
    currentFooterP += (targetFooterP - currentFooterP) * alpha;

    let maxDelta = Math.max(
      Math.abs(targetScrollY - smoothScrollY) / Math.max(1, cachedVh),
      footerVisible ? Math.abs(targetFooterP - currentFooterP) : 0
    );

    for (const st of foldState.values()) {
      if (!st.inView) {
        st.currentP = st.targetP;
        continue;
      }
      st.currentP += (st.targetP - st.currentP) * alpha;
      maxDelta = Math.max(maxDelta, Math.abs(st.targetP - st.currentP));
    }

    const storyActive = maxDelta >= 0.0008;
    if (!storyActive) {
      smoothScrollY = targetScrollY;
      currentFooterP = targetFooterP;
      for (const st of foldState.values()) st.currentP = st.targetP;
    }

    applyVisualState();

    let consumerActive = false;
    if (frameConsumers.size > 0) {
      const frameCtx = { now, dt, targetScrollY, smoothScrollY };
      for (const consumer of frameConsumers) {
        try {
          if (consumer(frameCtx) === true) consumerActive = true;
        } catch {
          // Keep the shared loop resilient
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
    currentFooterP = targetFooterP;
    for (const st of foldState.values()) {
      st.currentP = st.targetP;
      st.lastApplied = -1;
    }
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
     7. Footer monogram hop (rare, click-only: delight tier)
     ------------------------------------------------------------------------ */
  if (footerMonogramEl) {
    footerMonogramEl.addEventListener("click", () => {
      if (still) return;
      footerMonogramEl.classList.remove("is-hopping");
      window.requestAnimationFrame(() => footerMonogramEl.classList.add("is-hopping"));
    });
    footerMonogramEl.addEventListener("animationend", () => footerMonogramEl.classList.remove("is-hopping"));
  }

  /* ------------------------------------------------------------------------
     8. Passive scroll / resize / motion-mode listeners
     ------------------------------------------------------------------------ */
  const onScroll = () => {
    computeTargets();
    ensureLoop();
  };

  let resizeTimer = 0;
  const relayout = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      cacheLayoutMetrics();
      snapAllImmediate();
    }, 80);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", relayout, { passive: true });
  window.addEventListener("load", relayout, { once: true });

  // Late layout shifts (lazy images, fonts) keep cached offsets honest.
  if (typeof ResizeObserver === "function" && document.body) {
    let lastBodyH = -1;
    new ResizeObserver((entries) => {
      const h = Math.round(entries[0]?.contentRect?.height || 0);
      if (h === lastBodyH) return;
      lastBodyH = h;
      relayout();
    }).observe(document.body);
  }

  const syncMotionMode = () => {
    calmMode = isCalmMotionMode();
    osReduced = prefersReducedMotion();
    still = calmMode || osReduced;
    rootEl.classList.toggle("is-reduced-motion", calmMode);
    rootEl.classList.toggle("is-os-reduced", osReduced);
    for (const [video, st] of videoState.entries()) {
      if (still) {
        st.userPlay = false;
        if (!video.paused) video.pause();
        showPoster(video);
      }
      syncVideo(video);
    }
    cacheLayoutMetrics();
    snapAllImmediate();
  };

  window.addEventListener("portfolio:motionchange", syncMotionMode);
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof mq.addEventListener === "function") mq.addEventListener("change", syncMotionMode);
  }

  const refreshVideoLabels = () => {
    for (const video of videoState.keys()) renderVideoButton(video);
  };

  // Language switches flip <html lang>; keep injected video button labels in sync.
  if (typeof MutationObserver === "function") {
    new MutationObserver(refreshVideoLabels).observe(rootEl, { attributes: true, attributeFilter: ["lang"] });
  }

  const controller = {
    // Legacy no-ops (rail, header tone, ink sweep, word-mask headings were removed).
    goToSlide: () => {},
    getActiveSlide: () => 0,
    getInkSweep: () => 0,
    refreshHeaderTone: () => {},
    prepareScrubHeadings: () => {},
    refreshMetrics: () => {
      cacheLayoutMetrics();
      computeTargets();
      ensureLoop();
    },
    observeReveals,
    renderFooterWordmark,
    refreshRail: () => {
      window.requestAnimationFrame(() => {
        cacheLayoutMetrics();
        snapAllImmediate();
      });
    },
    refreshVideoLabels,
    updateProgress: snapAllImmediate,
  };

  activeStoryController = controller;
  observeReveals(document);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      cacheLayoutMetrics();
      snapAllImmediate();
    });
  }

  return controller;
}
