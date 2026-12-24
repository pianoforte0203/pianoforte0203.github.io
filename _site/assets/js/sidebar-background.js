(() => {
  const navigation = document.getElementById("_pushState");
  const sidebar = document.getElementById("_sidebar");
  const selector = ".sidebar-background";
  let current = sidebar?.querySelector(selector);
  if (!navigation || !current) return;

  const decodedImages = new Map();
  let revision = 0;
  let fading;

  function prepare(background) {
    const source = /url\(["']?(.*?)["']?\)$/.exec(background.style.backgroundImage)?.[1];
    if (!source) return Promise.resolve(true);

    const url = new URL(source, location.href).href;
    if (decodedImages.has(url)) return decodedImages.get(url);

    const image = new Image();
    const loaded = new Promise(resolve => {
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
    });
    image.src = url;
    const ready = loaded.then(async result => {
      if (result) {
        try {
          await image.decode?.();
          return image;
        } catch {
          // A later navigation can retry a failed decode.
        }
      }
      if (decodedImages.get(url) === ready) decodedImages.delete(url);
      return null;
    });
    decodedImages.set(url, ready);
    if (decodedImages.size > 4) decodedImages.delete(decodedImages.keys().next().value);
    return ready;
  }

  function getBackground(page) {
    const header = page?.getElementById("_sidebar");
    const layer = header?.querySelector(selector);
    if (!layer) return null;
    const same = layer.style.cssText === current.style.cssText && layer.className === current.className;
    return { header, layer, same };
  }

  function applyPageColors(page) {
    const style = document.getElementById("_pageStyle");
    const incoming = page.getElementById("_pageStyle");
    if (style && incoming && style.textContent !== incoming.textContent) {
      style.textContent = incoming.textContent;
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const incomingColor = page.querySelector('meta[name="theme-color"]');
    if (themeColor && incomingColor && themeColor.content !== incomingColor.content) {
      themeColor.content = incomingColor.content;
    }
  }

  navigation.addEventListener("hy-push-state-start", () => { revision += 1; });
  navigation.addEventListener("hy-push-state-ready", ({ detail }) => {
    const background = getBackground(detail.document);
    if (background && !background.same) prepare(background.layer);
  });
  navigation.addEventListener("hy-push-state-after", async ({ detail }) => {
    const page = detail.document;
    if (!page) return;
    const requested = ++revision;
    applyPageColors(page);
    const background = getBackground(page);
    if (!background) return;
    if (!background.same) {
      const image = await prepare(background.layer);
      if (!image || requested !== revision) return;
    }

    for (const name of ["invert", "sidebar--night"]) {
      sidebar.classList.toggle(name, background.header.classList.contains(name));
    }
    if (background.same) return;

    if (fading) {
      fading.animation.cancel();
      fading.previous.remove();
      fading = undefined;
    }
    const previous = current;
    current = background.layer.cloneNode(true);
    if (document.documentElement.dataset.siteMotion === "off" || !current.animate) {
      previous.replaceWith(current);
      return;
    }
    previous.after(current);
    const animation = current.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 240,
      easing: "ease-out",
    });
    fading = { previous, animation };
    animation.finished.then(() => {
      previous.remove();
      if (fading?.animation === animation) fading = undefined;
    }, () => {});
  });

  document.addEventListener("site-motion-change", () => {
    if (document.documentElement.dataset.siteMotion !== "off" || !fading) return;
    fading.animation.finish();
  });
})();
