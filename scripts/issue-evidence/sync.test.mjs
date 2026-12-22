import test from 'node:test';
import assert from 'node:assert/strict';
import {fingerprint, makeTransport, publication, reviewedRecord, synchronize} from './sync.mjs';
const repo='seedds/nxnative', key=repo+'#1';
const stamp='2026-12-10T10:15:00Z', nextStamp='2026-12-10T10:45:00Z';
const make=(number=1,options={})=>({number,state:'open',updated_at:'2026-12-10T10:00:00Z',title:'Game reached gameplay',body:'Title ID 0100000000010000, test body (not stored)',...options});
const actual=make();
const rule={repo,number:1,project:'nxnative',fingerprint:fingerprint(actual),sourceId:'0100000000010000',title:'Sample',sourcePlatform:'Nintendo Switch',hostPlatform:'macOS',compatibility:'observed-gameplay',build:'1.0.0',device:'Mac mini M2',observed:[{fps:30,conditions:'Game scene'}]};
test('reviewed gameplay facts keep real device/date status and no raw body',()=>{
 const row=reviewedRecord(rule,actual);
 assert.equal(row.game.observations[0].fps,30);
 assert.equal(row.game.observations[0].testDate,null);
 assert.equal(row.game.source.scope,'individual');
 assert.doesNotMatch(JSON.stringify(row),/not stored/);
});
test('pagination, replay, closure and reopen are exact; candidates carry no prose or claims',async()=>{
 let count=0,current=actual,queue=make(2),urls=[];
 const api=async(p,single)=>{urls.push(p);if(single)return {item:current};if(!p.includes(repo)||p.includes('/comments?'))return {items:[],more:false};count++;const page=new URLSearchParams(p.split('?')[1]).get('page');return page==='1'?{items:[queue],more:true}:{items:[queue],more:false}};
 const first=await synchronize({rules:[rule],api,startedAt:stamp});
 assert.equal(count,2);assert.equal(Object.keys(first.candidates).length,1);
 assert.doesNotMatch(JSON.stringify(first.candidates),/gameplay|not stored/);
 const second=await synchronize({rules:[rule],prior:first,api,startedAt:stamp});
 assert.deepEqual(first,second);
 assert.ok(urls.some(p=>p.includes('since=2026-12-10T10%3A00%3A00.000Z')));
 current=make(1,{state:'closed',updated_at:'2026-12-10T10:20:00Z'});queue=make(2,{state:'closed',updated_at:'2026-12-10T10:21:00Z'});
 const closed=await synchronize({rules:[rule],prior:second,api,startedAt:nextStamp});
 assert.equal(closed.reviewed[key].issueState,'closed');assert.equal(closed.candidates[repo+'#2'].issueState,'closed');
 current=make(1,{state:'open',updated_at:'2026-12-10T10:40:00Z'});
 const open=await synchronize({rules:[rule],prior:closed,api,startedAt:nextStamp});
 assert.equal(open.reviewed[key].issueState,'open');
});
test('edit or deletion removes previously reviewed evidence; never an automatic upgrade',async()=>{
 for(const item of [make(1,{body:'Target 120 FPS'}),null]){
  const out=await synchronize({rules:[rule],startedAt:stamp,api:async(_,single)=>single?{item}:{items:[],more:false}});
  assert.equal(out.reviewed[key],undefined);assert.ok(out.invalid[key]);
  assert.doesNotMatch(publication(out),/120|Sample/);
 }
});
test('a failed page or cap cannot mutate the previous state; pull requests are omitted',async()=>{
 const prior={version:1,watermark:stamp,reviewed:{},candidates:{},invalid:{}};
 await assert.rejects(synchronize({prior,rules:[rule],startedAt:nextStamp,maxPages:1,api:async()=>({items:[make()],more:true})}),/page cap/);
 assert.equal(prior.watermark,stamp);
 const x=await synchronize({prior,rules:[],startedAt:nextStamp,api:async()=>({items:[make(4,{pull_request:{}})],more:false})});assert.deepEqual(x.candidates,{});
});
test('HTTP transport performs only public REST GET without redirects and surfaces 403',async()=>{
 let target,opts;
 const get=makeTransport({token:'fixture-token',fetcher:async(u,o)=>{target=u;opts=o;return new Response('[]',{headers:{Link:'<https://example.invalid/>; rel="next"'}})}});
 const first=await get('/repos/seedds/nxnative/issues?state=all');assert.equal(first.more,true);assert.equal(target,'https://api.github.com/repos/seedds/nxnative/issues?state=all');assert.equal(opts.redirect,'error');assert.equal(opts.method,undefined);
 await assert.rejects(makeTransport({fetcher:async()=>new Response(null,{status:403})})('/repos/seedds/nxnative/issues?state=all'),/403/);
});

test('only the exact pinned comment supplies evidence; target FPS is not a reported value',async()=>{
 const comment={id:100,issue_url:'https://api.github.com/repos/seedds/nxnative/issues/1',updated_at:actual.updated_at,body:'120 target; actual 59.94'};
 const r={...rule,commentId:100,fingerprint:fingerprint({title:actual.title,body:comment.body}),observed:[{fps:59.94,conditions:'Observed; target not included'}]};
 const api=async(p,single)=>single?{item:p.includes('/comments/')?comment:actual}:{items:[],more:false};
 const state=await synchronize({rules:[r],api,startedAt:stamp});
 assert.equal(state.reviewed[key+'#100'].game.observations[0].fps,59.94);
 assert.match(state.reviewed[key+'#100'].game.source.url,/#issuecomment-100$/);
 assert.equal(reviewedRecord(r,actual,{...comment,id:101}),null);
 assert.equal(reviewedRecord(r,actual,{...comment,body:'90 target'}),null);
});

test('repo-wide comment deltas discover a new report in a reviewed thread, without publishing it',async()=>{
 const base='https://api.github.com/repos/'+repo;
 const parent=make(1,{title:'Sample game',body:'No performance from parent',repository_url:base});
 const comment=(id,body,updated_at=parent.updated_at,n=1)=>({id,body,updated_at,issue_url:base+'/issues/'+n,user:{login:'not stored'}});
 const approved=comment(100,'Gameplay 30 FPS');
 const pin={...rule,commentId:100,fingerprint:fingerprint({title:parent.title,body:approved.body})};
 const found=comment(101,'Gameplay 57 FPS');
 let pages=[[approved,found,comment(102,'Gameplay 99 FPS',parent.updated_at,2),{...found,id:103,issue_url:'https://api.github.com/repos/foreign/repo/issues/1'}],[found]];
 const request=[];
 const api=async(path,single)=>{
  request.push(path);
  if(single)return {item:path.endsWith('/comments/100')?approved:path.endsWith('/2')?{...parent,number:2,pull_request:{}}:parent};
  if(!path.startsWith('/repos/'+repo+'/issues/comments?'))return {items:[],more:false};
  const page=Number(new URLSearchParams(path.split('?')[1]).get('page'));return {items:pages[page-1],more:page<pages.length};
 };
 const first=await synchronize({rules:[pin],startedAt:stamp,api});
 assert.deepEqual(Object.keys(first.candidates),[key+'#101']);
 assert.equal(first.reviewed[key+'#100'].game.observations[0].fps,30);
 assert.doesNotMatch(JSON.stringify(first.candidates),/57 FPS|login|not stored/);
 assert.doesNotMatch(publication(first),/issuecomment-101/);
 assert.equal(first.commentWatermarks[repo],stamp);
 pages=[[comment(101,'Edited performance 48 FPS','2026-12-10T10:20:00Z')],[]];
 const second=await synchronize({rules:[pin],prior:first,startedAt:nextStamp,api});
 assert.deepEqual(Object.keys(second.candidates),[key+'#101']);
 assert.equal(second.candidates[key+'#101'].commentUpdatedAt,'2026-12-10T10:20:00Z');
 assert.ok(request.some(p=>p.includes('/comments?')&&p.includes('since=2026-12-10T10%3A00%3A00.000Z')));
 const before=structuredClone(second);
 await assert.rejects(synchronize({prior:second,rules:[],startedAt:nextStamp,maxPages:1,api}),/comment page cap/);
 await assert.rejects(synchronize({prior:second,rules:[],startedAt:nextStamp,api:async p=>{if(p.includes('/comments?'))throw Error('comments unavailable');return {items:[],more:false}}}),/comments unavailable/);
 assert.deepEqual(second,before);
});
test('repo-wide comment GET checks anonymous public repository identity',async()=>{
 const calls=[], target='/repos/'+repo+'/issues/comments?since=2026-12-01T00:00:00Z';
 const get=makeTransport({token:'fixture-token',fetcher:async (url,options)=>{calls.push([url,options]);return Response.json(url.endsWith(repo)?{full_name:repo,private:false,visibility:'public'}:[]) }});
 await get(target);await get(target);
 assert.equal(calls.length,3);assert.equal(calls[0][1].headers,undefined);
 assert.equal(calls[1][1].headers.Authorization,'Bearer fixture-token');
 await assert.rejects(get('/repos/foreign/repo/issues/comments?since=x'),/Unapproved/);
 await assert.rejects(makeTransport({fetcher:async()=>Response.json({full_name:repo,private:true,visibility:'private'})})(target),/not public/);
});
