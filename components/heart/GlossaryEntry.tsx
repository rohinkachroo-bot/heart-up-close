import type {ReactNode} from 'react';
import type {GlossaryTerm} from '../../content/schema';
import {glossaryLead} from '../../content/glossary-discovery';
import EditorialCopy from './EditorialCopy';

export function GlossaryNames({term}:{term:GlossaryTerm}){
 const aliases=[...new Set([...term.synonyms??[],...term.aliases??[]])];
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
