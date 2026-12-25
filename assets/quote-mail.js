/* quote-mail.js — Google Apps Script via navigator.sendBeacon
   Envoi automatique, aucun problème CORS */
(function () {
  "use strict";

  var ENDPOINT  = "https://script.google.com/a/macros/africazonlogistics.com/s/AKfycbx-lRiFrA5BXFKofHTgnce7zxFv9e47bmMIY9KVDSzv2dY2Tmh_7vunWka923tzTDJz1w/exec";
  window.AZ_ENDPOINT = ENDPOINT;
  var MAIL_TO   = "contact@africazonlogistics.com";
  var WA_NUMBER = "212662610414";
  var SUBJECT   = "Demande de devis — AFRICAZON LOGISTICS";

  function findRoot(btn) {
    var f = btn.closest ? btn.closest("form") : null;
    if (f) return f;
    var m = document.getElementById("quote-modal") ||
            document.querySelector(".quote-modal, #quoteModal, [data-quote-modal]");
    if (m) return m;
    return btn.closest(".modal, [role=dialog], section, div") || document.body;
  }

  function cleanLabel(node) {
    if (!node) return "";
    var c = node.cloneNode(true);
    c.querySelectorAll("select, input, textarea, option, button, svg")
     .forEach(function (n) { n.remove(); });
    return c.textContent.replace(/[:*]/g, "").replace(/\s+/g, " ").trim();
  }

  function labelOf(el) {
    if (el.id) {
      var l = document.querySelector('label[for="' + el.id.replace(/"/g, '\\"') + '"]');
      if (l) { var t = cleanLabel(l); if (t) return t; }
    }
    var w = el.closest ? el.closest("label") : null;
    if (w) { var t2 = cleanLabel(w); if (t2) return t2; }
    return el.getAttribute("aria-label") ||
           el.getAttribute("name") ||
           el.getAttribute("placeholder") || "";
  }

  function fieldValue(el) {
    var type = (el.type || "").toLowerCase();
    if (/hidden|submit|button|file|reset/.test(type)) return "";
    if (el.tagName === "SELECT") {
      var opt = el.options[el.selectedIndex];
      if (!opt) return "";
      var t = (opt.textContent || "").trim();
      if (!t || /^(select|choose|choisir|--|—)/i.test(t)) return "";
      return t;
    }
    return (el.value || "").trim();
  }

  function collectFields(root) {
    var out = [];
    Array.prototype.forEach.call(
      root.querySelectorAll("input, select, textarea"),
      function (el) {
        var v = fieldValue(el);
        if (!v) return;
        out.push({ label: labelOf(el) || "Champ", value: v });
      }
    );
    return out;
  }

  function payload(fields) {
    var data = { subject: SUBJECT };
    var company = "", clientEmail = "";
    fields.forEach(function (f) {
      data[(f.label || "Champ").trim()] = f.value;
      if (/company|soci[eé]t[eé]|entreprise/i.test(f.label)) company = f.value;
      if (/mail/i.test(f.label) && f.value.indexOf("@") > -1) clientEmail = f.value;
    });
    if (clientEmail) data.replyto = clientEmail;
    if (company) data.subject = SUBJECT + " — " + company;
    return data;
  }

  function setStatus(btn, msg, kind) {
    var host = btn.closest("form") ||
               document.getElementById("quote-modal") ||
               btn.closest(".modal, [role=dialog], div") ||
               document.body;
    var st = host.querySelector(".js-qstatus");
    if (!st) {
      st = document.createElement("p");
      st.className = "js-qstatus";
      st.setAttribute("role", "status");
      st.setAttribute("aria-live", "polite");
      st.style.cssText = "margin:12px 0 0;font-size:13.5px;";
      host.appendChild(st);
    }
    st.textContent = msg;
    st.style.color = kind === "ok" ? "#7CE0A3"
                   : kind === "err" ? "#FF8A7A" : "#FFC72C";
  }

  function isSendBtn(b) {
    if (!b) return false;
    var txt  = (b.textContent || "").toLowerCase();
    var href = b.getAttribute("href") || "";
    if (/mail\.google\.com|wa\.me|whatsapp/i.test(href)) return false;
    if (/^mailto:/i.test(href)) return true;
    if (/send.*e-?mail|envoyer.*mail|send quote/i.test(txt)) return true;
    return false;
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("a, button") : null;
    if (document.querySelector("main.connect") && !btn?.closest(".qform")) return;
    if (!isSendBtn(btn)) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    var root   = findRoot(btn);
    var fields = collectFields(root);
    if (!fields.length) {
      setStatus(btn, "Remplissez le formulaire avant d'envoyer.", "warn");
      return;
    }

    var json = JSON.stringify(payload(fields));
    setStatus(btn, "Envoi en cours…", "warn");

    /* 1) sendBeacon : fire-and-forget, ZÉRO CORS */
    var ok = false;
    try {
      var blob = new Blob([json], { type: "text/plain;charset=utf-8" });
      ok = navigator.sendBeacon(ENDPOINT, blob);
    } catch (err) { ok = false; }

    /* 2) fetch no-cors en secours */
    if (!ok) {
      try {
        fetch(ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: json,
          keepalive: true
        }).catch(function () {});
        ok = true;
      } catch (err) { ok = false; }
    }

    if (ok) {
      setStatus(btn, "✓ Demande envoyée. Nous répondons rapidement.", "ok");
    } else {
      setStatus(btn, "⚠ Envoi impossible. Utilisez WhatsApp.", "err");
    }
  }, true);
})();


/* ===== AFRICAZON — journalisation des demandes WhatsApp ===== */
(function () {
  "use strict";
  var EP = window.AZ_ENDPOINT;
  if (!EP) return;

  function cleanLabel(node) {
    var c = node.cloneNode(true), o = c.querySelectorAll("option");
    for (var i = 0; i < o.length; i++) o[i].parentNode.removeChild(o[i]);
    return (c.textContent || "").replace(/\s+/g, " ").replace(/[:*]/g, "").trim();
  }

  function labelOf(el) {
    var t = "";
    if (el.id) {
      var l = document.querySelector('label[for="' + el.id + '"]');
      if (l) t = cleanLabel(l);
    }
    if (!t) { var p = el.closest("label"); if (p) t = cleanLabel(p); }
    if (!t) {
      var w = el.closest(".pg-field, .field, .form-group, div");
      var lb = w ? w.querySelector("label, .pg-label") : null;
      if (lb) t = cleanLabel(lb);
    }
    return t || (el.name || el.id || "").replace(/_/g, " ").trim();
  }

  function collect() {
    var root = document.querySelector("#quote-modal, .quote-modal, #quoteModal, [data-quote-modal]")
            || document.querySelector("form") || document;
    var out = {
      channel: "whatsapp",
      page: location.pathname,
      subject: "Demande de devis — AFRICAZON LOGISTICS"
    };
    var els = root.querySelectorAll("input, select, textarea");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.type === "submit" || el.type === "button" || el.type === "hidden") continue;
      var v = (el.value || "").trim();
      if (!v || /^(select|choisir|choose|sélectionner)/i.test(v)) continue;
      var k = labelOf(el);
      if (!k || out[k]) continue;
      out[k] = v;
    }
    return out;
  }

  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a,button") : null;
    if (!a) return;
    var txt = (a.textContent || "").toLowerCase();
    var href = a.getAttribute("href") || "";
    if (document.querySelector("main.connect") && !a?.closest(".qform")) return;
    if (!/whatsapp/.test(txt) && !/wa\.me|whatsapp\.com/.test(href)) return;

    var body = JSON.stringify(collect());
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(EP, new Blob([body], { type: "text/plain;charset=utf-8" }));
      } else {
        fetch(EP, {
          method: "POST", mode: "no-cors", keepalive: true,
          headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body
        });
      }
    } catch (e) {}
  }, true);
})();
