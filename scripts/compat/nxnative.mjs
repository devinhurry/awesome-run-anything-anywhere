const repo='https://github.com/seedds/nxnative/blob/main/';
const raw='https://raw.githubusercontent.com/seedds/nxnative/main/';
const game='0100F2C0115B6000';
export async function scrape({getText}){
 const [index,home,profile]=await Promise.all(['dm/games/README.md','README.md','dm/games/'+game+'/README.md'].map(p=>getText(raw+p)));
 const start=index.split(/^## Games\s*$/m)[1]?.split(/^## /m)[0];
 if(!start?.includes('| Game | Title ID | Build | SDK | Engine | Graphics | Frame rate patch |'))throw Error('nxnative: profile index layout changed');
 const switch2=home.split('These Switch 2 games have passed Mac gameplay testing.')[1]?.split(/^## /m)[0];
 if(!switch2)throw Error('nxnative: Mac tested list missing');
 const verified=new Map([...switch2.matchAll(/^- \[.+?\]\(dm\/games\/([0-9A-F]{16})\/README\.md\)(?: — (.*))?$/gm)].map(m=>[m[1],m[2]||null]));
 if(!verified.size)throw Error('nxnative: empty Mac tested list');
 const result=[];
 for(const line of start.split('\n').filter(s=>s.startsWith('| ['))){
   const match=line.match(/^\| \[(.+)\]\(([0-9A-F]{16})\/README\.md\) \| `([0-9A-F]{16})` \| ([^|]+) \| [^|]+ \| [^|]+ \| [^|]+ \| (.+) \|$/);
   if(!match||match[2]!==match[3])throw Error('nxnative: invalid title ID mapping: '+line.slice(0,160));
   const [,title,id,,build,patch]=match, remark=verified.get(id);
   const scope=/Mac boot only/i.test(build)?'Mac boot only':/Mac opening verified/i.test(build)||/opening|intro|character setup/i.test(remark||'')?'Mac opening tested':/provisional Mac profile/i.test(build)?'Mac playtest (provisional)':verified.has(id)?'Mac gameplay tested':'Profile listed; see source for test scope';
   const frameRatePatch=patch==='—'?null:patch.replace(/<!--.*?-->\s*/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
   result.push({sourceId:id,title,edition:/Nintendo Switch 2 Edition/i.test(title)?'Nintendo Switch 2 Edition':null,sourcePlatform:/^04/.test(id)?'Nintendo Switch 2':'Nintendo Switch',hostPlatform:scope.startsWith('Mac')||id===game?'macOS':null,build,compatibility:scope,notes:remark??null,frameRatePatch,source:{url:repo+'dm/games/'+id+'/README.md',scope:'upstream'},observations:[]});
 }
 if(!result.length)throw Error('nxnative: empty profile list');
 const sample=result.find(r=>r.sourceId===game);
 if(!sample)throw Error('nxnative: benchmark profile missing');
 const evidence=profile.match(/On the (M6 Mac mini \(16 GB, macOS 27\.2\.1\)), Link stood on the warp pad outside (Sifumim Shrine)\. The game rendered the 3D scene at (1600×896), with a 60 fps cap, strict GPU synchronization and frame generation off\. The original nxnative clock ran at (59\.9) fps\. The updated game modules reached (60\.0) fps in both modes/);
 if(evidence){const [,device,scene,size,old,current]=evidence;for(const [mode,fps] of [['Original nxnative clock',old],['Updated game modules (both clock modes)',current]])sample.observations.push({device,fps:Number(fps),metric:'submitted-game-fps',testDate:null,conditions:mode+'; '+scene+' exterior warp pad; '+size+'; 60 fps cap; frame generation off; strict GPU sync; not physical scanout',source:{scope:'upstream',url:sample.source.url+'#frame-rate'}});}
 return result;
}
