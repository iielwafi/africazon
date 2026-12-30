import {runInNewContext} from 'node:vm';
import {readFileSync,writeFileSync} from 'node:fs';
const origin='https://africazonlogistics.com';
const pages={
 index:['Transport international à Tanger | Africazon Logistics','Africazon Logistics organise le transport de marchandises depuis Tanger, au Maroc. Fret routier, maritime et aérien, express et coordination douanière.'],
 about:['Entreprise de logistique à Tanger | Africazon Logistics','Découvrez Africazon Logistics, notre équipe à Tanger et notre approche du transport international de marchandises au départ du Maroc.'],
 services:['Fret routier, maritime et aérien au Maroc | Africazon Logistics','Comparez les solutions de transport de marchandises au Maroc et à l’international, du groupage à la livraison express, avec entreposage et suivi douanier.'],
 network:['Transport Maroc–Europe et réseau international | Africazon Logistics','Consultez les liaisons de transport entre le Maroc, l’Espagne, la France et les autres destinations et les solutions disponibles par corridor.'],
 contact:['Devis de transport à Tanger | Africazon Logistics','Contactez notre équipe à Tanger pour un devis de transport. Indiquez le trajet, la date de chargement, le poids et le nombre de palettes.']
};
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const path=(p,fr)=>fr?'fr-'+p+'.html':p==='index'?'':p+'.html';
const why=readFileSync('assets/why-i18n.js','utf8').match(/var T = (\{[^]*?\n  \});/)[1];
const stats=runInNewContext('('+why+')');
const urls=[];
for(const [p,[frTitle,frDesc]] of Object.entries(pages)){
 const source=readFileSync('dist/'+p+'.html','utf8');
 const ctx={window:{}};
 for(const [,file] of source.matchAll(/src="(assets\/i18n[\w-]*\.js)/g))
   runInNewContext(readFileSync(file,'utf8'),ctx);
 const dict=ctx.window.AZ_I18N;
 const variants=[false,true].map(fr=>origin+'/'+path(p,fr));
 const links=['en','fr','x-default'].map((lang,i)=>'<link rel="alternate" hreflang="'+lang+'" href="'+variants[i%2]+'">').join('\n');
 for(const [i,url] of variants.entries()){
  const fr=i===1;
  let html=source.replace(/<html lang="en">/,'<html lang="'+(fr?'fr':'en')+'" data-page-key="'+p+'">')
    .replace(/<link rel="canonical"[^>]+>/,'<link rel="canonical" href="'+url+'">\n'+links)
    .replace(/<meta property="og:url"[^>]+>/,'<meta property="og:url" content="'+url+'">')
    .replace('assets/i18n.js?v=2','assets/i18n.js?v=3')
    .replace('assets/i18n-index.js?v=3','assets/i18n-index.js?v=4')
    .replace(/(data-w="([^"]+)">)[^<]*/g,(all,start,key)=>start+esc(stats[fr?'fr':'en'][key]))
    .replace('assets/site.js?v=4','assets/site.js?v=seo1')
    .replace(/<([\w-]+)([^>]*\sdata-t="([^"]+)"[^>]*)>[^<]*<\/\1>/g,(all,tag,attrs,k)=>
      dict[k]?.[i] ? '<'+tag+attrs+'>'+esc(dict[k][i])+'</'+tag+'>' : all);
  if(fr) html=html.replace(/<title[^>]*>.*?<\/title>/,'<title>'+esc(frTitle)+'</title>')
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g,'$1'+esc(frDesc))
    .replace(/(<meta property="og:title" content=")[^"]*/,'$1'+esc(frTitle))
    .replace(/href="(index|about|contact|network|services)\.html/g,'href="fr-$1.html')
    .replace('Beyond Borders.','Au-delà des frontières.').replace('Connected by AFRICAZON.','Avec AFRICAZON.')
    .replace('Explore services','Explorer les services').replaceAll('Company profile','Présentation de l’entreprise')
    .replace('Connecting Africa to the World. Enable JavaScript to browse the site, switch languages and request a quote.','Activez JavaScript pour demander un devis.');
  const nav=Object.keys(pages).map(key=>'<a href="'+(path(key,fr)||'./')+'">'+esc(dict['nav.'+(key==='index'?'home':key)][i])+'</a>').join(' · ');
  html=html.replace(/(<(?:header|div) id="site-header">)(?:<noscript>.*?<\/noscript>)?/, '$1<nav>'+nav+'</nav>');
  if(p==='index')html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'Africazon Logistics',url:origin+'/'})+'</script>\n</head>');
  if(p==='services' && !html.includes(esc(dict['s1.desc'][i])))throw Error('Missing service text');
  html=html.replace('</head>','<link rel="stylesheet" href="assets/analytics.css?v=1"></head>')
    .replace('assets/site.js?v=seo1','assets/site.js?v=seo3')
    .replace('assets/quote-mail.js?v=6','assets/quote-mail.js?v=7')
    .replace('</body>','<script defer src="assets/analytics.js?v=1"></script></body>');
  writeFileSync('dist/'+(path(p,fr)||'index.html'),html);
  urls.push(url);
 }
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n');
