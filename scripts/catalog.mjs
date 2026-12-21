import {readFileSync as read, writeFileSync as write} from 'node:fs';
import assert from 'node:assert/strict';
import {render,library,routeMatrix} from '../arcade/catalog.mjs';
const root=new URL('../',import.meta.url), path=name=>new URL(name,root);
const catalog=JSON.parse(read(path('catalog.json'),'utf8'));
const ids=new Set(catalog.projects.map(p=>p.id));
assert.equal(ids.size,catalog.projects.length,'duplicate project ID');
const check=process.argv.includes('--check');
for(const lang of ['en','zh']){
 const {data,ways}=library(catalog,lang);
 assert.equal(new Set(data.map(p=>p.id)).size,data.length,'duplicate heading anchor');
 for(const row of [...catalog.guests,...catalog.hostIndex])for(const g of row.groups){
   const slots=[...(g.description?.[lang]||'').matchAll(/\{(\d+)(?:\|[^}]*)?\}/g)].map(m=>+m[1]-1);
   assert(slots.every(i=>i>=0&&i<g.projects.length),'unknown localized reference: '+row.label[lang]);
   assert(g.projects.every(id=>ids.has(id)),'unknown project in '+row.label[lang]);
 }
 const output=render(catalog,read(path('catalog-templates/'+lang+'.md.in'),'utf8'),lang);
 assert(!output.includes('{{'),'unexpanded template');
 const filename=lang==='en'?'README.md':'README.zh-CN.md';
 if(check)assert.equal(read(path(filename),'utf8')===output,true,filename+' is stale; run node scripts/catalog.mjs');
 else write(path(filename),output);
 const matrixFile=lang==='en'?'MATRIX.md':'MATRIX.zh-CN.md', matrix=routeMatrix(catalog,lang);
 if(check)assert.equal(read(path(matrixFile),'utf8')===matrix,true,matrixFile+' is stale');
 else write(path(matrixFile),matrix);
 console.log(filename+': '+data.length+' projects; '+ways.size+' active source groups');
}
