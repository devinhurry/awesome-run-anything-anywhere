import test from 'node:test';
import assert from 'node:assert/strict';
import {hydrateGameIcon} from '../arcade/games.mjs';
test('a pending art index does not hold up the node or replace it on arrival',async()=>{
 let resolve;const task=new Promise(r=>resolve=r);const row={titleId:'01007EF00011E000'},element={focused:true},calls=[];
 const returned=hydrateGameIcon(element,row,task,(...a)=>calls.push(a));assert.equal(returned,element);assert.deepEqual(calls,[]);resolve({a:1});await task;assert.deepEqual(calls,[[element,row,{a:1}]]);assert.ok(element.focused)
});
test('failed art leaves the fallback intact',async()=>{let invoked=false;const task=Promise.reject(Error('offline'));const el={textContent:'Zelda'};assert.equal(hydrateGameIcon(el,{},task,()=>{invoked=true}),el);await task.catch(()=>{});assert.equal(invoked,false);assert.equal(el.textContent,'Zelda')});
