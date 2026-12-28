(function () {
  "use strict";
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

  // Only explicit quote actions can transmit data from their own form.
  const lastSent = new WeakMap();
  document.addEventListener('click', function (event) {
    const button = event.target.closest?.('button[data-qact]');
    const form = button?.closest('form.qform');
    if (!form || location.protocol === 'file:') return;
    const action = button.dataset.qact;
    if (action !== 'mail' && action !== 'wa') return;
    if (!form.checkValidity()) return; // site.js displays the validation message.
    if (action === 'mail') {
      event.preventDefault();
      event.stopImmediatePropagation();
    }

    const data = Object.fromEntries(new FormData(form));
    const equipment = form.elements.equipment;
    if (equipment.value) data.equipment = equipment.selectedOptions[0].textContent;
    data.channel = action === 'wa' ? 'whatsapp' : 'email';
    const json = JSON.stringify(data);
    const now = Date.now();
    const previous = lastSent.get(button);
    if (previous && previous.json === json && now - previous.time < 10000) return;
    lastSent.set(button, {json, time: now});
    const messages = {
      en: ['Sending…','Request forwarded for processing.', 'Could not confirm receipt. Please use WhatsApp or contact@africazonlogistics.com.'],
      fr: ['Envoi…','Demande transmise pour traitement.', 'Réception non confirmée. Contactez-nous via WhatsApp ou contact@africazonlogistics.com.'],
      es: ['Enviando…','Solicitud enviada para su tramitación.', 'Recepción sin confirmar. Usa WhatsApp o contact@africazonlogistics.com.']
    };
    const status = messages[document.documentElement.lang] || messages.en;
    if (action === 'mail') setStatus(button,status[0],'warn');
    fetch('/api/quote',{method:'POST', headers:{'Content-Type':'application/json'},body:json,keepalive:true})
      .then(response=>{
        if(response.status !== 202) throw Error();
        if(action === 'mail') setStatus(button,status[1],'ok');
      }).catch(()=>{
        lastSent.delete(button);
        if(action === 'mail') setStatus(button,status[2],'err');
      });
  }, true);
})();
