import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {library,visibleCatalog} from '../arcade/catalog.mjs';
const published=JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url),'utf8'));
test('localized library IDs keep the canonical source ID across languages',()=>{
 const c=visibleCatalog(published);
 for(const lang of ['en','zh']){
   const authors=new Map(c.projects.map(p=>[p.id,p]));
   const {data}=library(c,lang);
   assert(data.every(row=>authors.has(row.sourceId)));
   const arm=data.find(row=>row.sourceId==='windows-on-arm-x86x64-emulation');
   assert(arm);assert.equal(arm.id,lang==='zh'?'windows-on-arm-x86x64-模拟':'windows-on-arm-x86x64-emulation');
 }
});
