'use client';
import {useEffect,useId,useRef,useState,type ReactNode} from 'react';
import {flowFrame,flowMaps,oxygenKey,type FlowMap as MapData,type FlowFeature} from '../../content/flow-maps';
import FlowValveSymbol from './ValveSymbol';
import './flow-map.css';

const phases=[0,-2.1].map(offset=>(node:SVGElement|null)=>{
 const animation=node as SVGAnimationElement|null;
 if(animation&&typeof animation.beginElementAt==='function')animation.beginElementAt(offset);
});
const splitLabel=(label:string)=>{const words=label.split(' ');if(label.length<=6||words.length<2)return [label];let cut=1;for(let i=2;i<words.length;i++)if(Math.abs(words.slice(0,i).join(' ').length-words.slice(i).join(' ').length)<Math.abs(words.slice(0,cut).join(' ').length-words.slice(cut).join(' ').length))cut=i;return [words.slice(0,cut).join(' '),words.slice(cut).join(' ')];};
function Feature({feature,active}:{feature:FlowFeature;active:boolean}){return <g className={'flow-feature feature-'+(feature.kind??'wall')+(active?' is-focused':'')} data-feature={feature.id}>{feature.rect&&<rect x={feature.rect[0]} y={feature.rect[1]} width={feature.rect[2]} height={feature.rect[3]} rx="22" fill={feature.fill??'none'}/>} {feature.path&&<path d={feature.path} fill={feature.fill??'none'} strokeDasharray={feature.dashed?'6 5':undefined}/>}</g>;}

export default function FlowMap({articleId,step=0,overview=false,children,footer,mapOverride,childFriendly=false,startPaused=false,heading,headerControls,subtitle}:{articleId:string;step?:number;overview?:boolean;children?:ReactNode;footer?:ReactNode;mapOverride?:MapData;childFriendly?:boolean;startPaused?:boolean;heading?:string;headerControls?:ReactNode;subtitle?:string}){
 const map=mapOverride??flowMaps[articleId];
 const [paused,setPaused]=useState(startPaused),[reduced,setReduced]=useState(true),[visible,setVisible]=useState(true),[onScreen,setOnScreen]=useState(true);
 const host=useRef<HTMLDivElement>(null);const uid='flow-'+useId().replaceAll(':','');
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)'),print=matchMedia('print');
  const update=()=>setReduced(media.matches||print.matches);
  update();media.addEventListener('change',update);print.addEventListener('change',update);
  return()=>{media.removeEventListener('change',update);print.removeEventListener('change',update);};
 },[]);
 useEffect(()=>{const update=()=>setVisible(!document.hidden);update();document.addEventListener('visibilitychange',update);return()=>document.removeEventListener('visibilitychange',update);},[]);
 useEffect(()=>{if(!host.current||typeof IntersectionObserver==='undefined')return;const observer=new IntersectionObserver(entries=>setOnScreen(entries.some(entry=>entry.isIntersecting)),{rootMargin:'100px'});observer.observe(host.current);return()=>observer.disconnect();},[]);
 if(!map)return null;
 const selected=overview?map.edges.filter(e=>!e.conditional).map(e=>e.id):flowFrame(map,step);
 const active=new Set(selected),routes=map.edges.filter(e=>active.has(e.id));
 const focused=new Set((overview?[]:map.focusNodes?.[step]??[]).concat(routes.flatMap(e=>[e.from,e.to])));
 const features=new Set(overview?[]:map.focusFeatures?.[step]??[]);
 const moving=!paused&&!reduced&&visible&&onScreen&&routes.length>0;
 const childLabels:Record<string,string>={'Aorta':'Body artery','PA':'Lung artery','Atrial connection':'Door between top rooms','Atrial opening':'Door between top rooms','Intact septum':'Solid wall','Septum':'Wall','Shared AV valve':'Shared valve','Separate AV valves':'Separate valves','VSD opening':'Opening between pumps','ASD opening':'Opening between top rooms','Aorta spans VSD':'Body artery over gap','Thick RV wall':'Thick pump wall','Common valve':'Shared valve','Narrowed aorta':'Narrow part','Open aorta':'Open body artery','Acts with RA':'Works with Top right'};
 const labelFor=(label:string)=>childFriendly?childLabels[label]??label:label;
 const fullName=(id:string)=>{const n=map.nodes.find(n=>n.id===id);return childFriendly?(n?.hidden?'where the routes join':n?.childLabel??n?.label??id):(n?.fullLabel??n?.label??id);};
 const keyNodes=childFriendly?[]:map.nodes.filter(n=>!n.hidden&&n.fullLabel&&n.label!==n.fullLabel);
 const oxygenStates=new Set(map.edges.map(e=>e.oxygen));
 const viewBox=map.viewBox??[0,0,600,490];
 const routeDescription=routes.map(e=>fullName(e.from)+' to '+fullName(e.to)+' ('+oxygenKey[e.oxygen].label+')').join('; ');
 const structureDescription=[...focused].map(fullName).concat((map.features??[]).filter(f=>features.has(f.id)).map(f=>labelFor(f.label??f.id))).join(', ');
 const showMotionToggle=!reduced&&routes.length>0;
 return <div ref={host} className={'flow-map '+(childFriendly?'child-flow-map':'')} data-flow-map={articleId} data-flow-step={step} data-motion={moving?'playing':reduced?'reduced':'paused'}>
  <div className={'flow-map-heading'+(heading?' has-title':'')}>
   <div className="flow-map-heading-top">
    {heading?<h2 className="flow-map-title">{heading}</h2>:<p>{map.title}</p>}
    {(headerControls||showMotionToggle)&&<div className="flow-map-heading-controls">{headerControls}{showMotionToggle&&<button type="button" className="flow-motion-toggle" onClick={()=>setPaused(v=>!v)} aria-label={paused?'Play blood flow':'Pause blood flow'}>{paused?'▶ Play':'Ⅱ Pause'}</button>}</div>}
   </div>
   {subtitle&&<p className="comparison-note">{subtitle}</p>}
  </div>
  <svg viewBox={viewBox.join(' ')} role="img" aria-labelledby={uid+'-title '+uid+'-desc'}>
   <title id={uid+'-title'}>{map.title}</title><desc id={uid+'-desc'}>{map.scope} {routes.length?'Following: '+routeDescription+'.':'Structural focus: '+structureDescription+'.'} Arrows show direction. This diagram does not measure blood flow, oxygen levels or severity.</desc>
   <defs>{Object.entries(oxygenKey).map(([state,key])=><marker key={state} id={uid+'-'+state} markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 1 L7 4.5 L1 8" fill="none" stroke={key.colour} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></marker>)}<mask id={uid+'-mask'}><rect x={viewBox[0]} y={viewBox[1]} width={viewBox[2]} height={viewBox[3]} fill="white"/>{map.nodes.filter(n=>!n.hidden).map(n=><rect key={n.id} x={n.x-(n.width??120)/2} y={n.y-(n.height??(n.valve?136:64))/2} width={n.width??120} height={n.height??(n.valve?136:64)} rx="16" fill="black"/>)}</mask></defs>
   {(map.features??[]).map(f=><Feature key={f.id} feature={f} active={features.has(f.id)}/>)}
   {map.edges.filter(e=>!e.conditional||active.has(e.id)).map(e=><g key={e.id}><path d={e.path} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/><path className={'flow-route '+(active.has(e.id)?'active':'')} data-route={e.id} data-oxygen={e.oxygen} d={e.path} fill="none" style={{stroke:oxygenKey[e.oxygen].colour}} strokeDasharray={e.conditional?'6 5':undefined} markerEnd={'url(#'+uid+'-'+e.oxygen+')'}/></g>)}
   {map.nodes.filter(n=>n.hidden&&map.edges.some(e=>e.from===n.id||e.to===n.id)).map(n=><circle key={'junction-'+n.id} cx={n.x} cy={n.y} r="5" fill="#8055a3" stroke="#fff" strokeWidth="1.5" aria-hidden="true"/>)}
   {map.nodes.filter(n=>!n.hidden).map(n=>{const w=n.width??120,h=n.height??(n.valve?136:64),label=childFriendly?n.childLabel??n.label:n.label;const lines=splitLabel(label);return <g key={n.id} className={'flow-node '+(focused.has(n.id)?'active ':'')+(n.small?'underdeveloped':'')} transform={'translate('+n.x+' '+n.y+')'} data-node={n.id}><title>{(childFriendly?n.childLabel??n.label:n.fullLabel??n.label)+(n.small?' · underdeveloped in this example':'')}</title><rect x={-w/2} y={-h/2} width={w} height={h} rx="16"/>{n.valve?<><path d={'M'+(-w/2)+' 0 L'+w/2+' 0'} stroke={oxygenKey[map.edges.find(e=>e.to===n.id)?.oxygen??'lower'].colour} strokeWidth="3" opacity=".7"/><text className="flow-node-name valve-name" textAnchor="middle" y={-h/2+25}>{label}</text><FlowValveSymbol state={n.valveState} direction={n.valveDirection}/></>:<text className={'flow-node-name '+(lines.length>1?'multi-line':'')} textAnchor="middle">{lines.map((line,i)=><tspan key={i} x="0" y={lines.length===1?9:(i-(lines.length-1)/2)*24+8}>{line}</tspan>)}</text>}</g>;})}
   {map.edges.filter(e=>e.label&&e.labelAt).map(e=><text key={'label-'+e.id} x={e.labelAt![0]} y={e.labelAt![1]} textAnchor="middle" className="flow-feature-label">{labelFor(e.label!)}</text>)}
   {(map.features??[]).filter(f=>f.label&&f.labelAt).map(f=>{const position=(childFriendly?f.childLabelAt:undefined)??f.labelAt!;return <text key={'feature-label-'+f.id} x={position[0]} y={position[1]} textAnchor="middle" className="flow-feature-label" data-label-id={f.id}>{labelFor(f.label!)}</text>;})}
   <g mask={'url(#'+uid+'-mask)'}>{moving&&routes.map(e=><g key={step+'-'+e.id} aria-hidden="true">{[0,1].map(i=><g key={i} className="flow-travelling-arrow" opacity="0"><path d="M-5 -5 L2 0 L-5 5" fill="none" stroke={oxygenKey[e.oxygen].colour} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"/><animateMotion path={e.path} rotate="auto" dur="4.2s" begin="indefinite" ref={phases[i]} repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.88;1" dur="4.2s" begin="indefinite" ref={phases[i]} repeatCount="indefinite"/></g>)}</g>)}</g>
  </svg>
  {!childFriendly&&<ul className="flow-oxygen-legend" aria-label="Blood oxygen colour key">{Object.entries(oxygenKey).filter(([state])=>oxygenStates.has(state as keyof typeof oxygenKey)).map(([state,key])=><li key={state}><span aria-hidden="true" style={{background:key.colour}}/>{key.label}</li>)}</ul>}
  {keyNodes.length>0&&<div className="flow-abbreviations" aria-label="Diagram labels">{keyNodes.map(n=><span key={n.id}><strong>{childFriendly?n.childLabel??n.label:n.label}</strong> {(!childFriendly||!n.childLabel)&&n.fullLabel}</span>)}</div>}
  {children&&<div className="flow-map-story">{children}</div>}
  <div className="flow-map-footer">
   <details className="flow-map-explanation">
    <summary>
     <span className="flow-drawer-title">
      <svg className="flow-drawer-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>
      <span>{childFriendly?'About this map · for grown-ups':'How to read this map'}</span>
      {!childFriendly&&<span className="flow-drawer-hint">Symbols, scope &amp; limits</span>}
     </span>
     <svg className="flow-drawer-chevron" aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 7.5 10 12.5 15 7.5"/></svg>
    </summary>
    <div className="flow-drawer-body flow-map-explanation-body">
     <dl className="flow-guide-grid">
      <div>
       <dt>Connections, not anatomy</dt>
       <dd>Follow the arrows to see how chambers and vessels link. This is a map, not the shape or position of a heart; both sides work together while the story follows one part at a time.</dd>
      </div>
      <div>
       <dt>Crossings &amp; junctions</dt>
       <dd>A crossing with a white gap is not a connection; a coloured dot marks a junction where routes meet.</dd>
      </div>
      <div>
       <dt>Colours &amp; limits</dt>
       <dd>Blood is always red in real life. {childFriendly?'The picture shows where blood can go. It does not show how fast it moves or how much oxygen it carries.':'Line widths and animation do not measure flow, pressure, oxygen saturation or severity.'}</dd>
      </div>
      <div>
       <dt>Scope</dt>
       <dd>{map.scope}</dd>
      </div>
     </dl>
     {map.notes&&map.notes.length>0&&<div className="flow-guide-notes">{map.notes.map(note=><p key={note}>{note}</p>)}</div>}
     {!childFriendly&&<p className="flow-guide-keyboard">Keyboard: with step controls focused, use ← / →, Home or End.</p>}
    </div>
   </details>
   {footer}
  </div>
 </div>;
}
