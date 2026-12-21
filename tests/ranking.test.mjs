import test from 'node:test';
import assert from 'node:assert/strict';
import {visibleCatalog,rankScore} from '../arcade/catalog.mjs';
import {evidence} from '../scripts/activity.mjs';
const at='2026-12-21',old='2026-09-22T12:00:00Z';
test('smooth star weighting, day-90 half life, unknown and future',()=>{
 const score=(stars,lastCommit)=>rankScore({stars,lastCommit},at);
 assert.ok(score(20000,at)>score(10000,at));assert.ok(score(1000,at)>score(20000,"2025-12-21"));assert.equal(score(0,old),17.5);assert.equal(score(-1,old),null);assert.equal(score(0,'2027-01-01'),null);assert.equal(rankScore(null,at),null);
});
test('ignore identifiable bots, unlinked authors, prereleases, drafts and out-of-window events',()=>{
 const commit=(login,committedDate)=>({author:{user:{login}},committedDate});
 const h={history:{nodes:[commit('a',old),commit('a',at),commit('b',at),commit('renovate[bot]',at),commit('',at),commit('c','2026-09-21'),commit('d','2026-12-22')]}};
 const releases={nodes:[{publishedAt:at,isDraft:true},{publishedAt:at,isPrerelease:true},{publishedAt:'2026-09-21'}]};
 assert.deepEqual(evidence(h,releases,at),{commits:3,days:2,stableRelease:null});
 releases.nodes.push({publishedAt:old,isDraft:false,isPrerelease:false});assert.equal(evidence(h,releases,at).stableRelease,old);
});
test('editorial experimental status is derived only, stable order, unknown last',()=>{
 const projects=['u','b','a','m'].map(id=>({id,en:{status:id==='m'?'Mature':'Experimental'},zh:{status:id==='m'?'成熟':'实验性'}}));
 const rec={stars:200,lastCommit:at,activity90:{commits:3,days:2}};
 const c={projects,activity:{asOf:at,records:{b:rec,a:{...rec,activity90:{commits:5,days:1}},m:rec}}};
 const p=visibleCatalog(c).projects;assert.deepEqual(p.map(x=>x.id),['b','a','m','u']);assert.deepEqual(p.map(x=>x.en.status),['Active','Experimental','Mature','Experimental']);assert.equal(p[0].zh.status,'活跃');assert.equal(c.projects[1].en.status,'Experimental');
});
