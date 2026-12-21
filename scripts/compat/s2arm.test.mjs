import test from 'node:test';
import assert from 'node:assert/strict';
import {profilesURL,runsURL,scrape} from './s2arm.mjs';
const documents=new Map([[profilesURL,"<script data-tsr-stream-part=\"\">throw new Error(\"must not execute\");;gameCount:2;[ {slug:\"breath-of-the-wild\",title:\"Breath of the Wild\",titleZh:\"旷野之息\",titleIds:$R[101]=[\"01007EF00011E000\"],console:\"Switch\",status:\"runtime\",platforms:$R[102]=[\"macos\",\"ios\"]},{slug:\"same-title-switch-2\",title:\"Breath of the Wild\",titleZh:\"旷野之息\",titleIds:$R[103]=[\"04007EF00011E000\"],console:\"Switch 2\",status:\"untested\",platforms:$R[104]=[]}]</script>"],[runsURL,"# 真机验证：只登记「在真机上进到游玩画面」的局（12-10 起；口径见 docs/兼容性清单.md 开头）。docs/兼容性清单.md 由 tools/compat_list.py 从本表生成，不手改。\n# 判据：那一局的截图里是游玩画面（人物在场景里 / 有血条或操作提示），只到标题、读档菜单、开场过场的不登记。各平台先用同一个场景判官判局末截图（done = 游玩画面），再人工看原图复核，判官和人工都认是游玩画面才收：只有对话 / 剧情选项 / 起名框 / 选主角菜单、或画面里没有 HUD 和操作提示的不收。同款同平台多局只留最近一局。帧率：iPhone 取那一局整局平均，鸿蒙取游玩段中位，「-」= 没记。\n程序号\t平台\t机型\t系统\tApp版本\t日期\t帧率\t判据\n01007EF00011E000\tiPhone\tiPhone18,2\t-\t0.7.3 开发版\t2026-12-07\t29.8\t截图：游玩画面\n01007E3006DDA000\t安卓\tvivo V2454A\t安卓 16\t开发版\t2026-12-08\t-\t截图：游玩画面\n01007E3006DDA000\t鸿蒙\tMateBook HPR-W72\tHarmonyOS\t开发版\t2026-12-07\t30.0\t截图：游玩画面"]]);
test('device scope and edition remain independent; unknown FPS and identity stay unknown',async()=>{
 const rows=await scrape({getText:async u=>documents.get(u)});
 assert.equal(rows.find(x=>x.hostPlatform==='iPhone').observations[0].fps,29.8);
 assert.equal(rows.find(x=>x.hostPlatform==='iPhone').observations[0].fpsMetric,'whole-run-average');
 assert.equal(rows.find(x=>x.hostPlatform==='macOS').compatibility,'declared');
 assert.equal(rows.find(x=>x.edition==='Switch 2').compatibility,'untested');
 assert.equal(rows.find(x=>x.hostPlatform==='Android').observations[0].fps,null);
 assert.equal(rows.find(x=>x.hostPlatform==='HarmonyOS').observations[0].fpsMetric,'gameplay-median');
});
test('source breakage fails instead of erasing results',async()=>{
 await assert.rejects(scrape({getText:async u=>u===profilesURL?'changed page':documents.get(u)}),/profile markup/);
});
test('independently sourced Bananza title identity does not extend S2Arm runtime evidence',async()=>{
 const rows=await scrape({getText:async u=>u===runsURL?documents.get(u)+'\n040074A01BF12000\tiPhone\tiPhone18,2\t-\t0.7.3 开发版\t2026-12-07\t18.3\t截图：游玩画面':documents.get(u)});
 const games=rows.filter(row=>row.sourceId==='040074A01BF12000');
 assert.equal(games.length,1);
 const [game]=games,[o]=game.observations;
 assert.deepEqual([game.title,game.sourcePlatform,game.hostPlatform,o.fps,o.testDate],[ 'Donkey Kong Bananza','Nintendo Switch 2','iPhone',18.3,'2026-12-07']);
 assert.equal(game.identitySource,'https://github.com/seedds/nxnative/blob/main/dm/games/040074A01BF12000/README.md');
 assert.equal(game.source.url,o.source.url);
 assert.match(o.source.url,/jhaizhou-ops\/S2Arm/);
});
