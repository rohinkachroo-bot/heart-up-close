import type {ReactNode} from 'react';
import {guideFeedbackEmail} from '../../content/feedback';
import './editorial-standards.css';

export const editorialStandardsId='editorial-standards';

export function EditorialStandards({sourcesLink,hasReviewedGuide}:{sourcesLink:ReactNode;hasReviewedGuide:boolean}){
 return <section id={editorialStandardsId} className="editorial-standards" aria-labelledby="editorial-standards-title">
  <h2 id="editorial-standards-title">Editorial standards &amp; how guides are checked</h2>
  <h3>Who writes the guides</h3>
  <p>Rohin, a final-year medical student at Imperial College London, is the author and editor of Heart Up Close. AI helps with drafting and editing. Rohin is responsible for checking the explanations against the linked UK and international references and for the wording that is published. An editorial check against sources is separate from independent clinical review.</p>
  <p>Each guide lists its references and when they were checked. A link to a source does not mean its publisher endorses the guide. {sourcesLink}</p>
  <h3>Independent clinical review</h3>
  <p>The guides are being prepared for staged independent review by UK paediatric cardiology clinicians. {hasReviewedGuide?'Guides still awaiting review are marked “Independent clinical review pending”.':'No guide has completed independent clinical review yet.'} After a guide has been reviewed, it will show the reviewer’s name and role, the review date and when the next review is due.</p>
  <h3>Updates and corrections</h3>
  <p>The aim is to check each guide every 12–24 months, or sooner if relevant UK guidance changes. Families and clinicians can report wording that is unclear, inaccurate or out of date by emailing <a href={`mailto:${guideFeedbackEmail}`}>{guideFeedbackEmail}</a>. Please include the page link and tell us which part needs attention. Do not send names, records or other personal medical details. We check reported issues against the relevant sources and correct the guide where needed.</p>
  <h3>Funding and independence</h3>
  <p>Heart Up Close is an independent, non-commercial educational project. It carries no advertising and receives no sponsorship or pharmaceutical funding. Imperial College London and University Hospital Southampton have not endorsed it. The site is not PIF TICK certified.</p>
 </section>;
}

export function SourceRegisterIntro({standardsLink}:{standardsLink:ReactNode}){
 return <section className="source-register-intro" aria-labelledby="source-register-intro-title">
  <h2 id="source-register-intro-title">How we choose sources</h2>
  <p>We start with UK sources, including NHS trusts such as Great Ormond Street Hospital, the British Heart Foundation and the Children’s Heart Federation. We also use material from major paediatric cardiology centres in the UK and internationally where it helps explain a condition or test. For UK care pathways, we prioritise UK guidance.</p>
  <p>The register shows where information came from and when each source was accessed. {standardsLink}</p>
 </section>;
}
