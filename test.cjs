const assert=require('node:assert/strict');
const {sample,analyze,valid}=require('./model.js');
const expected=["$100.00","$200.00","$100.00","$100.00","$100.00"];
assert.ok(valid(sample));
assert.ok(!valid({}));
assert.ok(!valid(null));
const before=JSON.stringify(sample);
expected.forEach((metric,i)=>assert.equal(analyze(sample,i)[0],metric));
assert.equal(JSON.stringify(sample),before);
assert.equal(analyze(sample,3)[2].at(-1)[3],'Stale update');
assert.equal(analyze(sample,4)[2].at(-1)[3],'Already settled');
assert.ok(!valid([['a','b','completed',1.1,1]]));
console.log('Tests passed');

