(() => {
  const navigation = document.getElementById("_pushState");
  if (!navigation) return;
  const initialized = new WeakSet();

  function setupSortControls(controls, panels, tagView) {
    if (initialized.has(controls)) return;
    initialized.add(controls);
    controls.addEventListener("click", event => {
      const button = event.target.closest("button[data-sort]");
      if (!button) return;
      for (const item of controls.querySelectorAll("button[data-sort]")) {
        item.setAttribute("aria-pressed", String(item === button));
      }
      for (const panel of panels) {
        const selected = panel.dataset.sortList === button.dataset.sort;
        if (tagView) panel.hidden = !selected;
        else panel.classList.toggle("is-active", selected);
      }
    });
  }

  function setupTagViews(main) {
    const views = main.querySelector("[data-tag-post-views]");
    const controls = views?.querySelector(".post-sort-controls");
    if (!controls?.hidden) return;

    const book = views.querySelector(".tag-toc");
    const index = book.querySelector(".tag-toc__entries");
    const chapterTitles = JSON.parse(book.dataset.chapterTitles || "null") || {};
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
    const series = new Map();
    const named = new Map();
    const unnumbered = [];

    function insert(groups, path, entry) {
      let node;
      for (const segment of path) {
        if (!groups.has(segment)) groups.set(segment, { entries: [], children: new Map() });
        node = groups.get(segment);
        groups = node.children;
      }
      node.entries.push(entry);
    }

    for (const item of index.children) {
      const classification = (item.dataset.classification || "").trim();
      const match = /^(?:(.+?)\s+)?(\d+(?:\.\d+)*)$/.exec(classification);
      if (match && !classification.includes(" / ")) {
        const seriesName = match[1] || book.dataset.tagTitle;
        const number = match[2];
        if (!series.has(seriesName)) series.set(seriesName, new Map());
        insert(series.get(seriesName), number.split("."), { item, number });
      } else if (!classification || /(?:^|\s)Unclassified$/i.test(classification)) {
        unnumbered.push({ item, number: "" });
      } else {
        const path = classification.split(" / ").map(segment => segment.trim()).filter(Boolean);
        insert(named, path, { item, number: "" });
      }
    }

    function appendEntries(container, entries) {
      if (!entries.length) return;
      const list = document.createElement("ul");
      list.className = "tag-toc__entries";

      for (const { item, number } of entries) {
        if (number.includes(".")) {
          const sectionNumber = document.createElement("span");
          sectionNumber.className = "tag-toc__number";
          sectionNumber.textContent = number;
          const title = item.querySelector("a");
          const classification = item.dataset.classification.trim();
          if (classification === number || classification === `${book.dataset.tagTitle} ${number}`) {
            title.dataset.classifiedPost = "toc";
            title.classList.remove("flip-title");
          }
          item.prepend(sectionNumber);
        }
        list.append(item);
      }
      container.append(list);
    }

    function section(label, open) {
      const details = document.createElement("details");
      details.className = "tag-toc__chapter";
      details.open = open;
      const summary = document.createElement("summary");
      summary.className = "heading";
      summary.textContent = label;
      const body = document.createElement("div");
      body.className = "tag-toc__chapter-content";
      details.append(summary, body);
      return { details, body };
    }

    const contents = document.createDocumentFragment();
    let firstChapter = true;
    function renderGroups(container, groups, parent, numbered, entries = []) {
      let rows = [...entries];
      const topLevel = !parent;
      for (const key of [...groups.keys()].sort(collator.compare)) {
        const node = groups.get(key);
        if (numbered && !topLevel && node.children.size === 0) {
          rows.push(...node.entries);
          continue;
        }

        appendEntries(container, rows);
        rows = [];
        const path = parent && numbered ? parent + "." + key : key;
        const title = numbered && chapterTitles[path];
        const prefix = numbered && topLevel ? "Chapter " + Number(key) : path;
        const label = typeof title === "string" && title.trim() ? prefix + " — " + title.trim() : prefix;
        const { details, body } = section(label, !topLevel || firstChapter);
        if (topLevel) firstChapter = false;
        container.append(details);
        renderGroups(body, node.children, path, numbered, node.entries);
      }
      appendEntries(container, rows);
    }

    for (const seriesName of [...series.keys()].sort(collator.compare)) {
      if (series.size > 1 || collator.compare(seriesName, book.dataset.tagTitle) !== 0) {
        const heading = document.createElement("h2");
        heading.className = "tag-toc__series";
        heading.textContent = seriesName;
        contents.append(heading);
      }
      renderGroups(contents, series.get(seriesName), "", true);
    }
    renderGroups(contents, named, "", false);
    if (unnumbered.length) {
      const { details, body } = section(firstChapter ? "A–Z" : "Other notes", firstChapter);
      appendEntries(body, unnumbered);
      contents.append(details);
    }
    index.replaceWith(contents);

    setupSortControls(controls, views.querySelectorAll("[data-sort-list]"), true);
    controls.hidden = false;
  }

  function setupPostViews(main) {
    if (main.querySelector("[data-tag-post-views]")) {
      setupTagViews(main);
      return;
    }
    const controls = main.querySelector(".post-sort-controls");
    if (controls) setupSortControls(controls, main.querySelectorAll(".post-sort-list"), false);
  }

  setupPostViews(navigation);

  /* Prepare the new archive before Hydejack paints the replacement. */
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.id === "_main") setupPostViews(node);
      }
    }
  }).observe(navigation, { childList: true });
})();
