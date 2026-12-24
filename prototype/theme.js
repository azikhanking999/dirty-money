/* cream, black or red: the visitor's last choice, otherwise what their device asks for. Loaded in <head> so there is no flash. */
(function () {
  var root = document.documentElement, saved = null;
  try { saved = localStorage.getItem("dm:theme"); } catch (e) { }
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  /* a page transition the browser gives up on (a hidden tab, a fast second click) is not an error */
  addEventListener("unhandledrejection", function (e) { if (e.reason && /Transition was (aborted|skipped)/.test(e.reason.message || "")) e.preventDefault(); });
  addEventListener("click", function (e) {
    var button = e.target.closest && e.target.closest("[data-set-theme]");
    if (!button) return;
    var next = button.dataset.setTheme;
    if (next === root.dataset.theme) return;
    function apply() {
      root.dataset.theme = next;
      document.querySelectorAll("[data-set-theme]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.setTheme === next); });
    }
    try { localStorage.setItem("dm:theme", next); } catch (err) { }
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var box = button.getBoundingClientRect();
      root.style.setProperty("--tx", box.left + box.width / 2 + "px");
      root.style.setProperty("--ty", box.top + box.height / 2 + "px");
      root.classList.add("theme-vt");
      document.startViewTransition(apply).finished.finally(function () { root.classList.remove("theme-vt"); });
    } else {
      root.classList.add("theming"); apply();
      setTimeout(function () { root.classList.remove("theming"); }, 300);
    }
  });
})();
