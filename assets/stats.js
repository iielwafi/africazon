/* =========================================================
   stats.js v4 — AFRICAZON "Why"
   Boucle "jeu de cartes" : empilées → distribuées → empilées…
   ========================================================= */
(function () {
  "use strict";

  var sec = document.querySelector(".az-stats");
  if (!sec) return;

  var cards = Array.prototype.slice.call(sec.querySelectorAll(".az-stat"));
  if (!cards.length) return;

  var head    = sec.querySelector(".az-stats__head");
  var grid    = cards[0].parentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canIO   = ("IntersectionObserver" in window);

  /* ------- Réglages de la boucle (ms) ------- */
  var STAG_DEAL  = 130;   /* écart entre 2 cartes qui sortent      */
  var STAG_STACK = 80;    /* écart entre 2 cartes qui rentrent     */
  var MOVE       = 1050;  /* durée de la transition (cf. CSS)      */
  var HOLD_DEALT = 3600;  /* pause cartes étalées                  */
  var HOLD_STACK = 900;   /* pause pile reformée                   */

  var timers  = [];
  var running = false;
  var inView  = false;

  /* ---------- utilitaires timers ---------- */
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  /* ---------- 1. Calcul de la pile (deck) ---------- */
  function computeStack() {
    var n = cards.length, mid = (n - 1) / 2;
    var xs = [], ys = [];

    cards.forEach(function (c) {
      xs.push(c.offsetLeft + c.offsetWidth / 2);
      ys.push(c.offsetTop  + c.offsetHeight / 2);
    });

    var cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2;
    var cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;

    cards.forEach(function (c, i) {
      var dx = cx - (c.offsetLeft + c.offsetWidth / 2);
      var dy = cy - (c.offsetTop  + c.offsetHeight / 2);

      c.style.setProperty("--dx",  dx.toFixed(1) + "px");
      c.style.setProperty("--dy",  dy.toFixed(1) + "px");
      c.style.setProperty("--rot", ((i - mid) * 4.2).toFixed(2) + "deg");
      c.style.zIndex = String(n - i);          /* la 1ère reste au-dessus */
    });
  }

  /* ---------- 2. Compteur (relancé à chaque distribution) ---------- */
  function count(el, to) {
    el._azRun = (el._azRun || 0) + 1;
    var my = el._azRun;

    if (reduced) { el.textContent = to; return; }

    var t0 = null, dur = 1500;
    function step(t) {
      if (el._azRun !== my) return;            /* nouveau compteur → on stoppe */
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);          /* easeOutCubic */
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- 3. Distribuer ---------- */
  function dealOnce() {
    cards.forEach(function (c, i) {
      c.style.transitionDelay = (i * STAG_DEAL) + "ms";
      c.classList.remove("is-stacked");

      var el = c.querySelector(".az-stat__count[data-to]");
      if (el) {
        later(function () {
          el.textContent = "0";
          count(el, parseInt(el.getAttribute("data-to"), 10) || 0);
        }, i * STAG_DEAL + 380);
      }
    });

    later(function () {
      cards.forEach(function (c) { c.style.transitionDelay = ""; });
    }, cards.length * STAG_DEAL + MOVE);
  }

  /* ---------- 4. Reformer la pile ---------- */
  function stackOnce() {
    computeStack();

    cards.forEach(function (c, i) {
      var rev = cards.length - 1 - i;          /* la dernière rentre d'abord */
      c.style.transitionDelay = (rev * STAG_STACK) + "ms";
      c.classList.add("is-stacked");
    });

    later(function () {
      cards.forEach(function (c) { c.style.transitionDelay = ""; });
    }, cards.length * STAG_STACK + MOVE);
  }

  /* ---------- 5. Boucle infinie ---------- */
  function loop() {
    if (!running) return;

    dealOnce();

    later(function () {                        /* pause étalées */
      if (!running) return;
      stackOnce();

      later(function () {                      /* pause pile */
        if (!running) return;
        loop();
      }, cards.length * STAG_STACK + MOVE + HOLD_STACK);

    }, cards.length * STAG_DEAL + MOVE + HOLD_DEALT);
  }

  /* ---------- 6. État initial : pile silencieuse ---------- */
  sec.classList.add("az-ready");
  computeStack();

  cards.forEach(function (c) {
    c.style.transition = "none";
    c.classList.add("is-stacked");
  });

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      cards.forEach(function (c) { c.style.transition = ""; });
    });
  });

  /* ---------- 7. Démarrer / arrêter selon la visibilité ---------- */
  if (reduced) {
    if (head) head.classList.add("is-in");
    cards.forEach(function (c) {
      c.classList.remove("is-stacked");
      var el = c.querySelector(".az-stat__count[data-to]");
      if (el) el.textContent = el.getAttribute("data-to");
    });
  } else {
    function sync() {
      var active = inView && !document.hidden;
      if (active && !running) {
        running = true;
        if (head) head.classList.add("is-in");
        later(loop, 260);
      } else if (!active && running) {
        running = false;
        clearTimers();
      }
    }

    if (canIO) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          inView = en.isIntersecting;
          sync();
        });
      }, { threshold: 0.18 });
      io.observe(grid);
    } else {
      inView = true;
      sync();
    }

    document.addEventListener("visibilitychange", sync);
  }

  /* ---------- 8. Recalcul au resize ---------- */
  var rAF = null;
  window.addEventListener("resize", function () {
    if (rAF) cancelAnimationFrame(rAF);
    rAF = requestAnimationFrame(function () {
      if (cards[0].classList.contains("is-stacked")) computeStack();
    });
  });

  /* ---------- 9. Spotlight au survol ---------- */
  if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    cards.forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }
})();