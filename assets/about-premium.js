(function(){
  var RED=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE=window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var HS=[].slice.call(document.querySelectorAll("h2,h3,h4,strong,b"));
  function find(re){for(var i=0;i<HS.length;i++){var e=HS[i],t=(e.textContent||"").trim();
    if(t.length<46&&re.test(t)&&!e.closest("header,footer,nav,.azp-card"))return e;}return null;}
  function cardOf(h){var c=h.parentElement;while(c&&c!==document.body){var p=c.querySelector("p");
    if(p&&(p.textContent||"").trim().length>20)return c;c=c.parentElement;}return h.parentElement;}
  var IC={
   target:'<span class="azp-target" aria-hidden="true"><i></i><i></i><i></i></span>',
   globe:'<span class="azp-globe" aria-hidden="true"></span>',
   hand:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 10.4c1.2-2 4.6-1.6 4.6.9 0 2.4-3 4.2-4.6 5.2-1.6-1-4.6-2.8-4.6-5.2 0-2.5 3.4-2.9 4.6-.9z"/><path d="M3.2 18.2c2.6 2 5.6 2.9 8.8 2.9s6.2-.9 8.8-2.9"/></svg>',
   gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><g class="azp-gear"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.6v2.8M12 18.6v2.8M2.6 12h2.8M18.6 12h2.8M5.3 5.3l2 2M16.7 16.7l2 2M18.7 5.3l-2 2M7.3 16.7l-2 2"/></g></svg>',
   shield:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="azp-shd" d="M12 2.8l7.4 2.7v6.1c0 4.6-3.6 7.6-7.4 8.6-3.8-1-7.4-4-7.4-8.6V5.5z"/><path class="azp-chk" d="M8.6 12.1l2.5 2.5 4.4-5"/></svg>'};
  function deco(card,cls,num){
    if(!card||card.classList.contains("azp-card"))return null;
    card.classList.add("azp-card");if(cls)card.classList.add(cls);
    if(num){var n=document.createElement("span");n.className="azp-num";n.setAttribute("aria-hidden","true");n.textContent=num;card.insertBefore(n,card.firstChild);}
    var r=document.createElement("span");r.className="azp-ring";r.setAttribute("aria-hidden","true");
    var s=document.createElement("span");s.className="azp-spot";s.setAttribute("aria-hidden","true");
    card.insertBefore(r,card.firstChild);card.insertBefore(s,card.firstChild);return card;
  }
  function addHead(card,icon,heading){
    var hd=heading||card.querySelector("h2,h3,h4");if(!hd)return;
    var row=document.createElement("div");row.className="azp-head";
    var ico=document.createElement("span");ico.className="azp-ico";ico.setAttribute("aria-hidden","true");ico.innerHTML=icon;
    hd.parentNode.insertBefore(row,hd);row.appendChild(ico);row.appendChild(hd);
  }
  function tilt(card){
    var raf=0,rx=0,ry=0,mx=50,my=0;
    function ap(){raf=0;card.style.setProperty("--rx",rx.toFixed(2)+"deg");card.style.setProperty("--ry",ry.toFixed(2)+"deg");
      card.style.setProperty("--mx",mx.toFixed(1)+"%");card.style.setProperty("--my",my.toFixed(1)+"%");}
    card.addEventListener("pointermove",function(e){
      var r=card.getBoundingClientRect();if(!r.width||!r.height)return;
      var px=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),py=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
      ry=(px-.5)*5;rx=-(py-.5)*4;mx=px*100;my=py*100;if(!raf)raf=requestAnimationFrame(ap);});
    card.addEventListener("pointerleave",function(){rx=0;ry=0;mx=50;my=0;if(!raf)raf=requestAnimationFrame(ap);});
  }
  var LANDS=[[[.10,.20],[.24,.16],[.33,.22],[.32,.34],[.26,.40],[.20,.38],[.14,.30]],[[.24,.46],[.32,.50],[.31,.62],[.27,.74],[.23,.68],[.21,.56]],
   [[.46,.40],[.55,.37],[.60,.42],[.58,.52],[.56,.60],[.54,.70],[.51,.72],[.49,.62],[.46,.52],[.44,.46]],[[.46,.28],[.52,.25],[.56,.29],[.54,.36],[.48,.37],[.45,.33]],
   [[.56,.24],[.75,.22],[.88,.30],[.86,.42],[.78,.48],[.70,.50],[.64,.44],[.58,.40],[.55,.32]],[[.78,.62],[.86,.60],[.89,.67],[.84,.73],[.78,.70]],[[.33,.10],[.40,.09],[.42,.14],[.36,.18],[.31,.15]]];
  function inside(x,y,p){var c=false,i,j=p.length-1;for(i=0;i<p.length;i++){var xi=p[i][0],yi=p[i][1],xj=p[j][0],yj=p[j][1];
    if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;j=i;}return c;}
  function mapSVG(){
    var d="",x,y,k;
    for(y=.06;y<.82;y+=.018){for(x=.02;x<.98;x+=.016){for(k=0;k<LANDS.length;k++){if(inside(x,y,LANDS[k])){
      d+='<circle cx="'+(x*1000).toFixed(0)+'" cy="'+(y*500).toFixed(0)+'" r="2.1"/>';break;}}}}
    var R=[["azp-r1","M485 185 Q 520 130 560 150",4.2],["azp-r2","M485 185 Q 520 260 560 350",5],["azp-r3","M485 185 Q 620 90 790 200",6],
     ["azp-r4","M485 185 Q 380 60 280 150",5.4],["azp-r5","M485 185 Q 380 120 305 310",6.4]];
    var s='<svg class="azp-map" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true"><g class="azp-dots">'+d+'</g>';
    R.forEach(function(r,i){s+='<path id="'+r[0]+'" class="azp-rt" d="'+r[1]+'"/>';
      if(!RED)s+='<circle class="azp-dot" r="3"><animateMotion dur="'+r[2]+'s" begin="-'+i+'s" repeatCount="indefinite"><mpath href="#'+r[0]+'" xlink:href="#'+r[0]+'"/></animateMotion></circle>';});
    if(!RED)s+='<g class="azp-plane"><path d="M0 -5 L9 0 L0 5 L2.6 0 Z"/><animateMotion dur="15s" rotate="auto" repeatCount="indefinite"><mpath href="#azp-r3" xlink:href="#azp-r3"/></animateMotion></g>';
    return s+'</svg>';
  }
  function reveal(cards,dl){
    if(RED||!("IntersectionObserver" in window)){cards.forEach(function(c){c.classList.add("azp-in");});return;}
    cards.forEach(function(c,i){c.style.transitionDelay=(dl[i]||0)+"ms";});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
      var c=e.target;c.classList.add("azp-in");c.addEventListener("transitionend",function(){c.style.transitionDelay="";},{once:true});io.unobserve(c);}});},{threshold:.18});
    cards.forEach(function(c){io.observe(c);});
  }
  function go(){
    var list=[],hm=document.querySelector('[data-t="about.missionT"]'),
        hv=document.querySelector('[data-t="about.visionT"]');
    var h1=find(/customer commitment|engagement client|compromiso/i),h2=find(/operational excellence|excellence op|excelencia/i),h3=find(/integrity|int[ée]grit|integridad/i);
    var cm=hm&&cardOf(hm),cv=hv&&cardOf(hv);
    if(cm&&cv&&cm!==cv){deco(cm,"azp-l","01");addHead(cm,IC.target,hm);list.push(cm);deco(cv,"azp-r","02");addHead(cv,IC.globe,hv);list.push(cv);}
    [[h1,IC.hand],[h2,IC.gear],[h3,IC.shield]].forEach(function(o){var c=o[0]&&cardOf(o[0]);
      if(c&&list.indexOf(c)<0){deco(c,"azp-v");c.classList.add("azp-vcard");addHead(c,o[1],o[0]);list.push(c);}});
    if(!list.length){console.log("[azp] cartes introuvables");return;}
    var sec=cm?cm.closest("section"):null;
    if(sec){if(getComputedStyle(sec).position==="static")sec.style.position="relative";
      if(!sec.querySelector(".azp-map"))sec.insertAdjacentHTML("afterbegin",mapSVG());sec.classList.add("azp-tight");}
    if(h1&&cardOf(h1)){var vs=cardOf(h1).closest("section");if(vs)vs.classList.add("azp-tight");}
    reveal(list,[0,120,0,130,260]);
    if(FINE&&!RED)list.forEach(tilt);
    console.log("[azp] ok | cartes="+list.length);
  }
  if(document.readyState!=="loading")setTimeout(go,300);else document.addEventListener("DOMContentLoaded",function(){setTimeout(go,300);});
})();
