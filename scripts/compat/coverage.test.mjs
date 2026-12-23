import test from 'node:test';
import assert from 'node:assert/strict';
import {collect,createFetcher,reportedSettings} from './coverage.mjs';

const ts=n=>new Date(Date.UTC(2026,11,n)).toISOString();
const doc=n=>({url:'https://sources.example/'+n,source:'https://sources.example/'+n,marker:/^catalog fixtures/});
const stamp=d=>({digest:d,etag:'"'+d+'"'});
const body=d=>({stamp:stamp(d),text:'catalog fixtures'});
const catalog={projects:['nxnative','well','reference','partial','malformed','missing','deferred','nosource'].map(id=>({id}))};
const registry={
 nxnative:{kind:'structured',adapter:'nxnative',documents:[doc('a')]},
 well:{kind:'structured',adapter:'well',documents:[doc('b')]},
 reference:{kind:'reference',documents:[doc('ref')]},
 partial:{kind:'reference',documents:[doc('present'),doc('missing')]},
 malformed:{kind:'reference',documents:[doc('not-a-catalog')]},
 missing:{kind:'reference',documents:[doc('missing')]},
 deferred:{kind:'reference',documents:[doc('quota')]},
};
const source={scope:'upstream',url:'https://sources.example/source'};
const good={sourceId:'ID-1',title:'Fixture title',sourcePlatform:'PS4',hostPlatform:'macOS',edition:null,compatibility:'observed-gameplay',source,
 observations:[{device:'Fixture M1',testDate:'2026-12-02',build:'0.5-test',fps:50,metric:'gameplay-median',conditions:'1080p, 1920×1080; Metal 3; frame generation off; MetalFX off; raw-private-phrase',source}]};

test('inventory includes every ID; distinguish no source, unavailable, partial, changed format and deferred',async()=>{
 const p=await collect({catalog,registry,clock:()=>ts(7),
  get:async url=>{
   if(url.endsWith('/missing'))throw Error('vendor-secret-404');
   if(url.endsWith('/quota'))throw Object.assign(Error('rate-limit'),{code:'deferred'});
   if(url.endsWith('/not-a-catalog'))return {...body('x'),text:'redirected to an unrelated homepage'};
   return body(url);
  },
  parse:async(project,get)=>{await get(registry[project].documents[0].url);return {project,games:[good]}},
  snapshots:{well:[{...good,notes:'published/corrected by reviewer'}]},
  issueState:{sourceWatermarks:{'seedds/nxnative':ts(6)},commentWatermarks:{'seedds/nxnative':ts(5)},blockedSources:{'seedds/nxnative':true}}
 });
 assert.equal(p.report.totalProjects,8);
 assert.equal(Object.values(p.report.totals).reduce((a,b)=>a+b),8);
 const r=p.report.projects;
 assert.equal(r.nxnative.status,'structured');
 assert.deepEqual(r.nxnative.issueReview,{scope:'review-only',state:'held',through:ts(5)});
 assert.equal(r.nxnative.official.withFPS,1);
 assert.equal(r.well.changes.changed,1);assert.equal(r.well.reviewed.rows,1);
 assert.equal(r.reference.status,'reference-read');assert.equal(r.reference.official,null);
 assert.equal(r.partial.status,'partial');assert.equal(r.partial.lastSuccessAt,null);
 assert.equal(r.malformed.status,'needs-review');assert.equal(r.malformed.lastSuccessAt,null);
 assert.equal(r.missing.status,'unavailable');assert.equal(r.missing.lastAttemptAt,ts(7));
 assert.equal(r.deferred.status,'deferred');assert.equal(r.deferred.lastAttemptAt,null);
 assert.equal(r.nosource.status,'no-configured-source');assert.equal(r.nosource.lastAttemptAt,null);
 assert(!JSON.stringify(p).includes('vendor-secret-404'));
 assert(!JSON.stringify(p.candidates).includes('raw-private-phrase'));
 assert.deepEqual(p.candidates.well.rows[0].observations[0].settings,{resolution:'1920×1080',renderer:'Metal 3',frameGeneration:'off',metalFX:'off'});
});

test('conditional 304 skips reparse and preserves candidates; later failures do not advance successful read',async()=>{
 const config={catalog:{projects:[{id:'well'}]},registry:{well:registry.well},
  parse:async(id,get)=>{await get('https://sources.example/b');return {project:id,games:[good]}}};
 const first=await collect({...config,clock:()=>ts(7),get:async()=>body('v1')});
 const second=await collect({...config,prior:first.state,clock:()=>ts(8),
  get:async(_url,old)=>{assert.equal(old.etag,'"v1"');return {text:null,stamp:old}},
  parse:()=>{throw Error('304 must not reparse')}
 });
 assert.equal(second.report.projects.well.status,'unchanged');assert.equal(second.report.projects.well.lastSuccessAt,ts(8));
 assert.equal(second.candidates.well.stale,false);
 const failed=await collect({...config,prior:second.state,clock:()=>ts(9),get:async()=>body('different'),parse:()=>{throw Error('invalid official row')}});
 assert.equal(failed.report.projects.well.status,'needs-review');
 assert.equal(failed.report.projects.well.lastAttemptAt,ts(9));assert.equal(failed.report.projects.well.lastSuccessAt,ts(8));
 assert.equal(failed.candidates.well.stale,true);
 assert.equal(failed.state.well.stamps['https://sources.example/b'].etag,'"v1"');
});

test('transport is anonymous and allowlisted; cap of one origin does not stop another',async()=>{
 const alternate={...doc('alt'),url:'https://other.example/compat'};
 const net=createFetcher({registry:{a:registry.nxnative,b:{kind:'reference',documents:[alternate]}},delay:0,
  fetcher:async(url,opts)=>{
   assert.equal(opts.redirect,'error');assert(!opts.headers.authorization);
   if(url==='https://sources.example/a')return new Response('',{status:429,headers:{'retry-after':'5'}});
   assert.equal(opts.headers['if-none-match'],'"old"');
   return new Response(null,{status:304});
  }
 });
 await assert.rejects(()=>net('http://sources.example/a'),/Unregistered/);
 await assert.rejects(()=>net('https://sources.example/a'),/unavailable/);
 await assert.rejects(()=>net('https://sources.example/a'),err=>err.code==='deferred');
 const out=await net(alternate.url,stamp('old'));assert.equal(out.text,null);
 assert.deepEqual(reportedSettings('peak of 75 fps in scene'),{});
});
