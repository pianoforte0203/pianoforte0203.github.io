(() => {
  const navigation = document.getElementById("_pushState");
  if (!navigation) return;

  const fullMotion = () => document.documentElement.dataset.siteMotion === "full";
  const linkSelector = ".category-tags__link";
  const tagLinkSelector = `${linkSelector}[data-tag-destination]`;
  const titleSelector = ".category-tags__name";
  const headingSelector = "[data-tag-heading]";
  const returnSelector = ".tag-category-return";
  const classifiedPostSelector = "[data-classified-post]";
  const postOriginKey = "jihoPostLink";
  const transitionMarker = "data-category-tag-transition";
  const hiddenTitle = "data-tag-transition-hidden";
  const hoverDuration = 620;
  const flightDuration = 900;
  const revealDuration = 580;
  const circlePositions = new Map();
  let viewportWidth = window.innerWidth;
  let hoveredLink;
  let cluster;
  let transition;

  // This polynomial has zero velocity, acceleration and jerk at both endpoints.
  function ease(time) {
    const t = Math.max(0, Math.min(1, time));
    if (t > .5) return 1 - ease(1 - t);
    return t ** 4 * (35 + t * (-84 + t * (70 - 20 * t)));
  }

  function motionTrack(initial, draw) {
    const base = initial.slice();
    let target = initial;
    let values = initial;
    let steps = [];
    let frame = 0;
    let end = performance.now();
    let finished = Promise.resolve();
    let resolve;

    function sample(now) {
      const result = base.slice();
      for (const { delta, start, duration } of steps) {
        const progress = ease((now - start) / duration);
        delta.forEach((value, index) => { result[index] += value * progress; });
      }
      return result;
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      resolve?.();
      resolve = undefined;
    }

    function render(now) {
      steps = steps.filter(({ delta, start, duration }) => {
        if (now < start + duration) return true;
        delta.forEach((value, index) => { base[index] += value; });
        return false;
      });
      values = steps.length ? sample(now) : target;
      draw(values, now);
      if (steps.length) frame = requestAnimationFrame(render);
      else stop();
    }

    function move(next, duration, start = performance.now()) {
      // Add the new target difference without changing the motion already in flight.
      const delta = next.map((value, index) => value - target[index]);
      if (delta.every(value => Math.abs(value) < 1e-8)) return;
      target = next;
      steps.push({ delta, start, duration });
      end = Math.max(end, start + duration);
      if (!frame) {
        finished = new Promise(done => { resolve = done; });
        frame = requestAnimationFrame(render);
      }
    }

    draw(initial, end);
    return { move, sample, stop, get end() { return end; }, get finished() { return finished; }, get values() { return values; } };
  }

  function resetCircles() {
    cluster?.motion.stop();
    cluster?.links.forEach(link => {
      for (const property of ["--circle-shift-x", "--circle-shift-y", "--circle-emphasis"]) link.style.removeProperty(property);
    });
    cluster = undefined;
    hoveredLink = undefined;
  }

  function limitShift(shift, start, end, min, max) {
    const room = shift < 0 ? start - min : max - end;
    return Math.sign(shift) * Math.min(Math.abs(shift), Math.max(0, room));
  }

  function spacingLimit(circles) {
    let limit = 1;
    for (let i = 0; i < circles.length; i++) {
      const first = circles[i];
      for (let j = i + 1; j < circles.length; j++) {
        const second = circles[j];
        const dx = second.x - first.x;
        const dy = second.y - first.y;
        const distance = Math.hypot(dx, dy);
        if (!distance) continue;
        const compression = ((first.shiftX - second.shiftX) * dx + (first.shiftY - second.shiftY) * dy) / distance;
        if (compression <= 0) continue;
        const gap = Math.max(0, distance - first.radius - second.radius);
        limit = Math.min(limit, Math.min(4, gap * .28) / compression);
      }
    }
    return limit;
  }

  function neighborTargets({ list, links }, link) {
    if (!link) return links.flatMap(() => [0, 0, 0]);
    const panel = list.closest("[data-category-tags]").getBoundingClientRect();
    const stage = list.getBoundingClientRect();
    const circles = links.map(element => {
      const bounds = element.parentElement.getBoundingClientRect();
      const radius = bounds.width / 2;
      return { element, radius, x: bounds.left + radius, y: bounds.top + bounds.height / 2, shiftX: 0, shiftY: 0 };
    });
    const origin = circles.find(circle => circle.element === link);
    const reach = Math.max(120, stage.width / 3);

    for (const circle of circles) {
      const dx = circle.x - origin.x;
      const dy = circle.y - origin.y;
      const distance = Math.hypot(dx, dy);
      if (!distance) continue;
      const gap = Math.max(0, distance - origin.radius - circle.radius);
      const strength = 16 * (.24 + .76 / (1 + (gap / reach) ** 2));
      circle.shiftX = limitShift(dx * strength / distance, circle.x - circle.radius, circle.x + circle.radius,
        panel.left + 9, panel.right - 9);
      circle.shiftY = limitShift(dy * strength / distance, circle.y - circle.radius, circle.y + circle.radius,
        stage.top + 5, panel.bottom - 9);
    }

    // Use the same amount of motion across the cluster so two circles cannot pinch a gap closed.
    const limit = spacingLimit(circles);
    return circles.flatMap(({ element, shiftX, shiftY }) => [shiftX * limit, shiftY * limit, Number(element === link)]);
  }

  function moveNeighbors(link) {
    if (hoveredLink === link) return;
    const list = link?.closest(".category-tags__list");
    if (list && cluster?.list !== list) {
      resetCircles();
      const links = [...list.querySelectorAll(linkSelector)];
      const motion = motionTrack(links.flatMap(() => [0, 0, 0]), values => {
        links.forEach((element, index) => {
          const offset = index * 3;
          element.style.setProperty("--circle-shift-x", `${values[offset]}px`);
          element.style.setProperty("--circle-shift-y", `${values[offset + 1]}px`);
          element.style.setProperty("--circle-emphasis", values[offset + 2]);
        });
      });
      cluster = { list, links, motion };
    }
    if (!cluster) return;
    hoveredLink = link;
    const state = cluster;
    // Equal step durations keep all intermediate layouts within the same gap limits.
    state.motion.move(neighborTargets(state, link), hoverDuration);
    if (!link) state.motion.finished.then(() => {
      if (cluster === state && !hoveredLink) resetCircles();
    });
  }

  function circleMotion(link) {
    const index = cluster?.links.indexOf(link) ?? -1;
    if (index < 0) return;
    const { motion } = cluster;
    const offset = index * 3;
    const x = motion.values[offset];
    const y = motion.values[offset + 1];
    return { x, y, remainder(now) {
      const pose = motion.sample(now);
      return [pose[offset] - x, pose[offset + 1] - y];
    } };
  }

  function measureTitle(element) {
    const node = element?.firstChild;
    if (!(node instanceof Text) || node.nextSibling) return null;
    const range = document.createRange();
    const words = [];
    for (const match of node.data.matchAll(/\S+/gu)) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rects = range.getClientRects();
      if (rects.length !== 1) return null;
      const { left, top, right, bottom } = rects[0];
      words.push({ text: match[0], x: left, y: top, right, bottom });
    }
    if (!words.length) return null;
    const { color, fontFamily, fontSize, fontWeight, fontStyle, letterSpacing, fontVariantNumeric } = getComputedStyle(element);
    return { words, color, size: parseFloat(fontSize), font: { fontFamily, fontSize, fontWeight, fontStyle, letterSpacing, fontVariantNumeric } };
  }

  function sameTitle(a, b) {
    return a && b && a.words.length === b.words.length && a.words.every((word, index) => word.text === b.words[index].text);
  }

  function shiftTitle(title, x, y) {
    return { ...title, words: title.words.map(word => ({
      ...word, x: word.x + x, right: word.right + x, y: word.y + y, bottom: word.bottom + y,
    })) };
  }

  function readingTop() {
    const toolbar = document.getElementById("_navbar");
    return Math.max(0, toolbar?.getBoundingClientRect().bottom ?? 0) + 16;
  }

  function circleScroll(scroll, top, height) {
    const upper = readingTop();
    const lower = window.innerHeight - 16;
    if (top - scroll >= upper && top + height - scroll <= lower) return scroll;
    return Math.max(0, top + height / 2 - (upper + lower) / 2);
  }

  function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  function waitForTitleFont(title, measurement) {
    const { fontStyle, fontWeight, fontSize, fontFamily } = measurement.font;
    const font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`;
    if (!document.fonts || document.fonts.check(font, title.textContent)) return;
    return Promise.race([document.fonts.load(font, title.textContent).catch(() => {}), wait(600)]);
  }

  function predictHeading(overlay, heading, title) {
    if (!heading) return null;
    const box = heading.getBoundingClientRect();
    const sample = heading.cloneNode(false);
    sample.textContent = title;
    Object.assign(sample.style, {
      position: "absolute", visibility: "hidden", margin: "0",
      left: `${box.left}px`, top: `${box.top + window.scrollY}px`, width: `${box.width}px`,
    });
    overlay.append(sample);
    const destination = measureTitle(sample);
    sample.remove();
    return destination;
  }

  function addMotion(scene, initial, render) {
    const motion = motionTrack(initial, render);
    scene.motions.push(motion);
    return motion;
  }

  function animate(scene, duration, render, start) {
    const motion = addMotion(scene, [0], ([progress]) => render(progress));
    motion.move([1], duration, start);
    return motion.finished;
  }

  function slantOf(title) {
    return title.font.fontStyle === "normal" ? 0 : -14;
  }

  function titlePose(title, progress) {
    return [title.size, slantOf(title), progress, ...title.words.flatMap(({ x, y }) => [x, y])];
  }

  function drawTypeface(layer, title, role) {
    const ink = document.createElement("div");
    ink.className = "category-tag-transition__ink";
    ink.dataset.transitionInk = role;
    const elements = title.words.map(word => {
      const element = document.createElement("span");
      element.className = "category-tag-transition__word";
      element.textContent = word.text;
      Object.assign(element.style, title.font);
      return element;
    });
    ink.append(...elements);
    layer.append(ink);

    // Keep the shear anchored at the font baseline, as with synthesized italic text.
    const marker = document.createElement("span");
    marker.style.display = "inline-block";
    elements[0].append(marker);
    const baseline = marker.getBoundingClientRect().top;
    marker.remove();
    const range = document.createRange();
    const words = elements.map(element => {
      range.selectNodeContents(element);
      const box = range.getBoundingClientRect();
      element.style.transformOrigin = `0 ${baseline}px`;
      return { element, x: box.left, y: box.top };
    });
    return { ink, title, words, baseline };
  }

  function createWords(scene, part, origin, carry) {
    const layer = document.createElement("div");
    layer.className = "category-tag-transition__glyphs";
    layer.dataset.transitionPart = part;
    layer.style.color = origin.color;
    scene.overlay.append(layer);
    const source = drawTypeface(layer, origin, "source");
    const group = { layer, origin, source, color: origin.color };
    group.motion = addMotion(scene, titlePose(origin, 0), (pose, now) => {
      const progress = pose[2];
      const [shiftX, shiftY] = carry?.remainder(now) ?? [0, 0];
      if (origin.color !== group.color) {
        layer.style.color = `color-mix(in srgb, ${origin.color} ${(1 - progress) * 100}%, ${group.color})`;
      }
      const blend = group.incoming ? ease((progress - .4) / .45) : 0;
      source.ink.style.opacity = 1 - blend;
      positionWords(source, pose, shiftX, shiftY);
      if (group.incoming) {
        group.incoming.ink.style.opacity = blend;
        positionWords(group.incoming, pose, shiftX, shiftY);
      }
    });
    return group;
  }

  function positionWords({ title, words, baseline }, pose, shiftX, shiftY) {
    const [size, slant, progress] = pose;
    const scale = size / title.size;
    const shear = slant - slantOf(title);
    words.forEach(({ element, x, y }, index) => {
      const dx = pose[3 + 2 * index] + (1 - progress) * shiftX - x * scale;
      const dy = pose[4 + 2 * index] + (1 - progress) * shiftY - baseline - (y - baseline) * scale;
      element.style.transform = `translate(${dx}px, ${dy}px) scale(${scale}) skewX(${shear}deg)`;
    });
  }

  function moveWords(group, destination, duration, start) {
    // Finish in the real font face so the last moving frame matches the static title.
    const drawn = group.incoming?.title ?? group.origin;
    if (Object.keys(drawn.font).some(property => drawn.font[property] !== destination.font[property])) {
      group.incoming?.ink.remove();
      group.incoming = drawTypeface(group.layer, destination, "destination");
      group.incoming.ink.style.opacity = 0;
    }
    group.color = destination.color;
    group.destination = destination;
    group.motion.move(titlePose(destination, 1), duration, start);
    return group.motion.finished;
  }

  function hideTitle(scene, element) {
    scene.hidden.add(element);
    element.setAttribute(hiddenTitle, "");
  }

  function removeTransition(scene = transition) {
    if (!scene || scene !== transition) return;
    transition = undefined;
    clearTimeout(scene.timeout);
    scene.motions.forEach(motion => motion.stop());
    scene.overlay.remove();
    for (const element of scene.hidden) {
      element.removeAttribute(hiddenTitle);
    }
    document.documentElement.removeAttribute(transitionMarker);
  }

  function pageKey(url) {
    return url ? url.origin + url.pathname + url.search : "";
  }

  function postReturn({ cause, oldURL, url }) {
    const record = history.state?.[postOriginKey];
    if (cause === "pop" && record?.post === pageKey(oldURL) && record.page === pageKey(url)) return record;
  }

  function linkParts(main, link) {
    if (link.dataset.classifiedPost === "toc") {
      return { targets: [link, main.querySelector(headingSelector), link.closest("li").querySelector(".tag-toc__number")], brackets: [] };
    }
    return { targets: [link.querySelector("[data-post-transition-title]"), link.querySelector("[data-post-transition-classification]")],
      brackets: [...link.querySelectorAll("[data-post-transition-bracket]")] };
  }

  function postParts(main, toc) {
    return {
      targets: [main.querySelector(".post-full > header .post-title"), main.querySelector(".post-full > header .post-classification")],
      brackets: [], splitLabel: toc,
    };
  }

  function measureParts({ targets, splitLabel }) {
    const geometry = targets.map(measureTitle);
    if (geometry.some(value => !value)) return null;
    if (!splitLabel) return geometry;
    const [title, label] = geometry;
    if (label.words.length < 2) return null;
    return [title, { ...label, words: label.words.slice(0, -1) }, { ...label, words: label.words.slice(-1) }];
  }

  function rememberPostLink(main, action, { oldURL, url }) {
    const panel = action.closest("[data-sort-list]");
    const toc = action.dataset.classifiedPost === "toc";
    const chapters = toc ? [...panel.querySelectorAll("details")].flatMap((chapter, index) => chapter.open ? [index] : []) : [];
    const record = {
      page: pageKey(oldURL ?? new URL(location.href)), post: pageKey(url), toc, chapters,
      panel: panel?.id, relatedPage: action.closest("[data-related-page]")?.dataset.relatedPage,
      scroll: window.scrollY, linkTop: action.getBoundingClientRect().top, width: window.innerWidth,
    };
    if (fullMotion()) record.geometry = measureParts(linkParts(main, action));
    history.replaceState({ ...history.state, [postOriginKey]: record }, "");
    return record;
  }

  function restorePostLink(main, record) {
    const panel = record.panel ? main.querySelector(`#${CSS.escape(record.panel)}`) : null;
    if (panel) {
      main.setAttribute("data-restoring-post-link", "");
      main.querySelector(`button[aria-controls="${CSS.escape(record.panel)}"]`)?.click();
      if (record.toc) panel.querySelectorAll("details").forEach((chapter, index) => { chapter.open = record.chapters.includes(index); });
    }
    const page = record.relatedPage ? main.querySelector(`[data-related-page="${CSS.escape(record.relatedPage)}"]`) : null;
    const link = [...(page ?? panel ?? main).querySelectorAll(classifiedPostSelector)].find(anchor => pageKey(new URL(anchor.href)) === record.post);
    if (link) alignPostLink(link, record);
    if (panel) requestAnimationFrame(() => main.removeAttribute("data-restoring-post-link"));
    return link;
  }

  function alignPostLink(link, record) {
    const box = link.getBoundingClientRect();
    const top = box.top + window.scrollY;
    // The article above a related link can reflow while its fonts and math settle.
    const preferred = record.width === window.innerWidth && Number.isFinite(record.linkTop) ? top - record.linkTop : record.scroll;
    const scroll = circleScroll(preferred, top, box.height);
    if (Math.abs(scroll - window.scrollY) > .5) window.scrollTo({ top: scroll, behavior: "instant" });
  }

  function navigationMatch(main, { anchor, cause, url, oldURL }) {
    if (anchor?.matches(classifiedPostSelector) && pageKey(url) !== pageKey(oldURL)) {
      return { kind: "post", action: anchor, toc: anchor.dataset.classifiedPost === "toc", parts: linkParts(main, anchor) };
    }
    const record = postReturn({ cause, url, oldURL });
    if (record) {
      return { kind: "post-return", record, toc: record.toc, parts: postParts(main, record.toc) };
    }
    const circle = anchor?.matches(tagLinkSelector) ? anchor : cause === "pop" &&
      Array.from(main.querySelectorAll(tagLinkSelector)).find(link => link.href === url.href);
    if (circle) {
      return { kind: "tag", source: circle.querySelector(titleSelector), action: circle, slug: circle.dataset.tagDestination,
        category: oldURL?.pathname ?? location.pathname };
    }

    const heading = main.querySelector(headingSelector);
    const returnLink = main.querySelector(returnSelector);
    if (!heading || !returnLink) return null;
    const categoryBack = cause === "pop" && url.origin === returnLink.origin && url.pathname === returnLink.pathname;
    if (anchor !== returnLink && !categoryBack) return null;
    const category = url.pathname;
    const slug = heading.dataset.tagHeading;
    const remembered = circlePositions.get(`${category}#${slug}`);
    const scroll = cause === "pop" ? history.state?.[navigation.histId]?.scrollTop : remembered?.scroll;
    return { kind: "return", source: heading, action: anchor, slug, scroll, remembered };
  }

  function measureBrackets(brackets) {
    const shapes = brackets.map(measureTitle).filter(Boolean);
    if (shapes.length) return { ...shapes[0], words: shapes.flatMap(shape => shape.words) };
  }

  function moveBrackets(scene, brackets, reverse, start) {
    const geometry = measureBrackets(brackets);
    if (!geometry) return;
    const group = createWords(scene, "brackets", geometry);
    brackets.forEach(element => hideTitle(scene, element));
    if (reverse) scene.returningBrackets = group;
    return animate(scene, reverse ? 295 : 365, progress => {
      const opacity = reverse ? progress : 1 - progress;
      group.layer.style.opacity = opacity;
      group.layer.style.transform = `translateY(${-4 * (1 - opacity)}px)`;
    }, start);
  }

  function returnTagPose(title) {
    const bottom = Math.max(...title.words.map(word => word.bottom));
    const toolbar = readingTop() - 16;
    return bottom < toolbar ? shiftTitle(title, 0, toolbar - bottom - 8) : title;
  }

  function startTransition(main, route) {
    const { source, action, kind, category, slug, remembered, scroll, record, toc } = route;
    const parts = route.parts ?? { targets: [source], brackets: [] };
    const original = measureParts(parts);
    if (!original) return;

    const overlay = document.createElement("div");
    overlay.className = "category-tag-transition";
    overlay.setAttribute("aria-hidden", "true");
    const backdrop = document.createElement("div");
    backdrop.className = "category-tag-transition__backdrop";
    overlay.append(backdrop);
    document.body.append(overlay);
    if (getComputedStyle(overlay).position !== "fixed") {
      overlay.remove();
      return;
    }

    let forecast = [];
    let entranceShift = 0;
    const carry = kind === "tag" ? circleMotion(action) : undefined;
    if (kind === "return") {
      // The return link is often below the fold, so keep the initial heading in view.
      entranceShift = Math.max(0, readingTop() - original[0].words[0].y);
      if (remembered?.width === window.innerWidth) {
        const destinationScroll = circleScroll(scroll ?? 0, remembered.top, remembered.height);
        forecast = [shiftTitle(remembered.title, 0, remembered.scroll - destinationScroll)];
      }
    } else if (kind === "tag") {
      forecast = [predictHeading(overlay, main.querySelector(".page-title"), source.textContent)];
      const box = action.parentElement.getBoundingClientRect();
      const title = carry ? shiftTitle(original[0], -carry.x, -carry.y) : original[0];
      circlePositions.set(`${category}#${slug}`, { title, width: window.innerWidth,
        scroll: window.scrollY, top: box.top + window.scrollY, height: box.height });
    } else if (kind === "post-return") {
      entranceShift = Math.max(0, readingTop() - original[0].words[0].y);
      if (record.width === window.innerWidth && record.geometry) {
        forecast = [...record.geometry];
        if (toc) forecast[1] = returnTagPose(forecast[1]);
      }
    }

    const scene = { ...route, overlay, backdrop, motions: [], hidden: new Set(), keyboard: action?.matches(":focus-visible") };
    transition = scene;
    document.documentElement.setAttribute(transitionMarker, "");
    const roles = toc ? ["title", "classification-tag", "classification-section"] :
      (kind === "post" || kind === "post-return") ? ["title", "classification"] : ["tag"];
    scene.groups = original.map((title, index) => {
      const tagHeadingShift = kind === "post" && toc && index === 1 ? Math.max(0, readingTop() - title.words[0].y) : 0;
      const shift = entranceShift || tagHeadingShift;
      const group = createWords(scene, roles[index], shift ? shiftTitle(title, 0, shift) : title, index === 0 ? carry : undefined);
      if (shift) animate(scene, 260, progress => { group.layer.style.opacity = progress; });
      return group;
    });
    parts.targets.forEach(target => hideTitle(scene, target));
    animate(scene, 485, progress => { backdrop.style.opacity = progress; });
    if (original.every((title, index) => sameTitle(title, forecast[index]))) {
      const start = performance.now() + 65;
      scene.groups.forEach((group, index) => moveWords(group, forecast[index], flightDuration, start));
    }
    if (parts.brackets.length) moveBrackets(scene, parts.brackets, false);
    scene.timeout = setTimeout(() => removeTransition(scene), 2700);
  }

  function emergeCircle(scene, circle, arrival) {
    const box = circle.getBoundingClientRect();
    const style = getComputedStyle(circle);
    const surface = document.createElement("div");
    surface.className = "category-tag-transition__circle";
    Object.assign(surface.style, {
      left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px`,
      backgroundColor: style.backgroundColor, border: style.border, boxShadow: style.boxShadow,
    });
    scene.overlay.insertBefore(surface, scene.groups[0].layer);
    scene.surface = surface;

    const count = circle.querySelector(".category-tags__count");
    const countBox = count.getBoundingClientRect();
    const { color, fontFamily, fontSize, fontWeight, fontVariantNumeric, lineHeight } = getComputedStyle(count);
    const caption = document.createElement("span");
    caption.className = "category-tag-transition__count";
    caption.textContent = count.textContent;
    Object.assign(caption.style, { color, fontFamily, fontSize, fontWeight, fontVariantNumeric, lineHeight,
      left: `${countBox.left - box.left - parseFloat(style.borderLeftWidth)}px`,
      top: `${countBox.top - box.top - parseFloat(style.borderTopWidth)}px`,
    });
    surface.append(caption);

    const start = Math.max(performance.now(), arrival - 245);
    return Promise.all([
      animate(scene, 365, progress => {
        surface.style.transform = `scale(${progress})`;
        surface.style.opacity = progress;
      }, start),
      animate(scene, 280, progress => { caption.style.opacity = progress; }, start + 75),
    ]);
  }

  function exposeLanding(scene, geometry, circle, punctuation) {
    const { backdrop } = scene;
    if (circle) {
      const box = circle.getBoundingClientRect();
      const radius = box.width / 2;
      const mask = `radial-gradient(circle at ${box.left + radius}px ${box.top + box.height / 2}px, transparent ${radius}px, black ${radius + 1}px)`;
      if (CSS.supports("mask-image", mask)) backdrop.style.maskImage = mask;
      else if (CSS.supports("-webkit-mask-image", mask)) backdrop.style.webkitMaskImage = mask;
      else return false;
    } else {
      const regions = scene.kind === "post-return" && scene.toc ? [[geometry[1]], [geometry[0], geometry[2]]] :
        [punctuation ? [...geometry, punctuation] : geometry];
      const cutouts = regions.map(region => {
        const words = region.flatMap(title => title.words);
        const left = Math.max(0, Math.min(...words.map(word => word.x)) - 3);
        const right = Math.min(window.innerWidth, Math.max(...words.map(word => word.right)) + 5);
        const top = Math.max(0, Math.min(...words.map(word => word.y)) - 3);
        const bottom = Math.min(window.innerHeight, Math.max(...words.map(word => word.bottom)) + 3);
        if (right <= left || bottom <= top) return "";
        return `, ${left}px ${top}px, ${left}px ${bottom}px, ${right}px ${bottom}px, ${right}px ${top}px, ${left}px ${top}px, 0 0`;
      }).join("");
      backdrop.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0${cutouts})`;
      if (!backdrop.style.clipPath) return false;
    }
    return true;
  }

  function afterScrollRestore() {
    // Hydejack restores scroll on the first frame after replacing the page.
    return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }

  function movesTo(scene, geometry) {
    if (!geometry) return null;
    if (scene.kind !== "post-return" || !scene.toc) return geometry;
    return [geometry[0], returnTagPose(geometry[1]), geometry[2]];
  }

  async function revealPage(scene, main, circle) {
    let parts;
    let link;
    if (scene.kind === "post-return") {
      await afterScrollRestore();
      if (scene !== transition) return;
      link = restorePostLink(main, scene.record);
      if (!link) return removeTransition(scene);
      parts = linkParts(main, link);
    } else if (scene.kind === "post") {
      parts = postParts(main, scene.toc);
    } else {
      const heading = circle ? circle.querySelector(titleSelector) : main.querySelector(headingSelector);
      if (!heading || (!circle && heading.dataset.tagHeading !== scene.slug)) return removeTransition(scene);
      parts = { targets: [heading], brackets: [] };
    }
    const { targets, brackets } = parts;
    if (targets.some(target => !target)) return removeTransition(scene);
    clearTimeout(scene.timeout);
    [...targets, ...brackets].forEach(target => hideTitle(scene, target));
    await afterScrollRestore();
    if (scene !== transition) return;

    if (circle) {
      const box = circle.getBoundingClientRect();
      const position = circleScroll(scene.scroll ?? window.scrollY, box.top + window.scrollY, box.height);
      if (Math.abs(position - window.scrollY) > .5) window.scrollTo({ top: position, behavior: "instant" });
    }
    let destinations = movesTo(scene, measureParts(parts));
    const { groups } = scene;
    const matches = geometry => geometry && groups.every((group, index) => sameTitle(group.origin, geometry[index]));
    if (!matches(destinations)) return removeTransition(scene);
    scene.landingScroll = window.scrollY;
    const fonts = targets.map((target, index) => waitForTitleFont(target, destinations[index])).filter(Boolean);
    if (fonts.length) {
      await Promise.all(fonts);
      if (scene !== transition) return;
      destinations = movesTo(scene, measureParts(parts));
      if (!matches(destinations)) return removeTransition(scene);
    }
    const start = performance.now();
    const flights = groups.map((group, index) => {
      const duration = group.destination ? Math.max(205, group.motion.end - start) : flightDuration;
      return moveWords(group, destinations[index], duration, start);
    });
    if (circle) flights.push(emergeCircle(scene, circle, groups[0].motion.end));
    if (brackets.length) {
      const arrival = Math.max(...groups.map(group => group.motion.end));
      flights.push(moveBrackets(scene, brackets, true, Math.max(start, arrival - 260)));
    }
    await Promise.all(flights);
    if (scene !== transition) return;

    if (link) {
      alignPostLink(link, scene.record);
      scene.landingScroll = window.scrollY;
    }
    const settled = measureParts(parts);
    const landing = movesTo(scene, settled);
    if (!matches(landing)) return removeTransition(scene);
    const corrections = groups.map((group, index) => moveWords(group, landing[index], 195));
    const punctuation = measureBrackets(brackets);
    if (scene.returningBrackets && punctuation) corrections.push(moveWords(scene.returningBrackets, punctuation, 195));
    await Promise.all(corrections);
    if (scene !== transition) return;

    const exposed = exposeLanding(scene, settled, circle, punctuation);
    [...targets, ...brackets].forEach(target => target.removeAttribute(hiddenTitle));
    const fadeArtwork = progress => {
      groups.forEach(group => { group.layer.style.opacity = 1 - progress; });
      if (scene.surface) scene.surface.style.opacity = 1 - progress;
      if (scene.returningBrackets) scene.returningBrackets.layer.style.opacity = 1 - progress;
    };
    if (exposed) {
      await animate(scene, 125, fadeArtwork);
      if (scene !== transition) return;
    }

    const themeDuration = Number(navigation.getAttribute("duration")) || 350;
    const duration = Math.max(revealDuration, themeDuration);
    await animate(scene, duration, progress => {
      scene.backdrop.style.opacity = 1 - progress;
      if (!exposed) fadeArtwork(progress);
    });
    if (scene !== transition) return;
    removeTransition(scene);
    if (scene.keyboard) (circle ?? link ?? targets[0]).focus({ preventScroll: true });
  }

  navigation.addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse" || !fullMotion() || transition) return;
    const link = event.target.closest(linkSelector);
    if (link && link !== hoveredLink) moveNeighbors(link);
  }, { passive: true });

  navigation.addEventListener("pointerout", event => {
    if (event.pointerType !== "mouse" || transition || !hoveredLink?.contains(event.target)) return;
    const next = event.relatedTarget instanceof Element ? event.relatedTarget.closest(linkSelector) : null;
    if (next !== hoveredLink) moveNeighbors(next ?? undefined);
  }, { passive: true });

  navigation.addEventListener("hy-push-state-start", ({ detail }) => {
    removeTransition();
    const main = document.getElementById("_main");
    if (main && detail.anchor?.matches(classifiedPostSelector) && detail.url.pathname !== detail.oldURL?.pathname) {
      rememberPostLink(main, detail.anchor, detail);
    }
    if (!fullMotion()) return;
    const route = main && navigationMatch(main, detail);
    if (route) startTransition(main, route);
  });

  navigation.addEventListener("hy-push-state-after", ({ detail }) => {
    resetCircles();
    const scene = transition;
    const main = document.getElementById("_main");
    if (!main) return removeTransition(scene);
    if (!scene) {
      const record = postReturn(detail);
      if (record) detail.transitionUntil(afterScrollRestore().then(() => {
        if (main.isConnected) restorePostLink(main, record);
      }));
      return;
    }
    const circle = scene.kind === "return" && main.querySelector(`${tagLinkSelector}[data-tag-destination="${CSS.escape(scene.slug)}"]`);
    if (scene.kind === "return" && !circle) return removeTransition(scene);
    detail.transitionUntil(revealPage(scene, main, circle).catch(() => removeTransition(scene)));
  });

  navigation.addEventListener("hy-push-state-networkerror", () => removeTransition());
  navigation.addEventListener("hy-push-state-error", () => removeTransition());
  document.getElementById("_drawer")?.addEventListener("hy-drawer-prepare", () => removeTransition());
  window.addEventListener("scroll", () => {
    if (transition?.landingScroll !== undefined && transition.landingScroll !== window.scrollY) removeTransition();
  }, { passive: true });
  window.addEventListener("resize", () => {
    if (viewportWidth === window.innerWidth) return;
    viewportWidth = window.innerWidth;
    resetCircles();
    removeTransition();
  });
  window.addEventListener("pagehide", () => removeTransition());
  document.addEventListener("site-motion-change", () => {
    if (fullMotion()) return;
    resetCircles();
    removeTransition();
  });
})();
