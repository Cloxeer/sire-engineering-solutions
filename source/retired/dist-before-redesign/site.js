/**
 * SIRE motion and menu: phone menu, headline word rise, one-shot reveals, gentle photo drift and a
 * reading line under the header. Only transform, opacity and background-size change.
 */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  var all = function (selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); };

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") { setMenu(false); } });
  nav.addEventListener("click", function (event) { if (event.target.closest("a")) { setMenu(false); } });

  // Wrap each word of a headline so it can rise into place; keeps the underlined accent intact.
  function splitWords(el) {
    var index = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 1) { walk(child); return; }
        if (child.nodeType !== 3) { return; }
        var frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) { return; }
          if (!part.trim()) { frag.appendChild(document.createTextNode(" ")); return; }
          var word = document.createElement("span");
          var inner = document.createElement("span");
          word.className = "w";
          inner.className = "wi";
          inner.style.setProperty("--wi", index++);
          inner.textContent = part;
          word.appendChild(inner);
          frag.appendChild(word);
        });
        node.replaceChild(frag, child);
      });
    })(el);
  }
  var splits = all("[data-split]");
  splits.forEach(splitWords);

  var targets = splits.concat(all("[data-reveal]"));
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

  if (reduce) { return; }

  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  header.appendChild(bar);

  var photos = all("[data-parallax]");
  var hero = document.querySelector("[data-hero-drift]");
  var queued = false;
  function draw() {
    queued = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    photos.forEach(function (img) {
      var box = img.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) { return; }
      var offset = (box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.translate = "0 " + (offset * -16).toFixed(1) + "px";
    });
    if (hero) { hero.style.translate = "0 " + Math.min(window.scrollY * 0.04, 24).toFixed(1) + "px"; }
  }
  function queue() { if (!queued) { queued = true; window.requestAnimationFrame(draw); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue, { passive: true });
  draw();
})();
