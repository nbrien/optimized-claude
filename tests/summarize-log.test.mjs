import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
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

test('passing RSpec summaries do not crowd out failures or real errors', () => {
  const lines = [
    '12 examples, 0 failures',
    '1 example, 0 failures, 1 pending',
    '2 examples, 1 failure',
    'ERROR: retry exhausted after 0 failures were recorded',
  ];
  const result = summarize(lines, 2);
  assert.equal(result.matched, 2);
  assert.deepEqual(result.shown.map(item => item.line), [3, 4]);

  const clean = summarize(lines.slice(0, 2), 1);
  assert.equal(clean.mode, 'sample');
  assert.deepEqual(clean.shown, [{ line: 1, text: lines[0] }]);
});

test('the CLI retains a late error following 65 passing RSpec shards', () => {
  const dir = mkdtempSync(join(tmpdir(), 'summarize-log-'));
  try {
    const path = join(dir, 'rspec.log');
    writeFileSync(path, '12 examples, 0 failures\n'.repeat(65) + 'ERROR: database connection failed\n');
    const helper = fileURLToPath(new URL('../tools/summarize-log.mjs', import.meta.url));
    const output = execFileSync(process.execPath, [helper, path], { encoding: 'utf8' });
    assert.match(output, /^Lines: 66; matching lines: 1; showing: 1$/m);
    assert.match(output, /^66: ERROR: database connection failed$/m);
    assert.match(output, /Inspect the original exit status/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
