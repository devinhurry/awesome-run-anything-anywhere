import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {library,localizeRoute,visibleCatalog} from '../arcade/catalog.mjs';
const c=visibleCatalog(JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url))));
for(const l of ['en','zh'])test('PlayStation 3 and 4 routes do not leak in '+l,()=>{
 const {ways,data}=library(c,l), originals=Object.fromEntries(c.projects.map((p,i)=>[p.id,data[i].id]));
 assert.deepEqual(ways.get('PS3').get('FreeBSD'),[originals.rpcs3]);
 assert.deepEqual(localizeRoute(c,'PS3','FreeBSD',l),['PS3','FreeBSD']);
 assert.ok(!ways.get('PS4').has('FreeBSD'));
 const targets=(n)=>[...new Set([...ways.get(n).values()].flat())].sort();
 assert.deepEqual(targets('PS3'),[originals.rpcs3,originals['bakugan-battle-brawlers-ios-recomp']].sort());
 assert.deepEqual(targets('PS4'),[originals.shadps4,originals.husk,...['bloodborne-mac','bloodborne-mac-rosetta','ps4recomp','ps4-native-mac','gr2port','driveclub-recomp','gow3-macos-arm64','gow3-daedalus','bloodborne-android','olympus-gow3','spartanport','olympusport','gow3rehooked','uncharted-pc'].map(id=>originals[id])].sort());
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
 assert.ok(!ways.get('PS4').get('Windows').includes(id['ps4-native-mac']));
 assert.equal(data.find(p=>p.sourceId==='pcrecomp').guest.length,0);
});
for(const l of ['en','zh'])test('Windows games on Apple mobile are scoped local routes in '+l,()=>{
 const {ways,data}=library(c,l), id=Object.fromEntries(data.map(p=>[p.sourceId,p.id]));
 const targets=ways.get('Windows x86/x64');
 assert.deepEqual(targets.get('iPhone'),['madeira','ideck','bcd-games','playport','porthole','wineglass','halopad'].map(p=>id[p]));
 assert.deepEqual(targets.get('iPad'),['madeira','bcd-games','porthole','recomp-kit','populous-recomp','halopad'].map(p=>id[p]));
 assert.ok(!targets.get('iPad').includes(id.ideck));
});

for (const l of ['en','zh']) test('new PC and PlayStation ports keep exact source and host provenance in '+l,()=>{
 const {ways,data}=library(c,l), ids=Object.fromEntries(data.map(p=>[p.sourceId,p.id]));
 const has=(source,host,id)=>{ const [from,to]=localizeRoute(c,source,host,l); return ways.get(from)?.get(to)?.includes(ids[id]); };
 for (const [source,host,id] of [
 ['macOS','iOS / iPadOS','cyport'],['PS4','iPhone','olympus-gow3'],
 ['PS4','Android','bloodborne-android'],['PS4','Android','gow3-daedalus'],
 ['PS4','Linux','spartanport'],['PS4','Windows','gow3rehooked'],['PS4','Linux','gow3rehooked'],['PS4','Windows','uncharted-pc'],['PS4','macOS','gow3-macos-arm64'],
 ['Windows x86/x64','macOS (Apple silicon)','decanter'],['Windows x86/x64','macOS (Apple silicon)','apple-silicon-port-factory']
 ]) assert.ok(has(source,host,id),id);
 assert.ok(!has('PS4','macOS','gow3rehooked'));
 assert.ok(!has('PS4','Linux','uncharted-pc'));
 assert.ok(!has('PS4','macOS','uncharted-pc'));
 assert.ok(!has('PS4','iPhone','gow3rehooked'));
 assert.ok(!has('Windows x86/x64','iPad','cyport'));
 assert.ok(!has('PS4','iOS / iPadOS (experimental)','olympus-gow3'));
 assert.ok(!has('Windows x86/x64','iPhone','apple-silicon-port-factory'));
});

test('Native iOS Ports shows iPhone-only Xbox 360 tested titles without inventing device IDs',async()=>{
 const {matchGameRoute}=await import('../arcade/games.mjs');
 const snapshot=JSON.parse(readFileSync(new URL('../compat/nativeiosports.json',import.meta.url)));
 for(const l of ['en','zh']){
  const {ways,data}=library(c,l);
  const p=data.find(row=>row.sourceId==='nativeiosports');
  assert.ok(ways.get('Xbox 360').get('iPhone').includes(p.id));
  for(const row of snapshot.games){
   assert.ok(matchGameRoute(row,'Xbox 360','iPhone'));
   assert.ok(!matchGameRoute(row,'Xbox 360','iPad'));
   assert.ok(!matchGameRoute(row,'Xbox 360','macOS'));
   assert.equal(row.observations[0].testDate,null);
   assert.match(row.observations[0].device,/exact model unspecified/);
  }
 }
 assert.deepEqual(snapshot.games.map(row=>row.observations[0].fps),[30,30,60]);
});

for(const l of ['en','zh']) test('PS4 and PS5 graphics variants retain true host and console edges in '+l,()=>{
 const {ways,data}=library(c,l), ids=Object.fromEntries(data.map(p=>[p.sourceId,p.id]));
 assert.ok(ways.get('PS4').get('macOS').includes(ids['bloodborne-mac-rosetta']));
 assert.ok(ways.get('PS5').get('macOS').includes(ids['sharpemu-mac']));
 assert.ok(ways.get('PS5').get('Windows / Linux').includes(ids.sharpemu));
 assert.ok(!ways.get('PS4').get('macOS').includes(ids['sharpemu-mac']));
 assert.ok(!ways.get('PS5').get('macOS').includes(ids.sharpemu));
 assert.ok(!c.projects.some(p=>p.id==='bloodborne-runtime'));
 for(const id of ['gow3-macos-arm64','olympus-gow3']) assert.match(c.projects.find(p=>p.id===id)[l].paragraphs[0],/Vulkan.*MoltenVK/);
});

for(const lang of ['en','zh'])test('xnulinux and Aurora encode OS vs hardware explicitly in '+lang,()=>{
 const {ways,data}=library(c,lang), project=id=>data.find(p=>p.sourceId===id);
 const xn=project('xnulinux'), au=project('aurora-silicon'), mac='macOS';
 assert.deepEqual([...ways.get('macOS')].filter(([,ids])=>ids.includes(xn.id)).map(([host])=>host),['Linux on Arm64']);
 assert.deepEqual([...ways.get('Linux')].filter(([,ids])=>ids.includes(au.id)).map(([host])=>host),[mac]);
 assert.deepEqual(localizeRoute(c,'Linux arm64','Apple Silicon Macs',lang),['Linux',mac]);
 assert.deepEqual(au.guest,['Linux arm64']);
 assert.ok(ways.get('Linux').get('macOS').includes(au.id));
 assert.match(au.route,/Apple (silicon|芯片)/i);
 assert.ok(!ways.get('macOS').get('Linux').includes(xn.id));
 const coverage=JSON.parse(readFileSync(new URL('../compat/coverage.json',import.meta.url)));
 for(const id of ['xnulinux','aurora-silicon']){
  assert.equal(coverage.projects[id].status,'no-configured-source');
  assert.equal(coverage.projects[id].lastAttemptAt,null);
  assert.equal(coverage.projects[id].reviewed.withFPS,0);
 }
});

for(const lang of ['en','zh'])test('mobile Apple and Linux sidebar families preserve original scoped edges in '+lang,()=>{
 const {ways,data}=library(c,lang), id=id=>data.find(p=>p.sourceId===id), mobile='iOS / iPadOS';
 const legacy=['iOS apps (early)','iOS apps (modern)','iOS system (virtual iPhone)','iOS 应用（早期）','iOS 应用（现代）','iOS 系统（虚拟 iPhone）'];
 for(const label of legacy)assert.deepEqual(localizeRoute(c,label,'',lang),[mobile,'']);
 for(const label of ['Linux x86/x64','Linux arm64'])assert.deepEqual(localizeRoute(c,label,'',lang),['Linux','']);
 assert.equal([...ways.keys()].filter(key=>/^iOS/.test(key)).length,1);
 assert.deepEqual([...ways.keys()].filter(key=>/^Linux/.test(key)),['Linux']);
 assert.ok(ways.get(mobile).get('Android').includes(id('idroid').id));
 assert.deepEqual(ways.get(mobile).get('Switch OLED'),[id('ipados-switch-oled').id]);
 assert.ok(![...ways.get(mobile)].filter(([h])=>h!=='Switch OLED').some(([,ids])=>ids.includes(id('ipados-switch-oled').id)));
 assert.deepEqual(id('idroid').guest,['iOS','iPadOS']);
 assert.deepEqual(id('ipados-switch-oled').guest,['iPadOS']);
});

for(const l of ['en','zh']) test('OlympusPort is the PS4 to Switch homebrew route, distinct from Olympus for iPhone in '+l,async()=>{
 const {ways,data}=library(c,l),id=data.find(p=>p.sourceId==='olympusport').id;
 const dst=localizeRoute(c,'PS4','Switch 1 (homebrew)',l)[1];
 assert.ok(ways.get('PS4').get(dst).includes(id));
 assert.ok(!ways.get('PS4').get('iPhone').includes(id));
 const {matchGameRoute}=await import('../arcade/games.mjs');
 const row=JSON.parse(readFileSync(new URL('../compat/olympusport.json',import.meta.url))).games[0];
 assert.ok(matchGameRoute(row,'PS4',dst)); assert.ok(!matchGameRoute(row,'PS4','iPhone'));
 assert.deepEqual(row.observations.map(o=>o.fps),[30,20]);
 assert.ok(row.observations.every(o=>o.source.scope==='upstream'&&o.testDate===null));
});
