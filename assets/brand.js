/* brand.js — wordmark AFRICAZON LOGISTICS
   Injecte son propre CSS : insensible aux règles héritées / au cache */
(function () {
  "use strict";

  var MARK =
    '<span class="wm">' +
      '<strong class="wm__name">AFRICAZON</strong>' +
      '<em class="wm__sub">LOGISTICS</em>' +
    '</span>';

  var SEL = ".logo, .preloader__logo, .footer__logo, .brand";
  var busy = false;

  /* ---- CSS auto-injecté ---- */
  var CSS = [
    '.logo,.preloader__logo,.footer__logo{',
    'display:flex!important;flex-direction:column!important;',
    'justify-content:center!important;align-items:flex-start!important;',
    'overflow:visible!important;width:auto!important;max-width:none!important;',
    'min-width:0!important;height:auto!important;min-height:0!important;',
    'padding:0!important;background:none!important;border:0!important;',
    'border-radius:0!important;box-shadow:none!important;',
    'position:static!important;inset:auto!important;transform:none!important;',
    'text-indent:0!important;line-height:1!important;text-decoration:none!important;',
    '}',

    '.logo img,.logo__badge,.logo__icon,.logo__img,',
    '.preloader__logo img,.footer__logo img{display:none!important;}',

    '.wm{display:flex!important;flex-direction:column!important;line-height:1!important;}',

    '.wm__name{font-family:"Sora",system-ui,sans-serif!important;',
    'font-weight:800!important;font-style:normal!important;',
    'font-size:20px!important;letter-spacing:.06em!important;',
    'color:#FFFFFF!important;-webkit-text-fill-color:#FFFFFF!important;',
    'opacity:1!important;text-shadow:none!important;white-space:nowrap!important;margin:0!important;}',

    '.wm__sub{font-family:"Sora",system-ui,sans-serif!important;',
    'font-weight:700!important;font-style:normal!important;',
    'font-size:9.5px!important;letter-spacing:.62em!important;',
    'margin:5px 0 0!important;',
    'color:#FFC72C!important;-webkit-text-fill-color:#FFC72C!important;',
    'opacity:1!important;text-shadow:none!important;white-space:nowrap!important;}',

    /* header : décoller du bord gauche */
    '#site-header .logo,header .logo,.site-header .logo{margin:0 0 0 clamp(16px,2.5vw,32px)!important;}',

    /* tailles contextuelles */
    '.preloader__logo .wm__name{font-size:30px!important;}',
    '.preloader__logo .wm__sub{font-size:12px!important;}',
    '.footer__logo .wm__name{font-size:26px!important;}',
    '.footer__logo .wm__sub{font-size:11.5px!important;}',

    '@media (max-width:480px){',
    '.wm__name{font-size:17px!important;}',
    '.wm__sub{font-size:8.5px!important;letter-spacing:.5em!important;}',
    '#site-header .logo,header .logo{margin-left:14px!important;}',
    '}'
  ].join("");

  function injectCSS() {
    if (document.getElementById("brand-css")) return;
    var st = document.createElement("style");
    st.id = "brand-css";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function clean(el) {
    if (!el || el.querySelector(".wm")) return;
    Array.prototype.forEach.call(el.querySelectorAll("img"), function (i) { i.remove(); });
    el.innerHTML = MARK;
    el.setAttribute("aria-label", "AFRICAZON LOGISTICS — Accueil");
  }

  function run() {
    if (busy) return;
    busy = true;
    injectCSS();
    Array.prototype.forEach.call(document.querySelectorAll(SEL), clean);
    busy = false;
  }

  function schedule() {
    if (window.requestAnimationFrame) requestAnimationFrame(run);
    else setTimeout(run, 16);
  }

  function boot() {
    run();
    new MutationObserver(schedule)
      .observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("load", schedule);
    [150, 400, 900, 1600].forEach(function (t) { setTimeout(schedule, t); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();