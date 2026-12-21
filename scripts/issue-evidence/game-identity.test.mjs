import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeIssueGames} from '../../arcade/games.mjs';
test('a reviewed Issue attaches to only the uniquely matched project and console alias',()=>{
 const same={sourcePlatform:'Nintendo Switch',sourceId:'01007EF00011E000'};
 const game={...same,edition:null};
 const exact={...same,edition:'Switch'};
 const switched={...same,sourcePlatform:'Nintendo Switch 2',edition:'Switch 2'};
 const reviewed=[{project:'s2arm',game}];
 assert.equal(mergeIssueGames([exact],reviewed,'s2arm')[1].edition,'Switch');
 assert.equal(mergeIssueGames([switched],reviewed,'s2arm')[1].edition,null);
 assert.equal(mergeIssueGames([exact,{...exact,edition:'Deluxe'}],reviewed,'s2arm')[2].edition,null);
 assert.equal(mergeIssueGames([exact],reviewed,'nxnative').length,1);
});
