import test from 'node:test';
import assert from 'node:assert/strict';
import {synchronize,repositories,issueKey,publication,fingerprint,collectorSummary} from './sync.mjs';
const [nx,,,mng]=repositories;
const day='2026-12-22T00:00:00Z',tomorrow='2026-12-23T00:00:00Z',after='2026-12-24T00:00:00Z';
const row=(number,updated_at,title,body)=>({number,updated_at,state:'open',title,body,user:{login:'must-not-persist'}});
const nxQuestions=(n,at)=>Array.from({length:n},(_,i)=>row(i+1,at,'0100F2C0115B6000 FPS?','Expected FPS?'));
const mngReport=at=>row(987,at,'01007EF00011E000 playtest','Measured 53 FPS on MacBook Air M2.');
const api=fixtures=>async path=>{
 const [prefix,qs]=path.split('?'),q=new URLSearchParams(qs);
 const repo=repositories.find(r=>prefix==='/repos/'+r+'/issues');
 const rows=(fixtures[repo]||[]).filter(x=>Date.parse(x.updated_at)>=Date.parse(q.get('since')||0));
 const page=Number(q.get('page')||1);
 return {items:rows.slice((page-1)*100,page*100),more:rows.length>page*100};
};
const key=issueKey(mng,987);
test('fair display and independent checkpoint keep the older MNG item across days',async()=>{
 const fixtures={[nx]:nxQuestions(250,'2026-12-21T23:00:00Z'),[mng]:[mngReport('2026-12-21T20:00:00Z')]};
 const first=await synchronize({rules:[],api:api(fixtures),startedAt:day});
 const second=await synchronize({prior:JSON.parse(JSON.stringify(first)),rules:[],api:api(fixtures),startedAt:tomorrow});
 assert.equal(first.sourceWatermarks[mng],day);
 assert.equal(Object.keys(second.candidates).length,250);assert(second.candidates[key]);
 assert.equal(Object.keys(second.pending).length,251);assert.equal(second.pending[key].review,'required');
 assert(!/Measured 53|must-not-persist/.test(JSON.stringify(second)));
 assert(!publication(second).includes(key));
 const migrated=await synchronize({prior:{version:1,watermark:day,candidates:first.candidates},rules:[],api:api(fixtures),startedAt:tomorrow});
 assert(migrated.pending[key]);assert.equal(Object.keys(migrated.pending).length,250);
});
test('a repository at capacity holds both cursors while healthy repositories proceed; replays first-run floor after recovery',async()=>{
 const fixtures={[nx]:nxQuestions(1001,'2026-12-22T12:00:00Z'),[mng]:[mngReport('2026-12-22T12:00:00Z')]};
 const limited=await synchronize({rules:[],api:api(fixtures),startedAt:tomorrow});
 assert(!limited.sourceWatermarks[nx]);assert(!limited.commentWatermarks[nx]);
 assert.equal(limited.sourceWatermarks[mng],tomorrow);assert.equal(limited.commentWatermarks[mng],tomorrow);
 assert.equal(limited.blockedSources[nx].reason,'pending-capacity');assert.equal(Object.keys(limited.pending).length,1001);
 const missing=fixtures[nx].find(x=>!limited.pending[issueKey(nx,x.number)]);assert(missing);
 const cleared=fixtures[nx].find(x=>limited.pending[issueKey(nx,x.number)]);
 const retry={...fixtures,[nx]:fixtures[nx].map(x=>x===cleared?row(x.number,'2026-12-23T12:00:00Z','Resolved','No relevant observations'):x)};
 const result=await synchronize({prior:JSON.parse(JSON.stringify(limited)),rules:[],api:api(retry),startedAt:after});
 assert(result.pending[issueKey(nx,missing.number)]);assert(!result.blockedSources[nx]);assert.equal(result.sourceWatermarks[nx],after);
 assert.equal(result.commentWatermarks[nx],after);assert(result.pending[key]);
});
test('explicit bounded backfill recovers older rows from a legacy display-only checkpoint',async()=>{
 const prior={version:1,watermark:day,candidates:{}};
 const fixtures={[mng]:[mngReport('2026-12-21T20:00:00Z')]};
 const skipped=await synchronize({prior,rules:[],api:api(fixtures),startedAt:tomorrow});assert(!skipped.pending[key]);
 const recovered=await synchronize({prior,rules:[],api:api(fixtures),startedAt:tomorrow,backfillSince:'2026-12-21T19:00:00Z'});
 assert(recovered.pending[key]);assert(!publication(recovered).includes(key));
 await assert.rejects(synchronize({prior,rules:[],api:api(fixtures),startedAt:tomorrow,backfillSince:'2026-12-01T00:00:00Z'}),/seven days/);
});
test('malformed legacy metadata blocks all cursor changes instead of dropping candidates',async()=>{
 for(const prior of [
  {version:1,watermark:day,candidates:[]},
  {version:1,watermark:day,candidates:{[key]:{issueUpdatedAt:'bad',issueState:'open'}}},
  {version:1,watermark:day,sourceWatermarks:{[nx]:'bad'}},
  {version:1,watermark:day,blockedSources:{[nx]:{issueSince:day}}},
 ]){
  const before=JSON.stringify(prior);
  await assert.rejects(synchronize({prior,rules:[],startedAt:tomorrow,api:async()=>{throw Error('Should not fetch')}}),/Invalid (collector|pending)/);
  assert.equal(JSON.stringify(prior),before);
 }
});
test('same ID rename removes obsolete candidate; an exact approved row moves pending to reviewed',async()=>{
 const firstIssue=mngReport('2026-12-21T20:00:00Z');
 const first=await synchronize({rules:[],api:api({[mng]:[firstIssue]}),startedAt:day});
 const renamed=row(987,'2026-12-22T00:00:00Z','Resolved','No gameplay measurement.');
 const removed=await synchronize({prior:first,rules:[],api:api({[mng]:[renamed]}),startedAt:tomorrow});
 assert(!removed.pending[key]);
 const rule={repo:mng,number:987,project:'macnativegames',fingerprint:fingerprint(firstIssue),sourceId:'01007EF00011E000',title:'Breath of the Wild',sourcePlatform:'Nintendo Switch',hostPlatform:'macOS',compatibility:'observed-gameplay',device:'MacBook Air M2',observed:[{fps:53,conditions:'Reported gameplay'}]};
 const fetcher=api({[mng]:[firstIssue]});
 const reviewed=await synchronize({prior:first,rules:[rule],api:async(path,single)=>single?{item:firstIssue}:fetcher(path),startedAt:tomorrow});
 assert(!reviewed.pending[key]);assert(reviewed.reviewed[key]);assert(publication(reviewed).includes(key));
 const lost=await synchronize({prior:reviewed,rules:[rule],api:async(path,single)=>single?{item:null}:fetcher(path),startedAt:after});
 assert(!lost.reviewed[key]);assert.equal(lost.invalid[key].reason,'not-found');
});
test('Actions summary shows capacity holds without carrying titles, bodies or identities',async()=>{
 const result=await synchronize({rules:[],api:api({[nx]:nxQuestions(1001,'2026-12-22T12:00:00Z')}),startedAt:tomorrow});
 const note=collectorSummary(result);
 assert.match(note,/seedds\/nxnative: pending limit reached/);assert.match(note,/Both cursors held/);
 assert(!/Expected FPS|0100F2C|must-not-persist/.test(note+JSON.stringify(result)));
});
