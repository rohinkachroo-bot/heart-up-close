// Browser history and local storage are synchronised in effects; event callbacks capture a pending continuation ref.
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs */
'use client';
import {ChildPicker,ContextFields,JournalContext,contextSummary} from './ChildContextTools';
import {applyFamilyEdit,clearChildContext,conditionShortName,readingChoice,readingQuery,saveGuideSlugs,setChildContext,stageNames,withoutChildContext} from '../../content/child-context';
import {Fragment, Suspense, lazy, useEffect, useRef, useState, type MouseEvent, type ReactNode} from 'react';
import {flushSync} from 'react-dom';
import {makeId} from '../../content/notebook-model';
import {startSiteMotion} from './site-motion';
import ConfirmDialog,{type ConfirmRequest} from './ConfirmDialog';
import {uniqueSourceIds} from '../../content/source-index';
import {sourcesById,sourceRecords} from '../../content/source-register';
import {conditions} from '../../content/conditions';
import {conditionHelp} from '../../content/condition-help';
import {guides, glossary, support} from '../../content/guides';
import {buildPathway, searchArticles, defaultChoice, type LearningChoice} from '../../content/rules';
import type {Article, Source} from '../../content/schema';
import {appointmentQuestions,appointmentJournal} from '../../content/notebook-model';
import {initialFamilyState, type FamilyState} from '../../content/learning-state';
import Children from './Children';
import NavSearch from './NavSearch';
import UrgentHelp from './UrgentHelp';
const FamilyTools=lazy(()=>import('./FamilyTools'));
import {glossaryId,searchGlossary} from '../../content/guide-search';
import {pageRobots} from '../../content/indexing';
import GlossaryDiscovery from './GlossaryDiscovery';
import GlossaryEntry from './GlossaryEntry';
import GuideQuestion from './GuideQuestion';
import GuideSelect from './GuideSelect';
import {glossaryPreview,isClinicLetterTerm} from '../../content/glossary-discovery';
import {GroupedGuideDirectory,FamilySupportPage} from './FamilyGuideStartingPoints';
import './audit-improvements.css';
import DeviceSaveChoice from './DeviceSaveChoice';
import PageHeader from './PageHeader';
import HeaderFilter from './HeaderFilter';
import EditorialCopy,{EditorialCopyProvider} from './EditorialCopy';
import {EditorialStandards,SourceRegisterIntro,editorialStandardsId} from './EditorialStandards';
import {findGlossaryTerm,pageDetails} from '../../content/page-details';
import {pageStructuredData,serializeStructuredData} from '../../content/structured-data';
import HeartMark,{BrandWordmark} from './BrandHeart';
import ConditionPictogram,{conditionGroupLabel,conditionTone} from './ConditionPictogram';
import {JournalPreviewPictogram,StartStagePictogram,TeaserWatermark} from './EditorialMotifs';
import HospitalPictogram from './HospitalPictogram';
import LifePictogram from './LifePictogram';

import ParentGuide from './ParentGuide';
import JournalCompanion from './JournalCompanion';
import ReviewerWorkspace from './ReviewerWorkspace';
import {startCards} from '../../content/start-workspace';
import {addStarterQuestions,starterQuestions,captureQuestion, initialLearningState, parseSaved, type LearningState} from '../../content/learning-state';

const articles = [...conditions, ...guides];
const hasReviewedGuide=articles.some(a=>a.clinicalReview?.status==='reviewed');
const usualHeart=guides.find(a=>a.id==='normal-circulation')!;
const conditionFilters=[
 {label:`All (${conditions.length})`,ids:null},
 {label:'Openings & shunts',ids:['vsd','asd','pda','avsd']},
 {label:'Narrowed valves or arteries',ids:['pulmonary-stenosis','aortic-stenosis','coarctation']},
 {label:'Shared or switched outlets',ids:['tetralogy-of-fallot','truncus-arteriosus','transposition']},
 {label:'Complex or single-pump',ids:['single-ventricle','hlhs','tapvc','ebsteins-anomaly']},
];
const categories={conditions:{title:'Heart conditions',intro:'Explore your child’s condition and how it can affect blood flow.',category:'condition'},start:{title:'Getting started',intro:'Start with your stage of diagnosis, save three calm first questions for clinic, or build a tailored reading list.',category:'start'},hospital:{title:'Hospital & Care',intro:'What to expect from tests, procedures, hospital stays and going home.',category:'hospital'},life:{title:'Everyday life',intro:'Find guidance for life at home, school and beyond.',category:'life'},heart:{title:'Get to know the heart',intro:'Start with the usual circulation after birth. Then explore the words and ideas your team may use.',category:'heart'}} as const;
import {routeFromLocation,routeHref,routeHistoryState,type SiteRoute} from '../../content/navigation';
import {mergeNotebook} from '../../content/merge-notebook';
import {appendQuestion,hasQuestion,questionKey} from '../../content/notebook-actions';

type SaveIntent={key:string;bookmark?:string;slugs?:string[];question?:FamilyState['questions'][number]};
const STORAGE='heart-by-heart-family-v1';
const READING_STORAGE=STORAGE+'-reading';
const guideScrollKey=(route:SiteRoute)=>route.view==='article'||route.view==='heart'?href(route.view,route.id)+'|'+(route.audience??'parents'):'';
function readRoute(){return routeFromLocation(window.location.pathname,window.location.search,window.history.state);}
const href=routeHref;
function checkedDate(date:string){return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});}


export default function Site({initialRoute={view:'home',id:'',q:''},allowIndexing=false}:{initialRoute?:SiteRoute;allowIndexing?:boolean}){
 const [route,setRoute]=useState<SiteRoute>(initialRoute.view==='search'?{view:'home',id:'',q:''}:initialRoute);
 const [family,setFamily]=useState<FamilyState>({...initialFamilyState,questions:[],bookmarks:[]});
 const [choice,setChoice]=useState<LearningChoice>({...defaultChoice});
 const [saving,setSaving]=useState(false),[loaded,setLoaded]=useState(false),[visitOnlyApproved,setVisitOnlyApproved]=useState(false);
 const [searchOpen,setSearchOpen]=useState(initialRoute.view==='search');
 const [menu,setMenu]=useState(false),[search,setSearch]=useState(initialRoute.q),[glossarySearch,setGlossarySearch]=useState<string|null>(null);
 const [clinicLetterOnly,setClinicLetterOnly]=useState(false);
 const [directoryQueries,setDirectoryQueries]=useState<Record<string,string>>({});
 const [conditionFilter,setConditionFilter]=useState(0);
 const directorySearch=directoryQueries[route.view]||'';
 const setDirectorySearch=(value:string)=>setDirectoryQueries(previous=>({...previous,[route.view]:value}));
 const [resetGeneration,setResetGeneration]=useState(0);
 const [notice,setNotice]=useState(''),[unreadableSave,setUnreadableSave]=useState(''),[saveError,setSaveError]=useState('');
 const [learning,setLearning]=useState<LearningState>({...initialLearningState,completed:[],reviewerComments:[]});
 const [saveIntent,setSaveIntent]=useState<SaveIntent|null>(null),[choiceError,setChoiceError]=useState('');
 const [confirmRequest,setConfirmRequest]=useState<ConfirmRequest|null>(null);
 const intentFocus=useRef<HTMLElement|null>(null);
 const [journalNotice,setJournalNotice]=useState('');
 const activeQuestions=family.questions;
 const child=family.childContext;
 const summary=contextSummary(child,conditions);
 const savedCondition=conditions.find(a=>a.id===child?.conditionSlug);
 const savedShortName=savedCondition?conditionShortName(savedCondition.id,savedCondition.title):'';
 const startNavLabel=savedShortName||'Getting started';
 const pathwayChoice=readingChoice(route.pathwayQuery??'',child,child?{...defaultChoice,audience:choice.audience}:choice,conditions);
 const hasVisitItems=!!summary||family.questions.length>0||family.bookmarks.length>0||!!family.appointments?.length||!!family.ask||!!family.understand;
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),3900);return()=>clearTimeout(timer);},[notice]);
 const readSaved=()=>{const raw=localStorage.getItem(STORAGE);return raw?parseSaved(JSON.parse(raw),articles):null;};
 const snapshot=useRef({family,choice,learning,saving});
 const adopt=(data:NonNullable<ReturnType<typeof parseSaved>>)=>{snapshot.current={...data,saving:true};setFamily(data.family);setChoice(data.choice);setLearning(data.learning);setSaving(true);};
 const write=(data:NonNullable<ReturnType<typeof parseSaved>>)=>{localStorage.setItem(STORAGE,JSON.stringify({enabled:true,...data}));adopt(data);setSaveError('');};
 const persist=(next:FamilyState)=>{
  const current=readSaved();
  if(!current)throw new Error('The saved copy is unavailable.');
  write({family:mergeNotebook(current.family,family,next),choice:current.choice,learning:current.learning});
 };
 const changeFamily=(next:FamilyState)=>{
  const keep=(state:FamilyState)=>{snapshot.current.family=state;setFamily(state);};
  try{applyFamilyEdit(next,snapshot.current.saving,keep,persist);return true;}
  catch{keep(next);setSaveError('Your latest changes could not be saved. Download your notes or a backup before leaving.');return false;}
 };
 const offsets=useRef<Record<string,number>>({});
 const scrollKey=guideScrollKey(route);
 const currentScrollKey=useRef(scrollKey);
 const scrollEnabled=useRef(false);
 const recordReading=useRef<()=>void>(()=>{});
 scrollEnabled.current=loaded&&learning.trackReading;
 const readOffsets=()=>{try{return JSON.parse(localStorage.getItem(READING_STORAGE)??'{}') as Record<string,number>;}catch{return {};}};
 const clearOffsets=()=>{offsets.current={};try{localStorage.removeItem(READING_STORAGE);}catch{}};
 useEffect(()=>{
  let persistTimer:ReturnType<typeof setTimeout>|undefined;
  const flush=()=>{
   if(persistTimer!==undefined){clearTimeout(persistTimer);persistTimer=undefined;}
   const key=currentScrollKey.current;if(!scrollEnabled.current||!key)return;
   const y=window.scrollY;offsets.current[key]=y;
   if(snapshot.current.saving){try{localStorage.setItem(READING_STORAGE,JSON.stringify({...readOffsets(),[key]:y}));}catch{}}
  };
  const onScroll=()=>{
   const key=currentScrollKey.current;if(!scrollEnabled.current||!key)return;
   offsets.current[key]=window.scrollY;
   if(snapshot.current.saving){
    if(persistTimer!==undefined)clearTimeout(persistTimer);
    persistTimer=setTimeout(flush,300);
   }
  };
  recordReading.current=flush;
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('scrollend',flush,{passive:true});
  window.addEventListener('pagehide',flush);
  return()=>{
   if(persistTimer!==undefined)clearTimeout(persistTimer);
   window.removeEventListener('scroll',onScroll);
   window.removeEventListener('scrollend',flush);
   window.removeEventListener('pagehide',flush);
  };
 },[]);
 const mainRef=useRef<HTMLElement>(null), firstRoute=useRef(true), pendingContinuation=useRef<{articleId:string;sectionId:string}|null>(null);
 useEffect(()=>{
  const initial=readRoute();if(window.location.pathname.replace(/\/$/,"")==="/pathway")window.history.replaceState(window.history.state,"","/start"+window.location.search+"#reading-list");setRoute(initial.view==='search'?{view:'home',id:'',q:''}:initial);setSearch(initial.q);if(initial.view==='search'){setSearchOpen(true);window.history.replaceState({},'',href('home')+window.location.hash);}
  const onPop=()=>{const next=readRoute();setRoute(next.view==='search'?{view:'home',id:'',q:''}:next);setSearch(next.q);setGlossarySearch(null);setJournalNotice('');if(!window.location.hash)setSaveIntent(null);setMenu(false);setSearchOpen(next.view==='search');};window.addEventListener('popstate',onPop);
  try {const raw=localStorage.getItem(STORAGE);if(raw){const data=parseSaved(JSON.parse(raw),articles);if(data){adopt(data);setNotice('');}else{setUnreadableSave(raw);setNotice('Saved information could not be read. Your saved copy has been kept; download it from your Journal before replacing it.');}}}catch{setNotice('Device saving is unavailable, or saved information could not be read. You can still use and download your notes.');}
  const sync=(event:StorageEvent)=>{
   if(event.key!==STORAGE&&event.key!==null)return;
   try{const data=readSaved();if(data)adopt(data);else if(!localStorage.getItem(STORAGE)){snapshot.current.saving=false;setSaving(false);setFamily(f=>withoutChildContext(f));setChoice({...defaultChoice});}}catch{}
  };
  window.addEventListener('storage',sync);setLoaded(true);return()=>{window.removeEventListener('popstate',onPop);window.removeEventListener('storage',sync);};
 },[]);
 useEffect(()=>{
  const previous=snapshot.current;
  if(previous.choice===choice&&previous.learning===learning)return;
  snapshot.current={...previous,choice,learning};
  if(!loaded||!saving)return;
  try{
   const current=readSaved();if(!current)return;
   const changes=<T extends object>(before:T,after:T)=>Object.fromEntries(Object.entries(after).filter(([key,value])=>before[key as keyof T]!==value));
   write({family:current.family,choice:{...current.choice,...changes(previous.choice,choice)},learning:{...current.learning,...changes(previous.learning,learning)}});
  }catch{setSaveError('Your latest changes could not be saved. Download your notes or a backup before leaving.');}
 },[choice,learning,saving,loaded]);
 useEffect(()=>{
  if(!loaded)return;
  const initial=firstRoute.current;firstRoute.current=false;
  currentScrollKey.current='';
  let frame=0;const opened:HTMLDetailsElement[]=[];
  const timer=setTimeout(()=>{
   const resume=pendingContinuation.current;pendingContinuation.current=null;
   const raw=window.location.hash.slice(1);
   let fragment=raw;try{fragment=decodeURIComponent(raw);}catch{}
   const id=resume&&route.view==='article'&&route.id===resume.articleId?`section-${resume.sectionId}`:fragment;
   const target=id&&document.getElementById(id);
   if(target){
    for(let d=target.closest('details');d;d=d.parentElement?.closest('details')??null){
     if(!d.open){d.dataset.jumpOpen='';d.open=true;opened.push(d);}
    }
    frame=requestAnimationFrame(()=>{
     target.scrollIntoView({block:'start',behavior:'instant'});
     const focus=target.closest('details')?.querySelector<HTMLElement>('summary')??target.querySelector<HTMLElement>('h2,h3')??target;
     if(!focus.hasAttribute('tabindex')&&!focus.matches('summary'))focus.tabIndex=-1;
     focus.focus({preventScroll:true});
     frame=requestAnimationFrame(()=>opened.forEach(d=>delete d.dataset.jumpOpen));
    });
   }else if(scrollEnabled.current&&scrollKey&&!raw&&(offsets.current[scrollKey]??readOffsets()[scrollKey])>0){
    window.scrollTo({top:offsets.current[scrollKey]??readOffsets()[scrollKey],behavior:'instant'});
   }else if(!initial){
    mainRef.current?.querySelector<HTMLElement>('h1')?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
   }
   currentScrollKey.current=scrollKey;
  },0);
  return()=>{clearTimeout(timer);cancelAnimationFrame(frame);opened.forEach(d=>delete d.dataset.jumpOpen);};
 },[route.view,route.view==='help'?'':route.id,loaded]);
 useEffect(()=>{if(loaded&&currentScrollKey.current)currentScrollKey.current=scrollKey;},[loaded,scrollKey]);

 useEffect(()=>{
  let closed:HTMLDetailsElement[]=[];
  const beforePrint=()=>{closed=Array.from(document.querySelectorAll<HTMLDetailsElement>('.article-page details, .children-area details')).filter(d=>!d.open&&!d.classList.contains('reviewer-workspace'));closed.forEach(d=>d.open=true);};
  const afterPrint=()=>{closed.forEach(d=>d.open=false);closed=[];};
  window.addEventListener('beforeprint',beforePrint);window.addEventListener('afterprint',afterPrint);
  return()=>{window.removeEventListener('beforeprint',beforePrint);window.removeEventListener('afterprint',afterPrint);};
 },[]);
 useEffect(()=>{
  const shortcut=(event:KeyboardEvent)=>{
   if((event.target as Element|null)?.closest('input,textarea,select,[contenteditable]'))return;
   if((event.key==='/'&&!event.metaKey&&!event.ctrlKey)||((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k')){
    event.preventDefault();setMenu(false);setSearchOpen(true);
   }
  };
  window.addEventListener('keydown',shortcut);return()=>window.removeEventListener('keydown',shortcut);
 },[]);
 useEffect(()=>{
  if(!menu)return;
  const onEscape=(event:KeyboardEvent)=>{if(event.key==='Escape'){setMenu(false);document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();}};
  window.addEventListener('keydown',onEscape);return()=>window.removeEventListener('keydown',onEscape);
 },[menu]);
 // Motion decorates rendered content without gating reading or interactions.
 useEffect(()=>{if(mainRef.current)return startSiteMotion(mainRef.current);},[]);
 const navigate=(view:string,id?:string,q?:string,audience?:SiteRoute['audience'],fragment?:string,pathwayQuery?:string)=>{if(view==='pathway'){view='start';fragment='reading-list';}recordReading.current();if(view==='search'){setSearchOpen(true);setMenu(false);return;}setSearchOpen(false);setJournalNotice('');setSaveIntent(null);if(view==='children'&&route.view==='article'&&conditions.some(a=>a.id===route.id))setChoice(c=>({...c,diagnosis:route.id}));if(view!=='conditions')setConditionFilter(0);if(view==='article'&&id==='normal-circulation'){view='heart';id=undefined;}
  const url=href(view,id,audience)+(pathwayQuery?'?'+pathwayQuery:'')+(fragment?'#'+fragment:'');
  const nextRoute:SiteRoute={view,id:id||'',q:q||'',...(pathwayQuery?{pathwayQuery}:{}),...(audience?{audience}:{})};
  const commitRoute=()=>{window.history.pushState(routeHistoryState(view,q),'',url);setRoute(nextRoute);setSearch(q||'');if(view==='glossary')setGlossarySearch(null);setMenu(false);};
  const routeChanged=view!==route.view||(id||'')!==route.id||audience!==route.audience;
  const prefersReduced=typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const startTransition=typeof document!=='undefined'?(document as Document&{startViewTransition?:(cb:()=>void)=>unknown}).startViewTransition:undefined;
  if(routeChanged&&!prefersReduced&&typeof startTransition==='function'){
   try{startTransition.call(document,()=>{flushSync(commitRoute);});}
   catch{commitRoute();}
  }else{commitRoute();}};
 const link=(view:string,children:ReactNode,id?:string,className?:string,audience?:SiteRoute['audience'],fragment?:string,pathwayQuery?:string)=><a aria-label={className==='notebook-link'?'Open your family Journal':undefined} href={(view==='pathway'?'/start':href(view,id,audience))+(pathwayQuery?'?'+pathwayQuery:'')+(view==='pathway'?'#reading-list':fragment?'#'+fragment:'')} className={className} aria-current={route.view===view&&(route.id===(id??'')||!id&&view!=='glossary')?'page':undefined} onClick={(e:MouseEvent<HTMLAnchorElement>)=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();navigate(view,id,undefined,audience,fragment,pathwayQuery);}}}>{children}</a>;
 const requestSaving=(intent:SaveIntent)=>{
  intentFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
  setChoiceError('');setSaveIntent(intent);
 };
 const closeChoice=()=>{setSaveIntent(null);requestAnimationFrame(()=>intentFocus.current?.focus({preventScroll:true}));};
 const enableSaving=(next:FamilyState,onComplete?:(ok:boolean)=>void):boolean|'pending'=>{
  const writeNow=()=>{try{write({family:next,choice,learning});setUnreadableSave('');return true;}catch{return false;}};
  if(!unreadableSave)return writeNow();
  setConfirmRequest({
   title:'Replace previous saved Journal?',
   message:'Download your previous saved copy first if you want to keep it. Replacing it will overwrite the unreadable saved copy in this browser.',
   cancelLabel:'Keep previous saved copy',
   confirmLabel:'Replace saved copy',
   danger:true,
   onConfirm:()=>{onComplete?.(writeNow());},
   onCancel:()=>{onComplete?.(false);},
  });
  return 'pending';
 };
 const nextWithIntent=(intent:SaveIntent)=>{
  if(intent.key==='starters')return addStarterQuestions(family);
  if(intent.slugs)return saveGuideSlugs(family,intent.slugs);
  if(intent.question)return appendQuestion(family,intent.question);
  if(intent.bookmark&&!family.bookmarks.includes(intent.bookmark))return {...family,bookmarks:[...family.bookmarks,intent.bookmark]};
  return family;
 };
 const prompt=(key:string)=>saveIntent?.key===key&&<DeviceSaveChoice key={key} error={choiceError} onCancel={closeChoice} onChoose={persistChoice=>{
  const intent=saveIntent;
  const next=nextWithIntent(intent);
  const finish=(ok:boolean)=>{
   if(persistChoice&&!ok){setChoiceError('Device saving could not be turned on. Your selection is still here; you can keep it for this visit.');return;}
   if(!persistChoice){setVisitOnlyApproved(true);changeFamily(next);}
   closeChoice();
   if(intent.key==='starters'){setNotice(persistChoice?'3 starter questions added to your Journal.':'3 starter questions added for this visit only.');return;}
   if(intent.slugs){setNotice(`${persistChoice?'Saved':'Kept'} ${new Set(intent.slugs).size} guides ${persistChoice?'to':'in'} your Journal${persistChoice?'.':' for this visit only.'}`);return;}
   const item=intent.question?'Question':'Guide';
   const message=persistChoice?`${item} saved on this device.`:`${item} kept for this visit only. It will be lost if you refresh or close this page.`;
   if(intent.question){setJournalNotice(message);setNotice(message);}else setNotice(message);
  };
  if(persistChoice){
   const result=enableSaving(next,finish);
   if(result==='pending')return;
   finish(result);
   return;
  }
  finish(true);
 }} />;
 const saveQuestion=(question:FamilyState['questions'][number],appointmentId='',key='journal-question')=>{
  if(!loaded||!question.text.trim())return false;
  if(hasQuestion(appointmentId?appointmentQuestions(family,appointmentId):family.questions,question.text)){setJournalNotice('This question is already in your Journal.');return false;}
  const intent={key,question:{...question,appointmentId}};
  if(!saving&&!visitOnlyApproved){requestSaving(intent);return false;}
  const next=nextWithIntent(intent);
  if(saving){
   try{persist(next);}
   catch{setJournalNotice('Could not save this question. Try again.');return false;}
   setJournalNotice(appointmentId?'Question saved to the appointment.':'Question saved. You can assign it to an appointment in your Journal.');
   if(route.view==='glossary')setNotice('Question added to your Journal.');
   return true;
  }
  changeFamily(next);
  setJournalNotice(appointmentId?'Question kept for this visit in the appointment.':'Question kept for this visit only.');
  setNotice('Question kept for this visit only.');
  return true;
 };
 const removeQuestion=(text:string)=>{
  if(!loaded)return;
  const key=questionKey(text);
  if(!key)return;
  const next={...family,questions:family.questions.filter(q=>questionKey(q.text)!==key)};
  if(next.questions.length===family.questions.length)return;
  if(changeFamily(next)){
   const message='Question removed from your Journal.';
   setJournalNotice(message);
   setNotice(message);
  }
 };
 const addQuestion=(text:string,key?:string)=>{
  const article=route.view==='glossary'?undefined:articles.find(a=>a.id===(route.view==='heart'?'normal-circulation':route.id));
  saveQuestion({id:makeId(),text,note:'',...(article?{context:{articleId:article.id,articleTitle:article.title,sectionId:article.sections[0].id,sectionTitle:article.sections[0].title}}:{})},'',key);
 };
 const toggleBookmark=(id:string,key='article-bookmark')=>{
  if(!loaded)return;
  const removing=family.bookmarks.includes(id);
  if(!saving&&!visitOnlyApproved&&!removing){requestSaving({key,bookmark:id});return;}
  const next={...family,bookmarks:removing?family.bookmarks.filter(b=>b!==id):[...family.bookmarks,id]};
  try{
   if(saving)persist(next);else changeFamily(next);
   setNotice(removing?'Guide removed from your saved guides.':saving?'Guide saved on this device.':'Guide kept for this visit only.');
  }
  catch{setNotice('Could not update the saved guide. Try again.');}
 };
 const savingChange=(enabled:boolean)=>{
  if(enabled){
   const report=(ok:boolean)=>{
    if(ok)setNotice('Device saving is on. Your Journal stays in this browser.');
    else setNotice('Device saving could not be turned on. Your Journal has not been replaced.');
   };
   const result=enableSaving(family,report);
   if(result!=='pending')report(result);
  }else{
   setConfirmRequest({
    title:'Turn off device saving?',
    message:'This removes the saved Journal copy from this browser. Download a JSON backup first if you want to keep a copy.',
    cancelLabel:'Keep device saving on',
    confirmLabel:'Turn off saving',
    danger:true,
    onConfirm:()=>{
     try{localStorage.removeItem(STORAGE);clearOffsets();snapshot.current.saving=false;setSaving(false);setFamily(f=>withoutChildContext(f));setChoice({...defaultChoice});setNotice('Device saving is off. Your Journal is kept for this visit only.');}
     catch{setNotice('The saved copy could not be removed. Device saving is still on. Clear this website’s data in your browser settings.');}
    },
   });
  }
 };
 const reset=()=>{
  setConfirmRequest({
   title:'Reset all Journal data?',
   message:'This permanently erases your questions, notes, bookmarks, reading progress and choices, including saved information on this device.',
   cancelLabel:'Keep my Journal',
   confirmLabel:'Erase all data',
   danger:true,
   onConfirm:()=>{
    snapshot.current.saving=false;clearOffsets();setFamily({...initialFamilyState,questions:[],bookmarks:[]});setSaveIntent(null);setJournalNotice('');setChoice({...defaultChoice});setSaving(false);setVisitOnlyApproved(false);setSearch('');setGlossarySearch(null);setClinicLetterOnly(false);setDirectoryQueries({});setLearning({...initialLearningState,completed:[],reviewerComments:[]});setRoute(r=>({...r,q:''}));setResetGeneration(n=>n+1);window.history.replaceState(routeHistoryState(route.view),'',href(route.view,route.id||undefined,route.audience)+window.location.hash);
    try{localStorage.removeItem(STORAGE);setNotice('Your Journal and learning choices have been reset. Device saving is off.');}
    catch{setNotice('Current information was reset. Saved information could not be erased; remove this site’s data in your browser settings.');}
   },
  });
 };
 const sourceList=(ids:string[],compact=false)=><ul className={compact?'inline-sources':'source-list'}>{uniqueSourceIds(ids,sourcesById).map(id=>{const s=sourcesById.get(id);return s?<li key={id}><a href={s.url} target="_blank" rel="noreferrer">{s.publisher}: {s.title}<span className="external" aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span></a>{!compact&&<p className="muted">Accessed {checkedDate(s.accessed)}</p>}</li>:<li key={id}>Source record pending: {id}</li>;})}</ul>;
 const bookmarkIcon=<svg aria-hidden="true" width="17" height="19" viewBox="0 0 20 22" fill="none"><path d="M5 3h10a1 1 0 0 1 1 1v15l-6-4-6 4V4a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>;
 const articleCard=(a:Article,audience?:SiteRoute['audience'],stageCard=false)=>{
  const saved=family.bookmarks.includes(a.id),key=`${stageCard?'stage':'card'}-${a.id}`;
  const condition=a.category==='condition';
  const stage=stageCard?startCards[a.id as keyof typeof startCards]:undefined;
  const bookmark=<button className="guide-save" type="button" aria-label={saved?`Remove ${a.title} from Journal`:`Save ${a.title} to Journal`} aria-pressed={saved} onClick={()=>toggleBookmark(a.id,key)}>{bookmarkIcon}</button>;
  const title=<h3>{link('article',a.title,a.id,undefined,audience)}</h3>;
  const pictogram=stage||a.category==='start'?<StartStagePictogram articleId={a.id}/>:condition?<ConditionPictogram articleId={a.id}/>:a.category==='hospital'?<HospitalPictogram articleId={a.id}/>:a.category==='life'?<LifePictogram articleId={a.id}/>:<span className="guide-pictogram" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M32 19c-6-5-15-7-23-5v32c8-2 17 0 23 5 6-5 15-7 23-5V14c-8-2-17 0-23 5Zm0 0v32M16 25l9 2m-9 7 9 2m23-11-9 2m9 7-9 2"/></svg></span>;
  return <article className={stage?'article-card start-stage-card':'article-card'} key={a.id}>
   <div className="card-top">{pictogram}{bookmark}</div>
   {prompt(key)}{condition&&<span className="condition-group-label" data-condition-tone={conditionTone(a.id)}>{conditionGroupLabel(a.id)}</span>}{title}{stage?<><p>{stage.lead}</p><ul className="start-stage-points">{stage.points.map(([label,copy])=><li key={label}><strong>{label}</strong> {copy}</li>)}</ul><div className="card-bottom button-row">{link('article',a.id==='pregnancy-diagnosis'?'Read pregnancy guide →':'Read after-birth guide →',a.id,'button')}<a className="text-button" href="#reading-list" onClick={()=>{updatePathway({...pathwayChoice,stage:a.id==='pregnancy-diagnosis'?'pregnancy':'new-diagnosis'});document.getElementById('reading-list')?.focus();}}>See {a.id==='pregnancy-diagnosis'?'pregnancy':'after-birth'} reading list ↓</a></div></>:<><p>{a.summary}</p><div className="card-bottom">{link('article',<>Read the guide <span aria-hidden="true">→</span></>,a.id,'card-action',audience)}</div></>}
  </article>;
 };
 const updatePathway=(next:LearningChoice)=>{
  const pathwayQuery=readingQuery(next);
  window.history.replaceState(window.history.state,'','/start?'+pathwayQuery+'#reading-list');
  setRoute(r=>({...r,pathwayQuery}));
 };
 const useContext=(c:LearningChoice)=>{if(!changeFamily(setChildContext(family,c.diagnosis,c.stage))){setNotice('Your choices changed for this visit but could not be saved on this device.');return;}setNotice(saving?'Your condition and stage have been updated.':'Your choices are set for this visit only.');};
 const forgetContext=()=>{if(!changeFamily(clearChildContext(family))){setNotice('Your choices cleared for this visit but the saved copy could not be updated.');return;}setNotice('Your condition and stage have been cleared.');};
 const jumpToReadingList=()=>{
  const el=document.getElementById('reading-list');
  if(!el)return;
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  el.focus({preventScroll:true});
 };
 const clearHubContext=()=>{
  forgetContext();
  if(route.view==='start'&&route.pathwayQuery){
   window.history.replaceState(window.history.state,'','/start');
   setRoute(r=>({...r,pathwayQuery:undefined}));
  }
 };
 const journalContext=<JournalContext conditions={conditions} choice={readingChoice('',child,defaultChoice,conditions)} summary={summary} onSave={useContext} onClear={forgetContext}/>;
 const saveList=(slugs:string[])=>{
  if(!loaded)return;
  if(!saving&&!visitOnlyApproved){requestSaving({key:'reading-list',slugs});return;}
  const next=saveGuideSlugs(family,slugs);
  if(saving){
   try{persist(next);setNotice(`Saved ${new Set(slugs).size} guides to your Journal.`);}
   catch{setNotice('Could not save this reading list. Try again.');}
   return;
  }
  changeFamily(next);
  setNotice(`Kept ${new Set(slugs).size} guides in your Journal for this visit only.`);
 };
 const addStarters=()=>{
  if(!loaded)return;
  if(!saving&&!visitOnlyApproved){requestSaving({key:'starters'});return;}
  const next=addStarterQuestions(family);
  if(next===family)return;
  if(changeFamily(next))setNotice(saving?'3 starter questions added to your Journal.':'3 starter questions added for this visit only.');
 };
 const copyList=async()=>{updatePathway(pathwayChoice);const okMsg='Reading list link copied. Includes your selected condition, stage and audience — no Journal notes.',failMsg='Copy the address from your browser to share this reading list (no Journal notes are included).';try{await navigator.clipboard.writeText('https://heartupclose.co.uk/start?'+readingQuery(pathwayChoice)+'#reading-list');setNotice(prev=>prev===okMsg?okMsg+'\u00A0':okMsg);}catch{setNotice(prev=>prev===failMsg?failMsg+'\u00A0':failMsg);}};
 const choiceForm=()=><form className="choice-form pathway-filter-bar" onSubmit={e=>{e.preventDefault();if(!loaded)return;updatePathway(pathwayChoice);useContext(pathwayChoice);setChoice(c=>({...c,audience:pathwayChoice.audience}));}}><h2 className="sr-only">Your selections</h2><div className="pathway-controls-grid"><ContextFields conditions={conditions} choice={pathwayChoice} onChange={updatePathway} prefix=""/><fieldset><legend>Who is reading?</legend><div className="audience-options">{(['parents','children'] as const).map(a=><label key={a} className={pathwayChoice.audience===a?'is-selected':undefined}><input type="radio" name="audience" checked={pathwayChoice.audience===a} onChange={()=>updatePathway({...pathwayChoice,audience:a})}/> {a==='parents'?'Parent or carer':'With a child'}</label>)}</div></fieldset></div><div className="pathway-filter-footer"><button type="submit" className="button secondary button-sm">Use this condition and stage across the site</button></div></form>;
 const contexts:Record<string,string>={start:startNavLabel,conditions:'Heart conditions',hospital:'Hospital & Care',life:'Everyday life',glossary:'Glossary',sources:'Sources & review',about:'About',support:'Family support',prepare:'Journal',bookmarks:'Saved guides',review:'Review',help:'When to get help',children:'For children'};
 const heading=(title:string,lead?:ReactNode,controls?:ReactNode)=><PageHeader title={title} lead={lead} home={link('home','Home')} section={contexts[route.view]&&<span aria-current="page">{contexts[route.view]}</span>} controls={controls}/>;
 const setGuideAudience=(child:boolean,view:'article'|'heart',id?:string)=>{
  setSaveIntent(null);
  const audience=child?'children':'parents';
  if(id&&conditions.some(condition=>condition.id===id))setChoice(c=>({...c,diagnosis:id,audience}));
  window.history.replaceState(window.history.state,'',href(view,id,audience)+window.location.hash);
  setRoute(r=>({...r,audience}));
 };
 const guideCompanion=(article:Article)=><JournalCompanion key={article.id} state={family} saving={saving} visitOnly={hasVisitItems&&!saving} loaded={loaded} bookmarked={family.bookmarks.includes(article.id)} saveError={saveError} articleId={article.id} feedback={journalNotice} onSaveGuide={()=>toggleBookmark(article.id,'companion-bookmark')} savePrompt={prompt('companion-bookmark')} questionPrompt={prompt('journal-question')} journalLink={link('prepare',saving||hasVisitItems?'Open Journal →':'About your Journal →',undefined,'journal-companion-link')} onQuestion={(text,appointmentId)=>saveQuestion({...captureQuestion(article,article.sections[0].id),text:text.trim(),appointmentId},appointmentId)}/>;
 const currentArticle=route.view==='article'?articles.find(a=>a.id===route.id):undefined;
 const guide=route.view==='heart'?usualHeart:currentArticle;
 const structuredData=pageStructuredData(route,guide,sourcesById);
 const childCopy=route.view==='children'||route.view==='heart'&&route.audience==='children'||currentArticle?.category==='condition'&&route.audience==='children';
 useEffect(()=>{
  const {title,description,canonicalUrl,publicPage}=pageDetails(route,currentArticle);
  const {index,follow}=pageRobots(route,publicPage,allowIndexing);
  document.title=title;
  for(const [selector,value] of [['meta[name="description"]',description],['meta[name="twitter:title"]',title],['meta[name="twitter:description"]',description],['meta[property="og:title"]',title],['meta[property="og:description"]',description],['meta[property="og:url"]',canonicalUrl],['meta[property="og:type"]',currentArticle?'article':'website'],['meta[name="robots"]',`${index?'index':'noindex'}, ${follow?'follow':'nofollow'}`]])document.querySelector(selector)?.setAttribute('content',value);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href',canonicalUrl);
 },[route,currentArticle,allowIndexing]);
 const trackSection=(article:Article,sectionId:string)=>{if(learning.trackReading)setLearning(s=>({...s,lastArticle:article.id,lastSection:sectionId}));};
 useEffect(()=>{if(currentArticle&&learning.trackReading)setLearning(s=>s.lastArticle===currentArticle.id?s:{...s,lastArticle:currentArticle.id,lastSection:currentArticle.sections[0]?.id||''});},[currentArticle,learning.trackReading]);
 let content:ReactNode;
 if(route.view==='home'){
  const returning=Boolean(saving&&(family.appointments?.length||family.questions.length));
  content=<>
  <section className="home-hero"><div className="hero-copy"><PageHeader landing title={<>Understand your child’s heart,<br/><em>one step at a time.</em></>} lead="Understand the diagnosis, see how blood flows, and prepare questions for your child’s appointments."/><div className="button-row">{link('conditions',<>Find your child’s condition <span aria-hidden="true">→</span></>,undefined,'button')}</div></div><div className={`hero-choice parent-start-card ${returning?'returning-start-card':''}`}>{!returning&&<p className="eyebrow">Where to begin</p>}<h2>{returning?'Pick up where you left off':'What do you need today?'}</h2>{returning?<>{link('prepare',<div className="home-journal-link"><span className="eyebrow">Your Journal</span><strong>{appointmentJournal(family).upcoming[0]?.label??'Your appointments and questions'}</strong><span>{appointmentJournal(family).upcoming[0]?.date?new Date(`${appointmentJournal(family).upcoming[0].date}T12:00:00`).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):`${family.appointments?.length??0} appointments · ${family.questions.length} saved questions`}</span><span className="home-journal-arrow" aria-hidden="true">→</span></div>,undefined,'home-journal')}<div className="home-quick-guides">{link('start','Understanding a diagnosis',undefined,'start-task')}{link('hospital','Hospital & Care',undefined,'start-task')}{link('life','Everyday life',undefined,'start-task')}</div></>:<>{link('start','New to a diagnosis?',undefined,'start-task')}{link('hospital','Preparing for hospital?',undefined,'start-task')}{link('life','Questions about everyday life?',undefined,'start-task')}</>}{summary?<div className="child-shortcuts"><div className="child-shortcuts-header"><span className="eyebrow">Saved for your child</span><div className="context-actions">{link('start','Change',undefined,'text-button',undefined,'reading-list')}<button type="button" className="text-button" onClick={forgetContext}>Clear</button></div></div><p className="child-shortcuts-summary">{summary}</p>{savedCondition&&<div className="child-shortcuts-links">{link('article',<>{savedCondition.title} guide <span aria-hidden="true">→</span></>,savedCondition.id,'child-shortcut-guide')}{link('help','Urgent signs',savedCondition.id,'child-shortcut-help')}</div>}</div>:link('start','Build a reading list for your child’s condition and stage',undefined,'quiet-link',undefined,'reading-list')}</div></section>

  <section className="heart-feature"><div className="heart-feature-art"><HeartMark large/><p>One heart.<br/>A whole world to understand.</p></div><div><p className="eyebrow">Begin with the basics</p><h2>A clearer picture of<br/>how the heart works.</h2><p>Follow the usual journey of blood through the heart, lungs and body. See what each chamber and blood vessel does.</p>{link('heart',<>Explore the heart <span aria-hidden="true">→</span></>,undefined,'button secondary')}</div></section>
  <section className="home-pair"><div className="children-teaser"><TeaserWatermark kind="children"/><p className="eyebrow">For little learners · ages 6–10</p><h2>Big questions.<br/>Little heart explorers.</h2><p>Explore hospital kit, heart scans and feelings together.</p>{link('children',<>Explore together <span aria-hidden="true">→</span></>,undefined,'button secondary')}</div><div className="notes-teaser"><TeaserWatermark kind="journal"/><p className="eyebrow">Your family Journal</p><h2>Make space for<br/>your next conversation.</h2><p>Keep appointments, questions and answers together in your private Journal.</p>{link('prepare',<>Prepare for your next appointment <span aria-hidden="true">→</span></>,undefined,'button secondary')}</div></section>
 </>;
 }
 else if(route.view==='heart')content=<ParentGuide childMode={route.audience==='children'} onChildModeChange={child=>setGuideAudience(child,'heart')} journalCompanion={guideCompanion(usualHeart)} article={usualHeart} articles={articles} link={link} card={articleCard} sources={sourceList} bookmarked={family.bookmarks.includes('normal-circulation')} savePrompt={prompt} savedQuestions={activeQuestions} savingQuestions={saving} questionsReady={loaded} onBookmark={()=>toggleBookmark('normal-circulation')} onQuestion={addQuestion} onRemoveQuestion={removeQuestion} onSectionQuestion={(section,title)=>{const a=usualHeart;saveQuestion(captureQuestion(a,section,title),'',`section-${section}`);}} onTrack={section=>trackSection(usualHeart,section)}/>;
 else if(Object.hasOwn(categories,route.view)){
  const path=route.view==='start'?buildPathway(articles,pathwayChoice):[];
  const category=categories[route.view as keyof typeof categories];
  const conditionIds=route.view==='conditions'?conditionFilters[conditionFilter].ids:null;
  const all=articles.filter(a=>a.category===category.category&&(!conditionIds||conditionIds.includes(a.id)));
  const filtering=Boolean(directorySearch.trim());
  const shown=filtering?searchArticles(all,directorySearch):all;
  const filter=route.view!=='start'&&<HeaderFilter id="directory-filter" label={route.view==='conditions'?'Find a condition by name or abbreviation':'Find a guide'} placeholder={route.view==='conditions'?'Search conditions or terms':'Search guides'} value={directorySearch} onChange={setDirectorySearch} count={shown.length} singular={route.view==='conditions'?'condition':'guide'} plural={route.view==='conditions'?'conditions':'guides'}/>;
  const categoryPills=route.view==='conditions'&&<div className="condition-filter-pills" role="group" aria-label="Filter conditions by type">{conditionFilters.map(({label},index)=><button key={label} type="button" aria-pressed={index===conditionFilter} onClick={()=>setConditionFilter(index)}>{label}</button>)}</div>;
  const empty=<div className="empty-state"><h2>No matching {route.view==='conditions'?'conditions':'guides'}</h2><p>Try a shorter word or another name for the {route.view==='conditions'?'condition':route.view==='hospital'?'test or procedure':'guide'}.</p><button type="button" className="button secondary" onClick={()=>{setDirectorySearch('');if(route.view==='conditions')setConditionFilter(0);}}>{conditionIds?'Clear filters':'Clear search'}</button></div>;
  const startersAdded=route.view==='start'&&addStarterQuestions(family)===family;
  const startHub=route.view==='start'?savedCondition:undefined;
  const startHelp=startHub?conditionHelp[startHub.id]:undefined;
  const savedStageLabel=child?.stage?stageNames[child.stage]:'';
  content=<>{startHub?heading(
    `Your ${savedShortName} hub`,
    <span className="start-hub-lead">
     <span className="start-hub-lead-label">{startHub.title}{savedStageLabel?` · ${savedStageLabel}`:''}</span>
     <span className="start-hub-lead-actions">
      <button type="button" className="text-button" onClick={jumpToReadingList}>Change</button>
      <button type="button" className="text-button" onClick={clearHubContext}>Clear</button>
     </span>
    </span>
   ):heading(category.title,category.intro,filter?<>{filter}{categoryPills}</>:undefined)}
   {(route.view==='hospital'||route.view==='life')?
    <GroupedGuideDirectory directory={route.view} shown={shown} card={article=>articleCard(article)} sources={sourceList} link={link}>{!shown.length&&empty}</GroupedGuideDirectory>
   :route.view==='start'?<>
    {startHub?<section className="start-condition-hub" aria-labelledby="start-hub-heading">
     <div className="start-hub-guide">
      <p className="eyebrow">Your child’s condition</p>
      <h2 id="start-hub-heading">{startHub.title}</h2>
      <p>{startHub.summary}</p>
      <div className="start-hub-actions">
       {link('article',<>Read full {savedShortName} guide <span aria-hidden="true">→</span></>,startHub.id,'button')}
       {link('article',<>Explore with a child <span aria-hidden="true">→</span></>,startHub.id,'quiet-link','children')}
      </div>
     </div>
     <div className="start-hub-help">
      <p className="eyebrow">When to get help</p>
      <h2>Signs to watch for with {savedShortName}</h2>
      <p className="start-hub-emergency"><strong>Call 999 in an emergency:</strong> sudden blue or grey colour, struggling to breathe, chest pain, dizziness or fainting, extreme sleepiness, floppiness or a very fast or irregular heartbeat.</p>
      <div className="start-hub-help-body">{startHelp?.paragraphs.map(text=><p key={text}>{text}</p>)}</div>
      {startHelp?.sources&&<ul className="inline-sources">{startHelp.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}<span className="external" aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>}
      <div className="start-hub-help-footer">{link('help',<>Full emergency &amp; NHS 111 guidance <span aria-hidden="true">→</span></>,startHub.id,'quiet-link')}</div>
     </div>
    </section>:<>
     <section className="start-diagnosis-section" aria-labelledby="start-diagnosis-heading"><h2 id="start-diagnosis-heading" className="sr-only">Choose your starting point</h2><div className="article-grid getting-started-cards">{all.map(a=>articleCard(a,undefined,true))}</div><details className="hub-overview-sources"><summary>Sources for this overview</summary>{sourceList(['g-nhs','g-antenatal'],true)}</details></section>
     <section className="start-questions-strip" aria-labelledby="start-questions-heading"><div className="start-questions-intro"><p className="eyebrow">Before your next appointment</p><h2 id="start-questions-heading">You do not need to remember everything at once</h2><p>Save three simple first questions to your private Family Journal — notes stay in this browser and are never sent to your care team.</p><div className="button-row">{startersAdded?<span className="start-questions-added">✓ Starter questions added</span>:<button className="button secondary button-sm" type="button" onClick={addStarters}>Add 3 starter questions to Journal</button>}{link('prepare','Open Family Journal →',undefined,'quiet-link')}</div>{prompt('starters')}</div><ol className="start-questions-list">{starterQuestions.map(q=><li key={q}>{q}</li>)}</ol></section>
    </>}
    <section id="reading-list" className="start-pathway-section" tabIndex={-1} aria-labelledby="start-reading-list-heading"><div className="start-pathway-header"><p className="eyebrow">Your learning pathway</p><h2 id="start-reading-list-heading">{startHub?'Your reading list':'Build a reading list for your child’s stage'}</h2><p>Choose a condition if your team has named one (or leave as “Not named yet”) for 3–4 focused next guides.</p></div>{choiceForm()}<section className="pathway-results" aria-label="Suggested reading"><div className="pathway-context"><div className="pathway-toolbar"><div className="button-row"><button type="button" className="text-button" onClick={()=>void copyList()}>Copy reading list link</button><button type="button" className="button secondary button-sm" onClick={()=>saveList(path.map(item=>item.article.id))}>Save reading list to Journal</button></div></div>{prompt('reading-list')}</div>{pathwayChoice.audience==='children'&&<div className="pathway-child"><h2>A place to learn together</h2><p>The children’s area is written for ages 6–10. Your grown-up can read the other guides with you.</p>{link('children','Visit the heart explorers',undefined,'button secondary')}</div>}<ol className="pathway-list">{path.map((item,i)=><li key={item.article.id}><p className="pathway-reason">{String(i+1).padStart(2,'0')}{item.reason!=='For this stage'&&` · ${item.reason}`}</p>{articleCard(item.article,['condition','heart'].includes(item.article.category)&&pathwayChoice.audience==='children'?'children':undefined,false)}</li>)}</ol></section></section>
    <nav className="start-next-steps audit-guide-links" aria-label="More ways to explore"><div className="button-row">{link('conditions','Browse heart conditions',undefined,'button secondary')}{link('heart','How blood flows through the heart →',undefined,'quiet-link')}{link('help','When to get help',undefined,'quiet-link')}</div></nav>
   </>:shown.length?<div className="article-grid">{shown.map(a=>articleCard(a))}{route.view==='conditions'&&conditionFilter===0&&!filtering&&<aside className="article-card conditions-helper-card" aria-labelledby="conditions-helper-title"><span className="conditions-helper-kicker">Starting point</span><h3 id="conditions-helper-title">{link('start','Not sure of the exact name yet?',undefined,undefined,undefined,'reading-list')}</h3><p>Start with your stage of diagnosis or choose “Not named yet” to build a calm first reading list.</p><div className="card-bottom"><span className="card-action" aria-hidden="true">Build a reading list <span aria-hidden="true">→</span></span></div></aside>}</div>:empty}
  </>;
 }
 else if(route.view==='children')content=<Children key={resetGeneration} header={heading('Hello, heart explorer.','Learn a little, ask a lot, and go at your own pace with your grown-up.')} heartStory={<ChildPicker conditions={conditions} initial={child?child.conditionSlug??'unknown':choice.diagnosis} heartLink={link('heart','Follow blood on a little journey.',undefined,undefined,'children')} onExplore={id=>navigate('article',id,undefined,'children')}/>}/>;

 else if(route.view==='article'&&currentArticle){const a=currentArticle;content=<ParentGuide key={a.id} childMode={route.audience==='children'} onChildModeChange={child=>setGuideAudience(child,'article',a.id)} journalCompanion={guideCompanion(a)} article={a} articles={articles} link={link} card={articleCard} sources={sourceList} savePrompt={prompt} savedQuestions={activeQuestions} savingQuestions={saving} questionsReady={loaded} bookmarked={family.bookmarks.includes(a.id)} onBookmark={()=>toggleBookmark(a.id)} onQuestion={addQuestion} onRemoveQuestion={removeQuestion} onSectionQuestion={(section,title)=>{const question=captureQuestion(a,section,title);saveQuestion(question,'',`section-${section}`);}} onTrack={section=>trackSection(a,section)}/>;}
 else if(route.view==='prepare'||route.view==='bookmarks'){
  const savedJournalGuides=family.bookmarks.map(id=>articles.find(a=>a.id===id)).filter((a):a is Article=>!!a);
  const journalLoading=<p role="status">Opening your Journal…</p>;
  const isBookmarks=route.view==='bookmarks';
  content=!loaded?<>{heading(isBookmarks?'Saved guides':'Your Journal')}<p role="status">{isBookmarks?'Opening your saved guides…':'Opening your Journal…'}</p></>:!saving&&!hasVisitItems?<>{heading(isBookmarks?'Saved guides':'Your Journal',isBookmarks?'Guides you want to return to.':'Keep your appointments, questions and answers together.')}
  <div className="journal-gate-grid"><div className="journal-gate-main"><section className="journal-gate-content"><div className="notebook-privacy"><h2>Only on this device</h2><p>{isBookmarks?'Your saved guides stay in this browser. Nothing is shared with us or your care team, and there is no account or cloud upload.':'Nothing you write is shared with us or your care team. Your Journal is saved only in this browser. There is no account or cloud upload.'}</p></div><button type="button" className="button" onClick={()=>savingChange(true)}>{isBookmarks?'Turn on device saving for guides':'Turn on device saving and open Journal'}</button><p className="notebook-gate-note">{isBookmarks?'Use a personal device. Clearing browser data can erase your saved guides. Turning saving off removes the saved copy.':'Use a personal device. Clearing browser data can erase your notes. Turning saving off removes its saved copy.'}</p>{route.view==='prepare'&&unreadableSave&&<div className="saved-copy-recovery"><p>Your previous saved Journal could not be read. Keep a copy before replacing it.</p><button type="button" className="button secondary" onClick={()=>{const url=URL.createObjectURL(new Blob([unreadableSave],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='heart-up-close-recovered-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}}>Download previous saved copy</button></div>}</section>{route.view==='prepare'&&<Suspense fallback={journalLoading}><FamilyTools state={family} articles={articles} suggestions={[]} onChange={changeFamily} onRestore={enableSaving} backupOnly deviceSaving={false}/></Suspense>}</div><aside className="journal-gate-preview" aria-labelledby="journal-preview-title"><div className="journal-preview-head"><JournalPreviewPictogram/><div><p className="eyebrow">Private on this device</p><h2 id="journal-preview-title">{isBookmarks?'What your saved guides include':'What your Journal includes'}</h2></div></div><ul className="journal-preview-list">{isBookmarks?<><li><strong>Quick return to guides</strong> — bookmark any condition, hospital or everyday-life guide while you read.</li><li><strong>Ready before clinic visits</strong> — keep key explanations together for your next appointment.</li><li><strong>Works alongside your Journal</strong> — saved guides appear in your Journal overview whenever you need them.</li><li><strong>No account needed</strong> — stored only in this browser, with full control to turn saving off at any time.</li></>:<><li><strong>Appointments &amp; clinic visits</strong> — keep dates, hospital locations and key notes in one calm place.</li><li><strong>Questions &amp; answers</strong> — save questions from any guide and jot down what your cardiac team says.</li><li><strong>Saved guides &amp; one-page sheets</strong> — bookmark guides to return to or print a clean appointment sheet.</li><li><strong>Backups under your control</strong> — download a private JSON backup or restore one on another device.</li></>}</ul></aside></div></>:<>{route.view==='prepare'?<Suspense fallback={journalLoading}><FamilyTools key={resetGeneration} contextSummary={journalContext} home={link('home','Home')} savedGuides={<section className="journal-saved-guides" aria-labelledby="journal-guides-title"><div className="journal-section-head"><h2 id="journal-guides-title">Saved guides</h2>{savedJournalGuides.length>0&&<span className="journal-count-pill">{savedJournalGuides.length}</span>}</div>{savedJournalGuides.length?<ul className="journal-guide-list">{savedJournalGuides.map(a=><li key={a.id}>{link('article',a.title,a.id)}<button type="button" className="guide-save" aria-pressed="true" aria-label={`Remove ${a.title} from Journal`} onClick={()=>toggleBookmark(a.id)}>{bookmarkIcon}</button></li>)}</ul>:<p className="muted">Select the bookmark icon on a guide card to add it here.</p>}</section>} articles={articles} state={family} deviceSaving={saving} onRestore={enableSaving} onChange={changeFamily} onOpenContext={context=>{pendingContinuation.current={articleId:context.articleId,sectionId:context.sectionId};navigate('article',context.articleId);}} suggestions={[...new Set([...(articles.find(a=>a.id===(activeQuestions.at(-1)?.context?.articleId??choice.diagnosis))?.questions??[]),'What happens next, and who should we contact with questions?','Could you explain that again in simpler words?'])]}><section className="journal-settings" aria-label="Device saving"><div className="notebook-device-bar"><p><strong>{saveError?'Changes not saved':saving?'Saved on this device':'Kept for this visit only'}</strong><span>{saveError||(saving?'Your notes stay in this browser. Nothing is shared with us.':'These items will be lost if you refresh or close this page.')}</span></p><button type="button" className="text-button" onClick={()=>savingChange(!saving)}>{saving?'Turn off saving':'Turn on device saving'}</button></div></section><button type="button" className="text-button danger" onClick={reset}>Reset all Journal data</button></FamilyTools></Suspense>:<>{heading('Saved guides','Guides you want to return to.')}<section className="bookmark-section">{family.bookmarks.length?<div className="article-grid">{family.bookmarks.map(id=>articles.find(a=>a.id===id)).filter((a):a is Article=>!!a).map(a=>articleCard(a))}</div>:<p>No saved guides yet. Select the bookmark icon on a guide card or use <strong>Save</strong> while reading. {link('conditions','Browse heart conditions')}.</p>}</section><section className="journal-settings" aria-label="Device saving"><div className="notebook-device-bar"><p><strong>{saveError?'Changes not saved':saving?'Saved on this device':'Kept for this visit only'}</strong><span>{saveError||(saving?'Your saved guides stay in this browser. Nothing is shared with us.':'These items will be lost if you refresh or close this page.')}</span></p><button type="button" className="text-button" onClick={()=>savingChange(!saving)}>{saving?'Turn off saving':'Turn on device saving'}</button></div></section></>}</>;
 }

 else if(route.view==='glossary'){
  const selected=findGlossaryTerm(route.id);
  if(selected){
   const q=selected.whyItMattersAndWhatToAsk?.suggestedQuestion?.trim();
   const key=`glossary-question-${route.id}`;
   content=<><PageHeader title={selected.term} home={link('home','Home')} section={link('glossary','Heart glossary')}/>
   <GlossaryEntry term={selected} slug={route.id} question={q&&<GuideQuestion question={q} saved={hasQuestion(activeQuestions,q)} saving={saving} ready={loaded} onAdd={()=>addQuestion(q,key)} onRemove={()=>removeQuestion(q)} prompt={prompt(key)}/>}
    related={<GlossaryDiscovery slug={route.id} articles={articles} link={link} relatedGuides={selected.relatedGuides}/>} sources={sourceList(selected.sourceIds,true)}/></>;
  }else if(route.id){
   content=<>{heading('We could not find that page','The address may have changed. Explore the glossary or return to the beginning.')}<div className="button-row">{link('glossary','Browse heart glossary',undefined,'button')}{link('home','Back to home',undefined,'quiet-link')}</div></>;
  }else{
   const value=glossarySearch??'';
   const terms=clinicLetterOnly?glossary.filter(t=>isClinicLetterTerm(t,glossaryId(t.term))):glossary;
   const result=searchGlossary(terms,value);
   const seenLetters=new Set<string>(),letters:string[]=[];
   const entries=result.map(t=>{const letter=t.term.trim().charAt(0).toUpperCase();const first=!seenLetters.has(letter);if(first){seenLetters.add(letter);letters.push(letter);}return {term:t,letter,first};});
   const controls=<div className="glossary-controls"><HeaderFilter id="glossary-search" label="Find a word" placeholder="Search words or abbreviations" value={value} onChange={setGlossarySearch} count={result.length} singular="term" plural="terms"/>
    <div className="condition-filter-pills"><button type="button" aria-pressed={clinicLetterOnly} onClick={()=>setClinicLetterOnly(on=>!on)}>Clinic-letter words &amp; abbreviations</button></div></div>;
   content=<>{heading('Heart terms in plain English','Find a plain English explanation for words you may hear.',controls)}
    {letters.length>0&&<nav className="glossary-az" aria-label="Jump to letter">{letters.map(letter=><a key={letter} href={`#glossary-letter-${letter}`}>{letter}</a>)}</nav>}
    {entries.length?<div className="glossary-results">{entries.map(({term:t,letter,first})=><article className="glossary-term" key={t.term} id={glossaryId(t.term)}>{first&&<span id={`glossary-letter-${letter}`} className="section-anchor"/>}<div className="glossary-term-head">{first&&<span className="glossary-letter-badge" aria-hidden="true">{letter}</span>}<h2>{link('glossary',t.term,glossaryId(t.term))}</h2></div><p>{glossaryPreview(t)}</p>
     {link('glossary',<>Read full entry<span className="sr-only">: {t.term}</span> <span aria-hidden="true">→</span></>,glossaryId(t.term),'quiet-link')}</article>)}</div>:<div className="empty-state"><h2>No matching terms</h2><p>Try a shorter word, or {link('search','search the guides')}.</p><div className="button-row">{value.trim()&&<button type="button" className="button secondary" onClick={()=>setGlossarySearch('')}>Clear search</button>}{clinicLetterOnly&&<button type="button" className="text-button" onClick={()=>setClinicLetterOnly(false)}>Search all terms</button>}</div></div>}</>;
  }
 }
 else if(route.view==='review'){const selected=articles.find(a=>a.id===route.id)||articles[0];content=<>{heading('Review workspace','Read a section and leave your own comment.')}<section className="panel reviewer-selector"><label htmlFor="review-guide">Choose a guide to review</label><GuideSelect id="review-guide" value={selected.id} onChange={e=>navigate('review',e.target.value)}>{articles.map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</GuideSelect><h2>{selected.title}</h2><p>{selected.summary}</p>{link('article','Open the full guide',selected.id,'quiet-link')}</section><ReviewerWorkspace key={selected.id} article={selected} comments={learning.reviewerComments} saving={saving} journalLink={link('prepare','Open Journal →',undefined,'quiet-link')} onChange={reviewerComments=>setLearning(s=>({...s,reviewerComments}))}/></>; }
 else if(route.view==='help')content=<>{heading('When to get help','For parents and carers of children with congenital heart disease.')}<UrgentHelp saved={!route.id&&!!savedCondition} selected={route.id||savedCondition?.id||'all'} onSelect={id=>{window.history.replaceState(window.history.state,'',href('help',id));setRoute(old=>({...old,id}));}}/></>;
 else if(route.view==='support')content=<>{heading('Support for your family','Find people to talk to and practical help for your family.')}<FamilySupportPage support={support} link={link}/></>;
 else if(route.view==='sources'){const matches=sourceRecords.filter(s=>[s.publisher,s.title,...s.topics].join(' ').toLowerCase().includes(directorySearch.toLowerCase().trim()));content=<>{heading('Sources & review','Find the original sources behind the guides.',<HeaderFilter id="source-filter" label="Find a source" placeholder="Search source, title or topic" value={directorySearch} onChange={setDirectorySearch} count={matches.length} singular="reference" plural="references"/>)}<SourceRegisterIntro standardsLink={link('about','Read our editorial standards',undefined,'quiet-link',undefined,editorialStandardsId)}/>{matches.length?<div className="source-register">{matches.map((s:Source)=><article key={s.id} className="source-record"><span className="eyebrow">{s.publisher}</span><h2><a href={s.url} target="_blank" rel="noreferrer">{s.title} <span className="external" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></h2><p>Accessed {checkedDate(s.accessed)}</p></article>)}</div>:<div className="empty-state"><h2>No matching references</h2><p>Try a publisher name or a shorter word.</p>{directorySearch.trim()&&<button type="button" className="button secondary" onClick={()=>setDirectorySearch('')}>Clear search</button>}</div>}</>; }
 else if(route.view==='about')content=<>{heading('About Heart Up Close','A UK educational resource to help families understand congenital heart conditions and prepare their own questions.')}<div className="about-prose"><EditorialStandards hasReviewedGuide={hasReviewedGuide} sourcesLink={link('sources','Explore the source register',undefined,'quiet-link')}/>
  <section><h2>Clear about its limits</h2><p>This is an educational resource, not medical advice. Do not use it to make decisions about a child’s treatment.</p><p>Every child’s heart and care are different. Your cardiac team is the right place for explanations about your child, their tests and what happens next.</p></section><section><h2>Scope and accessibility</h2><p><EditorialCopy text={'This first edition covers 14 selected congenital heart conditions and introductory family topics. It is not a complete catalogue. Linked sources and your team can help you explore further.'} limit={2}/></p><p>The accessibility target is WCAG 2.2 AA. The design supports keyboard use, clear labels, visible focus, readable contrast and reduced motion. This site has not had an independent accessibility audit or a full assistive-technology assessment, so conformance is not claimed.</p></section><section><h2>Privacy and your Journal</h2><p>We use cookie-free Cloudflare Web Analytics to see aggregate page visits and improve guides; no cookies, tracking profiles, or Journal notes are ever collected.</p><p>Journal notes stay in page memory until you refresh or close the page, or in this browser if you turn on device saving. They are never uploaded to our server, put in page URLs, or sent to a care team. There are no accounts or syncing between devices — open tabs in the same browser update together, and you can move your notes to another device by downloading and restoring a backup.</p><p>Downloaded backups may contain personal notes, so avoid identifying details and keep files private. Hosting providers process standard website requests. Using Find a place sends your location search to Photon (OpenStreetMap data) without any Journal notes; exporting to a calendar shares appointment details with the calendar you choose. External sites have their own privacy policies.</p>{link('prepare','Manage your Journal and device saving',undefined,'quiet-link')}</section></div></>;
 else content=<>{heading('We could not find that page','The address may have changed. Explore the guides or return to the beginning.')}<div className="button-row">{link('conditions','Browse heart conditions',undefined,'button')}{link('home','Back to home',undefined,'quiet-link')}</div></>;
 const primaryNavItems:[string,string][]=[['start',startNavLabel],['conditions','Heart conditions'],['hospital','Hospital & Care'],['life','Everyday life'],['children','For children'],['support','Family support'],['glossary','Glossary']];
 const renderNavLinks=()=>primaryNavItems.map(([view,label])=><Fragment key={view}>{link(view,label)}</Fragment>);
 return <div className="site-shell"><a className="skip-link" href="#main-content" onClick={()=>mainRef.current?.focus()}>Skip to content</a><header className={`site-header ${searchOpen?'search-is-open':''}`}><div className="header-inner">{link('home',<><HeartMark/><BrandWordmark/></>,undefined,'brand')}<div className="header-navigation"><nav className="desktop-nav" aria-label="Primary" inert={searchOpen}>{renderNavLinks()}</nav><NavSearch open={searchOpen} articles={articles} initialQuery={search} onClose={()=>setSearchOpen(false)} onArticle={id=>navigate('article',id)} onTerm={term=>navigate('glossary',glossaryId(term))} onHelp={()=>navigate('help')}/></div><div className="header-actions"><button type="button" className="search-trigger" aria-label="Search guides" aria-expanded={searchOpen} aria-controls="nav-search" onClick={()=>{setSearchOpen(!searchOpen);setMenu(false);}}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6"/><path d="m15 15 6 6" stroke="currentColor" strokeWidth="1.6"/></svg></button>{link('prepare',<><svg className="notebook-symbol" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg><span className="notebook-label">Your Journal</span>{family.questions.length>0&&<span className="notebook-count">{family.questions.length}</span>}</>,undefined,'notebook-link')}<button type="button" className="menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" onClick={()=>{setMenu(!menu);setSearchOpen(false);}}><span className="menu-label">{menu?'Close':'Menu'}</span> <span aria-hidden="true">{menu?'×':'≡'}</span></button></div></div>{menu&&<nav id="mobile-nav" className="mobile-nav" aria-label="Primary">{renderNavLinks()}</nav>}</header>{searchOpen&&<div className="search-scrim" aria-hidden="true"/>}<main id="main-content" data-surface-key={`${route.view}:${route.id}:${childCopy?'child':'parent'}`} tabIndex={-1} ref={mainRef} className={route.view==='home'?'home-main':route.view==='start'?'page-main start-page':'page-main'}>{structuredData&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(structuredData)}}/>}<EditorialCopyProvider route={route} child={childCopy} onFollow={(to,audience)=>navigate(to.view,to.id,undefined,audience,to.fragment)}>{content}</EditorialCopyProvider></main><div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{journalNotice===notice?'':journalNotice}</div><div className="global-notice" role="status" aria-live="polite" aria-atomic="true">{notice&&<><span>{notice}</span>{/Question added|Question saved|Question kept|starter questions|Guide saved|Guide kept|guides to your Journal|guides in your Journal/.test(notice)&&route.view!=='prepare'&&link('prepare','View Journal',undefined,'notice-link')}<button type="button" aria-label="Dismiss notification" onClick={()=>setNotice('')}>×</button></>}</div><footer className="site-footer"><div className="footer-top"><div>{link('home',<><HeartMark lazy/><BrandWordmark/></>,undefined,'brand')}<p>Education for families living with congenital heart conditions.</p></div><div><h2>Keep exploring</h2>{link('heart','How the heart works')}{link('glossary','Words, explained')}{link('children','For children')}{link('support','Family support')}</div><div><h2>About this project</h2>{link('about','About & privacy')}{link('sources','Sources & review')}</div><div><h2>Your space</h2>{link('prepare','Your Journal')}{link('bookmarks','Saved guides')}</div></div><div className="footer-bottom" data-nosnippet=""><p>Independent UK educational resource · {guide?.clinicalReview?.status==='reviewed'?'Review status is shown on each guide':'Independent clinical review pending'}</p><p>Not medical advice. In a life-threatening emergency, call 999.</p></div></footer><ConfirmDialog request={confirmRequest} onDismiss={()=>setConfirmRequest(null)}/></div>;
}
