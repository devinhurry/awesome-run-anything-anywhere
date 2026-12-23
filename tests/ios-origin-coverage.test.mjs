import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {hostIndex,library,localizeRoute,visibleCatalog} from '../arcade/catalog.mjs';
const c=visibleCatalog(JSON.parse(fs.readFileSync(new URL('../catalog.json',import.meta.url),'utf8')));
const apple=/^(?:iOS|iPadOS|iPhone|iPad)(?:$|[ /(])/i;
test('released app coverage exposes exact iPhone/iPad routes in both locales',()=>{
 const sources=c.guests.filter(s=>s.groups.some(g=>g.projects.length&&apple.test(g.label.en)));
 assert(sources.length>=56);
 for(const lang of ['en','zh']){
   const {data,ways}=library(c,lang);
   const cases=[
     ['NES / Famicom','delta'],['SNES / Super Famicom','retroarch'],['Sega Genesis / Mega Drive','delta'],
     ['Sega Dreamcast','ifly'],['PlayStation Portable','ppsspp'],['Nintendo 3DS','folium'],
     ['Arcade','mame4ios'],['GameCube / Wii','dolphinios'],['DOS / Windows 3.x–9x','utm'],
     ['Classic adventure-game engines','scummvm'],['WonderSwan / Color','retroarch']
   ];
   for(const [source,id] of cases){
     const [from,to]=localizeRoute(c,source,'iOS / iPadOS',lang);
     assert(data.some(p=>p.sourceId===id));
     assert(ways.get(from).get(to).includes(id),source+' '+lang);
   }
 }
 const from=name=>c.guests.find(s=>s.label.en===name).groups.find(g=>g.label.en==='iOS / iPadOS');
 for(const name of ['Nintendo 3DS','GameCube / Wii','Sega Dreamcast']) assert(!from(name).projects.includes('retroarch'));
 assert(!from('Sega Dreamcast').projects.includes('flycast')); // Latest independent Flycast release has no Apple mobile build.
 assert.match(from('PS1 / PS2').description.en,/PS1 only.*PS2.*outside the App Store/);
 assert.match(from('DOS / Windows 3.x–9x').description.en,/DOS system emulation.*DOS only/);
});

test('Apple reverse host index derives qualifiers and leaves iPad, iPhone, tvOS distinct',()=>{
 const reverse=hostIndex(c);
 const actual=reverse.filter(r=>apple.test(r.label.en)).flatMap(r=>r.groups.map(g=>[g.label.en,r.label.en,g.description,g.projects]));
 const expected=c.guests.flatMap(s=>s.groups.filter(g=>g.projects.length&&apple.test(g.label.en)).map(g=>[s.label.en,g.label.en,g.description,g.projects]));
 const tuple=(a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b));
 assert.deepEqual(actual.sort(tuple),expected.sort(tuple));
 assert(reverse.find(x=>x.label.en==='iPhone').groups.some(x=>x.label.en==='Switch 2'));
 assert(reverse.find(x=>x.label.en==='iPad').groups.some(x=>x.projects.length===1&&x.projects.includes('nx2apple')));
 assert(reverse.find(x=>x.label.en==='iPad').groups.some(x=>x.label.en==='Linux arm64'&&x.projects.includes('linpad-os')));
 assert(!reverse.find(x=>x.label.en==='iOS').groups.some(x=>x.projects.includes('linpad-os')));
 const copy=structuredClone(c);copy.guests[0].groups.push({label:{en:'tvOS',zh:'tvOS'},projects:['mame4ios']});
 assert(!hostIndex(copy).some(r=>r.label.en==='tvOS'));
});

test('Slay the Spire 2 stays in PC → iPhone without inventing an iPad test',async()=>{
 const id='sts2-ios';
 for(const lang of ['en','zh']){
   const {data,ways}=library(c,lang);
   const project=data.find(p=>p.sourceId===id);
   assert.deepEqual(project.guest,['PC']);
   assert.deepEqual(project.host,['iPhone']);
   const [from,to]=localizeRoute(c,'PC','iPhone',lang);
   assert.ok(ways.get(from).get(to).includes(project.id));
 }
 const {hasGameProject,matchGameRoute}=await import('../arcade/games.mjs');
 const snapshot=JSON.parse(fs.readFileSync(new URL('../compat/sts2-ios.json',import.meta.url),'utf8'));
 assert.ok(hasGameProject(id));
 assert.equal(snapshot.project,id);
 assert.equal(snapshot.games.length,1);
 const [row]=snapshot.games;
 assert.ok(matchGameRoute(row,'PC','iPhone'));
 assert.ok(!matchGameRoute(row,'PC','iPad'));
 assert.equal(row.compatibility,'declared');
 assert.deepEqual(row.observations,[]);
});
