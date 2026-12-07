import {marked} from 'marked';
import {themeInitializationScript} from '@tobiasoberpaul/design-system/theme';
import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
import {build} from 'esbuild';
import React from 'react';
import {renderToString} from 'react-dom/server';
const require=createRequire(import.meta.url);
const source='https://github.com/Tobias-Oberpaul/product-assistant';
await mkdir('dist/assets',{recursive:true});
await rm('dist/performance.html',{force:true});
await cp(require.resolve('@tobiasoberpaul/mdk/motion.css'),'dist/assets/motion.css');
await rm('dist/assets/copy.js',{force:true});
await cp(join(dirname(require.resolve('@tobiasoberpaul/design-system/package.json')),'styles'),'dist/assets/design-system',{recursive:true});
const compiled=await build({entryPoints:['website/app.jsx'],bundle:true,platform:'node',format:'cjs',external:['react','react/*','react-dom','react-dom/*'],jsx:'automatic',write:false});
const module={exports:{}};new Function('module','exports','require',compiled.outputFiles[0].text)(module,module.exports,require);
const {App}=module.exports;
await build({entryPoints:['website/client.jsx'],outfile:'dist/assets/react-site.js',bundle:true,format:'esm',jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'}});
for(const [file,out,title] of [[null,'index.html','Overview'],['DOCUMENTATION.md','documentation.html','Documentation'],['INSTALLATION.md','setup.html','Setup']]){
 let html=file?marked.parse(await readFile(file,'utf8')):'';
 html=html.replace(/href="(?!https?:|#|mailto:)([^"]+)"/g,(_,href)=>'href="'+({'INSTALLATION.md':'./setup.html','DOCUMENTATION.md':'./documentation.html'}[href]??source+'/blob/main/'+href)+'"');
 const sections=[];html=html.replace(/<h2>(.*?)<\/h2>/g,(_,label)=>{const end=sections.length?'</section>':'';const id='section-'+(sections.length+1);sections.push({id,label});return end+'<section id="'+id+'"><h2>'+label+'</h2>';});if(sections.length)html+='</section>';
 const data={html,sections,title,source};const state=JSON.stringify(data).replace(/</g,'\\u003c');
 const markup=renderToString(React.createElement(App,data));
 await writeFile('dist/'+out,'<!doctype html><html lang="en"><head><script>'+themeInitializationScript+'</script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Product Assistant keeps requirements, implementation knowledge and decisions useful for agents."><title>Product Assistant — '+title+'</title><link rel="stylesheet" href="assets/design-system/website.css"><link rel="stylesheet" href="assets/site.css"><link rel="stylesheet" href="assets/motion.css"></head><body><div id="root" class="ds-site-root">'+markup+'</div><script type="application/json" id="site-data">'+state+'</script><script type="module" src="assets/react-site.js"></script></body></html>');
}
await cp('website/site.css','dist/assets/site.css');await writeFile('dist/.nojekyll','');
console.log('Prerendered and hydrated React website built in dist/.');
