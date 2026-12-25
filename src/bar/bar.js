/*
 * The bar at the foot of the screen: the arrows for links that do not fit, and the window the cookie opens, with the list of what
 * this site keeps and, when it is taller than the screen, two round buttons of its own. Written into every page, like the notice.
 * It keeps nothing itself and sends nothing. How far down the page one is, and the page's own way up and down, are
 * public/nav/nav.js. Without JavaScript the links in the bar still work, and the buttons are not shown.
 */
(function () {
  function get(id) {
    return document.getElementById(id);
  }
  function still() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* Which way there are more links than fit. */
  function where() {
    var bar = get("bar");
    if (!bar) return;
    var links = bar.querySelector("[data-bar-links]");
    bar.classList.toggle("more-left", links.scrollLeft > 2);
    bar.classList.toggle("more-right", links.scrollLeft + links.clientWidth < links.scrollWidth - 2);
  }

  /* Inside the window: up, down, or neither when it fits. Dimmed at an end, not disabled, so the keyboard keeps its place. */
  function rail() {
    var box = get("around");
    var row = box && box.querySelector("[data-rail]");
    if (!row || !box.open) return;
    var most = box.scrollHeight - box.clientHeight;
    row.hidden = most < 24;
    box.classList.toggle("is-tall", !row.hidden);
    row.querySelector('[data-rail-to="top"]').setAttribute("aria-disabled", String(box.scrollTop < 4));
    row.querySelector('[data-rail-to="foot"]').setAttribute("aria-disabled", String(box.scrollTop > most - 4));
  }

  function kept(key) {
    try {
      return sessionStorage.getItem(key) !== null;
    } catch {
      return false;
    }
  }
  function open() {
    var box = get("around");
    if (!box || !box.showModal || box.open) return;
    box.querySelectorAll("[data-kept]").forEach(function (item) {
      item.classList.toggle("is-kept", kept(item.getAttribute("data-kept")));
    });
    box.showModal();
    box.scrollTop = 0;
    rail();
  }

  document.addEventListener("click", function (event) {
    var at = event.target.closest ? event.target : null;
    var box = get("around");
    if (!at || !box) return;
    if (at.closest("[data-bar-open]")) open();
    if (at === box || at.closest("[data-bar-close]")) box.close();
    var to = at.closest("[data-rail-to]");
    if (to) box.scrollTo({ top: to.getAttribute("data-rail-to") === "top" ? 0 : box.scrollHeight, behavior: still() ? "auto" : "smooth" });
    var turn = at.closest("[data-bar-slide]");
    if (turn) {
      var links = document.querySelector("[data-bar-links]");
      links.scrollBy({ left: Number(turn.getAttribute("data-bar-slide")) * links.clientWidth * 0.75, behavior: still() ? "auto" : "smooth" });
    }
    if (at.closest("[data-bar-forget]")) {
      box.querySelectorAll("[data-kept]").forEach(function (item) {
        try {
          sessionStorage.removeItem(item.getAttribute("data-kept"));
        } catch {}
      });
      location.reload();
    }
  });
  function look() {
    where();
    rail();
  }
  window.addEventListener("resize", look);
  document.addEventListener("scroll", look, { passive: true, capture: true });
  if (window.ResizeObserver) new ResizeObserver(where).observe(document.body);
  where();
})();
