/* loader.js — écran de chargement AFRICAZON LOGISTICS
   Gère : 1) entrée sur une page   2) navigation entre pages */
(function () {
  "use strict";

  var html = document.documentElement;
  var MIN_SHOW   = 600;    // durée minimale d'affichage à l'arrivée (ms)
  var LEAVE_DELAY = 320;   // délai avant de quitter la page (ms)
  var MAX_WAIT   = 2500;   // filet de sécurité si "load" tarde

  var loader = null;

  /* -------- 1. Construction du loader -------- */
  function build() {
    if (document.getElementById("az-loader")) {
      loader = document.getElementById("az-loader");
      return;
    }
    loader = document.createElement("div");
    loader.id = "az-loader";
    loader.className = "az-loader";
    loader.setAttribute("aria-hidden", "true");
    loader.innerHTML =
      '<div class="az-loader__box">' +
        '<span class="wm">' +
          '<strong class="wm__name">AFRICAZON</strong>' +
          '<em class="wm__sub">LOGISTICS</em>' +
        '</span>' +
        '<span class="az-loader__bar"><span></span></span>' +
      '</div>';
    document.body.appendChild(loader);
  }

  /* -------- 2. Fin du chargement à l'arrivée -------- */
  function hide() {
    html.classList.remove("az-loading");
    html.classList.add("az-loaded");
  }

  function startArrivalTimer() {
    var t0 = Date.now();
    function done() {
      var wait = Math.max(0, MIN_SHOW - (Date.now() - t0));
      setTimeout(hide, wait);
    }
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    setTimeout(hide, MAX_WAIT);
  }

  /* -------- 3. Navigation entre pages -------- */
  function isInternal(link) {
    if (!link || !link.href) return false;
    if (link.target === "_blank" || link.hasAttribute("download")) return false;
    if (link.hasAttribute("data-no-loader")) return false;

    var url;
    try { url = new URL(link.href, location.href); } catch (e) { return false; }

    if (url.origin !== location.origin) return false;
    // même page (avec ou sans ancre) : inutile d'afficher le loader
    if (url.pathname === location.pathname && url.search === location.search) return false;
    if (url.href === location.href) return false;
    // fichiers non-HTML : laisser le navigateur gérer
    if (/\.(pdf|zip|docx?|xlsx?|pptx?|jpe?g|png|gif|webp|svg|mp4|webm)$/i.test(url.pathname)) return false;

    return true;
  }

  function onLinkClick(e) {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    var link = e.target.closest ? e.target.closest("a") : null;
    if (!isInternal(link)) return;

    e.preventDefault();
    html.classList.add("az-leaving");
    setTimeout(function () { window.location.href = link.href; }, LEAVE_DELAY);
  }

  /* -------- 4. Retour arrière (bfcache) -------- */
  function onPageShow(ev) {
    if (ev.persisted) {
      html.classList.remove("az-loading", "az-leaving");
      html.classList.add("az-loaded");
    }
  }

  /* -------- Init -------- */
  function init() {
    build();
    startArrivalTimer();
    document.addEventListener("click", onLinkClick); // phase « bubble »
    window.addEventListener("pageshow", onPageShow);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();