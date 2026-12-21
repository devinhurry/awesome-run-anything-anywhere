import {library,slug,localizeRoute} from './catalog.mjs?v=c2052472';
const $=id=>document.getElementById(id),repo='https://github.com/devinhurry/awesome-run-anything-anywhere',loc=new URL(location.href);
const lang=loc.searchParams.get('lang')||(navigator.language.startsWith('zh')?'zh':'en'),zh=lang==='zh',t=(a,b)=>zh?b:a,file=zh?'README.zh-CN.md':'README.md',filters=['guest','host','cat','status'];document.documentElement.lang=zh?'zh-CN':'en';
const words={title:t('Cross-platform arcade','跨平台游戏市集'),ey:t('RAA COLLECTION / FIELD GUIDE','RAA 收藏架 / 跨平台项目'),deck:t('Console games, PC classics and the projects that carry them across platforms.','从主机游戏到 PC 经典，收集让它们跨平台运行的项目。'),find:t('Search the shelves','搜索项目'),guestLabel:t('What to run','想运行什么'),hostLabel:t('Your device','你的设备'),categoryLabel:t('Collection','项目分类'),statusLabel:t('Status','项目状态'),clear:t('Reset','清除筛选'),lang:t('中文','English')};
for(const [id,v] of Object.entries(words))$(id).textContent=v;$('query').placeholder=t('Game, system or project…','游戏、系统或项目名…');$('lang').onclick=()=>{loc.searchParams.set('lang',zh?'en':'zh');location.href=loc};
const palettes=[['#f37849','#291c39'],['#b4aae5','#212356'],['#8ccabd','#153e36'],['#edbd47','#34322b'],['#f1a4ab','#4c193a'],['#9bb9e4','#1b354e'],['#b6c66b','#223622'],['#e8ba94','#493229']];
const shapes=[
'<path d="M34 6h78v63H34z M44 16h58v40H44z M63 69h19v8H63z M47 82h52"/>',
'<path d="m13 27 52-21 51 21-51 21z m0 16 52 21 51-21 M13 60l52 21 51-21"/>',
'<circle cx="76" cy="44" r="32"/><ellipse cx="76" cy="44" rx="13" ry="32"/><path d="M45 37h63 M45 52h63"/>',
'<path d="M30 19h68l15 44q0 16-14 12L84 60H47L31 76q-14 4-15-10z M37 39v15 M30 46h15"/><circle cx="89" cy="37" r="4"/><circle cx="99" cy="47" r="4"/>',
'<path d="M28 4h75v80H28z M38 14h55v34H38z M46 64v12 M40 70h12"/><circle cx="83" cy="63" r="4"/>',
'<path d="m71 4 40 22v38L70 86 28 64V26z M28 26l42 23 41-23 M70 49v36"/>',
'<path d="M21 23h84v47H21z M33 36h59 M33 46h59 M33 56h35 M29 70v8 M98 70v8"/>',
'<path d="m15 54 28-31v16h26v18H43v16z m97-28L84 4v14H61v16h23v16z"/>'];
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n}
let catalog,data=[],ways=new Map(),src='',dst='';function draw(){const q=$('query').value.trim().toLowerCase();const active=ways.get(src),ids=active?new Set(dst?(active.get(dst)||[]):[...active.values()].flat()):null;const result=data.filter(p=>(!ids||ids.has(p.id))&&(!q||[p.name,p.route,p.category,p.status,p.type,p.host,p.guest].join(' ').toLowerCase().includes(q))&&filters.every(k=>!$(k).value||(k==='cat'?p.category===$(k).value:[p[k]].flat().includes($(k).value))));$('count').textContent=t(result.length+' projects',result.length+' 个项目');$('notice').textContent=result.length?'':t('Nothing on this shelf. Try another device or clear your filters.','没有符合条件的项目，换个设备或清除筛选试试。');$('cards').replaceChildren(...result.map(card))}
function card(p){const a=el('article'),art=el('button','art'),tags=el('div','tags'),d=el('details'),hash=[...p.name].reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,1),colors=palettes[(hash+p.index)%8];art.type='button';art.onclick=()=>openProject(p);art.style.setProperty('--bg',colors[0]);art.style.setProperty('--ink',colors[1]);art.innerHTML='<svg viewBox="0 0 120 90" aria-hidden="true"><g stroke="currentColor" stroke-width="3" fill="none">'+shapes[(hash>>>6)%8]+'</g></svg>';art.append(el('small','',String(p.index+1).padStart(3,'0')+' / RAA'),el('strong','',p.name));tags.append(el('b','',p.status),el('span','',p.category));d.append(el('summary','',t('Notes & sources','简介与来源')),el('p','',p.body.join(' ')));for(const s of p.links){const l=el('a','',s.label+' ↗');l.href=s.url;d.append(l)}a.append(art,tags,el('p','route',p.route),d);return a}
async function start(){const r=await fetch('./catalog.json?v=aaf6fea8');if(!r.ok)throw Error(r.status);({data,ways}=library(catalog=await r.json(),zh?'zh':'en'));if(!data.length)throw Error('Empty catalog');data.forEach((x,i)=>x.index=i);
for(const k of filters){const opts=[...new Set(data.flatMap(x=>k==='cat'?x.category:x[k]))].sort((a,b)=>a.localeCompare(b,lang));$(k).add(new Option(t('All','全部'),''));for(const v of opts)$(k).add(new Option(v,v));$(k).onchange=draw}
$('filters').onsubmit=e=>e.preventDefault();$('query').oninput=draw;$('clear').onclick=()=>{$('filters').reset();src='';dst='';journey()};[src,dst]=localizeRoute(catalog,loc.searchParams.get('from'),loc.searchParams.get('to'),zh?'zh':'en');journey()}
start().catch(()=>{$('notice').textContent=t('Could not load the catalog. ','目录加载失败。');let l=el('a','',t('Open the original list ↗','打开原始清单 ↗'));l.href=repo+'/blob/main/'+file;$('notice').append(l)});

function journey(){
 if(!ways.has(src)){src='';dst=''}else if(!ways.get(src).has(dst))dst='';
 for(const [k,v] of [['from',src],['to',dst]])if(v)loc.searchParams.set(k,v);else loc.searchParams.delete(k);if(loc.href!==location.href)history.pushState(null,'',loc);
 $('ask').textContent=t('Browse by original platform','按原平台浏览');$('where').textContent=src?t('Available on','可运行的平台'):'';
 for(const id of ['platforms','machines'])$(id).replaceChildren();const keys=[...ways.keys()],featured=[/Switch 1/i,/Xbox.*360/i,/PS3.*PS4/i,/Nintendo 64/i,/Windows.*x86/i,/GameCube/i,/Wii U/i,/PlayStation Vita/i,/Nintendo DS/i,/Nintendo 3DS/i,/Dreamcast/i,/PS1.*PS2/i,/Switch 2/i,/GB.*GBA/i,/PS5/i,/DOS/i].map(rx=>keys.find(k=>rx.test(k))).filter(Boolean);
 function chip(parent,label,selected,press,i){const b=el('button','',label);b.type='button';b.style.setProperty('--accent',palettes[i%8][0]);if(parent==='platforms'){b.style.setProperty('--ink',palettes[i%8][1]);const mark=el('i','');mark.setAttribute('aria-hidden','true');mark.append(platformMark(label));b.append(mark)}else if(parent==='machines'){const mark=el('i','hostIcon');mark.setAttribute('aria-hidden','true');mark.append(platformMark(label));b.prepend(mark)}b.setAttribute('aria-pressed',String(selected));const tick=el('span','selectedMark','✓');tick.setAttribute('aria-hidden','true');b.append(tick);b.onclick=press;$(parent).append(b)}
 for(const [i,k] of [...featured,...keys.filter(k=>!featured.includes(k))].entries()){chip('platforms',k,k===src,()=>{src=k;dst='';journey()},i)}
 if(src){const group=ways.get(src);chip('machines',t('All listed hosts','所有可用平台'),!dst,()=>{dst='';journey()},0);for(const [k,ids] of group){const n=data.filter(x=>ids.includes(x.id)).length;if(n)chip('machines',k+' · '+n,k===dst,()=>{dst=k;journey()},0)}}
 draw()
}
window.addEventListener('popstate',()=>{loc.href=location.href;[src,dst]=localizeRoute(catalog,loc.searchParams.get('from'),loc.searchParams.get('to'),zh?'zh':'en');journey()});

function platformMark(s){
 const marks = [
 [/Nintendo 64/i,['nintendo_64']], [/Nintendo DS/i,['nintendo_ds']], [/GBA|Game Boy/i,['nintendo_gameboy','nintendo_gameboy_color','nintendo_gameboy_advance']], [/Dreamcast/i,['sega_dreamcast']], [/virtual iPhone|虚拟 iPhone/i,['apple']],
 [/Switch\s*2/i,["nintendoswitch2"]],
 [/Switch(?!\s*2)/i,['nintendoswitch']], [/Xbox/i,['xbox']], [/Windows/i,['windows']], [/GameCube/i,['nintendogamecube','wii']], [/Wii U/i,['wiiu']], [/Nintendo 3DS/i,['nintendo3ds']],
 [/PS3.*PS4/i,['playstation3','playstation4']], [/PS1.*PS2/i,['playstation','playstation2']], [/PS5/i,['playstation5']], [/Vita/i,['playstationvita']], [/SteamOS/i,['steamdeck']], [/Linux/i,['linux']], [/Android/i,['android']], [/macOS|iOS/i,['apple']], [/Browser|浏览器|WebAssembly/i,['html5']]];
 const found=marks.find(([re])=>re.test(s));
 const span=el('span','logoUnit');
 if(/iPhone|iPad/i.test(s)){span.innerHTML='<svg width="16" height="16" viewBox="0 0 20 20"><rect x="6" y="1" width="8" height="17" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 15h2" stroke="currentColor"/></svg>';return span}
 if(found){for(const id of found[1]){const img=el('img','');img.src='./arcade/marks/'+id+'.svg';img.alt='';img.width=26;img.height=26;span.append(img)}return span}
 const code=[[/Switch\s*2/i,'SW·2'],[/Switch/i,'SW'],[/Xbox/i,'XBOX'],[/Windows/i,'WIN'],[/GameCube/i,'GC / Wii'],[/Wii U/i,'Wii U'],[/Nintendo DS/i,'DS'],[/Nintendo 3DS/i,'3DS'],[/Nintendo 64/i,'N64'],[/GBA/i,'GB / GBA'],[/DOS/i,'DOS'],[/WeChat|微信/i,'WX']].find(([rx])=>rx.test(s));
 span.textContent=code?code[1]:s.split(/\s+/)[0].slice(0,8);return span
}

function openProject(p){
 const modal=$('project-dialog'), title=$('project-title'), content=$('project-content');
 title.textContent=p.name;
 const scope=el('p','route',p.route), tags=el('p','',p.category+' · '+p.status+' · '+p.type);
 const summary=p.body.map(line=>el('p','',line));
 const sources=el('ul','project-sources');
 for(const item of p.links){
   const link=el('a','',item.label+' ↗'),row=el('li','');link.href=item.url;row.append(link);sources.append(row);
 }
 content.replaceChildren(tags,scope,...summary);
 if(['nxnative','s2arm'].includes(p.id)){
   const title=t('Game compatibility','兼容游戏'),game=el('iframe','game-frame');
   game.title=title;game.src='./games.html?'+new URLSearchParams({project:p.id,lang:zh?'zh':'en',embed:'1'});
   content.append(el('h3','',title),game);
 }
 if(p.links.length)content.append(el('h3','',t('Sources','来源')),sources);
 $('project-close').textContent=t('Close','关闭');modal.showModal();
}
$('project-dialog').addEventListener('close',()=>$('project-content').replaceChildren());
