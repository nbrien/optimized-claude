import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from '../tools/summarize-log.mjs';

test('preserves original line references', () => {
  assert.deepEqual(summarize(['ok','ERROR broken','done'], 1).shown, [{line:2,text:'ERROR broken'}]);
});
test('counts omitted matching lines', () => {
  const r = summarize(['failure A','ok','failed B'],1);
  assert.equal(r.matched,2); assert.equal(r.omitted,1);
});
test('no matches gives a bounded sample, not a pass', () => {
  const r = summarize(['ok','ok'],1);
  assert.equal(r.mode,'sample'); assert.equal(r.omitted,1);
});
test('handles empty logs and long lines', () => {
  assert.equal(summarize([]).total,0);
  assert.equal(summarize(['error '+ 'x'.repeat(500)]).shown[0].text.length,400);
});
test('rejects invalid limits', () => {
  for(const value of [0,201,NaN,1.5]) assert.throws(()=>summarize([],value));
});
