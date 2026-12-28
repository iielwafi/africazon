import { mkdirSync, copyFileSync, readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';

const preview = 'https://africazonlogistics.netlify.app';
const primary = process.env.URL?.replace(/\/$/, '');
const origin = ['https://africazonlogistics.com','https://www.africazonlogistics.com'].includes(primary) ? primary : preview;
const pages = ['index','about','services','network','contact','launch'];
mkdirSync('dist/assets',{recursive:true});
for(const file of [...pages.map(p=>p+'.html'),'_headers','robots.txt','sitemap.xml']){
  const data = readFileSync(file,'utf8').replaceAll(preview,origin);
  writeFileSync('dist/'+file,data);
}
for(const dir of ['','img/','company/','destinations/']){
  mkdirSync('dist/assets/'+dir,{recursive:true});
  for(const file of readdirSync('assets/'+dir)){
    if(!/^[\w.-]+\.(css|js|jpg|png|webp|pdf|txt)$/i.test(file))continue;
    const path='assets/'+dir+file;
    copyFileSync(path,'dist/'+path);
  }
}
for(const page of pages){
  const html=readFileSync('dist/'+page+'.html','utf8');
  for(const [,path] of html.matchAll(/(?:src|href)="(assets\/[^"?#]+)/g)){
    if(!existsSync('dist/'+path))throw Error('Missing asset: '+path);
  }
}
console.log('Public site built for '+origin);
