/* pages.js — habillage automatique des pages internes
   Ajoute les classes / animations sans toucher au HTML */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine   = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* 1. Habillage des listes (services, valeurs) */
  function decorate() {
    ["#svc-list > *", "#values > *", "#valeurs > *", ".valeurs > *", "[data-valeurs] > *"]
      .forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
          el.classList.add("pg-card");
        });
      });
  }

  /* 2. Apparition progressive au scroll */
  function reveal() {
    if (reduce || !("IntersectionObserver" in window)) return;

    var targets = document.querySelectorAll(".pg-card, .info-card, #corr, .map, .contact-map");
    if (!targets.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var i  = Number(el.dataset.pgDelay || 0);
        el.style.transitionDelay = (i * 70) + "ms";
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    targets.forEach(function (el, i) {
      el.classList.add("pg-reveal");
      el.dataset.pgDelay = i % 4;   // décalage en cascade sur 4 crans
      io.observe(el);
    });
  }

  /* 3. Léger tilt 3D sur les cartes (souris uniquement) */
  function tilt() {
    if (reduce || !fine) return;
    document.querySelectorAll(".pg-card").forEach(function (card) {
      card.addEventListener("mousemove", function (ev) {
        var r  = card.getBoundingClientRect();
        var rx = ((ev.clientY - r.top) / r.height - 0.5) * -5;
        var ry = ((ev.clientX - r.left) / r.width - 0.5) * 5;
        card.style.transform =
          "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-6px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  function init() {
    decorate();
    reveal();
    tilt();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();