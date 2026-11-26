import type {ReactNode} from 'react';
import {guideFeedbackEmail} from '../../content/feedback';
import './editorial-standards.css';

export const editorialStandardsId='editorial-standards';

export function EditorialStandards({sourcesLink,hasReviewedGuide}:{sourcesLink:ReactNode;hasReviewedGuide:boolean}){
 return <section id={editorialStandardsId} className="editorial-standards" aria-labelledby="editorial-standards-title">
  <h2 id="editorial-standards-title">Editorial standards &amp; how guides are checked</h2>
  <h3>Who writes the guides</h3>
  <p>Heart Up Close is written and edited by Rohin, a final-year medical student at Imperial College London, with AI assistance for drafting and editing. Rohin checks every explanation against the linked UK and international references; this editorial check is separate from independent clinical review. Linking a source does not imply endorsement by its publisher. {sourcesLink}</p>
  <h3>Independent clinical review</h3>
  <p>Guides are being prepared for staged independent review by UK paediatric cardiology clinicians. {hasReviewedGuide?'Guides awaiting review are marked “Independent clinical review pending”.':'No guide has completed independent clinical review yet.'} Reviewed guides will display the reviewer’s name, role, review date and next review date.</p>
  <h3>Updates and corrections</h3>
  <p>We aim to review each guide every 12–24 months, or sooner when UK guidance changes. To report unclear, inaccurate or outdated wording, email <a href={`mailto:${guideFeedbackEmail}`}>{guideFeedbackEmail}</a> with the page link — please do not include names or personal medical details. Reported issues are checked against sources and corrected.</p>
  <h3>Funding and independence</h3>
  <p>Heart Up Close is an independent, non-commercial educational project with no advertising, sponsorship or pharmaceutical funding. It is not endorsed by Imperial College London or University Hospital Southampton, and is not PIF TICK certified.</p>
 </section>;
}

export function SourceRegisterIntro({standardsLink}:{standardsLink:ReactNode}){
 return <section className="source-register-intro" aria-labelledby="source-register-intro-title">
  <h2 id="source-register-intro-title">How we choose sources</h2>
  <p>We prioritise UK guidance for care pathways — starting with NHS trusts such as Great Ormond Street Hospital, the British Heart Foundation and the Children’s Heart Federation — alongside major international paediatric cardiology centres where they help explain a condition or test. {standardsLink}</p>
 </section>;
}
