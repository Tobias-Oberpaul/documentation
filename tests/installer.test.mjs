import assert from 'node:assert/strict';
import {test} from 'node:test';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const cli=fileURLToPath(new URL('../cli/assistant.mjs',import.meta.url));
test('install and sync work across all hosts and protect local edits before writing',async t=>{
 const dir=await mkdtemp(join(tmpdir(),'product-assistant-install-'));t.after(()=>rm(dir,{recursive:true,force:true}));
 const run=(...args)=>spawnSync(process.execPath,[cli,...args],{cwd:dir,encoding:'utf8'});
 assert.equal(run('init').status,0);
 for(const host of ['.agents','.claude','.kiro'])assert.match(await readFile(join(dir,host,'skills/product-requirements/SKILL.md'),'utf8'),/name: product-requirements/);
 assert.equal(run('sync').status,0);
 const protectedPath=join(dir,'.kiro/skills/decision-records/SKILL.md');await writeFile(protectedPath,'Locally customized skill');
 const untouched=join(dir,'.agents/skills/product-requirements/SKILL.md');const before=await readFile(untouched);
 const result=run('sync');assert.equal(result.status,1);assert.match(result.stderr,/Locally modified/);
 assert.deepEqual(await readFile(untouched),before);assert.equal(await readFile(protectedPath,'utf8'),'Locally customized skill');
});
