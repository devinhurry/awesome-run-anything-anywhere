import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {library,localizeRoute,visibleCatalog} from '../arcade/catalog.mjs';
const c=visibleCatalog(JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url))));
for(const l of ['en','zh'])test('PlayStation 3 and 4 routes do not leak in '+l,()=>{
 const {ways,data}=library(c,l), originals=Object.fromEntries(c.projects.map((p,i)=>[p.id,data[i].id]));
 const targets=(n)=>[...new Set([...ways.get(n).values()].flat())].sort();
 assert.deepEqual(targets('PS3'),[originals.rpcs3,originals['bakugan-battle-brawlers-ios-recomp']].sort());
 assert.deepEqual(targets('PS4'),[originals.shadps4,originals.husk,...['bloodborne-mac','ps4recomp','gr2port','driveclub-recomp'].map(id=>originals[id])].sort());
 assert.deepEqual(localizeRoute(c,'PS3 / PS4','Windows / Linux / macOS',l),['','']);
 assert.equal(localizeRoute(c,'PS3 / PS4','iOS / iPadOS（PS3，仅单作）',l)[0],'PS3');
 assert.equal(localizeRoute(c,'PS3 / PS4','iOS / iPadOS (PS4)',l)[0],'PS4');
 for(const src of ['Switch 1','Switch 2']) for(const id of ['nxnative','nx2apple','macnativegames']) assert.ok(ways.get(src).get('macOS').includes(originals[id]));
});
for(const l of ['en','zh'])test('curated single-title recompilation routes stay exact in '+l,()=>{
 const {ways,data}=library(c,l), id=Object.fromEntries(data.map(p=>[p.sourceId,p.id]));
 for(const [source,host,project] of [
 ['Switch 1','Linux','totk-pc-recomp'],['Switch 1','macOS','super-odyssey-pc-recomp'],
 ['Switch 2','SteamOS','orbitals-pc-recomp'],['PS4','macOS','bloodborne-mac'],
 ['PS4','Android','gr2port'],['Windows x86/x64','Android','nfsu2-recompiled']
 ]) assert.ok(ways.get(source).get(host).includes(id[project]), source+' → '+host);
 assert.ok(!ways.get('Switch 1').get('Linux').includes(id['pla-recomp']));
 assert.ok(!ways.get('Switch 1').get('Linux').includes(id['xc3-recomp']));
 assert.ok(!ways.get('PS4').get('Windows').includes(id['bloodborne-mac']));
 assert.equal(data.find(p=>p.sourceId==='pcrecomp').guest.length,0);
});
for(const l of ['en','zh'])test('Windows games on Apple mobile are scoped local routes in '+l,()=>{
 const {ways,data}=library(c,l), id=Object.fromEntries(data.map(p=>[p.sourceId,p.id]));
 const targets=ways.get('Windows x86/x64');
 assert.deepEqual(targets.get('iPhone'),['madeira','ideck','bcd-games','playport','porthole'].map(p=>id[p]));
 assert.deepEqual(targets.get('iPad'),['madeira','bcd-games','porthole'].map(p=>id[p]));
 assert.ok(!targets.get('iPad').includes(id.ideck));
});
