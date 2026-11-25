import RegionalSupport from './RegionalSupport';
import EditorialCopy from './EditorialCopy';
import type {ReactNode} from 'react';
import type {Article,Support} from '../../content/schema';
import './family-guide-starting-points.css';

type Link = (view:string,label:ReactNode,id?:string,className?:string)=>ReactNode;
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
const hospitalGroups=[
 {id:'tests',title:'We have a test coming up',ids:['ecg','echo','cardiac-mri','cardiac-ct']},
 {id:'procedures',title:'My child is having a procedure or operation',ids:['cardiac-catheterisation','anaesthesia','surgery-preparation','heart-surgery']},
 {id:'hospital-stay',title:'We are in hospital or going home',ids:['intensive-care','moving-to-ward','going-home']},
];
const lifeGroups=[
 {id:'life-feeding-medicines',title:'Feeding, growing and medicines',ids:['feeding-growth','medicines','dental-care']},
 {id:'life-nursery-school-play',title:'Nursery, school and play',ids:['nursery-early-years','school','activity-play']},
 {id:'life-family-wellbeing',title:'Family wellbeing and practical support',ids:['emotional-wellbeing','siblings','practical-financial-help']},
 {id:'life-growing-up',title:'Growing up',ids:['adult-transition']},
];
export function GroupedGuideDirectory({directory,shown,card,children}:{directory:'hospital'|'life';shown:Article[];card:(article:Article)=>ReactNode;children:ReactNode}){
 const hospital=directory==='hospital',groupings=hospital?hospitalGroups:lifeGroups;
 const byId=new Map(shown.map(article=>[article.id,article]));
 const groups=groupings.map(group=>({...group,guides:group.ids.flatMap(id=>{const article=byId.get(id);byId.delete(id);return article?[article]:[];})})).filter(group=>group.guides.length);
 if(byId.size)groups.push({id:`more-${directory}-guides`,title:hospital?'More about hospital care':'More about everyday life',ids:[],guides:[...byId.values()]});
 const labelId=`${directory}-directory-title`;
 return <section className="hospital-directory" aria-labelledby={labelId}>
  <h2 id={labelId} className="sr-only">{hospital?'Hospital guides by stage':'Everyday life guides by topic'}</h2>
  {children}
  {groups.map(group=><section key={group.id} className="hospital-directory-group" aria-labelledby={group.id}><h2 id={group.id} tabIndex={-1}>{group.title}</h2><div className="article-grid">{group.guides.map(card)}</div></section>)}
 </section>;
}

const supportPaths=[
 {id:'talk',title:'Talk to someone',hint:'A listening ear or help finding words for what you’re feeling.',start:'If you need to talk about how you’re coping, ask your child’s cardiac team what support is available for parents and carers.',resources:[['British Heart Foundation','Contact the Heart Helpline','https://www.bhf.org.uk/informationsupport/heart-helpline']],guides:[['Emotional wellbeing for families','emotional-wellbeing']]},
 {id:'meet',title:'Meet other families',hint:'Connect with parents and carers who know what it’s like.',start:'An online group can be a useful first step. Ask your cardiac team about parent groups linked to your hospital, too.',resources:[['Tiny Tickers','Find online parent groups','https://www.tinytickers.org/support-info/family-support/virtual-peer-support-groups/']],guides:[]},
 {id:'practical',title:'Get practical help',hint:'Travel, somewhere to stay, work, money or help for siblings.',start:'Tell your ward or cardiac team what’s making care difficult. Ask who can advise on travel, accommodation or support at home. A hospital adviser or Citizens Advice can help with benefits. In Scotland, ask about the Young Patients Family Fund. For somewhere to stay, ask about The Sick Children’s Trust or Ronald McDonald House Charities. Children’s Heart Federation offers a helpline and signposting; it does not currently offer family grants.',resources:[['Children’s Heart Federation','Find practical support']],guides:[['Travel, work and money','practical-financial-help'],['Supporting siblings','siblings']]},
 {id:'specific',title:'Find specialist or local support',hint:'Find a charity for your child’s condition or hospital network.',start:'Ask your cardiac team which local or regional charities serve your hospital and area. ECHO focuses on the Evelina London, Royal Brompton and Harefield networks.',resources:[['Little Hearts Matter','Find single ventricle support'],['ECHO','Check hospital network support'],['Somerville Heart Foundation','Find support for teenagers and adults','https://sfhearts.org.uk/'],['ARC (Antenatal Results and Choices)','Find antenatal screening support'],['Down’s Heart Group','Find information and family support'],['Max Appeal','Find 22q11.2 support']],guides:[]},
] as const;
const references=[
 ['NHS: congenital heart disease','Read the NHS overview'],
 ['Great Ormond Street Hospital','Read about keeping your child’s heart healthy'],
 ['University Hospital Southampton','Find the feeding booklet and recipe books'],
] as const;
export function FamilySupportPage({support,link}:{support:Support[];link:Link}) {
 const byName=new Map(support.map(resource=>[resource.name,resource]));
 const resourceCard=([name,action,destination]:readonly [string,string,string?])=>{
  const resource=byName.get(name);if(!resource)return null;
  return <li key={name} className="support-resource"><h3>{name}</h3><p className="support-coverage">{resource.region}</p><p><EditorialCopy text={resource.description} limit={1}/></p><a href={destination??resource.url} target="_blank" rel="noopener noreferrer" className="quiet-link">{action} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></li>;
 };
 return <div className="family-support-page">
  <section className="support-health" aria-labelledby="support-health-title"><div><h2 id="support-health-title">Worried about your child’s health?</h2><p>Use your child’s care and contact plan. Your cardiac team is the best place for questions about their care.</p></div>{link('help','When to get help',undefined,'button secondary')}</section>
  <nav className="support-choices" aria-labelledby="support-choices-title"><h2 id="support-choices-title">What would help today?</h2><ul>{supportPaths.map(path=><li key={path.id}><a href={'#support-'+path.id}><strong>{path.title}</strong><span>{path.hint}</span><span className="support-choice-arrow" aria-hidden="true">↓</span></a></li>)}</ul></nav>
  <RegionalSupport/>
  <div className="support-paths">{supportPaths.map(path=><section key={path.id} className="support-path" aria-labelledby={'support-'+path.id}>
   <div className="support-next"><h2 id={'support-'+path.id} tabIndex={-1}>{path.title}</h2><p className="eyebrow">A first step</p><p><EditorialCopy text={path.start} limit={1}/></p>{path.guides.length>0&&<ul>{path.guides.map(([label,id])=><li key={id}>{link('article',label,id,'quiet-link')}</li>)}</ul>}</div>
   <ul className="support-resources" aria-label="Organisations that can help">{path.resources.map(resourceCard)}</ul>
  </section>)}</div>
  <section className="support-reading" aria-labelledby="support-reading-title"><h2 id="support-reading-title">Information to read or share</h2><p>These resources explain heart conditions, procedures and feeding. Check with your own team about what applies to your child.</p><ul className="support-resources">{references.map(resourceCard)}</ul></section>
 </div>;
}
