const q=new URLSearchParams(location.search),project=q.get('project'),zh=q.get('lang')==='zh';
const t=(en,cn)=>zh?cn:en, el=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text}), $=id=>document.getElementById(id);
document.documentElement.classList.toggle('compat-embedded',q.get('embed')==='1');
document.documentElement.lang=zh?'zh-CN':'en';
const back=new URLSearchParams(q.get('back')||''); back.set('lang',zh?'zh':'en');
$('back').href='./?'+back;
$('title').textContent=t('Game compatibility','兼容游戏')+' · '+({nxnative:'nxnative',s2arm:'S2Arm'}[project]||'RAA');
$('scope').textContent=t('Listing, startup and gameplay are separate claims. FPS applies only to the cited device and conditions.','列出、启动和进入游玩是不同的验证范围。帧率只适用于所列设备与测试条件。');
$('filter').placeholder=t('Search games and device IDs','搜索游戏或设备型号');
const status={declared:t('Declared only','仅有官方声明'),untested:t('Untested','未验'), 'observed-gameplay':t('Gameplay observed','已验证进入游玩'),'Mac gameplay tested':t('Mac gameplay tested','Mac 游玩已验'),'Mac opening tested':t('Mac opening tested','仅验 Mac 开场'),'Mac boot only':t('Mac boot only','仅验 Mac 启动'),'Mac playtest (provisional)':t('Provisional Mac playtest','Mac 初步游玩测试'),'Profile listed; see source for test scope':t('Profile only; see source','有游戏配置，测试范围见来源')};
function sourceLink(source){
 const a=el('a',t('Source','来源')+' ↗');a.href=source.url;return a
}
try{
 if(!['nxnative','s2arm'].includes(project))throw Error('unknown project');
 const r=await fetch('./compat/'+project+'.json');if(!r.ok)throw Error('snapshot');
 const snapshot=await r.json();if(snapshot.version!==1||snapshot.project!==project)throw Error('schema');
 let limit=20;
 function show(){
   const query=$('filter').value.trim().toLowerCase();
   const rows=snapshot.games.filter(g=>[g.title,g.titleZh,g.sourceId,g.sourcePlatform,g.hostPlatform,...g.observations.map(o=>o.device)].join(' ').toLowerCase().includes(query));
   $('result').textContent=rows.length+t(' profile/platform rows',' 条游戏／平台记录');
   $('games').replaceChildren(...rows.slice(0,limit).map(g=>{
      const d=el('details',''),title=(zh&&g.titleZh)||g.title;
      d.append(el('summary',title+' · '+(g.sourcePlatform||t('Unknown source','原平台未注明'))+' → '+(g.hostPlatform||t('Unspecified host','宿主未注明'))+' · '+(status[g.compatibility]||g.compatibility)));
      d.append(el('p',[g.edition,g.sourceId,g.build,g.notes].filter(Boolean).join(' · ')),sourceLink(g.source));
      if(g.frameRatePatch)d.append(el('p',t('Frame-rate setting (not measured): ','帧率设置（非实测）：')+g.frameRatePatch));
      for(const o of g.observations){
        const p=el('p',[o.device, o.fps===null?t('FPS not recorded','未记录帧率'):o.fps+' FPS ('+(o.fpsMetric||o.metric)+')',o.testDate||t('Test date unknown','测试日期未注明'),o.os,o.build,o.conditions].filter(Boolean).join(' · ')+' ');
        p.append(sourceLink(o.source));d.append(p)
      }
      return d
   }));
   if(rows.length>limit){const more=el('button',t('Show 20 more','再显示 20 条'));more.onclick=()=>{limit+=20;show()};$('games').append(more)}
 }
 $('filter').oninput=()=>{limit=20;show()};show();
}catch{$('result').textContent=t('No verified snapshot available.','没有可用的已核验快照。')}
