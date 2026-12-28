// Reveal sections on scroll
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function reveal() {
    var els = document.querySelectorAll(
      ".pg-card, .pg-cta, .pg-tablewrap, .pg-form, .pg-info, .pg-map"
    );
    if (!els.length) return;

    if (reduce || !("IntersectionObserver" in window)) return;

    els.forEach(function (el, i) { el.dataset.pgI = i % 4; });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.transitionDelay = (Number(e.target.dataset.pgI) * 70) + "ms";
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: .10, rootMargin: "0px 0px -6% 0px" });

    els.forEach(function (el) {
      el.classList.add("pg-reveal");
      io.observe(el);
    });

    setTimeout(function () {
      els.forEach(function (el) { el.classList.add("is-in"); });
    }, 2000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", reveal);
  else reveal();
})();
