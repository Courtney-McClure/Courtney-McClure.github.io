/*
 * The notice: who made this home. The same file is used by the site, the record and the reading room's window; they share one
 * address, so one answer covers all three until the tab is closed. It keeps one thing in the browser (sessionStorage), sends
 * nothing anywhere, and does nothing at all where the browser has no <dialog>: the banner then stays on the page.
 */
(function () {
  var KEY = "unofficial-home-notice";
  var root = document.documentElement;
  var answered = false;
  function box() {
    return document.getElementById("notice");
  }
  function open() {
    var b = box();
    if (!b || b.open) return;
    b.showModal();
    var first = b.querySelector("[data-notice-first]");
    if (first) first.focus();
  }
  var here = box();
  if (!here || !here.showModal) return;
  var standing = here.getAttribute("data-standing") || "";
  try {
    answered = sessionStorage.getItem(KEY) === standing;
  } catch {}
  root.classList.add("notice-ready");

  document.addEventListener("click", function (event) {
    var at = event.target.closest ? event.target : null;
    if (!at) return;
    if (at.closest("[data-notice-open]")) open();
    if (at.closest("[data-notice-ok]")) {
      answered = true;
      try {
        sessionStorage.setItem(KEY, standing);
      } catch {}
      box().close();
    }
  });

  /* Until it is answered, Escape does not put it away, and Tab goes round inside it. */
  document.addEventListener(
    "keydown",
    function (event) {
      var b = box();
      if (!b || !b.open) return;
      /* No shortcut of the page behind it (search, a guide) opens while it is up. */
      event.stopImmediatePropagation();
      if (event.key === "Escape" && !answered) event.preventDefault();
      if (event.key !== "Tab") return;
      var stops = b.querySelectorAll("a[href], button");
      var first = stops[0];
      var last = stops[stops.length - 1];
      if (event.shiftKey && (document.activeElement === first || !b.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !b.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    },
    true,
  );
  document.addEventListener(
    "cancel",
    function (event) {
      if (event.target === box() && !answered) event.preventDefault();
    },
    true,
  );
  document.addEventListener(
    "close",
    function (event) {
      if (event.target === box() && !answered) open();
    },
    true,
  );

  if (!answered) open();
})();
