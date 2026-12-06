import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { test } from 'node:test';
import { finish } from '../resource-bound-documentation/scripts/finish.mjs';

const exec = promisify(execFile);
const cli = fileURLToPath(new URL('../resource-bound-documentation/scripts/finish.mjs', import.meta.url));

async function fixture(t, failing = '') {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'docs-finish-test-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.writeFile(path.join(root, 'record.cjs'), `
    require('node:fs').appendFileSync('calls.txt', process.argv[2] + '\\n');
    if (process.argv[2] === ${JSON.stringify(failing)}) {
      console.error('missing-documentation.md: Documentation is missing.');
      for (let i = 0; i < 50; i++) console.error('additional diagnostic '.repeat(20));
      process.exit(1);
    }
    console.log('verbose success output');
  `);
  await fs.writeFile(path.join(root, 'package.json'), JSON.stringify({ scripts: {
    'docs:index': 'node record.cjs index', 'docs:check': 'node record.cjs check'
  } }));
  return { root, calls: () => fs.readFile(path.join(root, 'calls.txt'), 'utf8') };
}

test('runs both real npm commands in order and returns only the outcome', async t => {
  const f = await fixture(t);
  assert.deepEqual(await finish(f.root), { ok: true });
  assert.equal(await f.calls(), 'index\ncheck\n');
});

test('stops before checking on index failure and bounds diagnostics', async t => {
  const f = await fixture(t, 'index');
  const result = await finish(f.root);
  assert.equal(result.ok, false);
  assert.match(result.error, /docs:index failed/);
  assert.match(result.error, /missing-documentation.md/);
  assert.ok(result.error.length <= 2040);
  assert.equal(await f.calls(), 'index\n');
});

test('reports checking failure through the CLI exit code', async t => {
  const f = await fixture(t, 'check');
  await assert.rejects(exec(process.execPath, [cli, f.root], { windowsHide: true }), error => {
    assert.equal(error.code, 1);
    assert.match(error.stderr, /docs:check failed/);
    assert.equal(error.stdout, '');
    return true;
  });
  assert.equal(await f.calls(), 'index\ncheck\n');
});

test('CLI success omits individual check output', async t => {
  const f = await fixture(t);
  const result = await exec(process.execPath, [cli, f.root], { windowsHide: true });
  assert.equal(result.stdout.trim(), 'Documentation OK.');
  assert.equal(result.stderr, '');
});
