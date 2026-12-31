import {normalizeFPS,evidenceMethod,normalizeHardware,normalizedGameEdition,evidenceHistory} from './evidence.mjs?v=d22fe58d';
import primaryEvidence from './primary-evidence.mjs?v=d601ba40';
import issueEvidence from './issue-evidence.mjs?v=3f878724';
import {searchQuery,matchesSearch} from './search.mjs?v=f6d3cbd3';
const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
const snapshotProjects={"agepad":"agepad","bakugan-battle-brawlers-ios-recomp":"Bakugan-Battle-Brawlers-iOS-recomp","batman-arkham-city-recomp":"BatmanArkhamCityRecomp","bloodborne-android":"Bloodborne-Android","bloodborne-mac-rosetta":"bloodborne_mac_port","bloodborne-mac":"bloodborne-mac","botwrecompandroid":"BOTWRecompAndroid","driveclub-recomp":"driveclub-recomp","goldenpad":"goldenpad","gow3-daedalus":"gow3_android_daedalus_fork","gow3-macos-arm64":"gow3-macos-arm64","gow3rehooked":"GOW3rehooked","gr2port":"GR2port","halopad":"projectreach","hookshot":"Hookshot","krun-gaming":"krun-gaming","lasrecompandroid":"LASRecompAndroid","mina-recomp":"mina-recomp","nativeiosports":"NativeiOSPorts","nfsu2-recompiled":"nfsu2-recompiled","nx2apple":"NX2Apple","nxnative":"nxnative","olympus-gow3":"god-of-war-3-ios","olympusport":"OlympusPort","openmw":"openmw","orbitals-pc-recomp":"OrbitalsPCRecomp","pla-recomp":"PLARecomp","populous-recomp":"populous-recomp","ps4-native-mac":"ps4-native-mac","ps4recomp":"PS4Recomp","redalert2-recomp":"redalert2-recomp","rise-tomb-raider-android-aot":"rise-of-the-tomb-raider-android-aot","s2arm":"S2Arm","savagewindrecomp":"SavageWindRecomp","shadow-tomb-raider-android-aot":"shadow-of-the-tomb-raider-android","spartanport":"SpartanPort","sts2-ios":"sts2-ios","super-odyssey-pc-recomp":"super-odyssey-pc-recomp","totk-pc-recomp":"totk-pc-recomp","totkdroid":"TOTKDroid","touchable":"Touchable","uncharted-pc":"uncharted_pc","unleashedrecomp":"UnleashedRecomp","xc3-recomp":"xc3-recomp","zelda64recomp":"Zelda64Recomp"}; // generated compatibility registry
const projects={...snapshotProjects,macnativegames:'MacNativeGames'};
export const hasGameProject=id=>Object.hasOwn(projects,id);
const snapshots=new Map(),activeViews=new WeakMap();
const reviewedEvidence=[...issueEvidence,...primaryEvidence];
let gameIcons;
export function loadGameIcons(){
 if(!gameIcons)gameIcons=(async()=>{
   try{const r=await fetch('./compat/game-icons.json?v=d5f5cad3');if(!r.ok)return {};const d=await r.json();return d.version===1&&d.region==='US'&&d.icons&&typeof d.icons==='object'?d.icons:{}}catch{return {}}
 })();
 return gameIcons
}
export function withGameIcon(element,row,icons){
 const ps4=row.sourcePlatform==='PS4';
 const id=ps4?row.sourceId:row.titleId;
 if(!(ps4?/^(?:CUSA[0-9]{5}|ps4:[a-z0-9][a-z0-9-]*)$/:/^[0-9A-F]{16}$/).test(id||'')||!Object.hasOwn(icons,id))return element;
 const icon=icons[id];if(icon?.platform!==row.sourcePlatform)return element;
 const ps4Publisher={
   CUSA00093:'https://farm8.staticflickr.com/7384/9555518614_f0cf8512b9_b.jpg',
   CUSA05070:'https://games.sega.com/yakuza0/img/common/glamshot.jpg'
 };
 const ps4Art=ps4&&icon.kind==='storefront-artwork'&&(ps4Publisher[id]===icon.url||/^https:\/\/image\.api\.playstation\.com\/(?:vulcan\/(?:img|ap)\/rnd\/[0-9]{6}\/[0-9]{4}\/[A-Za-z0-9_-]+|cdn\/[A-Z0-9]{6}\/CUSA[0-9]{5}_00\/[A-Za-z0-9_-]+)\.(?:png|jpe?g|webp)$/.test(icon.url||''));
 const artwork=ps4Art||icon.kind==='storefront-artwork'&&icon.platform==='Nintendo Switch 2'&&/^https:\/\/assets\.nintendo\.com\/image\/upload\/ar_16%3A9%2C(?:b_auto%3Aborder%2Cc_lpad|c_lpad%2Cw_1240)\/b_white\/f_auto\/q_auto(?:\/dpr_2\.0)?\/store\/software\/switch2\/[0-9]{14}\/[0-9a-f]{64}$/.test(icon.url||'');
 if(!artwork&&(ps4||!/^https:\/\/img-eshop\.cdn\.nintendo\.net\/i\/[0-9a-f]{64}\.jpg$/.test(icon.url||'')))return element;
 const img=node('img');img.className=artwork?'compat-game-icon compat-game-artwork':'compat-game-icon';img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.width=42;img.height=42;
 img.addEventListener('error',()=>img.remove(),{once:true});img.src=icon.url;element.prepend(img);return element
}

export function hydrateGameIcon(element,row,pending,apply=withGameIcon){
 pending.then(icons=>apply(element,row,icons)).catch(()=>{});return element;
}
export function gameLabels(row){
 const platform=row.sourcePlatform?.trim(),edition=row.edition?.trim();
 const normalize=s=>s?.toLowerCase().replace(/^nintendo\s+/,'').replace(/\s+/g,' ');
 const host=normalize(platform),release=normalize(edition);
 if(host&&release===host)return [platform];
 if(host==='switch 2'&&release==='switch 2 edition')return ['Nintendo Switch 2 Edition'];
 return [platform,edition].filter(Boolean);
}
// Exact model identifiers, not inferred from the host or version.
// iPhone18,2: https://github.com/devicekit/DeviceKit/blob/master/Source/Device.swift.gyb
// HPR-W72: https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/support-device/
// V2454A: https://www.vivo.com.cn/vivo/param/x200ultra
const deviceNames=new Map([
 ['iPhone18,2','iPhone 17 Pro Max'],
 ['MateBook HPR-W72','HUAWEI MateBook Fold 非凡大师'],
 ['HPR-W72','HUAWEI MateBook Fold 非凡大师'],
 ['vivo V2454A','vivo X200 Ultra'],
 ['V2454A','vivo X200 Ultra']
]);
export function deviceDisplayName(device){return deviceNames.get(device?.trim())||device}
export function reportScene(note){
 const text=note?.trim()||'';
 return /^(?:截图\s*[:：]\s*游玩画面|screenshot\s*:\s*gameplay)[。.]?$/i.test(text)?'':text;
}
export function gameDisplayName(row,zh){
 return row.titleId&&row.title===row.titleId?(zh?'未命名游戏':'Untitled game'):((zh&&row.titleZh)||row.title);
}
export function gameIdentity(row){
 const candidates=Array.isArray(row.titleIds)?row.titleIds:String(row.sourceId||'').split(',');
 const titleIds=[...new Set(candidates.map(x=>String(x).trim().toUpperCase()).filter(x=>/^[0-9A-F]{16}$/.test(x)))];
 return {...row,titleId:titleIds.length===1?titleIds[0]:null,titleIds};
}
export function exactGameKey(row){
 // Reviewed title-level identity across PS4 release IDs; each project's supported
 // regions and versions remain separate and are never inferred from this key.
 if(row.sourcePlatform==='PS4'&&/^(?:CUSA[0-9]{5}|ps4:[a-z0-9][a-z0-9-]*)$/.test(row.sourceId||''))return JSON.stringify(['PS4',row.sourceId,null]);
 const r=gameIdentity(row);
 const normalized=normalizedGameEdition(r,r.titleId);
 const edition=['Switch','Switch 2',null,undefined].includes(normalized)?null:normalized;
 return r.titleId&&r.sourcePlatform?JSON.stringify([r.sourcePlatform,r.titleId,edition]):null;
}
export function gameKey(row){return JSON.stringify([row.sourceId||row.source.url,row.edition,row.sourcePlatform])}
export function matchGameRoute(row,src,dst){
 const expectedSource={"Switch 1":"Nintendo Switch","Switch 2":"Nintendo Switch 2","Windows x86/x64":"Windows"}[src]||src;
 const combined={Linux:['Linux','Linux arm64','Linux x86/x64'], 'iOS / iPadOS':['iOS','iPadOS','iPhone OS','iOS apps (early)','iOS apps (modern)','iOS system (virtual iPhone)']};
 if(src&&!(combined[src]||[expectedSource]).includes(row.sourcePlatform))return false;
 if(/^macOS \((?:Apple silicon|Apple 芯片)\)$/i.test(dst))return row.hostPlatform==='macOS'&&(row.hostArchitecture==='arm64'||row.observations.some(o=>/\bM[1-9]\d*\b|Apple silicon/i.test(o.device||'')));
 if(!dst)return true;
 if(!row.hostPlatform)return false;
 if(dst===row.hostPlatform)return true;
 const platform=dst.replace(/\s*[（(].*$/,'');
 const names={macOS:['macOS'], iPhone:['iPhone'], iPad:['iPad','iPadOS'], iPadOS:['iPad','iPadOS'], iOS:['iOS','iPhone','iPad','iPadOS'], 'iOS / iPadOS':['iOS','iPhone','iPad','iPadOS']};
 const accepted=names[platform]||platform.split(' / ').flatMap(part=>names[part]||[part]);
 return accepted.includes(row.hostPlatform);
}
export function mergeIssueGames(rows,evidence,project){
 return [...rows,...evidence.filter(x=>x.project===project).map(({game})=>{
   if(game.edition!==null||!game.sourceId||!game.sourcePlatform)return game;
   const alias=game.sourcePlatform.replace(/^Nintendo /,'');
   const exact=rows.filter(x=>gameIdentity(x).titleId===game.sourceId&&x.sourcePlatform===game.sourcePlatform);
   const editions=new Set(exact.map(x=>x.edition??null));
   return editions.size===1&&editions.has(alias)?{...game,edition:alias}:game;
 })];
}
export async function loadGames(project){
 if(!Object.hasOwn(projects,project))throw Error('unsupported project');
 if(!snapshots.has(project))snapshots.set(project,(async()=>{
   if(project==='macnativegames')return reviewedEvidence.filter(x=>x.project===project).map(x=>gameIdentity(x.game));
 const r=await fetch('./compat/'+project+'.json');if(!r.ok)throw Error(r.status);
   const data=await r.json();if(data.version!==1||data.project!==project||!Array.isArray(data.games))throw Error('invalid snapshot');
   return mergeIssueGames(data.games,reviewedEvidence,project).map(gameIdentity);
 })().catch(error=>{snapshots.delete(project);throw error}));
 return snapshots.get(project);
}
export async function mountGames(root,project,zh,selected='',options={}){
 const t=(en,cn)=>zh?cn:en;
 const link=s=>{const a=node('a',t('Source','来源')+' ↗');a.href=s.url;return a};
 const states={'upstream-playable':t('Playable in upstream testing','上游标为可玩'),'upstream-in-game':t('In-game in upstream testing','上游标为进入游戏'),'upstream-in-progress':t('Work in progress','适配中'),declared:t('Declared only','仅官方声明'),untested:t('Untested','未验'),'observed-gameplay':t('Gameplay observed','已进入游玩'),'Mac gameplay tested':t('Gameplay tested','已测试游玩'),'Mac opening tested':t('Opening tested only','仅测试开场'),'Mac boot only':t('Startup tested only','仅测试启动'),'Mac playtest (provisional)':t('Preliminary play test','已初步测试游玩'),'Profile listed; see source for test scope':t('Profile only; see source','有配置，验证范围见来源')};
 const attribution={upstream:t('Upstream test','上游测试'),individual:t('Individual report','个人测试'),'community-aggregate':t('Community aggregate','社区汇总')};
 const metric={'approximate-session-reported':t('Upstream report','上游报告'),'upstream-reported-fps':t('Upstream report','上游报告'),'botw-178s-average':t('Approx. 178-second capture average','约 178 秒采样平均'),'issue-reported':t('Reported in issue','Issue 报告值'),'submitted-game-fps':t('game-submitted frames','游戏提交帧'),'whole-run-average':t('whole-run average','整局平均'),'gameplay-median':t('gameplay median','游玩段中位数')};
 if(!projects[project])return;
 const marker={};activeViews.set(root,marker);
 const notice=node('p',t('Loading compatibility…','正在读取兼容数据…'));notice.setAttribute('role','status');
 root.replaceChildren(notice);
 try{
   const iconTask=loadGameIcons(),rows=await loadGames(project);
   if(activeViews.get(root)!==marker)return;
   const groups=new Map();
   for(const g of rows){
     const key=gameKey(g);
     if(!groups.has(key))groups.set(key,[]);groups.get(key).push(g)
   }
   const find=node('input');find.type='search';find.placeholder=t('Search games or devices','搜索游戏、程序 ID 或设备');find.setAttribute('aria-label',find.placeholder);
   const list=node('div'), count=node('p');list.className='compat-game-list';count.className='compat-count';count.setAttribute('role','status');
   let limit=20;
   const name=g=>gameDisplayName(g,zh);
   const overview=g=>[name(g),...gameLabels(g)].join(' · ');
   function reports(games,backButton){
     const g=games[0], hero=node('div'), gameTitle=node('h3',name(g)), back=node('button',t('← All games','← 返回游戏列表'));
     back.type='button';back.onclick=()=>{if(backButton){root.replaceChildren(find,count,list);backButton.focus()}else{showList();find.focus()}};
     hero.className='compat-game-hero';hero.append(gameTitle,node('p',[...gameLabels(g),(g.sourcePlatform==='PS4'&&/^CUSA[0-9]{5}$/.test(g.sourceId||'')?g.sourceId:g.titleIds.join(', '))].filter(Boolean).join(' · ')));
     if(!options.reportOnly)hydrateGameIcon(hero,g,iconTask);
     const runtime=options.rowFilter?games.filter(options.rowFilter):options.host?games.filter(row=>matchGameRoute(row,'',options.host)):games;
     const heading=options.host?t(options.host+' compatibility',options.host+' 兼容情况'):t('Compatibility','兼容情况');
     const compat=node('section');compat.className='compat-reports compat-runtime detail-runtime';compat.append(node('h4',heading));
     if(!runtime.length)compat.append(node('p',options.host?t('No '+options.host+' record for this project — that does not prove it cannot run there, only that nothing is catalogued.','这个项目没有收录 '+options.host+' 的记录，不代表不能运行，只是暂无数据。'):t('No platform records for this project yet.','这个项目暂无平台记录。')));
     for(const item of runtime){
        const line=node('p');line.className='compat-platform-row';
        const profileOnly=!item.hostPlatform&&item.compatibility==='Profile listed; see source for test scope';
        if(profileOnly)line.append(node('strong',t('Profile only; runtime device unspecified','仅有配置，未注明运行设备')));
        else {
          if(item.hostPlatform)line.append(node('strong',item.hostPlatform));
          const status=item.compatibility==='declared'?states.declared
            :item.compatibility==='observed-gameplay'&&item.observations.length?t('Supported (device test recorded)','支持（有实测记录）')
            :item.compatibility==='Mac gameplay tested'?t('Supported (play tested)','支持（已测试游玩）')
            :item.compatibility==='Profile listed; see source for test scope'&&item.observations.length?t('Device test recorded','有实测记录')
            :states[item.compatibility]||item.compatibility;
          const statusNode=node('span',status);statusNode.className='compat-status';line.append(statusNode);
        }
        if(item.build){const displayBuild=item.build.replace(/,?\s*(?:Mac opening verified|Mac boot only|provisional Mac profile)\s*(?=\))/gi,'').replace(/\s*\(\s*\)/g,'').trim();const version=node('small',t('Profile version: ','配置版本：')+displayBuild);version.className='compat-profile-version';line.append(version)}
        line.append(link(item.source));compat.append(line);
        if(item.notesZh&&item.notes){const note=node('p');note.className='compat-note';const noteLabel=node('strong',t('Note: ','说明：'));note.append(noteLabel,document.createTextNode(zh?item.notesZh:item.notes));compat.append(note)}

     }
     const feed=node('section');feed.className='compat-reports detail-tests';feed.append(node('h4',t('Device test reports','设备实测记录')));
     let runs=0;
     for(const item of runtime)for(const o of item.observations){
       runs++;
       const article=node('article');article.className='compat-report';
       const summary=node('div');summary.className='test-overview';
       const identity=node('div');identity.className='test-device';
       const hardware=normalizeHardware(o.device,o.os),fps=normalizeFPS(o),method=evidenceMethod(o,o.source.scope),history=evidenceHistory(o.source,o);
       identity.append(node('h5',deviceDisplayName(hardware.name||o.device)),node('p',[o.testDate||t('Test date not stated','测试日期未注明'),o.os,o.build||t('Test build not stated','测试版本未注明')].filter(Boolean).join(' · ')));
       summary.append(identity);
       if(fps){
         const reading=node('div');reading.className='test-reading';
         const type=metric[fps.metric]||fps.metric;
         reading.append(node('strong',(fps.kind==='range'?fps.min+'–'+fps.max:(fps.metric==='approximate-session-reported'?t('≈','约 '):'')+fps.value)+' FPS'));if(type)reading.append(node('small',type));if(fps.mode==='unspecified-output'&&o.method==='developer-benchmark')reading.append(node('small',t('Interpolation not specified','未注明插帧状态')));if(fps.mode!=='unspecified-output')reading.append(node('small',({'rendered-game':t('Rendered game frames','游戏渲染帧'),'displayed-output':t('Displayed output','显示输出'),'interpolated-output':t('Includes generated frames','含生成帧')})[fps.mode]));summary.append(reading)
       }
       article.append(summary);
       if(o.method&&method)article.append(node('small',({'developer-benchmark':t('Developer benchmark','开发者实测'),'individual-self-report':t('Individual self-report','玩家自报'),'configuration':t('Settings only','仅配置'),'report-without-number':t('No numeric measurement','未给出量化结果')})[method]));
       if(history){const label=history.state==='retested'?t('Retest of earlier report','后续复测'):t('Historical report; see retest','历史报告，见后续复测');const related=history.supersedes||history.supersededBy;const detail=node('p',label+' ');if(related)detail.append(link({url:related}));article.append(detail)}
       const scene=reportScene(zh&&o.conditionsZh?o.conditionsZh:o.conditions);
       if(scene){const context=node('details');context.className='test-context';context.append(node('summary',t('Test conditions','测试条件')),node('p',scene));article.append(context)}
       const origin=node('div');origin.className='test-source';
       origin.append(node('small',attribution[o.source.scope]||t('Source','来源')),link(o.source));article.append(origin);
       feed.append(article);
     }
     back.className='compat-back';
     if(options.reportOnly)root.replaceChildren(compat,feed);
     else {root.replaceChildren(back,hero,compat,feed);back.focus()}
   }
   function draw(){
     const q=searchQuery(find.value),matches=[...groups.values()].filter(rows=>rows.some(x=>matchesSearch(q,[x.title,x.titleZh,x.titleAliases,x.titleIds,x.sourcePlatform==='PS4'?x.sourceId:null,x.hostPlatform,...x.observations.flatMap(o=>[o.device,deviceDisplayName(o.device)])],x.titleIds)));
     count.textContent=matches.length+t(' titles / editions',' 个游戏／版本');
     list.replaceChildren(...matches.slice(0,limit).map(rows=>{
       const row=rows[0],b=node('button'),labels=node('span'),mark=node('span'),go=node('span','›');
       labels.className='game-row-label';mark.className='game-row-mark';mark.setAttribute('aria-hidden','true');go.className='game-row-chevron';go.setAttribute('aria-hidden','true');
       labels.append(node('strong',name(row)),node('small',[...gameLabels(row),t(rows.length+' platform entries',rows.length+' 条平台记录')].filter(Boolean).join(' · ')));
       b.append(mark,labels,go);b.className='compat-game';b.type='button';b.onclick=()=>options.onGame?options.onGame(rows[0]):reports(rows,b);return hydrateGameIcon(b,row,iconTask)
     }));
     if(matches.length>limit){const b=node('button',t('Show 20 more','再显示 20 个'));b.type='button';b.onclick=()=>{limit+=20;draw()};list.append(b)}
   }
   function showList(){root.replaceChildren(find,count,list);draw()}
   find.oninput=()=>{limit=20;draw()};if(groups.has(selected))reports(groups.get(selected));else showList();
 }catch{notice.textContent=t('Could not load compatibility.','无法加载兼容资料。');const retry=node('button',t('Retry','重试'));retry.type='button';retry.onclick=()=>mountGames(root,project,zh,selected,options);root.append(retry)}
}
const standalone=globalThis.document?.getElementById('games');
if(standalone){
 const q=new URLSearchParams(location.search),project=q.get('project'),zh=q.get('lang')==='zh';
 document.documentElement.lang=zh?'zh-CN':'en';
 document.getElementById('title').textContent=(zh?'兼容游戏':'Game compatibility')+' · '+(projects[project]||'RAA');
 document.getElementById('back').href='./?lang='+(zh?'zh':'en');
 if(projects[project])mountGames(standalone,project,zh);
}
