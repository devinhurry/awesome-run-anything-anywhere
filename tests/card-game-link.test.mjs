import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const app=readFileSync(new URL('../arcade/app.js',import.meta.url),'utf8');
const element=(tag,cls,textContent)=>({tag,cls,textContent,children:[],dataset:{},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},focus(){},prepend(...x){this.children.unshift(...x)},style:{setProperty(){}},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x}});
test('all project title controls open in-page detail, with compatibility included only where available',()=>{
 const rendered=app.match(/^function card\(.*$/m)?.[0],modal=app.match(/^let currentProjectHome[\s\S]+?^function openProject\([\s\S]+?^}/m)?.[0];
 assert(rendered&&modal);
 for(const zh of [true,false]){
   const mounted=[];const nodes=new Map(),$=key=>{if(!nodes.has(key))nodes.set(key,element(key));return nodes.get(key)};
   $('project-dialog').showModal=()=>$('project-dialog').open=true;
   const card=vm.runInNewContext(rendered+'\n'+modal+'\ncard',{hasGameProject:id=>['s2arm','nxnative'].includes(id),rememberDialogTrigger:()=>{},navigateDetail:(_,render)=>render(),el:element,$,zh,t:(a,b)=>zh?b:a,URLSearchParams,mountGames:(view,id)=>mounted.push([view,id]),palettes:Array(8).fill(['','']),slug:s=>s.toLowerCase(),projectMark:()=>element("img"),platformMark:()=>element("i"),lang:zh?'zh':'en',catalog:{guests:[{label:{en:'Switch 1',zh:'Switch 1'},groups:[{label:{en:'Windows',zh:'Windows'},projects:['savagewindrecomp']},{label:{en:'Linux',zh:'Linux'},projects:['savagewindrecomp']},{label:{en:'macOS',zh:'macOS'},projects:['nxnative']}]}]},shapes:Array(8).fill('')});
   for(const id of ['s2arm','nxnative','wine','savagewindrecomp']){
     const tile=card({id,sourceId:id,name:id,index:0,category:'Tools',route:id==='savagewindrecomp'?'The Legend of Zelda: Breath of the Wild (Switch 1.8.2) → Windows and Linux':'A → B',status:'Active',type:'Native',body:['Description'],links:[{url:'https://example.org',label:'Source'}],stars:id==='wine'?0:id==='s2arm'?1234:undefined,lastCommit:id==='s2arm'?'2026-12-22T23:59:00Z':id==='wine'?'invalid':null});
     const primary=tile.children[0], stars=tile.children[1].children.find(n=>n.cls==='project-stars');
     if(id==='s2arm')assert.equal(stars.textContent,'★ 1,234');
     else if(id==='wine')assert.equal(stars.textContent,'★ 0');
     else assert.equal(stars,undefined);
     const updated=tile.children[1].children.find(n=>n.cls==='project-updated');
     if(id==='s2arm')assert.equal(updated.dateTime,'2026-12-22T23:59:00Z');
     else assert.equal(updated,undefined);
     assert.equal(primary.children.find(n=>n.tag==='small').textContent,'001');
     assert.equal(primary.tag,'button');assert.equal(primary.type,'button');assert.equal(primary.href,undefined);
     primary.onclick(); assert.equal($('project-dialog').open,true);
     assert.equal($('project-title').textContent,id);
    assert.equal($('detail-caption').textContent,'Tools · Active');
     assert($('project-content').children[0].children.some(x=>x.cls==='detail-summary'&&x.textContent));
     assert.equal($('project-home').href,'https://example.org');assert.equal($('project-home').hidden,false);
     assert(!$('project-content').children.some(x=>x.children.some(y=>y.cls==='project-sources')));
     if(id==='savagewindrecomp'){
      const [intro,route,scope]=$('project-content').children[0].children;
      assert.deepEqual(route.children[0].children[1].children.map(chip=>chip.children[1].textContent),['Nintendo Switch']);
      assert.deepEqual(route.children[1].children[1].children.map(chip=>chip.children[1].textContent),['Windows','Linux']);
      assert.match(scope.children[1].textContent,/Switch 1\.8\.2/);
    }
    const game=$('project-content').children.flatMap(x=>x.children).find(x=>x.cls==='compat-library');
     if(id==='wine'||id==='savagewindrecomp')assert.equal(game,undefined);
     else {assert.deepEqual(mounted.at(-1),[game,id])}
   }
 }
});
test('drawer URLs preserve the shelf, history, exact identity and report selection',async()=>{
 const nav=app.match(/^const detailKeys=[\s\S]+?^let locationReady=false;/m)?.[0];assert(nav);
  const location={href:'https://example.org/?view=games&q=title&from=Switch+2&to=iPhone'},loc=new URL(location.href),history={state:null,backCalls:0};
 for(const op of ['replaceState','pushState'])history[op]=function(state,_,url){this.state=state;location.href=String(url)};
 history.back=()=>history.backCalls++;
 const nodes={query:{value:'title'},'game-sort':{value:'title'},'game-tested':{checked:false},'project-dialog':{open:true,close(){this.open=false}}};
 const project={id:'s2arm'},row={title:'Donkey Kong Bananza',sourceId:'040074A01BF12000'},key='["040074A01BF12000","Switch 2","Nintendo Switch 2"]';
 let rendered=null;
 const api=vm.runInNewContext('let src="Switch 2",dst="iPhone",preferredHost="",view="games",relatedRequest=0;'+nav+';({navigateDetail,closeDetail,restoreLocation,saveShelf})',{
   location,loc,history,$:id=>nodes[id],filters:[],catalog:{},zh:false,data:[project],
   setView(){},journey(){},selectedGameHost:()=>"iPhone",openProject(){},openGameGroup:(rows,b,h,report,all)=>{rendered=[rows[0].row.title,h,report,all]},
   localizeRoute:(_,s,d)=>[s,d],loadGames:async()=>[row],gameKey:()=>key,exactGameKey:()=>null
 });
 api.navigateDetail({project:'s2arm',game:key},()=>{});assert.equal(loc.searchParams.get('q'),'title');assert.equal(loc.searchParams.get('game'),key);
 api.closeDetail();assert.equal(history.backCalls,1);
 history.state=null;loc.searchParams.set('report','s2arm');loc.searchParams.set('scope','all');location.href=loc.href;
 await api.restoreLocation();assert.deepEqual(rendered,['Donkey Kong Bananza','iPhone','s2arm',true]);
 api.closeDetail();assert.equal(new URL(location.href).searchParams.has('game'),false);assert.equal(new URL(location.href).searchParams.has('scope'),false);assert.equal(new URL(location.href).searchParams.get('view'),'games');
});
