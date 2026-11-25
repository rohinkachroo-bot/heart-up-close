'use client';

import {useState} from 'react';
import GuideSelect from './GuideSelect';
import {regionalSupport} from '../../content/regional-support';

export function RegionalSupportResults({id}:{id:string}){
 const region=regionalSupport.find(region=>region.id===id);
 if(!region)return null;
 return <section className="regional-results" aria-labelledby="regional-result-heading">
  <p id="regional-result-heading"><strong>{region.label}</strong></p>
  <p>{region.coverage}</p>
  <div className="regional-columns">
   {([{title:'Cardiac services',links:region.services},{title:'Family support',links:region.support}]).map(group=>
    <div key={group.title}><p className="eyebrow">{group.title}</p><ul className="support-resources">{group.links.map(resource=>
     <li key={resource.url} className="support-resource">
      <h3><a className="quiet-link" href={resource.url} target="_blank" rel="noopener noreferrer">{resource.label}<span className="sr-only"> (opens in a new tab)</span></a></h3>
      <p>{resource.note}</p>
     </li>)}</ul></div>)}
  </div>
 </section>;
}

export default function RegionalSupport(){
 const [selected,setSelected]=useState('');
 const region=regionalSupport.find(region=>region.id===selected);
 return <section className="regional-support" aria-labelledby="regional-support-title">
  <h2 id="regional-support-title" tabIndex={-1}>Find your UK regional cardiac network &amp; local charity</h2>
  <p id="regional-support-help">Choose the region where your child gets specialist heart care. If you are unsure, check their clinic letter or ask their cardiac team. This guide does not determine referrals or eligibility.</p>
  <div className="regional-picker">
   <label htmlFor="regional-support-region">Choose a region</label>
   <GuideSelect id="regional-support-region" aria-describedby="regional-support-help" value={selected} onChange={event=>setSelected(event.target.value)}>
    <option value="">Select a region</option>
    {regionalSupport.map(region=><option key={region.id} value={region.id}>{region.label}</option>)}
   </GuideSelect>
  </div>
  <p className="sr-only" role="status">{region?`Showing cardiac services and family support for ${region.label}.`:''}</p>
  <RegionalSupportResults id={selected}/>
 </section>;
}
