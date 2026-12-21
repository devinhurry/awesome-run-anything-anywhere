import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,renameSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function canonical(p){
 const links=[...p.en.paragraphs.join('\n').matchAll(/\[(Source|Project)\]\(https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\/?\)/g)].map(m=>m[2]);
 // Its repository only carries the maintainer's withdrawal notice.
 if(p.id==='wxa-runner'&&p.en.paragraphs.some(x=>x.includes('https://github.com/open-wxa/wxa-runner/blob/main/README.md')))links.push('open-wxa/wxa-runner');
 return new Set(links).size===1?links[0]:null;
}
export function refresh(c,query,at){
 const sources=c.projects.map(p=>[p.id,canonical(p)]).filter(([,repo])=>repo);
 const records={};
 for(let i=0;i<sources.length;i+=20){
  const batch=sources.slice(i,i+20), fields=batch.map(([,repo],j)=>{const [owner,name]=repo.split('/');return 'r'+j+':repository(owner:'+JSON.stringify(owner)+', name:'+JSON.stringify(name)+'){isPrivate nameWithOwner stargazerCount defaultBranchRef{name target{...on Commit{committedDate}}}}'}).join('\n');
  const response=query('{'+fields+'}');
  if(!response?.data||response.errors?.some(e=>e.type!=='NOT_FOUND'))throw Error('GitHub unavailable; no snapshot changes');
  for(const [[id,repo],j] of batch.map((x,j)=>[x,j])){
   const r=response.data['r'+j],last=r?.defaultBranchRef?.target?.committedDate;
   if(!r||r.isPrivate||r.nameWithOwner?.toLowerCase()!==repo.toLowerCase()||!last||!Number.isInteger(r.stargazerCount))continue;
   records[id]={repo:r.nameWithOwner,stars:r.stargazerCount,lastCommit:last};
  }
 }
 return {asOf:at,records};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const file=new URL('../catalog.json',import.meta.url),catalog=JSON.parse(readFileSync(file));
 const query=q=>{let stdout;try{stdout=execFileSync('gh',['api','graphql','-f','query='+q],{encoding:'utf8',stdio:['ignore','pipe','pipe']})}catch(e){if(!e.stdout)throw e;stdout=e.stdout} return JSON.parse(stdout)};
 catalog.activity=refresh(catalog,query,new Date().toISOString().slice(0,10));
 const tmp=new URL('catalog.json.tmp-'+process.pid,file);writeFileSync(tmp,JSON.stringify(catalog,null,2)+'\n',{flag:'wx'});renameSync(tmp,file);
 console.log('Checked '+Object.keys(catalog.activity.records).length+' of '+catalog.projects.length+' projects.');
}
