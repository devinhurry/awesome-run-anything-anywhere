export const profilesURL='https://s2arm.com/en/games';
export const runsURL='https://raw.githubusercontent.com/jhaizhou-ops/S2Arm/main/docs/%E5%90%8D%E5%8D%95_%E7%9C%9F%E6%9C%BA%E9%AA%8C%E8%AF%81.tsv';
const evidenceURL='https://github.com/jhaizhou-ops/S2Arm/blob/main/docs/名单_真机验证.tsv';
const hosts={macos:'macOS',ios:'iPhone',android:'Android',harmony:'HarmonyOS'};
const labels={iPhone:'iPhone',安卓:'Android',鸿蒙:'HarmonyOS'};
const jsonString='"(?:\\\\.|[^"\\\\])*"';
const record=new RegExp('slug:('+jsonString+'),title:('+jsonString+'),titleZh:('+jsonString+'),titleIds:\\$R\\[\\d+\\]=(\\[[^\\]]*\\]),console:('+jsonString+'),status:('+jsonString+'),platforms:\\$R\\[\\d+\\]=(\\[[^\\]]*\\])','g');

function profileRows(html){
 const rows=[];for(const m of html.matchAll(record)){
  const [slug,title,titleZh,ids,edition,status,platforms]=m.slice(1).map(s=>JSON.parse(s));
  if(!/^[a-z0-9][a-z0-9-]*$/.test(slug)||!['Switch','Switch 2'].includes(edition)||!ids.every(x=>/^[0-9A-F]{16}$/i.test(x)))throw Error('Unexpected S2Arm profile '+slug);
  rows.push({slug,title,titleZh,ids:ids.map(x=>x.toUpperCase()),edition,status,platforms:platforms.map(x=>{if(!hosts[x])throw Error('Unknown S2Arm host '+x);return hosts[x]})});
 }
 const declared=[...html.matchAll(/\bgameCount:(\d+)\b/g)].map(m=>Number(m[1]));
 if(!rows.length||!declared.includes(rows.length)||new Set(rows.map(x=>x.slug)).size!==rows.length)throw Error('S2Arm profile markup changed');
 return rows
}
function runRows(tsv){
 const rows=[];let header=false;
 for(const [i,line] of tsv.split(/\r?\n/).entries()){
  if(!line||line.startsWith('#'))continue;
  if(line==='程序号\t平台\t机型\t系统\tApp版本\t日期\t帧率\t判据'){header=true;continue}
  const [id,host,device,os,build,testDate,f,conditions,...extra]=line.split('\t');
  const fps=f==='-'?null:/^\d+(?:\.\d+)?$/.test(f)?Number(f):NaN;
  if(!header||extra.length||!labels[host]||!/^[0-9A-F]{16}$/.test(id)||!device||!conditions||!(/^\d{4}-\d{2}-\d{2}$/.test(testDate)||testDate==='-')||(fps!==null&&!Number.isFinite(fps)))throw Error('Unexpected S2Arm evidence row '+(i+1));
  rows.push({id,platform:labels[host],device,os:os==='-'?null:os,build:build==='-'?null:build,testDate:testDate==='-'?null:testDate,fps,fpsMetric:fps===null?null:host==='iPhone'?'whole-run-average':host==='鸿蒙'?'gameplay-median':null,conditions,source:{url:evidenceURL+'#L'+(i+1),scope:'individual'}});
 }
 if(!rows.length)throw Error('Missing S2Arm evidence TSV');
 return rows
}

// The S2Arm TSV records a program ID. This independent exact-ID profile identifies the title only, not S2Arm runtime compatibility.
const verifiedIdentity={"040074A01BF12000":{"title":"Donkey Kong Bananza","titleZh":"咚奇刚 蕉力全开","edition":"Switch 2","sourcePlatform":"Nintendo Switch 2","identitySource":"https://github.com/seedds/nxnative/blob/main/dm/games/040074A01BF12000/README.md"}};

export async function scrape({getText}){
 const [html,tsv]=await Promise.all([getText(profilesURL),getText(runsURL)]);
 const profiles=profileRows(html),runs=runRows(tsv),used=new Set(),out=[];
 for(const p of profiles){
  const matching=runs.filter(r=>p.ids.includes(r.id));
  const platforms=[...new Set([...p.platforms,...matching.map(r=>r.platform)])];
  for(const platform of (platforms.length?platforms:[null])){
   const observed=matching.filter(r=>r.platform===platform);
   for(const r of observed)used.add(r);
   out.push({title:p.title,titleZh:p.titleZh,edition:p.edition,sourceId:p.ids.join(','),sourcePlatform:'Nintendo '+p.edition,hostPlatform:platform,
    compatibility:observed.length?'observed-gameplay':p.status==='untested'?'untested':'declared',
    notes:'Upstream profile status: '+p.status+(observed.length?' · Reached gameplay in reported session; not a full-playthrough claim.':' · No directly matched device session on this platform.'),source:{url:profilesURL+'/'+p.slug,scope:'upstream'},
    observations:observed.map(({id,platform,...r})=>r)});
  }
 }
 for(const {id,platform,...r} of runs.filter(x=>!used.has(x))){
  const identity=verifiedIdentity[id];
  out.push({title:id,edition:null,sourcePlatform:null,...identity,sourceId:id,hostPlatform:platform,compatibility:'observed-gameplay',source:{url:r.source.url,scope:'upstream'},notes:identity?'Reached gameplay in the reported S2Arm session; not a full-playthrough claim.':'Official evidence lists program ID only; game/edition not independently identified.',observations:[r]});
 }
 return out
}
