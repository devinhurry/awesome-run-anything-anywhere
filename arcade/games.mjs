const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
const projects={nxnative:'nxnative',s2arm:'S2Arm'};
export async function mountGames(root,project,zh){
 const t=(en,cn)=>zh?cn:en;
 const link=s=>{const a=node('a',t('Source','来源')+' ↗');a.href=s.url;return a};
 const states={declared:t('Declared only','仅官方声明'),untested:t('Untested','未验'),'observed-gameplay':t('Gameplay observed','已进入游玩'),'Mac gameplay tested':t('Mac gameplay tested','Mac 游玩已验'),'Mac opening tested':t('Mac opening tested','仅验 Mac 开场'),'Mac boot only':t('Mac boot only','仅验 Mac 启动'),'Mac playtest (provisional)':t('Provisional Mac playtest','Mac 初步游玩测试'),'Profile listed; see source for test scope':t('Profile only; see source','有配置，验证范围见来源')};
 const attribution={upstream:t('Upstream test','上游测试'),individual:t('Individual report','个人测试'),'community-aggregate':t('Community aggregate','社区汇总')};
 const metric={'submitted-game-fps':t('game-submitted frames','游戏提交帧'),'whole-run-average':t('whole-run average','整局平均'),'gameplay-median':t('gameplay median','游玩段中位数')};
 if(!projects[project])return;
 const notice=node('p',t('Loading compatibility…','正在读取兼容数据…'));notice.setAttribute('role','status');
 root.replaceChildren(notice);
 try{
   const r=await fetch('./compat/'+project+'.json');if(!r.ok)throw Error(r.status);
   const data=await r.json();if(data.version!==1||data.project!==project)throw Error('invalid snapshot');
   const groups=new Map();
   for(const g of data.games){
     const key=JSON.stringify([g.sourceId||g.source.url,g.edition,g.sourcePlatform]);
     if(!groups.has(key))groups.set(key,[]);groups.get(key).push(g)
   }
   const find=node('input');find.type='search';find.placeholder=t('Search games or devices','搜索游戏、程序 ID 或设备');find.setAttribute('aria-label',find.placeholder);
   const list=node('div'), count=node('p');count.setAttribute('role','status');
   let limit=20;
   const name=g=>(zh&&g.titleZh)||g.title;
   const overview=g=>[name(g),g.edition,g.sourcePlatform].filter(Boolean).join(' · ');
   function reports(games,backButton){
     const g=games[0], heading=node('h3',overview(g)), back=node('button',t('← All games','← 返回游戏列表'));
     back.type='button';back.onclick=()=>{root.replaceChildren(find,count,list);backButton.focus();};
     const compat=node('section');compat.className='compat-reports';compat.append(node('h4',t('Compatibility and builds','各平台兼容状态')));
     for(const item of games){
        const line=node('p',[(item.hostPlatform||t('Host unspecified','宿主未注明')),states[item.compatibility]||item.compatibility,item.build,item.sourceId,item.notes].filter(Boolean).join(' · ')+' ');
        line.append(link(item.source));compat.append(line);
        if(item.frameRatePatch)compat.append(node('p',t('Frame-rate setting, not a measurement: ','帧率设置，非实测：')+item.frameRatePatch));
     }
     const feed=node('section');feed.className='compat-reports';feed.append(node('h4',t('Device test reports','设备实测记录')));
     let runs=0;
     for(const item of games)for(const o of item.observations){
       runs++;
       const article=node('article');article.className='compat-report';
       article.append(node('h5',[o.device,item.hostPlatform].filter(Boolean).join(' · ')),node('p',[o.testDate||t('Test date not stated','测试日期未注明'),o.os,o.build||t('Test build not stated','测试版本未注明')].filter(Boolean).join(' · ')));
       article.append(node('strong',o.fps===null?t('FPS not recorded','未记录帧率'):o.fps+' FPS · '+(metric[o.fpsMetric||o.metric]||o.fpsMetric||o.metric)));
       if(o.conditions)article.append(node('p',o.conditions));
       article.append(node('small',(attribution[o.source.scope]||t('Source','来源'))+' · '),link(o.source));
       feed.append(article);
     }
     if(!runs)feed.append(node('p',t('No device-specific test reports yet.','暂无可核实的设备实测记录。')));
     root.replaceChildren(back,heading,compat,feed);back.focus();
   }
   function draw(){
     const q=find.value.trim().toLowerCase(),matches=[...groups.values()].filter(rows=>rows.some(x=>[x.title,x.titleZh,x.sourceId,x.hostPlatform,...x.observations.map(o=>o.device)].join(' ').toLowerCase().includes(q)));
     count.textContent=matches.length+t(' titles / editions',' 个游戏／版本');
     list.replaceChildren(...matches.slice(0,limit).map(rows=>{
       const b=node('button',overview(rows[0])+' ›');b.className='compat-game';b.type='button';b.onclick=()=>reports(rows,b);return b
     }));
     if(matches.length>limit){const b=node('button',t('Show 20 more','再显示 20 个'));b.type='button';b.onclick=()=>{limit+=20;draw()};list.append(b)}
   }
   function showList(){root.replaceChildren(find,count,list);draw()}
   find.oninput=()=>{limit=20;draw()};showList();
 }catch{notice.textContent=t('Could not load compatibility.','无法加载兼容资料。')}
}
const standalone=document.getElementById('games');
if(standalone){
 const q=new URLSearchParams(location.search),project=q.get('project'),zh=q.get('lang')==='zh';
 document.documentElement.lang=zh?'zh-CN':'en';
 document.getElementById('title').textContent=(zh?'兼容游戏':'Game compatibility')+' · '+(projects[project]||'RAA');
 document.getElementById('back').href='./?lang='+(zh?'zh':'en');
 if(projects[project])mountGames(standalone,project,zh);
}
