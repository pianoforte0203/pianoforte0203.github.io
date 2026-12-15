(() => {
  const limit = 10;
  const countLifetime = 2 * 60 * 1000;
  const metadataSelector = ".post-meta__applause[data-applause-api]";
  const pendingSelector = metadataSelector + "[data-applause-pending]";
  const sentByPost = new Map();
  const counts = new Map();
  let feedObserver;

  async function requestCount(applauseApi, postUrl, path, options) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const url = new URL(path, applauseApi);
      url.searchParams.set("url", postUrl);
      const response = await fetch(url, {
        cache: "no-store",
        signal: controller.signal,
        ...options,
      });
      if (!response.ok) throw new Error("Applause request failed");
      const text = (await response.text()).trim();
      const total = Number(text);
      if (!text || !Number.isSafeInteger(total) || total < 0) {
        throw new Error("Invalid applause count");
      }
      return total;
    } finally {
      clearTimeout(timeout);
    }
  }

  function readCount(applauseApi, postUrl) {
    const cached = counts.get(postUrl);
    if (cached && cached.expiresAt > Date.now()) return cached.promise;

    const entry = { expiresAt: Date.now() + countLifetime };
    entry.promise = requestCount(applauseApi, postUrl, "/get-claps").then(total => {
      const latest = counts.get(postUrl);
      return latest && latest !== entry ? latest.promise : total;
    }, error => {
      if (counts.get(postUrl) === entry) counts.delete(postUrl);
      throw error;
    });
    counts.set(postUrl, entry);
    return entry.promise;
  }

  function displayMetadataCount(counter, total) {
    const formatted = total.toLocaleString();
    counter.querySelector("[data-applause-count]").textContent = formatted;
    counter.title = formatted + (total === 1 ? " clap" : " claps");
    counter.removeAttribute("data-applause-pending");
    counter.removeAttribute("aria-hidden");
  }

  function loadMetadataCount(counter) {
    const { applauseApi, postUrl } = counter.dataset;
    return readCount(applauseApi, postUrl).then(total => {
      if (counter.isConnected) displayMetadataCount(counter, total);
      return true;
    }, () => false);
  }

  function initialiseFeedCounts() {
    feedObserver?.disconnect();
    const counters = document.querySelectorAll(".post-preview " + pendingSelector);
    if (!counters.length) return;
    if (!("IntersectionObserver" in window)) {
      counters.forEach(loadMetadataCount);
      return;
    }

    feedObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !entry.target.isConnected) continue;
        loadMetadataCount(entry.target.querySelector(metadataSelector)).then(loaded => {
          if (loaded) observer.unobserve(entry.target);
        });
      }
    }, { rootMargin: "160px 0px" });

    for (const counter of counters) feedObserver.observe(counter.closest("header"));
  }

  function initialiseApplause() {
    const applause = document.querySelector(".post-applause[data-applause-api][hidden]");
    if (!applause) return;

    const { applauseApi, postUrl } = applause.dataset;
    const button = applause.querySelector("button");
    const count = applause.querySelector("[data-applause-count]");
    const status = applause.querySelector("[role='status']");
    let sent = sentByPost.get(postUrl) || 0;
    let sending = false;

    function displayCount(total) {
      count.textContent = total.toLocaleString();
      count.hidden = false;
    }

    function updateAvailability() {
      button.setAttribute("aria-disabled", String(sending || sent >= limit));
    }

    updateAvailability();
    applause.hidden = false;
    if (sent >= limit) status.textContent = "Applause limit reached for this visit.";

    const initialSent = sent;
    readCount(applauseApi, postUrl)
      .then(total => {
        if (sent === initialSent) displayCount(total);
      })
      .catch(() => {
        // The button can still submit if only the count request failed.
      });

    button.addEventListener("click", async () => {
      if (sending || sent >= limit) return;
      sending = true;
      updateAvailability();
      status.textContent = "Sending applause…";

      try {
        const total = await requestCount(applauseApi, postUrl, "/update-claps", {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify("1,jiho-blog"),
        });
        sent += 1;
        sentByPost.set(postUrl, sent);
        counts.set(postUrl, { promise: Promise.resolve(total), expiresAt: Date.now() + countLifetime });
        displayCount(total);
        for (const counter of document.querySelectorAll(metadataSelector)) {
          if (counter.dataset.postUrl === postUrl) displayMetadataCount(counter, total);
        }
        status.textContent = sent >= limit
          ? "Applause limit reached for this visit."
          : "Thanks for the applause.";
      } catch {
        status.textContent = "Couldn’t send applause. Please try again.";
      } finally {
        sending = false;
        updateAvailability();
      }
    });
  }

  function initialisePage() {
    initialiseApplause();
    const articleCount = document.querySelector(".post-full " + pendingSelector);
    if (articleCount) loadMetadataCount(articleCount);
    initialiseFeedCounts();
  }

  initialisePage();
  const pushState = document.getElementById("_pushState");
  if (pushState) pushState.addEventListener("hy-push-state-load", initialisePage);
})();
