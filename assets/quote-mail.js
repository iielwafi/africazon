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
    if (action === 'mail') {
      event.preventDefault();
      event.stopImmediatePropagation();
    }

    form.querySelector('.quote-recovery')?.remove();
    const data = Object.fromEntries(new FormData(form));
    const equipment = form.elements.equipment;
    if (equipment.value) data.equipment = equipment.selectedOptions[0].textContent;
    data.channel = 'email';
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
    button.disabled = true;
    setStatus(button,status[0],'warn');
    fetch('/api/quote',{method:'POST', headers:{'Content-Type':'application/json'},body:json,signal:AbortSignal.timeout(15000)})
      .then(response=>{
        if(response.status !== 202) throw Error();
        if(action === 'mail') setStatus(button,status[1],'ok');
      }).catch(()=>{
        lastSent.delete(button);
        const lang = document.documentElement.lang;
        const labels = ({
          fr: ['Envoi non confirmé. Pour envoyer manuellement, ouvrez le brouillon puis cliquez sur Envoyer.', 'Ouvrir ma messagerie', 'Ouvrir Gmail'],
          es: ['Envío sin confirmar. Para enviar manualmente, abre el borrador y pulsa Enviar.', 'Abrir correo', 'Abrir Gmail'],
          en: ['Delivery unconfirmed. To send manually, open the draft and press Send.', 'Open email app', 'Open Gmail']
        })[lang] || ['Delivery unconfirmed. Open the draft and press Send.', 'Open email app', 'Open Gmail'];
        setStatus(button,labels[0],'warn');
        const box = document.createElement('div');
        box.className = 'quote-recovery';
        box.style.cssText='display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;align-items:center';
        const recipient='contact@africazonlogistics.com';
        const subject=encodeURIComponent('Africazon Logistics — '+data.origin+' → '+data.destination);
        const body=encodeURIComponent(Array.from(form.querySelectorAll('[data-label]'))
          .filter(el=>data[el.name]).map(el=> (el.closest('label')?.querySelector('[data-t]')?.textContent || el.name)+': '+data[el.name]).join('\n'));
        const urls=['mailto:'+recipient+'?subject='+subject+'&body='+body,
          'https://mail.google.com/mail/?view=cm&fs=1&to='+recipient+'&su='+subject+'&body='+body];
        urls.forEach((url,i)=>{
          const a=document.createElement('a');
          a.className='btn '+(i?'btn--ghost':'btn--gold');
          a.href=url;
          a.textContent=labels[i+1];
          if(i){a.target='_blank';a.rel='noopener noreferrer';}
          box.append(a);
        });
        box.append(recipient);
        form.append(box);
        box.scrollIntoView({block:'nearest'});
      }).finally(()=>{
        button.disabled=false;
      });
  }, true);
})();
