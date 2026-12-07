import React,{useMemo,useRef} from 'react';
import {useMdkReveal} from '@tobiasoberpaul/design-system/site-motion';
import {Home} from './home.jsx';
import {useCodeBlocks} from '@tobiasoberpaul/design-system/code-block';
import {ProductHeader} from '@tobiasoberpaul/design-system/product-header';
import {DocumentationToc} from '@tobiasoberpaul/design-system/documentation-toc';

function MarkdownContent({html,article}){
 const {content,controls}=useCodeBlocks(article,html);
 return <><article className="ds-prose" ref={article} dangerouslySetInnerHTML={content}/>{controls}</>;
}
export function App({html,sections=[],title,source}){
 const root=useRef(null),article=useRef(null),header=useRef(null);
 const tocSections=useMemo(()=>sections.map(({id,label})=>({id,title:label})),[sections]);
 const home=title==='Overview';
 useMdkReveal(root,{key:title,selector:':scope > article'});
 const navigation=[['Overview','./'],['Documentation','./documentation.html'],['Setup','./setup.html']];
 return <><a className="skip" href="#main">Skip to content</a>
  <ProductHeader headerRef={header} overlay={!home} className="top ds-website-header" navigationLabel="Product Assistant pages" brand={<a className="brand" href="./">Product Assistant</a>}
   navigation={navigation.map(([label,href])=><a key={label} href={href} aria-current={label===title?'page':undefined}>{label}</a>)}/>
  {home?<Home/>:<main id="main" className="documentation" data-ds-reader="" ref={root}><DocumentationToc sections={tocSections} root={root} article={article} header={header}/><MarkdownContent html={html} article={article}/></main>}
 </>;
}
