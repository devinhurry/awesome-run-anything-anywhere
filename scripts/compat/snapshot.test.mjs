import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validate} from './scrape.mjs';
for(const project of ['nxnative','s2arm'])test(project+' published snapshot validates',()=>{
 const doc=JSON.parse(readFileSync(new URL('../../compat/'+project+'.json',import.meta.url)));
 assert.equal(doc.project,project);assert.equal(doc.version,1);
 validate(doc.games);
});
