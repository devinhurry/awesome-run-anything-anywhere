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
 if(pathname!=='/'&&!/^\/(index\.html|catalog\.json|(?:compat|arcade)\/[\w./-]+)$/.test(pathname)){res.writeHead(404).end();return}
 try{const path=pathname==='/'?'index.html':pathname.slice(1);const body=await readFile(new URL('../../'+path,import.meta.url));res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'}).end(body)}catch{res.writeHead(404).end()}
});
server.listen(0,'127.0.0.1');await once(server,'listening');
let browser;
try{
 browser=await chromium.launch(process.env.RAA_BROWSER_CHANNEL?{channel:process.env.RAA_BROWSER_CHANNEL}:{});
 const base='http://127.0.0.1:'+server.address().port;
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  await page.goto(base+'/?lang=en');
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
  assert.deepEqual(errors,[]);
  await page.close();
  console.log(width+'px: macOS route, project drawer, exact Switch 2 game and evidence');
 }
}finally{await browser?.close();server.close();}
