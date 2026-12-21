import test from 'node:test';
import assert from 'node:assert/strict';
import {scrape} from './nxnative.mjs';
import {validate} from './scrape.mjs';
const source={url:'https://example.com',scope:'upstream'};
const row={title:'One',edition:null,sourcePlatform:'Switch',hostPlatform:'macOS',compatibility:'listed',source,observations:[]};
test('malformed or empty source fails closed',async()=>{
 await assert.rejects(scrape({getText:async()=>'<html>404</html>'}),/layout changed/);
 assert.throws(()=>validate([]),/no game rows/);
});
test('never accept a target or missing device as measured FPS',()=>{
 const obs={device:'M6 Mac mini',source,fps:60,testDate:null,metric:'target'};
 assert.throws(()=>validate([{...row,observations:[obs]}]),/FPS must be measured/);
 assert.throws(()=>validate([{...row,observations:[{...obs,device:'',metric:'mean'}]}]),/exact device/);
 assert.throws(()=>validate([{...row,observations:[{...obs,testDate:'2026-02-31',metric:'mean'}]}]),/invalid test date/);
 assert.doesNotThrow(()=>validate([{...row,observations:[{...obs,metric:'submitted-game-fps'}]}]));
});
