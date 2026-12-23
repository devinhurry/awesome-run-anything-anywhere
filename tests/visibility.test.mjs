import test from 'node:test';
import assert from 'node:assert/strict';
import {canonical,refresh} from '../scripts/activity.mjs';
import {hiddenByActivity,visibleCatalog,library,routeMatrix,render} from '../arcade/catalog.mjs';
import {readFileSync} from 'node:fs';
const p={id:'x'};
const hidden=(stars,lastCommit,asOf='2026-12-21')=>hiddenByActivity(p,{asOf,records:{x:{stars,lastCommit}}});
test('strict calendar-year and star boundaries; unknowns stay visible',()=>{
 assert(hidden(49,'2025-12-20T23:59:59Z'));assert(!hidden(50,'2025-12-20T23:59:59Z'));
 assert(!hidden(49,'2025-12-21T00:00:00Z'));assert(!hidden(0,'2026-12-20'));
 assert(hidden(0,'2023-02-27','2024-02-29'));assert(!hidden(0,'2023-02-28','2024-02-29'));
 assert(!hidden(null,'2020-01-01'));assert(!hidden(0,null));assert(!hidden(0,'invalid'));assert(!hiddenByActivity(p,{}));
});
test('only declared upstream repo roots count; missing or private stays unknown',()=>{
 const mk=(id,text)=>({id,en:{paragraphs:[text]}});
 const a=mk('one','[Source](https://github.com/a/b) [Compatibility](https://github.com/c/d)');
 const b=mk('two','[Source](https://github.com/a/c)');const bad=mk('extra','[Docs](https://github.com/d/e/blob/main/X)');const missing=mk('three','[Project](https://github.com/a/d)');
 assert.equal(canonical(a),'a/b');assert.equal(canonical(bad),null);
 assert.equal(canonical(mk('x','[Project source](https://github.com/tiann/iDroid)')),'tiann/iDroid');
 assert.equal(canonical(mk('x','[Project source](https://github.com/aurora-silicon)')),null);
 assert.equal(canonical(mk('x','[Source](https://github.com/tiann/iDroid) [Project source](https://github.com/virztilla/iDroid)')),null);
 assert.equal(canonical(mk('x','[Source](https://github.com/a/b) [Project](https://github.com/c/d)')),null);
 const result=refresh({projects:[a,b,bad,missing]},()=>({data:{r0:{isPrivate:false,nameWithOwner:'a/b',stargazerCount:49,defaultBranchRef:{name:'main',target:{committedDate:'2020-01-01T00:00:00Z'}}},r1:{isPrivate:true},r2:null},errors:[{type:'NOT_FOUND'}]}),'2026-12-21');
 assert.deepEqual(Object.keys(result.records),['one']);
 assert.throws(()=>refresh({projects:[a]},()=>({errors:[{type:'RATE_LIMITED'}]}),'2026-12-21'));
});
test('one policy filters website, bilingual generated project lists, both matrices without deleting source',()=>{
 const c=JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url)));
 c.activity={asOf:'2026-12-21',records:{droiddeck:{stars:49,lastCommit:'2020-01-01'}}};
 const f=visibleCatalog(c);assert.equal(c.projects.length,f.projects.length+1);
 for(const lang of ['en','zh']){
  assert(!library(f,lang).data.some(p=>p.name==='DroidDeck'));assert(!routeMatrix(f,lang).includes('#droiddeck'));
  const tmpl=readFileSync(new URL('../catalog-templates/'+lang+'.md.in',import.meta.url),'utf8');
  const output=render(f,tmpl,lang);assert(!output.includes('#### DroidDeck'));assert(!output.includes('](#droiddeck)'));
  assert(!JSON.stringify(f.overview).includes('DroidDeck'));assert(output.includes('#### Wine'));
 }
});
