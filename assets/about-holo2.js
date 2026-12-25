(function(){
  var W=window,tries=0;
  function gap(m){
    var n=m.nextElementSibling;if(!n)return;
    var g=n.getBoundingClientRect().left-m.getBoundingClientRect().right;
    m.style.setProperty("--azv-r",Math.max(8,Math.round(g/2))+"px");
  }
  function ensureDiv(m){
    if(m.querySelector(".azv-div"))return;
    var d=document.createElement("span");d.className="azv-div";d.setAttribute("aria-hidden","true");m.appendChild(d);
  }
  function wrap(m,azh){
    if(azh.parentElement&&azh.parentElement.classList.contains("azh-wrap"))return;
    var w=document.createElement("div");w.className="azh-wrap";w.setAttribute("aria-hidden","true");
    m.insertBefore(w,azh);w.appendChild(azh);console.log("[azh2] wrap ok");
  }
  function tick(){
    tries++;
    var m=document.querySelector(".about__media");
    if(m){var a=m.querySelector(".azh");if(a)wrap(m,a);gap(m);
      if(tries===1||tries===8||tries===20)console.log("[azh2] ok | tries="+tries+" | azh="+!!a);}
    if(tries<40)setTimeout(tick,250);
  }
  if(document.readyState!=="loading")tick();else document.addEventListener("DOMContentLoaded",tick);
  W.addEventListener("resize",function(){var m=document.querySelector(".about__media");if(m)gap(m);});
})();
