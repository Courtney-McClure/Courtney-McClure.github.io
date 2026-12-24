/*
 * The bar at the foot of the screen: how far down the page one is, the arrows for links that do not fit, and the window the
 * cookie opens, with its two jumps and the list of what this site keeps. Written into every page, like the notice. It keeps
 * nothing itself and sends nothing. Without JavaScript the links in the bar still work, and the buttons are not shown.
 */
(function () {
  var root = document.documentElement;
  function get(id) {
    return document.getElementById(id);
  }
  function still() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function room() {
    return root.scrollHeight - window.innerHeight;
  }
  function jump(to) {
    window.scrollTo({ top: to === "top" ? 0 : root.scrollHeight, behavior: still() ? "auto" : "smooth" });
  }

  /* Where one is: the line along the bar, and one button that says which way there is more. */
  function where() {
    var bar = get("bar");
    if (!bar) return;
    var all = room();
    var long = all > 48;
    var end = long && window.scrollY > all - 48;
    bar.style.setProperty("--read", long ? String(Math.min(1, Math.max(0, window.scrollY / all))) : "0");
    bar.classList.toggle("is-long", long);
    bar.classList.toggle("is-end", end);
    var links = bar.querySelector("[data-bar-links]");
    bar.classList.toggle("more-left", links.scrollLeft > 2);
    bar.classList.toggle("more-right", links.scrollLeft + links.clientWidth < links.scrollWidth - 2);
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
  }

  document.addEventListener("click", function (event) {
    var at = event.target.closest ? event.target : null;
    var box = get("around");
    if (!at || !box) return;
    if (at.closest("[data-bar-open]")) open();
    if (at === box || at.closest("[data-bar-close]")) box.close();
    var to = at.closest("[data-jump]");
    if (to) {
      /* The page cannot move while a window is open, so the window closes first. */
      if (box.open) box.close();
      jump(to.getAttribute("data-jump"));
    }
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
  window.addEventListener("scroll", where, { passive: true });
  window.addEventListener("resize", where);
  document.addEventListener("scroll", where, { passive: true, capture: true });
  if (window.ResizeObserver) new ResizeObserver(where).observe(document.body);
  where();
})();
