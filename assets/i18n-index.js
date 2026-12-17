/* ============================================================
   AFRICAZON — Home v3 : clés `ix.*` (EN / FR / RO)
   Doit être chargé APRÈS i18n.js et AVANT site.js.
   ============================================================ */
(function (root) {
  "use strict";
  const M = root.AZ_I18N || (root.AZ_I18N = {});
  const add = (k, en, fr, ro) => {
    if (!M[k]) M[k] = [en, fr, ro];
  };

  /* --- HERO --- */
  add("ix.eyebrow", "Tangier · Morocco", "Tanger · Maroc", "Tanger · Maroc");
  add("ix.h1a", "Connecting Africa", "Connecter l'Afrique", "Conectăm Africa");
  add("ix.h1b", "to the World.", "au monde.", "cu restul lumii.");
  add("ix.slogan",
    "Reliable transport. Intelligent logistics. Global reach.",
    "Transport fiable. Logistique intelligente. Portée mondiale.",
    "Transport fiabil. Logistică inteligentă. Acoperire globală.");
  add("ix.badgeSub", "Years · Tangier HQ", "Ans · siège Tanger", "Ani · sediu Tanger");

  /* --- STATS LABELS --- */
  add("ix.s1l", "Years of experience", "Ans d'expérience", "Ani de experiență");
  add("ix.s2l", "Logistics corridors", "Corridors logistiques", "Coridoare logistice");
  add("ix.s3l", "Integrated services", "Services intégrés", "Servicii integrate");
  add("ix.s4l", "Service families", "Familles de services", "Familii de servicii");

  /* --- CTA / LIENS --- */
  add("ix.quote", "Request a Quote", "Demander un devis", "Solicită o ofertă");
  add("ix.services", "Explore Our Services", "Explorer nos services", "Descoperă serviciile");
  add("ix.wa", "Chat on WhatsApp", "Discuter sur WhatsApp", "Scrie-ne pe WhatsApp");

  /* --- WHY AFRICAZON --- */
  add("ix.whyEyebrow", "Why AFRICAZON", "Pourquoi AFRICAZON", "De ce AFRICAZON");
  add("ix.whyTitle",
    "Built for performance. Rooted in Tangier.",
    "Conçus pour la performance. Ancrés à Tanger.",
    "Construiți pentru performanță. Ancoreați în Tanger.");
  add("ix.whyLead",
    "Two decades of leadership in international freight forwarding, delivered by a local team and a global corridor network.",
    "Deux décennies d'expérience en transit international, portées par une équipe locale et un réseau mondial de corridors.",
    "Două decenii de experiență în expediții internaționale, susținute de o echipă locală și o rețea globală de coridoare.");
  add("ix.why1t", "20+ years of experience", "20+ ans d'expérience", "Peste 20 de ani de experiență");
  add("ix.why1d",
    "Leadership across road, ocean, air and supply-chain operations on three continents.",
    "Expérience de direction en route, maritime, aérien et supply chain sur trois continents.",
    "Experiență de leadership în rutier, maritim, aerian și supply chain pe trei continente.");
  add("ix.why2t", "12 logistics corridors", "12 corridors logistiques", "12 coridoare logistice");
  add("ix.why2d",
    "Direct coverage from Europe to Africa, the Middle East, Asia and the Americas.",
    "Couverture directe de l'Europe vers l'Afrique, le Moyen-Orient, l'Asie et les Amériques.",
    "Acoperire directă din Europa către Africa, Orientul Mijlociu, Asia și Americile.");
  add("ix.why3t", "7 integrated services", "7 services intégrés", "7 servicii integrate");
  add("ix.why3d",
    "Road, express, ocean, air, customs, warehousing and consulting — under one roof.",
    "Route, express, maritime, aérien, douane, entreposage et conseil — sous un même toit.",
    "Rutier, express, maritim, aerian, vamal, depozitare și consultanță — sub același acoperiș.");
  add("ix.why4t", "Local expertise, global reach", "Expertise locale, portée mondiale", "Expertiză locală, acoperire globală");
  add("ix.why4d",
    "Tangier-based team, international network — seamless door-to-door execution.",
    "Équipe basée à Tanger, réseau international — exécution porte-à-porte sans faille.",
    "Echipă din Tanger, rețea internațională — execuție door-to-door fără cusur.");

  /* --- SOLUTIONS --- */
  add("ix.solEyebrow",
    "Transport · Freight forwarding · Consulting",
    "Transport · Transit · Conseil",
    "Transport · Expediere · Consultanță");
  add("ix.solTitle", "Our Logistics Solutions", "Nos solutions logistiques", "Soluțiile noastre logistice");
  add("ix.solLead",
    "Six integrated solutions designed around your supply chain — from factory floor to final delivery.",
    "Six solutions intégrées autour de votre supply chain — de l'usine à la livraison finale.",
    "Șase soluții integrate, construite în jurul lanțului dvs. de aprovizionare — de la fabrică până la livrarea finală.");

  add("ix.sol1t", "Road Freight", "Fret routier", "Transport rutier");
  add("ix.sol1d",
    "FTL, LTL, groupage and mega trailers across Europe and Africa.",
    "FTL, LTL, groupage et méga-remorques à travers l'Europe et l'Afrique.",
    "FTL, LTL, groupage și mega-remorci în Europa și Africa.");

  add("ix.sol2t", "Express & Time-Critical Transport", "Transport express et urgent", "Transport express și urgent");
  add("ix.sol2d",
    "Express vans, automotive emergency and door-to-door delivery.",
    "Fourgons express, urgences automobile et livraison porte-à-porte.",
    "Furgonete express, urgențe auto și livrare ușă-în-ușă.");

  add("ix.sol3t", "Ocean Freight", "Fret maritime", "Transport maritim");
  add("ix.sol3d",
    "FCL, LCL and multimodal solutions through major ports.",
    "FCL, LCL et solutions multimodales via les principaux ports.",
    "FCL, LCL și soluții multimodale prin porturile majore.");

  add("ix.sol4t", "Air Freight", "Fret aérien", "Transport aerian");
  add("ix.sol4d",
    "Priority and economy options, consolidation and airport handling.",
    "Options prioritaires et économiques, consolidation et manutention aéroportuaire.",
    "Opțiuni prioritare și economice, consolidare și manipulare aeroportuară.");

  add("ix.sol5t", "Customs & Trade Compliance", "Douane et conformité commerciale", "Vamă și conformitate comercială");
  add("ix.sol5d",
    "T1/T2, certificates of origin and customs optimization.",
    "T1/T2, certificats d'origine et optimisation douanière.",
    "T1/T2, certificate de origine și optimizare vamală.");

  add("ix.sol6t", "Warehousing & Distribution", "Entreposage et distribution", "Depozitare și distribuție");
  add("ix.sol6d",
    "Short and long-term storage, cross-docking and pick & pack.",
    "Stockage court et long terme, cross-docking et pick & pack.",
    "Depozitare pe termen scurt și lung, cross-docking și pick & pack.");

  /* --- CTA BAND --- */
  add("ix.ctaTitle", "Ready to move your freight?", "Prêt à expédier votre fret ?", "Gata să îți expediezi marfa?");
  add("ix.ctaLead",
    "Share the essentials: origin, destination, equipment and loading date. We'll come back with a tailored quote.",
    "Indiquez l'essentiel : origine, destination, équipement et date de chargement. Nous revenons avec un devis sur mesure.",
    "Spuneți-ne esențialul: origine, destinație, echipament și data încărcării. Revenim cu o ofertă personalizată.");
})(window);