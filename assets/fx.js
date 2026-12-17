/* ============================================================
   AFRICAZON — FX : réseau de nœuds, tilt 3D, compteurs, verre
   Vanilla ES6+ · respecte prefers-reduced-motion
   ============================================================ */
(function () {
  "use strict";

  var REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Réseau de nœuds (canvas) — « Connecting Africa » ---------- */
  function netField() {
    if (REDUCE) return;
    var host = document.querySelector(".hero--slider");
    if (!host) return;

    var cv = document.createElement("canvas");
    cv.className = "net";
    cv.setAttribute("aria-hidden", "true");
    host.appendChild(cv);

    var ctx = cv.getContext("2d");
    var w = 0, h = 0, pts = [], raf = 0, t = 0;

    function build() {
      w = cv.width = host.offsetWidth;
      h = cv.height = host.offsetHeight;
      var n = Math.max(24, Math.min(70, Math.round((w * h) / 26000)));
      pts = Array.from({ length: n }, function () {
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.6 + 0.7
        };
      });
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      var i, j, a, b, d;

      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,199,44,.55)";
        ctx.fill();
      }

      for (i = 0; i < pts.length; i++) {
        for (j = i + 1; j < pts.length; j++) {
          a = pts[i]; b = pts[j];
          d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = "rgba(255,199,44," + ((1 - d / 140) * 0.17).toFixed(3) + ")";
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    }

    build();
    frame();

    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(function () {
        cancelAnimationFrame(raf);
        build();
        frame();
      }, 200);
    });
  }

  /* ---------- 2. Tilt 3D des cartes ---------- */
  function tilt3d() {
    if (REDUCE) return;
    var items = document.querySelectorAll("[data-tilt], .why__card, .stat, .info-card");
    items.forEach(function (el) {
      if (el.dataset.tiltDone) return;
      el.dataset.tiltDone = "1";
      var max = parseFloat(el.dataset.tiltMax || "7");
      el.classList.add("tilt");

      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform =
          "perspective(1100px) rotateX(" + (-py * max).toFixed(2) +
          "deg) rotateY(" + (px * max).toFixed(2) + "deg) translateZ(0)";
        el.style.setProperty("--mx", ((px + 0.5) * 100).toFixed(1) + "%");
        el.style.setProperty("--my", ((py + 0.5) * 100).toFixed(1) + "%");
      });

      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* ---------- 3. Compteurs animés (20+, 12, 7, 3…) ---------- */
  function counters() {
    var list = [];
    document.querySelectorAll(".why__num, .stat b, [data-count]").forEach(function (el) {
      if (!el.dataset.count) {
        var m = (el.textContent || "").match(/(\d+)/);
        if (!m) return;
        el.dataset.count = m[1];
        el.dataset.suf = (el.textContent || "").replace(/^\d+/, "");
      }
      list.push(el);
    });
    if (!list.length || !("IntersectionObserver" in window)) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);

        var end = parseFloat(el.dataset.count);
        var suf = el.dataset.suf || "";
        if (REDUCE) { el.textContent = end + suf; return; }

        var t0 = 0;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1500, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * eased) + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });

    list.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4. Header « verre » au scroll ---------- */
  function headerGlass() {
    var h = document.getElementById("site-header") || document.querySelector(".header");
    if (!h) return;
    var on = function () { h.classList.toggle("scrolled", window.scrollY > 24); };
    on();
    window.addEventListener("scroll", on, { passive: true });
  }

  /* ---------- 5. Boutons magnétiques (effet pro) ---------- */
  function magnet() {
    if (REDUCE) return;
    document.querySelectorAll(".btn--gold").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width - 0.5) * 8;
        var y = ((e.clientY - r.top) / r.height - 0.5) * 8;
        b.style.transform = "translate(" + x.toFixed(1) + "px," + (y - 3).toFixed(1) + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- Init ---------- */
  function init() {
    netField();
    tilt3d();
    counters();
    headerGlass();
    magnet();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();