/* pages.js — reveal au scroll + demande de devis (envoi réel via FormSubmit) */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var MAIL_TO   = "contact@africazonlogistics.com";
  var WA_NUMBER = "212662610414";
  var ENDPOINT  = "https://formsubmit.co/ajax/" + MAIL_TO;

  /* ---------- 1. Apparition progressive ---------- */
  function reveal() {
    var els = document.querySelectorAll(
      ".pg-card, .pg-cta, .pg-tablewrap, .pg-form, .pg-info, .pg-map"
    );
    if (!els.length) return;

    if (reduce || !("IntersectionObserver" in window)) return;

    els.forEach(function (el, i) { el.dataset.pgI = i % 4; });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.transitionDelay = (Number(e.target.dataset.pgI) * 70) + "ms";
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: .10, rootMargin: "0px 0px -6% 0px" });

    els.forEach(function (el) {
      el.classList.add("pg-reveal");
      io.observe(el);
    });

    setTimeout(function () {
      els.forEach(function (el) { el.classList.add("is-in"); });
    }, 2000);
  }

  /* ---------- 2. Devis : helpers ---------- */
  function val(id) {
    var el = document.getElementById(id);
    return el ? (el.value || "").trim() : "";
  }

  function langIndex() {
    var l = (document.documentElement.lang || "en").toLowerCase();
    if (l.indexOf("fr") === 0) return 1;
    if (l.indexOf("ro") === 0) return 2;
    return 0;
  }

  function buildQuote() {
    var out = ["AFRICAZON LOGISTICS — Demande de devis", ""];
    document.querySelectorAll("#az-quote label[for]").forEach(function (lbl) {
      var f = document.getElementById(lbl.getAttribute("for"));
      if (!f) return;
      var v = (f.value || "").trim();
      out.push(lbl.textContent.replace(/[:*]/g, "").trim() + " : " + (v || "—"));
    });
    return out.join("\n");
  }

  function formData() {
    return {
      origin:       val("q-origin"),
      destination:  val("q-dest"),
      equipment:    val("q-equip"),
      loading_date: val("q-date"),
      gross_weight: val("q-weight"),
      pallets:      val("q-pallets"),
      company:      val("q-company"),
      email:        val("q-email"),
      notes:        val("q-notes"),
      _subject:     "Demande de devis — AFRICAZON LOGISTICS",
      _template:    "table",
      _captcha:     "false"
    };
  }

  function status(msg, kind) {
    var el = document.getElementById("q-status");
    if (!el) return;
    el.textContent = msg;
    el.style.color = kind === "ok"  ? "#7CE0A3"
                   : kind === "err" ? "#FF8A7A"
                   : kind === "warn"? "#FFC72C"
                   : "#9AA7C7";
  }

  function fallbackCopy(txt, cb) {
    var ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); cb && cb(); } catch (err) {}
    document.body.removeChild(ta);
  }

  /* ---------- 3. Init du formulaire ---------- */
  function initQuote() {
    var form = document.getElementById("az-quote");
    if (!form) return;

    form.addEventListener("submit", function (e) { e.preventDefault(); });

    var actions = form.querySelector(".pg-actions");
    if (!actions) return;

    /* zone de message */
    if (!document.getElementById("q-status")) {
      var st = document.createElement("p");
      st.id = "q-status";
      st.setAttribute("role", "status");
      st.setAttribute("aria-live", "polite");
      st.style.cssText = "margin:14px 0 0;font-size:14px;min-height:20px;";
      actions.parentNode.appendChild(st);
    }

    /* bouton d'envoi réel */
    var sendBtn = document.getElementById("q-send");
    if (!sendBtn) {
      sendBtn = document.createElement("button");
      sendBtn.type = "button";
      sendBtn.id = "q-send";
      sendBtn.className = "btn btn--gold";
      sendBtn.textContent = "Envoyer la demande";
      actions.insertBefore(sendBtn, actions.firstChild);

      var copyOld = document.getElementById("q-copy");
      if (copyOld) copyOld.className = "btn btn--ghost";
    }

    var copyBtn = document.getElementById("q-copy");
    var waBtn   = document.getElementById("q-wa");
    var mailBtn = document.getElementById("q-mail");

    /* Copier */
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var txt = buildQuote();
        var done = function () { status("✓ Demande copiée dans le presse-papiers.", "ok"); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt, done); });
        } else {
          fallbackCopy(txt, done);
        }
      });
    }

    /* WhatsApp */
    if (waBtn) {
      waBtn.addEventListener("click", function () {
        window.open("https://wa.me/" + WA_NUMBER + "?text=" +
          encodeURIComponent(buildQuote()), "_blank", "noopener");
      });
    }

    /* Gmail web (au lieu de mailto:) */
    if (mailBtn) {
      mailBtn.addEventListener("click", function () {
        var url = "https://mail.google.com/mail/?view=cm&fs=1" +
          "&to=" + encodeURIComponent(MAIL_TO) +
          "&su=" + encodeURIComponent("Demande de devis — AFRICAZON LOGISTICS") +
          "&body=" + encodeURIComponent(buildQuote());
        window.open(url, "_blank", "noopener");
      });
    }

    /* Envoi réel via FormSubmit */
    if (sendBtn) {
      sendBtn.addEventListener("click", function () {
        var data = formData();

        if (!data.origin || !data.destination || !data.email) {
          status("Merci de remplir : origine, destination et email professionnel.", "warn");
          return;
        }

        var old = sendBtn.textContent;
        sendBtn.disabled = true;
        sendBtn.textContent = "Envoi…";
        status("Envoi de la demande…", "");

        fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data)
        })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && (res.success === "true" || res.success === true)) {
            status("✓ Demande envoyée. Nous revenons vers vous rapidement.", "ok");
          } else {
            throw new Error((res && res.message) || "Réponse inattendue");
          }
        })
        .catch(function (err) {
          status("✗ Envoi impossible (" + (err.message || "réseau") +
                 "). Utilisez WhatsApp ou Gmail.", "err");
        })
        .then(function () {
          sendBtn.disabled = false;
          sendBtn.textContent = old;
        });
      });
    }
  }

  function init() { reveal(); initQuote(); }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();