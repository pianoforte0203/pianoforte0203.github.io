(() => {
  let frame;
  const initialized = new WeakSet();

  function initializeControls() {
    for (const visualizer of document.querySelectorAll(".algorithm-visualizer")) {
      if (initialized.has(visualizer)) continue;
      initialized.add(visualizer);

      visualizer.addEventListener("mousedown", event => {
        // Keep the mobile drawer from canceling taps on native inputs.
        if (event.target.matches("input, select")) event.stopPropagation();
      });
      visualizer.querySelector("[data-visualizer-scroll]")?.addEventListener("touchstart", event => {
        if (event.currentTarget.scrollWidth > event.currentTarget.clientWidth) event.stopPropagation();
      }, { passive: true });
    }
  }

  initializeControls();
  document.getElementById("_pushState")?.addEventListener("hy-push-state-load", initializeControls);

  const redraw = (canvases, finish) => {
    for (const canvas of canvases) {
      if (!canvas.isConnected) continue;
      const bounds = canvas.getBoundingClientRect();
      if (finish || (bounds.bottom >= 0 && bounds.top <= window.innerHeight)) {
        canvas.dispatchEvent(new Event("visualizer-theme-frame"));
      }
    }
  };

  document.addEventListener("hydejack-dark-mode-toggle", () => {
    cancelAnimationFrame(frame);
    const canvases = document.querySelectorAll(".algorithm-visualizer canvas");
    if (!canvases.length) return;

    const duration = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--theme-fade-duration")) || 0;
    const end = performance.now() + (matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration + 32);

    function repaint(now) {
      const finish = now >= end;
      redraw(canvases, finish);
      if (!finish) frame = requestAnimationFrame(repaint);
    }

    frame = requestAnimationFrame(repaint);
  });
})();
