(function(){
  var tries=0,removed=0;
  function clean(){
    var m=document.querySelector(".about__media");
    if(!m)return 0;
    if(!m.querySelector(".azh"))return 0;
    var h=m.getBoundingClientRect().height;
    var list=m.querySelectorAll("img,picture,figure,video"),i,el,n=0;
    for(i=0;i<list.length;i++){
      el=list[i];
      if(el.closest(".azh")||el.querySelector(".azh"))continue;
      if(el.parentNode){el.parentNode.removeChild(el);n++;}
    }
    if(n){
      if(h>80)m.style.minHeight=Math.round(h)+"px";
      removed+=n;
      console.log("[azc v2] ok | removed="+n+" | h="+Math.round(h));
    }
    return n;
  }
  function tick(){tries++;clean();if(tries<40)setTimeout(tick,250);else console.log("[azc v2] fin | total="+removed);}
  if(document.readyState!=="loading")tick();else document.addEventListener("DOMContentLoaded",tick);
})();
