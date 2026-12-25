/* GL4 */
(function(){
'use strict';
var D=document;
if(window.__azGlass)return;window.__azGlass=true;
function go(){
var h=D.querySelector('#site-header .header') || D.querySelector('header');
if(!h){var a=[].slice.call(D.body.children);
h=a.filter(function(e){var s=getComputedStyle(e);
return (s.position==='fixed'||s.position==='sticky')&&e.getBoundingClientRect().top<3&&e.offsetHeight>40&&e.offsetHeight<170;})[0];}
if(!h){console.log('[glass] header introuvable');return;}
if(h.classList.contains('az-glass'))return;
h.classList.add('az-glass');
console.log('[glass] ok | h='+h.offsetHeight);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,700);
})();
