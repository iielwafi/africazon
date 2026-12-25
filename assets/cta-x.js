(function(){
if(window.__cx1)return;window.__cx1=1;
var B={en:"Get a Quote",fr:"Demander un devis",es:"Solicitar presupuesto"};
function lang(){var a=document.querySelector(".lang-btn.is-active,[data-lang].is-active");var l=(a&&(a.getAttribute("data-lang")||a.textContent)||document.documentElement.lang||"en").toLowerCase().slice(0,2);return B[l]?l:"en";}
function arrow(){var NS="http://www.w3.org/2000/svg";var s=document.createElementNS(NS,"svg");s.setAttribute("width","18");s.setAttribute("height","18");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");var p=document.createElementNS(NS,"path");p.setAttribute("d","M5 12h14M13 6l6 6-6 6");p.setAttribute("fill","none");p.setAttribute("stroke","currentColor");p.setAttribute("stroke-width","2.3");p.setAttribute("stroke-linecap","round");p.setAttribute("stroke-linejoin","round");s.appendChild(p);var sp=document.createElement("span");sp.className="cx-ar";sp.appendChild(s);return sp;}
function run(){
var sec=document.querySelector(".cta-v3,.ctag,.az-cta");if(!sec)return;
var card=sec.querySelector(".ctag__card")||sec.querySelector("div")||sec;
var l=lang();
var a=card.querySelector(".ctag__btn[data-quote]");
if(!a)return;
if(!a.__cxb){a.__cxb=1;a.textContent="";var tx=document.createElement("span");tx.className="cx-tx";a.appendChild(tx);a.appendChild(arrow());}
a.classList.add("cx-btn");
var tx2=a.querySelector(".cx-tx");if(tx2&&tx2.textContent!==B[l])tx2.textContent=B[l];
}
function boot(){try{run();}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.addEventListener("load",boot);
setTimeout(boot,400);setTimeout(boot,1200);
var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(boot,150);}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",function(e){if(e.target&&e.target.closest&&e.target.closest(".lang-btn,[data-lang]"))setTimeout(boot,90);});
console.log("[cx] cta card ready");
})();
