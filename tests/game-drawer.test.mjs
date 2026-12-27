import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const element=(tag)=>({tag,children:[],prepend(...v){this.children.unshift(...v)},addEventListener(){},append(...v){this.children.push(...v)},replaceChildren(...v){this.children=v},setAttribute(){},focus(){this.focused=true}});
const search=readFileSync(new URL('../arcade/search.mjs',import.meta.url),'utf8').replaceAll('export ','');
const textNodes=n=>[n.textContent,...n.children.flatMap(textNodes)].filter(x=>typeof x==='string'&&x);
const evidence=readFileSync(new URL('../arcade/evidence.mjs',import.meta.url),'utf8').replace(/^export /gm,'');
const src='const issueEvidence=[],primaryEvidence=[];\n'+evidence+search+readFileSync(new URL('../arcade/games.mjs',import.meta.url),'utf8').replace(/^import.*\n/gm,'').replaceAll('export ','');
test('published snapshots group alternate hosts but preserve editions, and open device reports locally',async()=>{
 for(const [project,id,fps] of [['nxnative','0100F2C0115B6000','59.9 FPS'],['s2arm','01007EF00011E000','29.8 FPS']]){
   const data=JSON.parse(readFileSync(new URL('../compat/'+project+'.json',import.meta.url),'utf8'));
   const mount=vm.runInNewContext(src+';mountGames',{document:{createElement:element,createTextNode:text=>({textContent:text,children:[]}),getElementById:()=>null},fetch:async url=>({ok:true,json:async()=>url.includes('game-icons')?{version:1,region:'US',icons:{}}:data})});
   const drawer=element('div');await mount(drawer,project,true);
   const [search,,list]=drawer.children;search.value=id;search.oninput();
   assert.equal(list.children.length,1);
   list.children[0].onclick();
   const [back,,scope,runs]=drawer.children;
   assert(scope.children.some(x=>x.tag==='p'));
   assert(runs.children.some(x=>x.tag==='article'&&textNodes(x).some(y=>y.includes(fps))));
   if(project==='nxnative'){
     const reportText=runs.children.filter(x=>x.tag==='article').flatMap(textNodes);
     assert(reportText.some(s=>s.includes('测试版本未注明')));
     assert(!reportText.some(s=>s.includes('1.4.3')));
   }
   back.onclick(); assert.equal(drawer.children[0],search);assert.equal(list.children[0].focused,true);
 }
});

test('game tab filters exact evidence routes, never treats unknown or a sibling platform as compatible',()=>{
 const matches=vm.runInNewContext(src+';matchGameRoute',{document:{getElementById:()=>null}});
 assert(matches({sourcePlatform:'Nintendo Switch 2',hostPlatform:'iPhone'},'Switch 2','iPhone'));
 assert(!matches({sourcePlatform:'Nintendo Switch',hostPlatform:'iPhone'},'Switch 2','iPhone'));
 assert(!matches({sourcePlatform:'Nintendo Switch 2',hostPlatform:null},'Switch 2','iPhone'));
 assert(matches({sourcePlatform:'Nintendo Switch 2',hostPlatform:'iPadOS'},'Switch 2','iPad'));
 assert(!matches({sourcePlatform:'Nintendo Switch 2',hostPlatform:'iPhone'},'Switch 2','iPad'));
 assert(!matches({sourcePlatform:null,hostPlatform:'iPhone'},'Switch 2','iPhone'));
 assert(matches({sourcePlatform:null,hostPlatform:'iPhone'},'',''));
 assert(!matches({sourcePlatform:'Nintendo Switch',hostPlatform:'Android'},'Switch 1','iPhone / iPad'));
 assert(matches({sourcePlatform:'PS4',hostPlatform:'macOS'},'PS4','Windows / Linux / macOS'));
 assert(!matches({sourcePlatform:'PS4',hostPlatform:'Linux'},'PS4','macOS'));
 assert(!matches({sourcePlatform:'Nintendo Switch 2',hostPlatform:'iPad'},'Switch 2','iPhone'));
 assert(matches({sourcePlatform:'Nintendo Switch 2',hostPlatform:'iPad'},'Switch 2','iOS / iPadOS (experimental)'));
});

test('exact shared Switch identity is independent of display titles and project, without collapsing regions or multi-ID listings',()=>{
 const exact=vm.runInNewContext(src+';exactGameKey',{document:{getElementById:()=>null}});
 const original={sourceId:'01007ef00011e000',sourcePlatform:'Nintendo Switch',edition:null,title:'First title'};
 assert.equal(exact(original),exact({...original,edition:'Switch',title:'Localized name'}));
 assert.notEqual(exact(original),exact({...original,sourceId:'01007EF00011E001'}));
 assert.notEqual(exact(original),exact({...original,sourcePlatform:'Nintendo Switch 2'}));
 assert.equal(exact({...original,sourceId:'01007EF00011E000,01007EF00011E001'}),null);
 assert.equal(exact({...original,sourceId:'unknown'}),null);
});

test('Games tab opens one exact real title tile with both project records still separated',async()=>{
 const api=vm.runInNewContext(src+';({hasGameProject,searchQuery,matchesSearch,hydrateGameIcon,matchGameRoute,gameKey,exactGameKey,loadGames,loadGameIcons,withGameIcon,gameLabels,gameDisplayName,deviceDisplayName})',{
   document:{getElementById:()=>null,createElement:element,createTextNode:text=>({textContent:text,children:[]})},
   fetch:async url=>({ok:true,json:async()=>JSON.parse(readFileSync(new URL('../'+url.slice(2).split('?')[0],import.meta.url),'utf8'))})
 });
 const app=readFileSync(new URL('../arcade/app.js',import.meta.url),'utf8');
 const shelf=app.match(/^async function drawGameShelf\([\s\S]+?^}/m)?.[0];
 assert(shelf);
 const nodes=new Map(),$=key=>{if(!nodes.has(key))nodes.set(key,element(key));return nodes.get(key)};
 let opened;
 const draw=vm.runInNewContext('let generation=0,gameLimit=20,lastGameFilter="",src="Switch 1",dst="";'+shelf+';drawGameShelf',{
   ...api,$,projectFilters:()=>true,ways:new Map(),renderHostCounts:()=>{},data:[{id:'s2arm',name:'S2Arm'},{id:'nxnative',name:'nxnative'}],filters:[],lang:'en',zh:false,t:a=>a,
   el:(tag,cls,textContent)=>Object.assign(element(tag),{textContent}),showLinkedGame:entries=>{opened=entries}
 });
 $('query').value='0100F2C0115B6000';await draw();
 assert.equal($('cards').children.length,1);
 const row=$('cards').children[0].children[0];
 assert.equal(row.tag,'button');assert.equal(row.type,'button');
 assert.equal(row.children[2].children.length,2);
 assert.match(row.children[1].children[0].textContent,/Tears of the Kingdom/);
 assert(!row.children[1].children[1].children.some(n=>n.textContent.includes('0100F2C0115B6000')));
 row.onclick();
 assert.deepEqual(Array.from(opened,x=>x.project.id).sort(),['nxnative','s2arm']);
 assert(opened.every(x=>x.row.titleId==='0100F2C0115B6000'));
});

test('Switch display aliases do not repeat platform; distinct editions survive',()=>{
 const labels=vm.runInNewContext(src+';gameLabels',{document:{getElementById:()=>null}});
 const real=JSON.parse(readFileSync(new URL('../compat/s2arm.json',import.meta.url),'utf8')).games.find(g=>g.sourceId==='0100F2C0115B6000');
 assert.deepEqual(Array.from(labels(real)),['Nintendo Switch']);
 assert.deepEqual(Array.from(labels({sourcePlatform:'Nintendo Switch 2',edition:'Switch 2'})),['Nintendo Switch 2']);
 assert.deepEqual(Array.from(labels({sourcePlatform:'Nintendo Switch 2',edition:'Nintendo Switch 2 Edition'})),['Nintendo Switch 2 Edition']);
 assert.deepEqual(Array.from(labels({sourcePlatform:'Nintendo Switch 2',edition:'Deluxe Edition'})),['Nintendo Switch 2','Deluxe Edition']);
});

test('configuration status and version are separate for real unknown and known host rows',async()=>{
 const data=JSON.parse(readFileSync(new URL('../compat/nxnative.json',import.meta.url),'utf8'));
 const mount=vm.runInNewContext(src+';mountGames',{document:{createElement:element,createTextNode:text=>({textContent:text,children:[]}),getElementById:()=>null},fetch:async url=>({ok:true,json:async()=>url.includes('game-icons')?{version:1,region:'US',icons:{}}:data})});
 for(const [id,required,version,unwanted] of [
   ['01007EF00011E000',['仅有配置，未注明运行设备'],'配置版本：1.9.0','宿主未注明'],
   ['01004890117B2000',['macOS','仅测试开场'],'配置版本：1.9.21.1','Mac opening verified']
 ]){
   const root=element('section');await mount(root,'nxnative',true,JSON.stringify([id,null,'Nintendo Switch']),{reportOnly:true});
   assert.equal(root.children[0].children[0].textContent,'兼容情况');
   assert(!root.children.some(n=>n.className==='compat-game-hero'));
   assert(!root.children[0].children.some(n=>/帧率设置|60 fps target/.test(n.textContent)));
   const row=root.children[0].children.find(n=>n.className==='compat-platform-row'),texts=row.children.map(n=>n.textContent);
   for(const s of required)assert(texts.includes(s));
   assert.equal(row.children.find(n=>n.className==='compat-profile-version').textContent,version);
   assert(!texts.some(s=>s.includes(unwanted))); assert(row.children.some(n=>n.tag==='a'));
 }
});

test('host scope filters both runtime rows and device reports without unknown-host leakage',async()=>{
 const mount=vm.runInNewContext(src+';mountGames',{document:{createElement:element,createTextNode:text=>({textContent:text,children:[]}),getElementById:()=>null},fetch:async url=>({ok:true,json:async()=>url.includes('game-icons')?{version:1,region:'US',icons:{}}:JSON.parse(readFileSync(new URL('../'+url.slice(2),import.meta.url),'utf8'))})});
 const title='0100F2C0115B6000',key=project=>JSON.stringify([title,project==='s2arm'?'Switch':null,'Nintendo Switch']);
 const root=element('section'),rows=()=>root.children[0].children.filter(n=>n.className==='compat-platform-row'),reports=()=>root.children[1].children.filter(n=>n.tag==='article');
 await mount(root,'s2arm',true,key('s2arm'),{reportOnly:true,host:'macOS'});
 assert.equal(root.children[0].children[0].textContent,'macOS 兼容情况');
 assert.deepEqual(rows().map(n=>n.children[0].textContent),['macOS']);
 assert.equal(reports().length,0);
 await mount(root,'s2arm',true,key('s2arm'),{reportOnly:true});
 assert.equal(root.children[0].children[0].textContent,'兼容情况');
 assert(rows().some(n=>n.children[0].textContent==='HarmonyOS'&&n.children[1].textContent==='支持（有实测记录）'));
 assert(rows().some(n=>n.children[0].textContent==='iPhone'&&n.children[1].textContent==='仅官方声明'));assert.equal(reports().length,1);
 await mount(root,'nxnative',true,key('nxnative'),{reportOnly:true,host:'iPhone'});
 assert.equal(rows().length,0);assert.equal(reports().length,0);assert(root.children[0].children.some(n=>n.textContent?.includes('没有收录 iPhone 的记录')));
});

test('unnamed Switch ID has a localized label without removing its exact identity',()=>{
 const display=vm.runInNewContext(src+';gameDisplayName',{document:{getElementById:()=>null}});
 const id='040074A01BF12000';
 assert.equal(display({title:id,titleId:id},true),'未命名游戏');
 assert.equal(display({title:id,titleId:id},false),'Untitled game');
 assert.equal(display({title:'Ordinary title',titleId:id},true),'Ordinary title');
});

test('verified device name and measured record are retained without generic evidence boilerplate',async()=>{
 const data=JSON.parse(readFileSync(new URL('../compat/s2arm.json',import.meta.url),'utf8'));
 const api=vm.runInNewContext(src+';({mountGames,deviceDisplayName,reportScene})',{document:{createElement:element,createTextNode:text=>({textContent:text,children:[]}),getElementById:()=>null},fetch:async url=>({ok:true,json:async()=>url.includes('game-icons')?{version:1,region:'US',icons:{}}:data})});
 const root=element('section');await api.mountGames(root,'s2arm',true,JSON.stringify(['01007EF00011E000','Switch','Nintendo Switch']),{reportOnly:true,host:'iPhone'});
 const report=root.children[1].children.find(n=>n.tag==='article'),lines=textNodes(report);
 assert.equal(lines[0],'iPhone 17 Pro Max');
 assert.match(lines[1],/^2026-12-07 · 0\.7\.3 开发版$/);
 assert(lines.some(x=>x.includes('29.8 FPS')));
 assert(!lines.some(x=>/截图|iPhone18,2/.test(x)));
 assert.equal(api.deviceDisplayName('vivo V2454A'),'vivo X200 Ultra');
 assert.equal(api.deviceDisplayName('MateBook HPR-W72'),'HUAWEI MateBook Fold 非凡大师');
 assert.equal(api.deviceDisplayName('unknown model'),'unknown model');
 assert.equal(api.reportScene(' Sifumim Shrine; 1600×896 '),'Sifumim Shrine; 1600×896');
});

test('Game facets count route-specific titles and sort by stated device reports only',async()=>{
 const app=readFileSync(new URL('../arcade/app.js',import.meta.url),'utf8'),shelf=app.match(/^async function drawGameShelf\([\s\S]+?^}/m)[0];
 const nodes=new Map(),$=key=>{if(!nodes.has(key))nodes.set(key,element(key));return nodes.get(key)};
 $('query').value='';$('game-sort').value='recent';$('game-tested').checked=true;
 const make=(title,id,hostPlatform,observations=[])=>({title,sourceId:id,hostPlatform,sourcePlatform:'Nintendo Switch 2',observations});
 const report=testDate=>[{device:'phone model',testDate}];
 const p=[make('Alpha','A','iPhone'),make('Z Newer','N','iPhone',report('2026-12-09')),make('B Older','O','iPhone',report('2026-12-01')),make('Mac only','M','macOS',report('2026-12-20'))];
 const other=[make('B Older','O','iPhone',report(null))];
 const ids=[{id:'s2arm',name:'S2Arm'},{id:'nxnative',name:'nxnative'}];
 let counts={},opened=[];
 const evidence=readFileSync(new URL('../arcade/evidence.mjs',import.meta.url),'utf8').replaceAll('export ','')+app.match(/^function measuredGameplay[^\n]+/m)[0]+app.match(/^function gameplayEvidence[^\n]+/m)[0];
 const draw=vm.runInNewContext('let generation=0,gameLimit=20,lastGameFilter="",src="Switch 2",dst="iPhone";'+evidence+';'+shelf+';drawGameShelf',{
   $,hasGameProject:()=>true,searchQuery:s=>s,matchesSearch:()=>true,hydrateGameIcon:()=>{},data:ids,filters:[],lang:'en',zh:false,t:a=>a,projectFilters:()=>true,ways:new Map([['Switch 2',new Map([['iPhone',[]],['macOS',[]]])]]),
   renderHostCounts:f=>{if(f)counts={iPhone:f('iPhone'),macOS:f('macOS')}},
   el:(tag,cls,textContent)=>Object.assign(element(tag),{textContent}),loadGames:async id=>id==='s2arm'?p:other,loadGameIcons:async()=>({}),
   matchGameRoute:(row,src,host)=>!host||host===row.hostPlatform,gameKey:row=>row.sourceId,exactGameKey:row=>row.sourceId,
   gameDisplayName:row=>row.title,gameLabels:()=>[],deviceDisplayName:x=>x,withGameIcon:()=>{},showLinkedGame:entries=>{opened=entries}
 });
 const names=()=>$('cards').children.map(a=>a.children[0].children[1].children[0].textContent);
 await draw();assert.deepEqual(names(),['Z Newer','B Older']);assert.deepEqual(counts,{iPhone:2,macOS:1});
 $('game-sort').value='coverage';await draw();assert.deepEqual(names(),['B Older','Z Newer']);
 $('cards').children[0].children[0].onclick();assert.deepEqual(Array.from(opened,x=>x.project.id).sort(),['nxnative','s2arm']);
 $('game-tested').checked=false;$('game-sort').value='title';await draw();assert.deepEqual(names(),['Alpha','B Older','Z Newer']);assert.deepEqual(counts,{iPhone:3,macOS:1});
});

test('reviewed Nintendo storefront artwork preserves source console and error fallback',()=>{
 const target=element('div'), id='040077201BE50000';
 const data=JSON.parse(readFileSync(new URL('../compat/game-icons.json',import.meta.url),'utf8'));
 const row={titleId:id,sourcePlatform:'Nintendo Switch 2'};
 const make=tag=>Object.assign(element(tag),{events:{},addEventListener(k,f){this.events[k]=f},remove(){this.removed=true}});
 const install=vm.runInNewContext(src+';withGameIcon',{document:{getElementById:()=>null,createElement:make}});
 install(target,row,data.icons);
 const image=target.children[0];assert.equal(image.src,data.icons[id].url);
 assert.equal(data.icons[id].kind,'storefront-artwork');
 assert.match(image.className,/compat-game-artwork/);assert.equal(image.loading,'lazy');
 image.events.error();assert.equal(image.removed,true);
 const wrong=element('div');install(wrong,{...row,sourcePlatform:'Nintendo Switch'},data.icons);
 assert.equal(wrong.children.length,0);
 const spoof=element('div');install(spoof,row,{[id]:{...data.icons[id],url:data.icons[id].url.replace('assets.nintendo.com','assets.nintendo.com.example.org')}});
 assert.equal(spoof.children.length,0);
});

test('PS4 covers resolve exact release or shared Remastered key, and reject unsafe assets',()=>{
 const data=JSON.parse(readFileSync(new URL('../compat/game-icons.json',import.meta.url),'utf8'));
 const sources=JSON.parse(readFileSync(new URL('../compat/game-art-sources.json',import.meta.url),'utf8'));
 const make=tag=>Object.assign(element(tag),{events:{},addEventListener(k,f){this.events[k]=f},remove(){this.removed=true}});
 const install=vm.runInNewContext(src+';withGameIcon',{document:{getElementById:()=>null,createElement:make}});
 for(const [id,cover] of Object.entries(sources).filter(([,c])=>c.platform==='PS4')){
   const row={sourceId:id,sourcePlatform:'PS4'}, target=element('div');
   assert.deepEqual(data.icons[id],cover);
   install(target,row,data.icons);assert.equal(target.children[0].src,cover.url);
   target.children[0].events.error();assert.equal(target.children[0].removed,true);
   for(const url of [cover.url.replace(/^(https:\/\/[^\/]+)/,'$1.invalid'),cover.url.replace(/\.[a-z]+$/,'.svg')]){
      const rejected=element('div');install(rejected,row,{[id]:{...cover,url}});assert.equal(rejected.children.length,0);
   }
   const ps3=element('div');install(ps3,{...row,sourcePlatform:'PS3'},data.icons);assert.equal(ps3.children.length,0);
 }
});

test('approximation and iPad evidence remain distinct from project declarations',async()=>{
 const api=vm.runInNewContext(src+';({loadGames,gameKey,mountGames})',{
   document:{getElementById:()=>null,createElement:element,createTextNode:text=>({textContent:text,children:[]})},
   fetch:async url=>({ok:true,json:async()=>JSON.parse(readFileSync(new URL('../'+url.slice(2).split('?')[0],import.meta.url),'utf8'))})
 });
 const [age]=await api.loadGames('agepad'),halo=await api.loadGames('halopad');
 const xbox=halo.find(x=>x.sourcePlatform==='Xbox'&&x.hostPlatform==='iPad');
 const ce=halo.find(x=>x.sourcePlatform==='Windows'&&x.hostPlatform==='iPad');
 for(const zh of [false,true]){
  const render=async (p,row,host)=>{const root=element('section');await api.mountGames(root,p,zh,api.gameKey(row),{reportOnly:true,host});return textNodes(root).join('\n')};
  assert.match(await render('agepad',age,'iPad'),zh?/约 120 FPS/:/≈120 FPS/);
  assert(!/120 FPS/.test(await render('agepad',age,'iPhone')));
  const match=await render('halopad',xbox,'iPad');assert.match(match,/6th generation/);assert(!/\d+ FPS/.test(match));
  for(const [row,host] of [[ce,'iPad'],[xbox,'iPhone']]){
   const declaration=await render('halopad',row,host);
   assert(declaration.includes(zh?'仅官方声明':'Declared only'));assert(!declaration.includes('6th generation'));
  }
 }
 const [record]=age.observations;assert.equal(record.testDate,null);assert.equal(record.os,null);
});

test('game detail lists all-platform projects with tag filter and inline records, no explanatory small print',()=>{
 const app=readFileSync(new URL('../arcade/app.js',import.meta.url),'utf8');
 const games=readFileSync(new URL('../arcade/games.mjs',import.meta.url),'utf8');
 for(const s of ['可运行该游戏的项目（全平台）','platform-tags','platform-tag','aria-pressed','comparison-platform-icon','查看记录 ›','收起记录 ⌃','aria-expanded','comparison-panel','rowFilter'])assert(app.includes(s),s);
 for(const s of ['全部平台上的项目','个项目收录了这个游戏','有人在真机上实际游玩过这个游戏','有记录，但不属于以上情况','记录平台','实测设备','所选项目：','查看全部设备','切换到全部平台对比'])assert(!app.includes(s),s);
 for(const s of ['每行是一个运行平台的结论','每条是一台真机的一次实测'])assert(!games.includes(s),s);
 assert(games.includes('说明：'));
 // Single-game recomp/port projects are associated with their game.
 for(const id of ['bloodborne-mac','bloodborne-android','bloodborne-mac-rosetta','gr2port','driveclub-recomp','totk-pc-recomp','savagewindrecomp','super-odyssey-pc-recomp','xc3-recomp','pla-recomp','hookshot','orbitals-pc-recomp','zelda64recomp','unleashedrecomp','touchable','openmw']){
   const snap=JSON.parse(readFileSync(new URL('../compat/'+id+'.json',import.meta.url),'utf8'));
   assert.equal(snap.project,id);assert(snap.games.length>0,id);
   assert(snap.games.every(g=>g.title&&g.hostPlatform&&g.source.url),id);
 }
 assert(games.includes('ps4:[a-z0-9][a-z0-9-]*'),'generic PS4 title slug links single-game ports');
});
