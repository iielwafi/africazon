(function(){
var d=document;
function go(){var h=d.querySelector(".page-hero");if(!h||h.querySelector(".az-hline"))return;
var s=d.createElement("span");s.className="az-hline";s.setAttribute("aria-hidden","true");h.appendChild(s);console.log("[hline] ok");}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",go);else go();
setTimeout(go,600);
})();
