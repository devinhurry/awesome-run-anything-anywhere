export const shadPS4Repository='shadps4-compatibility/shadps4-game-compatibility';

const serialPattern=/^CUSA\d{5}$/i;
const versionPattern=/^v?(\d{1,3}\.\d{1,4}(?:\.\d{1,4}){0,2}(?:[-+][A-Za-z0-9.-]{1,28})?)$/i;
const systems={macos:'macOS',windows:'Windows',linux:'Linux'};
const os=value=>{
 const prefix=String(value??'').trim().match(/^(macOS|Windows|Linux)(?=\s|$)/i)?.[1]?.toLowerCase();
 return prefix?systems[prefix]:null;
};
const serial=value=>typeof value==='string'&&serialPattern.test(value)?value.toUpperCase():null;
const version=value=>String(value??'').trim().match(versionPattern)?.[1]??null;
const statuses=new Map([['nothing','nothing'],['boots','boots'],['menus','menus'],['ingame','ingame'],['in-game','ingame'],['in game','ingame'],['playable','playable']]);
const status=value=>statuses.get(String(value??'').trim().toLowerCase())??null;
function unique(values){const set=[...new Set(values.filter(Boolean))];return set.length===1?set[0]:null;}
function fields(body){
 const result=new Map();
 let header=null;
 for(const line of (body??'').split(/\r?\n/)){
  const heading=line.match(/^###\s+(.+?)\s*$/);
  if(heading){header=heading[1].toLowerCase();continue;}
  if(header&&line.trim()){const bucket=result.get(header)??[];bucket.push(line.trim());result.set(header,bucket);header=null;}
 }
 return (key)=>[...result].filter(([name])=>name===key||name.startsWith(key+' (')).flatMap(([,values])=>values);
}
const commentFields=(body,field)=>[...body.matchAll(new RegExp('^[ \\t]*(?:\\*\\*)?(?:'+field+')\\s*(?:\\*\\*)?:\\s*(?:\\*\\*)?([^\\r\\n]+)','gim'))]
 .map(match=>match[1].trim().replace(/\*\*$/,'').trim());

export function shadPS4Metadata(issue,comment){
 const fromForm=fields(issue.body);
 const titleSerial=serial(issue.title.match(/^\s*(CUSA\d{5})(?=\s|[-–—:]|$)/i)?.[1]);
 const formSerials=fromForm('game serial').map(serial).filter(Boolean);
 const sourceId=unique([titleSerial,...formSerials]);
 if(!sourceId)return null;
 const labels=Array.isArray(issue.labels)?issue.labels.map(l=>String(l?.name??l).toLowerCase()):[];
 const labelOS=unique(labels.filter(l=>l.startsWith('os-')).map(l=>os(l.slice(3))));
 const declaredOS=unique(fromForm('operating system').map(os));
 const trackerHost=declaredOS&&declaredOS===labelOS?declaredOS:null;
 const trackerStatus=unique(labels.filter(l=>l.startsWith('status-')).map(l=>status(l.slice(7))));
 if(!comment)return {sourceId,trackerHost,trackerStatus,host:trackerHost,
  projectBuild:unique(fromForm("used emulator's version").map(version)),
  gameVersion:unique(fromForm('game version').map(version)),
  reportedStatus:unique(fromForm('current status').map(status))};
 const body=comment.body??'';
 const commentSerials=commentFields(body,'game serial|game id|title id|cusa').map(serial).filter(Boolean);
 const commentOS=unique(commentFields(body,'operating system|os|platform').map(os));
 const namedBuilds=commentFields(body,'emulator|emulator version|shadps4(?: version)?')
  .map(value=>version(value.replace(/^shadps4\s+/i,''))).filter(Boolean);
 const commentBuild=unique(namedBuilds.length?namedBuilds:[...body.matchAll(/\bshadps4[ \t]+(v?\d+\.\d+\.\d+(?:[-+][\w.-]+)?)(?=\s|[),;.!?]|$)/gi)].map(m=>version(m[1])));
 const compatibleSerial=commentSerials.every(id=>id===sourceId);
 return {sourceId,trackerHost,trackerStatus,host:compatibleSerial&&commentOS===trackerHost?commentOS:null,
  projectBuild:commentBuild,
  gameVersion:unique(commentFields(body,'game version|game patch').map(version)),
  reportedStatus:unique(commentFields(body,'current status|compatibility status|compatibility assessment').map(value=>status(value.split(/[,.;]/,1)[0])))};
}

export function restoreShadPS4Metadata(raw){
 const sourceId=serial(raw?.sourceId);
 if(!sourceId)return null;
 const trackerHost=os(raw.trackerHost), host=os(raw.host);
 return {sourceId,trackerHost,trackerStatus:status(raw.trackerStatus),host:host===trackerHost?host:null,
  projectBuild:version(raw.projectBuild),gameVersion:version(raw.gameVersion),reportedStatus:status(raw.reportedStatus)};
}
