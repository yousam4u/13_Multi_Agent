const assert=require('node:assert/strict');const h=require('../highlight.js');
assert.deepEqual(h.toggle('가나다라',[],1,3),[[1,3]]);assert.deepEqual(h.toggle('가나다라',[[1,3]],1,3),[]);assert.deepEqual(h.remap('가나다라','앞가나다라',[[1,3]]),[[2,4]]);assert.deepEqual(h.runs('<문구>',[[1,3]]),[{text:'<',highlight:false},{text:'문구',highlight:true},{text:'>',highlight:false}]);
const {valid,checkResult}=require('../server.cjs');assert.throws(()=>valid({mode:'draft'}));assert.throws(()=>checkResult({lessons:[]},'draft'));
console.log('PASS highlight ranges, toggle, edit preservation; AI input/output rejection');
