import {conditions} from './conditions';
import {glossary,guides} from './guides';
import {glossaryId} from './guide-search';
import {routeHref,type SiteRoute} from './navigation';

export type EditorialDestination={view:'article'|'glossary'|'heart'|'help'|'support'|'conditions'|'life'|'hospital'|'children'|'prepare'|'pathway'|'sources';id?:string;fragment?:string;childVersion?:boolean};
type Entry={names:string[];to:EditorialDestination;hospitalOnly?:boolean};
type CopyRoute=Pick<SiteRoute,'view'|'id'|'audience'>;
const ids=new Set(guides.map(guide=>guide.id));
const guide=(id:string,...names:string[]):Entry=>{
 if(!ids.has(id))throw Error('Unknown editorial guide: '+id);
 return {names,to:{view:'article',id}};
};
const page=(view:EditorialDestination['view'],names:string[],fragment?:string):Entry=>({names,to:{view,fragment}});
const glossaryVariants:Record<string,string[]>={
 Atrium:['right atrium','left atrium'],Ventricle:['left ventricle','right ventricle'],
 Artery:['arteries'],Vein:['veins'],Valve:['valves','heart valve','heart valves'],
 'Pulmonary artery':['pulmonary arteries'],'Pulmonary vein':['pulmonary veins'],
 'Nasogastric tube':['nasogastric feeding tube','nasogastric tubes'],Diuretic:['diuretics'],Catheter:['catheters'],
 Anaesthetist:['anaesthetists'],Endocarditis:['infective endocarditis'],'Healthcare plan':['individual healthcare plan','healthcare planning','healthcare-plan'],
 Contrast:['contrast dye','contrast material'],Transition:['transition to adult care','transition to adult services'],
};
// These diagnosis initials are too ambiguous for prose links, even in uppercase.
// They remain available as search aliases.
const ambiguousInitialisms=new Set(['AS','PS']);
const entries:Entry[]=[
 guide('ecg','ECG','ECGs','electrocardiogram','electrocardiograms','heart tracing'),
 guide('echo','echo','echoes','echocardiogram','echocardiograms','echocardiography','heart ultrasound','ultrasound scan of the heart','ultrasound of the heart','specialist heart scan'),
 guide('cardiac-mri','cardiac MRI','MRI scan','MRI scans','MRI','magnetic resonance imaging'),
 guide('cardiac-ct','cardiac CT scan','cardiac CT','CT scan','CT scans','CT','computed tomography'),
 guide('cardiac-catheterisation','cardiac catheterisation','catheterisation','catheter test','catheter procedure','catheter treatment'),
 guide('anaesthesia','anaesthesia','general anaesthesia','general anaesthetic','anaesthetic team'),
 guide('surgery-preparation','preparing for heart surgery','before admission','pre-admission appointment'),
 guide('heart-surgery','heart surgery','heart operation','heart operations'),
 guide('moving-to-ward','moving to the ward','move to the ward','return to the ward','moving from intensive care to the ward','ward transfer'),
 guide('intensive-care','intensive care','cardiac intensive care','paediatric intensive care','cardiac intensive care unit','paediatric intensive care unit','CICU','PICU'),
 guide('going-home','going home','preparing to go home','discharge plan','discharge planning','leaving hospital'),
 guide('pregnancy-diagnosis','diagnosis during pregnancy','heart diagnosis during pregnancy','fetal cardiology'),
 guide('after-birth-diagnosis','diagnosis after birth','diagnosed after birth'),
 guide('feeding-growth','feeding and growth','feeding support','feeding problems','feeding plan','tube feeding','tube feeds','feeding equipment','weight gain','feeding'),
 guide('medicines','heart medicines','managing medicines','medicine list','missed doses','repeat supplies','medicines'),
 guide('dental-care','dental care','dental health','teeth and gums','dental check','dental precautions'),
 guide('activity-play','physical activity','activity and sport','play and sport','activity and exercise','activity precautions','PE'),
 guide('nursery-early-years','nursery','early-years setting','early years'),
 guide('school','at school','returning to school','school attendance','school staff','school trips','school'),
 guide('siblings','siblings','brothers and sisters','supporting siblings'),
 guide('emotional-wellbeing','emotional support','emotional wellbeing','emotional well-being'),
 guide('practical-financial-help','practical help','financial help','financial advice','travel costs','accommodation costs','benefits adviser'),
 guide('adult-transition','adult heart services','adult heart care','transition passport','adult congenital heart disease'),
 page('heart',['how blood flows','usual circulation','usual blood flow','usual route after birth','how the heart works']),
 page('help',['when to get help','urgent help','urgent medical help','urgent-care plan','urgent care plan','urgent-help plan','warning signs']),
 page('support',['family support']),
 page('support',['peer support','online parent groups','Tiny Tickers'],'support-meet'),
 page('support',['Children’s Heart Federation','Children\'s Heart Federation'],'support-practical'),
 page('support',['Little Hearts Matter'],'support-specific'),
 page('prepare',['Your Journal','Journal','appointment questions']),
 page('pathway',['reading list','learning pathway']),
 page('conditions',['congenital heart condition','congenital heart conditions','congenital heart disease','heart conditions']),
 page('hospital',['heart tests','hospital tests','hospital procedures']),
 page('life',['everyday life']),
 page('children',['child-friendly explanation','read with a grown-up']),
 page('sources',['source register','original sources']),
 ...conditions.map(condition=>({
  names:[condition.title.replace(/\s*\([^)]+\)$/,''),...(condition.synonyms??[]).filter(name=>!ambiguousInitialisms.has(name)&&(['ToF','d-TGA','CoA'].includes(name)||/^[A-Z]{2,6}$/.test(name)||name.length>=13&&!['hole in the heart','narrow aorta','arterial duct'].includes(name))),...(condition.id==='tapvc'?['TAPVC','TAPVR','total anomalous pulmonary venous return','total anomalous pulmonary venous connection']:[])],
  to:{view:'article' as const,id:condition.id,childVersion:true},
 })),
 ...glossary.filter(term=>!['Pulmonary','Intervention'].includes(term.term)).map(term=>({
  names:[...(term.term==='Transition'?[]:[term.term]),...[...term.synonyms??[],...term.aliases??[]].filter(alias=>!['blue','narrowed','narrowing'].includes(alias)),...(glossaryVariants[term.term]??[])],
  to:{view:'glossary' as const,id:glossaryId(term.term)},
  hospitalOnly:term.term==='Contrast',
 })),
];

const normalise=(text:string)=>text.toLocaleLowerCase('en-GB').replaceAll('’',"'");
const escape=(name:string)=>name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
type Candidate={entry:Entry;initialisms:{start:number;text:string}[]};
const candidates=new Map<string,Candidate[]>();
for(const entry of entries)for(const alias of new Set(entry.names)){
 const name=normalise(alias);
 if(!name)continue;
 // Preserve the authored case of initials, including plural forms like ECGs
 // and longer phrases like CT scan. Ordinary terms remain case-insensitive.
 const initialisms=Array.from(alias.matchAll(/\b[A-Z]{2,}s?\b/g),match=>({start:match.index,text:match[0]}));
 const matches=candidates.get(name)??[];
 matches.push({entry,initialisms});
 candidates.set(name,matches);
}
const phrasePattern=[...candidates.keys()].sort((a,b)=>b.length-a.length).map(escape).join('|');
const matcher=new RegExp(`(?<![\\p{L}\\p{N}-])(?:${phrasePattern})(?![\\p{L}\\p{N}-])`,'giu');
const apostrophes=/’/g;
const keyFor=(to:EditorialDestination)=>`${to.view}:${to.id??''}:${to.fragment??''}`;
const hospitalIds=new Set(guides.filter(g=>g.category==='hospital').map(g=>g.id));
export function editorialHref(to:EditorialDestination,child=false){
 return routeHref(to.view,to.id,child&&to.childVersion?'children':undefined)+(to.fragment?'#'+to.fragment:'');
}
export function matchesEditorialCopy(copy:string,{route,seen=new Set<string>(),limit=2}:{route?:CopyRoute;seen?:Set<string>;limit?:number}={}){
 if(limit<=0)return [];
 const links:{start:number;end:number;to:EditorialDestination}[]=[];
 const input=copy.replace(apostrophes,"'");
 const scan=new RegExp(matcher);
 const child=route?.view==='children'||(route&&'audience' in route&&route.audience==='children');
 let match:RegExpExecArray|null;
 while((match=scan.exec(input))){
  const start=match.index,raw=match[0];
  const spellings=[raw,...Array.from(raw.matchAll(/ /g),m=>raw.slice(0,m.index)).reverse()];
  const found=spellings.find(spelling=>spelling!=='ECHO'&&firstValid(spelling));
  const candidate=found&&firstValid(found);
  if(!found||!candidate){scan.lastIndex=start+1;continue;}
  const to=candidate.entry.to;
  if(seen.has(keyFor(to))){scan.lastIndex=start+found.length;continue;}
  links.push({start,end:start+found.length,to});
  seen.add(keyFor(to));
  scan.lastIndex=start+found.length;
  if(links.length>=limit)break;
 }
 function firstValid(spelling:string){return candidates.get(normalise(spelling))?.find(candidate=>valid(candidate,spelling));}
 function valid({entry:{to,hospitalOnly},initialisms}:Candidate,spelling:string){
  return initialisms.every(({start,text})=>spelling.slice(start,start+text.length)===text)&&
   (!hospitalOnly||!!route&&hospitalIds.has(route.id))&&
   !(to.view===route?.view&&(!to.id||to.id===route.id))&&
   !(to.view==='heart'&&route?.id==='normal-circulation')&&
   !(to.view==='article'&&to.id==='normal-circulation'&&route?.view==='heart')&&
   !(route?.view==='about'&&to.view==='prepare')&&
   !(child&&to.view==='article'&&!to.childVersion);
 }
 return links;
}
