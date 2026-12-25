/* IGNJ — allumage à l entrée en vue */
(function(){
"use strict";
var D=document,W=window;
if(W.__azhLit)return;W.__azhLit=true;
var tries=0;
var timer=setInterval(function(){
tries++;
var a=D.querySelector(".azh");
if(!a){if(tries>80){clearInterval(timer);console.log("[azh lit] scene introuvable");}return;}
clearInterval(timer);
if(W.matchMedia&&W.matchMedia("(prefers-reduced-motion: reduce)").matches){console.log("[azh lit] reduced-motion");return;}
var m=D.querySelector(".about__media")||a;
if(!("IntersectionObserver"in W)){a.classList.add("azh-lit");return;}
var io=new IntersectionObserver(function(es){
es.forEach(function(e){
if(e.isIntersecting){a.classList.remove("azh-lit");void a.offsetWidth;a.classList.add("azh-lit");}
else{a.classList.remove("azh-lit");}
});
},{threshold:.2});
io.observe(m);
console.log("[azh lit] observer ok");
},250);
})();
