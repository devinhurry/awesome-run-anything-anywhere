import {readFileSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {visibleCatalog} from '../arcade/catalog.mjs';
export function appleHosts(label=''){
 const result=new Map();
 for(const token of String(label).split(/\s*\/\s*/)){
  const t=token.trim();
  const host=/^(macos|mac os x|os x|mac|macbook|imac)\b/i.test(t)||/^M\d+(?:\s+(?:Pro|Max|Ultra))?\s+Mac(?:\b|Book\b)/i.test(t)?'macOS':/^(iOS\b|iPhone(?:\b|\d))/i.test(t)?'iPhone':/^iPad(?:OS\b|\b|\d)/i.test(t)?'iPad':null;
  if(host)result.set(host,{host,architecture:host==='macOS'?(/\b(Apple silicon|arm64|M\d+)\b/i.test(t)?'arm64':/\b(Intel|x86_64|x86-64)\b/i.test(t)?'x86_64':null):null});
 }return [...result.values()];
}
const origins={'Switch 1':'Nintendo Switch','Switch 2':'Nintendo Switch 2','Windows x86/x64':'Windows'};
export function coverage(c,snapshots){
 return c.guests.flatMap(g=>['macOS','iPhone','iPad'].map(host=>{
  const origin=g.label.en,projects=[...new Set(g.groups.filter(x=>appleHosts(x.label.en).some(y=>y.host===host)).flatMap(x=>x.projects))];
  const reports=snapshots.filter(s=>projects.includes(s.project)).flatMap(s=>s.games.filter(x=>x.sourcePlatform===(origins[origin]||origin)).flatMap(x=>x.observations||[])).filter(o=>o.source?.url&&appleHosts(o.device).some(h=>h.host===host));
  return {origin,host,projects,observations:reports.length,status:!projects.length?'no-catalog-route':reports.length?'device-report':'route-without-device-report'};
 }));
}
export function integrity(c){
 const errors=[],ids=new Set(c.projects.map(p=>p.id)),repos=new Map(),routes=new Set();
 const publishers={'krun-gaming':'michaellocher.github.io','apple-linux-vm':'developer.apple.com'};
 for(const p of c.projects){
  if(!p.execution)continue;
  const {kind,source}=p.execution;
  let url;try{url=new URL(source)}catch{}
  const gh=/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/;
  if(p.repository){
   if(!gh.test(p.repository)||!p.en.paragraphs.some(x=>x.includes('('+p.repository+')')))errors.push(p.id+': invalid official repository');
   const key=p.repository.toLowerCase();if(repos.has(key))errors.push(p.id+': duplicate '+repos.get(key));repos.set(key,p.id);
  }
  if(!url||url.protocol!=='https:'||url.username||url.password||url.port||!['local','vm','remote'].includes(kind)||!p.en.paragraphs.some(x=>x.includes('('+source+')'))||!(url.hostname===publishers[p.id]||p.repository&&(source===p.repository||source.startsWith(p.repository+'/'))))errors.push(p.id+': invalid execution citation');
  if(kind==='remote'&&c.guests.some(g=>g.groups.some(x=>x.projects.includes(p.id))))errors.push(p.id+': remote-only project in local catalog');
 }
 for(const row of c.guests)for(const group of row.groups){
  const route=JSON.stringify([row.label.en,group.label.en]);if(routes.has(route))errors.push('duplicate route '+route);routes.add(route);
  if(new Set(group.projects).size!==group.projects.length||group.projects.some(id=>!ids.has(id)))errors.push('invalid project mapping '+route);
 }return errors;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const root=new URL('../',import.meta.url),read=x=>JSON.parse(readFileSync(new URL(x,root),'utf8'));
 const c=read('catalog.json'),errors=integrity(c);
 if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
 else if(process.argv.includes('--check'))console.log('Explicit catalog sources and routes valid');
 else {const snapshots=readdirSync(new URL('compat/',root)).filter(f=>f.endsWith('.json')).map(f=>read('compat/'+f)).filter(s=>s.project&&Array.isArray(s.games));const rows=coverage(visibleCatalog(c),snapshots);if(process.argv.includes('--json'))console.log(JSON.stringify(rows,null,2));else console.table(rows.map(r=>({...r,projects:r.projects.length})))}
}
