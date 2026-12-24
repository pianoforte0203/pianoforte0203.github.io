(() => {
  const root = document.documentElement;
  const key = "jiho-animation-level";
  const levels = ["off", "moderate", "full"];
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Use the system preference. */ }
  let preference = levels.includes(saved) ? saved : null;
  const currentLevel = () => preference ?? (system.matches ? "off" : "full");

  document.addEventListener("DOMContentLoaded", () => {
    const navigation = document.getElementById("_pushState");
    const duration = navigation?.getAttribute("duration") ?? "500";
    const picker = document.getElementById("site-motion-picker");
    if (!picker) return;
    const toggle = picker.querySelector("button");
    const options = picker.querySelector("fieldset");
    const inputs = [...options.querySelectorAll("input")];

    function finishPageMotion() {
      if (currentLevel() !== "off") return;
      queueMicrotask(() => {
        const main = document.getElementById("_main");
        for (const animation of main?.getAnimations?.() ?? []) {
          if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
        }
      });
    }

    function apply() {
      const level = currentLevel();
      root.dataset.siteMotion = level;
      navigation?.setAttribute("duration", level === "off" ? "0" : duration);
      inputs.forEach(input => { input.checked = input.value === level; });
      const label = level[0].toUpperCase() + level.slice(1);
      toggle.setAttribute("aria-label", `Animations (${label})`);
      document.dispatchEvent(new Event("site-motion-change"));
      finishPageMotion();
    }

    function close(restoreFocus) {
      if (options.hidden) return;
      options.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      if (restoreFocus) toggle.focus({ preventScroll: true });
    }

    toggle.addEventListener("click", () => {
      if (!options.hidden) return close(false);
      options.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      inputs.find(input => input.checked)?.focus({ preventScroll: true });
    });
    options.addEventListener("change", event => {
      if (!levels.includes(event.target.value)) return;
      preference = event.target.value;
      try { localStorage.setItem(key, preference); } catch { /* Keep the choice for this visit. */ }
      apply();
    });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || options.hidden) return;
      event.preventDefault();
      event.stopPropagation();
      close(true);
    });
    picker.addEventListener("focusout", event => {
      if (event.relatedTarget && !picker.contains(event.relatedTarget)) close(false);
    });
    document.addEventListener("click", event => {
      if (!picker.contains(event.target)) close(false);
    });
    system.addEventListener("change", () => {
      if (!preference) apply();
    });

    navigation?.addEventListener("hy-push-state-start", ({ detail }) => {
      close(false);
      if (currentLevel() !== "off") return;
      const { anchor } = detail;
      if (anchor) {
        const classes = ["flip-title", "flip-project"].filter(name => anchor.classList.contains(name));
        const flip = anchor.getAttribute("data-flip");
        anchor.classList.remove(...classes);
        anchor.removeAttribute("data-flip");
        // Suppress Hydejack's link flight for this navigation only.
        queueMicrotask(() => {
          anchor.classList.add(...classes);
          if (flip !== null) anchor.setAttribute("data-flip", flip);
        });
      }
      finishPageMotion();
    }, { capture: true });
    navigation?.addEventListener("hy-push-state-after", finishPageMotion);
    apply();
    picker.hidden = false;
  }, { once: true });
})();
