import test from 'node:test';
import assert from 'node:assert/strict';
import {parse} from './nx2apple.mjs';
const sample=`## Switch 2 games
| Game | Title ID | Upstream says | On this fork |
| Donkey Kong Bananza | \`040074A01BF12000\` | Mac, up to 120 fps | Built and played through the launcher on a Mac, an iPhone and an iPad |
| Fire Emblem | \`04007EF01F8AE000\` | Plays on the Mac | Verified on an iPhone 18 Pro Max at 60 fps (v131072) |
| Zelda | \`0400486024DEC000\` | opening on Mac | played on a Mac from the start through the ending |
| Pokémon | \`0400A3A01EE4C000\` | Plays on the Mac | Not tried |`;
test('reviewed fork evidence only; generic host names never become devices',()=>{
 const rows=parse(sample);
 assert.equal(rows.length,5);
 assert.deepEqual(rows.slice(0,3).map(x=>x.hostPlatform),['macOS','iPhone','iPad']);
 assert.equal(rows[3].observations[0].device,'iPhone 18 Pro Max');
 assert(rows.flatMap(r=>r.observations).every(o=>o.fps===null&&o.testDate===null));
 assert.throws(()=>parse(sample.replace('Built and played','Not tried')));
});
