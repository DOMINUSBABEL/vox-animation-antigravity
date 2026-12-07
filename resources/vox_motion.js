/* Vox Animation Engine JS — Counters, Highlights, Stagger & SVG Path Drawing */
(function (global) {
  "use strict";

  function assignStaggerIndices(root) {
    if (!root) return;
    const items = root.querySelectorAll(".vox-stagger");
    items.forEach((el, idx) => {
      el.style.setProperty("--vox-i", String(idx));
    });
  }

  function sweepHighlights(root) {
    if (!root) return;
    const hls = root.querySelectorAll(".vox-hl");
    hls.forEach((el) => el.classList.remove("vox-hl-on"));
    requestAnimationFrame(() => {
      setTimeout(() => {
        hls.forEach((el) => el.classList.add("vox-hl-on"));
      }, 90);
    });
  }

  function drawSvgPaths(root) {
    if (!root) return;
    const paths = root.querySelectorAll(".vox-draw-path");
    paths.forEach((p) => {
      try {
        const len = typeof p.getTotalLength === "function" ? Math.ceil(p.getTotalLength()) : 240;
        p.style.strokeDasharray = String(len);
        p.style.strokeDashoffset = String(len);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            p.style.strokeDashoffset = "0";
          });
        });
      } catch (_) {}
    });
  }

  function animateCounters(root) {
    if (!root) return;
    const nodes = root.querySelectorAll("[data-countup]");
    nodes.forEach((el) => {
      const target = Number(el.getAttribute("data-countup"));
      if (!Number.isFinite(target)) return;
      const decimals = Number(el.getAttribute("data-decimals") || "0");
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = Number(el.getAttribute("data-duration") || "520");
      const startTs = performance.now();

      function step(now) {
        const t = Math.min(1, (now - startTs) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = t >= 1 ? target : target * eased;
        const formatted = decimals > 0
          ? val.toLocaleString("es-CO", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
          : Math.round(val).toLocaleString("es-CO");
        el.textContent = `${prefix}${formatted}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function playTransition(root, dir) {
    if (!root) return;
    const shell = root.querySelector(".beat-shell");
    if (!shell) return;
    shell.classList.remove("vox-wipe-next", "vox-wipe-prev");
    void shell.offsetWidth;
    shell.classList.add(dir === "prev" ? "vox-wipe-prev" : "vox-wipe-next");
  }

  function orchestrate(root, dir) {
    playTransition(root, dir || "next");
    assignStaggerIndices(root);
    sweepHighlights(root);
    drawSvgPaths(root);
    animateCounters(root);
  }

  global.VoxMotion = {
    assignStaggerIndices,
    sweepHighlights,
    drawSvgPaths,
    animateCounters,
    playTransition,
    orchestrate
  };
})(window);
