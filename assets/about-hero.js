(function(){
"use strict";
var D=document,W=window;
if(W.__azh)return;W.__azh=true;
var C=["assets/img/logo.png","assets/img/logo-africazon.png","assets/img/africazon-logo.png","assets/img/logo.jpg"];
function pick(){return new Promise(function(res){var i=0;(function n(){if(i>=C.length){res(null);return;}var s=C[i++],im=new Image();im.onload=function(){res(s);};im.onerror=n;im.src=s;})();});}
function mk(t,c){var e=D.createElement(t);e.className=c;e.setAttribute("aria-hidden","true");return e;}
function build(src){
var m=D.querySelector(".about__media");if(!m){console.log("[azh] media introuvable");return;}
if(m.querySelector(".azh"))return;
m.classList.add("azh-on");
var h=mk("div","azh");
h.appendChild(mk("span","azh__glow"));
h.appendChild(mk("span","azh__beam"));
var base=mk("span","azh__base");base.appendChild(mk("span","azh__plate"));h.appendChild(base);
h.appendChild(mk("span","azh__ring"));
var lg=mk("div","azh__logo");var im=D.createElement("img");im.src=src;im.alt="";im.setAttribute("aria-hidden","true");lg.appendChild(im);h.appendChild(lg);
h.appendChild(mk("span","azh__scan"));
h.appendChild(mk("span","azh__sheen"));
m.appendChild(h);
console.log("[azh] ok | "+src);}
pick().then(function(src){if(src)build(src);});
})();
