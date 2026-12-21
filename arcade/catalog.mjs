export function slug(s){return s.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu,'').replace(/ /g,'-')}
export function parse(md){
 const rows=[],facets={guest:new Map(),host:new Map()}; let mode='',category='',entry;
 for(const line of md.split(/\r?\n/)){
  if(/^## /.test(line)){mode=({'By guest':'guest','按 Guest 分类':'guest','By host':'host','按 Host 分类':'host','Technology routes':'items','技术路线':'items'})[line.slice(3).trim()]||'';entry=null;continue}
  if(mode==='guest'||mode==='host'){const cells=line.split('|');if(cells.length<4)continue;for(const m of cells.slice(2).join('|').matchAll(/\]\(#([^)]+)\)/g)){const id=m[1];if(!facets[mode].has(id))facets[mode].set(id,new Set());facets[mode].get(id).add(cells[1].trim())}continue}
  if(mode!=='items')continue;
  if(line.startsWith('### ')){category=line.slice(4).trim();entry=null;continue}
  if(line.startsWith('#### ')){const name=line.slice(5).trim();entry={id:slug(name),name,category,route:'',status:'',type:'',body:[],links:[]};rows.push(entry);continue}
  if(!entry||!line.trim())continue;
  if(line.startsWith('**')&&line.includes(' · **')){[entry.route,entry.status,entry.type]=line.split(' · **').map(x=>x.replace(/^\*{0,2}[^:*：]+[:：]\*\*\s*/,'').trim());continue}
  for(const m of line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)){if(!entry.links.some(l=>l.url===m[2]))entry.links.push({label:m[1],url:m[2]})}
  if(!line.startsWith('[')&&line!=='---')entry.body.push(line.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|__|\x60/g,''))
 }
 for(const r of rows)for(const k of ['guest','host'])r[k]=[...(facets[k].get(r.id)||[])];
 return rows
}
export function routes(md){
 let active=false;const index=new Map();
 for(const line of md.split(/\r?\n/)){
 if(line.startsWith('## ')){active=['By guest','按 Guest 分类'].includes(line.slice(3).trim());continue}
 if(!active||!line.startsWith('|'))continue;
 const cells=line.split('|'),guest=cells[1]?.trim();if(!guest)continue;
 const groups=new Map();
 for(const part of (cells[2]||'').split(/<br\s*\/?>/i)){
 const m=part.trim().match(/^\*\*([^*]+)\*\*\s*[:：]?\s*(.*)/);if(!m)continue;
 const host=m[1].replace(/[:：]$/,'').trim();
 const entries=[...m[2].matchAll(/\[([^\]]+)\]\(#([^)]+)\)/g)].map(x=>x[2]);if(!entries.length)continue;
 groups.set(host,[...new Set([...(groups.get(host)||[]),...entries])]);
 }
 if(groups.size)index.set(guest,groups)
 }return index
}