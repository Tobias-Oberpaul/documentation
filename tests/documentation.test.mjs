import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { run } from '../resource-bound-documentation/scripts/documentation.mjs';

async function fixture(t, files = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'resource-bound-test-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const write = async (name, value) => {
    const target = path.join(root, name);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, value);
  };
  const name = path.basename(root);
  await write(`${name}-documentation.md`, `# ${name}\nDescribe the local fixture project.\n\nExplanation outside navigation.\n`);
  for (const [name, value] of Object.entries(files)) await write(name, value);
  return { root, write, folderDoc: `${name}-documentation.md` };
}

test('groups before the first dot, links local documents, and remains idempotent', async t => {
  const f = await fixture(t, {
    'sword.ts': 'export const damage = 1;',
    'sword.test.ts': 'test();',
    'sword-documentation.md': '# sword\nCalculate and check sword damage.\n\n- `sword.ts` calculates damage.\n- `sword.test.ts` checks its boundaries.\n',
    'effects/glow.ts': 'glow();',
    'effects/glow-documentation.md': '# glow\nProduce a glow effect.\n\n`glow.ts` renders hit feedback.\n',
    'effects/effects-documentation.md': '# effects\nRender visual hit feedback.\n'
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
  const text = await fs.readFile(path.join(f.root, f.folderDoc), 'utf8');
  assert.match(text, /sword-documentation\.md/);
  assert.match(text, /effects\/effects-documentation\.md/);
  assert.match(text, /Explanation outside navigation/);
  assert.equal((await run('index', f.root)).updated, 0);
});

test('finds a stable root index in a differently named checkout', async t => {
  const f = await fixture(t, {
    'package.json': JSON.stringify({ name: 'product-assistent' }),
    'product-assistent-documentation.md': '# product-assistent\nLink product requirements and implementation knowledge.\n',
    'src/src-documentation.md': '# src\nOwn the local implementation.\n'
  });
  await fs.unlink(path.join(f.root, f.folderDoc));
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
  const child = await fs.readFile(path.join(f.root, 'src/src-documentation.md'), 'utf8');
  assert.match(child, /\.\.\/product-assistent-documentation.md/);
});

test('a scoped npm distribution retains its root document in a renamed checkout', async t => {
  const f = await fixture(t);
  await fs.rename(path.join(f.root, f.folderDoc), path.join(f.root, 'stable-documentation.md'));
  await f.write('stable-documentation.md', '# stable\nDescribe the distribution project.\n');
  await f.write('package.json', JSON.stringify({name:'@example/assistant', documentationRoot:'stable'}));
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
});

test('missing or incomplete documents prevent every index write', async t => {
  const f = await fixture(t, { 'sword.ts': '', 'sword.test.ts': '' });
  const before = await fs.readFile(path.join(f.root, f.folderDoc), 'utf8');
  assert.match((await run('index', f.root)).errors.join('\n'), /sword-documentation.md: Documentation is missing/);
  assert.equal(await fs.readFile(path.join(f.root, f.folderDoc), 'utf8'), before);
  await f.write('sword-documentation.md', '# sword\nDescribe a sword.\n\n`sword.ts` calculates damage.\n');
  assert.match((await run('check', f.root)).errors.join('\n'), /sword.test.ts/);
});

test('navigation shows target roles and detects outdated summaries', async t => {
  const f = await fixture(t, {
    'sword.ts': '',
    'sword-documentation.md': '# sword\nCalculate damage for sword attacks.\n\n`sword.ts` resolves hits.\n\nDetails remain only in this group.\n',
    'effects/glow.ts': '',
    'effects/glow-documentation.md': '# glow\nRender hit feedback.\n\n`glow.ts` renders a glow effect.\n',
    'effects/effects-documentation.md': '# effects\nRender [hit feedback](glow.ts) from the event contract.\n'
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  const before = await fs.readFile(path.join(f.root, f.folderDoc), 'utf8');
  assert.match(before, /sword-documentation.md\) — Calculate damage for sword attacks/);
  assert.match(before, /effects-documentation.md\) — Render hit feedback from the event contract/);
  assert.doesNotMatch(before, /Details remain only/);
  assert.deepEqual((await run('check', f.root)).errors, []);
  await f.write('sword-documentation.md', '# sword\nCalculate hits for the preview and game.\n\n`sword.ts` resolves hits.\n');
  assert.match((await run('check', f.root)).errors.join('\n'), /Navigation is missing or outdated/);
  assert.equal(await fs.readFile(path.join(f.root, f.folderDoc), 'utf8'), before);
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
});

test('directory documentation includes its matching group and assets need directory documents only', async t => {
  const f = await fixture(t, {
    'weapons/weapons.ts': '',
    'weapons/weapons.test.ts': '',
    'weapons/weapons-documentation.md': '# weapons\nManage weapons.\n\n`weapons.ts` registers weapons.\n`weapons.test.ts` checks registration.\n',
    'assets/sword.recipe.json': '{}',
    'assets/sword.png': 'image',
    'assets/assets-documentation.md': '# assets\nStore weapon images and their recipes.\n\n`sword.recipe.json` describes image composition.\n`sword.png` shows the finished sword.\n'
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
});

test('skips agreed exclusions including dot directories', async t => {
  const f = await fixture(t, {
    'node_modules/vendor/index.js': '', 'out/result.js': '', 'dist/bundle.js': '',
    '.git/config': '', '.env': 'secret', '.hidden/file.ts': '',
    'package.json': '{}', 'tsconfig.json': '{}', 'tsconfig.build.json': '{}', 'vite.config.ts': ''
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
  await f.write('package-lock.json', '{}');
  assert.match((await run('check', f.root)).errors.join('\n'), /package-lock-documentation.md/);
});

test('renaming exposes orphaned group documents and stale links', async t => {
  const f = await fixture(t, {
    'bow.ts': '',
    'sword-documentation.md': '# sword\nDescribe the old sword.\n',
    'bow-documentation.md': '# bow\nDescribe the bow.\n\n`bow.ts` calculates arrow flight.\n\n[Old](sword.ts)\n'
  });
  const errors = (await run('check', f.root)).errors.join('\n');
  assert.match(errors, /Orphaned group documentation/);
  assert.match(errors, /Invalid local file link sword.ts/);
});

test('validates titles, immediate summaries, and markers before writing', async t => {
  const f = await fixture(t);
  await f.write(f.folderDoc, '# incorrect\n\n<!-- resource-bound:index:start -->\n');
  const errors = (await run('index', f.root)).errors.join('\n');
  assert.match(errors, /Title/);
  assert.match(errors, /line 2/);
  assert.match(errors, /index markers/);
});

test('reports deleted files within a surviving group', async t => {
  const f = await fixture(t, {
    'sword.ts': '',
    'sword-documentation.md': '# sword\nDescribe sword attacks.\n\n`sword.ts` calculates damage.\n- `sword.test.ts` checks damage boundaries.\n'
  });
  const result = await run('check', f.root);
  assert.match(result.errors.join('\n'), /Stale file entry.*sword.test.ts/);
});

test('detects new group files and missing asset explanations', async t => {
  const f = await fixture(t, {
    'sword.ts': '',
    'sword-documentation.md': '# sword\nDescribe the sword.\n\n`sword.ts` calculates damage.\n',
    'assets/assets-documentation.md': '# assets\nStore item images.\n',
    'assets/bow.png': ''
  });
  await f.write('sword.test.ts', '');
  const errors = (await run('check', f.root)).errors.join('\n');
  assert.match(errors, /sword.test.ts/);
  assert.match(errors, /bow.png/);
});

test('encodes special link characters and ignores fenced examples', async t => {
  const f = await fixture(t, {
    'bow (old).ts': '',
    'bow (old)-documentation.md': '# bow (old)\nDescribe the old bow.\n\n`bow (old).ts` preserves existing arrow flight.\n\n```md\n[Example](missing.ts)\n```\n'
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
  await f.write('bow (old)-documentation.md', '# bow (old)\nDescribe the old bow.\n\n`bow (old).ts` preserves arrow flight.\n\n[Invalid](../outside.ts)\n');
  assert.match((await run('check', f.root)).errors.join('\n'), /Link leaves the project/);
});
