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
  await write(`${name}-documentation.md`, `# ${name}\nErklärt den lokalen Testbereich.\n\nErklärung außerhalb des Wegweisers.\n`);
  for (const [name, value] of Object.entries(files)) await write(name, value);
  return { root, write, folderDoc: `${name}-documentation.md` };
}

test('gruppiert bis zum ersten Punkt, erzeugt lokale Links und ist idempotent', async t => {
  const f = await fixture(t, {
    'sword.ts': 'export const damage = 1;',
    'sword.test.ts': 'test();',
    'sword-documentation.md': '# sword\nBerechnet und prüft Schwertschaden.\n\n- `sword.ts` berechnet den Schaden.\n- `sword.test.ts` prüft seine Grenzen.\n',
    'effects/glow.ts': 'glow();',
    'effects/glow-documentation.md': '# glow\nErzeugt einen Leuchteffekt.\n\n`glow.ts` zeichnet die Trefferreaktion.\n',
    'effects/effects-documentation.md': '# effects\nEnthält visuelle Trefferreaktionen.\n'
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
  const text = await fs.readFile(path.join(f.root, f.folderDoc), 'utf8');
  assert.match(text, /sword-documentation\.md/);
  assert.match(text, /effects\/effects-documentation\.md/);
  assert.match(text, /Erklärung außerhalb des Wegweisers/);
  assert.equal((await run('index', f.root)).updated, 0);
});

test('fehlende und unvollständige Dokus verhindern alle Indexschreibvorgänge', async t => {
  const f = await fixture(t, { 'sword.ts': '', 'sword.test.ts': '' });
  const before = await fs.readFile(path.join(f.root, f.folderDoc), 'utf8');
  assert.match((await run('index', f.root)).errors.join('\n'), /sword-documentation.md: Dokumentation fehlt/);
  assert.equal(await fs.readFile(path.join(f.root, f.folderDoc), 'utf8'), before);
  await f.write('sword-documentation.md', '# sword\nErklärt ein Schwert.\n\n`sword.ts` berechnet Schaden.\n');
  assert.match((await run('check', f.root)).errors.join('\n'), /sword.test.ts/);
});

test('Wegweiser zeigen Zielrollen und erkennen veraltete Kurzbeschreibungen', async t => {
  const f = await fixture(t, {
    'sword.ts': '',
    'sword-documentation.md': '# sword\nBerechnet den Schaden für Schwertangriffe.\n\n`sword.ts` löst Treffer auf.\n\nDetails bleiben nur in dieser Gruppe.\n',
    'effects/glow.ts': '',
    'effects/glow-documentation.md': '# glow\nZeichnet Trefferreaktionen.\n\n`glow.ts` zeichnet einen Leuchteffekt.\n',
    'effects/effects-documentation.md': '# effects\nZeichnet [Trefferreaktionen](glow.ts) aus dem Ereignisvertrag.\n'
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  const before = await fs.readFile(path.join(f.root, f.folderDoc), 'utf8');
  assert.match(before, /sword-documentation.md\) — Berechnet den Schaden für Schwertangriffe/);
  assert.match(before, /effects-documentation.md\) — Zeichnet Trefferreaktionen aus dem Ereignisvertrag/);
  assert.doesNotMatch(before, /Details bleiben nur/);
  assert.deepEqual((await run('check', f.root)).errors, []);
  await f.write('sword-documentation.md', '# sword\nBerechnet Treffer für Vorschau und Spiel.\n\n`sword.ts` löst Treffer auf.\n');
  assert.match((await run('check', f.root)).errors.join('\n'), /Wegweiser fehlt oder ist veraltet/);
  assert.equal(await fs.readFile(path.join(f.root, f.folderDoc), 'utf8'), before);
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
});

test('Ordnerdoku übernimmt die gleichnamige Gruppe; assets braucht nur Ordnerdokus', async t => {
  const f = await fixture(t, {
    'weapons/weapons.ts': '',
    'weapons/weapons.test.ts': '',
    'weapons/weapons-documentation.md': '# weapons\nVerwaltet die Waffen.\n\n`weapons.ts` registriert Waffen.\n`weapons.test.ts` prüft die Registrierung.\n',
    'assets/sword.recipe.json': '{}',
    'assets/sword.png': 'image',
    'assets/assets-documentation.md': '# assets\nEnthält Waffenbilder und ihre Rezepte.\n\n`sword.recipe.json` beschreibt den Bildaufbau.\n`sword.png` zeigt das fertige Schwert.\n'
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
});

test('überspringt nur vereinbarte Ausnahmen, einschließlich Dotordnern', async t => {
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

test('Umbenennung meldet neue und verwaiste Gruppendoku, alte Links bleiben sichtbar', async t => {
  const f = await fixture(t, {
    'bow.ts': '',
    'sword-documentation.md': '# sword\nErklärt das alte Schwert.\n',
    'bow-documentation.md': '# bow\nErklärt den Bogen.\n\n`bow.ts` berechnet Pfeilflug.\n\n[Alt](sword.ts)\n'
  });
  const errors = (await run('check', f.root)).errors.join('\n');
  assert.match(errors, /Verwaiste Gruppendoku/);
  assert.match(errors, /Ungültiger lokaler Dateilink sword.ts/);
});

test('prüft Titel, direkte Kurzbeschreibung und Marker vor dem Schreiben', async t => {
  const f = await fixture(t);
  await f.write(f.folderDoc, '# falsch\n\n<!-- resource-bound:index:start -->\n');
  const errors = (await run('index', f.root)).errors.join('\n');
  assert.match(errors, /Titel/);
  assert.match(errors, /Zeile 2/);
  assert.match(errors, /Indexmarker/);
});

test('meldet gelöschte Dateien auch innerhalb einer weiterhin vorhandenen Gruppe', async t => {
  const f = await fixture(t, {
    'sword.ts': '',
    'sword-documentation.md': '# sword\nErklärt Schwertangriffe.\n\n`sword.ts` berechnet Schaden.\n- `sword.test.ts` prüft die Schadensgrenzen.\n'
  });
  const result = await run('check', f.root);
  assert.match(result.errors.join('\n'), /Veralteter Dateieintrag.*sword.test.ts/);
});

test('erkennt neue Dateien in bestehenden Gruppen und fehlende Assetbeschreibungen', async t => {
  const f = await fixture(t, {
    'sword.ts': '',
    'sword-documentation.md': '# sword\nErklärt das Schwert.\n\n`sword.ts` berechnet Schaden.\n',
    'assets/assets-documentation.md': '# assets\nEnthält Gegenstandsbilder.\n',
    'assets/bow.png': ''
  });
  await f.write('sword.test.ts', '');
  const errors = (await run('check', f.root)).errors.join('\n');
  assert.match(errors, /sword.test.ts/);
  assert.match(errors, /bow.png/);
});

test('kodiert Sonderzeichen in Dateilinks und ignoriert Beispiele in Codeblöcken', async t => {
  const f = await fixture(t, {
    'bow (old).ts': '',
    'bow (old)-documentation.md': '# bow (old)\nErklärt den alten Bogen.\n\n`bow (old).ts` bewahrt den bisherigen Pfeilflug.\n\n```md\n[Beispiel](missing.ts)\n```\n'
  });
  assert.deepEqual((await run('index', f.root)).errors, []);
  assert.deepEqual((await run('check', f.root)).errors, []);
  await f.write('bow (old)-documentation.md', '# bow (old)\nErklärt den alten Bogen.\n\n`bow (old).ts` bewahrt den Pfeilflug.\n\n[Ungültig](../outside.ts)\n');
  assert.match((await run('check', f.root)).errors.join('\n'), /Link verlässt das Projekt/);
});
