/* home.js — comportements spécifiques à la page d'accueil */
(function () {
  "use strict";

  /* 1. Image de secours si une source distante échoue */
  function setupFallbacks() {
    document.querySelectorAll("img[data-fallback]").forEach(function (img) {
      var fb = img.getAttribute("data-fallback");
      if (!fb) return;
      var swap = function () {
        if (img.getAttribute("src") !== fb) img.setAttribute("src", fb);
      };
      img.addEventListener("error", swap, { once: true });
      if (img.complete && img.naturalWidth === 0) swap();
    });
  }

  /* 2. Slider du hero : fondu enchaîné toutes les 5,5 s */
  function initHeroSlider() {
    var slides = document.querySelectorAll(".hero__slide");
    var dots   = document.querySelectorAll(".hero__dot");
    if (!slides.length) return;

    var cur = 0;
    var total = slides.length;
    var timer = null;
    var delay = 5500;

    // Respect de prefers-reduced-motion : navigation manuelle uniquement
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function show(i) {
      slides[cur].classList.remove("is-active");
      if (dots[cur]) dots[cur].classList.remove("is-active");
      cur = ((i % total) + total) % total;
      slides[cur].classList.add("is-active");
      if (dots[cur]) dots[cur].classList.add("is-active");
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function start() {
      if (reduce || total < 2) return;
      stop();
      timer = setInterval(function () { show(cur + 1); }, delay);
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        show(i);
        start();
      });
    });

    // Pause automatique quand l'onglet est masqué
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else start();
    });

    start();
  }

  function init() {
    setupFallbacks();
    initHeroSlider();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();


/* ===== Compteur animé des statistiques ===== */
(function () {
  "use strict";
  var nums = document.querySelectorAll(".az-stat__count[data-to]");
  if (!nums.length) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function run(el) {
    var to = parseInt(el.getAttribute("data-to"), 10) || 0;
    if (reduced) { el.textContent = to; return; }
    var t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3); /* easeOutCubic */
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (!("IntersectionObserver" in window)) { nums.forEach(run); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
    });
  }, { threshold: 0.4 });
  nums.forEach(function (n) { io.observe(n); });
})();