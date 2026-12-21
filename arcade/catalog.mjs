// Shared by GitHub Pages and the dependency-free documentation generator.
export function slug(s){return s.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu,'').replace(/ /g,'-')}
export function library(c,lang){
 const byId=new Map(c.projects.map(p=>[p.id,p])), localized=id=>slug(byId.get(id)[lang].name);
 const facets=(rows,id)=>rows.filter(row=>row.groups.some(g=>g.projects.includes(id))).map(row=>row.label[lang]);
 const data=c.projects.map(p=>{
   const {name,route,status,type,paragraphs}=p[lang],body=[],links=[];
   for(const line of paragraphs.join('\n').split('\n').filter(Boolean)){
     for(const m of line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g))if(!links.some(l=>l.url===m[2]))links.push({label:m[1],url:m[2]});
     if(!line.startsWith('[')&&line!=='---')body.push(line.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|__|\x60/g,''));
   }
   return {id:localized(p.id),name,route,status,type,body,links,category:c.categories[p.category][lang],guest:facets(c.guests,p.id),host:facets(c.hostIndex,p.id)};
 });
 const ways=new Map();
 for(const row of c.guests){
   const group=new Map();
   for(const g of row.groups){const k=g.label[lang];if(!k||!g.projects.length)continue;
     group.set(k,[...new Set([...(group.get(k)||[]),...g.projects.map(localized)])]);}
   if(group.size)ways.set(row.label[lang],group);
 }
 return {data,ways};
}
export function indexRows(c,rows,l){
 const byId=new Map(c.projects.map(p=>[p.id,p[l]]));
 return rows.map(row=>'| '+row.label[l]+' | '+row.groups.map(g=>{
   const desc=g.description[l].replace(/\{(\d+)(?:\|([^}]+))?\}/g,(_,i,label)=>{
     const p=byId.get(g.projects[Number(i)-1]);if(!p)throw Error('Unknown project in '+row.label[l]);return '['+(label||p.name)+'](#'+slug(p.name)+')'
   });
   return (g.label[l]?'**'+g.label[l]+(l==='zh'?'：':':')+'** ':'')+desc;
 }).join('<br>')+' |').join('\n');
}
export function render(c,template,l){
 const labels=l==='zh'?['路线：','状态：','类型：']:['Route:','Status:','Type:'];
 const sections=c.categories.map((cat,i)=>['### '+cat[l],...c.projects.filter(p=>p.category===i).map(p=>{const {name,route,status,type,paragraphs}=p[l];return ['#### '+name,[route,status,type].map((v,k)=>'**'+(k===0&&p.historical?(l==='zh'?'历史路线：':'Historical route:'):labels[k])+'** '+v).join(' · '),...paragraphs].join('\n\n')})].join('\n\n')).join('\n\n');
 return template.replace(/\{\{(projects|guests|hosts|matrix\d+)\}\}/g,(_,key)=>{
   if(key==='projects')return sections;
   if(key==='guests'||key==='hosts')return indexRows(c,key==='guests'?c.guests:c.hostIndex,l);
   const {columns,rows}=c.overview[Number(key.slice(6))][l];
   return [columns,columns.map(()=>'---'),...rows].map(row=>'| '+row.join(' | ')+' |').join('\n');
 });
}
