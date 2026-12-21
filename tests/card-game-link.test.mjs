import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const app=readFileSync(new URL('../arcade/app.js',import.meta.url),'utf8');
const element=(tag,cls,textContent)=>({tag,cls,textContent,children:[],style:{setProperty(){}},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x}});
test('all project title controls open in-page detail, with compatibility included only where available',()=>{
 const rendered=app.match(/^function card\(.*$/m)?.[0],modal=app.match(/^function openProject\([\s\S]+?^}/m)?.[0];
 assert(rendered&&modal);
 for(const zh of [true,false]){
   const mounted=[];const nodes=new Map(),$=key=>{if(!nodes.has(key))nodes.set(key,element(key));return nodes.get(key)};
   $('project-dialog').showModal=()=>$('project-dialog').open=true;
   const card=vm.runInNewContext(rendered+'\n'+modal+'\ncard',{el:element,$,zh,t:(a,b)=>zh?b:a,URLSearchParams,mountGames:(view,id)=>mounted.push([view,id]),palettes:Array(8).fill(['','']),slug:s=>s.toLowerCase(),projectMark:()=>element("img"),ways:new Map([['Switch 1',new Map([['Windows / Linux',['savagewindrecomp']],['macOS',['nxnative']]])]]),shapes:Array(8).fill('')});
   for(const id of ['s2arm','nxnative','wine','savagewindrecomp']){
     const primary=card({id,name:id,index:0,category:'Tools',route:id==='savagewindrecomp'?'The Legend of Zelda: Breath of the Wild (Switch 1.8.2) → Windows and Linux':'A → B',status:'Active',type:'Native',body:['Description'],links:[{url:'https://example.org',label:'Source'}]}).children[0];
     assert.equal(primary.tag,'button');assert.equal(primary.type,'button');assert.equal(primary.href,undefined);
     primary.onclick(); assert.equal($('project-dialog').open,true);
     assert.equal($('project-title').textContent,id);
    assert.deepEqual($('project-content').children[0].children[0].children.map(n=>n.textContent),['Active','Tools']);
     assert($('project-content').children.some(x=>x.cls.includes('project-about')&&x.children.some(y=>y.tag==='p'&&y.textContent)));
     assert($('project-content').children.some(x=>x.children.some(y=>y.cls==='project-sources'&&y.children[0].href==='https://example.org')));
     if(id==='savagewindrecomp'){
      const [badges,route,scope]=$('project-content').children[0].children;
      assert.equal(route.children[0].children[1].textContent,'Nintendo Switch');
      assert.equal(route.children[1].children[1].textContent,'Windows / Linux');
      assert.match(scope.children[1].textContent,/Switch 1\.8\.2/);
    }
    const game=$('project-content').children.flatMap(x=>x.children).find(x=>x.cls==='compat-library');
     if(id==='wine'||id==='savagewindrecomp')assert.equal(game,undefined);
     else {assert.deepEqual(mounted.at(-1),[game,id])}
   }
 }
});
