(()=>{
 const el=id=>document.getElementById(id);
 const es=['España','Portugal','Francia','Reino Unido','Alemania','Italia','Benelux','Turquía','Norte de África','África Occidental','Asia','Américas'];
 const modes={Road:'Carretera',Ocean:'Marítimo',Air:'Aéreo',Groupage:'Grupaje','Door-to-Door':'Puerta a puerta'};
 const dict=window.AZ_I18N;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const strings={
 en:['Beyond Borders.','Connected by AFRICAZON.','Transport solutions','Your shipment’s journey','Collection','Transit','Customs','Delivery','Explore destinations','Previous','Play','Pause','Next'],
 fr:['Au-delà des frontières.','Avec AFRICAZON.','Solutions de transport','Le parcours de votre envoi','Enlèvement','Transport','Douane','Livraison','Explorer les destinations','Précédent','Lecture','Pause','Suivant'],
 es:['Más allá de las fronteras.','Con AFRICAZON.','Soluciones de transporte','El recorrido de tu envío','Recogida','Transporte','Aduana','Entrega','Explora los destinos','Anterior','Reproducir','Pausa','Siguiente']};
 const reel=document.querySelector('.reel'),track=document.querySelector('.milestones');
 let index=0,timer,words,items;
 const gallery=Array.from({length:12},(_,i)=>{
   const b=document.createElement('button');
   b.innerHTML='<img alt="" loading="lazy" src="assets/destinations/'+(i+1)+'.jpg?v=2"><span></span>';
   b.onclick=()=>{choose(i,true);el('board').scrollIntoView({behavior:reduced?'instant':'smooth'})};
   reel.append(b);return b;
 });
 const buttons=gallery.map((_,i)=>{
   const b=document.createElement('button');
   b.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small><span></span>';
   b.onclick=()=>choose(i,true);el('destinations').append(b);return b;
 });
 const steps=Array.from({length:4},()=>track.appendChild(document.createElement('strong')));
 const visible=new Set();
 function schedule(){
   clearInterval(timer);
   if(visible.size&&!reduced&&!document.hidden){
     timer=setInterval(()=>{
       if(!document.body.classList.contains('modal-open'))choose(index+1);
     },5500);
   }
 }
 function choose(i,manual=false){
   index=(i+12)%12;
   if(manual)schedule();
   const data=items[index];
   buttons.forEach((b,k)=>{
     b.setAttribute('aria-pressed',String(k===index));
     const d=(k-index+18)%12-6,card=gallery[k];
     card.style.setProperty('--offset',d);card.style.setProperty('--depth',Math.abs(d));
     card.style.zIndex=String(5-Math.abs(d));card.inert=Math.abs(d)>2;
     card.style.visibility=card.inert?'hidden':'visible';
   });
   el('country').textContent=el('arrival').textContent=data.name;
   el('number').textContent='MA   /   '+String(index+1).padStart(2,'0')+' — 12';
   el('origin').textContent=data.origin;
   el('landmark').src='assets/destinations/'+(index+1)+'.jpg?v=2';
   el('modes').replaceChildren(...data.sol.map(t=>{const chip=document.createElement('span');chip.textContent=t;return chip}));
   if(!reduced)el('landmark').animate([{opacity:.2,transform:'scale(1.1)'},{opacity:1,transform:'none'}],{duration:850});
 }
 function translate(){
   const lang=document.documentElement.lang;
   const credits=el('photo-credits');
   if(credits)credits.textContent=({fr:'Crédits photos',es:'Créditos de las fotos'})[lang]||'Photo credits';
   words=strings[lang]||strings.en;
   el('headline').textContent=words[0];el('subline').textContent=words[1];
   document.querySelector('.pass h4').textContent=words[2];
   el('process').textContent=words[3];el('gallery-label').textContent=words[8];
   steps.forEach((step,i)=>step.textContent=words[4+i]);
   el('prev').setAttribute('aria-label',words[9]);el('next').setAttribute('aria-label',words[12]);
   items=buttons.map((b,i)=>{
     const key='c'+(i+1),l=lang==='fr'?1:0;
     const [origin,name]=lang==='es'?['Marruecos',es[i]]:dict[key+'.name'][l].split(' – ');
     b.lastChild.textContent=gallery[i].lastChild.textContent=name;
     return {origin,name,sol:dict[key+'.sol'][l].split(', ').map(v=>lang==='es'?modes[v]||v:v)};
   });
   choose(index);
 }
 translate();
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 el('prev').onclick=()=>choose(index-1,true);
 el('next').onclick=()=>choose(index+1,true);
 const observer=new IntersectionObserver(entries=>{
   for(const e of entries){
     if(e.isIntersecting)visible.add(e.target);
     else visible.delete(e.target);
   }
   schedule();
 });
 observer.observe(reel);
 observer.observe(el('landmark'));
 document.addEventListener('visibilitychange',schedule);
 function scroll(){
   const p=reduced?1:Math.max(0,Math.min(1,(innerHeight*.88-track.getBoundingClientRect().top)/(innerHeight*.6)));
   track.style.setProperty('--distance',p*100+'%');
   steps.forEach((s,i)=>s.classList.toggle('passed',p>=i/3));
 }
 addEventListener('scroll',scroll,{passive:true});scroll();
 if(location.pathname.endsWith('/network-preview.html')) document.querySelectorAll('a[href="network.html"]').forEach(a=>{a.href='network-preview.html';a.classList.add('active')});
})();
