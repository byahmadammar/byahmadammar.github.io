/**
 * Ambient Subtle Canvas Background
 * Renders low-contrast peripheral contours with minimal CPU/battery overhead.
 * - Mobile / touch viewports: renders one crisp static frame (0% idle CPU, 0 TBT).
 * - Desktop pointer devices: throttled subtle drift + smooth cursor-reactive bloom.
 * - Adapts live on Light/Dark theme switches via `portfolio:themechange`.
 */

export function initAmbientCanvas(canvas) {
  if (!canvas || typeof canvas.getContext !== "function") return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotionMq =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  const coarseMq =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(pointer: coarse)")
      : null;

  let width = 0;
  let height = 0;
  let rafId = 0;
  let lastFrameTs = 0;
  let time = 0;

  const pointer = {
    targetX: 0.8,
    targetY: 0.16,
    x: 0.8,
    y: 0.16,
  };

  const shouldAnimate = () => {
    if (reducedMotionMq && reducedMotionMq.matches) return false;
    if (coarseMq && coarseMq.matches) return false;
    return window.innerWidth >= 900;
  };

  const getPalette = () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    if (isDark) {
      return {
        ribbons: [
          { color: "rgba(56, 189, 248, 0.055)", width: 1.1, amp: 16, freq: 0.002, yBase: 0.07, speed: 0.2 },
          { color: "rgba(52, 211, 153, 0.045)", width: 1.0, amp: 16, freq: 0.0022, yBase: 0.93, speed: -0.18 },
        ],
        bloomA: "rgba(56, 189, 248, 0.055)",
        bloomB: "rgba(52, 211, 153, 0.025)",
      };
    }
    return {
      ribbons: [
        { color: "rgba(0, 82, 204, 0.045)", width: 1.1, amp: 14, freq: 0.002, yBase: 0.07, speed: 0.18 },
        { color: "rgba(4, 120, 87, 0.04)", width: 1.0, amp: 14, freq: 0.0022, yBase: 0.93, speed: -0.16 },
      ],
      bloomA: "rgba(0, 82, 204, 0.04)",
      bloomB: "rgba(4, 120, 87, 0.02)",
    };
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    // Logical 1x canvas resolution keeps ambient bloom feather-light on all GPUs/CPUs
    canvas.width = Math.max(1, width);
    canvas.height = Math.max(1, height);
  };

  const drawFrame = () => {
    const palette = getPalette();
    ctx.clearRect(0, 0, width, height);

    pointer.x += (pointer.targetX - pointer.x) * 0.08;
    pointer.y += (pointer.targetY - pointer.y) * 0.08;

    const px = pointer.x * width;
    const py = pointer.y * height;

    const bloomRadius = Math.max(width, height) * 0.34;
    const grad = ctx.createRadialGradient(px, py, 0, px, py, bloomRadius);
    grad.addColorStop(0, palette.bloomA);
    grad.addColorStop(0.55, palette.bloomB);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle top and bottom perimeter contours — completely clear of central text
    const step = 36;
    for (let rIdx = 0; rIdx < palette.ribbons.length; rIdx += 1) {
      const r = palette.ribbons[rIdx];
      const baseY = height * r.yBase;

      ctx.beginPath();
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.width;

      const phase = time * r.speed + rIdx * 1.9;
      for (let x = -step; x <= width + step; x += step) {
        const wave = Math.sin(x * r.freq + phase) * r.amp;
        const y = baseY + wave;
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  };

  const loop = (ts) => {
    if (ts - lastFrameTs >= 48) {
      lastFrameTs = ts;
      time += 0.015;
      drawFrame();
    }
    rafId = window.requestAnimationFrame(loop);
  };

  const start = () => {
    window.cancelAnimationFrame(rafId);
    resize();
    drawFrame();
    if (shouldAnimate()) {
      rafId = window.requestAnimationFrame(loop);
    }
  };

  window.addEventListener("resize", start, { passive: true });

  window.addEventListener(
    "pointermove",
    (event) => {
      if (width > 0 && height > 0) {
        pointer.targetX = event.clientX / width;
        pointer.targetY = event.clientY / height;
      }
    },
    { passive: true }
  );

  window.addEventListener("portfolio:themechange", () => {
    drawFrame();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else if (shouldAnimate()) {
      rafId = window.requestAnimationFrame(loop);
    }
  });

  if (reducedMotionMq && typeof reducedMotionMq.addEventListener === "function") {
    reducedMotionMq.addEventListener("change", start);
  }

  // Defer initial ambient draw until after first paint so LCP/TBT remain unaffected
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(start, { timeout: 400 });
  } else {
    window.setTimeout(start, 60);
  }
}
