/* ==========================================================================
   AFRICAZON · hero-a.js — Hero « éditorial ancré à gauche »
   Ajoute des classes aux blocs existants + une barre de progression
   synchronisée sur les points du carrousel (aucune modification du slideshow).
   ========================================================================== */
(function () {
  "use strict";

  var hero = document.querySelector(".hero") || document.getElementById("home");
  if (!hero) return;

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  hero.classList.add("hero--a");

  function q(key) { return hero.querySelector('[data-t="' + key + '"]'); }

  var eyebrow = q("ix.eyebrow");
  var h1      = hero.querySelector("h1");
  var slogan  = q("ix.slogan");
  var btnA    = q("ix.services");

  if (eyebrow) eyebrow.classList.add("hz-eyebrow");
  if (h1) {
    h1.classList.add("hz-h1");
    var gold = h1.querySelector('[data-t="ix.h1b"]');
    if (gold) gold.classList.add("hz-h1b");
  }
  if (slogan) slogan.classList.add("hz-slogan");
  if (btnA && btnA.parentElement) btnA.parentElement.classList.add("hz-actions");

  /* ---------- détection des points du carrousel ---------- */
  var group = null;
  var cands = hero.querySelectorAll(
    '[role="tablist"],[class*="dot"],[class*="pager"],[class*="indicator"],[class*="bullet"]'
  );
  for (var i = 0; i < cands.length; i++) {
    if (cands[i].children && cands[i].children.length >= 2) { group = cands[i]; break; }
  }
  if (!group) return;

  var kids = group.children, total = kids.length;

  function isOn(el) {
    var cls = typeof el.className === "string" ? el.className : "";
    if (/(^|\s)(is-)?active(\s|$)/.test(cls)) return true;
    if (el.getAttribute("aria-current") === "true") return true;
    if (el.getAttribute("aria-selected") === "true") return true;
    return false;
  }
  function activeIdx() {
    for (var k = 0; k < total; k++) if (isOn(kids[k])) return k;
    return -1;
  }

  var first = activeIdx();
  if (first < 0) return;           /* carrousel non reconnu : rien de plus */

  /* ---------- barre ---------- */
  var bar = document.createElement("div");
  bar.className = "hz-bar";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML =
    '<span class="hz-bar__now"></span>' +
    '<span class="hz-bar__sep"></span>' +
    '<span class="hz-bar__tot"></span>' +
    '<span class="hz-bar__track"><span class="hz-bar__fill"></span></span>';
  hero.appendChild(bar);

  var nowEl = bar.querySelector(".hz-bar__now");
  var totEl = bar.querySelector(".hz-bar__tot");
  var fill  = bar.querySelector(".hz-bar__fill");

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  totEl.textContent = pad(total);

  var last = -1, stamp = 0, span = 5500;

  function show(idx) {
    if (idx < 0) return;
    nowEl.textContent = pad(idx + 1);

    var t = (window.performance && performance.now) ? performance.now() : Date.now();
    if (stamp && idx !== last) {
      var d = t - stamp;
      if (d > 2200 && d < 12000) span = d;   /* durée réelle apprise */
    }
    if (idx !== last) stamp = t;
    last = idx;

    if (!reduce) {
      bar.classList.remove("is-run");
      bar.style.setProperty("--hz-t", Math.round(span) + "ms");
      void fill.offsetWidth;
      bar.classList.add("is-run");
    }
  }

  function sync() { show(activeIdx()); }
  show(first);

  new MutationObserver(sync).observe(group, {
    attributes: true, attributeFilter: ["class", "aria-current", "aria-selected"], subtree: true
  });
  new MutationObserver(sync).observe(group, { childList: true });

  /* ---------- alignement sur la bordure du titre ---------- */
  function align() {
    var hr = hero.getBoundingClientRect();
    var r = (h1 || hero).getBoundingClientRect();
    bar.style.setProperty("--hz-left", Math.max(16, Math.round(r.left - hr.left)) + "px");
  }
  var raf = 0;
  function queue() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; align(); }); }
  window.addEventListener("resize", queue);
  window.addEventListener("load", queue);
  align();
  setTimeout(align, 400);

  document.addEventListener("visibilitychange", function () { if (!document.hidden) sync(); });
})();
