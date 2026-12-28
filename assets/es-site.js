/* ==========================================================================
   AFRICAZON · es-site.js
   Override espagnol du contenu partagé et des pages internes
   (nav, meta, home CTA, about, values, services, network, contact).
   Ne s'applique que si lang="es".
   ========================================================================== */
(function () {
  "use strict";

  var ES = {
    /* --- Nav --- */
    "nav.home":     "Inicio",
    "nav.services": "Servicios",
    "nav.about":    "Nosotros",
    "nav.network":  "Nuestra red",
    "nav.contact":  "Contacto",

    /* --- Meta / titles --- */
    "meta.about":    "Nosotros — AFRICAZON LOGISTICS",
    "meta.services": "Servicios — AFRICAZON LOGISTICS",
    "meta.network":  "Nuestra red — AFRICAZON LOGISTICS",
    "meta.contact":  "Contacto — AFRICAZON LOGISTICS",

    /* --- Home (blocs hors hero et Why) --- */
    "home.what":       "Qué hacemos",
    "home.st1":        "Años de experiencia",
    "home.ctaEyebrow": "Hablemos",
    "home.ctaTitle":   "¿Listo para mover su mercancía?",
    "home.ctaText":    "Cuéntenos sobre su envío y nuestro equipo le responderá con una solución a medida.",
    "cta.quote":       "Solicitar cotización",

    /* --- About --- */
    "about.pageTitle": "Nosotros",
    "about.pageLead":  "Nuestra historia, misión, visión y valores.",
    "about.eyebrow":   "Nosotros · AFRICAZON Logistics",
    "about.h2":        "Una empresa logística internacional con base en Marruecos",
    "about.p1":        "AFRICAZON LOGISTICS es una empresa marroquí de logística internacional y transitario, que ofrece soluciones integradas de transporte y cadena de suministro.",
    "about.p2":        "Con sede en Tánger, puerta estratégica entre África y Europa, AFRICAZON combina experiencia sectorial, excelencia operativa y un enfoque centrado en el cliente.",
    "about.p3":        "Gracias a más de 20 años de experiencia de liderazgo en logística industrial y gestión de la cadena de suministro, nuestra empresa comprende los retos del comercio internacional y ofrece soluciones fiables y adaptadas a cada necesidad.",
    "about.missionT":  "Nuestra misión",
    "about.mission":   "Ofrecer soluciones logísticas fiables, innovadoras y rentables que impulsen el crecimiento y el rendimiento operativo de nuestros clientes.",
    "about.visionT":   "Nuestra visión",
    "about.vision":    "Convertirnos en el socio logístico internacional de confianza que conecta África con los mercados globales.",
    "about.valuesT":   "Nuestros valores",

    /* --- Valeurs --- */
    "v1.t": "Compromiso con el cliente",
    "v1.d": "Las prioridades del cliente guían cada decisión que tomamos.",
    "v2.t": "Excelencia operativa",
    "v2.d": "Ejecución precisa y procesos eficientes en cada etapa.",
    "v3.t": "Integridad y transparencia",
    "v3.d": "Comunicación clara, compromisos honestos y trazabilidad total.",
    "v4.t": "Innovación",
    "v4.d": "Soluciones inteligentes que simplifican retos logísticos complejos.",
    "v5.t": "Fiabilidad",
    "v5.d": "Entregas que respaldamos, sea cual sea el volumen o el plazo.",
    "v6.t": "Mejora continua",
    "v6.d": "Medimos, aprendemos y mejoramos con cada envío.",

    /* --- Services --- */
    "svc.pageTitle": "Nuestros servicios",
    "svc.pageLead":  "Carretera, express, marítimo, aéreo, coordinación aduanera, almacenaje y consultoría.",
    "svc.expertise": "Nuestra experiencia en detalle",
    "svc.pillars":   "Tres pilares de experiencia",
    "svc.pillar1":   "Transporte",
    "svc.pillar2":   "Transitario",
    "svc.pillar3":   "Consultoría",
    "s1.title": "Transporte por carretera",
    "s2.title": "Transporte express y urgente",
    "s3.title": "Flete marítimo",
    "s4.title": "Flete aéreo",
    "s5.title": "Aduanas y cumplimiento comercial",
    "s6.title": "Almacenaje y distribución",
    "s7.title": "Consultoría en cadena de suministro y logística",

    /* --- Network --- */
    "net.pageTitle":  "Nuestra red",
    "net.pageLead":   "Alcance global. Experiencia local. Conectividad sin fisuras.",
    "net.p1t": "Conectando África con los mercados globales",
    "net.p1d": "Conectamos a las empresas con los mercados internacionales mediante una red integrada de soluciones de transporte por carretera, marítimo y aéreo.",
    "net.p2t": "Ubicación estratégica en Tánger",
    "net.p2d": "Desde esta puerta entre África y Europa, atendemos los principales corredores de Europa, África del Norte y Occidental, Asia y las Américas.",
    "net.p3t": "Experiencia regional, alianzas globales",
    "net.p3d": "Nuestro enfoque combina experiencia regional, hubs logísticos estratégicos y alianzas internacionales para ofrecer soluciones flexibles, fiables y competitivas.",
    "net.tableTitle": "Principales corredores logísticos",

    /* --- Contact --- */
    "contact.pageTitle": "Contacto",
    "contact.pageLead":  "Solicite una cotización, descubra nuestros servicios",
    "contact.addrT":   "Dirección",
    "contact.addr":    "Immeuble Warda N3, Ave Abi Lhassan Chadili, Tánger, Marruecos",
    "contact.emailT":  "Correo electrónico",
    "contact.phoneT":  "Teléfono / WhatsApp",
    "contact.hoursT":  "Horario de apertura",
    "contact.hours":   "Lunes: 08:00 – 19:30 · Martes – viernes: 9:00 – 18:30 · Sábado y domingo: servicio de guardia las 24 horas"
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
    if (document.title) {
      var mk = "meta." + (document.body && document.body.dataset ? (document.body.dataset.page || "") : "");
      if (ES[mk]) document.title = ES[mk];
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

  window.AZ_ES_SITE = { apply: apply, dict: ES };
})();
