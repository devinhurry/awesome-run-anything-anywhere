import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {library,routeMatrix,indexRows,localizeRoute,browseHost} from '../arcade/catalog.mjs';
const c=JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url)));
for(const lang of ['en','zh'])test(lang+' catalog preserves scoped routes',()=>{
 const {data,ways}=library(c,lang), rows=new Map(data.map(p=>[p.id,p]));
 assert(data.length>=91); assert(ways.size>=25);
 for(const hosts of ways.values())for(const ids of hosts.values())for(const id of ids)assert(rows.has(id),'broken '+id);
 assert.deepEqual(new Set(ways.get('Switch 1').get('iOS / iPadOS')),new Set(['nxnative','nx2apple','touchable','macnativegames','s2arm']));
 assert.deepEqual(ways.get('Switch 2').get('iOS / iPadOS'),['s2arm','nx2apple']);
 assert.match(c.guests.find(g=>g.label.en==='Switch 2').groups.find(g=>g.label.en==='iOS / iPadOS').description[lang],/Ocarina of Time|时之笛/);
 assert(!ways.has(lang==='zh'?'微信小程序':'WeChat Mini Programs'));
 assert(rows.has('wxa-runner'));
 assert.deepEqual(ways.get('macOS').get('OPPO Pad Mini (OPD2515)'),['oppo-pad-mini-macos']);
 assert(!ways.get('macOS').get('Android')?.includes('oppo-pad-mini-macos'));
 assert.equal(new Set(data.map(p=>p.id)).size,data.length);
});

test('one route edit reaches the browser, both indices, and the README without touching an overview',()=>{
 const copy=structuredClone(c), guest=copy.guests.find(g=>g.label.en==='Switch 2');
 guest.groups.push({label:{en:'test host',zh:'测试主机'},projects:['s2arm']});
 for(const lang of ['en','zh']){
   const host=lang==='en'?'test host':'测试主机';
   assert.deepEqual(library(copy,lang).ways.get('Switch 2').get(host),['s2arm']);
   assert(indexRows(copy,[guest],lang).includes(host));
   const matrix=routeMatrix(copy,lang);
   assert(matrix.includes('| Switch 2 | '+host+' | [S2Arm]('));assert(matrix.includes('| '+host+' | Switch 2 | [S2Arm]('));
 }
});

test('translated source and host retain the same project IDs and accept old labels',()=>{
 for(const [from,to,count] of [['iOS apps (early)','Windows / macOS / Android / Linux',1],['Windows x86/x64','Browser',3]]){
   const [source,host]=localizeRoute(c,from,to,'zh');
   assert(source!==from||host!==to);
   const [enSource,enHost]=localizeRoute(c,from,to,'en');
   const en=library(c,'en').ways.get(enSource).get(enHost),zh=library(c,'zh').ways.get(source).get(host);
   assert.equal(en.length,count); assert.deepEqual(zh,en);
   assert.deepEqual(localizeRoute(c,source,host,'en'),[enSource,enHost]);
 }
});

test('apksim records the Mac interactive and Linux CI routes only',()=>{
 for(const lang of ['en','zh']){
   const {data,ways}=library(c,lang),android=ways.get('Android');
   const p=data.find(x=>x.id==='apksim');
   assert(p.links.some(x=>x.url==='https://github.com/aglose/apksim'));
   assert.deepEqual([...android].filter(([,ids])=>ids.includes(p.id)).map(([host])=>host),['Linux','macOS']);
   assert.match(p.route,lang==='zh'?/Docker 无界面 UI 测试/:/headless Docker UI tests/);
   assert.match(p.route,lang==='zh'?/Apple 芯片 Mac/:/Apple silicon macOS/);
 }
});

for(const l of ['en','zh'])test('macOS host chips unite compatible projects without rewriting the detail evidence: '+l,()=>{
 const {data,ways}=library(c,l), byId=new Map(data.map(p=>[p.sourceId,p]));
 const from='Windows x86/x64', original=c.guests.find(g=>g.label.en===from);
 const combined=new Set(original.groups.filter(g=>browseHost(g.label.en)==='macOS')
   .flatMap(g=>g.projects).map(id=>byId.get(id).id));
 assert.deepEqual(new Set(ways.get(from).get('macOS')),combined);
 for(const alias of ['macOS','macOS (Apple silicon)','macOS（Apple silicon）','macOS (Apple 芯片)','Apple Silicon Macs','Apple 芯片 Mac'])
   assert.deepEqual(localizeRoute(c,from,alias,l),[from,'macOS']);
 assert(![...ways.get(from).keys()].some(k=>k!=='macOS'&&browseHost(k)==='macOS'));
 for(const id of ['crossover','decanter','aurora-silicon','goldenpad'])assert(byId.get(id).host.includes('macOS'));
 assert(![...ways.values()].some(hosts=>[...hosts.keys()].some(k=>/^(?:Windows|Linux|macOS|Android|SteamOS|Switch|Xbox)(?: \/ (?:Windows|Linux|macOS|Android|SteamOS|Switch|Xbox))+$/.test(k))),'no compound host chips');
 assert(![...ways.values()].some(hosts=>[...hosts.keys()].some(k=>/^(?:iOS|iPad|iPhone)$/.test(k))),'Apple mobile merged');
 assert(routeMatrix(c,l).includes(l==='en'?'macOS (Apple silicon)':'macOS (Apple 芯片)'));
});

test('combined macOS game scope uses actual hosts without inventing Intel support',async()=>{
 const {matchGameRoute}=await import('../arcade/games.mjs');
 const arm={sourcePlatform:'Windows',hostPlatform:'macOS',hostArchitecture:'arm64',observations:[{device:'M2 Mac mini'}]};
 const intel={...arm,hostArchitecture:'x64',observations:[{device:'Intel Mac'}]};
 const phone={...arm,hostPlatform:'iPhone'};
 const [,scope]=localizeRoute(c,'Windows x86/x64','macOS (Apple silicon)','en');
 assert.equal(scope,'macOS');
 assert(matchGameRoute(arm,'Windows x86/x64',scope));
 assert(matchGameRoute(intel,'Windows x86/x64',scope));
 assert(!matchGameRoute(phone,'Windows x86/x64',scope));
 assert(!matchGameRoute(intel,'Windows x86/x64','macOS (Apple silicon)'));
 assert.equal(arm.hostArchitecture,'arm64');
});
