import {mkdir,readFile,rename,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const allowed=new Set(['https://raw.githubusercontent.com/LNPANDY/NX2Apple/main/GAMES.md','https://s2arm.com/en/games','https://raw.githubusercontent.com/jhaizhou-ops/S2Arm/main/docs/%E5%90%8D%E5%8D%95_%E7%9C%9F%E6%9C%BA%E9%AA%8C%E8%AF%81.tsv']);
export async function getText(url){
 assert(allowed.has(url)||/^https:\/\/raw\.githubusercontent\.com\/seedds\/nxnative\/main\/(?:README\.md|dm\/games\/(?:[0-9A-F]{16}\/)?README\.md)$/.test(url),'unknown source URL: '+url);
 const r=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(20000)});
 if(!r.ok)throw Error('HTTP '+r.status+' '+url);
 const reader=r.body.getReader(), chunks=[];let size=0;
 for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>8_000_000){await reader.cancel();throw Error('Source exceeds limit')};chunks.push(value)}
 return new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks));
}
const text=v=>typeof v==='string'&&v.trim().length>0;
const scope=new Set(['upstream','community-aggregate','individual']);
const source=s=>{assert(s&&scope.has(s.scope),'invalid source scope');assert.equal(new URL(s.url).protocol,'https:');};
export function validate(rows){
 assert(Array.isArray(rows)&&rows.length,'no game rows');
 const seen=new Set();
 for(const row of rows){
   assert(text(row.title)&&(row.sourcePlatform===null||text(row.sourcePlatform))&&(row.hostPlatform===null||text(row.hostPlatform))&&text(row.compatibility),'missing title/platform/status');
   assert(row.edition===null||text(row.edition),'invalid edition');source(row.source);
   const key=JSON.stringify([row.sourceId||row.source.url,row.edition,row.sourcePlatform,row.hostPlatform]);
   assert(!seen.has(key),'duplicate game/platform: '+key);seen.add(key);
   assert(Array.isArray(row.observations),'invalid observations');
   for(const o of row.observations){
      source(o.source); assert(text(o.device),'observation must identify an exact device');
      assert(o.fps===null||(Number.isFinite(o.fps)&&o.fps>0),'invalid observed FPS');
      assert(o.testDate===null||(/^\d{4}-\d\d-\d\d$/.test(o.testDate)&&!isNaN(Date.parse(o.testDate))&&new Date(o.testDate).toISOString().slice(0,10)===o.testDate),'invalid test date');
      if(o.fps!==null)assert(text(o.fpsMetric??o.metric)&&!/(?:target|up.to|cap|declared)/i.test(o.fpsMetric??o.metric),'FPS must be measured, with a metric');
   }
 }
 return rows;
}
export async function refresh(project,load=getText){
 assert(['nxnative','s2arm','nx2apple'].includes(project),'usage: node scripts/compat/scrape.mjs nxnative|s2arm|nx2apple');
 const {scrape}=await import('./'+project+'.mjs');
 return {version:1,project,games:validate(await scrape({getText:load}))};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const result=await refresh(process.argv[2]),folder=new URL('../../compat/',import.meta.url);
 await mkdir(folder,{recursive:true});
 const dest=new URL(result.project+'.json',folder),tmp=new URL(result.project+'.json.tmp-'+process.pid,folder);
 const prior=await readFile(dest,'utf8').then(JSON.parse,e=>{if(e.code!=='ENOENT')throw e;return null});
 if(prior&&result.games.length<prior.games.length*0.95)throw Error('More than 5% of profile rows disappeared; review upstream format or intentional removals before updating the snapshot');
 await writeFile(tmp,JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 await rename(tmp,dest);
 console.log(result.project+': '+result.games.length+' rows');
}
