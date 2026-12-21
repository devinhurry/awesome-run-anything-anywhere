import test from 'node:test';
import assert from 'node:assert/strict';
import {matchesSearch as match,searchQuery as q} from '../arcade/search.mjs';
test('normalizes width, accents, punctuation and unordered tokens',()=>{assert.ok(match(q('ＣＡＦＥ Switch：塞尔达'),['塞尔达 Café', 'Nintendo Switch']));assert.ok(!match(q('Zelda Switch 2'),['Zelda Switch 1']))});
test('copies an exact Title ID without matching another edition or a prose mention',()=>{assert.ok(match(q('１０'.replace('１０','０１')+'００７ＥＦ０００１１Ｅ０００'),['ignored'],['01007EF00011E000']));assert.ok(!match(q('01007ef00011e000'),['01007ef00011e000'],['01007EF00011E001']));assert.ok(!match(q('04007EF00011E000'),[],['01007EF00011E000']))});
