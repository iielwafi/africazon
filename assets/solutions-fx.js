/* AFRICAZON — Solutions carousel : FX upgrade. v1
   Pointer parallax (lerp) + glare + glow + dust. Ne touche pas au carrousel. */
(function () {
  'use strict';
  var D = document, W = window;
  if (W.__solFx) return;
  W.__solFx = true;

  var root = D.querySelector('.solc');
  if (!root) return;
  var stage = root.querySelector('.solc__stage');
  if (!stage) return;
  var cards = [].slice.call(root.querySelectorAll('.solc__card'));
  if (!cards.length) return;

  var mqFine = W.matchMedia ? W.matchMedia('(hover: hover) and (pointer: fine)') : null;
  var mqRed = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var fine = mqFine ? mqFine.matches : false;
  var reduced = mqRed ? mqRed.matches : false;

  root.classList.add('fx-ready');

  if (!root.querySelector('.solc__aura')) {
    var aura = D.createElement('span');
    aura.className = 'solc__aura';
    aura.setAttribute('aria-hidden', 'true');
    root.insertBefore(aura, root.firstChild);
  }
  if (!root.querySelector('.solc__dust')) {
    var dust = D.createElement('div');
    dust.className = 'solc__dust';
    dust.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 14; i++) {
      var s = D.createElement('i');
      s.style.left = (Math.random() * 100).toFixed(1) + '%';
      s.style.top = (18 + Math.random() * 74).toFixed(1) + '%';
      s.style.animationDelay = (-Math.random() * 10).toFixed(2) + 's';
      s.style.animationDuration = (9 + Math.random() * 8).toFixed(2) + 's';
      var sz = (2 + Math.random() * 2.4).toFixed(1) + 'px';
      s.style.width = sz; s.style.height = sz;
      dust.appendChild(s);
    }
    root.insertBefore(dust, root.firstChild);
  }

  cards.forEach(function (c) {
    if (!c.querySelector('.solc__glare')) {
      var gl = D.createElement('span');
      gl.className = 'solc__glare';
      gl.setAttribute('aria-hidden', 'true');
      c.appendChild(gl);
    }
    if (!c.querySelector('.solc__glow')) {
      var gw = D.createElement('span');
      gw.className = 'solc__glow';
      gw.setAttribute('aria-hidden', 'true');
      c.appendChild(gw);
    }
  });

  function sync() {
    for (var k = 0; k < cards.length; k++) {
      cards[k].classList.toggle('fx-on', cards[k].classList.contains('is-active'));
    }
  }
  sync();
  if (W.MutationObserver) {
    var mo = new W.MutationObserver(sync);
    cards.forEach(function (c) { mo.observe(c, { attributes: true, attributeFilter: ['class'] }); });
  } else {
    setInterval(sync, 600);
  }

  if (!fine || reduced) return;

  var tx = 0, ty = 0, cx = 0, cy = 0, running = false;
  function loop() {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    root.style.setProperty('--fx', cx.toFixed(3));
    root.style.setProperty('--fy', cy.toFixed(3));
    if (Math.abs(tx - cx) > 0.0015 || Math.abs(ty - cy) > 0.0015) {
      W.requestAnimationFrame(loop);
    } else {
      cx = tx; cy = ty; running = false;
      root.style.setProperty('--fx', cx.toFixed(3));
      root.style.setProperty('--fy', cy.toFixed(3));
    }
  }
  function kick() { if (!running) { running = true; W.requestAnimationFrame(loop); } }
  function move(e) {
    var r = stage.getBoundingClientRect();
    if (!r.width || !r.height) return;
    tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    kick();
  }
  function leave() { tx = 0; ty = 0; kick(); }

  stage.addEventListener('pointermove', move, { passive: true });
  stage.addEventListener('pointerleave', leave, { passive: true });
  stage.addEventListener('pointercancel', leave, { passive: true });
  root.addEventListener('pointerleave', leave, { passive: true });
})();
