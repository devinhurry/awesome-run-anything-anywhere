import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeFPS,evidenceMethod,normalizeHardware,normalizedGameEdition,evidenceHistory} from '../arcade/evidence.mjs';
import entries from '../arcade/primary-evidence.mjs';
test('FPS caps, impossible values, ranges and rendered/interpolated stay distinct',()=>{
 assert.equal(normalizeFPS({fps:120,fpsKind:'target'}),null);
 assert.equal(normalizeFPS({fps:'60'}),null);assert.equal(normalizeFPS({fps:-2}),null);
 assert.deepEqual(normalizeFPS({fpsMin:25,fpsMax:27,frameMode:'rendered-game'}),{mode:'rendered-game',metric:null,kind:'range',min:25,max:27});
 assert.equal(normalizeFPS({fps:120,frameMode:'interpolated-output'}).mode,'interpolated-output');
 assert.equal(normalizeFPS({fps:59.94,fpsMetric:'whole-run-average'}).mode,'unspecified-output');
});
test('methods are taxonomy, not automatic authenticity upgrades',()=>{
 assert.equal(evidenceMethod({fps:60},'individual'),'individual-self-report');assert.equal(evidenceMethod({fps:60},'upstream'),null);assert.equal(evidenceMethod({fps:120,fpsKind:'cap'},'individual'),'configuration');
});
test('documented exact hardware aliases without guessing M4 form factor',()=>{
 assert.equal(normalizeHardware('iPhone18,2','iOS 26.6.1').name,'iPhone 17 Pro Max');
 assert.deepEqual(normalizeHardware('Apple M4 Mac','Mac OS 27.0.1'),{name:'Apple M4 Mac',chip:'M4',os:{family:'macOS',version:'27.0.1'}});
 assert.equal(normalizeHardware('A Mac','not stated').chip,null);assert.equal(normalizeHardware('iPad','not stated').os,null);
});
test('BotW alias is constrained by exact title ID and console',()=>{
 const x={sourcePlatform:'Nintendo Switch',edition:'Nintendo Switch'};
 assert.equal(normalizedGameEdition(x,'01007EF00011E000'),null);
 assert.equal(normalizedGameEdition(x,'01007EF00011E800'),'Nintendo Switch');
 assert.equal(normalizedGameEdition({...x,sourcePlatform:'Nintendo Switch 2'},'01007EF00011E000'),'Nintendo Switch');
 assert.equal(normalizedGameEdition({...x,edition:'Deluxe'},'01007EF00011E000'),'Deluxe');
});
test('historical complaint and later run have two immutable source identities',()=>{
 const old=entries.find(x=>x.project==='nxnative').game.observations[0],before=evidenceHistory(old.source,old);
 assert.equal(before.state,'historical');assert.equal(normalizeFPS(old),null);
 const source={url:before.supersededBy};assert.equal(evidenceHistory(source).state,'retested');assert.equal(evidenceHistory(source).supersedes,old.source.url);
});
test('primary MNG evidence does not turn unknown interpolation into native FPS',()=>{
 const o=entries.find(x=>x.project==='macnativegames').game.observations[0];
 assert.equal(normalizeFPS(o).value,95);assert.equal(normalizeFPS(o).mode,'unspecified-output');assert.equal(o.testDate,null);assert.match(o.source.url,/737c3f2a345fce5345beec2d8ab363baf45a0f2e/);
});

test('59.94 is a 178-second capture average, not a full-run claim',()=>{
 const source={url:'https://github.com/seedds/nxnative/issues/71#issuecomment-6378048939'};
 assert.equal(normalizeFPS({fps:59.94,fpsMetric:'whole-run-average',source}).metric,'botw-178s-average');
});
