'use client';
import {useState,type ReactNode} from 'react';
import type {FamilyState} from '../../content/learning-state';
import {appointmentJournal,appointmentQuestions} from '../../content/notebook-model';

export default function JournalCompanion({
 state,saving,saveError,onQuestion,journalLink,articleId,
 feedback='',savePrompt,questionPrompt,visitOnly=false,
}:{
 state:FamilyState;saving:boolean;loaded:boolean;bookmarked:boolean;saveError:string;
 onSaveGuide:()=>void;onQuestion:(text:string,appointmentId:string)=>boolean;journalLink:ReactNode;
 articleId?:string;feedback?:string;savePrompt?:ReactNode;questionPrompt?:ReactNode;visitOnly?:boolean;
}){
 const [draft,setDraft]=useState('');
 const active=saving||visitOnly;
 const next=active?appointmentJournal(state).upcoming[0]:undefined;
 const prepared=next?appointmentQuestions(state,next.id).length:0;
 const fromGuide=active&&articleId?state.questions.filter(q=>q.context?.articleId===articleId):[];
 const hasDraft=draft.trim().length>0;
 return <aside className="journal-companion" aria-labelledby="journal-companion-title">
  <h2 id="journal-companion-title" tabIndex={-1}>Your Journal</h2>
  {feedback&&<p className="journal-companion-update">{feedback}</p>}
  {saveError&&<p role="alert" className="journal-companion-error">{saveError}</p>}
  {next&&<div className="journal-companion-visit">
   <span className="eyebrow">Next appointment</span>
   <strong>{next.label}</strong>
   <span>{new Date(`${next.date}T12:00:00`).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}{next.time?` · ${next.time}`:''}</span>
   <span>{prepared} {prepared===1?'question':'questions'} prepared</span>
  </div>}
  {fromGuide.length>0&&<div className="journal-companion-selection"><h3>Questions from this guide</h3><ul>{fromGuide.slice(-3).reverse().map(q=><li key={q.id}>{q.text}</li>)}</ul>{fromGuide.length>3&&<p>See all {fromGuide.length} in your Journal.</p>}</div>}
  <form className="journal-companion-form" aria-labelledby="journal-quick-question-label" onSubmit={event=>{event.preventDefault();if(!hasDraft)return;if(onQuestion(draft,next?.id??''))setDraft('');}}>
   <label id="journal-quick-question-label" htmlFor="journal-quick-question">A question to remember</label>
   <textarea id="journal-quick-question" rows={2} maxLength={3000} required value={draft} onChange={event=>setDraft(event.target.value)} placeholder="What would you like to ask?"/>
   {(hasDraft||next)&&<p className="journal-companion-destination">{next?<>Adds to <strong>{next.label}</strong>.</>:visitOnly?'Kept for this visit.':'Saved to your Journal.'}</p>}
   {hasDraft&&<button type="submit" className="button">Add question</button>}
   {questionPrompt}
  </form>
  {savePrompt}
  {journalLink}
  <p className="journal-companion-privacy">{visitOnly?'Kept for this visit only.':'Saved in this browser only.'}</p>
 </aside>;
}
