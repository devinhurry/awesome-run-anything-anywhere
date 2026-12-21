import {readFile,rename,writeFile,unlink} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {refresh,validate} from './scrape.mjs';
const all=['nxnative','s2arm','nx2apple'];
const key=r=>JSON.stringify([r.sourceId||r.source.url,r.edition,r.sourcePlatform,r.hostPlatform]);
export async function run({projects=all,dryRun=false,folder=new URL('../../compat/',import.meta.url),load=refresh}={}){
 const validated=[];
 // Complete all source requests, validation and loss checks before any write.
 for(const project of projects){
  assert(all.includes(project),'Unknown source '+project);
  const file=new URL(project+'.json',folder), prior=await readFile(file,'utf8').then(JSON.parse,e=>{if(e.code!=='ENOENT')throw e;return null});
  let result;try{result=await load(project);assert.equal(result.project,project);validate(result.games)}catch(e){throw Error(project+': '+e.message,{cause:e})}
  const before=new Map((prior?.games??[]).map(r=>[key(r),JSON.stringify(r)])), after=new Map(result.games.map(r=>[key(r),JSON.stringify(r)]));
  const lost=[...before.keys()].filter(k=>!after.has(k));
  if(lost.length>before.size*0.05)throw Error(project+': '+lost.length+' old rows missing; review before refreshing');
  validated.push({file,result,report:{project,rows:after.size,new:[...after.keys()].filter(k=>!before.has(k)).length,changed:[...after].filter(([k,v])=>before.has(k)&&before.get(k)!==v).length,lost:lost.length}});
 }
 if(!dryRun){
  const staged=[];
  try{
   for(const {file,result} of validated){const temp=new URL(file.href+'.tmp-'+process.pid);await writeFile(temp,JSON.stringify(result,null,2)+'\n',{flag:'wx'});staged.push([temp,file]);}
   for(const [temp,file] of staged)await rename(temp,file);
  }finally{await Promise.all(staged.map(([temp])=>unlink(temp).catch(e=>{if(e.code!=='ENOENT')throw e})));}
 }
 return validated.map(x=>x.report);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const flags=process.argv.slice(2), selection=flags.filter(x=>x!=='--dry-run');
 assert(selection.length<=1,'Usage: refresh.mjs [all|nxnative|s2arm|nx2apple] [--dry-run]');
 const reports=await run({projects:!selection.length||selection[0]==='all'?all:selection,dryRun:flags.includes('--dry-run')});
 console.table(reports);
}
