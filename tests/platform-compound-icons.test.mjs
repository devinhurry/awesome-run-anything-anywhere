
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const app=fs.readFileSync(new URL('../arcade/app.js',import.meta.url),'utf8');
const el=(tag,cls,textContent)=>({tag,cls,className:cls,textContent,children:[],append(...v){this.children.push(...v)}});
const platformMark=vm.runInNewContext(app.match(/^function platformMark\([\s\S]+?^}/m)[0]+';platformMark',{el});
const logos=s=>Array.from(platformMark(s).children,x=>x.src?.split('/').at(-1)||x.textContent);
test('compound chips show each real platform mark and do not invent a DOS or OPPO logo',()=>{
 assert.deepEqual(logos('Windows / macOS / Android / Linux'),['windows.svg','apple.svg','android.svg','linux.svg']);
 assert.deepEqual(logos('DOS / Windows 3.x–9x'),['DOS','windows.svg']);
 assert.deepEqual(logos('Windows x86/x64'),['windows.svg']);
 assert.deepEqual(logos('Xbox / Xbox 360'),['xbox.svg']);
 assert.equal(platformMark('OPPO Pad Mini (OPD2515)').textContent,'OPPO');
 assert.equal(logos('iPhone / iPad').length,0);
 assert.equal(platformMark('所有可用平台').textContent,undefined);
 assert.equal(platformMark('All listed hosts').textContent,undefined);
});
