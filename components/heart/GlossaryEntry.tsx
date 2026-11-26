import type {ReactNode} from 'react';
import type {GlossaryTerm} from '../../content/schema';
import {glossaryLead} from '../../content/glossary-discovery';
import EditorialCopy from './EditorialCopy';

function cleanAliases(term:GlossaryTerm):string[]{
 const norm=(s:string)=>s.toLowerCase().replace(/-/g,' ').replace(/\s+/g,' ').trim();
 const singular=(s:string)=>{
  const n=norm(s);
  if(n.endsWith('atria'))return n.slice(0,-1)+'um';
  if(n.endsWith('ies')&&n.length>4)return n.slice(0,-3)+'y';
  if(n.endsWith('s')&&!n.endsWith('ss')&&!n.endsWith('us')&&!n.endsWith('is')&&n.length>3)return n.slice(0,-1);
  return n;
 };
 const mainNorm=norm(term.term),mainSing=singular(term.term);
 const raw=[...new Set([...term.synonyms??[],...term.aliases??[]].map(s=>s.trim()).filter(Boolean))];
 const kept:string[]=[],bySing=new Map<string,number>();
 for(const item of raw){
  const n=norm(item),s=singular(item);
  if(n===mainNorm||s===mainSing)continue;
  const idx=bySing.get(s);
  if(idx!==undefined){
   if(n===s&&norm(kept[idx])!==s)kept[idx]=item;
   continue;
  }
  bySing.set(s,kept.length);
  kept.push(item);
 }
 return kept;
}
export function GlossaryNames({term}:{term:GlossaryTerm}){
 const aliases=cleanAliases(term);
 return aliases.length>0&&<p className="muted">Also called: {aliases.join(', ')}</p>;
}
export default function GlossaryEntry({term,slug,question,related,sources}:{
 term:GlossaryTerm;slug:string;question?:ReactNode;related:ReactNode;sources:ReactNode;
}){
 const route={view:'glossary',id:slug};
 const copy=(text:string)=><EditorialCopy text={text} route={route} limit={2}/>;
 return <article className="glossary-term glossary-entry" id={slug}>
  <GlossaryNames term={term}/>
  <p>{copy(glossaryLead(term))}</p>
  {term.whereYouMightHearIt?.trim()&&<section className="glossary-entry-section">
   <h2>Where you might hear it</h2><p>{copy(term.whereYouMightHearIt)}</p>
  </section>}
  {term.whyItMattersAndWhatToAsk?.explanation.trim()&&<section className="glossary-entry-section">
   <h2>Why it matters &amp; what to ask</h2><p>{copy(term.whyItMattersAndWhatToAsk.explanation)}</p>{question}
  </section>}
  {related}
  <section className="term-sources"><h2>Sources</h2>{sources}</section>
 </article>;
}
