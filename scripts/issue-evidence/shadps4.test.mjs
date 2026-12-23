import test from 'node:test';
import assert from 'node:assert/strict';
import {publication,synchronize} from './sync.mjs';
import {shadPS4Metadata,shadPS4Repository as repo} from './shadps4.mjs';
import {issueProjects,sources} from '../compat/coverage-sources.mjs';

const now='2026-12-23T10:00:00Z',recent='2026-12-22T10:00:00Z',old='2026-10-31T20:06:32Z';
const base='https://api.github.com/repos/'+repo;
const parent=(number,system,build,status,serial='CUSA01623')=>({
 number,state:'open',updated_at:recent,repository_url:base,title:serial+' - Sample',
 labels:[{name:'os-'+system},{name:'status-'+status}],
 body:[
  ['Game serial',serial],['Game version','1.02'],
  ["Used emulator's version (only major released versions are acceptable)",build],
  ['Current status','Boots'],['Operating System',system],
 ].map(([key,val])=>'### '+key+'\n\n'+val).join('\n\n'),
});
const roots=[parent(976,'macOS','0.9.0','menus'),parent(416,'Windows','0.7.0','ingame'),parent(423,'Linux','0.7.0','ingame')];
const comment=(n,id,body,updated_at=recent)=>({id,updated_at,body,issue_url:base+'/issues/'+n});
const historical=comment(976,6548501049,[
 'Title ID: CUSA01623','Emulator: shadPS4 v0.21.0','Operating System: macOS 27',
 'Compatibility assessment: In-game, variable performance','Combat 20–30 FPS. Original text must not be stored.',
].join('\n'),old);

function mock(issues,comments=[],calls=[]){
 return async(path,single)=>{
  calls.push(path);
  if(!path.startsWith('/repos/'+repo+'/issues'))return {items:[],more:false};
  if(single)return {item:issues.find(i=>path.endsWith('/'+i.number))};
  return {items:path.includes('/comments?')?comments:issues,more:false};
 };
}
test('tracker identity is registered and three systems with the same CUSA stay separate',async()=>{
 assert.equal(issueProjects.shadps4,repo);
 assert.match(sources.shadps4.documents[0].source,/shadps4-game-compatibility/);
 const api=mock(roots);
 const state=await synchronize({api,rules:[],startedAt:now});
 const reports=Object.values(state.candidates).map(x=>x.evidence);
 assert.equal(reports.length,3);
 assert.deepEqual(new Set(reports.map(x=>x.host)),new Set(['macOS','Windows','Linux']));
 assert.ok(reports.every(x=>x.sourceId==='CUSA01623'&&x.reportedStatus==='boots'));
 assert.equal(state.candidates[repo+'#976'].evidence.trackerStatus,'menus');
 assert.equal(state.candidates[repo+'#416'].evidence.trackerStatus,'ingame');
 assert.ok(Object.values(state.candidates).every(x=>x.review==='required'));
 assert.deepEqual(await synchronize({api,rules:[],prior:state,startedAt:now}),state);
 assert.doesNotMatch(publication(state),/CUSA01623/);
});

test('historical M5 fixture is assessed directly, never by widening the recent poll',async()=>{
 const calls=[];
 const state=await synchronize({api:mock(roots,[historical],calls),rules:[],startedAt:now});
 assert.equal(state.pending[repo+'#976#6548501049'],undefined);
 assert.ok(calls.filter(p=>p.startsWith('/repos/'+repo+'/issues?')||p.startsWith('/repos/'+repo+'/issues/comments?'))
  .every(p=>new URLSearchParams(p.split('?')[1]).get('since')==='2026-12-16T10:00:00.000Z'));
 assert.deepEqual(shadPS4Metadata(roots[0],historical),{
  sourceId:'CUSA01623',trackerHost:'macOS',trackerStatus:'menus',host:'macOS',
  projectBuild:'0.21.0',gameVersion:null,reportedStatus:'ingame',
 });
});

test('comments keep exact provenance and cannot inherit game patch, status, or FPS',async()=>{
 const blood=parent(2243,'macOS','0.14.0','ingame','CUSA03173');
 blood.body=blood.body.replace('1.02','1.09')+'\n\n### Description\n\n11–18 FPS.';
 const direct=comment(976,10,historical.body);
 const unchanged=comment(2243,11,'No changes on shadPS4 0.19.0.');
 const differentOS=comment(976,12,'OS: Windows\nEmulator: shadPS4 v0.21.0\nGameplay');
 const differentSerial=comment(976,13,'Title ID: CUSA03173\nOS: macOS\nEmulator: shadPS4 v0.21.0\nGameplay');
 const state=await synchronize({api:mock([...roots,blood],[direct,unchanged,differentOS,differentSerial]),rules:[],startedAt:now});
 const data=id=>state.pending[repo+'#'+id].evidence;
 assert.equal(data('976#10').host,'macOS');
 assert.equal(data('976#10').projectBuild,'0.21.0');
 assert.equal(data('976#10').gameVersion,null);
 assert.equal(data('2243').gameVersion,'1.09');
 assert.equal(data('2243#11').gameVersion,null);
 assert.equal(data('2243#11').projectBuild,'0.19.0');
 assert.equal(data('2243#11').reportedStatus,null);
 assert.equal(data('2243#11').host,null);
 assert.equal(data('976#12').host,null);
 assert.equal(data('976#13').host,null);
 assert.doesNotMatch(JSON.stringify(state),/11–18|20–30|Original text/);
 assert.doesNotMatch(publication(state),/CUSA01623|CUSA03173/);
});

test('a new source does not inherit the legacy global cursor; conflicting title id or OS is not accepted as verified',async()=>{
 const calls=[];
 const mismatched=parent(18,'macOS','0.9.0','boots');
 mismatched.body=mismatched.body.replace('CUSA01623','CUSA03173');
 const wrongOS=parent(19,'macOS','0.9.0','boots');
 wrongOS.labels[0].name='os-Linux';
 const state=await synchronize({prior:{version:1,watermark:recent},api:mock([mismatched,wrongOS],[],calls),rules:[],startedAt:now});
 assert.equal(state.pending[repo+'#18'],undefined);
 assert.equal(state.pending[repo+'#19'].evidence.host,null);
 assert.ok(calls.some(p=>p.startsWith('/repos/'+repo+'/issues?')&&new URLSearchParams(p.split('?')[1]).get('since')==='2026-12-16T10:00:00.000Z'));
});
