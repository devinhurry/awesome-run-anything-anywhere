import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validate} from './scrape.mjs';
for(const project of ['nxnative','s2arm'])test(project+' published snapshot validates',()=>{
 const doc=JSON.parse(readFileSync(new URL('../../compat/'+project+'.json',import.meta.url)));
 assert.equal(doc.project,project);assert.equal(doc.version,1);
 validate(doc.games);
});

test('PS4 Native source records keep exact editions and restrict measured evidence',()=>{
 const doc=JSON.parse(readFileSync(new URL('../../compat/ps4-native-mac.json',import.meta.url)));
 assert.equal(doc.project,'ps4-native-mac');
 const rows=validate(doc.games);
 assert.equal(rows.length,4);
 const byId=Object.fromEntries(rows.map(row=>[row.sourceId,row]));
 assert.equal(byId.CUSA04529.compatibility,'upstream-in-progress');
 assert.equal(byId.CUSA04529.observations.length,0);
 assert.equal(byId.CUSA03173.observations.length,0);
 assert.match(byId.CUSA03173.notes,/0\.5\.0/);
 assert.equal(byId.CUSA30448.observations[0].fps,54.7);
 assert.match(byId.CUSA30448.observations[0].conditions,/Sonic 1 idle/);
 assert.equal(byId.CUSA00557.observations[0].fps,98.9);
 assert.match(byId.CUSA00557.observations[0].conditions,/Historical/);
 assert(rows.every(r=>r.sourcePlatform==='PS4'&&r.hostPlatform==='macOS'&&r.hostArchitecture==='arm64'));
});
