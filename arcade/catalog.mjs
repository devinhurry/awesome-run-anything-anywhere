// Shared by GitHub Pages and the dependency-free documentation generator.
export function slug(s){return s.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu,'').replace(/ /g,'-')}
// Apple-mobile reverse routes come from the same edges shown by the site.
// Keep exact destination labels, scope notes and the distinction from tvOS.
export function hostIndex(c){
 const mobile=new Map();
 for(const source of c.guests)for(const group of source.groups){
   if(!group.projects.length||!/^(?:iOS|iPadOS|iPhone|iPad)(?:$|[ /(])/i.test(group.label.en))continue;
   if(!mobile.has(group.label.en))mobile.set(group.label.en,{label:group.label,groups:[]});
   mobile.get(group.label.en).groups.push({...group,label:source.label});
 }
 const existing=c.hostIndex.filter(row=>row.label.en!=='iOS / iPadOS');
 const slot=existing.findIndex(row=>row.label.en==='macOS')+1;
 return [...existing.slice(0,slot),...mobile.values(),...existing.slice(slot)];
}
// Navigation groups only. Raw origins stay authoritative for notes, matrices and detail fields.
function browseOrigins(c){
 const variants=[
  {label:{en:'iOS / iPadOS',zh:'iOS / iPadOS'},names:new Set(['iOS / iPadOS','iOS apps (early)','iOS apps (modern)','iOS system (virtual iPhone)','iOS','iPadOS'])},
  {label:{en:'Linux',zh:'Linux'},names:new Set(['Linux','Linux x86/x64','Linux arm64'])},
 ];
 const rows=[],combined=new Map();
 for(const origin of c.guests){
  const variant=variants.find(v=>v.names.has(origin.label.en));
  if(!variant){rows.push(origin);continue}
  if(!combined.has(variant)){
   const row={label:variant.label,groups:[],aliases:[]};combined.set(variant,row);rows.push(row);
  }
  const row=combined.get(variant);row.groups.push(...origin.groups);row.aliases.push(origin.label.en,origin.label.zh);
 }
 return rows;
}
// Host navigation only. Catalog host groups are single-platform records:
// a project on three platforms has three group entries, never a compound
// label. Apple mobile hosts merge as iOS / iPadOS (iPhone only for a system
// running directly on iPhone hardware, not an iOS app).
export function browseHost(label){
 const name=label?.trim();
 return /^(?:macOS(?:\s*[（(]Apple (?:silicon|芯片)[）)])?|Apple Silicon Macs|Apple 芯片 Mac)$/i.test(name)?'macOS':label;
}
export const projectName=(p,lang)=>p.githubRepo?.split('/')[1]||p[lang].name;
export function library(c,lang){
 const hosts=hostIndex(c);
 const macProjects=new Set(c.guests.flatMap(row=>row.groups.filter(
   g=>browseHost(g.label.en)==='macOS').flatMap(g=>g.projects)));
 const byId=new Map(c.projects.map(p=>[p.id,p])), localized=id=>slug(byId.get(id)[lang].name);
 const facets=(rows,id)=>rows.filter(row=>row.groups.some(g=>g.projects.includes(id))).map(row=>row.label[lang]);
 const data=c.projects.map(p=>{
   const {route,status,type,paragraphs}=p[lang],name=projectName(p,lang),body=[],links=[];
   for(const line of paragraphs.join('\n').split('\n').filter(Boolean)){
     for(const m of line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g))if(!links.some(l=>l.url===m[2]))links.push({label:m[1],url:m[2]});
     if(!line.startsWith('[')&&line!=='---')body.push(line.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|__|\x60/g,''));
   }
   return {id:localized(p.id),sourceId:p.id,execution:p.execution,icon:p.icon?.url,name,route,status,type,body,links,category:c.categories[p.category][lang],guest:facets(c.guests,p.id),host:[...new Set([
     ...facets(hosts,p.id).map(browseHost),...(macProjects.has(p.id)?['macOS']:[])
   ])]};
 });
 const ways=new Map();
 for(const row of browseOrigins(c)){
   const group=new Map();
   for(const g of row.groups){const k=browseHost(g.label[lang]);if(!k||!g.projects.length)continue;
     group.set(k,[...new Set([...(group.get(k)||[]),...g.projects.map(localized)])]);}
   if(group.size)ways.set(row.label[lang],group);
 }
 return {data,ways};
}
function description(c,g,l,prefix=''){
 const byId=new Map(c.projects.map(p=>[p.id,p])),seen=new Set();
 function link(i,label){const id=g.projects[i],p=byId.get(id);if(!p)throw Error('Unknown project: '+id);seen.add(i);return '['+(label||projectName(p,l))+']('+prefix+'#'+slug(p[l].name)+')'}
 const prose=(g.description?.[l]||'').replace(/\{(\d+)(?:\|([^}]+))?\}/g,(_,i,label)=>link(Number(i)-1,label));
 const extra=g.projects.flatMap((_,i)=>seen.has(i)?[]:[link(i)]);
 return [prose,...extra].filter(Boolean).join(l==='zh'?'、':', ');
}
export function indexRows(c,rows,l){
 return rows.map(row=>'| '+row.label[l]+' | '+row.groups.map(g=>(g.label[l]?'**'+g.label[l]+(l==='zh'?'：':':')+'** ':'')+description(c,g,l)).join('<br>')+' |').join('\n');
}
// Destination groups are single-platform records; the matrix lists each one.
export function routeMatrix(c,l){
 const zh=l==='zh',readme=zh?'README.zh-CN.md':'README.md',byTarget=new Map(),forward=[];
 for(const source of c.guests)for(const g of source.groups){
   const to=g.label[l];if(!to)continue; // withdrawn entry is not a current route
   const from=source.label[l],note=description(c,g,l,readme);
   forward.push([from,to,note]);
   if(!byTarget.has(to))byTarget.set(to,[]);
   byTarget.get(to).push([to,from,note]);
 }
 const table=(head,rows)=>[head,['---','---','---'],...rows].map(row=>'| '+row.join(' | ')+' |').join('\n');
 const from=zh?'原平台':'Source',to=zh?'可运行的平台':'Destination',scope=zh?'项目与适用范围':'Projects and scope';
 return '<!-- Generated from catalog.json. -->\n# '+(zh?'项目路线矩阵':'Project route matrix')+'\n\n'+(zh?'合写的平台及单作、机型限制按来源保留；未列出不代表不支持。':'Compound platform labels and title/device restrictions retain their documented meaning. Absence is not proof of incompatibility.')+'\n\n## '+(zh?'按原平台':'By source')+'\n\n'+table([from,to,scope],forward)+'\n\n## '+(zh?'按目标平台':'By destination')+'\n\n'+table([to,from,scope],[...byTarget.values()].flat())+'\n';
}
export function render(c,template,l){
 const labels=l==='zh'?['路线：','状态：','类型：']:['Route:','Status:','Type:'];
 const sections=c.categories.map((cat,i)=>['### '+cat[l],...c.projects.filter(p=>p.category===i).map(p=>{const {name,route,status,type,paragraphs}=p[l];return [...(slug(projectName(p,l))===slug(name)?[]:['<a name="'+slug(name)+'"></a>']),'#### '+projectName(p,l),[route,status,type].map((v,k)=>'**'+(k===0&&p.historical?(l==='zh'?'历史路线：':'Historical route:'):labels[k])+'** '+v).join(' · '),...paragraphs].join('\n\n')})].join('\n\n')).join('\n\n');
 return template.replace(/\{\{(projects|guests|hosts|matrix\d+)\}\}/g,(_,key)=>{
   if(key==='projects')return sections;
   if(key==='guests'||key==='hosts')return indexRows(c,key==='guests'?c.guests:hostIndex(c),l);
   const {columns,rows}=c.overview[Number(key.slice(6))][l];
   return [columns,columns.map(()=>'---'),...rows].map(row=>'| '+row.join(' | ')+' |').join('\n');
 });
}

export function localizeRoute(c,from,to,lang){
 const labels=p=>[p[lang],p[lang==='zh'?'en':'zh']];
 // Old mobile route labels identify one source; the old desktop links do not.
 const oldPS=/^iOS \/ iPadOS[ (（]+(PS[34])(?:[ ,，)）]|$)/.exec(to??'');
 const legacyPS=from==='PS3 / PS4'&&oldPS;
 if(legacyPS){from=oldPS[1];to=c.guests.find(r=>r.label.en===from)?.groups.find(g=>g.label.en.startsWith('iOS / iPadOS'))?.label[lang];}
 const row=from&&browseOrigins(c).find(r=>labels(r.label).includes(from)||r.aliases?.includes(from));
 if(!row)return ['', ''];
 const legacyHost=to&&(/^(?:iOS|iPad|iPhone|iPhone \/ iPad|iOS \/ iPadOS \([^)]*\))$/.test(to)?'iOS / iPadOS':
   to.replace(/\s*\([^)]*\)$/,'').split(' / ').find(part=>row.groups.some(g=>labels(g.label).includes(part))));
 const host=to&&row.groups.find(g=>g.projects.length&&labels(g.label).some(label=>{
   return label&&(label===to||label===legacyHost||browseHost(label)===browseHost(to));
 }));
 return [row.label[lang],host?browseHost(host.label[lang]):''];
}
// Repository activity is sampled during refresh. Browsing never contacts GitHub.
export function hiddenByActivity(project,activity){
 const r=activity?.records?.[project.id], asOf=activity?.asOf;
 if(!r||!Number.isInteger(r.stars)||r.stars<0||r.stars>=50||!/^\d{4}-\d{2}-\d{2}$/.test(asOf)||typeof r.lastCommit!=='string')return false;
 const day=new Date(asOf+'T00:00:00Z'), commit=new Date(r.lastCommit);
 if(!Number.isFinite(+day)||!Number.isFinite(+commit)||day.toISOString().slice(0,10)!==asOf)return false;
 const y=day.getUTCFullYear()-1,m=day.getUTCMonth(),d=Math.min(day.getUTCDate(),new Date(Date.UTC(y,m+1,0)).getUTCDate());
 return commit.toISOString().slice(0,10)<new Date(Date.UTC(y,m,d)).toISOString().slice(0,10);
}

export function rankScore(record,asOf){
 const days=(Date.parse(asOf+'T00:00:00Z')-Date.parse(record?.lastCommit?.slice(0,10)+'T00:00:00Z'))/864e5;
 if(!Number.isFinite(days)||days<0||!Number.isInteger(record?.stars)||record.stars<0)return null;
 return 65*(Math.log1p(record.stars)/(Math.log1p(record.stars)+Math.log1p(100)))+35*2**(-days/90);
}
export function visibleCatalog(source){
 const c={...source,projects:source.projects.map((p,i)=>{
  const r=source.activity?.records?.[p.id],score=rankScore(r,source.activity?.asOf);
  const e=r?.activity90,active=score!==null&&p.en.status==='Experimental'&&e&&(e.stableRelease||e.commits>=3&&e.days>=2);
  const item=active?{...p,en:{...p.en,status:'Active'},zh:{...p.zh,status:'活跃'}}:p;
  return {item,i,score};
 }).sort((a,b)=>(b.score??-1)-(a.score??-1)||a.i-b.i).map(x=>x.item)};
 const hidden=c.projects.filter(p=>hiddenByActivity(p,c.activity));
 if(!hidden.length)return c;
 const ids=new Set(hidden.map(p=>p.id));
 const byLang=Object.fromEntries(['en','zh'].map(l=>[l,new Set(hidden.map(p=>slug(p[l].name)))]));
 const trimRows=rows=>rows.flatMap(row=>{
  const groups=row.groups.flatMap(g=>{
   if(!g.projects.some(id=>ids.has(id)))return [g];
   const kept=g.projects.filter(id=>!ids.has(id));
   if(!kept.length)return [];
   const description=Object.fromEntries(['en','zh'].map(l=>[l,(g.description?.[l]||'').replace(/\{(\d+)(?:\|([^}]+))?\}/g,(_,n,short)=>{
    const i=kept.indexOf(g.projects[+n-1]);return i<0?(l==='zh'?'其他未列出项目':'another unlisted project'):'{'+(i+1)+(short?'|'+short:'')+'}';
   })]));
   return [{...g,projects:kept,description}];
  });return groups.length?[{...row,groups}]:[];
 });
 const overview=c.overview.map(section=>Object.fromEntries(['en','zh'].map(lang=>{
  const s=section[lang],names=hidden.map(p=>p[lang].name);
  const patterns=names.map(n=>new RegExp('(?<![\\p{L}\\p{N}])'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{N}])','iu'));
  // Overview cells are short, hand-written summaries. Drop affected phrases and their qualifiers together.
  const clean=cell=>cell.split(/, |、/).filter(part=>!patterns.some(re=>re.test(part))&&
    ![...part.matchAll(/\]\(#([^)]+)\)/g)].some(m=>byLang[lang].has(m[1]))).join(lang==='zh'?'、':', ')||'—';
  return [lang,{...s,rows:s.rows.map(([label,...cells])=>[label,...cells.map(clean)])}];
 })));
 return {...c,projects:c.projects.filter(p=>!ids.has(p.id)),guests:trimRows(c.guests),hostIndex:trimRows(c.hostIndex),overview};
}
