import {useMdkReveal} from '@tobiasoberpaul/design-system/site-motion';
import React,{useRef,useState} from 'react';
import {Button} from '@tobiasoberpaul/design-system/ui/button';
import {Card} from '@tobiasoberpaul/design-system/ui/card';
import {Badge} from '@tobiasoberpaul/design-system/ui/badge';

function Icon({kind='file',...props}){
 const paths={file:<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></>,folder:<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm0 0h18"/>,branch:<><circle cx="6" cy="5" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="19" r="3"/><path d="M6 8v8m12-7a8 8 0 0 1-8 8H9"/></>,arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,check:<path d="m5 12 4 4L19 6"/>,spark:<><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/></>,link:<><path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/></>};
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[kind]}</svg>;
}
const views=[
 {id:'requirements',label:'Requirements',question:'What should the product do?',path:'requirements/checkout.md',status:'active',tag:'REQ-CHECKOUT-01',title:'Checkout without an account',description:'Customers can complete a purchase without creating an account.',reason:'One requirement. A shared product direction.',kind:'file'},
 {id:'resources',label:'Resources',question:'Where should the change happen?',path:'src/checkout/checkout-documentation.md',status:'current',tag:'RESOURCE CONTEXT',title:'The context lives with the code',description:'checkout.ts owns guest checkout. The local guide explains its contract and links to the requirement.',reason:'Follow local navigation to the relevant files.',kind:'folder'},
 {id:'decisions',label:'Decisions',question:'Why was this approach chosen?',path:'src/checkout/checkout.decision-guest.md',status:'accepted',tag:'DECISION · GUEST CHECKOUT',title:'Keep account creation optional',description:'Guest checkout keeps an extra step out of the purchase flow. Creating an account can happen after the order.',reason:'The reasoning stays available to the next agent.',kind:'branch'},
];
function ContextPreview(){
 const [selected,setSelected]=useState(0),tabs=useRef([]),preview=useRef(null),view=views[selected];
 useMdkReveal(preview,{key:selected,initial:false,selector:'.pa-editor-bar,.pa-context-path,.pa-context-panel[aria-hidden=false],.pa-answer'});
 function navigate(event,index){
  const next=event.key==='ArrowRight'?(index+1)%views.length:event.key==='ArrowLeft'?(index+views.length-1)%views.length:event.key==='Home'?0:event.key==='End'?views.length-1:null;
  if(next===null)return;event.preventDefault();setSelected(next);tabs.current[next]?.focus();
 }
 return <figure className="pa-preview" aria-label="Explore the product context available to the next agent">
  <div className="pa-preview-grid" aria-hidden="true"/>
  <div ref={preview} className="pa-preview-content">
   <div className="pa-example-caption"><span className="pa-example-dot"/><span>Example project</span><span className="pa-example-name">atlas / checkout</span></div>
   <Card className="pa-change"><span className="pa-change-icon"><Icon kind="spark"/></span><div><span className="pa-label">A product change</span><p>Let customers check out as guests.</p></div></Card>
   <div className="pa-connection" aria-hidden="true"><span/><Icon kind="arrow"/></div>
   <div className="pa-files">
    <Card className="pa-paper pa-paper-back" aria-hidden="true"><span><Icon kind="folder"/>src / checkout</span><i/><i/><i/></Card>
    <Card className="pa-paper pa-paper-middle" aria-hidden="true"><span><Icon kind="file"/>Product knowledge</span><i/><i/><i/></Card>
    <Card className="pa-editor ds-preview-surface">
     <div className="pa-editor-bar"><Icon kind={view.kind}/><span>Project context</span><span className="pa-editor-branch"><Icon kind="branch"/>main</span></div>
     <div role="tablist" aria-label="Product context" className="pa-context-tabs">
      {views.map((item,index)=><Button key={item.id} ref={node=>tabs.current[index]=node} role="tab" id={'context-tab-'+item.id} aria-controls={'context-panel-'+item.id} aria-selected={selected===index} tabIndex={selected===index?0:-1} size="sm" variant={selected===index?'secondary':'ghost'} onClick={()=>setSelected(index)} onKeyDown={event=>navigate(event,index)}>{item.label}</Button>)}
     </div>
     <div className="pa-context-path" title={view.path}><Icon kind="file"/><span>{view.path}</span></div>
     <div className="pa-context-panels">{views.map((item,index)=>(
     <section key={item.id} aria-hidden={selected!==index} inert={selected!==index} role="tabpanel" id={'context-panel-'+item.id} aria-labelledby={'context-tab-'+item.id} tabIndex={selected===index?0:-1} className="pa-context-panel">
      <div className="pa-context-meta"><span className="pa-label">{item.tag}</span><Badge variant="outline">{item.status}</Badge></div>
      <h2>{item.title}</h2><p>{item.description}</p>
      {index===0&&<div className="pa-related"><span className="pa-label">IMPLEMENTED IN</span><Button variant="ghost" size="sm" onClick={()=>{setSelected(1);tabs.current[1]?.focus();}}><Icon kind="folder"/><code>src/checkout/</code><Icon kind="arrow"/></Button></div>}
      {index===1&&<div className="pa-resource-list"><span><Icon kind="file"/><code>checkout.ts</code><span>Implementation</span></span><span><Icon kind="link"/><code>REQ-CHECKOUT-01</code><span>Requirement</span></span></div>}
      {index===2&&<div className="pa-alternative"><span className="pa-label">ALTERNATIVE CONSIDERED</span><span>Require an account before payment</span></div>}
     </section>
     ))}</div>
     <div className="pa-context-bottom"><Icon kind="link"/><span>Requirements ↔ resources ↔ decisions</span></div>
    </Card>
   </div>
   <div className="pa-answer" aria-live="polite" aria-atomic="true"><span className="pa-answer-icon"><Icon kind="check"/></span><div><span className="pa-label">{view.question}</span><p>{view.reason}</p></div></div>
  </div>
  <figcaption className="pa-preview-caption">Explore the three kinds of context an agent can follow.</figcaption>
 </figure>;
}
export function Home(){
 const root=useRef(null);useMdkReveal(root);
 return <main ref={root} id="main" className="pa-home">
  <section className="pa-home-copy ds-hero-copy" aria-labelledby="home-title">
   <p className="ds-eyebrow">Product Assistant</p>
   <h1 id="home-title">Keep the why.<br/>Build what’s next.</h1>
   <p>Give every agent the context to move your product forward. Requirements, implementation knowledge, and decision rationale stay connected in your project.</p>
   <div className="ds-actions"><Button asChild><a href="./setup.html">Get started<Icon kind="arrow"/></a></Button><Button asChild variant="outline"><a href="./documentation.html">Read documentation</a></Button></div>
   <div className="ds-principles pa-home-principles">
    <div><h2>Clear direction</h2><p>Central requirements.</p></div>
    <div><h2>Local knowledge</h2><p>Context beside the code.</p></div>
    <div><h2>Lasting rationale</h2><p>Decisions you can follow.</p></div>
   </div>
   <div className="pa-compatibility"><span>Made for agent workflows</span><span>Codex <b>·</b> Claude Code <b>·</b> Kiro</span></div>
  </section>
  <section className="pa-home-visual" aria-label="How the Product Assistant connects project knowledge"><ContextPreview/></section>
 </main>;
}
