(() => {
  const pagesPerGroup = 10;

  function initialisePagination() {
    const section = document.querySelector("[data-related-posts]");
    const navigation = section?.querySelector(".related-posts-pagination");
    if (!navigation?.hidden) return;

    const pages = Array.from(section.querySelectorAll("[data-related-page]"));
    const numbers = navigation.querySelector("[data-page-numbers]");
    const previous = navigation.querySelector('[data-page-group="previous"]');
    const next = navigation.querySelector('[data-page-group="next"]');
    const status = navigation.querySelector('[role="status"]');
    let currentPage = pages.findIndex(page => !page.hidden) + 1;
    let firstInGroup = 1;

    function showPage(page, moveFocus = false) {
      pages[currentPage - 1].hidden = true;
      pages[page - 1].hidden = false;
      currentPage = page;
      firstInGroup = Math.floor((page - 1) / pagesPerGroup) * pagesPerGroup + 1;
      const lastInGroup = Math.min(firstInGroup + pagesPerGroup - 1, pages.length);

      const buttons = document.createDocumentFragment();
      let currentButton;
      for (let number = firstInGroup; number <= lastInGroup; number += 1) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.pageNumber = number;
        button.textContent = number;
        button.setAttribute("aria-label", `Page ${number}`);
        if (number === page) {
          button.setAttribute("aria-current", "page");
          currentButton = button;
        }
        buttons.append(button);
      }
      numbers.replaceChildren(buttons);
      if (previous) previous.disabled = firstInGroup === 1;
      if (next) next.disabled = lastInGroup === pages.length;
      status.textContent = `Page ${page} of ${pages.length}`;
      if (moveFocus) currentButton.focus({ preventScroll: true });
    }

    navigation.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || button.disabled) return;
      const page = button.dataset.pageNumber
        ? Number(button.dataset.pageNumber)
        : firstInGroup + (button === previous ? -pagesPerGroup : pagesPerGroup);
      if (page !== currentPage) showPage(page, true);
    });

    const origin = history.state?.jihoPostLink;
    const savedPage = origin?.page === location.origin + location.pathname + location.search ? Number(origin.relatedPage) : 0;
    showPage(pages[savedPage - 1] ? savedPage : currentPage);
    navigation.hidden = false;
  }

  initialisePagination();
  document.getElementById("_pushState")?.addEventListener("hy-push-state-after", initialisePagination);
})();
