
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {projectMark,linkedProjectIcon} from '../arcade/project-mark.mjs';

const catalog=JSON.parse(fs.readFileSync(new URL('../catalog.json',import.meta.url),'utf8'));
test('pinned project icons are attributed to their own upstream repository',()=>{
 const links=catalog.projects.filter(p=>p.icon);
 assert(links.length>=12);
 for(const p of links){
   const url=linkedProjectIcon(p.icon.url);assert(url,p.id);
   const root=new URL(url).pathname.split('/').slice(1,3).join('/');
   assert(p.en.paragraphs.join(' ').includes('https://github.com/'+root),p.id);
   const [owner,repo,rev,...asset]=new URL(url).pathname.split('/').slice(1);
   assert.equal(p.icon.source,'https://github.com/'+owner+'/'+repo+'/blob/'+rev+'/'+asset.join('/'));
 }
 assert.equal(linkedProjectIcon('https://raw.githubusercontent.com.example.org/anything'),null);
 assert.equal(linkedProjectIcon('https://raw.githubusercontent.com/user/repo/main/logo.svg'),null);
});
test('remote project mark loads lazily and falls back to the same title initials on error',()=>{
 const prev=globalThis.document;
 globalThis.document={createElement:tag=>({tag,setAttribute(){},addEventListener(k,f){this[k]=f},replaceWith(replacement){this.replacement=replacement}})};
 try{
   const icon=catalog.projects.find(x=>x.id==='apksim').icon.url;
   const mark=projectMark('apksim','apksim',icon);assert.equal(mark.tag,'img');
   assert.equal(mark.src,icon);assert.equal(mark.referrerPolicy,'no-referrer');
   assert.equal(mark.loading,'lazy');mark.error();
   assert.equal(mark.replacement.tag,'span');assert.equal(mark.replacement.textContent,'AP');
   assert.equal(projectMark('wine','Wine').tag,'span');
   assert.equal(projectMark('dolphin','Dolphin').tag,'img');
 }finally{globalThis.document=prev}
});
