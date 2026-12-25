/* AFRICAZON — section performance : FX upgrade. v2 */
(function () {
  'use strict';
  var D = document, W = window;
  if (W.__stFx) return;
  W.__stFx = true;
  function log() { if (W.console) console.log.apply(console, ['[stfx v2]'].concat([].slice.call(arguments))); }

  function go() {
    var sec = D.querySelector('#why') || D.querySelector('.why');
    if (!sec) {
      var ss = D.querySelectorAll('section');
      for (var i = 0; i < ss.length; i++) {
        if ((ss[i].textContent || '').toLowerCase().indexOf('performance') > -1) { sec = ss[i]; break; }
      }
    }
    if (!sec || sec.getAttribute('data-stfx')) return;
    var deck = sec.querySelector('.st-deck');
    if (!deck) {
      var all = sec.querySelectorAll('*');
      for (var k = 0; k < all.length && !deck; k++) {
        var el = all[k], n = el.children.length;
        if (n < 2 || n > 5) continue;
        for (var j = 0; j < n; j++) {
          if ((W.getComputedStyle(el.children[j]).transform || '').indexOf('matrix3d') === 0) { deck = el; break; }
        }
      }
    }
    if (!deck) { log('deck introuvable'); return; }
    sec.setAttribute('data-stfx', '1');
    sec.classList.add('st-fx-ready');
    deck.classList.add('st-deck');

    var aura = D.createElement('span');
    aura.className = 'st-fx__aura';
    aura.setAttribute('aria-hidden', 'true');
    sec.insertBefore(aura, sec.firstChild);
    function place() {
      var sr = sec.getBoundingClientRect(), dr = deck.getBoundingClientRect();
      aura.style.left = (dr.left - sr.left + dr.width / 2) + 'px';
      aura.style.top = (dr.top - sr.top + dr.height / 2) + 'px';
    }
    place();
    W.addEventListener('resize', place, { passive: true });

    var dust = D.createElement('div');
    dust.className = 'st-fx__dust';
    dust.setAttribute('aria-hidden', 'true');
    for (var m = 0; m < 14; m++) {
      var s = D.createElement('i');
      s.style.left = (Math.random() * 100).toFixed(1) + '%';
      s.style.top = (18 + Math.random() * 72).toFixed(1) + '%';
      s.style.animationDelay = (-Math.random() * 11).toFixed(2) + 's';
      s.style.animationDuration = (10 + Math.random() * 8).toFixed(2) + 's';
      var sz = (2 + Math.random() * 2.4).toFixed(1) + 'px';
      s.style.width = sz; s.style.height = sz;
      dust.appendChild(s);
    }
    sec.insertBefore(dust, sec.firstChild);

    var cards = [].slice.call(deck.children);
    cards.forEach(function (c) {
      c.classList.add('st-card');
      var names = ['st-glare', 'st-glow', 'st-shine'];
      for (var q = 0; q < names.length; q++) {
        var sp = D.createElement('span');
        sp.className = names[q];
        sp.setAttribute('aria-hidden', 'true');
        c.appendChild(sp);
      }
    });

    function front() {
      var best = null, bz = -1e9;
      for (var r = 0; r < cards.length; r++) {
        var t = W.getComputedStyle(cards[r]).transform || '';
        var z = -1e9;
        if (t.indexOf('matrix3d') === 0) {
          z = parseFloat(t.slice(9, -1).split(',')[14]) || 0;
        }
        if (z > bz) { bz = z; best = cards[r]; }
      }
      for (var r2 = 0; r2 < cards.length; r2++) {
        cards[r2].classList.toggle('st-front', cards[r2] === best);
      }
    }
    front();
    setInterval(front, 800);

    var mq = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : null;
    if (mq && mq.matches) { log('reduced | cartes=' + cards.length); return; }

    sec.addEventListener('pointermove', function (e) {
      var r = sec.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var fx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var fy = ((e.clientY - r.top) / r.height - 0.5) * 2;
      sec.style.setProperty('--stx', fx.toFixed(3));
      sec.style.setProperty('--sty', fy.toFixed(3));
    }, { passive: true });
    sec.addEventListener('pointerleave', function () {
      sec.style.setProperty('--stx', '0');
      sec.style.setProperty('--sty', '0');
    }, { passive: true });

    log('ok | cartes=' + cards.length);
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go);
  else go();
  setTimeout(go, 400);
})();
