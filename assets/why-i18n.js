/* =========================================================
   why-i18n.js — AFRICAZON
   Traductions section "Why" (EN / FR / ES)
   Override DOM par [data-w] — indépendant de AZ_I18N
   ========================================================= */
(function () {
  "use strict";

  var T = {
    en: {
      eyebrow: "Why AFRICAZON",
      titleA:  "Built for",
      titleB:  "performance.",
      lead:    "More than 20 years of field experience, one single contact, and a network reaching Africa, Europe and beyond.",
      t1: "Years of experience",
      d1: "International transport, customs and supply chain expertise built in the field.",
      t2: "Main corridors",
      d2: "Europe, North and West Africa, Asia and the Americas served from Tangier.",
      t3: "Logistics services",
      d3: "Road, express, sea, air, customs, warehousing and consulting — under one roof.",
      t4: "Families of expertise",
      d4: "Transport, compliance and distribution — three coordinated families of expertise."
    },

    fr: {
      eyebrow: "Pourquoi AFRICAZON",
      titleA:  "Conçu pour",
      titleB:  "la performance.",
      lead:    "Plus de 20 ans d'expérience terrain, un interlocuteur unique et un réseau qui relie l'Afrique, l'Europe et au-delà.",
      t1: "Ans d'expérience",
      d1: "Transport international, douane et chaîne d'approvisionnement : une expertise acquise sur le terrain.",
      t2: "Principaux corridors",
      d2: "Europe, Afrique du Nord et de l'Ouest, Asie et Amériques desservies depuis Tanger.",
      t3: "Services logistiques",
      d3: "Route, express, maritime, aérien, douane, entreposage et conseil — sous un même toit.",
      t4: "Familles d'expertise",
      d4: "Transport, conformité et distribution — trois familles d'expertise coordonnées."
    },

    es: {
      eyebrow: "Por qué AFRICAZON",
      titleA:  "Diseñado para",
      titleB:  "el rendimiento.",
      lead:    "Más de 20 años de experiencia sobre el terreno, un único contacto y una red que conecta África, Europa y más allá.",
      t1: "Años de experiencia",
      d1: "Transporte internacional, aduanas y cadena de suministro: experiencia adquirida sobre el terreno.",
      t2: "Principales corredores",
      d2: "Europa, Norte y Oeste de África, Asia y las Américas atendidos desde Tánger.",
      t3: "Servicios logísticos",
      d3: "Carretera, express, marítimo, aéreo, aduanas, almacenaje y consultoría: todo bajo un mismo techo.",
      t4: "Familias de especialidad",
      d4: "Transporte, cumplimiento y distribución: tres familias de especialidad coordinadas."
    }
  };

  function currentLang() {
    var l = (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase();
    if (T[l]) return l;
    try {
      l = (localStorage.getItem("az-lang") || localStorage.getItem("az_lang") || "en").slice(0, 2).toLowerCase();
    } catch (e) { l = "en"; }
    return T[l] ? l : "en";
  }

  function apply() {
    var sec = document.getElementById("why");
    if (!sec) return;
    var d = T[currentLang()];
    var els = sec.querySelectorAll("[data-w]");
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-w");
      if (!Object.prototype.hasOwnProperty.call(d, k)) continue;
      if (els[i].textContent === d[k]) continue;
      els[i].textContent = d[k];
    }
  }

  var timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(apply, 60); }

  apply();
  requestAnimationFrame(apply);
  setTimeout(apply, 300);

  new MutationObserver(schedule).observe(document.documentElement, {
    attributes: true, attributeFilter: ["lang"]
  });

  var sec0 = document.getElementById("why");
  if (sec0) {
    new MutationObserver(schedule).observe(sec0, {
      childList: true, subtree: true, characterData: true
    });
  }

  ["az:langchange", "az:language", "azlangchange"].forEach(function (ev) {
    window.addEventListener(ev, schedule);
  });

  window.AZ_WHY_I18N = { apply: apply, dict: T };
})();