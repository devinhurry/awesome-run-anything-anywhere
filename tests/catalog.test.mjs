import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {library,routeMatrix,indexRows,localizeRoute} from '../arcade/catalog.mjs';
const c=JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url)));
for(const lang of ['en','zh'])test(lang+' catalog preserves scoped routes',()=>{
 const {data,ways}=library(c,lang), rows=new Map(data.map(p=>[p.id,p]));
 assert(data.length>=91); assert(ways.size>=25);
 for(const hosts of ways.values())for(const ids of hosts.values())for(const id of ids)assert(rows.has(id),'broken '+id);
 assert.deepEqual(new Set(ways.get('Switch 1').get('iPhone / iPad')),new Set(['nxnative','nx2apple','touchable','macnativegames','s2arm']));
 assert.deepEqual(ways.get('Switch 2').get('iPhone'),['s2arm','nx2apple']); assert.deepEqual(ways.get('Switch 2').get('iPad'),['nx2apple']);
 assert.match(c.guests.find(g=>g.label.en==='Switch 2').groups.find(g=>g.label.en==='iPhone').description[lang],/Ocarina of Time|时之笛/);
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
   assert.deepEqual(localizeRoute(c,source,host,'en'),[enSource,to]);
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
