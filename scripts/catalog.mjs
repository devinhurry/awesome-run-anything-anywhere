import {readFileSync as read, writeFileSync as write, readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {render,library,routeMatrix,visibleCatalog,projectName} from '../arcade/catalog.mjs';
const root=new URL('../',import.meta.url), path=name=>new URL(name,root);
const catalog=visibleCatalog(JSON.parse(read(path('catalog.json'),'utf8')));
const ids=new Set(catalog.projects.map(p=>p.id));
assert.equal(ids.size,catalog.projects.length,'duplicate project ID');
const check=process.argv.includes('--check');
// Data model: one record per project x host platform. Compound host labels
// (Windows / Linux / macOS) and split Apple-mobile labels (iOS, iPad,
// iPhone) are not allowed; Apple mobile merges as iOS / iPadOS.
for(const row of catalog.guests)for(const g of row.groups){
 const label=g.label.en;
 assert(!/^(?:Windows|Linux|macOS|Android|SteamOS|Switch|Xbox)(?: \/ (?:Windows|Linux|macOS|Android|SteamOS|Switch|Xbox))+(?: \([^)]*\))?$/.test(label),'compound host label, split per platform: '+row.label.en+' -> '+label);
 assert(!/^(?:iOS|iPad|iPhone|iPhone \/ iPad)$/.test(label),'Apple mobile host must merge as iOS / iPadOS: '+row.label.en+' -> '+label);
}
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

// Cache keys prevent an older browser module from meeting a newer catalog or schema.
// FNV-1a is a change detector only; this is not an integrity or security check.
function cacheKey(source){
 let h=2166136261; for(let i=0;i<source.length;i++)h=Math.imul(h^source.charCodeAt(i),16777619);
 return (h>>>0).toString(16).padStart(8,'0');
}
function wire(file,replacements){
 const old=read(path(file),'utf8');
 let result=old;
 for(const [re,asset,target] of replacements){
   assert.equal([...result.matchAll(re)].length,1,'missing or ambiguous asset reference: '+asset);
   result=result.replace(re,asset+'?v='+cacheKey(read(path(target),'utf8')));
 }
 if(check)assert.equal(result===old,true,file+' cache keys are stale');
 else if(result!==old)write(path(file),result);
}
const registry=Object.create(null), activeIds=new Map(catalog.projects.map(p=>[p.id,projectName(p,'en')]));
for(const f of readdirSync(path('compat/')).sort()){
 const id=f.replace(/\.json$/,'');if(!f.endsWith('.json')||!activeIds.has(id))continue;
 const snap=JSON.parse(read(path('compat/'+f),'utf8'));
 assert(snap.version===1&&snap.project===id&&Array.isArray(snap.games),'invalid compatibility snapshot '+f);
 registry[id]=activeIds.get(id);
}
const registryFile=path('arcade/games.mjs'),currentRegistry=read(registryFile,'utf8');
const registryPattern=/^const snapshotProjects=.*; \/\/ generated compatibility registry$/m;
assert(registryPattern.test(currentRegistry),'missing snapshot registry');
const nextRegistry=currentRegistry.replace(registryPattern,()=>`const snapshotProjects=${JSON.stringify(registry)}; // generated compatibility registry`);
if(check)assert.equal(currentRegistry===nextRegistry,true,'compatibility registry is stale');else if(currentRegistry!==nextRegistry)write(registryFile,nextRegistry);
wire('arcade/project-mark.mjs',[[/\.\/project-icons\/index\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./project-icons/index.mjs','arcade/project-icons/index.mjs']]);
wire('arcade/games.mjs',[[/\.\/evidence\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./evidence.mjs','arcade/evidence.mjs'],[/\.\/primary-evidence\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./primary-evidence.mjs','arcade/primary-evidence.mjs'],[/\.\/issue-evidence\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./issue-evidence.mjs','arcade/issue-evidence.mjs'],[/\.\/search\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./search.mjs','arcade/search.mjs'],[/\.\/compat\/game-icons\.json(?:\?v=[a-f0-9]+)?(?=')/g,'./compat/game-icons.json','compat/game-icons.json']]);
wire('games.html',[[/arcade\/games\.mjs(?:\?v=[a-f0-9]+)?(?=")/g,'arcade/games.mjs','arcade/games.mjs'],[/arcade\/style\.css(?:\?v=[a-f0-9]+)?(?=")/g,'arcade/style.css','arcade/style.css']]);
wire('arcade/app.js',[[/\.\/evidence\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./evidence.mjs','arcade/evidence.mjs'],[/\.\/search\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./search.mjs','arcade/search.mjs'],[/\.\/keyboard\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./keyboard.mjs','arcade/keyboard.mjs'],[/\.\/games\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./games.mjs','arcade/games.mjs'],[/\.\/project-mark\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./project-mark.mjs','arcade/project-mark.mjs'],[/\.\/catalog\.mjs(?:\?v=[a-f0-9]+)?(?=')/g,'./catalog.mjs','arcade/catalog.mjs'],[/\.\/catalog\.json(?:\?v=[a-f0-9]+)?(?=')/g,'./catalog.json','catalog.json'],[/\.\/compat\/coverage\.json\?v=[a-f0-9]+(?=')/g,'./compat/coverage.json','compat/coverage.json']]);
wire('index.html',[[/arcade\/style\.css(?:\?v=[a-f0-9]+)?(?=")/g,'arcade/style.css','arcade/style.css'],[/arcade\/app\.js(?:\?v=[a-f0-9]+)?(?=")/g,'arcade/app.js','arcade/app.js']]);
