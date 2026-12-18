/* ==========================================================================
   AFRICAZON · es-index.js
   Override espagnol du contenu de index.html (hero, solutions, CTA).
   Ne s'applique que si lang="es".
   ========================================================================== */
(function () {
  "use strict";

  var ES = {
    /* --- Hero --- */
    "ix.eyebrow":   "Tánger · Marruecos",
    "ix.h1a":       "Conectando África",
    "ix.h1b":       "con el Mundo.",
    "ix.slogan":    "Transporte fiable. Logística inteligente. Alcance global.",
    "ix.services":  "Descubra nuestros servicios",
    "ix.quote":     "Solicitar cotización",

    /* --- Solutions --- */
    "ix.solEyebrow": "Transporte · Transitario · Consultoría",
    "ix.solTitle":   "Nuestras soluciones logísticas",
    "ix.solLead":    "Seis soluciones integradas diseñadas en torno a su cadena de suministro: desde la fábrica hasta la entrega final.",
    "ix.sol1t": "Transporte por carretera",
    "ix.sol1d": "FTL, LTL, grupaje y mega semirremolques por Europa y África.",
    "ix.sol2t": "Transporte express y urgente",
    "ix.sol2d": "Furgonetas express, urgencias del sector automotriz y entrega puerta a puerta.",
    "ix.sol3t": "Flete marítimo",
    "ix.sol3d": "Soluciones FCL, LCL y multimodales a través de los principales puertos.",
    "ix.sol4t": "Flete aéreo",
    "ix.sol4d": "Opciones priority y economy, consolidación y manipulación aeroportuaria.",
    "ix.sol5t": "Aduanas y cumplimiento comercial",
    "ix.sol5d": "T1/T2, certificados de origen y optimización aduanera.",
    "ix.sol6t": "Almacenaje y distribución",
    "ix.sol6d": "Almacenaje a corto y largo plazo, cross-docking y pick & pack.",

    /* --- CTA --- */
    "ix.ctaTitle": "¿Listo para mover su carga?",
    "ix.ctaLead":  "Comparta lo esencial: origen, destino, equipo y fecha de carga. Le responderemos con una cotización a medida.",
    "ix.wa":       "WhatsApp"
  };

  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase();
    if (l) return l;
    try {
      return (localStorage.getItem("az-lang") || localStorage.getItem("az_lang") || "en").slice(0, 2).toLowerCase();
    } catch (e) { return "en"; }
  }

  function setText(el, val) {
    if (!el) return;
    if (el.children.length === 0) { el.textContent = val; return; }
    for (var i = 0; i < el.childNodes.length; i++) {
      var c = el.childNodes[i];
      if (c.nodeType === 3 && c.nodeValue && c.nodeValue.trim()) { c.nodeValue = val; return; }
    }
    var k = el.firstElementChild;
    if (k && k.children.length === 0) k.textContent = val;
  }

  function apply() {
    if (lang() !== "es") return;
    var els = document.querySelectorAll("[data-t]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var val = ES[el.getAttribute("data-t")];
      if (!val) continue;
      if (el.textContent.trim() === val) continue;
      setText(el, val);
    }
  }

  var raf = 0;
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; apply(); });
  }

  function boot() {
    apply();
    new MutationObserver(schedule).observe(document.documentElement, {
      attributes: true, attributeFilter: ["lang"]
    });
    if (document.body) {
      new MutationObserver(schedule).observe(document.body, {
        childList: true, subtree: true, characterData: true
      });
    }
    ["az:langchange", "az:language", "azlangchange"].forEach(function (ev) {
      window.addEventListener(ev, schedule);
    });
    window.addEventListener("load", schedule);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else { boot(); }

  window.AZ_ES_INDEX = { apply: apply, dict: ES };
})();
