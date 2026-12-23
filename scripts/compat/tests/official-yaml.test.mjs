import test from 'node:test';
import assert from 'node:assert/strict';
import {documents,readOfficialYAML} from '../official-yaml.mjs';

const parse=(project,body)=>readOfficialYAML(project,{minimumRows:1,getText:async url=>{
 assert.equal(url,documents[project].url);return body;
}});

test('DuckStation scopes a documented rating and tested emulator build to an official source, not device or game release date',async()=>{
 const {games}=await parse('duckstation',`
SLPS-01204:
  name: "A title: # one"
  metadata: {releaseDate: 1998-03-01, publisher: Not copied}
  compatibility: {rating: NoIssues, versionTested: 0.1-1308-g622e50fa, comments: Not copied}
SLPS-01205:
  name: 日本語
  compatibility: {rating: GraphicalAudioIssues}
SLPS-01206:
  name: Unknown case
`);
 assert.deepEqual(games[0],{sourceId:'SLPS-01204',title:'A title: # one',edition:null,sourcePlatform:'PlayStation',hostPlatform:null,
  compatibility:'no-issues',build:'0.1-1308-g622e50fa',source:{scope:'upstream',url:documents.duckstation.source},observations:[]});
 assert.equal(games[1].compatibility,'playable-with-issues');
 assert.equal(games[2].compatibility,'unknown');
 assert.equal(games[2].build,null);
 assert.ok(!/Not copied|1998-03-01|fps/.test(JSON.stringify(games)));
});

test('PCSX2 keeps every publisher serial, documented grades, and absent grade separate',async()=>{
 const yaml=Array.from({length:7},(_,i)=>`SLUS-2000${i}: {name: Same title, compat: ${i}, region: NTSC-U}`).join('\n');
 const {games}=await parse('pcsx2',yaml+'\nsles-99997: {name: Same title}\n');
 assert.deepEqual(games.map(g=>g.compatibility),['unknown','nothing','intro','menu','in-game','playable','perfect','unknown']);
 assert.equal(games.at(-1).sourceId,'sles-99997');
 assert.ok(games.every(g=>g.hostPlatform===null&&g.build===null&&g.sourcePlatform==='PlayStation 2'&&g.observations.length===0));
 assert.ok(!JSON.stringify(games).includes('NTSC-U'));
});

test('rejects unsafe syntax, realistic shape failures and exact/case-equivalent duplicates',async()=>{
 const base='SLUS-20000: {name: Valid, compat: 5}\n';
 const bad=[
  '', '<html>error</html>', 'SLUS-20000: no mapping', 'SLUS-20000: {name: x, compat: 7}',
  'SLUS-20000: {name: x, compat: [5]}', 'SLUS-20000: {name: x, name: y, compat: 5}',
  'SLUS-20000: {name: x, compat: 0}',base+base,base+'slus-20000: {name: Different, compat: 5}',
  base+'---\n'+base,base+'SLUS-20001: &anchor {name: Fixture, compat: 5}',
  base+'SLUS-20001: {name: !!str Fixture, compat: 5}',base+'SLUS-20001: *nope',
  base+'SLUS-20001: {name: !!python/object/apply:os.system [blocked], compat: 5}',
  base+'SLUS-20001: {name: Deep, extra: '+'['.repeat(25)+'1'+']'.repeat(25)+'}',
  '尘'.repeat(2_666_667),
 ];
 for(const body of bad)await assert.rejects(parse('pcsx2',body),/(?:Invalid|rejected)/);
 await assert.rejects(parse('duckstation','SLPS-01204: {name: Example, compatibility: {rating: MadeUp}}'),/rejected/);
 await assert.rejects(readOfficialYAML('__proto__',{getText:()=>assert.fail('must not fetch')}),/Unknown/);
});

test('record cap fails the entire candidate',async()=>{
 const over=Array.from({length:30_001},(_,i)=>`AAAA-${String(i).padStart(5,'0')}: {name: Candidate, compat: 5}\n`).join('');
 await assert.rejects(parse('pcsx2',over),/rejected/);
});

test('allows a PCSX2 alias only in omitted settings, without resolving it as evidence',async()=>{
 const fixture=[
  'SCUS-97102:',
  '  name: Gran Turismo 3',
  '  compat: 5',
  '  gsHWFixes: &gran-turismo-3-gs-fixes',
  '    roundSprite: 1',
  'SCUS-97501:',
  '  name: Another release',
  '  compat: 4',
  '  gsHWFixes: *gran-turismo-3-gs-fixes',
 ].join('\n')+'\n';
 const {games}=await parse('pcsx2',fixture);
 assert.deepEqual(games.map(g=>g.compatibility),['playable','in-game']);
 assert.ok(!JSON.stringify(games).includes('roundSprite'));
 await assert.rejects(parse('pcsx2',fixture.replace('  compat: 4','  compat: *gran-turismo-3-gs-fixes')),/rejected/);
 await assert.rejects(parse('pcsx2',fixture.replace('  name: Gran Turismo 3','  name: &retained Gran Turismo 3')),/rejected/);
});

test('omits the exact upstream ambiguous unrated DuckStation serial but never chooses a winner if rated',async()=>{
 const known=[
  "SCEs-03880: {name: \"Disney's Lilo & Stitch - Hula Baluba!\"}",
  'SCES-03880: {name: "Disneys Lilo & Stitch - Hula Baluba!"}',
  'SLPS-01204: {name: Example, compatibility: {rating: NoIssues}}',
 ].join('\n');
 const {games}=await parse('duckstation',known);
 assert.deepEqual(games.map(g=>g.sourceId),['SLPS-01204']);
 await assert.rejects(parse('duckstation',known.replace('Baluba!"}','Baluba!", compatibility: {rating: NoIssues}}')),/rejected/);
});


test('cold production reads refuse a valid but incomplete YAML document',async()=>{
 await assert.rejects(readOfficialYAML('pcsx2',{getText:async()=>
  'SCUS-97102: {name: Gran Turismo 3, compat: 5}'}),/Incomplete official YAML candidate/);
});
