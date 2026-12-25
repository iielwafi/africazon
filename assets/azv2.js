(function(){
"use strict";
if(window.__avw2)return;window.__avw2=true;
var NS="http://www.w3.org/2000/svg";
var RM=window.matchMedia?window.matchMedia("(prefers-reduced-motion:reduce)"):{matches:false};
var CYCLE=15000,DWELL=620,TRAIL=130,ACT_R=150,PAD=30;
var TX=window.AZV2_TX||null;
var HEAD={en:["OUR","VALUES"],fr:["NOS","VALEURS"],es:["NUESTROS","VALORES"]};
var FB=[["Customer Commitment","Customer priorities drive every decision we make."],["Operational Excellence","Precise execution and efficient processes at every stage."],["Integrity & Transparency","Clear communication, honest commitments and full traceability."],["Innovation","Smart solutions that simplify complex logistics challenges."],["Reliability","Deliveries we stand behind, whatever the volume or deadline."],["Continuous Improvement","We measure, learn and keep raising the standard of our service."]].map(function(p){return {t:p[0],d:p[1]};});
var ICONS=[
["M12 20.2S4.7 15.5 4.7 10.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.3 2.4c0 5.1-7.3 9.8-7.3 9.8z"],
["M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z","M12 15.6a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2z","M12 12h.01"],
["M12 3.2l6.8 2.9v5.4c0 4.2-2.8 7.5-6.8 9.3-4-1.8-6.8-5.1-6.8-9.3V6.1L12 3.2z","M9.2 12.2l2.1 2.1 3.9-4"],
["M9.4 17.2h5.2M10.6 20.2h2.8","M12 3.4a5.6 5.6 0 0 0-3.5 10c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1a5.6 5.6 0 0 0-3.5-10z"],
["M12 20.4a8.4 8.4 0 1 0 0-16.8 8.4 8.4 0 0 0 0 16.8z","M8.6 12.3l2.4 2.4 4.5-4.7"],
["M4 19.4h16","M6.8 15.4l3.4-3.4 2.6 2.6 5.6-5.8","M15.6 8.8h2.9v2.9"]
];
function lang(){var l=(document.documentElement.lang||"en").slice(0,2).toLowerCase();return HEAD[l]?l:"en";}
function norm(s){return (s||"").replace(/\s+/g," ").trim();}
function f(n){return Math.round(n*10)/10;}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function se(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
function pad(n){return n<10?"0"+n:""+n;}
function fromTx(l){var a=TX&&TX[l];if(!a||!a.length)return null;var o=[];for(var i=0;i<a.length;i++){var it=a[i]||{},t=norm(it.t||it.title),d=norm(it.d||it.desc||it.description);if(!t)return null;o.push({t:t,d:d});}return o.length>=6?o.slice(0,6):null;}
function findOld(){var all=document.querySelectorAll(".card"),ps=[],ms=[],i,p,k;for(i=0;i<all.length;i++){p=all[i].parentElement;if(!p)continue;k=ps.indexOf(p);if(k<0){ps.push(p);ms.push([]);k=ps.length-1;}ms[k].push(all[i]);}for(i=0;i<ps.length;i++)if(ms[i].length===6)return ps[i];return null;}
function readDom(g){var cs=g.querySelectorAll(".card"),o=[];for(var i=0;i<cs.length&&i<6;i++){var c=cs[i],h=c.querySelector("h1,h2,h3,h4,h5,.t,.title"),p=c.querySelector("p");o.push({t:norm(h&&h.textContent),d:norm(p&&p.textContent)});}return (o.length===6&&o[0].t)?o:null;}
var sec=null,cards=[],nums=[],titles=[],descs=[],cps=[],hS=null,hE=null,svg=null,pathEl=null,tgGlow=null,tgTrail=null,truck=null;
var L=0,CD=[0,0,0,0,0,0],legLen=[0,0,0,0,0,0],legT=[0,0,0,0,0,0];
var cur=-1,raf=0,lastTs=null,elapsed=0,inView=false,revealed=false,Rq=0,DOMD=null,lastL="";
function icon(i){var s=se("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"}),a=ICONS[i]||[];for(var k=0;k<a.length;k++)s.appendChild(se("path",{d:a[k]}));return s;}
function makeCard(i){var a=el("article","avw-card"),sp=el("span","avw-spot"),n=el("span","avw-num",pad(i+1)),ic=el("span","avw-ico"),t=el("h3","avw-t",""),d=el("p","avw-d","");a.setAttribute("data-i",i);ic.appendChild(icon(i));a.appendChild(sp);a.appendChild(n);a.appendChild(ic);a.appendChild(t);a.appendChild(d);cards.push(a);nums.push(n);titles.push(t);descs.push(d);return a;}
function makeSec(){sec=el("section","avw");sec.setAttribute("data-avw","1");var box=el("div","avw__in"),hd=el("div","avw__head"),h=el("h2","avw__h"),w=el("div","avw__wrap"),g=el("div","avw__grid"),i;hS=el("span",null,HEAD.en[0]);hE=el("em",null,HEAD.en[1]);h.appendChild(hS);h.appendChild(document.createTextNode(" "));h.appendChild(hE);hd.appendChild(h);svg=se("svg",{class:"avw__svg","aria-hidden":"true"});for(i=0;i<6;i++)g.appendChild(makeCard(i));w.appendChild(svg);w.appendChild(g);box.appendChild(hd);box.appendChild(w);sec.appendChild(box);}
function paint(){var l=lang(),H=HEAD[l]||HEAD.en,F=fromTx(l)||fromTx("en")||DOMD||FB;if(!F)return;hS.textContent=H[0];hE.textContent=H[1];for(var i=0;i<6;i++){var o=F[i]||F[0]||{};titles[i].textContent=o.t||"";descs[i].textContent=o.d||"";nums[i].textContent=pad(i+1);}}
function isClean(a){var k=a.children;if(!k||k.length!==5)return false;return k[0].className==="avw-spot"&&k[1].className==="avw-num"&&k[2].className==="avw-ico"&&k[3].className==="avw-t"&&k[4].className==="avw-d"&&k[2].querySelectorAll("svg").length===1;}
function normalize(){
for(var i=0;i<6;i++){
var a=cards[i];if(isClean(a))continue;
var t=titles[i]?titles[i].textContent:"",d=descs[i]?descs[i].textContent:"";
while(a.firstChild)a.removeChild(a.firstChild);
var sp=el("span","avw-spot"),n=el("span","avw-num",pad(i+1)),ic=el("span","avw-ico"),tt=el("h3","avw-t",t),dd=el("p","avw-d",d);
ic.appendChild(icon(i));
a.appendChild(sp);a.appendChild(n);a.appendChild(ic);a.appendChild(tt);a.appendChild(dd);
nums[i]=n;titles[i]=tt;descs[i]=dd;
}
}
function heal(){for(var i=0;i<6;i++){if(!isClean(cards[i])){normalize();return;}}}
function roundPath(p,R){if(!p||p.length<2)return "";var d="M"+f(p[0][0])+" "+f(p[0][1]);for(var i=1;i<p.length-1;i++){var a=p[i-1],b=p[i],c=p[i+1],v1x=b[0]-a[0],v1y=b[1]-a[1],v2x=c[0]-b[0],v2y=c[1]-b[1],l1=Math.sqrt(v1x*v1x+v1y*v1y),l2=Math.sqrt(v2x*v2x+v2y*v2y);if(l1<1||l2<1){d+=" L"+f(b[0])+" "+f(b[1]);continue;}var rr=Math.min(R,l1/2,l2/2),ax=b[0]-v1x/l1*rr,ay=b[1]-v1y/l1*rr,bx=b[0]+v2x/l2*rr,by=b[1]+v2y/l2*rr;d+=" L"+f(ax)+" "+f(ay)+" Q"+f(b[0])+" "+f(b[1])+" "+f(bx)+" "+f(by);}var e=p[p.length-1];return d+" L"+f(e[0])+" "+f(e[1]);}
function build(){
if(!sec)return;
var wrapEl=sec.querySelector(".avw__wrap"),grid=sec.querySelector(".avw__grid"),wr=wrapEl.getBoundingClientRect(),gr=grid.getBoundingClientRect(),ox=gr.left-wr.left,oy=gr.top-wr.top,R=[],i,r,cc,k,rw,dd;
for(i=0;i<6;i++){var c=cards[i];R.push({l:ox+c.offsetLeft,t:oy+c.offsetTop,r:ox+c.offsetLeft+c.offsetWidth,b:oy+c.offsetTop+c.offsetHeight});cards[i].classList.remove("is-on");}
for(i=0;i<6;i++){R[i].cx=(R[i].l+R[i].r)/2;R[i].cy=(R[i].t+R[i].b)/2;}
cur=-1;
var idx=[0,1,2,3,4,5].sort(function(a,b){return R[a].t-R[b].t||R[a].l-R[b].l;}),rows=[],pts=[],pc=[],xl,xl2,xr,xr1,yt,lanes=[],rets=[],C,nR;
for(i=0;i<6;i++){k=idx[i];rw=rows[rows.length-1];if(rw&&Math.abs(R[k].t-rw.t)<14){rw.items.push(k);rw.b=Math.max(rw.b,R[k].b);}else rows.push({t:R[k].t,b:R[k].b,items:[k]});}
C=rows[0].items.length;nR=rows.length;
function P(x,y){pts.push([x,y]);}
if(C===1){xl=R[0].l-PAD;xl2=xl-22;for(i=0;i<6;i++){P(xl,R[i].cy);pc[i]={x:xl,y:R[i].cy};}P(xl,R[5].cy+34);P(xl2,R[5].cy+34);P(xl2,R[0].cy-34);P(xl,R[0].cy-34);P(xl,R[0].cy);}
else{var minL=1e9,maxR=-1e9;for(i=0;i<6;i++){minL=Math.min(minL,R[i].l);maxR=Math.max(maxR,R[i].r);}xl=minL-PAD-2;xr1=maxR+16;xr=maxR+34;yt=rows[0].t-38;for(r=0;r<nR;r++){lanes.push(rows[r].b+PAD);if(r<nR-1)rets.push(rows[r+1].t-PAD);}for(cc=0;cc<C;cc++){i=rows[0].items[cc];P(R[i].cx,lanes[0]);pc[i]={x:R[i].cx,y:lanes[0]};}P(xr1,lanes[0]);for(r=1;r<nR;r++){P(xr1,rets[r-1]);P(xl,rets[r-1]);P(xl,lanes[r]);for(cc=0;cc<C;cc++){i=rows[r].items[cc];P(R[i].cx,lanes[r]);pc[i]={x:R[i].cx,y:lanes[r]};}P(r<nR-1?xr1:xr,lanes[r]);}P(xr,yt);P(xl,yt);P(xl,lanes[0]);i=rows[0].items[0];P(R[i].cx,lanes[0]);}
var d=roundPath(pts,26);
while(svg.firstChild)svg.removeChild(svg.firstChild);
pathEl=se("path",{d:d,class:"avw-sp"});tgGlow=se("path",{d:"",class:"avw-tg"});tgTrail=se("path",{d:"",class:"avw-tr"});
svg.appendChild(pathEl);svg.appendChild(tgGlow);svg.appendChild(tgTrail);cps=[];
for(i=0;i<6;i++){var q=pc[i];if(!q)continue;var gg=se("g",{class:"avw-cp"}),sx=(C===1)?R[i].l:R[i].cx,sy=(C===1)?R[i].cy:q.y;gg.appendChild(se("line",{x1:f(sx),y1:f(sy),x2:f(q.x),y2:f(q.y),class:"avw-stub"}));gg.appendChild(se("circle",{cx:f(q.x),cy:f(q.y),r:13,class:"avw-hl"}));gg.appendChild(se("circle",{cx:f(q.x),cy:f(q.y),r:5,class:"avw-rip"}));gg.appendChild(se("circle",{cx:f(q.x),cy:f(q.y),r:4.5,class:"avw-dot"}));svg.appendChild(gg);cps[i]=gg;}
truck=se("g",{class:"avw-trk"});truck.appendChild(se("circle",{cx:0,cy:0,r:18,fill:"#FFCA43","fill-opacity":"0.14"}));truck.appendChild(se("rect",{x:-19,y:-8,width:27,height:16,rx:3.4,fill:"#FFCA43"}));truck.appendChild(se("rect",{x:8,y:-6.4,width:12,height:12.8,rx:3,fill:"#FFE08A"}));truck.appendChild(se("rect",{x:-16,y:-9.8,width:5,height:2.8,rx:1.2,fill:"#0A1530"}));truck.appendChild(se("rect",{x:-16,y:7,width:5,height:2.8,rx:1.2,fill:"#0A1530"}));truck.appendChild(se("rect",{x:0.5,y:-9.8,width:5,height:2.8,rx:1.2,fill:"#0A1530"}));truck.appendChild(se("rect",{x:0.5,y:7,width:5,height:2.8,rx:1.2,fill:"#0A1530"}));svg.appendChild(truck);
L=pathEl.getTotalLength()||1;
var bd=[1e9,1e9,1e9,1e9,1e9,1e9],N=720,pt,z;
for(i=0;i<N;i++){pt=pathEl.getPointAtLength(L*i/N);for(z=0;z<6;z++){q=pc[z];if(!q)continue;dd=Math.abs(pt.x-q.x)+Math.abs(pt.y-q.y);if(dd<bd[z]){bd[z]=dd;CD[z]=L*i/N;}}}
CD[0]=0;for(i=1;i<6;i++)if(CD[i]<CD[i-1]+4)CD[i]=CD[i-1]+4;
var sum=0,trav=Math.max(1200,CYCLE-6*DWELL);
for(i=0;i<6;i++){legLen[i]=i<5?CD[i+1]-CD[i]:L-CD[5];if(legLen[i]<1)legLen[i]=1;sum+=legLen[i];}
for(i=0;i<6;i++)legT[i]=Math.max(1,trav*legLen[i]/sum);
setTrail(0);
}
function seg(a,b,n){if(b-a<0.6)return "";var d="",i,p;a=Math.max(0,Math.min(L,a));b=Math.max(0,Math.min(L,b));for(i=0;i<=n;i++){p=pathEl.getPointAtLength(a+(b-a)*i/n);d+=(i?" L":"M")+f(p.x)+" "+f(p.y);}return d;}
function setTrail(pos){if(!L||!tgTrail||!tgGlow)return;var T=Math.min(TRAIL,L*0.3),a=pos-T,b=pos,d="";if(a<0){d=seg(a+L,L,8)+" "+seg(0,b,10);}else{d=seg(a,b,14);}tgGlow.setAttribute("d",d);tgTrail.setAttribute("d",d);}
function setActive(i){if(i===cur)return;if(cur>=0){cards[cur].classList.remove("is-on");if(cps[cur])cps[cur].classList.remove("is-on");}cur=i;if(i>=0){cards[i].classList.add("is-on");if(cps[i])cps[i].classList.add("is-on");}}
function render(pos){if(!L||!truck)return;setTrail(pos);var p1=pathEl.getPointAtLength(pos%L),p2=pathEl.getPointAtLength((pos+8)%L),ang=Math.atan2(p2.y-p1.y,p2.x-p1.x)*180/Math.PI;truck.setAttribute("transform","translate("+f(p1.x)+" "+f(p1.y)+") rotate("+f(ang)+")");var best=-1,bd=1e9;for(var i=0;i<6;i++){var d2=Math.abs(pos-CD[i]);if(d2>L/2)d2=L-d2;if(d2<bd){bd=d2;best=i;}}setActive(bd<=ACT_R?best:-1);}
function posAt(t){var acc=0;for(var i=0;i<6;i++){if(t<acc+DWELL)return CD[i];acc+=DWELL;var lt=legT[i]||1;if(t<acc+lt)return CD[i]+legLen[i]*((t-acc)/lt);acc+=lt;}return L;}
function draw(){render(posAt(RM.matches?0:elapsed));if(RM.matches)setActive(-1);}
function frame(ts){raf=0;if(!inView||RM.matches)return;if(lastTs===null)lastTs=ts;var dt=Math.min(90,ts-lastTs);lastTs=ts;elapsed=(elapsed+dt)%CYCLE;render(posAt(elapsed));raf=requestAnimationFrame(frame);}
function start(){if(!raf&&inView&&!RM.matches){lastTs=null;raf=requestAnimationFrame(frame);}}
function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
function reveal(){if(revealed)return;revealed=true;for(var i=0;i<6;i++)(function(k){setTimeout(function(){cards[k].classList.add("is-in");},RM.matches?0:k*70);})(i);}
function chk(){var l=lang();if(l!==lastL){lastL=l;paint();heal();build();draw();}}
function hover(){for(var i=0;i<6;i++)(function(a){a.addEventListener("mouseenter",function(){a.classList.add("is-hov");});a.addEventListener("mouseleave",function(){a.classList.remove("is-hov");a.style.transform="";a.style.removeProperty("--mx");a.style.removeProperty("--my");});a.addEventListener("mousemove",function(e){var r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;a.style.setProperty("--mx",(x*100).toFixed(1)+"%");a.style.setProperty("--my",(y*100).toFixed(1)+"%");if(RM.matches){a.style.transform="translateY(-6px)";return;}var ry=(x-0.5)*10,rx=(0.5-y)*10;a.style.transform="translateY(-6px) perspective(900px) rotateX("+rx.toFixed(2)+"deg) rotateY("+ry.toFixed(2)+"deg)";});})(cards[i]);}
function reflow(){if(Rq)cancelAnimationFrame(Rq);Rq=requestAnimationFrame(function(){Rq=0;build();draw();});}
function init(){
var g=findOld();if(!g){console.warn("[avw] 6 cards introuvable");return;}
DOMD=readDom(g);
var osec=g.closest("section")||g,tgt=osec,p=g;
if(osec.querySelectorAll(".card").length!==6){while(p.parentElement&&p.parentElement!==osec&&p.parentElement.querySelectorAll(".card").length===6)p=p.parentElement;tgt=p;}
makeSec();if(tgt.id)sec.id=tgt.id;tgt.parentNode.replaceChild(sec,tgt);
paint();normalize();lastL=lang();hover();
var junk=document.querySelectorAll(".avw,.azv,.azj,.about-values");for(var j=0;j<junk.length;j++){if(junk[j]!==sec&&junk[j].parentNode)junk[j].parentNode.removeChild(junk[j]);}
window.addEventListener("resize",reflow,{passive:true});
if(window.ResizeObserver){var ro=new ResizeObserver(reflow);ro.observe(sec.querySelector(".avw__grid"));}
if(window.IntersectionObserver){new IntersectionObserver(function(e){inView=e[0].isIntersecting;if(inView){reveal();start();}else stop();},{threshold:0.06}).observe(sec);}else{inView=true;reveal();start();}
new MutationObserver(chk).observe(document.documentElement,{attributes:true,attributeFilter:["lang","class"]});setInterval(chk,800);
if(window.MutationObserver){var mt=0;new MutationObserver(function(){if(mt)return;mt=setTimeout(function(){mt=0;heal();},180);}).observe(sec.querySelector(".avw__grid"),{childList:true,subtree:true});}
if(RM.matches)reveal();
requestAnimationFrame(function(){requestAnimationFrame(function(){heal();build();draw();if(RM.matches)reveal();console.log("[avw] v7 ok cards="+cards.length);});});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){heal();build();draw();});
}
init();
})();
