import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,renameSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function canonical(p){
 const links=[...p.en.paragraphs.join('\n').matchAll(/\[(Source|Project(?: source)?)\]\(https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\/?\)/g)].map(m=>m[2]);
 // Its repository only carries the maintainer's withdrawal notice.
 if(p.id==='wxa-runner'&&p.en.paragraphs.some(x=>x.includes('https://github.com/open-wxa/wxa-runner/blob/main/README.md')))links.push('open-wxa/wxa-runner');
 return new Set(links).size===1?links[0]:null;
}
export function evidence(target,releases,at){
 const end=Date.parse(at+'T23:59:59.999Z'),start=Date.parse(at+'T00:00:00Z')-90*864e5;
 const inWindow=t=>Date.parse(t)>=start&&Date.parse(t)<=end;
 const commits=(target?.history?.nodes??[]).filter(x=>inWindow(x.committedDate)&&x.author?.user?.login&&!/\[bot\]|^(dependabot|renovate|github-actions|web-flow|mergify|bors)(-bot)?$/i.test(x.author.user.login)&&!/\[bot\]/i.test(x.author.name??''));
 const stable=(releases?.nodes??[]).filter(x=>!x.isDraft&&!x.isPrerelease&&inWindow(x.publishedAt)).map(x=>x.publishedAt).sort().at(-1)??null;
 return {commits:commits.length,days:new Set(commits.map(x=>x.committedDate.slice(0,10))).size,stableRelease:stable};
}
export function refresh(c,query,at){
 const sources=c.projects.map(p=>[p.id,canonical(p)]).filter(([,repo])=>repo);
 const records={};
 for(let i=0;i<sources.length;i+=20){
  const batch=sources.slice(i,i+20), fields=batch.map(([id,repo],j)=>{
   const ex=c.projects.find(p=>p.id===id).en.status==='Experimental', [owner,name]=repo.split('/');
   const since=new Date(Date.parse(at+'T00:00:00Z')-90*864e5).toISOString();
   const history=ex?'history(first:40,since:'+JSON.stringify(since)+',until:'+JSON.stringify(at+'T23:59:59Z')+'){nodes{committedDate author{name user{login}}}}':'';
   const releases=ex?'releases(first:20,orderBy:{field:CREATED_AT,direction:DESC}){nodes{isDraft isPrerelease publishedAt}}':'';
   return 'r'+j+':repository(owner:'+JSON.stringify(owner)+',name:'+JSON.stringify(name)+'){isPrivate nameWithOwner stargazerCount defaultBranchRef{name target{...on Commit{committedDate '+history+'}}} '+releases+'}';
  }).join('\n');
  const response=query('{'+fields+'}');
  if(!response?.data||response.errors?.some(e=>e.type!=='NOT_FOUND'))throw Error('GitHub unavailable; no snapshot changes');
  for(const [[id,repo],j] of batch.map((x,j)=>[x,j])){
   const r=response.data['r'+j],last=r?.defaultBranchRef?.target?.committedDate;
   if(!r||r.isPrivate||r.nameWithOwner?.toLowerCase()!==repo.toLowerCase()||!last||!Number.isInteger(r.stargazerCount))continue;
   records[id]={repo:r.nameWithOwner,stars:r.stargazerCount,lastCommit:last};
   if(c.projects.find(p=>p.id===id).en.status==='Experimental')records[id].activity90=evidence(r.defaultBranchRef.target,r.releases,at);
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
