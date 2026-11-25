import type {ReactNode} from 'react';
import './hub-overview.css';

type Hub='start'|'hospital'|'life';
type Link=(view:string,label:ReactNode,id?:string)=>ReactNode;

const headings:Record<Hub,string>={
 start:'How children’s heart care works in the UK',
 hospital:'What to expect from hospital care',
 life:'Making everyday life work for your family',
};
const references:Record<Hub,string[]>={
 start:['g-nhs','g-antenatal'],
 hospital:['g-cath','g-surgery','g-icu','g-transfer'],
 life:['g-healthy','g-feeding','g-medicines','g-transition'],
};

function OverviewTopic({title,children}:{title:string;children:ReactNode}){
 return <div className="hub-overview-card">
  <h3>{title}</h3>
  {children}
 </div>;
}

export default function HubOverview({hub,link,sources}:{hub:Hub;link:Link;sources:(ids:string[],compact?:boolean)=>ReactNode}){
 const titleId=hub+'-overview-title';
 return <section className="hub-overview" aria-labelledby={titleId}>
  <h2 id={titleId}>{headings[hub]}</h2>
  <div className="hub-overview-copy">
   {hub==='start'?<>
    <OverviewTopic title="During pregnancy">
     <p>The NHS 20-week screening scan checks how your baby’s heart is developing. The scan cannot pick up every heart condition. If the scan suggests a difference, your maternity team may refer you for a more detailed ultrasound called a fetal echocardiogram.</p>
     <p>The specialist team can explain what they can see, what is still uncertain, and whether it might change where you give birth or what checks your baby needs afterwards.</p>
    </OverviewTopic>
    <OverviewTopic title="After birth and closer to home">
     <p>A heart condition may first be suspected at a newborn check, or later in childhood. A children’s heart specialist may arrange an echocardiogram to look at how the heart is built and how blood moves through it. A specialist paediatric cardiac centre can plan care if your child needs specialist tests or treatment.</p>
     <p>Some follow-up may be shared with a local hospital, depending on your child’s needs and how services are organised in your area. Ask which team is coordinating care and who to contact between visits.</p>
    </OverviewTopic>
    <OverviewTopic title="Before your next appointment">
     <p>You do not need to remember everything at once. Use the private {link('prepare','Family Journal')} to note the words you heard, save your questions and keep any answers you want to read again. If you turn on device saving, your notes stay in this browser and are not sent to your care team.</p>
     <p>Start with one or two questions that matter to you: what do we know now, what happens next, and who should we call if we’re worried?</p>
    </OverviewTopic>
   </>:hub==='hospital'?<>
    <OverviewTopic title="Tests in outpatients">
     <p>Many tests are done at an appointment, with no overnight stay. An {link('article','ECG','ecg')} records the heart’s electrical signals through stickers on the skin. An {link('article','echocardiogram','echo')} uses ultrasound to show the heart moving and how blood flows.</p>
     <p>If the team needs more detailed pictures, they may arrange an MRI or CT scan. Ask what preparation is needed, especially if sedation or an anaesthetic is planned.</p>
    </OverviewTopic>
    <OverviewTopic title="Procedures, surgery and recovery">
     <p>A {link('article','cardiac catheterisation','cardiac-catheterisation')} uses a thin tube to test or sometimes treat a heart problem. Some children go home the same day; others stay overnight.</p>
     <p>After heart surgery, your child may spend time in paediatric intensive care (PICU), or a cardiac intensive care unit, before moving to a ward. Before {link('article','going home','going-home')}, ask for a written plan for medicines, follow-up and who to contact with concerns.</p>
    </OverviewTopic>
    <OverviewTopic title="Who can help">
     <p>A specialist cardiac nurse, sometimes called a clinical nurse specialist (CNS), can help you understand the plan and connect with other teams. Ask how to reach them and who to call outside their working hours.</p>
    </OverviewTopic>
   </>:<>
    <OverviewTopic title="Routines at home">
     <p>Start with what matters today: {link('article','feeding and growth','feeding-growth')}, fitting medicines into your routine, or keeping up with dental care. If feeding is taking a lot of time or you are worried about growth, ask your child’s team who can help.</p>
     <p>Your pharmacist can talk through how to give and store prescribed medicines. Tell your dentist about your child’s heart condition.</p>
    </OverviewTopic>
    <OverviewTopic title="Nursery, school and play">
     <p>A {link('article','written care plan for nursery or school','school')} can help staff understand your child’s needs, including medicines, what to do if they are worried and who to call.</p>
     <p>Ask your cardiac team what play, sport or PE is appropriate for your child, and share their advice with staff so your child can join in where possible.</p>
    </OverviewTopic>
    <OverviewTopic title="Support for the whole family">
     <p>Siblings may need their own time to ask questions. The {link('support','Family support')} hub can help you find practical or financial support.</p>
     <p>As your child grows older, ask about {link('article','transition to adult congenital heart disease (ACHD) services','adult-transition')}, so they have time to get to know the new team and take on more of their care.</p>
    </OverviewTopic>
   </>}
  </div>
  <details className="hub-overview-sources"><summary>Sources for this overview</summary>{sources(references[hub],true)}</details>
 </section>;
}
