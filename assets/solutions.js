/* ==========================================================================
   AFRICAZON · solutions.js (v7) — Carrousel 3D (coverflow)
   Rotation automatique calée sur le TEMPS DE LECTURE de la carte active :
   plus le texte est long, plus la carte reste affichée.
   ========================================================================== */
(function () {
  "use strict";

  var sec = document.getElementById("solutions");
  if (!sec) return;
  var car = sec.querySelector(".solc");
  if (!car) return;
  var stage = car.querySelector(".solc__stage");
  if (!stage) return;
  var cards = Array.prototype.slice.call(stage.querySelectorAll(".solc__card"));
  var N = cards.length;
  if (!N) return;

  var dots  = Array.prototype.slice.call(car.querySelectorAll(".solc__dot"));
  var prevB = car.querySelector(".solc__nav--prev");
  var nextB = car.querySelector(".solc__nav--next");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isVisible = false;

  /* --- réglages coverflow --- */
  var SPACING = 0.80, ZSTEP = 190, ROT = 30, SCALE = 0.08, DRAG = 0.55;

  /* --- réglages du temps de lecture ---
     Duree = BASE + nb_de_mots x PER_WORD, bornee entre MIN et MAX.
     430 ms / mot ~ 140 mots/min : confortable pour un visiteur presse. */
  var BASE = 1500, PER_WORD = 430, MIN = 4200, MAX = 11000;

  var pos = 0, W = 420, drag = null, suppressClick = false, timer = 0;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function wrap(d) { d = ((d % N) + N) % N; if (d > N / 2) d -= N; return d; }
  function measure() { W = cards[0].offsetWidth || 420; }
  function index() { return ((Math.round(pos) % N) + N) % N; }

  /* nombre de mots affiches sur la carte (titre + description) */
  function wordCount(card) {
    var t = (card.textContent || "").replace(/\s+/g, " ").trim();
    return t ? t.split(" ").length : 0;
  }

  /* duree d'affichage de la carte active (ms) */
  function readTime() {
    return clamp(BASE + wordCount(cards[index()]) * PER_WORD, MIN, MAX);
  }

  function render() {
    for (var i = 0; i < N; i++) {
      var d = wrap(i - pos), a = Math.abs(d), c = cards[i];
      c.style.setProperty("--x",  (d * W * SPACING).toFixed(1) + "px");
      c.style.setProperty("--z",  (-clamp(a, 0, 3) * ZSTEP).toFixed(1) + "px");
      c.style.setProperty("--ry", (clamp(d, -3, 3) * ROT).toFixed(2) + "deg");
      c.style.setProperty("--s",  (1 - clamp(a, 0, 3) * SCALE).toFixed(3));
      c.style.setProperty("--o",  clamp(1 - Math.max(0, a - 1.3) / 0.55, 0, 1).toFixed(3));
      c.style.setProperty("--b",  (1 - clamp(a, 0, 1.6) * 0.42).toFixed(3));
      c.style.zIndex = String(100 - Math.round(Math.min(a, 4) * 10));
      c.classList.toggle("is-active", a < 0.5);
      c.setAttribute("aria-hidden", a > 0.6 ? "true" : "false");
      c.style.pointerEvents = a > 2.2 ? "none" : "";
    }
    var idx = index();
    for (var k = 0; k < dots.length; k++) {
      dots[k].classList.toggle("is-on", k === idx);
      dots[k].setAttribute("aria-current", k === idx ? "true" : "false");
    }
  }

  function setPos(p) { pos = p; render(); }

  /* ---------- minuterie calée sur la lecture ---------- */
  function schedule() {
    clearTimeout(timer);
    if (reduce) return;

    if (!isVisible || document.hidden) {
      timer = setTimeout(schedule, 1200);   /* on reessaiera */
      return;
    }

    var ms = readTime();

    /* la puce active se remplit pendant la duree de lecture */
    var d = dots[index()];
    if (d) {
      d.classList.remove("is-prog");
      d.style.setProperty("--rt", ms + "ms");
      void d.offsetWidth;                    /* force le redemarrage de l'anim */
      d.classList.add("is-prog");
    }

    timer = setTimeout(function () {
      if (!drag && isVisible && !document.hidden) setPos(Math.round(pos) + 1);
      schedule();
    }, ms);
  }

  function step(k) { setPos(Math.round(pos) + k); schedule(); }

  function goTo(i) {
    var t = i;
    while (t - pos > N / 2) t -= N;
    while (pos - t > N / 2) t += N;
    setPos(t);
    schedule();
  }

  /* ---------- boutons / points / clavier / clic ---------- */
  if (prevB) prevB.addEventListener("click", function () { step(-1); });
  if (nextB) nextB.addEventListener("click", function () { step(1); });
  for (var di = 0; di < dots.length; di++) {
    (function (k) { dots[k].addEventListener("click", function () { goTo(k); }); })(di);
  }
  stage.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowLeft")  { ev.preventDefault(); step(-1); }
    if (ev.key === "ArrowRight") { ev.preventDefault(); step(1); }
  });
  stage.addEventListener("click", function (ev) {
    if (suppressClick) return;
    var el = ev.target && ev.target.closest ? ev.target.closest(".solc__card") : null;
    if (!el) return;
    var i = cards.indexOf(el);
    if (i >= 0 && Math.abs(wrap(i - pos)) > 0.5) goTo(i);
  });

  /* ---------- glisser / balayer ---------- */
  function onDown(ev) {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    clearTimeout(timer);
    drag = { x: ev.clientX, t: performance.now(), pos: pos, moved: false };
    car.classList.add("is-dragging");
    if (stage.setPointerCapture) { try { stage.setPointerCapture(ev.pointerId); } catch (e) {} }
  }
  function onMove(ev) {
    if (!drag) return;
    var dx = ev.clientX - drag.x;
    if (Math.abs(dx) > 6) drag.moved = true;
    pos = drag.pos - dx / (W * DRAG);
    render();
  }
  function onUp(ev) {
    if (!drag) return;
    var dx = ev.clientX - drag.x;
    var dt = Math.max(1, performance.now() - drag.t);
    var v = dx / dt;
    var target = drag.pos - dx / (W * DRAG);
    if (Math.abs(v) > 0.45) target += (dx > 0 ? -0.55 : 0.55);
    var moved = drag.moved;
    drag = null;
    car.classList.remove("is-dragging");
    if (moved) { suppressClick = true; setTimeout(function () { suppressClick = false; }, 90); }
    requestAnimationFrame(function () { setPos(Math.round(target)); schedule(); });
  }
  stage.addEventListener("pointerdown", onDown);
  stage.addEventListener("pointermove", onMove);
  stage.addEventListener("pointerup", onUp);
  stage.addEventListener("pointercancel", onUp);
  stage.addEventListener("dragstart", function (e) { e.preventDefault(); });

  /* ---------- visibilite ---------- */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      for (var i = 0; i < en.length; i++) {
        isVisible = en[i].isIntersecting;
        if (isVisible) car.classList.add("is-in");
      }
      schedule();
    }, { threshold: 0.05 }).observe(car);
  } else {
    car.classList.add("is-in");
    isVisible = true;
    schedule();
  }
  document.addEventListener("visibilitychange", schedule);

  var rz = 0;
  window.addEventListener("resize", function () {
    if (rz) return;
    rz = requestAnimationFrame(function () { rz = 0; measure(); render(); });
  });

  measure();
  render();
  schedule();
  window.addEventListener("load", function () { measure(); render(); });
})();
