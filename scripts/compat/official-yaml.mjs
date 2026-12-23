import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {validate} from './scrape.mjs';

export const documents = Object.freeze({
 duckstation: Object.freeze({
  url:'https://raw.githubusercontent.com/stenzek/duckstation/master/data/resources/gamedb.yaml',
  source:'https://github.com/stenzek/duckstation/blob/master/data/resources/gamedb.yaml',
  platform:'PlayStation',minimumRows:10_000,
 }),
 pcsx2: Object.freeze({
  url:'https://raw.githubusercontent.com/PCSX2/pcsx2/master/bin/resources/GameIndex.yaml',
  source:'https://github.com/PCSX2/pcsx2/blob/master/bin/resources/GameIndex.yaml',
  platform:'PlayStation 2',minimumRows:12_000,
 }),
});
const parser=fileURLToPath(new URL('./official-yaml.py', import.meta.url));
const inputLimit=8_000_000, outputLimit=8_000_000;

function parse(project, text){
 return new Promise((resolve,reject)=>{
  const child=spawn('python3',['-I',parser,project],{
   stdio:['pipe','pipe','pipe'], signal:AbortSignal.timeout(16000), killSignal:'SIGKILL',
  });
  const chunks=[];let size=0;
  child.on('error',reject);
  child.stderr.resume(); // Never echo source text from parser errors into logs.
  child.stdin.on('error',e=>{if(e.code!=='EPIPE')reject(e)});
  child.stdout.on('data',chunk=>{
   size+=chunk.length;
   if(size>outputLimit){child.kill('SIGKILL');reject(Error('Official YAML output exceeds limit'));return}
   chunks.push(chunk);
  });
  child.on('close',code=>{
   if(code!==0){reject(Error('Official YAML rejected or isolated PyYAML parser unavailable'));return}
   try{resolve(JSON.parse(Buffer.concat(chunks)))}catch(e){reject(e)}
  });
  child.stdin.end(text);
 });
}

// Candidate-only intake. The registered coverage reader owns all requests,
// cache validation, failure preservation, and review/publication policy.
export async function readOfficialYAML(project,{getText,minimumRows}){
 assert(Object.hasOwn(documents,project),'Unknown official YAML feed');
 const doc=documents[project];
 const text=await getText(doc.url);
 assert(typeof text==='string'&&text.length>0&&Buffer.byteLength(text)<=inputLimit,'Invalid or oversized official YAML payload');
 const rows=await parse(project,text);
 // Reject syntactically valid prefix/truncated downloads on a cold run.
 // Integration must also compare against the prior accepted row count.
 if(rows.length<(minimumRows??doc.minimumRows))throw Object.assign(Error('Incomplete official YAML candidate'),{code:'official-data-drop'});
 const games=rows.map(row=>({
  sourceId:row.serial,title:row.title,edition:null,sourcePlatform:doc.platform,hostPlatform:null,
  compatibility:row.compatibility,build:row.build,source:{scope:'upstream',url:doc.source},
  observations:[],
 }));
 return {version:1,project,games:validate(games)};
}
