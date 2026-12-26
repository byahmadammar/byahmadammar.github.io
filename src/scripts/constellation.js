/**
 * Interactive 3D-Feel Systems Constellation / Topology Graph
 * Renders orbital depth rings, subtle 3D-projected background stars, and live bezier
 * signal pulses connecting Ahmed Ammar's core Rust/Win32 hub to interactive project nodes.
 * - Hovering/focusing any node highlights its live edges & updates the console readout.
 * - Clicking any node jumps smoothly directly into that live interactive playground or section.
 * - Respects prefers-reduced-motion and renders feather-light static frame on touch devices.
 */

const NODES = [
  {
    id: "core",
    label: "ahmed@ammar",
    cmd: "ahmed@ammar:~$ status --stack rust,win32,security",
    meta: "Rust · Win32/NTFS · Cairo",
    target: "#playgrounds",
    xPct: 50,
    yPct: 50,
    dot: "cyan",
    isCore: true,
  },
  {
    id: "agentscrub",
    label: "AgentScrub",
    cmd: "ahmed@ammar:~$ jump --demo agentscrub-playground",
    meta: "Live Secret Redactor & Compressor",
    target: "#playground-agentscrub",
    xPct: 22,
    yPct: 24,
    dot: "emerald",
  },
  {
    id: "buildreap",
    label: "BuildReap",
    cmd: "ahmed@ammar:~$ jump --demo buildreap-simulator",
    meta: "v1.1.0 · NTFS Disk & SHA-256 Plan",
    target: "#playground-buildreap",
    xPct: 79,
    yPct: 25,
    dot: "amber",
  },
  {
    id: "aegisfiles",
    label: "AegisFiles",
    cmd: "ahmed@ammar:~$ jump --demo aegisfiles-search",
    meta: "v1.3.2 · Instant EN/AR File Search",
    target: "#playground-aegisfiles",
    xPct: 23,
    yPct: 77,
    dot: "cyan",
  },
  {
    id: "oss",
    label: "OSS PRs",
    cmd: "ahmed@ammar:~$ git log --upstream --verified",
    meta: "5 Merged · 3 Pending Review",
    target: "#open-source",
    xPct: 78,
    yPct: 77,
    dot: "emerald",
  },
];

export function initHeroConstellation(stageEl) {
  if (!stageEl) return;
  const canvas = stageEl.querySelector("#constellation-canvas");
  const nodesLayer = stageEl.querySelector("#constellation-nodes");
  const cmdEl = stageEl.querySelector("#constellation-cmd");
  const metaEl = stageEl.querySelector("#constellation-meta");
  if (!canvas || !nodesLayer) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotionMq =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  let activeId = "core";
  let width = 0;
  let height = 0;
  let rafId = 0;
  let lastTs = 0;
  let angle = 0;
  let tiltX = 0;
  let tiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;

  // Deterministic 3D sphere starfield points
  const stars = Array.from({ length: 42 }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 42);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    return {
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.sin(phi) * Math.sin(theta),
      z: Math.cos(phi),
    };
  });

  // Render accessible clickable HTML overlay buttons positioned via CSSOM
  nodesLayer.innerHTML = NODES.map((n) => {
    const cls = n.isCore ? "topo-node topo-node--core is-active" : "topo-node";
    return `
      <button
        type="button"
        class="${cls}"
        data-topo-id="${n.id}"
        data-topo-target="${n.target}"
      >
        <span class="topo-dot topo-dot--${n.dot}" aria-hidden="true"></span>
        <span>${n.label}</span>
      </button>
    `;
  }).join("");

  const buttons = [...nodesLayer.querySelectorAll(".topo-node")];

  const positionButtons = () => {
    buttons.forEach((btn) => {
      const node = NODES.find((n) => n.id === btn.dataset.topoId);
      if (!node) return;
      btn.style.insetInlineStart = `${node.xPct}%`;
      btn.style.insetBlockStart = `${node.yPct}%`;
    });
  };
  positionButtons();

  const selectNode = (id) => {
    activeId = id;
    const node = NODES.find((n) => n.id === id) || NODES[0];
    buttons.forEach((b) => b.classList.toggle("is-active", b.dataset.topoId === id));
    if (cmdEl) cmdEl.textContent = node.cmd;
    if (metaEl) metaEl.textContent = node.meta;
  };

  buttons.forEach((btn) => {
    const id = btn.dataset.topoId || "core";
    btn.addEventListener("mouseenter", () => selectNode(id));
    btn.addEventListener("focus", () => selectNode(id));
    btn.addEventListener("click", () => {
      selectNode(id);
      const targetSel = btn.dataset.topoTarget;
      const target = targetSel ? document.querySelector(targetSel) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    canvas.width = width;
    canvas.height = height;
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    tiltX += (targetTiltX - tiltX) * 0.08;
    tiltY += (targetTiltY - tiltY) * 0.08;

    const cx = width * 0.5;
    const cy = height * 0.5;
    const radius = Math.min(width, height) * 0.37;

    // Soft core radial glow
    const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 1.35);
    glow.addColorStop(0, "rgba(56, 189, 248, 0.22)");
    glow.addColorStop(0.5, "rgba(52, 211, 153, 0.07)");
    glow.addColorStop(1, "rgba(5, 8, 17, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Subtle 3D tilted orbital ellipses
    ctx.save();
    ctx.translate(cx, cy);
    for (let ring = 0; ring < 3; ring += 1) {
      ctx.beginPath();
      ctx.strokeStyle = ring === 0 ? "rgba(56, 189, 248, 0.16)" : "rgba(148, 163, 184, 0.09)";
      ctx.lineWidth = 1;
      const rx = radius * (0.68 + ring * 0.24);
      const ry = rx * (0.42 + Math.abs(tiltY) * 0.12);
      const rot = ring * 0.55 + tiltX * 0.18;
      ctx.ellipse(0, 0, rx, ry, rot, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // 3D rotated ambient constellation points
    const cosA = Math.cos(angle + tiltX * 0.35);
    const sinA = Math.sin(angle + tiltX * 0.35);
    const cosB = Math.cos(tiltY * 0.35);
    const sinB = Math.sin(tiltY * 0.35);

    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      const rx = s.x * cosA - s.z * sinA;
      const rz = s.x * sinA + s.z * cosA;
      const ry = s.y * cosB - rz * sinB;
      const depth = (rz + 1.4) / 2.4;
      const sx = cx + rx * radius * 1.12;
      const sy = cy + ry * radius * 0.92;
      const r = 1.1 + depth * 1.4;
      ctx.beginPath();
      ctx.fillStyle = `rgba(148, 197, 255, ${(0.12 + depth * 0.35).toFixed(2)})`;
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Live circuit edges + animated signal pulses from Core to satellite nodes
    const coreX = width * 0.5;
    const coreY = height * 0.5;

    for (let i = 1; i < NODES.length; i += 1) {
      const n = NODES[i];
      const nx = (n.xPct / 100) * width;
      const ny = (n.yPct / 100) * height;
      const isHighlighted = activeId === n.id || activeId === "core";

      const ctrlX = (coreX + nx) * 0.5 + (i % 2 === 0 ? 18 : -18);
      const ctrlY = (coreY + ny) * 0.5 + (ny < coreY ? -14 : 14);

      ctx.beginPath();
      ctx.moveTo(coreX, coreY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, nx, ny);
      ctx.strokeStyle = isHighlighted
        ? activeId === n.id
          ? "rgba(56, 189, 248, 0.85)"
          : "rgba(56, 189, 248, 0.32)"
        : "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = activeId === n.id ? 2 : 1.2;
      ctx.stroke();

      // Travelling energy packet along the quadratic bezier curve
      const t = (angle * 0.55 + i * 0.23) % 1;
      const inv = 1 - t;
      const px = inv * inv * coreX + 2 * inv * t * ctrlX + t * t * nx;
      const py = inv * inv * coreY + 2 * inv * t * ctrlY + t * t * ny;

      ctx.beginPath();
      ctx.fillStyle = n.dot === "emerald" ? "#34D399" : n.dot === "amber" ? "#FB923C" : "#38BDF8";
      ctx.arc(px, py, activeId === n.id ? 3.5 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const shouldAnimate = () => {
    if (reducedMotionMq && reducedMotionMq.matches) return false;
    return true;
  };

  const loop = (ts) => {
    if (ts - lastTs >= 36) {
      lastTs = ts;
      angle += 0.012;
      draw();
    }
    rafId = window.requestAnimationFrame(loop);
  };

  const start = () => {
    window.cancelAnimationFrame(rafId);
    resize();
    draw();
    if (shouldAnimate()) {
      rafId = window.requestAnimationFrame(loop);
    }
  };

  stageEl.addEventListener(
    "pointermove",
    (ev) => {
      const rect = stageEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetTiltX = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
        targetTiltY = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
      }
    },
    { passive: true }
  );

  stageEl.addEventListener("pointerleave", () => {
    targetTiltX = 0;
    targetTiltY = 0;
  });

  window.addEventListener("resize", () => {
    resize();
    draw();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else if (shouldAnimate()) {
      rafId = window.requestAnimationFrame(loop);
    }
  });

  selectNode("core");
  start();
}
