import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {appleHosts,coverage,integrity} from '../scripts/apple-coverage.mjs';
import {hasGameProject,matchGameRoute} from '../arcade/games.mjs';
const get=x=>JSON.parse(read(new URL('../'+x,import.meta.url),'utf-8'));
const c=get('catalog.json'),s=get('compat/krun-gaming.json');
test('explicit aliases preserve device and architecture scope',()=>{
 assert.deepEqual(appleHosts('iOS/iPadOS').map(x=>x.host),['iPhone','iPad']);
 assert.deepEqual(appleHosts('iPhone18,2').map(x=>x.host),['iPhone']);
 assert.deepEqual(appleHosts('M1 Pro MacBook Pro'),[{host:'macOS',architecture:'arm64'}]);
 assert.deepEqual(appleHosts('macOS (Intel)'),[{host:'macOS',architecture:'x86_64'}]);
 assert.deepEqual(appleHosts('macOS'),[{host:'macOS',architecture:null}]);
});
test('catalog distinguishes routes from game observations and carries PC reports',()=>{
 assert(hasGameProject('krun-gaming')&&hasGameProject('macnativegames'));
 const [g]=s.games;assert.equal(g.observations[0].fps,60);assert.equal(g.observations[0].testDate,'2026-11-08');
 assert(matchGameRoute(g,'Windows x86/x64','macOS (Apple silicon)'));
 assert(!matchGameRoute(g,'Switch 1','macOS')&&!matchGameRoute(g,'Windows x86/x64','iPhone'));
 assert.equal(coverage(c,[s]).find(r=>r.origin==='Windows x86/x64'&&r.host==='macOS').observations,1);
 assert.equal(coverage(c,[s]).find(r=>r.origin==='Atari Lynx'&&r.host==='macOS').status,'route-without-device-report');
});
test('declared evidence and project routes validate offline',()=>{
 assert.deepEqual(integrity(c),[]);
 const copy=structuredClone(c),p=copy.projects.find(x=>x.id==='whisky');
 p.execution={kind:'remote',source:'https://example.com/'};
 p.repository=copy.projects.find(x=>x.id==='openemu').repository;
 copy.guests[0].groups[0].projects.push('does-not-exist');
 assert(integrity(copy).length>=4);
});
