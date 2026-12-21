export const raw='https://raw.githubusercontent.com/LNPANDY/NX2Apple/main/GAMES.md';
const source={url:'https://github.com/LNPANDY/NX2Apple/blob/main/GAMES.md#switch-2-games',scope:'upstream'};
const selected={
 '040074A01BF12000': {title:'Donkey Kong Bananza', hosts:['macOS','iPhone','iPad'], pattern:/Built and played through the launcher on a Mac, an iPhone and an iPad/i, compatibility:'Launcher gameplay tested'},
 '04007EF01F8AE000': {title:"Fire Emblem Fortune’s Weave",hosts:['iPhone'],pattern:/Verified on an iPhone 18 Pro Max at 60 fps \(v131072/i,compatibility:'Gameplay tested',build:'v131072',device:'iPhone 18 Pro Max'},
 '0400486024DEC000': {title:'The Legend of Zelda: Ocarina of Time',hosts:['macOS'],pattern:/played on a Mac from the start through the ending/i,compatibility:'Played through the ending on one fork build'},
};
export function parse(text){
 const table=text.split(/^## Switch 2 games\s*$/m)[1]?.split(/^## /m)[0]; 
 if(!table?.includes('| Game | Title ID | Upstream says | On this fork |'))throw Error('NX2Apple: official fork evidence table missing');
 const rows=[];
 for(const [sourceId,e] of Object.entries(selected)){
  const matches=table.split('\n').filter(l=>l.startsWith('|')&&l.includes('`'+sourceId+'`'));
  const columns=matches[0]?.split('|');
  if(matches.length!==1||columns.length!==6||columns[2].trim()!=='`'+sourceId+'`'||!e.pattern.test(columns[4]))throw Error('NX2Apple: reviewed fork evidence changed for '+sourceId);
  for(const hostPlatform of e.hosts)rows.push({sourceId,title:e.title,edition:null,sourcePlatform:'Nintendo Switch 2',hostPlatform,compatibility:e.compatibility,build:e.build??null,source,observations:e.device?[{device:e.device,fps:null,testDate:null,conditions:'On this fork; exact device stated. No FPS metric specified.',source}]:[]});
 }
 return rows;
}
export async function scrape({getText}){return parse(await getText(raw))}
