import {normalizeFPS,evidenceHistory,normalizeHardware} from './evidence.mjs?v=d22fe58d';
import {searchQuery,matchesSearch} from './search.mjs?v=f6d3cbd3';
import {restoreTrigger,activateTab,wireTablist} from './keyboard.mjs?v=40b6edf0';
import {hasGameProject,mountGames,loadGames,gameKey,exactGameKey,matchGameRoute,gameLabels,gameDisplayName,deviceDisplayName,loadGameIcons,withGameIcon,hydrateGameIcon} from './games.mjs?v=2726f4e9';
import {projectMark} from './project-mark.mjs?v=da40f890';
import {library,slug,localizeRoute,visibleCatalog,browseHost} from './catalog.mjs?v=264c5d50';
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
let catalog,data=[],ways=new Map(),src='',dst='',preferredHost='';
let projectContext='',projectLimit=24;
function draw(focusAt){
 $('filters').classList.toggle('global-device',view==='games'&&(!src||Boolean($('host').value)));
 if(view==='games'){$('cards').classList.add('game-store');drawGameShelf();return}
 $('cards').classList.remove('game-store');generation++;
 const query=$('query').value,q=searchQuery(query),active=ways.get(src);
 const context=JSON.stringify([src,dst,query,...filters.map(k=>$(k).value)]);
 if(context!==projectContext){projectContext=context;projectLimit=24}
 const ids=active?new Set(dst?(active.get(dst)||[]):[...active.values()].flat()):null;
 const eligible=data.filter(p=>matchesSearch(q,[p.name,p.route,p.category,p.status,p.type,p.host,p.guest,p.searchLabels])&&projectFilters(p));
 const result=eligible.filter(p=>!ids||ids.has(p.id));
 renderHostCounts((host,routeIds)=>eligible.filter(p=>routeIds.includes(p.id)).length);
 $('count').textContent=t(result.length+' projects',result.length+' 个项目');
 $('notice').textContent=result.length?'':t('Nothing on this shelf. Try another device or clear your filters.','没有符合条件的项目，换个设备或清除筛选试试。');
 const cards=result.slice(0,projectLimit).map(card);
 if(cards.length<result.length){
   const remaining=Math.min(24,result.length-cards.length);
   const more=el('button','game-store-more project-more',t('Show '+remaining+' more projects','再显示 '+remaining+' 个项目'));
   more.type='button';more.onclick=()=>{const first=projectLimit;projectLimit+=24;draw(first)};cards.push(more);
 }
 $('cards').replaceChildren(...cards);
 if(focusAt!==undefined)cards[focusAt]?.querySelector('.art')?.focus();
}
function projectFilters(p,rows=false){return filters.every(k=>(rows&&k==='host')||!$(k).value||(k==='cat'?p.category===$(k).value:[p[k]].flat().includes($(k).value)))}
function selectedGameHost(){return dst||$('host').value}
function card(p){const a=el('article'),art=el('button','art'),tags=el('div','tags'),d=el('details'),hash=[...p.name].reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,1),colors=palettes[(hash+p.index)%8];art.type='button';art.onclick=()=>navigateDetail({project:p.id},()=>openProject(p));art.style.setProperty('--bg',colors[0]);art.style.setProperty('--ink',colors[1]);art.append(projectMark(p.sourceId||slug(p.name),p.name,p.icon));art.append(el('small','',String(p.index+1).padStart(3,'0')),el('strong','',p.name));tags.append(el('b','',p.status),el('span','',p.category));if(Number.isInteger(p.stars)&&p.stars>=0){const count=new Intl.NumberFormat(zh?'zh-CN':'en').format(p.stars);const badge=el('span','project-stars','★ '+count);badge.setAttribute('role','img');badge.setAttribute('aria-label',t(count+' GitHub stars','GitHub '+count+' 颗星'));tags.append(badge)}const sampled=typeof p.lastCommit==='string'?Date.parse(p.lastCommit):NaN;if(Number.isFinite(sampled)){const date=new Intl.DateTimeFormat(zh?'zh-CN':'en',{dateStyle:'medium',timeZone:'UTC'}).format(sampled);const updated=el('time','project-updated',t('Updated '+date,'更新于 '+date));updated.dateTime=p.lastCommit;updated.title=t('Latest indexed commit','最近收录的提交');tags.append(updated)}d.append(el('summary','',t('Notes & sources','简介与来源')),el('p','',p.body.join(' ')));for(const s of p.links){const l=el('a','',s.label+' ↗');l.href=s.url;d.append(l)}a.append(art,tags,el('p','route',p.route),d);return a}
async function start(){const r=await fetch('./catalog.json?v=912c57a5');if(!r.ok)throw Error(r.status);({data,ways}=library(catalog=visibleCatalog(await r.json()),zh?'zh':'en'));if(!data.length)throw Error('Empty catalog');const originals=new Map(catalog.projects.map(p=>[p.id,p]));data.forEach((x,i)=>{x.index=i;const sample=catalog.activity?.records?.[x.sourceId];x.stars=sample?.stars;x.lastCommit=sample?.lastCommit;const p=originals.get(x.sourceId);x.searchLabels=[p.en.name,p.zh.name,p.en.route,p.zh.route,catalog.categories[p.category].en,catalog.categories[p.category].zh]});
for(const k of filters){const opts=[...new Set(data.flatMap(x=>k==='cat'?x.category:x[k]))].sort((a,b)=>a.localeCompare(b,lang));$(k).replaceChildren(new Option(t('All','全部'),''));for(const v of opts)$(k).add(new Option(v,v));$(k).onchange=()=>{if(k==='host'&&$(k).value){dst='';preferredHost='';journey();return}saveShelf();draw()}}
$('filters').onsubmit=e=>e.preventDefault();$('query').oninput=()=>{saveShelf();draw()};$('clear').onclick=()=>{$('filters').reset();$('game-sort').value='title';$('game-tested').checked=false;src='';dst='';preferredHost='';journey()};restoreLocation()}
async function loadCatalog(){
 try{await start()}
 catch{
   $('notice').textContent=t('Could not load the catalog. ','目录加载失败。');
   const retry=el('button','',t('Retry catalog','重新加载目录'));
   retry.type='button';retry.onclick=()=>{retry.disabled=true;retry.textContent=t('Loading…','加载中…');loadCatalog()};
   const original=el('a','',t('Open the original list ↗','打开原始清单 ↗'));original.href=repo+'/blob/main/'+file;
   $('notice').append(retry,' ',original)
 }
}
loadCatalog();

const rail=$('platforms'),railTrack=$('platform-scroll'),narrowRail=matchMedia('(max-width:700px)');
let railFrame=0;
function syncRail(){
 if(railFrame)return;
 railFrame=requestAnimationFrame(()=>{
   railFrame=0;const max=rail.scrollWidth-rail.clientWidth;
   railTrack.hidden=!narrowRail.matches||max<=1;
   if(railTrack.hidden)return;
   const track=railTrack.clientWidth,thumb=Math.min(track,Math.max(24,track*rail.clientWidth/rail.scrollWidth));
   const offset=Math.min(1,Math.max(0,rail.scrollLeft/max))*(track-thumb);
   Object.assign(railTrack.firstElementChild.style,{width:thumb+'px',transform:'translateX('+offset+'px)'});
 });
}
rail.addEventListener('scroll',syncRail,{passive:true});
new ResizeObserver(syncRail).observe(rail);
new MutationObserver(syncRail).observe(rail,{childList:true});
narrowRail.addEventListener('change',syncRail);
document.fonts?.ready.then(syncRail);

function journey(push=true,reveal=false){
 if(!ways.has(src)){src='';dst=''}else if(!ways.get(src).has(dst))dst='';
 if(!dst&&preferredHost&&ways.get(src)?.has(preferredHost))dst=preferredHost;
 if(push)saveShelf(true);
 $('ask').textContent=t('Browse by original platform','按原平台浏览');
 for(const id of ['platforms','machines'])$(id).replaceChildren();const keys=[...ways.keys()],featured=[/Switch 1/i,/Xbox.*360/i,/^PS3$/i,/^PS4$/i,/Nintendo 64/i,/Windows.*x86/i,/GameCube/i,/Wii U/i,/PlayStation Vita/i,/Nintendo DS/i,/Nintendo 3DS/i,/Dreamcast/i,/PS1.*PS2/i,/Switch 2/i,/GB.*GBA/i,/PS5/i,/DOS/i].map(rx=>keys.find(k=>rx.test(k))).filter(Boolean);
 function chip(parent,label,selected,press,i,key){const b=el('button','',label);b.type='button';b.style.setProperty('--accent',palettes[i%8][0]);if(parent==='platforms'){b.style.setProperty('--ink',palettes[i%8][1]);const mark=el('i','');mark.setAttribute('aria-hidden','true');mark.append(platformMark(label));const name=el('span','platform-name',label);b.replaceChildren(mark,name)}else if(parent==='machines'){const mark=el('i','hostIcon');mark.setAttribute('aria-hidden','true');mark.append(platformMark(label));b.prepend(mark)}b.setAttribute('aria-pressed',String(selected));const tick=el('span','selectedMark','✓');tick.setAttribute('aria-hidden','true');b.append(tick);if(key)b.dataset.host=key;b.onclick=ev=>{const position=[...$(parent).children].indexOf(b);press();if(ev.detail===0)$(parent).children[position]?.focus({preventScroll:true})};$(parent).append(b)}
 for(const [i,k] of [...featured,...keys.filter(k=>!featured.includes(k))].entries()){chip('platforms',k,k===src,()=>{src=k;journey()},i)}
 if(src){
   const choose=host=>{dst=preferredHost=host;$('host').value='';journey()};
   chip('machines',t('All listed hosts','所有可用平台'),!dst&&!$('host').value,()=>choose(''),0);
   for(const [k] of ways.get(src))chip('machines',k,k===(dst||$('host').value),()=>choose(k),0,k)
 }
 if(reveal&&narrowRail.matches){
   const selected=rail.querySelector('[aria-pressed=true]');
   if(selected){const a=selected.getBoundingClientRect(),b=rail.getBoundingClientRect();
     if(a.left<b.left||a.right>b.right)rail.scrollLeft+=a.left-b.left-(b.width-a.width)/2
   }
 }
 syncRail();draw()
}
window.addEventListener('popstate',()=>{if(catalog)restoreLocation()});
function renderHostCounts(count){
 $('where').textContent=src?(view==='games'?t('Game records by host','按平台看游戏记录'):t('Available on','可运行的平台')):'';
 for(const chip of $('machines').querySelectorAll('[data-host]')){
   const host=chip.dataset.host,idList=ways.get(src)?.get(host)||[],n=count?.(host,idList);
   chip.childNodes[1].textContent=host+(n===undefined?'':' · '+n);
 }
}

function platformMark(s){
 if(s==="All listed hosts"||s==="所有可用平台")return el("span","logoUnit");
 const marks = [
 [/Nintendo 64/i,['nintendo_64']], [/Nintendo DS/i,['nintendo_ds']], [/GBA|Game Boy/i,['nintendo_gameboy','nintendo_gameboy_color','nintendo_gameboy_advance']], [/Dreamcast/i,['sega_dreamcast']], [/virtual iPhone|虚拟 iPhone/i,['apple']],
 [/Switch\s*2/i,["nintendoswitch2"]],
 [/Switch(?!\s*2)/i,['nintendoswitch']], [/Xbox/i,['xbox']], [/Windows/i,['windows']], [/GameCube/i,['nintendogamecube','wii']], [/Wii U/i,['wiiu']], [/Nintendo 3DS/i,['nintendo3ds']],
 [/\bPS3\b/i,['playstation3']], [/\bPS4\b/i,['playstation4']], [/PS1.*PS2/i,['playstation','playstation2']], [/PS5/i,['playstation5']], [/Vita/i,['playstationvita']], [/SteamOS/i,['steamdeck']], [/Linux/i,['linux']], [/Android/i,['android']], [/macOS|iOS/i,['apple']], [/Browser|浏览器|WebAssembly/i,['html5']]];
 const found=marks.find(([re])=>re.test(s));
 const span=el('span','logoUnit');
 // Keep each documented host in a compound label. Plain DOS is not a Windows mark.
 const families=[[/^Windows\b/i,'windows'],[/^Linux\b/i,'linux'],[/^macOS\b/i,'apple'],[/^Android\b/i,'android'],[/^SteamOS\b/i,'steamdeck'],[/^Switch\b/i,'nintendoswitch'],[/^Xbox\b/i,'xbox'],[/^iOS\b/i,'apple'],[/^DOS\b/i,'DOS']];
 const parts=[...new Set(s.split(' / ').flatMap(label=>families.find(([pattern])=>pattern.test(label))?.slice(1)||[]))];
 if(parts.length>1){
   span.className+=' logoUnit-composite';
   for(const id of parts){
     if(id==='DOS'){span.append(el('small','legacy-mark',id));continue}
     const img=el('img','');img.src='./arcade/marks/'+id+'.svg';img.alt='';img.width=16;img.height=16;span.append(img)
   }
   return span
 }
 if(/iPhone|iPad/i.test(s)){span.innerHTML='<svg width="16" height="16" viewBox="0 0 20 20"><rect x="6" y="1" width="8" height="17" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 15h2" stroke="currentColor"/></svg>';return span}
 if(found){for(const id of found[1]){const img=el('img','');img.src='./arcade/marks/'+id+'.svg';img.alt='';img.width=26;img.height=26;span.append(img)}return span}
 const code=[[/Switch\s*2/i,'SW·2'],[/Switch/i,'SW'],[/Xbox/i,'XBOX'],[/Windows/i,'WIN'],[/GameCube/i,'GC / Wii'],[/Wii U/i,'Wii U'],[/Nintendo DS/i,'DS'],[/Nintendo 3DS/i,'3DS'],[/Nintendo 64/i,'N64'],[/GBA/i,'GB / GBA'],[/DOS/i,'DOS'],[/WeChat|微信/i,'WX']].find(([rx])=>rx.test(s));
 span.textContent=code?code[1]:s.split(/\s+/)[0].slice(0,8);return span
}

let collectionStatus;
function loadCollectionStatus(){
 if(!collectionStatus)collectionStatus=fetch('./compat/coverage.json?v=88f5b3bd').then(r=>{
   if(!r.ok)throw Error('Collection status unavailable');return r.json();
 }).then(r=>{if(r.version!==1||!r.projects||typeof r.projects!=='object')throw Error('Invalid collection snapshot');return r})
 .catch(()=>{collectionStatus=null;return null});
 return collectionStatus;
}
function mountCollectionStatus(panel,project){
 panel.className='project-section collection-status';
 const summary=el('summary','',t('Compatibility collection','兼容数据采集'));
 panel.append(summary);
 panel.addEventListener('toggle',async()=>{
   if(!panel.open||panel.dataset.loaded)return;
   const details=await loadCollectionStatus(),row=details?.projects?.[project];
   if(!panel.isConnected||panel.dataset.loaded)return;
   panel.dataset.loaded='true';
   if(!row){panel.append(el('p','',t('Collection status is unavailable.','暂无可读的采集记录。')));return}
   const status={
    'no-configured-source':t(row.issueReview?'Issue review only':'No compatibility source configured',row.issueReview?'仅人工复核 Issue':'尚未配置兼容来源'),
    'structured':t('Official feed read; changes require review','已读取官方数据源；变更需复核'),
    'reference-read':t('Source checked; review needed to update records','已检查来源；更新记录需复核'),
    'unchanged':t('No upstream changes detected','未发现上游变化'),
    'partial':t('Some sources could not be read','部分来源无法读取'),
    'unavailable':t('Source could not be read','未能读取来源'),
    'deferred':t('Collection deferred until the next run','本轮未请求，待下次采集'),
    'needs-review':t('Source format changed or could not be validated','来源格式有变化或未通过校验')
   }[row.status]||t('Status unknown','状态未知');
   panel.append(el('p','',status));
   if(row.reason==='official-data-drop')panel.append(el('p','',t('Upstream inventory shrank unexpectedly; previous records were kept.','上游条目数量异常下降，已保留此前记录。')));
   if(row.reviewed?.rows)panel.append(el('p','',t(row.reviewed.rows+' published compatibility entries · '+row.reviewed.observations+' device observations','已收录 '+row.reviewed.rows+' 条兼容记录 · '+row.reviewed.observations+' 条设备实测')));
   const times=el('dl','collection-times');
   for(const [label,value] of [[t('Last attempt','最近尝试'),row.lastAttemptAt],[t('Last successful source read','最近成功读取'),row.lastSuccessAt],[t('Inventory snapshot','采集快照'),details.generatedAt]]){
    if(!value||!Number.isFinite(Date.parse(value)))continue;
    const time=el('time','',new Intl.DateTimeFormat(zh?'zh-CN':'en',{dateStyle:'medium',timeStyle:'short'}).format(Date.parse(value)));
    time.dateTime=value;const term=el('dd','');term.append(time);times.append(el('dt','',label),term);
   }
   const record=el('a','',t('Open all projects’ collection status ↗','查看全部项目的采集记录 ↗'));
   record.href='./compat/coverage.json';panel.append(times,record);
 });
}
function openProject(p,selected=''){
 const modal=$('project-dialog'),content=$('project-content');rememberDialogTrigger(modal);$('copy-feedback').replaceChildren();
 modal.dataset.detail='project';$('project-title').textContent=p.name;$('detail-caption').textContent=[...new Set([p.category,p.status])].join(' · ');
 $('project-mark').replaceChildren(projectMark(p.sourceId||slug(p.name),p.name,p.icon));
 const intro=el('section','project-overview detail-project-intro');
 const route=el('dl','project-route detail-facts');
 const labelPlatform=label=>({'Switch 1':'Nintendo Switch','Switch 2':'Nintendo Switch 2'})[label]||label;
 const guest=new Set(),hosts=new Set();
 for(const source of catalog.guests)for(const target of source.groups){
   if(target.projects.includes(p.sourceId)&&target.label[lang]){guest.add(labelPlatform(source.label[lang]));hosts.add(labelPlatform(target.label[lang]))}
 }
 for(const [label,items] of [[t('Source platform','原平台'),guest],[t('Tested or documented hosts','可运行的平台'),hosts]]){
   if(!items.size)continue;
   const cell=el('div','route-cell'),dd=el('dd','host-list');
   for(const item of items){const chip=el('span','host-chip');chip.append(platformMark(item),el('span','',item));dd.append(chip)}
   cell.append(el('dt','',label),dd);route.append(cell)
 }

 if(p.execution){
   const label={local:t('Runs on this device','本机运行'),vm:t('Runs in a local virtual machine','本地虚拟机运行'),remote:t('Streams from another device','从其他设备串流')}[p.execution.kind];
   if(label){const cell=el('div','route-cell');cell.append(el('dt','',t('Execution','运行方式')),el('dd','',label));route.append(cell)}
 }
 const same=(list,str)=>{const normalized=x=>x.toLowerCase().replace(/\s/g,'').replace(/、|，/g,',').replace(/nintendoswitch1/g,'nintendoswitch');return normalized([...list].join(' / '))===normalized(str)};
 const chunks=p.route.split('→').map(s=>s.trim());
 if(p.route&&!(chunks.length===2&&same(guest,chunks[0])&&same(hosts,chunks[1]))){
   const scope=el('div','project-scope detail-scope');scope.append(el('h3','',t('Scope','适用范围')),el('p','',p.route));intro.append(scope);
 }
 content.replaceChildren(intro);
 if(hasGameProject(p.sourceId||p.id)){
   const section=el('section','project-section'),game=el('div','compat-library');
   section.append(el('h3','',t('Compatible games','兼容游戏')),game);content.append(section);
   mountGames(game,p.sourceId||p.id,zh,selected,{onGame:row=>openRelatedGame(row,p)});
 }
 const summary=el('section','project-section project-about detail-sources');
 const shortCopy={
   s2arm:t('Several games can share one native app and library. Android support is still in beta.','多款游戏可以共用一个原生应用和游戏库。Android 版仍在测试。'),
   nxnative:t('Build a separate native app for each supported Switch game.','给支持的 Switch 游戏分别构建原生应用。'),
   nx2apple:t('Run selected Switch games natively on tested Apple silicon Macs; selected titles also have native iPhone and iPad builds. Check each title for the device and test scope.','在已验证的 Apple 芯片 Mac 上原生运行部分 Switch 游戏，部分游戏也提供 iPhone、iPad 原生版。具体兼容范围看各游戏记录。'),
   macnativegames:t('Native builds for selected games, including Breath of the Wild and Tears of the Kingdom. Only some game versions also have iPhone and iPad builds.','为《旷野之息》《王国之泪》等少数游戏提供原生版。只有部分游戏版本也能在 iPhone 和 iPad 上运行。'),
   wine:t('Run Windows apps without a Windows installation. Wine does not translate CPU instructions; kernel drivers and some anti-cheat systems remain incompatible.','不装 Windows 也能运行部分 Windows 应用。Wine 不翻译 CPU 指令，内核驱动和部分反作弊系统仍不兼容。')
 };
 const firstSentence=[...new Intl.Segmenter(zh?'zh':'en',{granularity:'sentence'}).segment(p.body[0]||'')][0]?.segment.trim();
 if(guest.size||hosts.size)intro.prepend(route);
 if(shortCopy[p.id]||firstSentence)intro.prepend(el('p','detail-summary',shortCopy[p.id]||firstSentence));
 if(p.links.length){
   const sources=el('div','project-sources');
   for(const item of p.links){const link=el('a','',item.label+' ↗');link.href=item.url;sources.append(link)}
   summary.append(el('h3','',t('Sources','资料来源')),sources);content.append(summary)
 }
 const collection=el('details','');mountCollectionStatus(collection,p.sourceId||p.id);content.append(collection);
 $('project-close').textContent=t('Close','关闭');modal.scrollTop=0;if(!modal.open)modal.showModal();else $('project-title').focus({preventScroll:true});
}
let drawerTrigger;
function rememberDialogTrigger(dialog){if(!dialog.open)drawerTrigger=document.activeElement}
$('project-dialog').addEventListener('close',()=>{if(!$('project-dialog').open){$('project-content').replaceChildren();restoreTrigger(drawerTrigger,$('query'));drawerTrigger=null}});
$('project-dialog').addEventListener('cancel',e=>{e.preventDefault();closeDetail()});
$('project-close').onclick=e=>{e.preventDefault();closeDetail()};

let view='projects',generation=0,gameLimit=20,lastGameFilter='';
for(const [id,label] of [['view-projects',t('Projects','项目')],['view-games',t('Games','游戏')]]){
 const button=$(id);button.textContent=label;
 button.onclick=()=>{
   setView(id==='view-games'?'games':'projects');
   saveShelf(true);draw();
 };
}
$('shelf-views').setAttribute('aria-label',t('Browse shelves','浏览分类'));wireTablist($('shelf-views'));
$('game-sort-label').textContent=t('Sort games','游戏排序');$('game-tested-label').textContent=t('Device tested','有设备实测');
for(const [key,name] of [['title',t('Title','名称')],['recent',t('Recent device tests','最近实测')],['coverage',t('Most projects with records','收录项目最多')]])$('game-sort').add(new Option(name,key));
for(const k of ['game-sort','game-tested'])$(k).onchange=()=>{saveShelf();draw()};
function setView(next){
   view=next;$('game-controls').hidden=view!=='games';
   activateTab($('shelf-views'),$(view==='games'?'view-games':'view-projects'),$('cards'));
   $('query').placeholder=view==='games'?t('Search games or devices','搜索游戏或设备'):t('Game, system or project…','游戏、系统或项目名…');
}
async function drawGameShelf(){
 const token=++generation,query=$('query').value.trim().toLowerCase();
 const sort=$('game-sort').value,measured=$('game-tested').checked,term=searchQuery(query);
 const context=JSON.stringify([src,dst,query,sort,measured,...filters.map(k=>$(k).value)]);
 if(lastGameFilter!==context){lastGameFilter=context;gameLimit=20}
 const eligible=data.filter(p=>hasGameProject(p.sourceId||p.id)&&projectFilters(p,true));
 const scope=dst||$('host').value;
 renderHostCounts();$('count').textContent='';$('notice').textContent=t('Loading game records…','正在读取游戏记录…');
 const iconTask=eligible.length?loadGameIcons():Promise.resolve({});
 const loaded=await Promise.allSettled(eligible.map(async p=>[p,await loadGames(p.sourceId||p.id)]));
 if(token!==generation)return;
 const measurements=new Map(), groups=new Map(), availableForKey=new Map(),recent=new Map(),hostGroups=new Map([...ways.get(src)?.keys()||[]].map(k=>[k,new Set()]));
 for(const item of loaded){
   if(item.status!=='fulfilled')continue;
   const [project,records]=item.value,seen=new Set();
   for(const row of records){
      const exact=exactGameKey(row);
      if(exact){if(!availableForKey.has(exact))availableForKey.set(exact,new Map());const known=availableForKey.get(exact);if(!known.has(project.id))known.set(project.id,{project,row,id:gameKey(row)});}
      if(!matchGameRoute(row,src,'')||measured&&!row.observations.some(o=>o.device))continue;
      if(!matchesSearch(term,[row.title,row.titleZh,row.titleAliases,row.hostPlatform,project.name,row.titleIds,row.sourcePlatform==='PS4'?row.sourceId:null,...row.observations.flatMap(o=>[o.device,deviceDisplayName(o.device)])],row.titleIds))continue;
      const id=gameKey(row),canonical=exactGameKey(row)||JSON.stringify([project.id,id]);
      for(const [host,keys] of hostGroups)if(matchGameRoute(row,src,host))keys.add(canonical);
      if(!matchGameRoute(row,src,scope))continue;
      if(scope&&gameplayEvidence(row)){if(!measurements.has(canonical))measurements.set(canonical,new Set());measurements.get(canonical).add(project.id)}
      for(const o of row.observations)if(/^\d{4}-\d{2}-\d{2}$/.test(o.testDate||'')&&(recent.get(canonical)||'')<o.testDate)recent.set(canonical,o.testDate);
      if(seen.has(id))continue;
      seen.add(id);if(!groups.has(canonical))groups.set(canonical,[]);groups.get(canonical).push({project,row,id});
   }
 }
 renderHostCounts(host=>hostGroups.get(host)?.size||0);
 const matches=[...groups].map(([key,entries])=>({...entries[0],entries,date:recent.get(key)||''}));
 const unnamed=row=>!!row.titleId&&row.title===row.titleId;
 matches.sort((a,b)=>(sort==='recent'?b.date.localeCompare(a.date):sort==='coverage'?b.entries.length-a.entries.length:0)||Number(unnamed(a.row))-Number(unnamed(b.row))||((zh&&a.row.titleZh)||a.row.title).localeCompare((zh&&b.row.titleZh)||b.row.title,lang));
 $('count').textContent=matches.length+t(' games / editions',' 个游戏／版本');
 const failed=loaded.some(x=>x.status==='rejected');
 $('notice').textContent=failed?t('Some compatibility sources did not load.','部分兼容资料加载失败。'):matches.length?'':t('No game records from the indexed projects for this filter.','已收录项目在当前筛选下没有游戏记录。');
 if(failed){const retry=el('button','',t('Retry game records','重试游戏记录'));retry.type='button';retry.onclick=drawGameShelf;$('notice').append(' ',retry)}
 if(!failed&&!matches.length){
   const alternatives=dst?[...hostGroups].filter(([host,keys])=>host!==dst&&keys.size):[];
   const other=alternatives.length>0;
   if(other){
     $('notice').textContent=t('No matching games on '+dst+'.','没有符合筛选的 '+dst+' 游戏。');
     for(const [host,keys] of alternatives){
       const switchHost=el('button','host-alternative',host+' · '+keys.size);switchHost.type='button';
       switchHost.onclick=()=>{dst=preferredHost=host;journey()};$('notice').append(' ',switchHost);
     }
   }
   const clear=other?null:query?()=>{$('query').value='';saveShelf();draw()}:measured?()=>{$('game-tested').checked=false;saveShelf();draw()}:null;
   if(clear){const action=el('button','',other?t('See other devices','查看其他设备'):query?t('Clear search','清除搜索'):t('Include untested games','包括未实测游戏'));action.type='button';action.onclick=clear;$('notice').append(' ',action)}
 }
 const cards=matches.slice(0,gameLimit).map(({row,entries})=>{
    const title=gameDisplayName(row,zh);
    const tile=el('article','game-shelf-card'),b=el('button','compat-game game-store-row');
    const art=el('span','game-store-art'),iconLabel=el('span','game-store-letters',title.trim().split(/\s+/).slice(0,2).map(word=>[...word][0]).join('').toUpperCase());
    art.setAttribute('aria-hidden','true');art.append(iconLabel);hydrateGameIcon(art,row,iconTask,(node,row,icons)=>{
      withGameIcon(node,row,icons);const image=node.firstElementChild;if(image?.tagName!=='IMG')return;
      const reveal=()=>image.classList.add('game-store-cover-ready');
      if(image.complete&&image.naturalWidth)reveal();else image.addEventListener('load',reveal,{once:true});
    });
    const label=el('span','game-store-label'),meta=el('span','game-store-meta'),projects=el('span','game-store-support');
    label.append(el('strong','game-store-title',title));
    gameLabels(row).forEach((value,i)=>meta.append(el('span',i?'game-store-edition':'game-store-platform',value)));
    if(scope){const n=new Set(entries.map(e=>e.project.id)).size,m=measurements.get(exactGameKey(row)||JSON.stringify([entries[0].project.id,entries[0].id]))?.size||0;
      meta.append(el('span','game-evidence-count',t(scope+' · '+n+' project'+(n===1?'':'s')+(m?' · '+m+' playtested':''),scope+' · '+n+' 个项目'+(m?' · '+m+' 个有游玩实测':''))))}
    label.append(meta);
    for(const {project} of entries)projects.append(el('span','game-store-chip',project.name));
    const chevron=el('span','game-store-chevron','›');chevron.setAttribute('aria-hidden','true');
    b.type='button';b.onclick=()=>{
      const projectChoices=[...entries,...[...(availableForKey.get(exactGameKey(row))?.values()||[])].filter(p=>!entries.some(e=>e.project.id===p.project.id))];
      showLinkedGame(projectChoices);
    };
    b.append(art,label,projects,chevron);tile.append(b);return tile
 });
 if(matches.length>gameLimit){const more=el('button','game-store-more',t('Show 20 more','再显示 20 条'));more.type='button';more.onclick=()=>{gameLimit+=20;drawGameShelf()};cards.push(more)}
 $('cards').replaceChildren(...cards);
}

async function openRelatedGame(row,project){
 const own={row,project,id:gameKey(row)},key=exactGameKey(row),token=++relatedRequest;
 const others=key?data.filter(p=>p.id!==project.id&&hasGameProject(p.sourceId||p.id)):[];
 const matches=await Promise.allSettled(others.map(async p=>{
   const found=(await loadGames(p.sourceId||p.id)).find(item=>exactGameKey(item)===key);
   return found?{row:found,project:p,id:gameKey(found)}:null
 }));
 if(token!==relatedRequest||!$('project-dialog').open)return;
 showLinkedGame([own,...matches.flatMap(x=>x.status==='fulfilled'&&x.value?[x.value]:[])],project);
}
const copyDetail=$('copy-detail'),copyFeedback=$('copy-feedback');
copyDetail.textContent=t('Copy link','复制链接');
copyDetail.onclick=async()=>{
 const url=new URL(location.href);
 for(const key of ['q','sort','tested','guest','cat','status'])url.searchParams.delete(key);
 if(url.searchParams.has('to'))url.searchParams.delete('host');
 url.searchParams.set('lang',zh?'zh':'en');
 try{await navigator.clipboard.writeText(url.href);copyFeedback.textContent=t('Link copied','链接已复制')}
 catch{
   const field=el('input','copy-field');field.type='url';field.readOnly=true;field.value=url.href;
   field.setAttribute('aria-label',t('Shareable address','可分享链接'));copyFeedback.replaceChildren(field);
   field.focus();field.select();
 }
};
$('project-dialog').addEventListener('close',()=>{copyFeedback.replaceChildren()});
const detailKeys=['project','game','report','scope'];
const applyParams=(params,values)=>{for(const [key,value] of Object.entries(values))if(value)params.set(key,value);else params.delete(key)};
const shelfValues=()=>({from:src,to:dst,view:view==='games'?'games':'',q:$('query').value,sort:$('game-sort').value==='title'?'':$('game-sort').value,tested:$('game-tested').checked?'1':'',...Object.fromEntries(filters.map(k=>[k,$(k).value]))});
function saveShelf(push=false){
 applyParams(loc.searchParams,shelfValues());
 if(loc.href!==location.href)history[push?'pushState':'replaceState'](history.state,'',loc);
}
function detailUrl(value,push){
 for(const name of detailKeys)loc.searchParams.delete(name);applyParams(loc.searchParams,value);
 if(loc.href!==location.href)history[push?'pushState':'replaceState'](push?{raaDetail:true}:history.state,'',loc)
}
function navigateDetail(value,render){detailUrl(value,true);render()}
function closeDetail(){
 if(!loc.searchParams.has('project'))return;
 relatedRequest++;
 if(history.state?.raaDetail){history.back();return}
 detailUrl({},false);$('project-dialog').close();
}
function showLinkedGame(entries,parent){
 const first=entries[0];
 navigateDetail({project:(parent||first.project).id,game:first.id},()=>openGameGroup(entries,parent?closeDetail:undefined,selectedGameHost()));
}
async function restoreLocation(){
 const before=JSON.stringify(shelfValues()),first=!locationReady;
 loc.href=location.href;const params=loc.searchParams;
 [src,dst]=localizeRoute(catalog,params.get('from'),params.get('to'),zh?'zh':'en');preferredHost=dst;
 setView(params.get('view')==='games'?'games':'projects');
 $('query').value=(params.get('q')||'').slice(0,250);
 $('game-sort').value=['recent','coverage'].includes(params.get('sort'))?params.get('sort'):'title';$('game-tested').checked=params.get('tested')==='1';
 for(const k of filters)$(k).value=(k==='host'?browseHost(params.get(k)):params.get(k))||'';
 if(first||before!==JSON.stringify(shelfValues()))journey(false,true);
 locationReady=true;
 const token=++relatedRequest,project=data.find(p=>p.id===params.get('project')),game=params.get('game'),report=params.get('report');
 if(!project){if($('project-dialog').open)$('project-dialog').close();return}
 if(!game){openProject(project);return}
 try{
   const row=(await loadGames(project.sourceId||project.id)).find(r=>gameKey(r)===game);
   if(token!==relatedRequest)return;
   if(!row){openProject(project);return}
   const exact=exactGameKey(row),entries=[{row,project,id:game}];
   if(exact){
     const others=await Promise.allSettled(data.filter(p=>p.id!==project.id&&hasGameProject(p.sourceId||p.id)).map(async p=>{
       const found=(await loadGames(p.sourceId||p.id)).find(r=>exactGameKey(r)===exact);return found&&{row:found,project:p,id:gameKey(found)};
     }));
     for(const result of others)if(result.status==='fulfilled'&&result.value)entries.push(result.value)
   }
   if(token===relatedRequest)openGameGroup(entries,view==='projects'?closeDetail:undefined,selectedGameHost(),report,params.get('scope')==='all');
 }catch{if(token===relatedRequest)openProject(project)}
}
let locationReady=false;
let relatedRequest=0;
function measuredGameplay(o){const fps=normalizeFPS(o),history=evidenceHistory(o.source,o);return Boolean(o.device&&fps&&history?.state!=='historical'&&['gameplay-median','submitted-game-fps','botw-178s-average'].includes(fps.metric))}
function gameplayEvidence(row){return ['observed-gameplay','Mac gameplay tested','Mac playtest (provisional)','Gameplay tested','Launcher gameplay tested','Played through the ending on one fork build'].includes(row.compatibility)||row.observations.some(o=>measuredGameplay(o))}
function openGameGroup(entries,goBack,shelfHost='',selectedReport='',all=false){
 const drawer=$('project-dialog'),content=$('project-content'),{row}=entries[0];rememberDialogTrigger(drawer);$('copy-feedback').replaceChildren();
 drawer.dataset.detail='game';$('detail-caption').textContent=gameLabels(row).join(' · ');
 $('project-title').textContent=gameDisplayName(row,zh);
 const mark=$('project-mark');mark.replaceChildren(el('span','game-hero-fallback',({'Nintendo Switch 2':'S2','Nintendo Switch':'NS','Windows':'PC'})[row.sourcePlatform]||'◆'));
 const stamp=++relatedRequest;
 loadGameIcons().then(icons=>{if(stamp!==relatedRequest||!drawer.open)return;const image=el('span','');withGameIcon(image,row,icons);if(image.firstElementChild)mark.append(image.firstElementChild)});
 $('project-close').textContent=t('Close','关闭');
 const meta=el('div','project-overview game-screen-meta');
 if(goBack){const back=el('button','compat-back',t('← Project overview','← 返回项目'));back.type='button';back.onclick=goBack;meta.append(back)}
 const detailIds=row.sourcePlatform==='PS4'&&/^CUSA[0-9]{5}$/.test(row.sourceId||'')?[row.sourceId]:row.titleIds;
 if(detailIds.length){const ids=el('div','detail-id');ids.append(el('span','',detailIds.length>1?'Title IDs':'Title ID'),el('code','',detailIds.join(', ')));meta.append(ids)}
 content.replaceChildren(...(meta.children.length?[meta]:[]));
 const overview=el('section','game-comparison');overview.setAttribute('aria-label',t('Projects that can run this game','可运行该游戏的项目'));
 overview.append(el('h3','',t('Projects that can run this game (all platforms)','可运行该游戏的项目（全平台）')));
 const tagBar=el('div','platform-tags');tagBar.setAttribute('role','group');tagBar.setAttribute('aria-label',t('Filter by platform','按平台筛选'));
 const list=el('div','game-comparison-list');
 overview.append(tagBar,list);content.append(overview);
 // One tag per host platform; Apple mobile merges as iOS / iPadOS.
 const tagOf=host=>{
   if(!host)return null;
   if(/^(iOS|iPadOS|iPhone|iPad)\b/.test(host))return 'iOS / iPadOS';
   if(/^macOS\b/.test(host))return 'macOS';
   if(/^Windows\b/.test(host))return 'Windows';
   if(/^Linux\b/.test(host))return 'Linux';
   if(/^Android\b/.test(host))return 'Android';
   if(/^SteamOS\b/.test(host))return 'SteamOS';
   return host;
 };
 const selectedTags=new Set();
 let expandedId=selectedReport||entries[0].project.id;
 let loaded=null;
 const rowMatchesTags=r=>!selectedTags.size||selectedTags.has(tagOf(r.hostPlatform));
 function renderTags(){
   const counts=new Map();
   for(const {rows} of loaded||[])for(const tag of new Set(rows.map(r=>tagOf(r.hostPlatform)).filter(Boolean)))counts.set(tag,(counts.get(tag)||0)+1);
   const order=['iOS / iPadOS','macOS','Windows','Linux','SteamOS','Android'];
   const tags=[...counts.keys()].sort((a,b)=>(order.indexOf(a)+1||99)-(order.indexOf(b)+1||99)||counts.get(b)-counts.get(a)||a.localeCompare(b,lang));
   tagBar.replaceChildren(...tags.map(tag=>{
     const chip=el('button','platform-tag');chip.type='button';
     chip.setAttribute('aria-pressed',String(selectedTags.has(tag)));
     const icon=el('span','platform-tag-icon');icon.setAttribute('aria-hidden','true');icon.append(platformMark(tag));
     chip.append(icon,el('span','',tag),el('span','platform-tag-count',String(counts.get(tag))));
     chip.onclick=()=>{
       if(selectedTags.has(tag))selectedTags.delete(tag);else selectedTags.add(tag);
       applyParams(loc.searchParams,{scope:selectedTags.size?'':'all'});history.replaceState(history.state,'',loc);
       renderTags();renderList();
     };
     return chip;
   }));
   tagBar.hidden=tags.length<2;
 }
 function renderList(){
   if(!loaded)return;
   const buckets=new Map();
   for(const item of loaded){
     const filtered=item.rows.filter(rowMatchesTags);
     if(selectedTags.size&&!filtered.length)continue;
     const tested=filtered.filter(gameplayEvidence);
     const kind=item.failed?5:tested.length?0:filtered.some(r=>r.hostPlatform&&r.compatibility==='declared')?1:filtered.some(r=>r.compatibility==='upstream-in-progress')?2:filtered.length?3:4;
     const actual=tested.flatMap(r=>r.compatibility==='Profile listed; see source for test scope'?r.observations.filter(measuredGameplay):r.observations).filter(o=>o.device);
     const current=actual.filter(o=>evidenceHistory(o.source,o)?.state!=='historical');
     const run=current.find(o=>normalizeFPS(o))||current[0];
     const group=buckets.get(kind)||[];group.push({...item,filtered,run});buckets.set(kind,group);
   }
   const kinds=[
     [0,t('Gameplay tested','有游玩实测')],[1,t('Declared support only','仅项目声明支持')],
     [2,t('Work in progress','适配中')],[3,t('Other records','其他记录')],
     [4,t('No platform records','暂无平台记录')],[5,t('Records unavailable','记录加载失败')]];
   const fragment=document.createDocumentFragment();
   for(const [kind,label] of kinds){
     if(!buckets.has(kind))continue;
     const items=buckets.get(kind),group=el('div','evidence-group evidence-group-'+kind);
     const head=el('div','evidence-group-head');
     head.append(el('h4','',label),el('span','evidence-group-count',t(items.length+' project'+(items.length===1?'':'s'),items.length+' 个项目')));
     group.append(head);
     for(const {entry,rows,run} of items){
       const expanded=expandedId===entry.project.id;
       const line=el('div','comparison-row');
       const button=el('button','comparison-project');button.type='button';
       button.id='game-detail-project-'+entry.project.id;
       button.setAttribute('aria-expanded',String(expanded));
       button.setAttribute('aria-controls','game-detail-panel-'+entry.project.id);
       button.setAttribute('aria-label',entry.project.name);
       const icons=el('span','comparison-platforms');
       for(const tag of [...new Set(rows.map(r=>tagOf(r.hostPlatform)).filter(Boolean))]){
         const icon=el('span','comparison-platform-icon');icon.title=tag;icon.setAttribute('role','img');icon.setAttribute('aria-label',tag);
         icon.append(platformMark(tag));icons.append(icon);
       }
       button.append(el('span','comparison-project-name',entry.project.name),icons,
         el('small','comparison-project-action',expanded?t('Hide records ⌃','收起记录 ⌃'):t('View records ›','查看记录 ›')));
       button.onclick=()=>{
         expandedId=expanded?'':entry.project.id;
         if(expandedId){loc.searchParams.set('report',entry.project.id);history.replaceState(history.state,'',loc)}
         renderList();
         document.getElementById(button.id)?.focus({preventScroll:true});
       };
       line.append(button);
       const fps=run&&normalizeFPS(run);
       const device=[run&&normalizeHardware(run.device,run.os).name,fps?(fps.kind==='range'?fps.min+'–'+fps.max:(fps.metric==='approximate-session-reported'?'≈':'')+fps.value)+' FPS':''].filter(Boolean).join(' · ');
       if(device)line.append(el('span','comparison-fact',device));
       group.append(line);
       if(expanded){
         const panel=el('section','compat-library detail-game-records comparison-panel');
         panel.id='game-detail-panel-'+entry.project.id;
         panel.setAttribute('aria-label',entry.project.name);
         group.append(panel);
         mountGames(panel,entry.project.sourceId||entry.project.id,zh,entry.id,{reportOnly:true,rowFilter:rowMatchesTags});
       }
     }
     fragment.append(group);
   }
   list.replaceChildren(fragment);
 }
 drawer.scrollTop=0;if(!drawer.open)drawer.showModal();else $('project-title').focus({preventScroll:true});
 Promise.allSettled(entries.map(async entry=>({entry,rows:(await loadGames(entry.project.sourceId||entry.project.id)).filter(r=>gameKey(r)===entry.id)}))).then(results=>{
   if(stamp!==relatedRequest||!drawer.open)return;
   loaded=results.map((result,i)=>result.status==='fulfilled'?{entry:entries[i],rows:result.value.rows}:{entry:entries[i],rows:[],failed:true});
   renderTags();renderList();
 });
}
