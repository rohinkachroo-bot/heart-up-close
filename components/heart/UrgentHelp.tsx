'use client';
import GuideSelect from './GuideSelect';
import {conditions} from '../../content/conditions';
import {conditionHelp} from '../../content/condition-help';

export default function UrgentHelp({selected,onSelect,saved=false}:{selected:string;saved?:boolean;onSelect:(condition:string)=>void}){
 const condition=conditions.find(item=>item.id===selected);
 const guidance=condition?conditionHelp[condition.id]:null;
 return <article className="article-page parent-guide help-guide">
  <p>If your baby or child is currently in hospital (NICU, PICU or a ward), speak to your bedside nurse or doctor straight away; the advice below is for when you are at home.</p>
  <section className="panel help-emergency" aria-labelledby="emergency-heading">
   <h2 id="emergency-heading">Call 999 in an emergency</h2>
   <p>The NHS advises calling 999 if your child:</p>
   <ul><li>suddenly turns blue or grey around the lips, tongue or face, or on their skin</li><li>struggles to breathe</li><li>has chest pain</li><li>seems confused, unusually sleepy or dizzy</li><li>has a very fast or irregular heartbeat</li><li>becomes limp, floppy or responds differently from usual (for example, a baby’s head falling to the side, backwards or forwards, or difficulty lifting their head or focusing on your face)</li></ul>
   <p>On brown or black skin, colour changes may be easier to see on the palms, soles, lips, gums or inside the eyelids. Follow the emergency call handler’s instructions.</p>
  </section>
  <section className="guide-part condition-help" aria-labelledby="condition-help-heading">
   <h2 id="condition-help-heading">Signs to look for with your child’s condition</h2>
   <label htmlFor="help-condition">Choose a heart condition</label>
   <GuideSelect id="help-condition" value={condition?.id??'all'} onChange={event=>onSelect(event.target.value)}>
    <option value="all">Choose a condition for specific signs</option>
    {conditions.map(item=><option value={item.id} key={item.id}>{item.title}</option>)}
   </GuideSelect>
   {saved&&<p className="muted">Showing signs for your saved condition</p>}
   <div aria-live="polite">{guidance&&condition&&<div className="panel"><h3>{condition.title}</h3>{guidance.paragraphs.map(text=><p key={text}>{text}</p>)}{guidance.sources&&<ul className="inline-sources">{guidance.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}<span className="external" aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>}</div>}</div>
  </section>
  <section className="guide-part"><h2>For other concerns</h2><p>Follow the individual care and contact plan from your child’s team, including any instructions about symptoms, their usual oxygen levels and who to call out of hours. If you’re unsure what your child’s plan says, ask their team to go through it with you.</p><p>If you think your child may have symptoms of congenital heart disease—or if your child has a heart condition and you are worried they are becoming unwell—and none of the emergency signs above apply, ask for an urgent GP appointment or contact NHS 111 (England), NHS 24 on 111 (Scotland; call your GP when open), or NHS 111 Wales. Call 111 for advice about a child under 5 or a child with a heart care plan. In Northern Ireland, NHS 111 does not operate for general medical care: contact your GP, your local GP out-of-hours service or your local Phone First service.</p></section>
  <div className="section-sources help-sources">
   <p className="eyebrow">Source</p>
   <ul className="inline-sources"><li><a href="https://www.nhs.uk/conditions/congenital-heart-disease/#when-and-where-to-get-medical-help" target="_blank" rel="noreferrer">NHS: congenital heart disease and when to get medical help<span className="external" aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span></a></li></ul>
   <p className="muted help-sources-checked">Sources checked 29 December 2026.</p>
  </div>
 </article>;
}
