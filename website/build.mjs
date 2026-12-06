import {marked} from 'marked';
import {readFile,writeFile,mkdir,cp} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
const require=createRequire(import.meta.url);
const source='https://github.com/Tobias-Oberpaul/product-assistant';
await mkdir('dist/assets',{recursive:true});
await cp(join(dirname(require.resolve('@tobiasoberpaul/design-system/package.json')),'styles'),'dist/assets/design-system',{recursive:true});
const navigation=[['Overview','./'],['Setup','./setup.html'],['Performance','./performance.html']];
for(const [file,out,title] of [['README.md','index.html','Overview'],['INSTALLATION.md','setup.html','Setup'],['PERFORMANCE.md','performance.html','Performance']]){
 let body=marked.parse(await readFile(file,'utf8'));
 body=body.replace(/href="(?!https?:|#|mailto:)([^"]+)"/g,(_,href)=>'href="'+source+'/blob/main/'+href+'"');
 let heading=0;const sections=[];
 body=body.replace(/<h2>(.*?)<\/h2>/g,(_,label)=>{const id='section-'+(++heading);sections.push('<a href="#'+id+'">'+label+'</a>');return '<h2 id="'+id+'">'+label+'</h2>';});
 await writeFile('dist/'+out,'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Product Assistant keeps requirements, implementation knowledge and decisions useful for agents. Optional performance tracking makes effort visible."><title>Product Assistant — '+title+'</title><link rel="stylesheet" href="assets/design-system/website.css"><link rel="stylesheet" href="assets/site.css"></head><body><a class="skip" href="#main">Skip to content</a><header class="top"><div class="top-inner wrap"><a class="brand" href="./">Product Assistant</a><nav aria-label="Product Assistant pages">'+navigation.map(([label,href])=>'<a href="'+href+'"'+(title===label?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav><a class="source-link" href="'+source+'">GitHub</a></div></header><main id="main" class="product-reader"><aside aria-label="On this page">'+sections.join('')+'</aside><article>'+body+'</article></main><script src="assets/copy.js" defer></script></body></html>');
}
await cp('website/site.css','dist/assets/site.css');await cp('website/copy.js','dist/assets/copy.js');await writeFile('dist/.nojekyll','');
console.log('Product Assistant website built in dist/.');
