'use client';
import {useEffect,useState,type ReactNode} from 'react';
import PageHeader from './PageHeader';
import GuideQuestion from './GuideQuestion';
import UsualHeartWithChild from './UsualHeartWithChild';
import type {FamilyState} from '../../content/learning-state';
import {readingParagraphs} from '../../content/reading-layout';
import {hasQuestion} from '../../content/notebook-actions';
import type {Article, Section, SectionBlock} from '../../content/schema';
import {guideReferenceIds} from '../../content/flow-source-records';
import {GuideFeedback,GuideReviewBadge} from './GuideReview';
import {pendingReviewNotice} from '../../content/clinical-review';
import {guideHub} from '../../content/page-details';
import {essentials,nextGuides} from '../../content/parent-experience';
import ConditionJourneyView from './ConditionJourneyView';
import {HospitalSummary} from './FamilyGuideStartingPoints';
import EditorialCopy,{renderRichEditorial} from './EditorialCopy';
import {matchesEditorialCopy} from '../../content/editorial-links';
import HospitalGuidePhoto from './HospitalGuidePhoto';
import ChildHeartStory from './ChildHeartStory';
import {lifeTone} from './LifePictogram';
import {HeartTermGlyph} from './EditorialMotifs';
import {conditionDetails,conditionPageGroups,type ConditionPageGroup} from '../../content/condition-page';

export default function ParentGuide({article:a,articles,link,card,sources,bookmarked,savedQuestions=[],onBookmark,onQuestion,onToggleQuestion,onRemoveQuestion,onTrack,journalCompanion,savePrompt,savingQuestions=true,questionsReady=true,childMode=false,onChildModeChange}: {
 childMode?:boolean;onChildModeChange?:(child:boolean)=>void;
 journalCompanion?:ReactNode;savePrompt?:(key:string)=>ReactNode;savingQuestions?:boolean;questionsReady?:boolean;article:Article;articles:Article[];link:(view:string,label:ReactNode,id?:string,className?:string,audience?:'parents'|'children',fragment?:string)=>ReactNode;
 card:(article:Article)=>ReactNode;sources:(ids:string[])=>ReactNode;bookmarked:boolean;savedQuestions?:FamilyState['questions'];
 onBookmark:()=>void;onQuestion:(question:string,key?:string)=>void;onSectionQuestion?:(section:string,title?:string)=>void;onToggleQuestion?:(question:string,key?:string)=>void;onRemoveQuestion?:(question:string)=>void;onTrack:(section:string)=>void;
}) {
 const condition=a.category==='condition',usual=a.id==='normal-circulation',hasChildMode=condition||usual;
 const showCompanion=!childMode&&Boolean(journalCompanion);
 const [storyJump,setStoryJump]=useState<{stage:'compare'|'tell'}>();
 const {view:categoryView,name:categoryLabel}=guideHub(a.category);
 const childStory=condition&&childMode;
 const displayTitle=childStory?a.title.replace(/\s+\([^)]*\)$/,''):a.title;
 const glance=condition?essentials[a.id]:undefined;
 const jumpParts=childStory?[['understand','Blood flow'],['questions','Questions']]:[['understand',hasChildMode?'Blood flow':'Overview'],...(!usual||!childMode?[['next',condition?'Care':usual?'Terms':'Next steps']]:[]),['questions','Questions']];
 useEffect(()=>{
  if(!childStory)return;
  const followHash=()=>{
   if(location.hash==='#guide-questions')setStoryJump({stage:'tell'});
   if(location.hash==='#guide-understand')setStoryJump({stage:'compare'});
  };
  followHash();window.addEventListener('hashchange',followHash);
  return()=>window.removeEventListener('hashchange',followHash);
 },[childStory]);
 const jumpTo=(id:string)=>{
  const hash='#guide-'+id;
  if(location.hash!==hash)history.pushState(history.state,'',hash);
  if(childStory){setStoryJump({stage:id==='questions'?'tell':'compare'});return;}
  const target=document.getElementById('guide-'+id);
  if(!target)return;
  const focus=target.querySelector<HTMLElement>('h2,h3')??target;
  focus.tabIndex=-1;focus.focus({preventScroll:true});target.scrollIntoView({block:'start'});
 };
 const controls=<div className="guide-header-controls">
  {hasChildMode&&<div className="guide-header-audience" role="group" aria-label="Choose who is reading"><button type="button" aria-pressed={!childMode} onClick={()=>onChildModeChange?.(false)}>For parents &amp; carers</button><button type="button" aria-pressed={childMode} onClick={()=>onChildModeChange?.(true)}>With a child</button></div>}
  <nav className="guide-header-links" aria-label="In this guide">{jumpParts.map(([id,label])=><a key={id} href={`#guide-${id}`} onClick={event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();jumpTo(id);}}>{label}</a>)}{link('help','When to get help',condition?a.id:undefined,'guide-help-link')}</nav>
 </div>;
 const actions=<><button type="button" className="page-utility" aria-pressed={bookmarked} onClick={onBookmark}><svg aria-hidden="true" width="16" height="18" viewBox="0 0 20 22"><path d="M5 3h10a1 1 0 0 1 1 1v15l-6-4-6 4V4a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>{bookmarked?'Saved':'Save'}</button><button type="button" className="page-utility" onClick={()=>window.print()}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1"/></svg>Print</button></>;

 const understand=condition||a.id==='normal-circulation'?[]:a.sections.slice(0,1);
 const next=condition?conditionPageGroups(a):a.sections.slice(1);
 const details=conditionDetails[a.id]??[];
 const copyRoute={view:usual?'heart':'article',id:a.id};
 const linkSectionCopy=(paragraphs:string[],bullets:string[]=[])=>{
  const seen=new Set<string>();
  let remaining=6;
  const render=(text:string)=>{
   const links=matchesEditorialCopy(text,{route:copyRoute,seen,limit:Math.min(2,remaining)});
   remaining-=links.length;
   return <EditorialCopy text={text} links={links}/>;
  };
  return {paragraphs:readingParagraphs(paragraphs).map(render),bullets:bullets.map(render)};
 };
 const renderBlocks=(blocks:SectionBlock[])=>{
  const seen=new Set<string>();
  let remaining=6;
  const render=(text:string)=>{
   const {content,used}=renderRichEditorial(text,{route:copyRoute,seen,remaining});
   remaining-=used;
   return content;
  };
  return blocks.map((block,i)=>{
   if(block.type==='subheading')return <h4 key={i} className="section-subheading">{block.text}</h4>;
   if(block.type==='paragraph')return <p key={i}>{render(block.text)}</p>;
   if(block.type==='steps')return <ol key={i} className="section-steps">{block.items.map((item,j)=><li key={j}>{render(item)}</li>)}</ol>;
   return <ul key={i}>{block.items.map((item,j)=><li key={j}>{render(item.text)}{item.subItems&&item.subItems.length>0&&<ul className="section-sublist">{item.subItems.map((sub,k)=><li key={k}>{render(sub)}</li>)}</ul>}</li>)}</ul>;
  });
 };
 const section=(s:Section|ConditionPageGroup,hideTitle=false)=>{const copy=s.blocks?null:linkSectionCopy(s.paragraphs,s.bullets);const termGlyph=usual&&s.id==='normal-circulation-2'?'doors-walls':usual&&s.id==='normal-circulation-3'?'picture-together':undefined;return <section className={`article-section${a.category==='life'&&s.id===a.sections.at(-1)?.id?' life-practical-section':''}${termGlyph?' heart-term-card':''}`} id={`section-${s.id}`} key={s.id} onFocus={()=>onTrack(s.id)}>{!hideTitle&&(termGlyph?<div className="heart-term-head"><HeartTermGlyph kind={termGlyph}/><h3>{s.title}</h3></div>:<h3>{s.title}</h3>)}<div className="section-text">{a.category==='hospital'&&s.id===a.sections[0].id&&<HospitalGuidePhoto articleId={a.id}/>}{'anchorIds' in s&&s.anchorIds.map(id=><span key={id} id={`section-${id}`} className="section-anchor"/>)}{s.blocks?renderBlocks(s.blocks):<>{copy!.paragraphs.map((p,i)=><p key={i}>{p}</p>)}{copy!.bullets.length>0&&<ul>{copy!.bullets.map((b,i)=><li key={i}>{b}</li>)}</ul>}</>}</div></section>;};
 return <article className={`article-page parent-guide${a.category==='life'?' life-guide':''}`} data-life-tone={a.category==='life'?lifeTone(a.id):undefined}>
  <PageHeader title={displayTitle} home={link('home','Home')} section={categoryView==='heart'?<span>{categoryLabel}</span>:link(categoryView,categoryLabel)} actions={actions} controls={controls}/>
  <div className="guide-header-body"><GuideReviewBadge review={a.clinicalReview}/>{savePrompt?.('article-bookmark')}
  {childStory?<div className="guide-reading-layout child-guide-layout without-journal"><div className="guide-reading-main"><ChildHeartStory key={a.id} article={a} sources={sources} onQuestion={onQuestion} savedQuestions={savedQuestions} savingQuestions={savingQuestions} questionsReady={questionsReady} savePrompt={savePrompt?.('child-question')} jump={storyJump}/></div></div>:<>
  <div className={showCompanion?'guide-reading-layout':'guide-reading-layout without-journal'}><div className="guide-reading-main">
  {glance&&<section className="condition-at-a-glance" aria-labelledby="condition-at-a-glance-title">
   <h2 id="condition-at-a-glance-title">{displayTitle} at a glance</h2>
   <ul>
    <li><strong>What it is:</strong> {glance[0]}</li>
    <li><strong>How blood flows:</strong> {glance[1]}</li>
    <li><strong>Care and follow-up:</strong> {glance[2]}</li>
   </ul>
   <p>Every child is different. Your heart team can explain what applies to your child.</p>
  </section>}
  <HospitalSummary id={a.id} link={link}/>
  {(condition||usual&&!childMode)&&<section id="guide-understand" className="guide-part">{usual&&<span id={`section-${a.sections[0].id}`} className="section-anchor"/>}<ConditionJourneyView articleId={usual?'usual':a.id}>{condition&&<details className="condition-written-summary" suppressHydrationWarning onToggle={event=>{if(event.currentTarget.open)onTrack('explanation');}}><summary><span className="flow-drawer-title"><svg className="flow-drawer-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M5 7h14M5 12h14M5 17h9"/></svg><span>Written summary</span><span className="flow-drawer-hint">Plain-text explanation</span></span><svg className="flow-drawer-chevron" aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 7.5 10 12.5 15 7.5"/></svg></summary><div className="flow-drawer-body condition-written-summary-body">{a.sections.filter(s=>s.id==='explanation'||s.id==='difference').map(s=><section key={s.id} id={`section-${s.id}`}><h3>{s.title}</h3>{s.blocks?renderBlocks(s.blocks):linkSectionCopy(s.paragraphs).paragraphs.map((p,i)=><p key={i}>{p}</p>)}</section>)}</div></details>}</ConditionJourneyView>{details.length>0&&<aside className="condition-extra-details"><h3>Other details your team may mention</h3><ul>{details.map(text=><li key={text}><EditorialCopy text={text} route={copyRoute}/></li>)}</ul></aside>}</section>}
  {usual&&childMode?<UsualHeartWithChild/>:!condition&&!usual&&<section id="guide-understand" className="guide-part"><h2>{understand[0]?.title}</h2><div className="article-prose">{understand.map(s=>section(s,true))}</div></section>}
  {(!usual||!childMode)&&<section id="guide-next" className="guide-part">{(condition||usual)&&<h2>{condition?`${displayTitle}: symptoms, diagnosis and care`:'Heart terms and your child’s heart'}</h2>}<div className={usual?'article-prose heart-terms-grid':'article-prose'}>{next.map(s=>section(s))}</div></section>}
  <section id="guide-questions" className="guide-part article-questions"><h2>Questions to ask</h2><p>Save the questions you want to take to your next appointment. You can edit them in your Journal.</p><ul>{a.questions.map(q=><li key={q}><GuideQuestion question={q} saved={hasQuestion(savedQuestions,q)} saving={savingQuestions} ready={questionsReady} onAdd={()=>onQuestion(q,`guide-question-${q}`)} onRemove={onRemoveQuestion?()=>onRemoveQuestion(q):onToggleQuestion?()=>onToggleQuestion(q,`guide-question-${q}`):undefined} prompt={savePrompt?.(`guide-question-${q}`)}/></li>)}</ul>{link('prepare','Open your Journal',undefined,'quiet-link')}</section>
  <details className="article-reference"><summary>Sources and review</summary><p>Sources checked {new Date(`${a.checked}T12:00:00Z`).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}.{a.clinicalReview?.status!=='reviewed'&&' '+pendingReviewNotice+'.'}</p>{sources(guideReferenceIds(a))}</details>
  <GuideFeedback article={a}/>
  </div>{showCompanion&&<div className="guide-journal-rail">{journalCompanion}</div>}</div>
  <section className="related-guides"><h2>Useful next guides</h2><div className="article-grid">{nextGuides(a,articles).map(guide=>card(guide))}</div></section>
  </>}</div>
 </article>;
}
