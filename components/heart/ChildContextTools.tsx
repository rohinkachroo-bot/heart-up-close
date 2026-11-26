'use client';
import {useState,type ReactNode} from 'react';
import type {LearningChoice} from '../../content/rules';
import type {Article,Stage} from '../../content/schema';
import type {ChildContext} from '../../content/child-context';
import {stageNames} from '../../content/child-context';
import GuideSelect from './GuideSelect';

export function ContextFields({conditions,choice,onChange,prefix}:{conditions:Article[];choice:LearningChoice;onChange:(c:LearningChoice)=>void;prefix:string}){
 return <><div className="context-field"><label htmlFor={prefix+'diagnosis'}>Heart condition</label><GuideSelect id={prefix+'diagnosis'} value={choice.diagnosis} onChange={e=>onChange({...choice,diagnosis:e.target.value})}><option value="unknown">Not named yet</option>{conditions.map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</GuideSelect></div>
 <div className="context-field"><label htmlFor={prefix+'stage'}>Where are you in your journey?</label><GuideSelect id={prefix+'stage'} value={choice.stage} onChange={e=>onChange({...choice,stage:e.target.value as Stage})}>{Object.entries(stageNames).map(([id,label])=><option value={id} key={id}>{label}</option>)}</GuideSelect></div></>;
}
export function JournalContext({conditions,choice,summary,onSave,onClear}:{conditions:Article[];choice:LearningChoice;summary:string;onSave:(c:LearningChoice)=>void;onClear:()=>void}){
 const [draft,setDraft]=useState<LearningChoice|null>(null);
 return <section className="journal-context-card" aria-label="Your child’s condition and stage">
  <span className="eyebrow">Your child’s condition &amp; stage</span>
  {summary?<p className="journal-context-summary">{summary}</p>:!draft&&<p className="journal-context-empty">Optional — tailor guides and urgent signs to your child.</p>}
  {draft?<form className="choice-form compact journal-context-form" onSubmit={e=>{e.preventDefault();onSave(draft);setDraft(null);}}><ContextFields conditions={conditions} choice={draft} onChange={setDraft} prefix="journal-"/><div className="button-row"><button type="submit" className="button secondary button-sm">Use these selections</button><button type="button" className="text-button" onClick={()=>setDraft(null)}>Cancel</button></div></form>:<div className="button-row journal-context-actions"><button type="button" className="text-button" onClick={()=>setDraft(choice)}>{summary?'Change':'Set your child’s condition & stage'}</button>{summary&&<button type="button" className="text-button" onClick={onClear}>Clear</button>}</div>}
 </section>;
}
export function contextSummary(c:ChildContext|undefined,conditions:Article[]){
 return [conditions.find(a=>a.id===c?.conditionSlug)?.title??(c?.conditionSlug==='unknown'?'Condition not yet known':''),c?.stage&&stageNames[c.stage]].filter(Boolean).join(' · ');
}
export function ChildPicker({conditions,initial,onExplore,heartLink}:{conditions:Article[];initial:string;onExplore:(id:string)=>void;heartLink:ReactNode}){
 const [manual,setManual]=useState<string|null>(null),selected=manual??initial;
 return <section className="panel child-condition-selector"><h2>Explore your heart story</h2><p>{heartLink} Then see what can be different with a heart condition.</p><label htmlFor="child-condition">With your grown-up, choose a condition your team has named</label><GuideSelect id="child-condition" value={selected} onChange={e=>setManual(e.target.value)}><option value="unknown">Not sure yet</option>{conditions.map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</GuideSelect>{selected!=='unknown'?<button type="button" className="button child-condition-entry" onClick={()=>onExplore(selected)}>Explore this heart story →</button>:<p>Your grown-up or heart team can help you find the name. You can still explore the activities below.</p>}</section>;
}
