#!/usr/bin/env node
import {lstat,mkdir,readFile,readdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {dirname,join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';

const source=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const project=process.cwd();
const skills=['product-requirements','resource-bound-documentation','decision-records'];
const agents={codex:'.agents/skills',claude:'.claude/skills',kiro:'.kiro/skills'};
const [command,...args]=process.argv.slice(2);
const hash=body=>createHash('sha256').update(body).digest('hex');
async function optional(file){try{return await readFile(file);}catch(error){if(error.code==='ENOENT')return null;throw error;}}
async function rejectLinks(relative){let target=project;for(const part of relative.split('/')){target=join(target,part);try{if((await lstat(target)).isSymbolicLink())throw new Error('Refusing to overwrite a linked skill path: '+relative);}catch(error){if(error.code!=='ENOENT')throw error;}}}
async function files(dir,prefix=''){let result=[];for(const e of await readdir(dir,{withFileTypes:true})){const file=prefix+e.name;if(e.isSymbolicLink())throw new Error('Skill distributions must not contain symlinks.');if(e.isDirectory())result.push(...await files(join(dir,e.name),file+'/'));else result.push(file);}return result;}
async function install(){
 const targets=args.length?args:Object.keys(agents);
 if(targets.some(agent=>!agents[agent]))throw new Error('Choose codex, claude or kiro.');
 const statePath=join(project,'.product-assistant','installation.json');
 const prior=await optional(statePath);
 const state=prior?JSON.parse(prior.toString()):{files:{}};
 const queue=[];
 // Preflight every target before changing anything. Protect project-edited skill copies.
 for(const agent of new Set(targets))for(const skill of skills)for(const file of await files(join(source,skill))){
  const relative=agents[agent]+'/'+skill+'/'+file;
  await rejectLinks(relative);
  const target=join(project,relative),body=await readFile(join(source,skill,file));
  const current=await optional(target);
  if(current && hash(current)!==hash(body) && state.files[relative]!==hash(current))throw new Error('Locally modified or unmanaged skill file: '+relative+'. Preserve your changes before syncing.');
  queue.push({target,relative,body});
 }
 for(const {target,relative,body} of queue){await mkdir(dirname(target),{recursive:true});await writeFile(target,body);state.files[relative]=hash(body);}
 state.version=JSON.parse(await readFile(join(source,'package.json'),'utf8')).version;
 await mkdir(dirname(statePath),{recursive:true});await writeFile(statePath,JSON.stringify(state,null,2)+'\n');
 console.log('Skills installed for '+targets.join(', ')+'. Ask your agent to apply them and integrate the shared project policy. Existing project documentation and host instructions were preserved.');
}
try{
 if(command==='init'||command==='sync')await install();
 else if(command==='docs'&&['index','check'].includes(args[0])&&args.length===1){const {run}=await import('../resource-bound-documentation/scripts/documentation.mjs');const result=await run(args[0],project);if(result.errors.length){console.error(result.errors.join('\n'));process.exitCode=1;}else console.log('Documentation OK.');}
 else if(command==='docs'&&args[0]==='finish'&&args.length===1){const result=spawnSync(process.execPath,[join(source,'resource-bound-documentation/scripts/finish.mjs')],{cwd:project,stdio:'inherit'});if(result.error)throw result.error;process.exitCode=result.status??1;}
 else if(command==='--version')console.log(JSON.parse(await readFile(join(source,'package.json'),'utf8')).version);
 else if(!command||command==='--help')console.log('Product Assistant\n  product-assistant init [codex claude kiro]\n  product-assistant sync [codex claude kiro]\n  product-assistant docs index|check|finish\n\nPerformance is a separate experiment and is not installed or enabled by Documentation.');
 else throw new Error('Unknown command. Run product-assistant --help.');
}catch(error){console.error(error.message);process.exitCode=1;}
