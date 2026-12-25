(function(){
  var CLS="az-gold",RE=/AFRICAZON/,logged=false;
  var SEL="header,footer,script,style,.azh,.about__media,.az-gold";
  function wrap(root){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false);
    var nodes=[],n,k=0;
    while((n=w.nextNode())){if(n.nodeValue&&n.nodeValue.indexOf("AFRICAZON")>-1){var p=n.parentElement;if(p&&!p.closest(SEL))nodes.push(n);}}
    nodes.forEach(function(node){
      var parts=node.nodeValue.split(RE),frag=document.createDocumentFragment(),i,s;
      if(parts.length<2)return;
      for(i=0;i<parts.length;i++){
        if(parts[i])frag.appendChild(document.createTextNode(parts[i]));
        if(i<parts.length-1){s=document.createElement("span");s.className=CLS;s.textContent="AFRICAZON";frag.appendChild(s);k++;}
      }
      node.parentNode.replaceChild(frag,node);
    });
    return k;
  }
  function run(){var root=document.querySelector("main")||document.body;if(!root)return;var k=wrap(root);
    if(!logged){logged=true;console.log("[azg] ok | wraps="+k);}}
  function boot(){run();setTimeout(run,900);setTimeout(run,1800);}
  if(document.readyState!=="loading")boot();else document.addEventListener("DOMContentLoaded",boot);
  window.addEventListener("load",run);
  var t;
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,350);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
