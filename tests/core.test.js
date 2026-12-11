import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../dist/core.js';
test('safe queue wrap and URL validation',()=>{assert.equal(c.nextIndex(2,3),0);assert.equal(c.nextIndex(0,0),-1);assert.equal(c.nextIndex(0,5,true,.9),4);assert.throws(()=>c.safeStream('javascript:alert(1)'));assert.match(c.safeStream('https://example.com/radio'),/^https:/)});

test('shuffle skips the current track and still reaches every other index',()=>{
 for(let i=0;i<4;i++){
   const indices=[0,.34,.67].map(random=>c.nextIndex(i,4,true,random));
   assert.ok(!indices.includes(i));
   assert.equal(new Set(indices).size,3);
 }
 assert.equal(c.nextIndex(0,1,true,0),0);
 assert.equal(c.nextIndex(-1,4),0);
 assert.throws(()=>c.nextIndex(0,4,true,1),RangeError);
});
