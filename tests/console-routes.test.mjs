import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {library,localizeRoute,visibleCatalog} from '../arcade/catalog.mjs';
const c=visibleCatalog(JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url))));
for(const l of ['en','zh'])test('PlayStation 3 and 4 routes do not leak in '+l,()=>{
 const {ways,data}=library(c,l), originals=Object.fromEntries(c.projects.map((p,i)=>[p.id,data[i].id]));
 const targets=(n)=>[...new Set([...ways.get(n).values()].flat())].sort();
 assert.deepEqual(targets('PS3'),[originals.rpcs3,originals['bakugan-battle-brawlers-ios-recomp']].sort());
 assert.deepEqual(targets('PS4'),[originals.shadps4,originals.husk].sort());
 assert.deepEqual(localizeRoute(c,'PS3 / PS4','Windows / Linux / macOS',l),['','']);
 assert.equal(localizeRoute(c,'PS3 / PS4','iOS / iPadOS（PS3，仅单作）',l)[0],'PS3');
 assert.equal(localizeRoute(c,'PS3 / PS4','iOS / iPadOS (PS4)',l)[0],'PS4');
 for(const src of ['Switch 1','Switch 2']) for(const id of ['nxnative','nx2apple','macnativegames']) assert.ok(ways.get(src).get('macOS').includes(originals[id]));
});
