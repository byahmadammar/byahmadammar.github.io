/**
 * Ambient Interactive Aurora Canvas
 * Renders soft flowing organic luminous contour ribbons + gentle cursor-reactive light bloom.
 * - Zero grid patterns or particle meshes.
 * - Adapts live on Light/Dark theme switches via `portfolio:themechange`.
 * - Respects `prefers-reduced-motion: reduce` (renders one calm static frame, zero loop).
 */

export function initAmbientCanvas(canvas) {
  if (!canvas || typeof canvas.getContext !== "function") return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotionMq =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let time = 0;

  const pointer = {
    targetX: 0.68,
    targetY: 0.24,
    x: 0.68,
    y: 0.24,
    active: false,
  };

  const getPalette = () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    if (isDark) {
      return {
        ribbons: [
          { color: "rgba(56, 189, 248, 0.14)", width: 1.5, amp: 44, freq: 0.0022, yBase: 0.22, speed: 0.42 },
          { color: "rgba(52, 211, 153, 0.12)", width: 1.35, amp: 38, freq: 0.0027, yBase: 0.42, speed: -0.34 },
          { color: "rgba(251, 146, 60, 0.09)", width: 1.2, amp: 32, freq: 0.0019, yBase: 0.68, speed: 0.26 },
        ],
        bloomA: "rgba(56, 189, 248, 0.12)",
        bloomB: "rgba(52, 211, 153, 0.08)",
      };
    }
    return {
      ribbons: [
        { color: "rgba(0, 82, 204, 0.11)", width: 1.5, amp: 42, freq: 0.0022, yBase: 0.22, speed: 0.4 },
        { color: "rgba(4, 120, 87, 0.10)", width: 1.35, amp: 36, freq: 0.0026, yBase: 0.44, speed: -0.32 },
        { color: "rgba(194, 65, 12, 0.08)", width: 1.2, amp: 30, freq: 0.0019, yBase: 0.70, speed: 0.25 },
      ],
      bloomA: "rgba(0, 82, 204, 0.08)",
      bloomB: "rgba(4, 120, 87, 0.06)",
    };
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const drawFrame = () => {
    const palette = getPalette();
    ctx.clearRect(0, 0, width, height);

    // Smooth pointer inertia
    pointer.x += (pointer.targetX - pointer.x) * 0.055;
    pointer.y += (pointer.targetY - pointer.y) * 0.055;

    const px = pointer.x * width;
    const py = pointer.y * height;

    // Soft organic cursor-reactive illumination
    const bloomRadius = Math.max(width, height) * 0.34;
    const grad = ctx.createRadialGradient(px, py, 0, px, py, bloomRadius);
    grad.addColorStop(0, palette.bloomA);
    grad.addColorStop(0.5, palette.bloomB);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Organic silk topographic wave contours that gently flex around the pointer
    const step = width < 640 ? 28 : 22;
    for (let rIdx = 0; rIdx < palette.ribbons.length; rIdx += 1) {
      const r = palette.ribbons[rIdx];
      const baseY = height * r.yBase;

      for (let echo = 0; echo < 3; echo += 1) {
        ctx.beginPath();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = Math.max(0.75, r.width - echo * 0.25);

        const echoOffset = echo * 18;
        const phase = time * r.speed + rIdx * 1.7 + echo * 0.45;

        for (let x = -step; x <= width + step; x += step) {
          const dx = x - px;
          const dy = baseY + echoOffset - py;
          const dist = Math.hypot(dx, dy);
          const pull = Math.exp(-(dist * dist) / (2 * 220 * 220)) * 28;
          const wave =
            Math.sin(x * r.freq + phase) * r.amp +
            Math.cos(x * r.freq * 0.55 - phase * 0.8) * (r.amp * 0.45);
          const y = baseY + echoOffset + wave + (dy >= 0 ? pull : -pull);

          if (x === -step) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }
    }
  };

  const loop = () => {
    time += 0.014;
    drawFrame();
    rafId = window.requestAnimationFrame(loop);
  };

  const start = () => {
    window.cancelAnimationFrame(rafId);
    resize();
    drawFrame();
    if (!reducedMotionMq || !reducedMotionMq.matches) {
      rafId = window.requestAnimationFrame(loop);
    }
  };

  window.addEventListener("resize", () => {
    resize();
    drawFrame();
  });

  window.addEventListener(
    "pointermove",
    (event) => {
      if (width > 0 && height > 0) {
        pointer.targetX = event.clientX / width;
        pointer.targetY = event.clientY / height;
        pointer.active = true;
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
    } else if (!reducedMotionMq || !reducedMotionMq.matches) {
      rafId = window.requestAnimationFrame(loop);
    }
  });

  if (reducedMotionMq && typeof reducedMotionMq.addEventListener === "function") {
    reducedMotionMq.addEventListener("change", start);
  }

  start();
}
