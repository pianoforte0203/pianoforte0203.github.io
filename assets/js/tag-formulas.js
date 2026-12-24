(() => {
  const navigation = document.getElementById("_pushState");
  const motionOff = () => document.documentElement.dataset.siteMotion === "off";
  const rotationDuration = 10000;
  let current;
  let touchedEquation;

  function mount(element) {
    const slides = [...element.querySelectorAll("[data-formula-slide]")];
    const dots = [...element.querySelectorAll("[data-formula-dot]")];
    const controls = element.querySelector("[data-formula-controls]");
    const toggle = element.querySelector("[data-formula-toggle]");
    const tooltip = element.querySelector("[data-formula-tooltip]");
    const status = element.querySelector("[data-formula-status]");
    const events = new AbortController();
    const { signal } = events;
    let paused = false;
    let selected = 0;
    let hovered = false;
    let focused = false;
    let progress;
    let tooltipButton;

    function showTooltip(button) {
      tooltipButton = button;
      tooltip.textContent = button.getAttribute("aria-label");
      tooltip.hidden = false;

      const bounds = controls.getBoundingClientRect();
      const anchor = button.getBoundingClientRect();
      const halfWidth = tooltip.getBoundingClientRect().width / 2;
      const center = anchor.left + anchor.width / 2 - bounds.left;
      tooltip.style.left = Math.min(Math.max(center, halfWidth), bounds.width - halfWidth) + "px";
      tooltip.style.bottom = bounds.bottom - anchor.top + 6 + "px";
    }

    function hideTooltip(button = tooltipButton) {
      if (tooltipButton !== button) return;
      tooltip.hidden = true;
      tooltipButton = undefined;
    }

    function updatePlayback() {
      if (!progress || progress.playState === "finished") return;
      if (paused || hovered || focused || document.hidden) progress.pause();
      else progress.play();
    }

    function select(index, announce = false) {
      selected = index;
      slides.forEach((slide, position) => {
        const active = position === index;
        slide.toggleAttribute("data-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        slide.inert = !active;
        dots[position].setAttribute("aria-pressed", String(active));
      });
      const dot = dots[index];
      if (announce) status.textContent = dot.getAttribute("aria-label");

      progress?.cancel();
      progress = null;
      if (motionOff()) return;
      const animation = dot.querySelector("[data-formula-progress]").animate(
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: rotationDuration, fill: "forwards" },
      );
      progress = animation;
      animation.onfinish = () => {
        if (animation === progress) select((index + 1) % slides.length);
      };
      updatePlayback();
    }

    function setPaused(value) {
      paused = value;
      const label = value ? "Play formula rotation" : "Pause formula rotation";
      toggle.setAttribute("aria-label", label);
      toggle.firstElementChild.classList.toggle("fa-play", value);
      toggle.firstElementChild.classList.toggle("fa-pause", !value);
      if (tooltipButton === toggle) showTooltip(toggle);
      updatePlayback();
    }

    element.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") return;
      hovered = true;
      updatePlayback();
    }, { signal });
    element.addEventListener("pointerleave", () => {
      hovered = false;
      updatePlayback();
    }, { signal });
    element.addEventListener("focusin", event => {
      focused = event.target.matches(":focus-visible");
      updatePlayback();
    }, { signal });
    element.addEventListener("focusout", event => {
      if (element.contains(event.relatedTarget)) return;
      focused = false;
      updatePlayback();
    }, { signal });

    [toggle, ...dots].forEach(button => {
      button.addEventListener("pointerenter", event => {
        if (event.pointerType !== "touch") showTooltip(button);
      }, { signal });
      button.addEventListener("pointerleave", () => {
        if (!button.matches(":focus-visible")) hideTooltip(button);
      }, { signal });
      button.addEventListener("focus", () => {
        if (button.matches(":focus-visible")) showTooltip(button);
      }, { signal });
      button.addEventListener("blur", () => {
        if (!button.matches(":hover")) hideTooltip(button);
      }, { signal });
    });
    controls.addEventListener("keydown", event => {
      if (event.key === "Escape") hideTooltip();
    }, { signal });
    window.addEventListener("resize", () => hideTooltip(), { signal });

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => select(index, true), { signal });
      dot.addEventListener("keydown", event => {
        const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        if (!direction) return;
        event.preventDefault();
        const next = (index + direction + dots.length) % dots.length;
        dots[next].focus();
        select(next, true);
      }, { signal });
    });
    toggle.addEventListener("click", () => {
      hovered = false;
      focused = false;
      setPaused(!paused);
    }, { signal });
    document.addEventListener("visibilitychange", updatePlayback, { signal });
    document.addEventListener("site-motion-change", () => {
      if (toggle.hidden === motionOff()) return;
      hideTooltip();
      toggle.hidden = motionOff();
      select(selected);
    }, { signal });
    controls.hidden = false;
    toggle.hidden = motionOff();
    setPaused(paused);
    select(0);

    return { element, dispose() {
      progress?.cancel();
      progress = null;
      events.abort();
    } };
  }

  function setup() {
    touchedEquation = undefined;
    const element = document.querySelector("#_main [data-tag-formulas]");
    if (current?.element === element) return;
    current?.dispose();
    current = element?.querySelector("[data-formula-controls]") ? mount(element) : undefined;
  }

  // The drawer listens for both parts of a swipe on the document.
  navigation?.addEventListener("touchstart", event => {
    const equation = event.target.closest("[data-formula-slide] .katex-display > .katex");
    touchedEquation = equation && equation.scrollWidth > equation.clientWidth ? equation : undefined;
    if (touchedEquation) event.stopPropagation();
  }, { passive: true });
  navigation?.addEventListener("touchmove", event => {
    if (touchedEquation?.contains(event.target)) event.stopPropagation();
  }, { passive: true });

  navigation?.addEventListener("hy-push-state-after", setup);
  setup();
})();
