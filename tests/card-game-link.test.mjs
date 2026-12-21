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
   const nodes=new Map(),$=key=>{if(!nodes.has(key))nodes.set(key,element(key));return nodes.get(key)};
   $('project-dialog').showModal=()=>$('project-dialog').open=true;
   const card=vm.runInNewContext(rendered+'\n'+modal+'\ncard',{el:element,$,zh,t:(a,b)=>zh?b:a,URLSearchParams,palettes:Array(8).fill(['','']),shapes:Array(8).fill('')});
   for(const id of ['s2arm','nxnative','wine']){
     const primary=card({id,name:id,index:0,category:'Tools',route:'A → B',status:'Active',type:'Native',body:['Description'],links:[{url:'https://example.org',label:'Source'}]}).children[0];
     assert.equal(primary.tag,'button');assert.equal(primary.type,'button');assert.equal(primary.href,undefined);
     primary.onclick(); assert.equal($('project-dialog').open,true);
     assert.equal($('project-title').textContent,id);
     assert($('project-content').children.some(x=>x.textContent==='Description'));
     assert($('project-content').children.some(x=>x.tag==='ul'&&x.children[0].children[0].href==='https://example.org'));
     const game=$('project-content').children.find(x=>x.tag==='iframe');
     if(id==='wine')assert.equal(game,undefined);
     else {assert(game.src.includes('project='+id));assert(game.src.includes('embed=1'))}
   }
 }
});
