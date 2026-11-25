'use client';
import EditorialCopy from './EditorialCopy';
import {useState,type ReactNode,type KeyboardEvent} from 'react';
import {conditionFlows,usualCaption,usualStepTitle,teachingMap,usualTeachingSteps,type FlowDefinition} from '../../content/flow-maps';
import FlowMap from './FlowMap';
import './condition-journey.css';

function Journey({articleId,children}:{articleId:string;children?:ReactNode}){
 const definition:FlowDefinition|undefined=conditionFlows[articleId];
 const steps=definition?.steps??usualTeachingSteps;
 const [index,setIndex]=useState(0),[usual,setUsual]=useState(false);
 const current=steps[index],map=teachingMap(articleId,usual);
 const go=(next:number)=>setIndex(Math.max(0,Math.min(steps.length-1,next)));
 const onKey=(event:KeyboardEvent<HTMLDivElement>)=>{if((event.target as HTMLElement).closest('input,textarea,select,summary'))return;if(event.key==='ArrowRight'){event.preventDefault();go(index+1);}else if(event.key==='ArrowLeft'){event.preventDefault();go(index-1);}else if(event.key==='Home'){event.preventDefault();go(0);}else if(event.key==='End'){event.preventDefault();go(steps.length-1);}};
 const usualText=usualCaption(definition,index);
 const selected=map.frames[index];const routes=map.edges.filter(e=>selected.includes(e.id));
 const name=(id:string)=>map.nodes.find(n=>n.id===id)?.fullLabel??map.nodes.find(n=>n.id===id)?.label??id;
 return <section className="condition-journey" aria-label={definition?'Interactive blood-flow diagram':'The usual blood-flow journey'} data-condition-story={articleId}>
  {definition&&<><div className="diagram-switch" role="group" aria-label="Compare the same region"><button type="button" aria-pressed={!usual} onClick={()=>{if(usual){setUsual(false);setIndex(0);}}}>With this condition</button><button type="button" aria-pressed={usual} onClick={()=>{if(!usual){setUsual(true);setIndex(0);}}}>Usual route</button></div><p className="comparison-note">{articleId==='single-ventricle'?'A comparison of pumping jobs; exact heart connections vary.':'The same region in both views.'} The usual view is a comparison, not a treatment result.</p></>}
  <div className="condition-journey-layout">
   <FlowMap articleId={articleId} step={index} mapOverride={map} footer={children}>
    <div className="condition-journey-caption" onKeyDown={onKey}>
     <div className="story-progress" role="group" aria-label="Story steps">{steps.map((s,i)=><button key={s.title} type="button" aria-label={'Step '+(i+1)+': '+(usual?usualStepTitle(articleId,i):s.title)} aria-current={index===i?'step':undefined} className={i<index?'completed':''} onClick={()=>go(i)}/>)}</div>
     <div aria-live="polite" aria-atomic="true"><p className="eyebrow">Step {index+1} of {steps.length}{usual?' · usual route':''}</p><h3>{usual?usualStepTitle(articleId,index):current.title}</h3><p><EditorialCopy text={(usual?usualText:current.text)??current.text} limit={2}/></p>{usual&&routes.length>0&&<p className="comparison-note">{routes.map(e=>name(e.from)+' → '+name(e.to)).join(' · ')}</p>}</div>
     <div className="condition-journey-controls"><button type="button" aria-disabled={index===0} onClick={()=>go(index-1)}>← Back</button><button type="button" className="condition-journey-next" aria-disabled={index===steps.length-1} onClick={()=>go(index+1)}>Next →</button><button className="condition-journey-reset" type="button" aria-disabled={index===0} onClick={()=>go(0)}>Start again</button></div>
    </div>
   </FlowMap>
  </div>
  <div className="condition-journey-print"><h3>Blood flow, step by step</h3><ol>{steps.map(s=><li key={s.title}><strong>{s.title}.</strong> {s.text}</li>)}</ol><p>{definition?.map.scope??map.scope}</p></div>
 </section>;
}
export default function ConditionJourneyView({articleId,children}:{articleId:string;children?:ReactNode}){if(articleId!=='usual'&&!conditionFlows[articleId])return null;return <Journey key={articleId} articleId={articleId}>{children}</Journey>;}
