document.addEventListener("DOMContentLoaded",()=>{
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 if(location.pathname.endsWith("/services-preview.html")) all('a[href^="services.html"]').forEach(a=>{
   if(a.matches(".nav a,.drawer a"))a.classList.add("active");
   a.href=a.getAttribute("href").replace("services.html","services-preview.html");
 });
 const copy={en:["Explore services","Company profile","Drag to rotate","Cover","Download"],fr:["Nos services","Présentation de l’entreprise","Faire pivoter","Couverture","Télécharger"],es:["Ver servicios","Perfil de la empresa","Arrastra para girar","Portada","Descargar"]};
 function translate(){
   const strings=copy[document.documentElement.lang]||copy.en;
   ["explore","profile","drag","cover","download"].forEach((key,i)=>all('[data-copy="'+key+'"]').forEach(el=>el.textContent=strings[i]));
 }
 translate();
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 const scene=q(".scene"),cargo=q(".cargo"),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
 all(".side").forEach(face=>face.innerHTML="<small>AZLU 207 410 / 4</small><b>AFRICAZON</b><span>LOGISTICS</span>");
 all(".end").forEach(face=>face.innerHTML="<small>42G1</small>");
 let x,y,angle=-29,pitch=-15,visible=true;
 function paint(t=0){
   const moving=x===undefined&&!reduce;
   cargo.style.transform="translateY("+(moving?Math.sin(t/900)*7:0)+"px) rotateX("+pitch+"deg) rotateY("+(angle+(moving?Math.sin(t/2300)*9:0))+"deg)";
 }
 function tick(t){if(visible&&x===undefined)paint(t);requestAnimationFrame(tick)}
 if(!reduce)requestAnimationFrame(tick);
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(scene);
 scene.onpointerdown=e=>{scene.setPointerCapture(e.pointerId);x=e.clientX;y=e.clientY};
 scene.onpointermove=e=>{
   if(x===undefined)return;
   angle+=(e.clientX-x)*.5;pitch=Math.min(32,Math.max(-40,pitch-(e.clientY-y)*.25));
   x=e.clientX;y=e.clientY;paint();
 };
 scene.onlostpointercapture=()=>{x=undefined};
 scene.onkeydown=e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();angle+=e.key==="ArrowRight"?15:-15;paint()}};
 const rows=all(".freight article"),rail=q(".rail"),exhibit=q(".exhibit");
 const line=q(".progress-line");
 let index=0,inView=false,elapsed=0,last=performance.now();
 const tabs=rows.map((row,i)=>{
   const button=document.createElement("button");
   button.innerHTML=row.querySelector("h3").innerHTML;
   button.setAttribute("aria-controls",row.id);
   button.onclick=()=>select(i);
   rail.append(button);return button;
 });
 function select(i,manual=true){
   index=(i+rows.length)%rows.length;
   elapsed=0;line.style.transform="scaleX(0)";
   rows.forEach((r,k)=>{
     r.classList.toggle("current",k===index);
     r.inert=k!==index;
     tabs[k].setAttribute("aria-pressed",String(k===index));
   });
   const b=tabs[index];
   rail.scrollTo({left:rail.scrollLeft+b.getBoundingClientRect().left-rail.getBoundingClientRect().left-rail.clientWidth/2+b.offsetWidth/2,behavior:reduce?"instant":"smooth"});
   q(".controls strong").textContent="0"+(index+1)+" / 07";
   if(manual)history.replaceState(null,"","#"+rows[index].id);
 }
 all(".controls button").forEach((b,i)=>b.onclick=()=>select(index+(i?1:-1)));
 function fromHash(){
   const i=rows.findIndex(r=>"#"+r.id===location.hash);
   if(i>=0){select(i,false);q("#explore").scrollIntoView()}
 }
 window.addEventListener("hashchange",fromHash);
 select(0,false);fromHash();
 new IntersectionObserver(([e])=>inView=e.isIntersecting,{threshold:.12}).observe(exhibit);
 setInterval(()=>{
   const now=performance.now(),dt=Math.min(200,now-last);last=now;
   if(!inView||document.hidden||reduce||document.body.classList.contains("modal-open")||q(".freight").matches(":focus-within"))return;
   elapsed+=dt;
   if(elapsed>=7000)select(index+1,false);
   line.style.transform="scaleX("+elapsed/7000+")";
 },60);
 const book=q(".book"),spread=q(".spread"),zoom=q("#zoom-page");
 const [back,forward]=all(".pager button");
 const sheets=[[],[1],...Array.from({length:10},(_,i)=>[2*i+2,2*i+3])];
 let pos=0,busy=false,onscreen=false,timer,origin;
 const pad=n=>String(n).padStart(2,"0");
 function sheet(i){
   if(!i)return q("#jacket").content.firstElementChild.cloneNode(true);
   const el=document.createElement("div");
   el.className="sheet paper";
   if(i===1)el.classList.add("title-page");
   el.innerHTML='<small>AFRICAZON &nbsp; / &nbsp; LOGISTICS</small>';
   for(const n of sheets[i]){
     const img=new Image();
     img.alt="Africazon · "+n;img.src="assets/company/page-"+pad(n)+".jpg";
     img.draggable=false;el.append(img);
   }
   const foot=document.createElement("small");
   foot.textContent=sheets[i].map(pad).join(" — ")+"   /   21";
   el.append(foot);return el;
 }
 function schedule(){
   clearTimeout(timer);
   if(onscreen&&!reduce&&!busy&&!document.hidden&&!zoom.open)
     timer=setTimeout(()=>turn(1),pos>1?8500:5500);
 }
 function controls(){
   const lang=copy[document.documentElement.lang]||copy.en;
   q(".pager output").textContent=pos?sheets[pos].map(pad).join("–")+" / 21":lang[3];
   book.classList.toggle("still",reduce);
 }
 async function turn(dir){
   if(busy)return;
   busy=true;clearTimeout(timer);
   const next=(pos+dir+sheets.length)%sheets.length;
   const incoming=sheet(next),outgoing=spread.firstElementChild;
   await Promise.all([...incoming.querySelectorAll("img")].map(img=>img.decode().catch(()=>{})));
   if(dir>0)spread.prepend(incoming);else spread.append(incoming);
   if(!reduce){
     const leaf=dir>0?outgoing:incoming;
     const frames=[{transform:"rotateY(0deg)",opacity:1},{transform:"rotateY(-78deg)",opacity:1,offset:.63},{transform:"rotateY(-125deg)",opacity:0}];
     await leaf.animate(frames,{duration:950,direction:dir>0?"normal":"reverse",easing:"ease-in-out",fill:"both"}).finished;
     leaf.getAnimations().filter(a=>!a.animationName).forEach(a=>a.cancel());
   }
   outgoing.remove();pos=next;busy=false;controls();schedule();
 }
 spread.append(sheet(0));controls();
 new MutationObserver(controls).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 new IntersectionObserver(([entry])=>{onscreen=entry.intersectionRatio>=.35;schedule()},{threshold:[0,.35]}).observe(book);
 document.addEventListener("visibilitychange",schedule);
 back.onclick=()=>turn(-1);forward.onclick=()=>turn(1);
 book.onkeydown=e=>{if(["ArrowRight","ArrowLeft"].includes(e.key)){e.preventDefault();turn(e.key==="ArrowRight"?1:-1)}};
 spread.ondragstart=()=>false;
 spread.onpointerdown=e=>{origin={x:e.clientX,target:e.target};spread.setPointerCapture(e.pointerId);clearTimeout(timer)};
 spread.onpointercancel=schedule;
 spread.onpointerup=e=>{
   if(!origin||busy)return;
   const dx=e.clientX-origin.x,img=origin.target;
   if(Math.abs(dx)>30)turn(dx<0?1:-1);
   else if(img.matches(".paper img")){
     q("#zoom-page img").src=img.src;zoom.showModal();
   }else turn(1);
   origin=null;
 };
 zoom.onclick=()=>zoom.close();zoom.onclose=schedule;
});
