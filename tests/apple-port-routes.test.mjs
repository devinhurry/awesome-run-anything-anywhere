import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {hasGameProject,gameKey,matchGameRoute,loadGames} from '../arcade/games.mjs';
import {library} from '../arcade/catalog.mjs';
const doc=path=>JSON.parse(read(new URL('../'+path,import.meta.url),'utf8'));
const c=doc('catalog.json');
test('Apple projects are discoverable on exactly their sourced catalog routes',()=>{
 const {ways,data}=library(c,'en');
 for(const [id,n] of [['agepad',1],['halopad',4],['goldenpad',2]]){
  assert.equal(data.filter(p=>p.id===id).length,1);assert(hasGameProject(id));
  assert.equal([...ways.values()].flatMap(x=>[...x.values()]).filter(x=>x.includes(id)).length,n);
 }
 assert(ways.get('macOS').get('iOS / iPadOS').includes('agepad'));
 assert(!ways.get('Windows x86/x64').get('iOS / iPadOS').includes('agepad'));
 assert(!ways.get('Xbox 360').get('iOS / iPadOS')?.includes('halopad'));
});
test('actual snapshot loader keeps Windows and Xbox evidence apart',async()=>{
 const original=globalThis.fetch;
 globalThis.fetch=async path=>({ok:true,json:async()=>doc(path.slice(2))});
 try{
  const [age]=await loadGames('agepad'),halo=await loadGames('halopad'),gold=await loadGames('goldenpad');
  assert(matchGameRoute(age,'macOS','iPad'));assert(!matchGameRoute(age,'macOS','iPhone'));
  const xbox=halo.find(r=>matchGameRoute(r,'Xbox','iPad'));
  const windows=halo.find(r=>matchGameRoute(r,'Windows x86/x64','iPad'));
  assert.notEqual(gameKey(xbox),gameKey(windows));assert.equal(xbox.compatibility,'observed-gameplay');
  assert.equal(windows.compatibility,'declared');assert.equal(windows.observations.length,0);
  assert.equal(gold.find(r=>matchGameRoute(r,'Nintendo 64','macOS (Apple silicon)')).compatibility,'observed-gameplay');
  assert.equal(age.observations[0].metric,'approximate-session-reported'); assert(![...halo,...gold].some(r=>r.observations.some(o=>o.fps===120)));
 }finally{globalThis.fetch=original;}
});
