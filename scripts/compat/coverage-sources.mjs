import {shadPS4Repository} from '../issue-evidence/shadps4.mjs';
import {documents as officialYAML} from './official-yaml.mjs';
// Only primary compatibility feeds/sections. Adding an ordinary project link is
// not an enrollment: review its scope and exact public source here first.
const github=(repo,ref,path,marker)=>({
 url:'https://raw.githubusercontent.com/'+repo+'/'+ref+'/'+path,
 source:'https://github.com/'+repo+'/blob/'+ref+'/'+path,marker
});
const readme=(repo,ref,marker)=>github(repo,ref,'README.md',marker);
const site=(url,marker)=>({url,source:url,marker});
const feed=(adapter,...documents)=>({kind:'structured',adapter,documents});
const refs=(...documents)=>({kind:'reference',documents});
const yamlFeed=id=>({...feed(id,{...officialYAML[id],marker:/^[A-Z0-9][A-Z0-9_-]+:\s*(?:#.*)?$/mi}),ratedSerialsOnly:true});
export const sources={
 nxnative:feed('nxnative',
  github('seedds/nxnative','main','dm/games/README.md',/^## Games\s*$/m),
  readme('seedds/nxnative','main',/passed Mac gameplay testing/i),
  github('seedds/nxnative','main','dm/games/0100F2C0115B6000/README.md',/Tears of the Kingdom/i)),
 s2arm:feed('s2arm',site('https://s2arm.com/en/games',/gameCount:\d+/),
  github('jhaizhou-ops/S2Arm','main','docs/%E5%90%8D%E5%8D%95_%E7%9C%9F%E6%9C%BA%E9%AA%8C%E8%AF%81.tsv',/程序号\t平台\t机型/)),
 nx2apple:feed('nx2apple',github('LNPANDY/NX2Apple','main','GAMES.md',/## Switch 2 games/i)),
 macnativegames:refs(github('ly05010419/MacNativeGames','main','docs/test-records.md',/Breath of the Wild/i)),
 agepad:refs(readme('chrissotraidis/agepad','v0.1.4',/skirmish/i)),
 goldenpad:refs(readme('chrissotraidis/goldenpad','main',/GoldenEye.*007/i)),
 'gow3-daedalus':refs(readme('erickmendes22/gow3_android_daedalus_fork','main',/God of War III|God of War 3/i)),
 'gow3-macos-arm64':refs(readme('xPXavierx/gow3-macos-arm64','macos-arm64',/CUSA01623/i)),
 halopad:refs(readme('chrissotraidis/projectreach','v0.3.18',/campaign/i)),
 'krun-gaming':refs(site('https://michaellocher.github.io/krun-gaming/',/What works[\s\S]*Banished/i)),
 nativeiosports:refs(
  readme('ibuhs/RivalsiOS','main',/fps/i),
  readme('ibuhs/CryiOS','main',/fps/i),
  readme('ibuhs/MVC3','main',/fps/i)),
 olympusport:refs(github('KaueSantosOFC/OlympusPort','main','docs/switch/PENDENCIAS.md',/Desempenho em cenas pesadas/i)),
 'olympus-gow3':refs(readme('MohinShaikh5689/god-of-war-3-ios','main',/Poseidon/i)),
 'ps4-native-mac':refs(github('manjarqo/ps4-native-mac','main','docs/performance-and-compatibility.md',/## Supported games on Mac/)),
 ps4recomp:refs(readme('wie-project/PS4Recomp','main',/## Compatibility Status/i)),
 spartanport:refs(readme('FelipePrado0/SpartanPort','main',/Linux AppImage \(Experimental\)|CUSA01623/i)),
 touchhle:refs(site('https://appdb.touchhle.org/',/touchHLE[\s\S]*(?:compatibility|app database)/i)),
 macapk:refs(github('kksimp/Mac.apk','main','COMPATIBILITY.md',/compatibility/i)),
 box64:refs(site('https://box86.org/app/',/Compatibility/i)),
 duckstation:yamlFeed('duckstation'),
 pcsx2:yamlFeed('pcsx2'),
 shadps4:refs(readme(shadPS4Repository,'main',/shadPS4 Game Compatibility/i)),
 rpcs3:refs(site('https://rpcs3.net/compatibility',/compatibility/i)),
 vita3k:refs(site('https://vita3k.org/compatibility.html',/compatibility/i)),
 sharpemu:refs(site('https://sharpemu.app/compatibility/',/compatibility/i)),
 ppsspp:refs(site('https://report.ppsspp.org/games',/compatibility/i)),
 scummvm:refs(site('https://www.scummvm.org/compatibility/',/compatibility/i)),
};
export const issueProjects={
 shadps4:shadPS4Repository,
 nxnative:'seedds/nxnative',s2arm:'jhaizhou-ops/S2Arm',nx2apple:'LNPANDY/NX2Apple',macnativegames:'ly05010419/MacNativeGames',
};
