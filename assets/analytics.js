(() => {
  const id = 'G-QTCN6XFKNF';
  const key = 'az-analytics-v1';
  const off = 'ga-disable-' + id;
  const labels = {
    en: ['Cookie settings','May we use Google Analytics cookies to measure visits, WhatsApp clicks and confirmed quote submissions? You can change your choice in the footer.', 'Decline','Accept'],
    fr: ['Gestion des cookies','Acceptez-vous les cookies Google Analytics pour mesurer les visites, les clics WhatsApp et les demandes de devis confirmées ? Vous pouvez modifier ce choix en bas de page.', 'Refuser','Accepter'],
    es: ['Configurar cookies','¿Aceptas las cookies de Google Analytics para medir visitas, clics en WhatsApp y solicitudes de presupuesto confirmadas? Puedes cambiar tu elección al pie de la página.', 'Rechazar','Aceptar']
  };
  const panel = document.createElement('section');
  panel.id='az-consent';
  panel.hidden=true;
  panel.innerHTML='<strong></strong><p></p><div><button type="button"></button><button type="button"></button></div>';
  document.body.append(panel);
  const settings=document.createElement('button');
  settings.type='button';
  settings.id='az-cookie-settings';
  (document.getElementById('site-footer') || document.body).append(settings);
  const [no,yes]=panel.querySelectorAll('button');
  function translate(){
    const [title,copy,decline,accept]=labels[document.documentElement.lang] || labels.en;
    panel.setAttribute('aria-label',title);
    settings.textContent=panel.querySelector('strong').textContent=title;
    panel.querySelector('p').textContent=copy;
    no.textContent=decline;
    yes.textContent=accept;
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  let active=false,loaded=false;
  window[off]=true;
  function tag(){window.dataLayer.push(arguments);}
  function enable(){
    if(active || location.protocol!=='https:' || !['africazonlogistics.com','www.africazonlogistics.com'].includes(location.hostname))return;
    active=true;
    window[off]=false;
    window.dataLayer=window.dataLayer||[];
    if(!loaded){
      loaded=true;
      tag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
      tag('js',new Date());
      let ref='';
      try {ref=new URL(document.referrer).origin;}catch{}
      tag('config',id,{page_location:document.querySelector('link[rel="canonical"]').href,page_referrer:ref,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'africazonlogistics.com'});
      const script=document.createElement('script');
      script.async=true;
      script.src='https://www.googletagmanager.com/gtag/js?id='+id;
      document.head.append(script);
    }else tag('consent','update',{analytics_storage:'granted'});
  }
  function choose(allow){
    panel.hidden=true;
    try{localStorage.setItem(key,allow?'yes':'no');}catch{}
    if(allow)return enable();
    window[off]=true;
    if(active)tag('consent','update',{analytics_storage:'denied'});
    active=false;
    for(const name of ['_ga','_ga_'+id.slice(2)]){
      for(const domain of ['','; Domain=africazonlogistics.com'])
        document.cookie=name+'=; Max-Age=0; Path=/'+domain;
    }
  }
  settings.onclick=()=>{panel.hidden=false;no.focus();};
  no.onclick=()=>choose(false);
  yes.onclick=()=>choose(true);
  let saved;
  try{saved=localStorage.getItem(key);}catch{}
  if(saved==='yes')enable();
  else if(saved!=='no')panel.hidden=false;
  // Never pass form values, URLs or WhatsApp message bodies as event parameters.
  document.addEventListener('az:quote-confirmed',()=>{
    if(active) tag('event','generate_lead',{method:'email'});
  });
  document.addEventListener('az:wa-quote',()=>{
    if(active)tag('event','whatsapp_click',{placement:'quote'});
  });
  document.addEventListener('click',e=>{
    if(active && e.target.closest('a[href^="https://wa.me/"]'))
      tag('event','whatsapp_click',{placement:'link'});
  },true);
})();
