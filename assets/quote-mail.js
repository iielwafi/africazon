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
    if (action !== 'mail') return;
    if (!form.checkValidity()) return; // site.js displays the validation message.
    event.preventDefault();
    event.stopImmediatePropagation();
    const data = Object.fromEntries(new FormData(form));
    const equipment = form.elements.equipment;
    if (equipment.value) data.equipment = equipment.selectedOptions[0].textContent;
    data.channel = 'email';
    const json = JSON.stringify(data);
    const previous = lastSent.get(button);
    if (previous && previous.json === json && Date.now() - previous.time < 10000) return;
    const messages = {
      en: ['Sending…','Request forwarded for processing.', 'Delivery unconfirmed. Your details are still here.'],
      fr: ['Envoi…','Demande transmise pour traitement.', 'Envoi non confirmé. Vos informations restent dans le formulaire.'],
      es: ['Enviando…','Solicitud enviada para su tramitación.', 'Envío sin confirmar. Tus datos siguen en el formulario.']
    };
    const status = messages[document.documentElement.lang] || messages.en;
    button.disabled = true;
    setStatus(button,status[0],'warn');
    fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:json})
      .then(response=>{
        if (response.status !== 202) throw Error();
        lastSent.set(button,{json,time:Date.now()});
        setStatus(button,status[1],'ok');
        document.dispatchEvent(new Event('az:quote-confirmed'));
      }).catch(()=>setStatus(button,status[2],'err'))
      .finally(()=>{button.disabled=false;});
  }, true);
})();
