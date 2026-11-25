'use client';
import {GuideFeedback} from './GuideReview';
import {pendingReviewNotice} from '../../content/clinical-review';
import EditorialCopy from './EditorialCopy';
import {useEffect,useId,useMemo,useRef,useState} from 'react';
import {childHeartStories,childStoryMap,meetHeartSteps} from '../../content/child-heart-stories';
import {comparisonMap,explorationMap,heartExplorations,routeStops} from '../../content/child-heart-exploration';
import {conditionFlows,usualCaption} from '../../content/flow-maps';
import {guideReferenceIds} from '../../content/flow-source-records';
import type {Article} from '../../content/schema';
import FlowMap from './FlowMap';
import {hasQuestion} from '../../content/notebook-actions';
import type {FamilyState} from '../../content/learning-state';
import './child-heart-story.css';

type Stage='compare'|'follow'|'tell'|'basics';
const stages:[Stage,string][]=[['compare','See the difference'],['follow','Follow the blood'],['tell','Your turn']];
function scrollToStage(stage:Stage){
 const target=document.getElementById(stage==='tell'?'guide-questions':'guide-understand');
 target?.focus({preventScroll:true});target?.scrollIntoView({block:'start'});
}
const ownHeartQuestion='Can you show me how blood travels through my heart now?';
export default function ChildHeartStory({article,sources,onQuestion,savedQuestions,savingQuestions=true,questionsReady=true,journalJump,savePrompt,jump}:{article:Article;sources:(ids:string[])=>React.ReactNode;onQuestion:(question:string,key?:string)=>void;savedQuestions?:FamilyState['questions'];savingQuestions?:boolean;questionsReady?:boolean;journalJump?:React.ReactNode;savePrompt?:React.ReactNode;jump?:{stage:'compare'|'tell'}}){
 const story=childHeartStories[article.id],exploration=heartExplorations[article.id];
 const [stage,setStage]=useState<Stage>('compare'),[step,setStep]=useState(0),[usual,setUsual]=useState(false);
 const [selection,setSelection]=useState<number|null>(null),[tracePart,setTracePart]=useState<number|null>(null),[reminder,setReminder]=useState(false),[question,setQuestion]=useState(ownHeartQuestion),[questionChosen,setQuestionChosen]=useState('');
 const [confidence,setConfidence]=useState('');
 const uid=useId(),heading=useRef<HTMLHeadingElement>(null),questionField=useRef<HTMLTextAreaElement>(null),interacted=useRef(false);
 const map=useMemo(()=>stage==='basics'?childStoryMap(article.id,true):stage==='follow'?explorationMap(article.id,selection,tracePart):comparisonMap(article.id,stage==='compare'&&usual),[article.id,stage,selection,usual,tracePart]);
 useEffect(()=>{if(interacted.current){heading.current?.focus({preventScroll:true});}},[stage]);
 useEffect(()=>{
  if(!jump)return;
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setStage(jump.stage);setStep(0);setUsual(false);
  const frame=requestAnimationFrame(()=>scrollToStage(jump.stage));
  return()=>cancelAnimationFrame(frame);
 },[jump]);
 const go=(next:Stage,index=0,scroll=false)=>{
  interacted.current=true;
  if(next!==stage){setStage(next);setUsual(false);if(next==='tell')setReminder(false);}
  setStep(index);
  if(scroll)requestAnimationFrame(()=>scrollToStage(next));
 };
 const current=stage==='basics'?meetHeartSteps[step]:story.steps[step];
 const route=selection===null?null:exploration.choices[selection];
 const stops=selection===null?[]:routeStops(article.id,selection);
 const chooseQuestion=(text:string)=>{setQuestion(text);setQuestionChosen('');};
 const displayedColours=new Set(map.edges.map(edge=>edge.oxygen));
 const pictureKey=<div className="child-picture-key"><ul aria-label="Picture colour key"><li><span className="oxygen-lower" aria-hidden="true"/>Less oxygen</li>{displayedColours.has('higher')&&<li><span className="oxygen-higher" aria-hidden="true"/>More oxygen</li>}{displayedColours.has('mixed')&&<li><span className="oxygen-mixed" aria-hidden="true"/>Mixing</li>}</ul><p>The bold arrows show the route. Blood is always red in real life.</p></div>;
 const controls=<nav className="child-story-controls" aria-label="Move through the heart story">{stage==='basics'?<><button className="button secondary" aria-disabled={step===0} onClick={()=>{if(step>0)go('basics',step-1);}}>← Back</button><button className="button" onClick={()=>step<3?go('basics',step+1):go('compare')}>{step<3?'Next →':'Explore this condition →'}</button></>:stage==='compare'?<><button className="button secondary" aria-disabled={step===0} onClick={()=>{if(step>0)go('compare',step-1);}}>← Back</button><button className="button" onClick={()=>step<2?go('compare',step+1):go('follow')}>{step<2?'Next idea →':'Follow the blood →'}</button></>:stage==='follow'?<><button className="button secondary" onClick={()=>go('compare')}>← See the difference</button><button className="button" onClick={()=>go('tell')}>Your turn →</button></>:<><button className="button secondary" onClick={()=>go('follow')}>← Follow again</button><button className="button" onClick={()=>go('compare')}>Explore again ↺</button></>}</nav>;
 return <section className="child-heart-story" aria-label={`Explore ${article.title.replace(/\s+\([^)]*\)$/,'')} together`}>
  <div className="child-chapters" role="group" aria-label="Choose a part of the story">{stages.map(([value,label],index)=><button key={value} type="button" aria-pressed={stage===value||stage==='basics'&&value==='compare'} aria-controls={`${uid}-story`} onClick={()=>go(value)}><span aria-hidden="true">0{index+1}</span>{label}</button>)}</div>
  <button type="button" className="child-basics-link" aria-expanded={stage==='basics'} aria-controls={`${uid}-story`} onClick={()=>go(stage==='basics'?'compare':'basics',0,true)}>{stage==='basics'?`Return to the ${article.title.replace(/\s+\([^)]*\)$/,'')} story`:'New to the heart? Start with the usual journey'} <span aria-hidden="true">→</span></button>
  <div className="child-story-scope"><span aria-hidden="true">◇</span><p>{stage==='basics'?'The usual journey after birth. Both sides of the heart work together.':'An example before treatment. Your heart’s routes may be different now. Your team can show you your own heart.'}</p></div>
  <div id={`${uid}-story`} className={`child-story-stage child-stage-${stage}`}><span id="guide-understand" className="section-anchor" tabIndex={-1}/>
   {(stage==='compare'||stage==='basics')&&<>
    <div className="child-step-copy">
     <div className="child-step-topline"><p className="child-step-count">{stage==='basics'?'The usual journey':'Look closely'} · {step+1} of {stage==='basics'?4:3}</p>{stage==='compare'&&<div className="child-focus-steps" role="group" aria-label="Choose an idea">{story.steps.map((s,i)=><button key={s.title} type="button" aria-label={`Idea ${i+1}: ${s.title}`} aria-pressed={i===step} onClick={()=>go('compare',i)}>{i+1}</button>)}</div>}</div>
     <h2 ref={heading} tabIndex={-1}>{stage==='compare'&&usual?'Compare the usual route':current.title}</h2>
     <p className="child-step-text" aria-live="polite" aria-atomic="true"><EditorialCopy text={stage==='compare'&&usual?(usualCaption(conditionFlows[article.id],step,true)??current.text):current.text} limit={1}/></p>
     {current.more&&!usual&&<details className="child-extra-detail" key={`${stage}-${step}-${usual}`}><summary>Tell me more</summary><p><EditorialCopy text={current.more} limit={1}/></p></details>}
    </div>
    {stage==='compare'&&<div className="child-comparison-toolbar"><div className="child-comparison-switch" role="group" aria-label="Compare the same part of the heart"><button type="button" aria-pressed={!usual} onClick={()=>{if(usual){setUsual(false);setStep(0);}}}>With this condition</button><button type="button" aria-pressed={usual} onClick={()=>{if(!usual){setUsual(true);setStep(0);}}}>Usual route</button></div><p>{article.id==='single-ventricle'?'Compare two pumping jobs with one main pump.':'Switch pictures and watch the connections change.'} This is a comparison, not a treatment result.</p></div>}
    <FlowMap articleId={stage==='basics'?'usual':article.id} step={step} mapOverride={map} childFriendly startPaused />
    {pictureKey}
   </>}
   {stage==='follow'&&<>
    <div className="child-step-copy child-route-activity"><p className="child-step-count">You choose the route · no scores</p><h2 ref={heading} tabIndex={-1}>{exploration.prompt}</h2><p className="child-activity-hint">{exploration.choices.length===1?'Follow this route to light it up on the map.':'Choose a route to light it up. You can explore them in any order.'}</p><div className="child-route-choices" role="group" aria-label="Choose a blood route">{exploration.choices.map((option,i)=><button type="button" key={option.label} aria-pressed={selection===i} aria-controls={`${uid}-route-result`} onClick={()=>{setSelection(i);setTracePart(null);}}><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 19V11a6 6 0 0 1 6-6h9m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>{option.label}</button>)}</div><div id={`${uid}-route-result`} className={`child-route-result ${route?'has-route':''}`} aria-live="polite" aria-atomic="true">{route?<><strong>{tracePart===null?route.label:`Part ${tracePart+1} of ${stops.length}`}</strong><p><EditorialCopy text={tracePart===null?route.explanation:stops[tracePart].description} limit={1}/></p>{stops.length>1&&<div className="child-trace-controls"><button type="button" hidden={tracePart===null} disabled={tracePart===null||tracePart===0} onClick={()=>setTracePart(tracePart===null?null:tracePart-1)}>← Back a step</button><button type="button" onClick={()=>setTracePart(tracePart===null?0:tracePart<stops.length-1?tracePart+1:null)}>{tracePart===null?'Trace it one step at a time →':tracePart<stops.length-1?'Next connection →':'See the whole route →'}</button></div>}</>:<p>{exploration.choices.length===1?'Choose the route above, or look at the picture together first.':'The routes are waiting for you. Pick one above, or look at the picture together first.'}</p>}</div></div>
    <FlowMap articleId={article.id} mapOverride={map} childFriendly/>
    {pictureKey}<div className="child-route-insight"><span aria-hidden="true">↳</span><p><EditorialCopy text={exploration.takeaway} limit={1}/></p></div>
   </>}
   {stage==='tell'&&<div className="child-talk-panel">
    <p className="eyebrow">Swap roles · you show the way</p><h2 ref={heading} tabIndex={-1}>Can you show your grown-up?</h2><p className="child-step-text"><EditorialCopy text={exploration.teachBack} limit={1}/></p><p>You can point, use your own words or ask for help. You do not need to remember the medical names.</p>
    <div className="child-teach-picture"><FlowMap articleId={article.id} mapOverride={map} childFriendly startPaused overview/></div>
    <div className="child-teach-actions"><button type="button" className="button secondary" aria-expanded={reminder} aria-controls={`${uid}-reminder`} onClick={()=>setReminder(!reminder)}>{reminder?'Hide the reminder':'Show a reminder'}</button><button type="button" className="button secondary" onClick={()=>go('follow')}>Let’s follow a route again</button></div><div id={`${uid}-reminder`} className="child-shared-idea" hidden={!reminder}><p><EditorialCopy text={exploration.takeaway} limit={1}/></p></div>
    <div className="child-confidence" role="group" aria-label="What would help now?"><p>What would help now?</p><button type="button" aria-pressed={confidence==='show'} onClick={()=>setConfidence('show')}>I can show it</button><button type="button" onClick={()=>{window.history.replaceState(window.history.state,'','#guide-understand');go('compare',0,true);}}>Look again together</button><button type="button" aria-pressed={confidence==='ask'} onClick={()=>{setConfidence('ask');questionField.current?.focus();}}>I have a question</button><p className="child-confidence-response" aria-live="polite">{confidence==='show'?'Your grown-up can listen, then tell you what they noticed. There is no rush.':confidence==='ask'?'Questions are part of learning. You can choose one below or write your own.':'You can change your mind. Nobody is marking you.'}</p></div>
    <div className="child-own-heart" id="guide-questions" tabIndex={-1}><p className="eyebrow">Your heart now</p><h3>What do you want to ask?</h3><p>These are examples before treatment. Your heart team can explain your own heart, including changes after an operation.</p><div className="child-question-starters" role="group" aria-label="Choose a question to start with">{[ownHeartQuestion,'Which part of this example is different from my heart?'].map(text=><button type="button" key={text} aria-pressed={question===text} onClick={()=>chooseQuestion(text)}>{text}</button>)}</div><label htmlFor={`${uid}-question`}>My question · you can change the words<textarea ref={questionField} id={`${uid}-question`} rows={3} maxLength={400} value={question} onChange={e=>chooseQuestion(e.target.value)}/></label><button className="button secondary" type="button" aria-disabled={!questionsReady||!question.trim()||(savedQuestions?hasQuestion(savedQuestions,question):questionChosen===question.trim())} onClick={()=>{const text=question.trim();if(!questionsReady||!text||(savedQuestions?hasQuestion(savedQuestions,question):questionChosen===text))return;onQuestion(text,'child-question');setQuestionChosen(text);}}>{(savedQuestions?hasQuestion(savedQuestions,question):questionChosen===question.trim())?(savingQuestions?'Question saved ✓':'Question chosen ✓'):'Take my question to the Journal'}</button>{savePrompt}{journalJump}<p className="child-journal-hint">Your grown-up can help keep it for your next appointment. You choose what to keep.</p></div><p>Your heart is only one part of you. There is room for all your other questions, too.</p>
   </div>}
  </div>
  {controls}
  <div className="child-story-print"><h2>Explore together: the steps</h2><ol>{story.steps.map(s=><li key={s.title}><strong>{s.title}.</strong> {s.text}</li>)}</ol><p>{comparisonMap(article.id).scope}</p></div>
  <details className="child-story-sources"><summary>For grown-ups: sources and review</summary><p>For shared exploration, roughly ages 6–10. These maps compare connections, not anatomical shape. The usual comparisons show selected parts of circulation after birth, not the result of treatment. Branches, arrow speeds and colours do not measure a child’s flow, pressure, oxygen levels or severity.</p><p>The activities invite explanation and questions; they do not assess understanding or provide care advice. The source guide explains the condition’s scope and variations. Editorial check: 15 October 2026.{article.clinicalReview?.status!=='reviewed'&&' '+pendingReviewNotice+'.'}</p>{sources(guideReferenceIds(article))}</details>
  <GuideFeedback article={article}/>
 </section>;
}
