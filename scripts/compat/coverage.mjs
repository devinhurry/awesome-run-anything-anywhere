import {readFile, readdir, writeFile, mkdir, rename, unlink, appendFile} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {refresh, validate} from './scrape.mjs';
import {documents as officialYAML,readOfficialYAML} from './official-yaml.mjs';
import {sources,issueProjects} from './coverage-sources.mjs';
import reviewedIssues from '../../arcade/issue-evidence.mjs';
import reviewedPrimary from '../../arcade/primary-evidence.mjs';

const hash=value=>createHash('sha256').update(value).digest('hex');
const now=()=>new Date().toISOString();
const validTime=s=>typeof s==='string'&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString()===s;
const canonical=value=>value===null||typeof value!=='object'?JSON.stringify(value)
 :Array.isArray(value)?'['+value.map(canonical).join(',')+']'
 :'{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')+'}';
const rowKey=r=>JSON.stringify([r.sourceId||r.source.url,r.edition??null,r.sourcePlatform,r.hostPlatform]);
const sorted=x=>[...x].sort((a,b)=>a.localeCompare(b,'en'));
const cleanHeader=s=>typeof s==='string'&&s.length<512&&!/[\r\n]/.test(s)?s:null;
export const statuses=['no-configured-source','structured','reference-read','unchanged','partial','unavailable','needs-review','deferred'];
const textLimit=8_000_000;

export function createFetcher({fetcher=fetch,registry=sources,limit=55,delay=150,timeout=12000,totalTimeout=90000}={}){
 const allowed=new Set(Object.values(registry).flatMap(x=>x.documents.map(d=>d.url)));
 const queue=new Map(),blocked=new Set(),deadline=AbortSignal.timeout(totalTimeout);
 let sent=0;
 async function get(url,old=null){
  assert(allowed.has(url),'Unregistered public compatibility endpoint');
  const address=new URL(url);
  assert(address.protocol==='https:'&&!address.username&&!address.password&&!address.port&&!address.hash,'Invalid compatibility endpoint');
  const key=address.origin;
  const job=(queue.get(key)||Promise.resolve()).then(async()=>{
   if(blocked.has(key)||sent>=limit||deadline.aborted)throw Object.assign(Error('request-budget'),{code:'deferred'});
   sent++;
   const headers={'user-agent':'RAA-compat-inventory/1.0','accept':'text/plain,text/html,application/json;q=0.8'};
   if(old?.etag)headers['if-none-match']=old.etag;
   else if(old?.modified)headers['if-modified-since']=old.modified;
   const result=await fetcher(url,{headers,redirect:'error',signal:AbortSignal.any([deadline,AbortSignal.timeout(timeout)])});
   if(result.status===304&&old?.digest)return {stamp:old,text:null};
   if(result.status===429||result.status===503&&result.headers.has('retry-after'))blocked.add(key);
   if(!result.ok)throw Error('unavailable');
   if(+result.headers.get('content-length')>textLimit)throw Error('body-limit');
   const reader=result.body?.getReader();
   if(!reader)throw Error('empty-body');
   const chunks=[];let size=0;
   try{
    for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>textLimit)throw Error('body-limit');chunks.push(value)}
   }finally{await reader.cancel().catch(()=>{})}
   const body=Buffer.concat(chunks);
   const text=new TextDecoder('utf-8',{fatal:true}).decode(body);
   return {text,stamp:{digest:hash(body),etag:cleanHeader(result.headers.get('etag')),modified:cleanHeader(result.headers.get('last-modified'))}};
  });
  queue.set(key,job.catch(()=>{}).then(()=>delay?new Promise(done=>setTimeout(done,delay)):undefined));
  return job;
 }
 return get;
}

const evidenceCounts=rows=>{
 const keys=new Set(rows.map(r=>JSON.stringify([r.sourceId||r.source.url,r.edition??null,r.sourcePlatform])));
 return {games:keys.size,rows:rows.length,observations:rows.reduce((n,r)=>n+(r.observations||[]).length,0),
  withFPS:rows.reduce((n,r)=>n+(r.observations||[]).filter(o=>o.fps!==null&&Number.isFinite(o.fps)||Number.isFinite(o.fpsMin)&&Number.isFinite(o.fpsMax)).length,0)};
};
// Keep explicit render settings when present; do not repeat first-person prose.
export function reportedSettings(text){
 if(typeof text!=='string')return {};
 const resolution=text.match(/\b([1-9]\d{2,3})\s*[x×]\s*([1-9]\d{2,3})\b/i);
 const renderer=text.match(/\b(Metal(?: [34])?|Vulkan|OpenGL|Direct3D 1[012])\b/i);
 const frameGeneration=text.match(/\bframe generation (on|off)\b/i);
 const metalFX=text.match(/\bMetalFX (on|off)\b/i);
 return {...(resolution?{resolution:resolution[1]+'×'+resolution[2]}:{}),
  ...(renderer?{renderer:renderer[1]}:{}),
  ...(frameGeneration?{frameGeneration:frameGeneration[1].toLowerCase()}:{}),
  ...(metalFX?{metalFX:metalFX[1].toLowerCase()}:{})};
}
const rowIndex=rows=>rows.map(r=>[hash(rowKey(r)),hash(canonical(r))]);
function diffRows(current,previous){
 const next=new Map(current),old=new Map(previous);
 return {added:[...next.keys()].filter(id=>!old.has(id)).length,
  changed:[...next].filter(([id,digest])=>old.has(id)&&old.get(id)!==digest).length,
  absent:[...old.keys()].filter(id=>!next.has(id)).length};
}
function issueStatus(id,state){
 const repo=issueProjects[id];if(!repo)return null;
 const issue=state?.sourceWatermarks?.[repo],comment=state?.commentWatermarks?.[repo],held=Boolean(state?.blockedSources?.[repo]);
 return {scope:'review-only',state:held?'held':validTime(issue)&&validTime(comment)?'scanned':'no-confirmed-scan',
  through:validTime(issue)&&validTime(comment)?[issue,comment].sort()[0]:null};
}
// Increment adapterSchema when its interpretation changes. A reviewed snapshot
// is comparison input, not part of the identity of an upstream read.
function sourceIdentity(plan){
 return hash(canonical({
  version:2,kind:plan.kind,adapter:plan.adapter??null,adapterSchema:plan.adapterSchema??1,
  ratedSerialsOnly:plan.ratedSerialsOnly===true,
  documents:plan.documents.map(d=>[d.url,d.source,d.marker.source,d.marker.flags]),
 }));
}
const readAdapter=(id,getText)=>Object.hasOwn(officialYAML,id)?readOfficialYAML(id,{getText}):refresh(id,getText);
export async function collect({catalog,snapshots={},additional=[],prior={},issueState,registry=sources,get=createFetcher({registry}),parse=readAdapter,clock=now,workers=4}){
 const startedAt=clock(),ids=sorted(catalog.projects.map(p=>p.id));
 assert.equal(new Set(ids).size,ids.length,'Duplicate catalog project ID');
 const output={},state={},candidates={};
 let index=0;
 async function project(id){
  const baseline=snapshots[id]||[];
  const reviewed=[...baseline,...additional.filter(r=>r.project===id).map(r=>r.game)];
  const counts=evidenceCounts(reviewed), plan=registry[id], issueReview=issueStatus(id,issueState);
  const base={kind:plan?.kind??'none',status:'no-configured-source',lastAttemptAt:null,lastSuccessAt:null,
   reviewed:counts,official:null,changes:null,sources:plan?.documents.map(d=>d.source)??[],issueReview};
  if(!plan){output[id]=base;return;}
  const sourceKey=sourceIdentity(plan), baselineKey=hash(canonical(baseline));
  // Legacy config omitted the adapter and regex flags, so it cannot attest
  // to the same source definition. Require one clean read rather than reuse it.
  const previous=prior[id]?.sourceKey===sourceKey?prior[id]:null;
  const old=validTime(previous?.lastSuccessAt)?previous:null;
  const attemptedAt=clock(),found=new Map(),provided=new Map();
  let unavailable=false,invalid=false,madeRequest=false;
  for(const doc of plan.documents){
   try{
    const item=await get(doc.url,old?.stamps?.[doc.url]);madeRequest=true;
    if(item.text!==null&&!doc.marker.test(item.text)){invalid=true;continue;}
    found.set(doc.url,item.stamp);provided.set(doc.url,item.text);
   }catch(error){if(error?.code!=='deferred')madeRequest=true;unavailable=true;}
  }
  const clean=found.size===plan.documents.length;let unchanged=clean&&old&&plan.documents.every(d=>old.stamps?.[d.url]?.digest===found.get(d.url)?.digest);
  const oldChanges=old?.baselineKey===baselineKey?old.changes??null:null;
  let official=old?.official??null,changes=oldChanges,proposals=old?.proposals??null,verifiedIndex=old?.verifiedIndex??null,reason=null;
  if(plan.kind==='structured'&&clean&&!unchanged){
   try{
    const normalized=await parse(plan.adapter,async url=>{
     if(!provided.has(url))throw Error('Adapter requested unregistered document');
     if(provided.get(url)===null){
      const doc=plan.documents.find(d=>d.url===url),item=await get(url,null);
      if(item.text===null||!doc.marker.test(item.text))throw Error('Changed adapter format');
      found.set(url,item.stamp);provided.set(url,item.text);
     }
     return provided.get(url);
    });
    assert.equal(normalized.project,id);validate(normalized.games);
    let rows=normalized.games;
    if(plan.ratedSerialsOnly){
     if(old?.official?.indexedSerials&&rows.length<old.official.indexedSerials*0.95)throw Object.assign(Error('Official serial inventory substantially shrank'),{code:'official-data-drop'});
     rows=rows.filter(r=>r.compatibility!=='unknown');
     if(old?.official?.rows&&rows.length<old.official.rows*0.95)throw Object.assign(Error('Official rated serial inventory substantially shrank'),{code:'official-data-drop'});
    }
    official=plan.ratedSerialsOnly?{...evidenceCounts(rows),indexedSerials:normalized.games.length,unknownSerials:normalized.games.length-rows.length}:evidenceCounts(rows);
    verifiedIndex=rowIndex(rows);
    changes=diffRows(verifiedIndex,rowIndex(baseline));
    // Review output contains only structured adapter rows, never raw documents/
    // issue bodies. First-person report prose stays out of automated artifacts.
    proposals=rows.map(r=>({
     sourceId:r.sourceId,title:r.title,titleZh:r.titleZh??null,edition:r.edition,sourcePlatform:r.sourcePlatform,hostPlatform:r.hostPlatform,
     build:r.build??null,compatibility:r.compatibility,source:r.source,
     observations:r.observations.map(({device,os,build,testDate,fps,fpsMin,fpsMax,fpsMetric,metric,conditions,source})=>({
      device,os:os??null,build:build??null,testDate,fps,fpsMin:fpsMin??null,fpsMax:fpsMax??null,metric:fpsMetric??metric??null,settings:reportedSettings(conditions),source
     }))
    }));
   }catch(error){invalid=true;official=old?.official??null;changes=oldChanges;if(error?.code==='official-data-drop')reason='official-data-drop';}
  }
  const success=clean&&!invalid;
  if(unchanged&&success&&old?.baselineKey!==baselineKey&&verifiedIndex)changes=diffRows(verifiedIndex,rowIndex(baseline));
  const status=success?(unchanged?'unchanged':plan.kind==='structured'?'structured':'reference-read')
   :invalid?'needs-review':unavailable&&found.size?'partial':madeRequest?'unavailable':'deferred';
  const lastSuccessAt=success?clock():old?.lastSuccessAt??null;
  const lastAttemptAt=madeRequest?attemptedAt:previous?.lastAttemptAt??null;
  output[id]={...base,status,lastAttemptAt,lastSuccessAt,official,changes,...(reason?{reason}:{})};
  if(success)state[id]={sourceKey,baselineKey,lastAttemptAt,lastSuccessAt,stamps:Object.fromEntries(found),official,changes,proposals,verifiedIndex};
  else state[id]={...previous,sourceKey,lastAttemptAt,lastSuccessAt}; // no advance of verified read or validators
  if(state[id].proposals)candidates[id]={lastSuccessAt,stale:!success,rows:state[id].proposals};
 }
 await Promise.all(Array.from({length:workers},async()=>{while(index<ids.length)await project(ids[index++]);}));
 const rows=Object.fromEntries(ids.map(id=>[id,output[id]])), totals=Object.fromEntries(statuses.map(status=>[status,Object.values(rows).filter(r=>r.status===status).length]));
 return {report:{version:1,generatedAt:clock(),inventoryStartedAt:startedAt,totalProjects:ids.length,totals,projects:rows},state,candidates};
}
const readJSON=(name,missing)=>readFile(name,'utf8').then(JSON.parse,e=>{if(e.code==='ENOENT'&&missing!==undefined)return missing;throw e;});
async function atomic(path,value){
 await mkdir(dirname(path),{recursive:true});const part=path+'.'+process.pid+'.tmp';
 try{await writeFile(part,JSON.stringify(value,null,2)+'\n',{flag:'wx'});await rename(part,path);}
 finally{await unlink(part).catch(()=>{});}
}
export function summary(report){
 return ['### Compatibility collection', '', 'Catalog projects: '+report.totalProjects,
  ...Object.entries(report.totals).map(([status,n])=>'- '+status+': '+n),
  ...Object.entries(report.projects).filter(([,p])=>p.reason==='official-data-drop').map(([id])=>'- '+id+': official inventory shrank unexpectedly; previous reviewed state was not changed.'),
  '', 'Existing reviewed snapshots remain unchanged. Automated adapter candidates require review.', ''].join('\n');
}
async function main(){
 const args=process.argv.slice(2),known=['--publish-baseline'];
 assert(args.every(a=>known.includes(a)||/^--state-dir=.+$/.test(a)),'Usage: coverage.mjs [--state-dir=DIR] [--publish-baseline]');
 const root=resolve(import.meta.dirname,'../..'),folder=resolve(root,args.find(a=>a.startsWith('--state-dir='))?.slice(12)||'.raa-issue-cache');
 const catalog=await readJSON(resolve(root,'catalog.json')),allowed=new Set(catalog.projects.map(p=>p.id)),snapshots={};
 const compat=resolve(root,'compat');
 for(const file of await readdir(compat)){
  if(!file.endsWith('.json')||!allowed.has(file.slice(0,-5)))continue;
  const snap=await readJSON(resolve(compat,file));assert(snap.version===1&&snap.project===file.slice(0,-5)&&Array.isArray(snap.games)&&snap.games.every(g=>g.source?.url&&Array.isArray(g.observations)));snapshots[snap.project]=snap.games;
 }
 const cache=await readJSON(resolve(folder,'compatibility-cache.json'),{version:1,projects:{}});
 assert(cache.version===1&&cache.projects&&typeof cache.projects==='object','Invalid compatibility metadata cache');
 const {report,state,candidates}=await collect({catalog,snapshots,additional:[...reviewedIssues,...reviewedPrimary],prior:cache.projects,
  issueState:await readJSON(resolve(folder,'state.json'),null)});
 await atomic(resolve(folder,'compatibility-status.json'),report);
 await atomic(resolve(folder,'compatibility-cache.json'),{version:1,projects:state});
 await atomic(resolve(folder,'compatibility-candidates.json'),{version:1,generatedAt:report.generatedAt,reviewRequired:true,projects:candidates});
 if(args.includes('--publish-baseline'))await atomic(resolve(compat,'coverage.json'),report);
 if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,summary(report));
 console.log(summary(report));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)main().catch(()=>{console.error('Compatibility collection failed before a complete inventory could be written.');process.exitCode=1});
