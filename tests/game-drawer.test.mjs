import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const element=(tag)=>({tag,children:[],append(...v){this.children.push(...v)},replaceChildren(...v){this.children=v},setAttribute(){},focus(){this.focused=true}});
test('published snapshots group alternate hosts but preserve editions, and open device reports locally',async()=>{
 const src=readFileSync(new URL('../arcade/games.mjs',import.meta.url),'utf8').replaceAll('export ','');
 for(const [project,id,fps] of [['nxnative','0100F2C0115B6000','59.9 FPS'],['s2arm','01007EF00011E000','29.8 FPS']]){
   const data=JSON.parse(readFileSync(new URL('../compat/'+project+'.json',import.meta.url),'utf8'));
   const mount=vm.runInNewContext(src+';mountGames',{document:{createElement:element,getElementById:()=>null},fetch:async()=>({ok:true,json:async()=>data})});
   const drawer=element('div');await mount(drawer,project,true);
   const [search,,list]=drawer.children;search.value=id;search.oninput();
   assert.equal(list.children.length,1);
   list.children[0].onclick();
   const [back,,scope,runs]=drawer.children;
   assert(scope.children.some(x=>x.tag==='p'));
   assert(runs.children.some(x=>x.tag==='article'&&x.children.some(y=>y.textContent?.includes(fps))));
   if(project==='nxnative'){
     const reportText=runs.children.filter(x=>x.tag==='article').flatMap(x=>x.children.map(y=>y.textContent));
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
 assert(!matches({sourcePlatform:null,hostPlatform:'iPhone'},'Switch 2','iPhone'));
 assert(matches({sourcePlatform:null,hostPlatform:'iPhone'},'',''));
 assert(!matches({sourcePlatform:'Nintendo Switch',hostPlatform:'Android'},'Switch 1','iPhone / iPad'));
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
