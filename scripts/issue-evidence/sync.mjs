import {createHash} from 'node:crypto';
import {readFile,writeFile,rename,mkdir,unlink} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
export const repositories=['seedds/nxnative','jhaizhou-ops/S2Arm','LNPANDY/NX2Apple','ly05010419/MacNativeGames'];
export const issueKey=(repo,n,comment)=>repo+'#'+n+(comment?'#'+comment:'');
const sourceLink=(repo,n,comment)=>'https://github.com/'+repo+'/issues/'+n+(comment?'#issuecomment-'+comment:'');
const ZERO={version:1,watermark:null,reviewed:{},candidates:{},invalid:{}};
const overlap=15*60*1000, week=7*24*60*60*1000;
export const fingerprint=issue=>createHash('sha256').update(JSON.stringify([issue.title,issue.body])).digest('hex');
const validTime=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(s)&&Number.isFinite(Date.parse(s));
function usable(issue){
 return issue && !issue.pull_request && Number.isSafeInteger(issue.number) && issue.number>0 &&
  ['open','closed'].includes(issue.state)&&validTime(issue.updated_at) && typeof issue.title==='string' && (issue.body===null||typeof issue.body==='string');
}
export function reviewedRecord(rule,issue,comment){
 if(!usable(issue)||rule.number!==issue.number)return null;
 if(rule.commentId&&(!comment||comment.id!==rule.commentId||comment.issue_url!=='https://api.github.com/repos/'+rule.repo+'/issues/'+rule.number||!validTime(comment.updated_at)||typeof comment.body!=='string'))return null;
 if(rule.fingerprint!==fingerprint(rule.commentId?{title:issue.title,body:comment.body}:issue))return null;
 const source={url:sourceLink(rule.repo,rule.number,rule.commentId),scope:'individual'};
 return {id:issueKey(rule.repo,rule.number,rule.commentId),issueState:issue.state,issueUpdatedAt:issue.updated_at,commentUpdatedAt:comment?.updated_at??null,project:rule.project,game:{
   sourceId:rule.sourceId,title:rule.title,edition:null,sourcePlatform:rule.sourcePlatform,hostPlatform:rule.hostPlatform,compatibility:rule.compatibility,build:rule.build,source,
   notes:'Individual GitHub issue report; not a general compatibility or full-playthrough verdict.',
   observations:rule.observed.map(o=>({device:rule.device,os:rule.os??null,build:rule.projectBuild??null,testDate:null,fps:o.fps??null,fpsMin:o.min??null,fpsMax:o.max??null,
     fpsMetric:o.metric||'issue-reported',conditions:o.conditions,source}))
 }};
}
function candidate(repo,issue){
 if(!usable(issue))return null;
 const s=issue.title+'\n'+(issue.body||'');
 const titleIds=[...new Set([...s.matchAll(/\b[0-9A-F]{16}\b/gi)].map(x=>x[0].toUpperCase()))];
 if(!titleIds.length||!/\b(?:gameplay|played|playtest|fps|frames per second)\b|实测|游玩|遊玩/i.test(s))return null;
 return {url:sourceLink(repo,issue.number),issueState:issue.state,issueUpdatedAt:issue.updated_at,review:'required'};
}
const reportSignal=/\b(?:\d+(?:\.\d+)?\s*(?:fps|frames per second)|gameplay|played|playtest)\b|实测|游玩|遊玩/i;
async function collectComments(repo,{prior,next,api,startedAt,maxPages,pinned}){
 const cursor=prior.commentWatermarks?.[repo], end=Date.parse(startedAt);
 if(cursor&&(!validTime(cursor)||Date.parse(cursor)>end))throw Error('Invalid comment cursor: '+repo);
 const floor=Date.parse(cursor||startedAt)-(cursor?overlap:week), since=new Date(floor).toISOString();
 const base='https://api.github.com/repos/'+repo, parents=new Map(), seen=new Map();
 for(let page=1;page<=maxPages;page++){
  const params=new URLSearchParams({since,sort:'updated',direction:'asc',per_page:'100',page:String(page)});
  const {items,more}=await api('/repos/'+repo+'/issues/comments?'+params);
  if(!Array.isArray(items))throw Error('Unexpected issue comments list: '+repo);
  for(const comment of items){
   const prefix=base+'/issues/', url=comment?.issue_url;
   if(typeof url!=='string'||!url.startsWith(prefix)||!Number.isSafeInteger(comment.id)||comment.id<1||!validTime(comment.updated_at)||typeof comment.body!=='string')continue;
   const raw=url.slice(prefix.length), n=Number(raw), time=Date.parse(comment.updated_at);
   if(!/^[1-9]\d*$/.test(raw)||!Number.isSafeInteger(n)||time>end||time<floor)continue;
   const key=issueKey(repo,n,comment.id);
   if(pinned.has(key)||time<Math.max(seen.get(key)||0,Date.parse(next.candidates[key]?.commentUpdatedAt)||0))continue;
   seen.set(key,time);
   if(!reportSignal.test(comment.body)){delete next.candidates[key];continue;}
   if(!parents.has(n)){
    if(parents.size>=250)throw Error('GitHub comment parent cap reached: '+repo);
    const {item}=await api('/repos/'+repo+'/issues/'+n,true);
    if(item&&Date.parse(item.updated_at)>end)throw Error('Comment parent changed while syncing: '+key);
    parents.set(n,item);
   }
   const issue=parents.get(n);
   if(!usable(issue)||issue.number!==n||issue.repository_url!==base||!issue.title.trim()){delete next.candidates[key];continue;}
   next.candidates[key]={url:sourceLink(repo,n,comment.id),issueState:issue.state,issueUpdatedAt:issue.updated_at,commentUpdatedAt:comment.updated_at,review:'required'};
  }
  if(!more){next.commentWatermarks[repo]=startedAt;return;}
 }
 throw Error('GitHub comment page cap reached: '+repo);
}
export async function synchronize({prior=ZERO,rules,api,startedAt=new Date().toISOString(),maxPages=24}){
 if(prior.version!==1||!validTime(startedAt)||(prior.watermark&&(!validTime(prior.watermark)||Date.parse(prior.watermark)>Date.parse(startedAt))))throw Error('Invalid issue cursor');
 for(const rule of rules)if(!repositories.includes(rule.repo)||!Number.isSafeInteger(rule.number))throw Error('Unapproved review rule repository');
 
 const candidates={};
 for(const [key,x] of Object.entries(prior.candidates||{})){
  const [,repo,n,comment]=key.match(/^([^#]+)#([1-9]\d*)(?:#([1-9]\d*))?$/)||[];
  if(!repositories.includes(repo)||!validTime(x?.issueUpdatedAt)||(comment&&!validTime(x.commentUpdatedAt))||!['open','closed'].includes(x.issueState))continue;
  candidates[key]={url:sourceLink(repo,n,comment),issueState:x.issueState,issueUpdatedAt:x.issueUpdatedAt,...(comment?{commentUpdatedAt:x.commentUpdatedAt}:{}),review:'required'};
 }
 const next={version:1,watermark:startedAt,sourceWatermarks:{},commentWatermarks:{},reviewed:{},candidates,invalid:{}};
 const pinned=new Set(rules.map(r=>issueKey(r.repo,r.number,r.commentId)));
 for(const repo of repositories){
  const cursor=prior.sourceWatermarks?prior.sourceWatermarks[repo]:prior.watermark;
  if(cursor&&(!validTime(cursor)||Date.parse(cursor)>Date.parse(startedAt)))throw Error('Invalid source cursor');
  const since=new Date(Date.parse(cursor||startedAt)-(cursor?overlap:week)).toISOString();
  let ended=false;
  for(let p=1;p<=maxPages;p++){
   const params=new URLSearchParams({state:'all',since,sort:'updated',direction:'asc',per_page:'100',page:String(p)});
   const {items,more}=await api('/repos/'+repo+'/issues?'+params);
   if(!Array.isArray(items))throw Error('Unexpected issues list: '+repo);
   for(const issue of items){
    if(!usable(issue)||Date.parse(issue.updated_at)>Date.parse(startedAt))continue;
    const key=issueKey(repo,issue.number);
    const old=next.candidates[key];
    if(old&&Date.parse(old.issueUpdatedAt)>Date.parse(issue.updated_at))continue;
    const prospect=pinned.has(key)?null:candidate(repo,issue);
    if(prospect)next.candidates[key]=prospect;else delete next.candidates[key];
   }
   if(!more){ended=true;break}
  }
  if(!ended)throw Error('GitHub page cap reached: '+repo);
  next.sourceWatermarks[repo]=startedAt;
  await collectComments(repo,{prior,next,api,startedAt,maxPages,pinned});
 }
 for(const rule of rules){
  const key=issueKey(rule.repo,rule.number,rule.commentId);
  const {item}=await api('/repos/'+rule.repo+'/issues/'+rule.number,true);
  const comment=item&&rule.commentId?(await api('/repos/'+rule.repo+'/issues/comments/'+rule.commentId,true)).item:null;
  if(comment&&Date.parse(comment.updated_at)>Date.parse(startedAt))throw Error('Comment changed while syncing: '+key);
  if(item&&(!usable(item)||Date.parse(item.updated_at)>Date.parse(startedAt)))throw Error('Issue changed while syncing: '+key);
  const record=reviewedRecord(rule,item,comment);
  if(record)next.reviewed[key]=record;
  else next.invalid[key]={url:sourceLink(rule.repo,rule.number,rule.commentId),reason:item&&(!rule.commentId||comment)?'edited-since-review':'not-found',issueState:item?.state??null};
 }
 const keep=Object.entries(next.candidates).filter(([k,x])=>!pinned.has(k)&&Date.parse(x.commentUpdatedAt??x.issueUpdatedAt)>=Date.parse(startedAt)-30*24*60*60*1000)
   .sort((a,b)=>(b[1].commentUpdatedAt??b[1].issueUpdatedAt).localeCompare(a[1].commentUpdatedAt??a[1].issueUpdatedAt)||a[0].localeCompare(b[0])).slice(0,250);
 const fixed=Object.fromEntries(keep);
 return {...next,candidates:fixed};
}
export function makeTransport({fetcher=fetch,token=process.env.GITHUB_TOKEN}={}){
 const publicSources=new Set();
 return async(path,single=false)=>{
  const repo=repositories.find(x=>path.startsWith("/repos/"+x+"/issues"));
  if(!repo)throw Error("Unapproved Issues endpoint");
  if(!/^\/repos\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/issues(?:\/(?:comments\/)?[1-9]\d*|(?:\/comments)?\?.+)$/.test(path))throw Error('Unauthorized Issues endpoint');
  const headers={Accept:'application/vnd.github+json','User-Agent':'RAA-compatible-game-evidence','X-GitHub-Api-Version':'2022-11-28'};
  if(token)headers.Authorization='Bearer '+token;
  if(path.startsWith('/repos/'+repo+'/issues/comments?')&&!publicSources.has(repo)){
   const response=await fetcher('https://api.github.com/repos/'+repo,{redirect:'error',signal:AbortSignal.timeout(15000)});
   if(!response.ok)throw Error('Cannot verify public comment source: '+repo);
   const info=await response.json();
   if(info.full_name?.toLowerCase()!==repo.toLowerCase()||info.private!==false||info.visibility!=='public')throw Error('Comment source is not public: '+repo);
   publicSources.add(repo);
  }
  const res=await fetcher('https://api.github.com'+path,{headers,redirect:'error',signal:AbortSignal.timeout(15000)});
  if(single&&res.status===404)return {item:null};
  if(!res.ok)throw Error('GitHub Issues API returned '+res.status);
  const reader=res.body.getReader();let count=0;const chunks=[];
  try{for(;;){const {done,value}=await reader.read();if(done)break;count+=value.length;if(count>8_000_000)throw Error('Issues response exceeded safe size');chunks.push(value)}}
  finally{await reader.cancel().catch(()=>{})}
  const data=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  return single?{item:data}:{items:data,more:/rel="next"/.test(res.headers.get('link')||'')};
 };
}
const knownProjects=new Set(['nxnative','s2arm','nx2apple','macnativegames']);
export function publication(state){
 const items=Object.values(state.reviewed).filter(row=>knownProjects.has(row.project)).sort((a,b)=>a.id.localeCompare(b.id));
 return '// Generated from explicitly reviewed GitHub issue facts; do not hand edit.\nexport default '+JSON.stringify(items,null,2)+';\n';
}
async function atomic(file,body){
 await mkdir(dirname(file),{recursive:true});
 const tmp=file+'.'+process.pid+'.tmp';
 try{await writeFile(tmp,body,{flag:'wx'});await rename(tmp,file)}
 finally{await unlink(tmp).catch(()=>{})}
}
async function main(){
 const base=resolve(import.meta.dirname,'../..'),args=process.argv.slice(2);
 const input=args[0]&& !args[0].startsWith('--')?resolve(args.shift()):resolve(base,'.raa-issue-cache/state.json');
 if(args.some(x=>!['--dry-run','--emit-reviewed'].includes(x))||(args.includes('--dry-run')&&args.includes('--emit-reviewed')))throw Error('Usage: sync.mjs [state-file] [--dry-run | --emit-reviewed]');
 const rules=JSON.parse(await readFile(resolve(import.meta.dirname,'reviewed.json'),'utf8'));
 let prior=ZERO;try{prior=JSON.parse(await readFile(input,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e}
 const next=await synchronize({prior,rules,api:makeTransport()});
 if(!args.includes('--dry-run'))await atomic(input,JSON.stringify(next,null,2)+'\n');
 if(args.includes('--emit-reviewed'))await atomic(resolve(base,'arcade/issue-evidence.mjs'),publication(next));
 console.log(JSON.stringify({reviewed:Object.keys(next.reviewed).length,reviewQueue:Object.keys(next.candidates).length,needsRecheck:Object.keys(next.invalid).length,dryRun:args.includes('--dry-run')}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)main().catch(e=>{console.error(e.message);process.exitCode=1});
