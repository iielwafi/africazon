(function(){
"use strict";
var L="en";
var SUB={en:"Years of Leadership Experience",fr:"Années d’expérience de direction",es:"Años de experiencia de liderazgo"};
var LBL={en:"Explore Our Services",fr:"Découvrir nos services",es:"Descubrir nuestros servicios"};
var ICL={en:["Maritime","Road","Air"],fr:["Maritime","Routier","Aérien"],es:["Marítimo","Terrestre","Aéreo"]};
var S1="<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 15h18l-2.2 5H5.2z\"/><path d=\"M12 4v11M7.5 11h9\"/></svg>";
var S2="<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 7h11v9H2zM13 10h4l4 3v3h-8z\"/><circle cx=\"6.5\" cy=\"18\" r=\"1.6\"/><circle cx=\"17\" cy=\"18\" r=\"1.6\"/></svg>";
var S3="<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 3L3 10l6 2 2 6z\"/><path d=\"M9 12l12-9\"/></svg>";
var AR="<svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 17L17 7M9 7h8v8\"/></svg>";
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e;}
function parts(){if(document.querySelector(".az-p"))return;for(var i=0;i<14;i++){var p=el("i","az-p");p.style.left=(Math.random()*100).toFixed(1)+"%";p.style.animationDelay=(Math.random()*12).toFixed(2)+"s";p.style.animationDuration=(10+Math.random()*14).toFixed(2)+"s";p.style.opacity=(0.25+Math.random()*0.45).toFixed(2);document.body.appendChild(p);}}
function para(){var ph=document.querySelector(".page-hero");if(!ph)return;var raf=0;function up(){if(raf)return;raf=requestAnimationFrame(function(){var y=window.pageYOffset||0;ph.style.setProperty("--az-py",(y*0.22).toFixed(1)+"px");raf=0;});}window.addEventListener("scroll",up,{passive:true});up();}
function nav(){
 var h=document.querySelector("header");if(!h)return;
 var cta=h.querySelector(".az-cta")||h.querySelector("a.btn")||h.querySelector("a[href*=contact]");
 function up(){
  var s=window.pageYOffset||document.documentElement.scrollTop||0;
  h.classList.toggle("az-slim",s>40);
  if(!cta)return;
  if(!cta.classList.contains("az-cta")){var m=(getComputedStyle(cta).backgroundColor||"").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);if(m&&+m[1]>180&&+m[2]>140&&+m[3]<130)cta.classList.add("az-cta");}
  if(cta.classList.contains("az-cta")&&!cta.querySelector(".az-ar")){var a=el("span","az-ar");a.innerHTML=AR;cta.appendChild(a);}
 }
 window.addEventListener("scroll",up,{passive:true});up();
}
function hero(){
 var h1=document.querySelector(".page-hero h1");if(!h1)return;
 var t=(h1.textContent||"").replace(/\s+/g," ").trim();if(!t)return;
 if(h1.getAttribute("data-azsplit")===t)return;
 h1.setAttribute("data-azsplit",t);
 var w=t.split(" ");h1.textContent="";
 w.forEach(function(word,i){
  var s=el("span","azw"),k=el("span","azwi");
  if(i===w.length-1)k.classList.add("azgw");
  k.textContent=word;k.style.animationDelay=(120+i*90)+"ms";k.style.transitionDelay=(120+i*90)+"ms";
  s.appendChild(k);h1.appendChild(s);if(i<w.length-1)h1.appendChild(document.createTextNode(" "));
 });
 if(!document.querySelector(".page-hero .az-uline")){var d=el("span","az-uline");if(h1.parentNode)h1.parentNode.insertBefore(d,h1.nextSibling);}
}
function badge(){
 var b=document.querySelector(".about__badge");if(!b)return;
 var n=b.querySelector(".azb-num"),s=b.querySelector(".azb-sub");
 if(!n||!s){b.textContent="";n=el("span","azb-num");s=el("span","azb-sub");n.textContent="0+";b.appendChild(n);b.appendChild(s);b.setAttribute("data-azb","0");}
 var lb=SUB[L]||SUB.en;if(s.textContent!==lb)s.textContent=lb;
 if(b.getAttribute("data-azb")==="1")return;
 b.setAttribute("data-azb","1");
 function run(){var t0=0;function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-k,3);n.textContent=(k<1?Math.round(e*20):20)+"+";if(k<1)requestAnimationFrame(st);}requestAnimationFrame(st);}
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){run();io.disconnect();}});},{threshold:.35});
 io.observe(b);
}
function textcol(){
 var media=document.querySelector(".about__media");if(!media)return;
 var par=media.parentElement;if(!par)return;
 var col=par.querySelector(".azt");
 if(!col)Array.prototype.forEach.call(par.children,function(c){if(col||c===media||c.contains(media))return;if(c.querySelector&&c.querySelector("p")&&(c.textContent||"").length>80)col=c;});
 if(!col)return;
 col.classList.add("azt");
 var g=col.querySelector(".az-btn");
 if(!g){g=el("a","az-btn");g.href="services.html";g.appendChild(el("span","az-btn-t"));g.insertAdjacentHTML("beforeend",AR);col.appendChild(g);}
 var gt=g.querySelector(".az-btn-t");if(gt&&gt.textContent!==(LBL[L]||LBL.en))gt.textContent=LBL[L]||LBL.en;
 if(!col.querySelector(".az-ico")){
  var box=el("div","az-ico"),labs=ICL[L]||ICL.en,ics=[S1,S2,S3];
  labs.forEach(function(lb,i){var a=el("a");a.href="services.html";a.title=lb;a.innerHTML=ics[i]+"<span>"+lb+"</span>";box.appendChild(a);});
  col.appendChild(box);
 }
}
function gold(sc){
 if(!sc)return;
 var w=document.createTreeWalker(sc,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentElement;if(!p)return NodeFilter.FILTER_REJECT;if(p.closest("header,footer,script,style,.az-gold,.az-btn,.az-ico,.azh,.azh3,.about__badge,.azgold"))return NodeFilter.FILTER_REJECT;return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
 var arr=[],n;while(n=w.nextNode())arr.push(n);
 arr.forEach(function(tn){
  var t=tn.nodeValue,re=new RegExp("\\b(marocaines?|moroccan|marroqu[ií]|maroc|morocco|tanger|tangier)(?![A-Za-z])","gi");
  if(!re.test(t))return;
  var f=document.createDocumentFragment(),last=0,m;re.lastIndex=0;
  while((m=re.exec(t))){if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));var s=el("span","azgold");s.textContent=m[0];f.appendChild(s);last=m.index+m[0].length;if(m.index===re.lastIndex)re.lastIndex++;}
  if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));
  tn.parentNode.replaceChild(f,tn);
 });
}
function fade(list){
 list.forEach(function(e,i){if(e.getAttribute("data-azf")==="1")return;e.setAttribute("data-azf","1");e.style.opacity="0";e.style.transform="translateY(18px)";e.style.transition="opacity .7s ease,transform .7s cubic-bezier(.2,.85,.25,1)";e.style.transitionDelay=(i*80)+"ms";var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.style.opacity="1";x.target.style.transform="none";io.unobserve(x.target);}});},{threshold:.12});io.observe(e);});
}
function run(){
 L=((document.documentElement.lang||"en")+"").slice(0,2).toLowerCase();
 if(!run.ok){run.ok=1;parts();nav();para();}
 hero();badge();textcol();
 var col=document.querySelector(".azt");
 gold(col||document.querySelector(".page-hero"));
 fade(Array.prototype.slice.call(document.querySelectorAll(".azt p")));
 console.log("[azl] ok | lang="+L);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
window.addEventListener("load",run);
var mo=new MutationObserver(function(){clearTimeout(mo._t);mo._t=setTimeout(run,350);});
mo.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
var hh=document.querySelector(".page-hero h1");if(hh)mo.observe(hh,{childList:true,subtree:true,characterData:true});
var cc=document.querySelector(".azt");if(cc)mo.observe(cc,{childList:true,subtree:true,characterData:true});
})();
