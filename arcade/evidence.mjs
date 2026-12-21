// A normalized view of source-backed evidence, never a compatibility verdict.
const methods=new Set(['developer-benchmark','individual-self-report','configuration','report-without-number']);
const modes=new Set(['rendered-game','interpolated-output','displayed-output','unspecified-output']);
const positive=x=>typeof x==='number'&&Number.isFinite(x)&&x>0&&x<=1000;
export function normalizeFPS(o={}){
 const type=modes.has(o.frameMode)?o.frameMode:'unspecified-output';
 const metric=o.source?.url==='https://github.com/seedds/nxnative/issues/71#issuecomment-6378048939'&&o.fps===59.94?'botw-178s-average':o.fpsMetric??o.metric??null;
 const conditioned={mode:type,metric};
 if(o.fpsKind==='target'||o.fpsKind==='cap'||o.method==='configuration')return null;
 if(positive(o.fpsMin)&&positive(o.fpsMax)&&o.fpsMin<=o.fpsMax)return {...conditioned,kind:'range',min:o.fpsMin,max:o.fpsMax};
 if(positive(o.fps))return {...conditioned,kind:'point',value:o.fps};
 return null;
}
export function evidenceMethod(o={},scope){
 if(methods.has(o.method))return o.method;
 if(o.fpsKind==='target'||o.fpsKind==='cap')return 'configuration';
 if(!normalizeFPS(o))return 'report-without-number';
 return scope==='individual'?'individual-self-report':null;
}
export function normalizeHardware(device,os){
 const name=typeof device==='string'?device.normalize('NFKC').trim().replace(/\s+/g,' '):'';
 const key=name.toLowerCase();
 const exact={'iphone18,2':'iPhone 17 Pro Max','iphone17,2':'iPhone 16 Pro Max','iphone 13':'iPhone 13','iphone 14':'iPhone 14','iphone 17 pro max':'iPhone 17 Pro Max'};
 const known=exact[key];
 const chip=name.match(/\b(?:Apple )?(M[1-9](?: (?:Pro|Max|Ultra))?|A\d+[A-Z]?(?: Pro)?)\b/i)?.[1]??null;
 const operating=typeof os==='string'?os.normalize('NFKC').trim().replace(/^Mac OS\b/i,'macOS').match(/^(macOS|iOS|iPadOS)\s+(\d+(?:\.\d+){0,3})(?:\b|$)/i):null;
 return {name:known||name||null,chip,os:operating?{family:({macos:'macOS',ios:'iOS',ipados:'iPadOS'})[operating[1].toLowerCase()],version:operating[2]}:null};
}
// Existing published S2Arm / nxnative / MacNativeGames base BotW profiles use
// raw 'Switch' and null labels for the same exact program ID and console.
// No version/update IDs, other releases or guesses by name enter this map.
const editionAliases=new Map([
 ['Nintendo Switch:01007EF00011E000',new Set(['Switch','Nintendo Switch'])],
]);
export function normalizedGameEdition(row,id){
 const raw=row.edition??null;
 return raw!==null&&editionAliases.get(row.sourcePlatform+':'+id)?.has(raw)?null:raw;
}
export function evidenceHistory(source, observation){
 if(source?.url==='https://github.com/seedds/nxnative/issues/71#issuecomment-6378048939')
   return {state:'retested',supersedes:'https://github.com/seedds/nxnative/issues/71',note:'Same reporter and M1 Pro; follow-up reports the original running slowdown resolved on the newer build.'};
 if(source?.url==='https://github.com/seedds/nxnative/issues/71')
   return {state:'historical',supersededBy:'https://github.com/seedds/nxnative/issues/71#issuecomment-6378048939'};
 return observation?.history??null;
}
