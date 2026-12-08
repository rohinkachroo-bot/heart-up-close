import RegionalSupport from './RegionalSupport';
import EditorialCopy from './EditorialCopy';
import {hubReferences} from './HubOverview';
import {SupportPathIcon} from './EditorialMotifs';
import type {ReactNode} from 'react';
import type {Article,Support} from '../../content/schema';
import './family-guide-starting-points.css';

type Link = (view:string,label:ReactNode,id?:string,className?:string)=>ReactNode;
type GuideGroup = {id:string;title:string;intro?:string;ids:string[]};
const summaries:Record<string,[string,string,string]>={
 'ecg':['Explain that small stickers will record the heart’s electrical signals.','Sensors are placed on the skin while your child rests still.','Staff remove the stickers. Ask when you’ll hear about the results.'],
 'echo':['Ask whether your child needs any preparation or help to stay still.','A probe and gel make ultrasound pictures of the heart.','Staff wipe off the gel. Ask when the team will discuss the results.'],
 'cardiac-mri':['Tell the team about implants or metal and follow their screening instructions.','The scanner is noisy and your child needs to lie still. Some children have sedation or an anaesthetic.','Ask when to expect the results and follow any recovery instructions.'],
 'cardiac-ct':['Follow the hospital’s preparation instructions and tell the team about allergies or previous reactions.','Your child lies still while the scanner takes images using X-rays. Some children need contrast or an anaesthetic.','Ask when to expect the results and follow any recovery instructions.'],
 'cardiac-catheterisation':['The team explains the procedure, anaesthetic and preparation.','A thin tube is guided through a blood vessel to the heart for tests or treatment.','Staff monitor recovery. Ask about the puncture site, activity and whom to contact.'],
 'anaesthesia':['Tell the anaesthetist about your child’s health, medicines and previous anaesthetics. Follow the hospital’s eating and drinking instructions.','The anaesthetic team monitors your child throughout.','Staff watch your child during recovery. Tell them about any pain or sickness.'],
 'surgery-preparation':['Write down questions and bring your child’s medicines and hospital information.','The team checks your child’s health and explains the operation, anaesthetic and consent.','Follow your child’s admission and preparation instructions. Contact the team if your child becomes unwell.'],
 'heart-surgery':['The team checks the plan and answers your questions.','Your child is asleep under general anaesthetic and the team monitors them.','The team will explain where your child will recover and what monitoring they may need.'],
 'intensive-care':['Ask what the unit looks like and how you can be involved.','Staff monitor your child closely. They may need machines, medicines, tubes or help with breathing.','The team will explain the next stage as your child needs less intensive support.'],
 'moving-to-ward':['Ask when the team expects your child to move and where they will go.','Staff hand over your child’s care. Ask about the ward routine.','Ask about pain relief, feeding, medicines, getting moving and plans for home.'],
 'going-home':['Ask for a written care and contact plan, medicines and follow-up details.','Check that you understand feeding, wound care, activity and what changes should prompt a call.','Follow your child’s plan and contact the named team if you are worried.'],
};
export function HospitalSummary({id,link}:{id:string;link:Link}) {
 const summary=summaries[id]; if(!summary)return null;
 return <section className="family-guide-summary" aria-labelledby="hospital-summary-title"><h2 id="hospital-summary-title">Before, during and after</h2><p>Follow your own hospital team’s instructions about medicines and eating or drinking; these can be different for each child.</p><dl>{['Before','During','After'].map((label,i)=><div key={label}><dt>{label}</dt><dd><EditorialCopy text={summary[i]} limit={1}/></dd></div>)}</dl>{id==='going-home'&&<div className="family-guide-related"><h3>More for going home</h3><ul><li>{link('article','Feeding and growth','feeding-growth')}</li><li>{link('article','Managing heart medicines','medicines')}</li><li>{link('help','When to get help')}</li><li>{link('life','Everyday life')}</li></ul></div>}</section>;
}
const hospitalGroups:GuideGroup[]=[
 {id:'tests',title:'We have a test coming up',intro:'Outpatient tests like an ECG, echocardiogram, MRI or CT usually need no overnight stay. Ask if your child needs preparation or sedation.',ids:['ecg','echo','cardiac-mri','cardiac-ct']},
 {id:'procedures',title:'My child is having a procedure or operation',intro:'Cardiac catheterisation uses a thin tube to test or treat the heart; heart surgery is planned with your anaesthetic and surgical team.',ids:['cardiac-catheterisation','anaesthesia','surgery-preparation','heart-surgery']},
 {id:'hospital-stay',title:'We are in hospital or going home',intro:'After surgery your child may recover in intensive care before moving to a ward. A specialist cardiac nurse (CNS) can help coordinate your written plan for home.',ids:['intensive-care','moving-to-ward','going-home']},
];
const lifeGroups:GuideGroup[]=[
 {id:'life-feeding-medicines',title:'Feeding, growing and medicines',intro:'Practical guidance for feeding, growth, daily heart medicines and dental care. Ask your pharmacist or cardiac team whenever routines feel hard.',ids:['feeding-growth','medicines','dental-care']},
 {id:'life-nursery-school-play',title:'Nursery, school and play',intro:'A written care plan helps nursery and school staff support medicines, play, sport and PE safely.',ids:['nursery-early-years','school','activity-play']},
 {id:'life-family-wellbeing',title:'Family wellbeing and practical support',intro:'Support for parents, siblings, travel, work and extra care costs alongside your child’s care.',ids:['emotional-wellbeing','siblings','practical-financial-help']},
 {id:'life-growing-up',title:'Growing up',intro:'As your child gets older, ask about transition to adult congenital heart disease (ACHD) services so they can build independence gradually.',ids:['adult-transition']},
];
export function GroupedGuideDirectory({directory,shown,card,sources,children}:{directory:'hospital'|'life';shown:Article[];card:(article:Article)=>ReactNode;sources?:(ids:string[],compact?:boolean)=>ReactNode;link?:Link;children:ReactNode}){
 const hospital=directory==='hospital',groupings=hospital?hospitalGroups:lifeGroups;
 const byId=new Map(shown.map(article=>[article.id,article]));
 const groups=groupings.map(group=>({...group,guides:group.ids.flatMap(id=>{const article=byId.get(id);byId.delete(id);return article?[article]:[];})})).filter(group=>group.guides.length);
 if(byId.size)groups.push({id:`more-${directory}-guides`,title:hospital?'More about hospital care':'More about everyday life',ids:[],guides:[...byId.values()]});
 return <section className="hospital-directory" aria-label={hospital?'Hospital guides by stage':'Everyday life guides by topic'}>
  {children}
  {groups.map(group=><section key={group.id} className="hospital-directory-group" aria-labelledby={group.id}>
   <h2 id={group.id} tabIndex={-1}>{group.title}</h2>
   {group.intro&&<p className="directory-group-intro">{group.intro}</p>}
   <div className="article-grid">{group.guides.map(card)}</div>
  </section>)}
  {sources&&<details className="hub-overview-sources"><summary>Sources for this overview</summary>{sources(hubReferences[directory],true)}</details>}
 </section>;
}

const supportPaths=[
 {id:'talk',title:'Talk to someone',start:'If you need to talk about how you’re coping, ask your child’s cardiac team what support is available for parents and carers.',resources:[['British Heart Foundation','https://www.bhf.org.uk/informationsupport/heart-helpline']],guides:[['Emotional wellbeing for families','emotional-wellbeing']]},
 {id:'meet',title:'Meet other families',start:'An online group can be a useful first step. Ask your cardiac team about parent groups linked to your hospital, too.',resources:[['Tiny Tickers','https://www.tinytickers.org/support-info/family-support/virtual-peer-support-groups/']],guides:[]},
 {id:'practical',title:'Get practical help',start:'Tell your ward or cardiac team what’s making care difficult — they can point you to travel, accommodation (such as The Sick Children’s Trust or Ronald McDonald House Charities) or home support. A hospital adviser or Citizens Advice can help with benefits, and families in Scotland can ask about the Young Patients Family Fund.',resources:[['Children’s Heart Federation']],guides:[['Travel, work and money','practical-financial-help'],['Supporting siblings','siblings']]},
 {id:'specific',title:'Find specialist or local support',start:'Ask your cardiac team which local or regional charities serve your hospital and area.',resources:[['Little Hearts Matter'],['ECHO'],['Somerville Heart Foundation','https://sfhearts.org.uk/'],['ARC (Antenatal Results and Choices)'],['Down’s Heart Group'],['Max Appeal']],guides:[]},
] as const;
const references=[
 ['NHS: congenital heart disease'],
 ['Great Ormond Street Hospital'],
 ['University Hospital Southampton'],
] as const;
export function FamilySupportPage({support,link}:{support:Support[];link:Link}) {
 const byName=new Map(support.map(resource=>[resource.name,resource]));
 const resourceCard=([name,destination]:readonly [string,string?])=>{
  const resource=byName.get(name);if(!resource)return null;
  return <li key={name} className="support-resource">
   <h3><a href={destination??resource.url} target="_blank" rel="noopener noreferrer">{name} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></h3>
   <p className="support-coverage">{resource.region}</p>
   <p>{resource.description}</p>
  </li>;
 };
 return <div className="family-support-page">
  <section className="support-health" aria-labelledby="support-health-title"><div><h2 id="support-health-title">Worried about your child’s health?</h2><p>Use your child’s care and contact plan. Your cardiac team is the best place for questions about their care.</p></div>{link('help','When to get help',undefined,'button secondary')}</section>
  <RegionalSupport/>
  <div className="support-paths">{supportPaths.map(path=><section key={path.id} className="support-path" aria-labelledby={'support-'+path.id}>
   <div className="support-path-header">
    <div className="support-path-heading"><SupportPathIcon id={path.id}/><h2 id={'support-'+path.id} tabIndex={-1}>{path.title}</h2></div>
    <p>{path.start}</p>
    {path.guides.length>0&&<ul className="support-guide-links">{path.guides.map(([label,id])=><li key={id}>{link('article',<>{label} <span aria-hidden="true">→</span></>,id,'quiet-link')}</li>)}</ul>}
   </div>
   <ul className={`support-resources${path.resources.length===1?' support-resources-single':''}`} aria-label="Organisations that can help">{path.resources.map(resourceCard)}</ul>
  </section>)}</div>
  <section className="support-reading" aria-labelledby="support-reading-title"><h2 id="support-reading-title">Information to read or share</h2><p>These resources explain heart conditions, procedures and feeding. Check with your own team about what applies to your child.</p><ul className="support-resources">{references.map(resourceCard)}</ul></section>
 </div>;
}
