/* ============================================================
   AFRICAZON LOGISTICS — Script principal (site multi-pages)
   Langues : EN (défaut), FR, ES — textes dans assets/i18n.js
   ============================================================ */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const LANGS = ["en", "fr", "es"];
  const D = window.AZ_I18N || {};
  let lang = "en";
  const t = (k) => (D[k] ? D[k][LANGS.indexOf(lang)] : k);

  const WA = "212662610414";
  const MAIL = "contact@africazonlogistics.com";
  const SVC_IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7"];
  const NAV = [
    ["index.html", "nav.home", "Home"],
    ["about.html", "nav.about", "About Us"],
    ["services.html", "nav.services", "Services"],
    ["network.html", "nav.network", "Our Network"],
    ["contact.html", "nav.contact", "Contact"]
  ];
  const IMG = {
    truck: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80",
    express: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80",
    ocean: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=80",
    air: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
    customs: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
    warehouse: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80",
    consulting: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80"
  };

  document.body.classList.add("loaded");

  /* ---------- 1. Logo, en-tête, pied de page et fenêtre de devis ---------- */
  const LOGO_SVG = `<span class="logo__badge" aria-hidden="true"><svg class="logo__svg" viewBox="0 0 120 120" focusable="false">
    <g transform="translate(13 12) scale(.88)"><path d="M18 6C22 3 31 2 40 4C46 7 49 11 52 14C56 11 61 10 67 13L73 16C76 22 83 34 87 42L98 44C96 48 95 52 93 55C91 58 89 60 88 62C86 65 84 67 82 69C82 74 83 77 82 81C80 84 78 86 77 90C75 94 74 98 72 102C71 105 70 107 69 109C65 112 60 115 54 116C51 115 50 112 48 108C47 103 46 99 46 96C45 92 44 89 43 86C43 82 43 78 43 74C42 71 40 66 39 62C38 59 38 56 39 55C36 54 31 54 27 54C24 54 22 54 20 54C18 53.5 16 53 14.5 52C11 50 9 49 7.5 47.5C5 44 3.5 41 2 38C1.5 35 2.5 32 3.5 30C5 28 6.5 26.5 7.5 24C9.5 20 11 17 12.5 15C14 11 16 8 18 6Z" fill="#0F1B3D"/><ellipse cx="96" cy="90" rx="2.6" ry="6.4" transform="rotate(-20 96 90)" fill="#0F1B3D"/></g>
    <path d="M28 110C8 98 2 66 12 42C22 16 50 4 78 8C86 9 93 11 99 10" fill="none" stroke="#E8A900" stroke-width="6" stroke-linecap="round"/>
    <path d="M112 4L101.7 15.2L96.7 4.2Z" fill="#E8A900"/></svg></span>`;
  const LOGO = `<a href="index.html" class="logo" aria-label="AFRICAZON LOGISTICS">${LOGO_SVG}<span class="logo__text"><strong>AFRICAZON</strong><em>LOGISTICS</em></span></a>`;

  const headerHost = $("#site-header");
  if (headerHost) headerHost.innerHTML = `
<header class="header" id="header">
  <div class="container header__in">
    ${LOGO}
    <nav class="nav" data-aria="ui.mainNav">
      ${NAV.map((n) => `<a href="${n[0]}" data-t="${n[1]}">${n[2]}</a>`).join("")}
    </nav>
    <div class="lang" role="group" data-aria="ui.lang">
      <button type="button" data-lang="en" aria-label="English">EN</button>
      <button type="button" data-lang="fr" aria-label="Français">FR</button>
      <button type="button" data-lang="es" aria-label="Español">ES</button>
    </div>
    <button class="btn btn--gold header__cta" data-quote data-t="cta.quote">Request a Quote</button>
    <button class="burger" aria-controls="drawer" aria-expanded="false" data-aria="ui.menu"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="drawer-overlay"></div>
<aside class="drawer" id="drawer" data-aria="ui.mobileMenu">
  ${NAV.map((n) => `<a class="dlink" href="${n[0]}" data-t="${n[1]}">${n[2]}</a>`).join("")}
  <div class="drawer__contact">
    <a href="https://wa.me/${WA}">+212 662 610 414</a>
    <a href="mailto:${MAIL}">${MAIL}</a>
    <span data-t="contact.city">Tangier, Morocco</span>
  </div>
</aside>`;

  const footerHost = $("#site-footer");
  if (footerHost) footerHost.innerHTML = `
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        ${LOGO}
        <p style="margin-top:16px" data-t="f.about">Morocco-based international logistics and freight forwarding company, connecting Africa, Europe and global markets.</p>
      </div>
      <div>
        <h4 data-t="f.nav">Navigation</h4>
        <ul>${NAV.map((n) => `<li><a href="${n[0]}" data-t="${n[1]}">${n[2]}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4 data-t="f.services">Services</h4>
        <ul>${SVC_IDS.map((id) => `<li><a href="services.html#${id}" data-t="${id}.title">—</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4 data-t="f.contact">Contact</h4>
        <ul>
          <li data-t="contact.addr">Immeuble Warda N3, Ave Abi Lhassan Chadili, Tangier, Morocco</li>
          <li><a href="https://wa.me/${WA}">+212 662 610 414</a></li>
          <li><a href="mailto:${MAIL}">${MAIL}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© <span class="year"></span> AFRICAZON LOGISTICS — <span data-t="f.rights">All rights reserved.</span></span>
      <span>RC 151099 Tanger • ICE 003527860000034</span>
    </div>
  </div>
</footer>

<a class="wa-float" href="https://wa.me/${WA}" target="_blank" rel="noopener" data-aria="ui.wa">
  <svg viewBox="0 0 24 24" width="27" height="27" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>
<button class="to-top" data-aria="ui.top">↑</button>
<div class="progress" aria-hidden="true"></div>

<dialog class="modal" id="quote-modal" aria-labelledby="quote-heading">
  <div class="modal__box">
    <div class="quote-head">
      <h2 id="quote-heading" data-t="q.title">Request a Freight Quote</h2>
      <button type="button" class="modal__close" data-close data-aria="ui.close">✕</button>
    </div>
    <div class="quote-slot" id="modal-quote"></div>
  </div>
</dialog>`;

  /* ---------- 2. Formulaire de devis (utilisé dans le modal et sur Contact) ---------- */
  // Interior length, width and height (m), payload and EUR pallet capacity.
  const vehicles = [
    ["T1", 1.8, 1.2, 1.2, "800 kg", "1"],
    ["T2", 3, 1.4, 1.8, "1.2 t", "2–3"],
    ["T3", 4.2, 2.1, 2.1, "1.5 t", "6–8"],
    ["T4", 6.2, 2.3, 2.1, "4 t", "10–12"],
    ["T5", 7.5, 2.45, 2.5, "10 t", "12–14"],
    ["S/R", 13.7, 2.4, 2.7, "24 t", "33"],
    ["S/R Mega", 13.7, 2.4, 3, "24 t", "34"]
  ];
  function updateEquipment(select) {
    const local = value => lang === "en" ? String(value) : String(value).replace(".", ",");
    const units = {en:["pallet","pallets"],fr:["palette","palettes"],es:["palé","palés"]}[lang];
    const details = select.closest(".field").querySelector(".equipment-spec");
    details.hidden = true;
    details.textContent = "";
    for (const option of select.querySelectorAll("[data-vehicle]")) {
      const [code, length, width, height, payload, count] = vehicles[option.dataset.vehicle];
      const capacity = count + " " + units[count === "1" ? 0 : 1] + " EUR";
      const dimensions = [length,width,height].map(local).join(" × ") + " m";
      option.textContent = code + " · " + local(payload) + " · " + capacity;
      if (option.selected) {
        details.textContent = ({en:"L × W × H",fr:"L × l × H",es:"Largo × ancho × alto"})[lang] + " · " + dimensions;
        details.hidden = false;
      }
    }
  }
  const QFORM = `
<form class="form qform" novalidate>
  <input name="website" type="text" hidden tabindex="-1" autocomplete="off" aria-hidden="true">
  <h2 class="qform__title" data-t="q.title">Request a Freight Quote</h2>
  <p class="qform__sub" data-t="q.sub">Tell us about your shipment.</p>
  <div class="field">
    <label><span data-t="q.service">Transport service</span>
      <select name="service" data-label="q.service" required>
        <option value="" data-t="q.sel">Select a service</option>
        ${SVC_IDS.map((id) => `<option data-t="${id}.title">—</option>`).join("")}
      </select>
    </label>
  </div>
  <div class="form__row">
    <div class="field"><label><span data-t="q.origin">Origin</span><input type="text" name="origin" data-label="q.origin" data-val="contact.city" value="Tangier, Morocco" data-ph="q.originPh" required></label></div>
    <div class="field"><label><span data-t="q.dest">Destination</span><input type="text" name="destination" data-label="q.dest" data-ph="q.destPh" required></label></div>
  </div>
  <div class="form__row">
    <div class="field"><label><span data-t="q.equip">Equipment</span>
      <select name="equipment" data-label="q.equip">
        <option value="" data-t="q.equipSel">Select equipment</option>
        ${vehicles.map(([code], i) => `<option value="${code}" data-vehicle="${i}">${code}</option>`).join("")}
        <option data-t="q.e1">Express Van 3.5T</option>
        <option data-t="q.e2">Light Truck 7.5T</option>
        <option data-t="q.e3">Semi-Trailer</option>
        <option data-t="q.e4">20' Container</option>
        <option data-t="q.e5">40' Container</option>
        <option data-t="q.e6">Other / To be advised</option>
      </select>
    </label><small class="equipment-spec" aria-live="polite" style="color:#ffcf47;line-height:1.5" hidden></small></div>
    <div class="field"><label><span data-t="q.date">Loading date</span><input type="date" name="date" data-label="q.date"></label></div>
  </div>
  <div class="form__row">
    <div class="field"><label><span data-t="q.weight">Gross weight (kg)</span><input type="number" name="weight" min="0" data-label="q.weight" placeholder="kg"></label></div>
    <div class="field"><label><span data-t="q.pallets">Number of pallets</span><input type="number" name="pallets" min="0" data-label="q.pallets"></label></div>
  </div>
  <div class="form__row">
    <div class="field"><label><span data-t="q.company">Company name</span><input type="text" name="company" data-label="q.company"></label></div>
    <div class="field"><label><span data-t="q.email">Business email</span><input type="email" name="email" data-label="q.email" required></label></div>
  </div>
  <div class="field"><label><span data-t="q.extra">Additional requirements</span><textarea name="extra" data-label="q.extra" data-ph="q.extraPh" placeholder="Dimensions, customs, transit time, special requirements..."></textarea></label></div>
  <div class="qbtns">
    <button type="button" class="btn btn--gold" data-qact="copy" data-t="q.copy">Copy Quote Request</button>
    <button type="button" class="btn btn--ghost" data-qact="wa" data-t="q.wa">Send via WhatsApp</button>
    <button type="button" class="btn btn--ghost" data-qact="mail" data-t="q.mail">Send by E-mail</button>
  </div>
  <p class="form-ok qstatus" hidden></p>
</form>`;
  $$(".quote-slot").forEach((el) => { el.innerHTML = QFORM; if (el.id === "modal-quote") el.querySelector(".qform__title").remove(); });

  /* ---------- 3. Services (cartes avec images) ---------- */
  const SERVICES = [
    { id: "s1", img: IMG.truck, n: 6 },
    { id: "s2", img: IMG.express, n: 6 },
    { id: "s3", img: IMG.ocean, n: 6 },
    { id: "s4", img: IMG.air, n: 6 },
    { id: "s5", img: IMG.customs, n: 6 },
    { id: "s6", img: IMG.warehouse, n: 6 },
    { id: "s7", img: IMG.consulting, n: 8 }
  ];
  const bullets = (id, n) => Array.from({ length: n }, (_, i) => `<li data-t="${id}.b${i + 1}">—</li>`).join("");

  const svcHost = $("#svc-list");
  if (svcHost) svcHost.innerHTML = SERVICES.map((s, i) => `
    <article class="svc-card" id="${s.id}" data-reveal>
      <div class="svc-card__img"><img src="${s.img}" alt="" data-ta="${s.id}.title" loading="lazy"></div>
      <div class="svc-card__body">
        <span class="svc-card__num">0${i + 1}</span>
        <h3 data-t="${s.id}.title">—</h3>
        <p data-t="${s.id}.desc">—</p>
        <ul>${bullets(s.id, s.n)}</ul>
      </div>
    </article>`).join("");

  /* ---------- 4. Aperçu des solutions (accueil) ---------- */
  const SOL_IDS = ["s1", "s2", "s3", "s4", "s6", "s7"];
  const solHost = $("#sol-preview");
  if (solHost) solHost.innerHTML = SOL_IDS.map((id) => {
    const s = SERVICES.find((x) => x.id === id);
    return `<a class="sol" href="services.html#${id}" data-tilt>
      <div class="sol__img"><img src="${s.img}" alt="" data-ta="${id}.title" loading="lazy"></div>
      <div class="sol__body"><h3 data-t="${id}.title">—</h3><p data-t="${id}.desc">—</p></div>
    </a>`;
  }).join("");

  /* ---------- 5. Tableau des corridors (réseau) ---------- */
  const corrHost = $("#corr");
  if (corrHost) corrHost.innerHTML = `
    <table class="corr-table">
      <thead><tr><th data-t="net.th1">Logistics Corridor</th><th data-t="net.th2">Transport Solutions</th></tr></thead>
      <tbody>${Array.from({ length: 12 }, (_, i) => `<tr><td data-t="c${i + 1}.name">—</td><td data-t="c${i + 1}.sol">—</td></tr>`).join("")}</tbody>
    </table>`;

  /* ---------- 6. Langues ---------- */
  const equipmentFields = $$('.qform select[name="equipment"]');
  equipmentFields.forEach(select => select.addEventListener("change", () => updateEquipment(select)));
  const pageKey = document.documentElement.dataset.pageKey;
  const frenchPage = pageKey && document.documentElement.lang === 'fr';
  const originalTitle = document.title;
  function applyLang(code) {
    lang = LANGS.includes(code) ? code : "en";
    document.documentElement.lang = lang;
    if (pageKey) {
      $$('a[href]').forEach(a => {
        const href = a.getAttribute('href');
        if (/^(fr-)?(index|about|services|network|contact)\.html([?#]|$)/.test(href))
          a.setAttribute('href', (lang === 'fr' ? 'fr-' : '') + href.replace(/^fr-/, ''));
      });
      if (frenchPage) document.title = lang === 'fr' ? originalTitle : t('meta.' + (pageKey === 'index' ? 'home' : pageKey));
    }
    equipmentFields.forEach(updateEquipment);
    $$("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
    $$("[data-ta]").forEach((el) => { el.setAttribute("alt", t(el.dataset.ta)); });
    $$("[data-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.aria)); });
    $$("[data-ph]").forEach((el) => { el.setAttribute("placeholder", t(el.dataset.ph)); });
    $$("[data-val]").forEach((el) => { el.value = t(el.dataset.val); });
    $$(".lang button").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    try { localStorage.setItem("az-lang", lang); } catch (e) { /* stockage indisponible */ }
  }
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    applyLang(b.dataset.lang);
    if(pageKey && /^https?:$/.test(location.protocol)){
      const path=lang==='fr' ? 'fr-'+pageKey+'.html' : pageKey==='index' ? './' : pageKey+'.html';
      history.replaceState(history.state,'',path+location.search+location.hash);
    }
  }));
  let saved = "en";
  try { saved = localStorage.getItem("az-lang") || "en"; } catch (e) { /* ignore */ }
  applyLang(frenchPage ? 'fr' : pageKey && saved === 'fr' ? 'en' : saved);

  /* ---------- 7. Lien de navigation actif ---------- */
  const page = pageKey ? (lang === "fr" ? "fr-" : "") + pageKey + ".html" : (location.pathname.split("/").pop() || "index.html").toLowerCase();
  $$(".nav a, .drawer .dlink").forEach((a) => {
    if (a.getAttribute("href").toLowerCase() === (page.includes(".") ? page : page + ".html")) a.classList.add("active");
  });

  /* ---------- 8. Menu mobile ---------- */
  const burger = $(".burger"), drawer = $("#drawer"), overlay = $(".drawer-overlay");
  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("open", open);
    if (overlay) overlay.classList.toggle("show", open);
    if (burger) { burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); }
    document.body.style.overflow = open ? "hidden" : "";
  };
  if (burger) burger.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
  if (overlay) overlay.addEventListener("click", () => setDrawer(false));
  $$(".drawer .dlink").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  /* ---------- 9. Barre de progression, en-tête, retour en haut ---------- */
  const progress = $(".progress"), header = $("#header"), toTop = $(".to-top");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    if (header) header.classList.toggle("scrolled", h.scrollTop > 28);
    if (toTop) toTop.classList.toggle("show", h.scrollTop > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

  /* ---------- 10. Révélation au défilement ---------- */
  const revealNodes = $$("[data-reveal], .stagger");
  $$(".stagger").forEach((g) => Array.from(g.children).forEach((c, i) => c.style.setProperty("--i", i)));
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealNodes.forEach((el) => io.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add("in"));
  }

  /* ---------- 11. Compteurs animés ---------- */
  const counters = $$("[data-count]");
  const runCounter = (el) => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    if (reduce) { el.textContent = target + suffix; return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 1700);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (counters.length) {
    if ("IntersectionObserver" in window) {
      const cio = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { runCounter(en.target); cio.unobserve(en.target); } });
      }, { threshold: 0.5 });
      counters.forEach((el) => cio.observe(el));
    } else counters.forEach(runCounter);
  }

  /* ---------- 12. Effet 3D sur les cartes solutions ---------- */
  if (fine && !reduce) {
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        const rx = (y / r.height - 0.5) * -6;
        const ry = (x / r.width - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  /* ---------- 13. Fenêtre de devis (modal) ---------- */
  const modal = $("#quote-modal");
  const openModal = () => {
    if (!modal || modal.open) return;
    setDrawer(false);
    modal.showModal();
    document.body.classList.add("modal-open");
    modal.querySelector("#modal-quote").scrollTop = 0;
  };
  modal?.addEventListener("close", () => document.body.classList.remove("modal-open"));
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-quote]")) {
      e.preventDefault();
      openModal();
    } else if (modal?.open && (e.target === modal || e.target.closest("[data-close]"))) {
      modal.close();
    }
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal?.open) setDrawer(false);
  });

  /* ---------- 14. Formulaire de devis : copie, WhatsApp, e-mail ---------- */
  const quoteSummary = (form) => {
    const lines = [];
    form.querySelectorAll("[data-label]").forEach((el) => {
      let v = (el.value || "").trim();
      if (el.tagName === "SELECT") v = el.value ? ((el.selectedOptions[0] && el.selectedOptions[0].textContent) || "").trim() : "";
      if (v) lines.push(t(el.dataset.label) + ": " + v);
    });
    return t("q.summaryTitle") + "\n" + "-".repeat(40) + "\n" + lines.join("\n");
  };
  const showStatus = (form, msg) => {
    const st = form.querySelector(".qstatus");
    if (!st) return;
    st.textContent = msg;
    st.hidden = false;
    clearTimeout(st._t);
    st._t = setTimeout(() => { st.hidden = true; }, 6000);
  };
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (err) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.append(ta); ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch (e2) { return false; }
    }
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qact]");
    if (!btn) return;
    const form = btn.closest(".qform");
    if (!form) return;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const text = quoteSummary(form);
    const act = btn.dataset.qact;
    if (act === "copy") {
      copyText(text).then((ok) => showStatus(form, t(ok ? "q.copied" : "q.err")));
    } else if (act === "wa") {
      document.dispatchEvent(new Event('az:wa-quote'));
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    } else if (act === "mail") {
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent(t("q.title") + " — AFRICAZON LOGISTICS")}&body=${encodeURIComponent(text)}`;
    }
  });
  document.addEventListener("submit", (e) => {
    if (!e.target.classList.contains("qform")) return;
    e.preventDefault();
    const b = e.target.querySelector('[data-qact="copy"]');
    if (b) b.click();
  });

  /* ---------- 15. Année dynamique ---------- */
  $$(".year").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();

/* ============================================================
   LOGO OFFICIEL — remplace le SVG si assets/img/logo.png existe
   ============================================================ */
(function () {
  "use strict";

  var SRC = "assets/img/logo.png";
  var FULL_LOCKUP = false; // true si le PNG contient déjà "AFRICAZON LOGISTICS"

  var probe = new Image();

  function apply() {
    var badges = document.querySelectorAll(".logo__badge");
    if (!badges.length) return false;

    badges.forEach(function (b) {
      b.classList.add("logo__badge--img");
      b.innerHTML = '<img src="' + SRC + '" alt="" decoding="async">';

      if (FULL_LOCKUP && b.parentElement) {
        Array.prototype.forEach.call(b.parentElement.children, function (c) {
          if (c !== b) c.style.display = "none";
        });
      }
    });
    return true;
  }

  probe.onload = function () {
    if (apply()) return;
    var tries = 0;
    var timer = setInterval(function () {
      if (apply() || ++tries > 40) clearInterval(timer);
    }, 100);
  };
  probe.src = SRC;
})();
