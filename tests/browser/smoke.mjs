import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
import {once} from 'node:events';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=await import(pathToFileURL(process.env.RAA_PLAYWRIGHT_MODULE).href);
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async (req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 if(pathname!=='/'&&!/^\/((?:index|games)\.html|catalog\.json|(?:compat|arcade)\/[\w./-]+)$/.test(pathname)){res.writeHead(404).end();return}
 try{const path=pathname==='/'?'index.html':pathname.slice(1);const body=await readFile(new URL('../../'+path,import.meta.url));res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'}).end(body)}catch{res.writeHead(404).end()}
});
server.listen(0,'127.0.0.1');await once(server,'listening');
let browser;
try{
 browser=await chromium.launch(process.env.RAA_BROWSER_CHANNEL?{channel:process.env.RAA_BROWSER_CHANNEL}:{});
 const base='http://127.0.0.1:'+server.address().port;
 for(const width of [1440,390,320]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  if(width===1440){
  for(const path of ['/?lang=en&from=Switch+2','/games.html']){
   const html=await page.request.get(base+path);
   assert.equal(html.status(),200);
   const head=(await html.text()).split('<body',1)[0];
   for(const [name,mime] of [['favicon.svg','image/svg+xml'],['favicon-32.png','image/png'],['apple-touch-icon.png','image/png']]){
    assert(head.includes('href="./arcade/'+name+'"'));
    const icon=await page.request.get(new URL('./arcade/'+name,base+path).href);
    assert.equal(icon.status(),200);
    assert.equal(icon.headers()['content-type'],mime);
   }
  }
  }
  await page.goto(base+'/?lang=zh');
  await page.locator('#cards .art').first().waitFor();
  assert((await page.locator('#cards .art small').allTextContents()).every(label=>/^\d{3}$/.test(label)));
  assert.match(await page.locator('.brand').innerText(),/^RAA/);
  await page.locator('#query').fill('rpcs3');
  const rpcs=page.locator('#cards article').filter({has:page.getByText('rpcs3',{exact:true})}).first();
  await rpcs.waitFor();
  const latest=JSON.parse(await readFile(new URL('../../catalog.json',import.meta.url))).activity.records.rpcs3;
  await rpcs.locator('.project-stars').waitFor();
  await rpcs.locator('.project-updated').waitFor();
  assert.equal(await rpcs.locator('.project-stars').innerText(),'★ '+new Intl.NumberFormat('zh-CN').format(latest.stars));
  assert.equal(await rpcs.locator('.project-updated').getAttribute('datetime'),latest.lastCommit);
  assert(await rpcs.evaluate(card=>{
   const box=card.getBoundingClientRect();
   return ['.project-stars','.project-updated'].every(selector=>{
    const badge=card.querySelector(selector),r=badge.getBoundingClientRect();
    return r.width>0&&r.height>0&&r.left>=box.left&&r.right<=box.right&&r.bottom<=box.bottom;
   });
  }));

  assert(!((await page.locator('#notice').innerText()).includes('目录加载失败')));
  await page.locator('#query').fill('Windows on Arm x86/x64 Emulation');
  await page.locator('#cards .art').filter({hasText:'Windows on Arm x86/x64 模拟'}).waitFor();
  await page.goto(base+'/?lang=en');
  // Exercise names long enough to wrap through the original icon positions.
  for(const [container,label,mark] of [['#platforms button','.platform-name','i'],['#cards .art','strong','.projectMark']]){
   const tile=page.locator(container).first();
   const geometry=await tile.evaluate((tile,{label,mark})=>{
    const name=tile.querySelector(label),icon=tile.querySelector(mark),original=name.textContent;
    name.textContent='Nintendo Switch Editions 超长原平台和项目标题 · Windows x86/x64 '.repeat(2);
    const range=document.createRange();range.selectNodeContents(name);
    const rects=[...range.getClientRects()],tileBox=tile.getBoundingClientRect(),iconBox=icon.getBoundingClientRect();
    const siblings=[...tile.parentElement.children].map(el=>el.matches('article')?el.querySelector('.art'):el).filter(Boolean);
    const neighbor=siblings.find(el=>el!==tile&&el.querySelector(label)&&Math.abs(el.getBoundingClientRect().top-tileBox.top)<1);
    if(neighbor){
      const b=neighbor.getBoundingClientRect(),l=neighbor.querySelector(label).getBoundingClientRect(),i=neighbor.querySelector(mark).getBoundingClientRect(),n=name.getBoundingClientRect();
      if(Math.abs(b.height-tileBox.height)>1||Math.abs(l.top-n.top)>1||Math.abs(i.top-iconBox.top)>1)throw Error('Uneven tile, label or icon in shared row: '+label);
    }
    const result={lines:new Set(rects.map(r=>r.top)).size,clear:rects.every(r=>r.right<=iconBox.left||r.left>=iconBox.right||r.bottom<=iconBox.top||r.top>=iconBox.bottom),fits:rects.every(r=>r.left>=tileBox.left-1&&r.right<=tileBox.right+1&&r.bottom<=tileBox.bottom+1)};
    name.textContent=original;return result;
   },{label,mark});
   assert(geometry.lines>2&&geometry.clear&&geometry.fits,JSON.stringify({width,container,...geometry}));
  }
  for(const lang of ['zh','en']){
   const query=new URLSearchParams({lang,from:'Windows x86/x64',to:'macOS (Apple silicon)'});
   await page.goto(base+'/?'+query);
   await page.locator('#machines button[data-host="macOS"][aria-pressed=true]').waitFor();
   assert.equal(await page.locator('#machines button[data-host="macOS"]').count(),1);
   assert.equal(await page.locator('#machines button[data-host*="Apple"]').count(),0);
   for(const name of ['CrossOver','decanter']){
    await page.locator('#query').fill(name);
    await page.locator('#cards .art').filter({hasText:new RegExp(name,'i')}).first().waitFor();
   }
   await page.locator('#cards .art').filter({hasText:'decanter'}).click();
   await page.locator('#project-dialog[open] .detail-facts').getByText(/Apple (silicon|芯片)/i).waitFor();
   await page.goto(base+'/?'+new URLSearchParams({lang,host:'Apple Silicon Macs',q:'decanter'}));
   await page.locator('#cards .art').filter({hasText:'decanter'}).waitFor();
   assert.equal(await page.locator('#host').inputValue(),'macOS');
   assert.equal(await page.locator('#host option').filter({hasText:/Apple Silicon Macs|Apple 芯片 Mac/}).count(),0);
   const games=new URLSearchParams({lang,view:'games',from:'Windows x86/x64',to:'macOS (Apple silicon)',q:'Banished'});
   await page.goto(base+'/?'+games);
   await page.locator('#cards .compat-game').first().waitFor();
   assert.match(await page.locator('#cards .compat-game').first().innerText(),/Banished|放逐之城/);
   await page.locator('#machines button[data-host="macOS"][aria-pressed=true]').waitFor();
  }
  await page.goto(base+'/?lang=en');
  const source=name=>page.locator('#platforms').getByRole('button',{name,exact:true});
  const track=page.locator('#platform-scroll');
  if(width<=700){
   await track.waitFor({state:'visible'});
   const rail=page.locator('#platforms'),offset=()=>track.locator('span').evaluate(el=>el.getBoundingClientRect().left-el.parentElement.getBoundingClientRect().left);
   // Scroll snap can align the first tile just past the rail’s four-pixel padding.
   assert(Math.abs(await offset())<2);
   await rail.evaluate(el=>el.scrollLeft=el.scrollWidth/2);
   await page.waitForFunction(()=>document.querySelector('#platform-scroll span').getBoundingClientRect().left>document.querySelector('#platform-scroll').getBoundingClientRect().left+2);
   const mid=await offset();
   await rail.evaluate(el=>el.scrollLeft=el.scrollWidth);
   await page.waitForFunction(()=>Math.abs(document.querySelector('#platform-scroll').getBoundingClientRect().right-document.querySelector('#platform-scroll span').getBoundingClientRect().right)<1);
   assert(await offset()>mid);
   await rail.evaluate(el=>[...el.children].slice(1).forEach(c=>c.remove()));
   await page.setViewportSize({width:width+1,height:900});
   await track.waitFor({state:'hidden'});
   await page.setViewportSize({width,height:900});await page.reload();
  }else assert(!await track.isVisible());
  await source('Windows x86/x64').click();
  await page.locator('#machines [data-host="macOS"]').click();
  await source('Android').click();
  assert.equal(await page.locator('#machines [data-host="macOS"]').getAttribute('aria-pressed'),'true');
  assert.equal(new URL(page.url()).searchParams.get('to'),'macOS');
  await page.reload();await page.locator('#machines [data-host="macOS"][aria-pressed="true"]').waitFor();
  await source('Nintendo DS').click();
  assert.equal(new URL(page.url()).searchParams.get('to'),null);
  assert.equal(await page.locator('#machines button').first().getAttribute('aria-pressed'),'true');
  await page.locator('#platforms').getByRole('button',{name:'Switch 2',exact:true}).click();
  const host=page.locator('#machines').getByRole('button',{name:/^macOS ·/});
  await host.click();
  await page.locator('#query').fill('nxnative');
  await page.locator('#cards .art').filter({hasText:'nxnative'}).click();
  const dialog=page.locator('#project-dialog');
  await dialog.waitFor({state:'visible'});
  assert.match(await page.locator('#project-title').innerText(),/nxnative/i);
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  await page.locator('#query').fill('Tears of the Kingdom');
  await page.locator('#view-games').click();
  const game=page.locator('#cards .compat-game').filter({hasText:/Tears of the Kingdom/}).first();
  await game.click();
  await dialog.waitFor({state:'visible'});
  assert.match(await dialog.innerText(),/Nintendo Switch 2/);
  assert.match(await dialog.innerText(),/nxnative/i);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'no horizontal page overflow');
  const gameURL=page.url();
  assert.match(gameURL,/view=games/);
  await page.goBack();
  await dialog.waitFor({state:'hidden'});
  assert.equal(await page.locator('#query').inputValue(),'Tears of the Kingdom');
  await page.locator('#clear').click();
  const games=page.getByRole('tab',{name:'Games'});
  assert.equal(await games.getAttribute('aria-selected'),'true');
  await games.focus();await page.keyboard.press('ArrowLeft');
  assert.equal(await page.getByRole('tab',{name:'Projects'}).getAttribute('aria-selected'),'true');
  await page.keyboard.press('ArrowRight');
  assert.equal(await games.getAttribute('aria-selected'),'true');
  await page.locator('#query').fill('０４００７４Ａ０１ＢＦ１２０００');
  await page.locator('#cards .game-store-title').getByText('Donkey Kong Bananza',{exact:true}).waitFor();
  await page.locator('#game-sort').selectOption('coverage');
  await page.locator('#game-tested').check();
  await page.locator('#cards .game-store-title').getByText('Donkey Kong Bananza',{exact:true}).waitFor();
  await page.goto(gameURL);
  await dialog.waitFor({state:'visible'});
  assert.match(await page.locator('#project-title').innerText(),/Tears of the Kingdom/);
  await page.goto(base+'/?lang=en&project=wine');
  await dialog.waitFor({state:'visible'});
  assert.equal(await page.locator('#project-title').innerText(),'wine');
  assert(await dialog.locator('.detail-summary').isVisible());
  assert(await dialog.locator('.detail-facts').isVisible());
  assert.equal(await dialog.locator('.compat-library').count(),0);
  assert.equal(await dialog.locator('#project-home').getAttribute('href'),'https://www.winehq.org/');
  await page.locator('#project-close').click();await dialog.waitFor({state:'hidden'});
  await page.goto(base+'/?lang=en&view=games&from=Switch+1&to=iPhone+%2F+iPad&q=01007EF00011E000');
  await page.locator('#cards .compat-game').first().click();await dialog.waitFor({state:'visible'});
  assert.match(await dialog.locator('.detail-id').innerText(),/01007EF00011E000/);
  const reports=dialog.locator('.game-comparison');
  assert((await reports.locator('.comparison-project').count())>=2);
  await reports.locator('.platform-tag').filter({hasText:'iOS / iPadOS'}).click();
  await reports.getByRole('button',{name:'S2Arm',exact:true}).click();
  assert.equal(await reports.getByRole('button',{name:'S2Arm',exact:true}).getAttribute('aria-expanded'),'true');
  const report=dialog.locator('.compat-report').filter({hasText:'iPhone 17 Pro Max'}).first();
  await report.waitFor();assert.match(await report.innerText(),/29\.8 FPS/);
  assert.match(await report.innerText(),/2026-12-07/);
  assert.match(await report.innerText(),/whole-run average/);
  assert(!((await dialog.locator('.detail-runtime').innerText()).includes('macOS')));
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  await page.goto(base+'/?lang=en&view=games&from=Switch+1&to=iPhone+%2F+iPad&q=never-a-game-21439');
  await page.locator('#notice').getByRole('button',{name:'Clear search'}).click();
  assert.equal(await page.locator('#query').inputValue(),'');
  assert.equal(new URL(page.url()).searchParams.get('to'),'iPhone / iPad');
  await page.goto(base+'/?lang=en&view=games&from=Switch+1&to=macOS&q=01007EF00011E000');
  if(width===1440){
   for(const lang of ['en','zh']){
    await page.goto(base+'/?lang='+lang+'&from=Xbox+360&to=iPhone&project=native-ios-ports');
    await dialog.locator('.compat-game').filter({hasText:/Crysis 3|孤岛危机 3/}).first().waitFor();
    await page.goto(base+'/?lang='+lang+'&view=games&from=Xbox+360&to=iPhone');
    await page.locator('#cards .compat-game').filter({hasText:/Crysis 3|孤岛危机 3/}).first().click();
    await dialog.locator('.compat-report').getByText('30 FPS',{exact:true}).waitFor();
    await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
   }
   await page.goto(base+'/?lang=en&view=games&from=Switch+1&to=macOS&q=01007EF00011E000');
  }
  const gameRow=page.locator('#cards .compat-game').first();
  await gameRow.locator('.game-evidence-count').filter({hasText:/2 playtested/}).waitFor();
  await gameRow.click();
  const comparison=dialog.locator('.game-comparison');
  const mngTab=comparison.getByRole('button',{name:'MacNativeGames',exact:true});
  await mngTab.click(); await dialog.locator('.compat-report').getByText('≈95 FPS',{exact:true}).waitFor();
  assert.match(await comparison.innerText(),/39 FPS/);
  assert.equal(new URL(page.url()).searchParams.get('report'),'macnativegames');
  await comparison.getByRole('button',{name:'nxnative',exact:true}).click();
  await dialog.locator('.compat-report').getByText('59.94 FPS',{exact:true}).waitFor();
  await page.goBack();await dialog.waitFor({state:'hidden'});
  assert.equal(await page.locator('#query').inputValue(),'01007EF00011E000');
  assert.equal(new URL(page.url()).searchParams.get('to'),'macOS');
  const key=JSON.stringify(['0100F2C0115B6000',null,'Nintendo Switch']);
  await page.goto(base+'/?lang=en&view=games&project=nxnative&game='+encodeURIComponent(key));
  await dialog.locator('.game-comparison').getByText(/M6 Mac mini.*59\.9 FPS/).waitFor();
  assert(await dialog.locator('.game-comparison').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  const disclosure=dialog.locator('.test-context summary').first();await disclosure.waitFor();
  await disclosure.click();assert(await dialog.locator('.test-context[open]').first().isVisible());
  assert(await dialog.locator('.test-source a').first().isVisible());
  await page.goto(base+'/?lang=zh&from=Android&to=macOS&q=APKSIM');
  await page.locator('#cards .art').filter({hasText:'apksim'}).click();
  await dialog.waitFor({state:'visible'});
  assert.equal(await page.locator('#project-title').innerText(),'apksim');
  assert.match(await dialog.locator('.detail-facts').innerText(),/Android/);
  assert.match(await dialog.locator('.detail-scope').innerText(),/Apple 芯片 Mac/);
  assert.equal(await dialog.locator('#project-home').getAttribute('href'),'https://github.com/aglose/apksim');
  const logoRoutes='https://raw.githubusercontent.com/aglose/apksim/**/website/assets/logo.svg';
  await page.route(logoRoutes,r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><path d="M0 0h1v1H0z"/></svg>'}));
  for(const language of ['zh','en']){
   await page.goto(base+'/?lang='+language+'&project=apksim');
   await dialog.waitFor({state:'visible'});
   await page.waitForFunction(()=>document.querySelector('#project-mark img')?.naturalWidth>0);
   const projectLogo=dialog.locator('#project-mark img');
   assert.match(await projectLogo.getAttribute('src'),/^https:\/\/raw\.githubusercontent\.com\/aglose\/apksim\//);
   assert.equal(await projectLogo.getAttribute('referrerpolicy'),'no-referrer');
  }
  await page.unroute(logoRoutes);
  await page.goto(base+'/?lang=zh&project=apksim');
  await dialog.locator('#project-mark span.projectMark').waitFor();
  assert.equal(await dialog.locator('#project-mark span.projectMark').innerText(),'AP');
  const botw=JSON.stringify(['01007EF00011E000',null,'Nintendo Switch']);
  await page.goto(base+'/?lang=en&view=games&project=nxnative&game='+encodeURIComponent(botw));
  await dialog.waitFor({state:'visible'});
  const m1=dialog.locator('.compat-report').filter({hasText:'59.94 FPS'}).first();
  await m1.waitFor();
  assert.match(await m1.innerText(),/M1 Pro/);
  assert((await m1.getByRole('link').count())>=1);
  const m2=dialog.locator('.compat-report').filter({hasText:'93.3 FPS'}).first();
  await m2.waitFor();
  assert.match(await m2.innerText(),/M2 Max/);
  await page.goto(base+'/?lang=en&view=games&project=macnativegames&game='+encodeURIComponent(botw));
  await dialog.waitFor({state:'visible'});
  const mng=dialog.locator('.compat-report').filter({hasText:'39 FPS'}).first();
  await mng.waitFor();
  assert.match(await mng.innerText(),/M1 Pro/);
  assert.equal(await dialog.locator('.compat-report').filter({hasText:'59.94 FPS'}).count(),0);
  const m4=dialog.locator('.compat-report').filter({hasText:'95 FPS'}).first();
  await m4.waitFor(); assert.match(await m4.innerText(),/M4 Mac.*Interpolation not specified/s);
  await page.goto(base+'/?lang=en&view=games&project=nxnative&game='+encodeURIComponent(botw));
  const later=dialog.locator('.compat-report').filter({hasText:'59.94 FPS'}).first();
  await later.waitFor(); assert.match(await later.innerText(),/178-second capture average/);
  assert(await later.getByText('Retest of earlier report').isVisible());
  const earlier=dialog.locator('.compat-report').filter({hasText:'Historical report; see retest'}).first();
  await earlier.waitFor(); assert(!/59\.94 FPS/.test(await earlier.innerText()));
  assert.equal(await dialog.locator('.test-reading strong').getByText('120 FPS',{exact:true}).count(),0);
  for(const language of ['zh','en']){
   await page.goto(base+'/?lang='+language+'&from=PlayStation%20Portable&to=iOS%20%2F%20iPadOS');
   await page.locator('#cards .art').filter({hasText:'ppsspp'}).waitFor();
   assert.equal(await page.locator('#platforms button[aria-pressed="true"]').count(),1);
   assert.match(await page.locator('#machines button[aria-pressed="true"]').innerText(),/iOS \/ iPadOS/);
   await page.goto(base+'/?lang='+language+'&from=Nintendo%203DS&to=iOS%20%2F%20iPadOS');
   await page.locator('#cards .art').filter({hasText:'Folium'}).waitFor();
   assert.equal(await page.locator('#cards .art').filter({hasText:'RetroArch'}).count(),0);
   await source(language==='zh'?'经典冒险游戏引擎':'Classic adventure-game engines').click();
   assert.equal(new URL(page.url()).searchParams.get('to'),'iOS / iPadOS');
   await page.locator('#cards .art').filter({hasText:'scummvm'}).waitFor();
  }

  for(const language of ['zh','en']){
   await page.goto(base+'/?lang='+language+'&from=PlayStation%20Portable&to=iOS%20%2F%20iPadOS');
   await page.locator('#cards .art').filter({hasText:'ppsspp'}).waitFor();
   assert.equal(await page.locator('#platforms button[aria-pressed="true"]').count(),1);
   assert.match(await page.locator('#machines button[aria-pressed="true"]').innerText(),/iOS \/ iPadOS/);
   await page.goto(base+'/?lang='+language+'&from=Nintendo%203DS&to=iOS%20%2F%20iPadOS');
   await page.locator('#cards .art').filter({hasText:'Folium'}).waitFor();
   assert.equal(await page.locator('#cards .art').filter({hasText:'RetroArch'}).count(),0);
   await source(language==='zh'?'经典冒险游戏引擎':'Classic adventure-game engines').click();
   assert.equal(new URL(page.url()).searchParams.get('to'),'iOS / iPadOS');
   await page.locator('#cards .art').filter({hasText:'scummvm'}).waitFor();
  }
  assert.deepEqual(errors,[]);
  await page.goto(base+'/?'+new URLSearchParams({lang:'zh',view:'games',from:'PS4',to:'Android',q:'战神3'}));
  const gow=page.locator('#cards .compat-game').filter({hasText:'战神 III 重制版'});
  await gow.waitFor();assert.equal(await gow.count(),1);
  await gow.click();await dialog.waitFor({state:'visible'});
  const gowTabs=dialog.locator('.game-comparison .comparison-project');
  assert.equal(await gowTabs.count(),6);
  assert.ok(await dialog.getByRole('button',{name:'OlympusPort',exact:true}).isVisible());
  await dialog.locator('.detail-runtime').getByText(/不推定地区/).waitFor();
  assert(!/CUSA01623/.test(await dialog.locator('.detail-runtime').innerText()));
  await page.goto(base+'/?'+new URLSearchParams({lang:'en',from:'PS4',to:'Linux',project:'spartanport',game:JSON.stringify(['ps4:god-of-war-iii-remastered',null,'PS4'])}));
  await dialog.locator('.detail-runtime').getByText(/Experimental x86-64 AppImage/).waitFor();
  assert.match(await dialog.locator('#project-title').innerText(),/God of War III Remastered/);
  for(const to of ['Windows','Linux']){
   await page.goto(base+'/?'+new URLSearchParams({lang:'en',from:'PS4',to,project:'gow3rehooked',game:JSON.stringify(['ps4:god-of-war-iii-remastered',null,'PS4'])}));
   await dialog.locator('.detail-runtime').getByText(/Project-declared x86-64/).waitFor();
   assert.match(await dialog.locator('#project-title').innerText(),/God of War III Remastered/);
   assert.equal(await dialog.getByRole('button',{name:'GOW3rehooked',exact:true}).count(),1);
  }
  await page.goto(base+'/?'+new URLSearchParams({lang:'en',from:'PS4',to:'Windows',project:'uncharted_pc',game:JSON.stringify(['CUSA02343',null,'PS4'])}));
  await dialog.locator('.detail-runtime').getByText(/The author lists Drake/).waitFor();
  assert.match(await dialog.locator('#project-title').innerText(),/Nathan Drake Collection/);
  assert.equal(await dialog.getByRole('button',{name:'uncharted_pc',exact:true}).count(),1);
  // Stub CDN transfer, not the gallery/card/drawer wiring. Live raster links are verified separately.
  const ps4Cdn='https://image.api.playstation.com/**';
  await page.route(ps4Cdn,route=>route.fulfill({contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aRz0AAAAASUVORK5CYII=','base64')}));
  for(const lang of (width===1440?['en','zh']:['zh'])){
    await page.goto(base+'/?lang='+lang+'&view=games&from=PS4&to=Android&q='+encodeURIComponent(lang==='zh'?'战神3':'God of War III'));
    const remaster=page.locator('#cards .compat-game').filter({hasText:/God of War III Remastered|战神 III 重制版/});
    const cardIcon=remaster.locator('img.compat-game-artwork');
    await cardIcon.waitFor();
    assert.match(await cardIcon.getAttribute('src'),/^https:\/\/image\.api\.playstation\.com\//);
    await remaster.click();await dialog.waitFor({state:'visible'});
    const drawerIcon=dialog.locator('#project-mark img.compat-game-artwork');
    await drawerIcon.waitFor();
    assert.equal(await drawerIcon.getAttribute('src'),await cardIcon.getAttribute('src'));
  }
  await page.unroute(ps4Cdn);
  if(width!==320){
   const cn=width===390;
   const route='/?lang='+(cn?'zh':'en')+'&from=PS4&to=macOS';
   await page.goto(base+route+'&q=PS4+Native');
   await page.locator('#cards .art').filter({hasText:'ps4-native-mac'}).click();
   await dialog.getByRole('heading',{name:'ps4-native-mac',exact:true}).waitFor();
   await dialog.locator('.compat-game').filter({hasText:/Sonic Origins Plus|索尼克 起源 Plus/}).waitFor();
   await page.goto(base+route+'&view=games&q=CUSA03173');
   const bloodborne=page.locator('#cards .compat-game').filter({hasText:/Bloodborne: Game of the Year Edition|血源诅咒 年度版/});
   await bloodborne.waitFor();
   assert.equal(await bloodborne.count(),1);
   await bloodborne.click();
   await dialog.getByRole('button',{name:'ps4-native-mac',exact:true}).waitFor();
   await dialog.getByRole('button',{name:'PS4Recomp',exact:true}).waitFor();
   await page.goto(base+route+'&view=games&q=CUSA04529&game='+encodeURIComponent(JSON.stringify(['CUSA04529',null,'PS4']))+'&project=ps4-native');
   await dialog.locator('.compat-platform-row').getByText(cn?'适配中':'Work in progress',{exact:true}).waitFor();
  }
  if(width!==320){
   const lang=width===390?'zh':'en';
   await page.goto(base+'/?lang='+lang+'&from=PS3');
   await page.locator('#machines').getByRole('button',{name:/FreeBSD/}).click();
   assert.equal(new URL(page.url()).searchParams.get('to'),'FreeBSD');
   const rpc=page.locator('#cards article').filter({has:page.locator('.art').filter({hasText:'rpcs3'})});
   const stats=JSON.parse(await readFile(new URL('../../catalog.json',import.meta.url)));
   const stars=new Intl.NumberFormat(lang==='zh'?'zh-CN':'en').format(stats.activity.records.rpcs3.stars);
   assert.equal(await rpc.locator('.project-stars').innerText(),'★ '+stars);
   assert.equal(await rpc.locator('.project-updated').getAttribute('datetime'),stats.activity.records.rpcs3.lastCommit);
   await rpc.locator('.art').click();
   await dialog.getByRole('heading',{name:'rpcs3',exact:true}).waitFor();
   assert.match(await dialog.locator('.detail-scope').innerText(),/FreeBSD/);
  }
  // Discovery, exact device scope and share links in the real storefront.
  const english=base+'/?lang=en';
  if(width===1440){
   const catalogRequest='**/catalog.json?*';
   await page.route(catalogRequest,route=>route.fulfill({status:503}),{times:1});
   await page.goto(english);
   await page.getByRole('button',{name:'Retry catalog',exact:true}).click();
   await page.locator('#cards .art').first().waitFor();
   assert.equal(await page.locator('#cards .art').count(),24);
   await page.getByRole('button',{name:'Show 24 more projects',exact:true}).click();
   assert.equal(await page.locator('#cards .art').count(),48);
   assert(await page.locator('#cards .art').nth(24).evaluate(el=>el===document.activeElement));
   await page.goto(english+'&view=games&q=Crysis+3&host=macOS');
   await page.locator('#notice').getByText(/No game records/).waitFor();
   assert.equal(await page.locator('#cards .compat-game').count(),0);
   await page.locator('#host').selectOption('iPhone');
   await page.locator('#cards .compat-game').filter({hasText:'Crysis 3'}).waitFor();
   await page.goto(english+'&from=Xbox+360&to=iPhone');
   await page.locator('#platforms').getByRole('button',{name:/^PS3/}).click();
   assert(!new URL(page.url()).searchParams.has('to'));
   await page.locator('#platforms').getByRole('button',{name:/^Xbox 360/}).click();
   assert.equal(new URL(page.url()).searchParams.get('to'),'iPhone');
  }
  if(width!==1440){
   await page.goto(english+'&from=Atari+Lynx');
   await page.locator('#platforms [aria-pressed=true]').filter({hasText:'Atari Lynx'}).waitFor();
   assert(await page.locator('#platforms [aria-pressed=true]').evaluate(el=>{
     const a=el.getBoundingClientRect(),b=el.parentElement.getBoundingClientRect();return a.right>b.left&&a.left<b.right
   }));
  }
  if(width!==320){
   await page.goto(english+'&view=games&from=PS4&to=Android&q=CUSA04529');
   await page.locator('#notice').getByRole('button',{name:/^macOS · 1$/}).click();
   assert.equal(new URL(page.url()).searchParams.get('q'),'CUSA04529');
   assert.equal(new URL(page.url()).searchParams.get('to'),'macOS');
   const title=page.locator('#cards .compat-game').filter({hasText:/Uncharted 4/});
   assert.equal(await title.locator('.project-stars, .project-updated').count(),0);
   await title.click();assert(!(await title.innerText()).includes('CUSA04529'));
   await dialog.locator('.game-comparison').getByRole('heading',{name:'Work in progress',exact:true}).waitFor();
   await dialog.locator('.detail-id code').getByText('CUSA04529',{exact:true}).waitFor();
   await dialog.getByRole('button',{name:/^Compare all platforms/}).click();
   assert.equal(new URL(page.url()).searchParams.get('scope'),'all');
   await page.reload();
   await dialog.getByRole('button',{name:'Only show macOS records',exact:true}).waitFor();
   await page.context().grantPermissions(['clipboard-read','clipboard-write']);
   await dialog.locator('#detail-menu-btn').click();
   await dialog.getByRole('button',{name:'Copy link to this page',exact:true}).click();
   await dialog.locator('#copy-feedback').getByText('Link copied',{exact:true}).waitFor();
   const shared=new URL(await page.evaluate(()=>navigator.clipboard.readText()));
   assert.equal(shared.searchParams.get('scope'),'all');
   assert.equal(shared.searchParams.get('project'),'ps4-native');
   assert.equal(shared.searchParams.get('to'),'macOS');
   assert.equal(shared.searchParams.has('q'),false);
   await dialog.getByRole('button',{name:'Only show macOS records',exact:true}).click();
   assert.equal(new URL(page.url()).searchParams.has('scope'),false);
   await page.goto(english+'&from=PS4&to=macOS&project=ps4-native');
   await dialog.getByRole('searchbox',{name:'Search games or devices'}).fill('CUSA03173');
   await dialog.locator('.compat-game').filter({hasText:/Bloodborne/}).waitFor();
   assert.equal(await dialog.locator('.compat-game').count(),1);
  }
  if(width!==320){
   const lang=width===390?'zh':'en';
   for(const [from,to,project,title,scope] of [
    ['macOS','Linux on Arm64','xnulinux','xnulinux',/托管式 XNU|hosted XNU/],
    ['Linux arm64','Apple Silicon Macs','aurora-silicon','Aurora Silicon',/直接启动 ARM64 Linux|Boots ARM64 Linux directly/],
   ]){
    await page.goto(base+'/?'+new URLSearchParams({lang,from,to,project}));
    await dialog.getByRole('heading',{name:title,exact:true}).waitFor();
    assert.match(await dialog.innerText(),scope);
    const route=new URL(page.url()).searchParams;
    assert.equal(route.get('from'),from);
    assert.equal(route.get('to'),to);
    const expectedHost=project==='aurora-silicon'?'macOS':to;
    assert.equal(await page.locator('#machines [data-host][aria-pressed=true]').getAttribute('data-host'),expectedHost);
   }
  }
  if(width!==320){
   const lang=width===390?'zh':'en';
   for(const [from,to,project,title,scope] of [
    ['iOS apps (modern)','Android','idroid','iDroid',/ARM64/],
    ['iPadOS','Switch OLED','ipados-on-switch-oled','ios-on-switch-lmao',/不支持其他 Switch 机型|no other Switch model/],
   ]){
    await page.goto(base+'/?'+new URLSearchParams({lang,from,to,project}));
    await dialog.getByRole('heading',{name:title,exact:true}).waitFor();
    assert.match(await dialog.innerText(),scope);
    assert.equal(await page.locator('#platforms button[aria-pressed=true] .platform-name').innerText(),'iOS / iPadOS');
    assert.equal(await page.locator('#machines [data-host][aria-pressed=true]').getAttribute('data-host'),to);
   }
  }
  if(width!==320){
   const lang=width===390?'zh':'en';
   const records=JSON.parse(await readFile(new URL('../../catalog.json',import.meta.url))).activity.records;
   for(const [id,name] of [
    ['xnulinux','xnulinux'],['idroid','iDroid'],['ipados-switch-oled','ios-on-switch-lmao'],
    ['ps4-native-mac','ps4-native-mac'],['aurora-silicon','Aurora Silicon']
   ]){
    await page.goto(base+'/?'+new URLSearchParams({lang,q:name}));
    const card=page.locator('#cards article').filter({has:page.getByText(name,{exact:true})}).first();
    await card.waitFor();
    const record=records[id];
    if(!record){
     assert.equal(id,'aurora-silicon');
     assert.equal(await card.locator('.project-stars,.project-updated').count(),0);
     continue;
    }
    assert.equal(await card.locator('.project-stars').innerText(),'★ '+new Intl.NumberFormat(lang==='zh'?'zh-CN':'en').format(record.stars));
    assert.equal(await card.locator('.project-updated').getAttribute('datetime'),record.lastCommit);
    assert(await card.evaluate(el=>{
     const box=el.getBoundingClientRect();
     return ['.project-stars','.project-updated'].every(selector=>{
      const r=el.querySelector(selector).getBoundingClientRect();
      return r.width>0&&r.height>0&&r.left>=box.left&&r.right<=box.right&&r.bottom<=box.bottom;
     });
    }));
   }
  }
  // The public snapshot is separate from repository activity, including unknown coverage.
  if(width!==320){
   const lang=width===390?'zh':'en';
   const status=JSON.parse(await readFile(new URL('../../compat/coverage.json',import.meta.url)));
   for(const [project,id] of [['ps4-native','ps4-native-mac'],['wine','wine']]){
    await page.goto(base+'/?lang='+lang+'&project='+project);
    const collection=dialog.locator('.collection-status');
    const details=collection.locator('summary');
    await details.click();
    await collection.locator('time').last().waitFor();
    const times=await collection.locator('time').evaluateAll(nodes=>nodes.map(node=>node.dateTime));
    assert.deepEqual(times,[status.projects[id].lastAttemptAt,status.projects[id].lastSuccessAt,status.generatedAt].filter(Boolean));
    assert.equal(await collection.locator('a').getAttribute('href'),'./compat/coverage.json');
   }
  }
  await page.close();
  console.log(width+'px: catalog routes, title deep links and evidence');
 }
}finally{await browser?.close();server.close();}
