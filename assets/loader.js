/* AFRICAZON — loader 3D Sprinter. v11 · Tangier at night */
(function () {
  'use strict';
  var D = document, W = window;
  if (location.hash === '#welcome') {
    D.documentElement.classList.add('is-loaded');
    D.body.classList.add('is-loaded');
    return;
  }
  if (W.__azl) return;
  W.__azl = true;

  var CSS = `
html.azl-lock,html.azl-lock body{overflow:hidden!important}
.azl{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;overflow:hidden;color:#F5F8FF;opacity:1;transition:opacity .5s ease,transform .7s ease;background:radial-gradient(900px 560px at 50% 34%,#0e1b3d 0%,#070d22 58%,#050a18 100%)}
.azl.is-done{opacity:0;transform:scale(1.03);pointer-events:none}
.azl__in{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:10px;padding:20px;text-align:center;color:#F5F8FF}
.azl__brand{font-family:Sora,Inter,system-ui,sans-serif;font-weight:800;letter-spacing:.16em;font-size:19px;line-height:1;color:#F5F8FF}
.azl__brand b{display:block;margin-top:7px;font-size:11px;font-weight:600;letter-spacing:.42em;color:#FFC72C}
.azl__scene{position:relative;width:min(620px,90vw);height:clamp(240px,36vh,340px);perspective:1100px;perspective-origin:50% 44%}
.azl__bar{position:relative;width:min(300px,58vw);height:2px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
.azl__bar i{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#E8A900,#FFC72C 62%,#FFE5A3);box-shadow:0 0 16px rgba(255,199,44,.7)}
.azl__meta{display:flex;align-items:center;gap:14px;font-family:Inter,system-ui,sans-serif;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#9AA7C7}
.azl__meta b{color:#FFC72C;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:.14em}

.azl{background:radial-gradient(ellipse 60% 38% at 50% 44%,#1d4977,#0b2044 48%,transparent 95%),linear-gradient(#030919,#071631 55%,#020714)}
.azl:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#ffffff09 1px,transparent 1px),linear-gradient(#ffffff09 1px,transparent 1px);background-size:92px 92px;mask-image:linear-gradient(#000,transparent 65%)}
.azl__in{width:100%;gap:15px}
.azl__brand{font-size:clamp(22px,3.6vw,42px);letter-spacing:.09em;text-indent:.09em;text-shadow:0 6px 40px #78bfff55;animation:azBrand .65s ease-out both}
.azl__brand b{font-size:clamp(10px,1.1vw,14px);letter-spacing:.62em;text-indent:.62em;margin-top:12px}
@keyframes azBrand{from{opacity:0;transform:translateY(9px);letter-spacing:.2em}}
.azl__scene{width:100vw;height:clamp(230px,39vh,380px)}
.azl__horizon{position:absolute;bottom:39%;height:45%;width:100%;left:0;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 20% 80%,transparent)}
.azl__horizon svg{position:absolute;height:100%;width:100%;bottom:0;left:0}
.azl__horizon:after{content:"";position:absolute;bottom:0;inset-inline:0;height:1px;background:linear-gradient(90deg,transparent,#ffba35,#fff3c2,#ffba35,transparent);box-shadow:0 0 16px 3px #ffb02080}

.azl__stage{position:absolute;inset:0;display:grid;place-items:center}
.azl__stage:before{content:"";position:absolute;inset:61% 0 0;background:linear-gradient(#091528,#162a46 34%,#081326 64%,transparent)}
.azl__stage:after{content:"";position:absolute;top:84%;width:100%;height:3px;background:repeating-linear-gradient(90deg,#ffcc5488 0 66px,transparent 74px 164px);animation:azRoad .43s linear infinite}
@keyframes azRoad{to{background-position:-164px 0}}
.azl__stage svg{position:absolute;overflow:visible;bottom:19%;width:min(76vw,55vh,530px);height:auto;animation:azCruise 2.8s ease-out both}
.azl__rim{transform-box:fill-box;transform-origin:center;animation:azRoll .59s linear infinite}
.azl__coach{animation:azSuspension .55s ease-in-out infinite alternate}
@keyframes azSuspension{to{transform:translateY(1.4px)}}
@keyframes azCruise{from{transform:translateX(-17%)}to{transform:translateX(5%)}}
@keyframes azRoll{to{transform:rotate(360deg)}}
.azl__bar,.azl__meta{width:min(380px,76vw)}
.azl__meta{justify-content:space-between;color:#b4c9ee;letter-spacing:.15em}
.azl__bar{overflow:visible;height:3px}
.azl__bar i:after{content:"";position:absolute;right:-4px;top:-3px;width:9px;height:9px;background:#fff4d2;box-shadow:0 0 13px 3px #ffc032;border-radius:50%}
@media(max-width:520px),(max-height:570px){.azl__scene{width:100vw;height:210px}.azl__in{gap:4px}.azl__meta{margin-top:12px}}
@media(max-height:350px){.azl__scene{height:155px}.azl__brand{font-size:17px}}
@media(prefers-reduced-motion:reduce){.azl,.azl *,.azl *:after{animation:none!important;transition:none!important}}
`;

  var st = D.createElement('style');
  st.id = 'azl-css';
  st.textContent = CSS;
  (D.head || D.documentElement).appendChild(st);

  function el(c, h) { var d = D.createElement('div'); d.className = c; if (h) d.innerHTML = h; return d; }

  function buildVan(stage) {
    function wheel(x) {
      return '<g transform="translate('+x+' 205)"><circle r="37" fill="#030712" stroke="#22314a" stroke-width="2"/><circle r="27" fill="#172437" stroke="#080e19" stroke-width="4"/><g class="azl__rim"><circle r="23" fill="#081425" stroke="#9bafca" stroke-width="3"/><path stroke="#8399b6" stroke-width="6" d="M0-22V22M-22 0H22M-16-16L16 16M-16 16L16-16"/><circle r="10" fill="#324359" stroke="#b3c8d9"/><circle r="5" fill="#ffc633"/></g></g>';
    }
    stage.innerHTML=`<svg viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="azPaint" x2="0" y2="1">
          <stop stop-color="#aec9e3"/><stop offset=".04" stop-color="#486e9d"/><stop offset=".16" stop-color="#244675"/><stop offset=".53" stop-color="#102c53"/><stop offset=".6" stop-color="#254d7e"/><stop offset=".68" stop-color="#153459"/><stop offset="1" stop-color="#071222"/>
        </linearGradient>
        <linearGradient id="azCab" x2="1" y2=".5"><stop stop-color="#08192c"/><stop offset=".48" stop-color="#295176"/><stop offset=".53" stop-color="#476e96"/><stop offset="1" stop-color="#0b1b33"/></linearGradient>
        <linearGradient id="azBeam"><stop stop-color="#fff6c8" stop-opacity=".8"/><stop offset="1" stop-color="#ffdd8a" stop-opacity="0"/></linearGradient>
        <radialGradient id="azShade"><stop stop-color="#000"/><stop offset="1" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="305" cy="234" rx="319" ry="20" fill="url(#azShade)"/>
      <path fill="url(#azBeam)" d="M556 151L880 198V232L556 161Z"/>
      <g class="azl__coach">
        <path fill="url(#azPaint)" stroke="#7695b4" stroke-width="1.5" d="M25 192L26 47Q27 16 49 15L340 11Q384 10 408 37Q434 60 473 117L539 132Q560 137 565 158L570 190L559 206H26Z"/>
        <path d="M32 47L379 43M38 131L461 129L530 138" fill="none" stroke="#a4c9ed" opacity=".45" stroke-width="2"/>
        <path d="M36 59Q36 51 45 51H185V125H36ZM197 51H344V125H197Z" fill="#0d284d" stroke="#2c5078"/>
        <path d="M191 48V188M350 44L352 190H391L407 179M452 125L458 143V160" fill="none" stroke="#071a31" stroke-width="2"/>
        <path d="M361 52H401Q420 68 453 117L362 113Z" fill="url(#azCab)" stroke="#05142c" stroke-width="6" stroke-linejoin="round"/>
        <path d="M413 49L424 53L476 117L464 116Z" fill="#96c8eb"/>
        <path d="M434 105L445 126H462" fill="none" stroke="#071529" stroke-width="6"/>
        <rect x="432" y="94" width="24" height="30" rx="6" fill="#0b182b" stroke="#6684a2"/>
        <path d="M312 138H333M365 138H383" stroke="#071326" stroke-width="6" stroke-linecap="round"/>
        <path d="M26 144H278L336 135L276 150H26Z" fill="#ffc62b"/>
        <path d="M25 167H570V206L539 213H26Z" fill="#081324"/>
        <path d="M27 173H558M170 201H393" stroke="#35516f" stroke-width="3"/>
        <path d="M62 207a47 47 0 0 1 94 0M417 207a47 47 0 0 1 94 0" stroke="#030816" stroke-width="13" fill="#030816"/>
        <path d="M60 204a49 49 0 0 1 98 0M415 204a49 49 0 0 1 98 0" stroke="#41618a" stroke-width="3" fill="none"/>
        <rect x="23" y="105" width="10" height="54" rx="4" fill="#ff523b"/>
        <path d="M510 139L551 143L560 158L530 155Z" fill="#fff4c9" stroke="#ffce47" stroke-width="2"/>
        <path d="M545 164L566 165L567 189H551Z" fill="#030913" stroke="#839ab3"/>
        <path d="M548 170H565M550 177H566M552 184H567" stroke="#8097ac" stroke-width="2"/>
        <path d="M529 194H546M264 183H280" stroke="#ffcf48" stroke-width="4"/>
        <text x="190" y="91" text-anchor="middle" font-family="Sora,Arial,sans-serif" font-size="34" font-weight="800" letter-spacing="2" fill="white">AFRICAZON</text>
        <text x="190" y="114" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="bold" letter-spacing="8" fill="#ffcb30">LOGISTICS</text>
      </g>
      ${wheel(109)}${wheel(464)}
    </svg>`;
  }

  function uncloak() {
    var html = D.documentElement, body = D.body;
    var cls = ['is-loading', 'loading', 'preload', 'is-preloading'];
    for (var i = 0; i < cls.length; i++) {
      html.classList.remove(cls[i]);
      body.classList.remove(cls[i]);
    }
    try {
      html.style.setProperty('visibility', 'visible', 'important');
      body.style.setProperty('visibility', 'visible', 'important');
      body.style.setProperty('opacity', '1', 'important');
    } catch (e) {}
  }

  function skyline() {
    var blocks = '';
    for (var i=0;i<100;i++) {
      var h=9+(i*29%39),x=i*16;
      blocks+='<rect x="'+x+'" y="'+(147-h)+'" width="15" height="'+h+'" fill="url(#azLights)"/>';
    }
    return '<div class="azl__horizon"><svg viewBox="0 0 1600 150" preserveAspectRatio="xMidYMax slice">'+
      '<defs><pattern id="azLights" width="12" height="11" patternUnits="userSpaceOnUse"><rect width="12" height="11" fill="#091a36"/><path stroke="#ffd079" d="M2 4h2"/><path stroke="#87caff" d="M7 8h2"/></pattern>'+
      '<g id="azTower" stroke="#071932" fill="none"><path stroke-width="5" d="M0 150L18 45H35L56 150M-45 83H113M5 122H50"/><path stroke-width="2" d="M-45 83L18 45L113 83M35 45L90 83V117H80V83"/><circle cx="19" cy="44" r="2" fill="#ffc72c"/></g></defs>'+
      '<path fill="#12294b" d="M0 75L180 100L400 70L650 115L925 83L1050 94L1330 65L1600 90V150H0Z"/>'+blocks+
      '<use href="#azTower" x="495"/><use href="#azTower" x="1030"/><use href="#azTower" x="1180"/>'+
      '<path d="M0 148H1600" stroke="#ffcd67" stroke-dasharray="2 12"/></svg></div>';
  }

  function init() {
    var html = D.documentElement, body = D.body;
    uncloak();
    var olds = D.querySelectorAll('.preloader,#preloader,#page-loader,.page-loader,#loader,.loader,.az-loader');
    for (var i = 0; i < olds.length; i++) {
      if (olds[i].parentNode) olds[i].parentNode.removeChild(olds[i]);
    }
    html.classList.add('azl-lock');

    var root = el('azl');
    root.setAttribute('role', 'status');
    root.setAttribute('aria-live', 'polite');
    root.innerHTML =
      '<div class="azl__in">' +
        '<div class="azl__brand">AFRICAZON<b>LOGISTICS</b></div>' +
        '<div class="azl__scene" aria-hidden="true">' + skyline() + '<div class="azl__stage" ></div></div>' +
        '<div class="azl__bar"><i id="azl-fill"></i></div>' +
        '<div class="azl__meta"><span>Tanger \u00B7 Maroc</span><b id="azl-pct">0%</b></div>' +
      '</div>';
    body.appendChild(root);

    try { buildVan(root.querySelector('.azl__stage')); }
    catch (err) { if (W.console) console.error('[azl] buildVan', err.message); }

    var fill = root.querySelector('#azl-fill');
    var pct = root.querySelector('#azl-pct');
    var reduced = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var loaded = D.readyState === 'complete';
    var done = false;
    var t0 = (W.performance && W.performance.now) ? W.performance.now() : Date.now();

    function reveal() {
      if (done) return;
      done = true;
      root.classList.add('is-done');
      root.style.opacity = '0';
      root.style.pointerEvents = 'none';
      html.classList.remove('azl-lock','az-loading');
      uncloak();
      html.classList.add('is-loaded');
      body.classList.add('is-loaded');
      try { W.dispatchEvent(new CustomEvent('az:loaded')); } catch (e) {}
      setTimeout(function () { if (root.parentNode) root.parentNode.removeChild(root); }, 700);
      setTimeout(uncloak, 1000);
    }

    W.addEventListener('load', function () { loaded = true; });
    setTimeout(function () { loaded = true; }, 3400);

    function tick() {
      if (done) return;
      var now = (W.performance && W.performance.now) ? W.performance.now() : Date.now();
      var p = Math.min(1, (now - t0) / (reduced ? 1 : 1850));
      var v = (1 - Math.pow(1 - p, 3)) * 100;
      if (!loaded) v = Math.min(v, 86);
      if (p < 1) v = Math.min(v, 99);
      fill.style.width = v.toFixed(1) + '%';
      pct.textContent = Math.round(v) + '%';
      if (v >= 100) { setTimeout(reveal, reduced ? 0 : 120); return; }
      (W.requestAnimationFrame || function (f) { return setTimeout(f, 16); })(tick);
    }
    tick();
    setTimeout(reveal, 6500);
  }

  if (D.body) init();
  else D.addEventListener('DOMContentLoaded', init);
})();
