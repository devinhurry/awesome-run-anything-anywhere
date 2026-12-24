import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {library,projectName,slug} from '../arcade/catalog.mjs';
const catalog=JSON.parse(readFileSync(new URL('../catalog.json',import.meta.url)));
test('official GitHub names are exact and bilingual without changing old deep links',()=>{
 for(const p of catalog.projects)for(const lang of ['en','zh']){
  if(p.githubRepo)assert.match(p.githubRepo,/^[\w.-]+\/[\w.-]+$/);
  const expected=p.githubRepo?.split('/')[1]??p[lang].name;
  assert.equal(projectName(p,lang),expected);
 }
 for(const lang of ['en','zh']){
  const data=library(catalog,lang).data;
  for(const p of catalog.projects)assert.equal(data.find(row=>row.sourceId===p.id).id,slug(p[lang].name));
  assert.equal(data.find(p=>p.sourceId==='olympusport').name,'OlympusPort');
  assert.equal(data.find(p=>p.sourceId==='gow3-macos-arm64').name,'gow3-macos-arm64');
  assert.equal(data.find(p=>p.sourceId==='sts2-ios').name,'sts2-ios');
 }
 const aurora=catalog.projects.find(p=>p.id==='aurora-silicon');
 assert.equal(aurora.githubRepo,undefined);
});
