/**
 * ELI5: Opens the phone menu and fades things in as you reach them.
 * What: Menu toggle (click, Escape, link tap) and one-shot reveal on scroll with IntersectionObserver.
 * Owns: The only page behaviour that needs JavaScript.
 * Depends on: the markup from source/blocks.mjs.
 */
(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  var targets = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") { setMenu(false); } });
  nav.addEventListener("click", function (event) { if (event.target.closest("a")) { setMenu(false); } });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); observer.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { observer.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
