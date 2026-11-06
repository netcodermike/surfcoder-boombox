import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../dist/core.js';
test('safe queue wrap and URL validation',()=>{assert.equal(c.nextIndex(2,3),0);assert.equal(c.nextIndex(0,0),-1);assert.equal(c.nextIndex(0,5,true,.9),4);assert.throws(()=>c.safeStream('javascript:alert(1)'));assert.match(c.safeStream('https://example.com/radio'),/^https:/)});
