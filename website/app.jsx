import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {ProductHeader} from '@tobiasoberpaul/design-system/product-header';
import {Button} from '@tobiasoberpaul/design-system/ui/button';

function CopyButton({text}){
 const [label,setLabel]=useState('Copy');const timer=useRef();
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 async function copy(){try{await navigator.clipboard.writeText(text);setLabel('Copied');}catch{setLabel('Select and copy the command');}clearTimeout(timer.current);timer.current=setTimeout(()=>setLabel('Copy'),2000);}
 return <Button type="button" variant="outline" size="sm" onClick={copy}>{label}</Button>;
}
function MarkdownContent({html}){
 const article=useRef(null);const [hosts,setHosts]=useState([]);
 const content=useMemo(()=>({__html:html}),[html]);
 useEffect(()=>{
  const targets=[...article.current.querySelectorAll('pre code')].map(code=>{const host=document.createElement('span');host.className='copy-control';code.parentElement.prepend(host);return {host,text:code.textContent};});
  setHosts(targets);return()=>targets.forEach(({host})=>host.remove());
 },[html]);
 return <><article ref={article} dangerouslySetInnerHTML={content}/>{hosts.map(({host,text},index)=>createPortal(<CopyButton text={text}/>,host,String(index)))}</>;
}
export function App({html,sections,title,source}){
 const navigation=[['Overview','./'],['Setup','./setup.html'],['Performance','./performance.html']];
 return <><a className="skip" href="#main">Skip to content</a>
  <ProductHeader className="top ds-website-header" navigationLabel="Product Assistant pages" brand={<a className="brand" href="./">Product Assistant</a>}
   navigation={navigation.map(([label,href])=><a key={label} href={href} aria-current={label===title?'page':undefined}>{label}</a>)} actions={<a className="source-link" href={source}>GitHub</a>}/>
  <main id="main" className="product-reader"><aside aria-label="On this page">{sections.map(({id,label})=><a key={id} href={'#'+id}>{label}</a>)}</aside><MarkdownContent html={html}/></main>
 </>;
}
