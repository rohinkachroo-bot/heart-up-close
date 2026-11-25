'use client';
import {useState,type ReactNode} from 'react';
import type {FamilyState} from '../../content/learning-state';
import {appointmentJournal,appointmentQuestions} from '../../content/notebook-model';

export default function JournalCompanion({
 state,saving,loaded,bookmarked,saveError,onSaveGuide,onQuestion,journalLink,articleId,
 feedback='',savePrompt,questionPrompt,visitOnly=false,
}:{
 state:FamilyState;saving:boolean;loaded:boolean;bookmarked:boolean;saveError:string;
 onSaveGuide:()=>void;onQuestion:(text:string,appointmentId:string)=>boolean;journalLink:ReactNode;
 articleId?:string;feedback?:string;savePrompt?:ReactNode;questionPrompt?:ReactNode;visitOnly?:boolean;
}){
 const [draft,setDraft]=useState('');

 const next=saving||visitOnly?appointmentJournal(state).upcoming[0]:undefined;
 const prepared=next?appointmentQuestions(state,next.id).length:0;
 const pending=saving||visitOnly?appointmentQuestions(state,'').length:0;
 const fromGuide=(saving||visitOnly)&&articleId?state.questions.filter(q=>q.context?.articleId===articleId):[];
 return <aside className="journal-companion" aria-labelledby="journal-companion-title">
  <p className="eyebrow">Keep it for later</p><h2 id="journal-companion-title" tabIndex={-1}>Your Journal</h2>
  {feedback&&<p className="journal-companion-update">{feedback}</p>}
  {!saving&&!visitOnly?<><p>Save guides and questions for your child’s appointments.</p><p className="journal-companion-privacy">Turn on device saving to begin. Nothing you write is shared with us.</p><button type="button" className="button" disabled={!loaded} onClick={onSaveGuide}>Add this guide to Journal</button>{savePrompt}{journalLink}</>:<>
   {fromGuide.length>0&&<div className="journal-companion-selection"><h3>Questions from this guide</h3><ul>{fromGuide.slice(-3).reverse().map(q=><li key={q.id}>{q.text}</li>)}</ul>{fromGuide.length>3&&<p>See all {fromGuide.length} in your Journal.</p>}</div>}
   {journalLink}
   <dl className="journal-companion-counts"><div><dt>Saved guides</dt><dd>{state.bookmarks.length}</dd></div><div><dt>Questions</dt><dd>{state.questions.length}</dd></div></dl>
   <div className="journal-companion-visit"><span className="eyebrow">Next appointment</span>{next?<><strong>{next.label}</strong><span>{new Date(`${next.date}T12:00:00`).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}{next.time?` · ${next.time}`:''}</span><span>{prepared} {prepared===1?'question':'questions'} prepared</span></>:<p>No upcoming appointment yet.</p>}</div>
   {pending>0&&<p className="journal-companion-pending">{pending} {pending===1?'question waiting':'questions waiting'} for an appointment.</p>}
   <button type="button" className="button secondary" disabled={bookmarked} onClick={onSaveGuide}>{bookmarked?'Guide saved ✓':'Add this guide to Journal'}</button>{savePrompt}
   <form className="journal-companion-form" onSubmit={event=>{event.preventDefault();if(onQuestion(draft,next?.id??''))setDraft('');}}>
    <label htmlFor="journal-quick-question">A question to remember</label><textarea id="journal-quick-question" rows={2} maxLength={3000} required value={draft} onChange={event=>setDraft(event.target.value)} placeholder="What would you like to ask?"/>
    <p className="journal-companion-destination">{next?<>Adds to <strong>{next.label}</strong>.</>:'Saved for you to assign to an appointment.'}</p><button type="submit" className="button" disabled={!draft.trim()}>Add question</button>{questionPrompt}
   </form>
   {saveError&&<p role="alert" className="journal-companion-error">{saveError}</p>}<p className="journal-companion-privacy">{visitOnly?'Kept for this visit only.':'Only in this browser. Nothing shared with us.'}</p>
  </>}
 </aside>;
}
