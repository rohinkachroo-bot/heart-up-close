/* The Journal breadcrumb resets local substate without a page navigation. */
/* eslint-disable @next/next/no-html-link-for-pages */
'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {flushSync} from 'react-dom';
import {routeHref} from '../../content/navigation';
import {appendQuestion,hasQuestion,restoreQuestion} from '../../content/notebook-actions';
import {appointmentQuestions,appointmentExport,createAppointment,makeId,parseBackup,notebookNotes,updateNotebookNotes,appointmentJournal,isPastAppointment,localDate,assignPendingQuestions,formatAppointmentDate,appointmentQuestionsText} from '../../content/notebook-model';
import type {Article} from '../../content/schema';
import {type FamilyState,type QuestionContext} from '../../content/learning-state';
import {googleCalendarUrl,appleCalendarFile} from '../../content/appointment-calendar';
import GuideSelect from './GuideSelect';
import LocationField from './LocationField';
import PageHeader from './PageHeader';
import ConfirmDialog,{type ConfirmRequest} from './ConfirmDialog';
export {initialFamilyState,type FamilyState} from '../../content/learning-state';
function saveFile(value:string,name:string,type:string){const url=URL.createObjectURL(new Blob([value],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export default function FamilyTools({state,onChange,suggestions,onOpenContext,articles=[],children,savedGuides,contextSummary,onRestore,deviceSaving=true,backupOnly=false,home}:{state:FamilyState;onChange:(s:FamilyState)=>void;suggestions:string[];onOpenContext?:(context:QuestionContext)=>void;articles?:Article[];children?:ReactNode;savedGuides?:ReactNode;contextSummary?:ReactNode;onRestore?:(state:FamilyState,onComplete?:(ok:boolean)=>void)=>boolean|'pending';deviceSaving?:boolean;backupOnly?:boolean;home?:ReactNode}){
 const [selected,setSelected]=useState(''),[creating,setCreating]=useState(false),[name,setName]=useState(''),[date,setDate]=useState(''),[time,setTime]=useState(''),[location,setLocation]=useState(''),[editRecord,setEditRecord]=useState(false),[editVisit,setEditVisit]=useState(false),[destination,setDestination]=useState('');
 const [rescheduling,setRescheduling]=useState(false);
 const [printId,setPrintId]=useState('');
 useEffect(()=>{const clear=()=>setPrintId('');window.addEventListener('afterprint',clear);return()=>window.removeEventListener('afterprint',clear);},[]);
 const printAppointment=(id:string)=>{flushSync(()=>setPrintId(id));window.print();};
 const [visitErrors,setVisitErrors]=useState<{name?:string;date?:string}>({});
 const [editVisitErrors,setEditVisitErrors]=useState<{name?:string;date?:string}>({});
 const [confirmRequest,setConfirmRequest]=useState<ConfirmRequest|null>(null);
 const [custom,setCustom]=useState(''),[feedback,setFeedback]=useState(''),[editing,setEditing]=useState(''),[editText,setEditText]=useState(''),[editError,setEditError]=useState(false);
 const [removed,setRemoved]=useState<{question:FamilyState['questions'][number];index:number}|null>(null),[backup,setBackup]=useState<FamilyState|null>(null);
 const fileInput=useRef<HTMLInputElement>(null),appointments=state.appointments??[],active=appointments.find(a=>a.id===selected),workspace={...state,activeAppointmentId:active?.id??''},questions=appointmentQuestions(workspace),journal=appointmentJournal(state),pending=appointmentQuestions(state,''),past=active?isPastAppointment(active):false,readonly=past&&!editRecord;
 const ordered=[...questions.filter(q=>q.priority),...questions.filter(q=>!q.priority)];
 const add=(text:string)=>{if(!text.trim()){setFeedback('Write a question first.');return;}if(hasQuestion(questions,text)){setFeedback('This question is already here.');return;}onChange(appendQuestion(workspace,{id:makeId(),text,note:'',status:'open'}));setCustom('');setFeedback('');};
 const update=(id:string,change:Partial<FamilyState['questions'][number]>)=>onChange({...state,questions:state.questions.map(q=>q.id===id?{...q,...change}:q)});
 const resetAppointmentSubstate=()=>{setCreating(false);setVisitErrors({});setEditVisitErrors({});setEditRecord(false);setEditVisit(false);setRescheduling(false);setFeedback('');setRemoved(null);setEditing('');setEditText('');setEditError(false);setCustom('');setDestination('');};
 const openVisit=(id:string,next=state)=>{resetAppointmentSubstate();setSelected(id);onChange({...next,activeAppointmentId:id});};
 const editQuestion=(id:string,text:string)=>{setEditing(id);setEditText(text);setEditError(false);requestAnimationFrame(()=>document.getElementById(`question-${id}`)?.focus());};
 const finishEdit=(id:string)=>{const text=editText.trim();if(!text){setEditError(true);document.getElementById(`question-${id}`)?.focus();return;}update(id,{text});setEditing('');setEditError(false);requestAnimationFrame(()=>document.getElementById(`edit-question-${id}`)?.focus());};

 const removeQuestion=(q:FamilyState['questions'][number])=>{setRemoved({question:q,index:state.questions.findIndex(item=>item.id===q.id)});onChange({...state,questions:state.questions.filter(item=>item.id!==q.id)});setEditing('');setFeedback('Question removed.');};
 const deleteVisit=()=>{
  if(!active)return;
  const activeId=active.id;
  setConfirmRequest({
   title:'Delete this appointment?',
   message:'Its questions and answers will move to Questions to organise. Other appointment notes will be deleted.',
   cancelLabel:'Keep appointment',
   confirmLabel:'Delete appointment',
   danger:true,
   onConfirm:()=>{
    openVisit('',{...state,appointments:appointments.filter(a=>a.id!==activeId),questions:state.questions.map(q=>q.appointmentId===activeId?{...q,appointmentId:''}:q)});
    setFeedback('Appointment deleted. Its questions are in Questions to organise.');
   },
  });
 };
 const reopenVisit=()=>{
  if(!active)return;
  const dateIsPast=!!active.date&&isPastAppointment({...active,completed:false});
  if(dateIsPast){setName(active.label);setDate(active.date);setTime(active.time??'');setLocation(active.location??'');setEditVisitErrors({});setEditVisit(true);setRescheduling(true);setFeedback('Choose today or a future date to move this appointment back to upcoming.');requestAnimationFrame(()=>document.getElementById('edit-visit-date')?.focus());return;}
  onChange({...state,appointments:appointments.map(a=>a.id===active.id?{...a,completed:false}:a)});setFeedback('Appointment reopened.');setEditRecord(false);
 };
 const createVisit=(visitName=name,visitDate=date,visitTime=time,visitLocation=location)=>{const errors={name:visitName.trim()?undefined:'Enter an appointment name.',date:visitDate?undefined:'Enter an appointment date.'};setVisitErrors(errors);if(errors.name||errors.date){document.getElementById(errors.name?'visit-name':'visit-date')?.focus();return;}try{googleCalendarUrl({label:visitName,date:visitDate,time:visitTime});}catch(error){setFeedback(error instanceof Error?error.message:'Check the appointment time.');return;}const created=createAppointment(state,visitName,visitDate);created.appointments=created.appointments?.map(a=>a.id===created.activeAppointmentId?{...a,time:visitTime,location:visitLocation.trim().slice(0,500)}:a);const assigned=assignPendingQuestions(created,created.activeAppointmentId!);openVisit(assigned.activeAppointmentId!,assigned);setName('');setDate('');setTime('');setLocation('');setEditRecord(false);setFeedback(assigned===created&&(state.understand||state.ask)?'Appointment added. Shorten the notes to 40,000 characters before moving them.':deviceSaving?'Appointment saved on this device.':'Appointment kept for this visit only.');};
 const exported=appointmentExport(workspace);
 const plainText=()=>['HEART UP CLOSE — APPOINTMENT NOTES',active?.label??'',active?formatAppointmentDate(active.date):'',active?.time?`Time: ${active.time}`:'',active?.location?`Location: ${active.location}`:'',...ordered.flatMap((q,i)=>[`${i+1}. ${q.priority?'[Important] ':''}${q.text}`,`Answer: ${q.note||'(No answer recorded)'}`,'']),'OTHER NOTES',notebookNotes(workspace)||'(No notes yet)'].filter(Boolean).join('\n');
 const formatDate=formatAppointmentDate;
 const visitCards=(visits:typeof appointments,upcoming=false)=>visits.map(a=>{
  const qs=appointmentQuestions(state,a.id),answers=qs.filter(q=>q.note.trim()).length;
  const submeta=[a.time,a.location].filter(Boolean).join(' · ');
  return <div className={`journal-appointment-card${upcoming?'':' is-past'}`} key={a.id}>
   <button type="button" className="journal-card" onClick={()=>openVisit(a.id)}>
    <span className="journal-card-meta">
     <span className="journal-card-date">{formatDate(a.date)}</span>
     {submeta&&<span className="journal-card-sub">{submeta}</span>}
    </span>
    <strong>{a.label}</strong>
    <span className="journal-card-summary">{qs.length} {qs.length===1?'question':'questions'} · {answers} {answers===1?'answer':'answers'} recorded</span>
    <span className="journal-card-arrow" aria-hidden="true">↗</span>
   </button>
   {upcoming&&<div className="journal-card-footer"><button type="button" className="button secondary button-sm journal-print-action" aria-label={`Print appointment sheet for ${a.label}`} onClick={()=>printAppointment(a.id)}>Print appointment sheet</button></div>}
  </div>;
 });
 const printVisit=appointments.find(a=>a.id===printId);
 const printQuestions=printVisit?appointmentQuestions(state,printVisit.id):[];
 const sheetQuestions=[...printQuestions.filter(q=>q.priority),...printQuestions.filter(q=>!q.priority)];
 const readBackup=async(file?:File)=>{if(!file)return;setBackup(null);try{if(file.size>64*1024*1024)throw Error('This backup is larger than 64 MB and cannot be restored here.');const parsed=parseBackup(JSON.parse(await file.text()),articles);if(!parsed)throw Error('This is not a valid Journal backup.');setBackup(parsed);setFeedback('Backup checked. Review it below before restoring.');}catch(error){setFeedback(error instanceof Error?error.message:'Backup could not be read.');}finally{if(fileInput.current)fileInput.current.value='';}};
 const completeRestore=(ok:boolean)=>{if(!ok){setFeedback('Could not restore this backup. Your previous Journal has been kept.');return;}setRemoved(null);setDestination('');setSelected('');setBackup(null);setFeedback('Journal restored and saved on this device.');};
 const backupPreview=backup&&<div className="backup-preview"><p>This backup has {backup.questions.length} questions, {backup.appointments?.length??0} appointments and {backup.bookmarks.length} saved {backup.bookmarks.length===1?'guide':'guides'}. It includes any recorded answers and notes. {backup.childContext?.conditionSlug||backup.childContext?.stage?'It also includes your chosen condition or stage. ':''} Restoring replaces this Journal. Download your current backup first if you want to keep it.</p>{!!backup.appointments?.length&&<ul aria-label="Appointments in this backup">{backup.appointments.slice(0,5).map(visit=><li key={visit.id}>{visit.label} · {formatDate(visit.date)}</li>)}{backup.appointments.length>5&&<li>And {backup.appointments.length-5} more</li>}</ul>}<div className="button-row"><button type="button" className="button secondary" onClick={()=>{if(onRestore){const result=onRestore(backup,completeRestore);if(result==='pending')return;completeRestore(result);}else{onChange(backup);completeRestore(true);}}}>{deviceSaving?'Replace Journal with this backup':'Restore backup and turn on device saving'}</button><button type="button" className="text-button" onClick={()=>setBackup(null)}>Cancel</button></div></div>;
 const backupFileInput=<input ref={fileInput} type="file" accept="application/json,.json" hidden aria-label="Journal backup file" onChange={e=>void readBackup(e.target.files?.[0])}/>;
 if(backupOnly){
  return <section className="family-tools simple-notebook journal-restore-block" aria-labelledby="journal-restore-title">
   <h2 id="journal-restore-title">Restore a previous backup</h2>
   <div className="button-row"><button type="button" className="button secondary" onClick={()=>fileInput.current?.click()}>Restore backup</button>{backupFileInput}</div>
   <div className="tools-feedback" role="status" aria-live="polite">{feedback&&<span>{feedback}</span>}</div>
   {backupPreview}
  </section>;
 }
 const saveStatus=deviceSaving?'Saved on this device':'Kept for this visit only — turn on device saving in Journal options to keep';
 const journalOptions=<details className="notebook-extra">
  <summary>
   <span className="journal-drawer-title">
    <svg className="journal-drawer-icon" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r="2.2" fill="currentColor" stroke="none"/></svg>
    <span>Backup &amp; Journal options</span>
   </span>
   <svg className="journal-drawer-chevron" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 7.5 10 12.5 15 7.5"/></svg>
  </summary>
  <div className="notebook-extra-body">
   <div className="journal-backup-section">
    <p className="muted">Keep a private copy before clearing browser data or moving to another device.</p>
    <div className="button-row">
     <button type="button" className="button secondary button-sm" onClick={()=>saveFile(JSON.stringify({format:'heart-by-heart-notebook',version:2,notebook:state},null,2),'heart-up-close-journal-backup.json','application/json')}>Download backup (JSON)</button>
     <button type="button" className="button secondary button-sm" onClick={()=>fileInput.current?.click()}>Restore backup</button>
     {backupFileInput}
    </div>
    {backupPreview}
   </div>
   {active&&<div className="simple-export-options"><button type="button" className="text-button" onClick={()=>saveFile(plainText(),'heart-up-close-notes.txt','text/plain;charset=utf-8')}>Download text</button></div>}
   {children}
  </div>
 </details>;
 return <section className={`family-tools simple-notebook${active?' is-visit-detail':''}${!active&&!printVisit?' print-journal-overview':''}`} aria-labelledby="family-title">
  <PageHeader id="family-title" home={home} section={active?<a href="/journal" onClick={event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();openVisit('');requestAnimationFrame(()=>document.getElementById('family-title')?.focus());}}>Journal</a>:<span aria-current="page">Journal</span>} title={active?.label??'Your Journal'} lead={<><span className="journal-lead-text">{active?[formatDate(active.date)+(active.time?` at ${active.time}`:''),past?'Past appointment':'Upcoming appointment',active.location].filter(Boolean).join(' · '):'Plan your questions and keep the answers from each visit together.'}</span><span className={`journal-save-pill${deviceSaving?'':' is-temporary'}`}><svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span>{saveStatus}</span></span></>} controls={active?<div className="journal-detail-actions">
   <div className="journal-detail-primary">
    {!past&&<button type="button" className="button secondary" onClick={()=>printAppointment(active.id)}>Print appointment sheet</button>}
    <button type="button" className="button secondary" onClick={async()=>{try{const {downloadConsultationPdf}=await import('./consultation-pdf');await downloadConsultationPdf(exported);setFeedback('Download prepared. Keep your notes somewhere private.');}catch{setFeedback('Download failed. Try the text option in Backup & Journal options.');}}}>Download appointment (PDF)</button>
    {questions.length>0&&<button type="button" className="button secondary" onClick={async()=>{try{await navigator.clipboard.writeText(appointmentQuestionsText(workspace));setFeedback(prev=>prev==='Questions copied to clipboard'?'Questions copied to clipboard\u00A0':'Questions copied to clipboard');}catch{setFeedback(prev=>prev==='Could not copy questions. Try downloading the appointment instead.'?'Could not copy questions. Try downloading the appointment instead.\u00A0':'Could not copy questions. Try downloading the appointment instead.');}}}>Copy questions</button>}
   </div>
   <div className="journal-detail-secondary">
    {!past&&active.date&&<details className="appointment-calendar">
     <summary className="calendar-action">
      <svg className="appointment-calendar-icon" aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>
      <span>Add to calendar</span>
      <svg className="appointment-calendar-chevron" aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 7.5 10 12.5 15 7.5"/></svg>
     </summary>
     <div className="appointment-calendar-menu">
      <div className="appointment-calendar-menu-actions">
       <a className="calendar-action" href={googleCalendarUrl(active)} target="_blank" rel="noopener noreferrer">Google Calendar <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
       <button type="button" className="calendar-action" onClick={()=>{saveFile(appleCalendarFile(active),`appointment-${active.date}.ics`,'text/calendar;charset=utf-8');setFeedback('Calendar file downloaded. Open it in Apple Calendar or another calendar app.');}}>Apple Calendar <span aria-hidden="true">↓</span></button>
      </div>
      <p>Includes appointment details only; Journal notes stay here. Timed events use a one-hour slot that you can adjust in your calendar.</p>
     </div>
    </details>}
    <button type="button" className="button secondary" onClick={()=>{setName(active.label);setDate(active.date);setTime(active.time??'');setLocation(active.location??'');setEditVisitErrors({});setEditVisit(!editVisit);setRescheduling(false);if(rescheduling)setFeedback('');}}>Edit appointment</button>
    {readonly&&<button type="button" className="button secondary" onClick={()=>setEditRecord(true)}>Edit this record</button>}
    {past&&editRecord&&<button type="button" className="button secondary" onClick={()=>setEditRecord(false)}>Done editing</button>}
    {past&&!rescheduling&&<button type="button" className="button secondary" onClick={reopenVisit}>Reopen appointment</button>}
   </div>
  </div>:!creating?<button type="button" className="button" onClick={()=>{setCreating(true);setVisitErrors({});setName('');setDate('');setTime('');setLocation('');setFeedback('');}}>Add an appointment</button>:undefined}/>
  <div className="tools-feedback" role="status" aria-live="polite">{feedback&&<span>{feedback}</span>}{removed&&<button type="button" className="text-button" onClick={()=>{onChange(restoreQuestion(state,removed.question,removed.index));setRemoved(null);setFeedback('Question restored.');}}>Undo remove</button>}</div>
  {!active&&<div className="journal-overview journal-overview-grid">
   <div className="journal-overview-main">
    {creating&&<form className="journal-create panel" aria-labelledby="new-appointment-title" noValidate onSubmit={e=>{e.preventDefault();const values=new FormData(e.currentTarget);createVisit(String(values.get('visitName')??''),String(values.get('visitDate')??''),String(values.get('visitTime')??''),String(values.get('visitLocation')??''));}}>
     <h2 id="new-appointment-title">New appointment</h2>
     <label htmlFor="visit-name">Appointment name (required)<input id="visit-name" name="visitName" required aria-invalid={!!visitErrors.name} aria-describedby={visitErrors.name?'visit-name-error':undefined} maxLength={120} value={name} onChange={e=>{const v=e.target.value;setName(v);if(visitErrors.name&&v.trim())setVisitErrors(prev=>({...prev,name:undefined}));}} placeholder="For example, Cardiology clinic"/></label>
     {visitErrors.name&&<p id="visit-name-error" role="alert">{visitErrors.name}</p>}
     <div className="journal-create-datetime">
      <div className="journal-create-field">
       <label htmlFor="visit-date">Appointment date (required)<input id="visit-date" name="visitDate" type="date" required aria-invalid={!!visitErrors.date} aria-describedby={visitErrors.date?'visit-date-error':undefined} value={date} onInput={e=>{const v=e.currentTarget.value;setDate(v);if(visitErrors.date&&v)setVisitErrors(prev=>({...prev,date:undefined}));}} onChange={e=>{const v=e.target.value;setDate(v);if(visitErrors.date&&v)setVisitErrors(prev=>({...prev,date:undefined}));}}/></label>
       {visitErrors.date&&<p id="visit-date-error" role="alert">{visitErrors.date}</p>}
      </div>
      <div className="journal-create-field">
       <label htmlFor="visit-date-time">Time (optional)<input id="visit-date-time" name="visitTime" type="time" value={time} onInput={e=>setTime(e.currentTarget.value)} onChange={e=>setTime(e.target.value)}/></label>
      </div>
     </div>
     <LocationField id="visit-date-location" value={location} onChange={setLocation}/>
     {pending.length>0&&<p className="journal-create-note">Your {pending.length} saved {pending.length===1?'question will':'questions will'} be added to this appointment.</p>}
     <div className="button-row"><button type="submit" className="button">Create appointment</button><button type="button" className="text-button" onClick={()=>{setCreating(false);setVisitErrors({});}}>Cancel</button></div>
    </form>}
    {(pending.length>0||state.understand||state.ask)&&<section className="journal-pending panel" aria-labelledby="pending-title">
     <div className="journal-section-head">
      <h2 id="pending-title">Questions to organise</h2>
      {pending.length>0&&<span className="journal-count-pill">{pending.length} {pending.length===1?'question':'questions'}</span>}
     </div>
     {appointments.length>0?<p>Choose a visit for these saved questions and notes, or add a new appointment above.</p>:<p>Add a new appointment above to move these saved questions and notes into a visit.</p>}
     {pending.length>0&&<ul className="journal-pending-list">{pending.map(q=><li className="journal-pending-item" key={q.id}>
      {editing===q.id
       ?<div className="journal-pending-edit"><input id={`question-${q.id}`} aria-label="Edit question" aria-invalid={editError} value={editText} maxLength={3000} onChange={e=>{setEditText(e.target.value);setEditError(false);}} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(e.nativeEvent.isComposing||e.keyCode===229)return;finishEdit(q.id);}if(e.key==='Escape'){setEditing('');setEditError(false);}}}/><div className="button-row"><button type="button" className="text-button" onClick={()=>finishEdit(q.id)}>Done</button><button type="button" className="text-button" onClick={()=>{setEditing('');setEditError(false);requestAnimationFrame(()=>document.getElementById(`edit-question-${q.id}`)?.focus());}}>Cancel</button></div>{editError&&<p role="alert">Write a question before saving.</p>}{q.note&&<p className="journal-answer">{q.note}</p>}{q.context&&<span className="journal-pending-source">From {q.context.articleTitle}</span>}</div>
       :<div className="journal-pending-item-row">
         <div className="journal-pending-item-body">
          <p className="journal-pending-item-text">{q.text}</p>
          {q.note&&<p className="journal-answer">{q.note}</p>}
          {q.context&&<span className="journal-pending-source">From {q.context.articleTitle}</span>}
         </div>
         <div className="journal-pending-item-actions">
          <button type="button" className="text-button" id={`edit-question-${q.id}`} onClick={()=>editQuestion(q.id,q.text)}>Edit</button>
          <button type="button" className="text-button" onClick={()=>removeQuestion(q)}>Remove</button>
         </div>
        </div>}
     </li>)}</ul>}
     {(state.understand||state.ask)&&<p className="journal-answer journal-pending-legacy">{notebookNotes({...state,activeAppointmentId:''})}</p>}
     {appointments.length>0&&<form className="journal-assign-bar" aria-labelledby="pending-title" onSubmit={e=>{e.preventDefault();if(!destination){setFeedback('Choose an appointment first.');return;}const next=assignPendingQuestions(state,destination);if(next===state){setFeedback('These combined notes would be longer than 40,000 characters. Shorten the notes before moving them.');return;}openVisit(destination,next);setDestination('');}}>
      <div className="journal-assign-field">
       <label htmlFor="question-visit">Appointment</label>
       <GuideSelect id="question-visit" required value={destination} onChange={e=>setDestination(e.target.value)}>
        <option value="">Choose an appointment</option>
        {[...journal.upcoming,...journal.past].map(a=><option key={a.id} value={a.id}>{a.label} — {formatDate(a.date)}</option>)}
       </GuideSelect>
      </div>
      <button type="submit" className="button secondary">Add to appointment</button>
     </form>}
    </section>}
    <section className="journal-group" aria-labelledby="upcoming-title">
     <div className="journal-section-head">
      <h2 id="upcoming-title">Upcoming appointments</h2>
      {journal.upcoming.length>0&&<span className="journal-count-pill">{journal.upcoming.length}</span>}
     </div>
     {journal.upcoming.length?<div className="journal-cards">{visitCards(journal.upcoming,true)}</div>:<p className="muted">{appointments.length?'No upcoming appointments.':'Add your next appointment to start your journal.'}</p>}
    </section>
    <section className="journal-group" aria-labelledby="past-title">
     <div className="journal-section-head">
      <h2 id="past-title">Past appointments</h2>
      {journal.past.length>0&&<span className="journal-count-pill">{journal.past.length}</span>}
     </div>
     {journal.past.length?<div className="journal-cards">{visitCards(journal.past)}</div>:<p className="muted">Your earlier visits and their answers will appear here.</p>}
    </section>
   </div>
   <aside className="journal-overview-rail" aria-label="Journal details and options">
    {contextSummary}
    {savedGuides}
    {journalOptions}
   </aside>
  </div>}
  {active&&<>
  {editVisit&&<form className="journal-create panel" aria-labelledby="edit-appointment-title" noValidate onSubmit={e=>{e.preventDefault();const values=new FormData(e.currentTarget),visitName=String(values.get('visitName')??'').trim(),visitDate=String(values.get('visitDate')??''),visitTime=String(values.get('visitTime')??''),visitLocation=String(values.get('visitLocation')??'');const errors={name:visitName?undefined:'Enter an appointment name.',date:!visitDate?'Enter an appointment date.':rescheduling&&visitDate<localDate()?'Choose today or a future date to move this appointment back to upcoming.':undefined};setEditVisitErrors(errors);if(errors.name||errors.date){document.getElementById(errors.name?'edit-visit-name':'edit-visit-date')?.focus();return;}try{googleCalendarUrl({label:visitName,date:visitDate,time:visitTime});}catch(error){setFeedback(error instanceof Error?error.message:'Check the appointment time.');return;}onChange({...state,appointments:appointments.map(a=>a.id===active.id?{...a,label:visitName,date:visitDate,time:visitTime,location:visitLocation,...(rescheduling||visitDate!==a.date?{completed:false}:{})}:a)});setEditVisitErrors({});setEditVisit(false);setRescheduling(false);if(rescheduling)setEditRecord(false);setFeedback(rescheduling?'Appointment moved to upcoming.':'Appointment details saved.');}}>
   <h2 id="edit-appointment-title">{rescheduling?'Move appointment to upcoming':'Edit appointment details'}</h2>
   <label htmlFor="edit-visit-name">Appointment name (required)<input id="edit-visit-name" name="visitName" required aria-invalid={!!editVisitErrors.name} aria-describedby={editVisitErrors.name?'edit-visit-name-error':undefined} maxLength={120} value={name} onChange={e=>{const v=e.target.value;setName(v);if(editVisitErrors.name&&v.trim())setEditVisitErrors(prev=>({...prev,name:undefined}));}}/></label>
   {editVisitErrors.name&&<p id="edit-visit-name-error" role="alert">{editVisitErrors.name}</p>}
   <div className="journal-create-datetime">
    <div className="journal-create-field">
     <label htmlFor="edit-visit-date">Appointment date (required)<input id="edit-visit-date" name="visitDate" type="date" required aria-invalid={!!editVisitErrors.date} aria-describedby={editVisitErrors.date?'edit-visit-date-error':undefined} min={rescheduling?localDate():undefined} value={date} onInput={e=>{const v=e.currentTarget.value;setDate(v);if(editVisitErrors.date&&v&&(!rescheduling||v>=localDate()))setEditVisitErrors(prev=>({...prev,date:undefined}));}} onChange={e=>{const v=e.target.value;setDate(v);if(editVisitErrors.date&&v&&(!rescheduling||v>=localDate()))setEditVisitErrors(prev=>({...prev,date:undefined}));}}/></label>
     {editVisitErrors.date&&<p id="edit-visit-date-error" role="alert">{editVisitErrors.date}</p>}
    </div>
    <div className="journal-create-field"><label htmlFor="edit-visit-date-time">Time (optional)<input id="edit-visit-date-time" name="visitTime" type="time" value={time} onInput={e=>setTime(e.currentTarget.value)} onChange={e=>setTime(e.target.value)}/></label></div>
   </div>
   <LocationField id="edit-visit-date-location" value={location} onChange={setLocation}/>
   <div className="button-row"><button type="submit" className="button secondary">{rescheduling?'Move to upcoming':'Save details'}</button><button className="text-button" type="button" onClick={()=>{setEditVisitErrors({});setEditVisit(false);setRescheduling(false);if(rescheduling)setFeedback('');}}>Cancel</button><button className="text-button danger" type="button" onClick={deleteVisit}>Delete appointment</button></div></form>}
  {!readonly&&<>
  <form className="simple-question-form" aria-labelledby="custom-question-label" onSubmit={e=>{e.preventDefault();add(custom);}}><label id="custom-question-label" htmlFor="custom-question">What would you like to ask?</label><div><input id="custom-question" value={custom} maxLength={3000} onChange={e=>setCustom(e.target.value)} placeholder="Write your question"/><button type="submit" className="button">Add question</button></div></form>
  {!questions.length&&<div className="simple-suggestions"><p>Need a starting point?</p>{[...new Set(suggestions)].slice(0,2).map(s=><button type="button" className="suggested-question" key={s} onClick={()=>add(s)}>＋ {s}</button>)}</div>}
  </>}
  {questions.length>0&&<section className="question-list" aria-label="Your questions"><div className="journal-section-head"><h2>Your questions</h2><span className="journal-count-pill">{questions.length}</span></div><ol>{ordered.map(q=>{const guideLinks=(q.sourcePage==='start'||q.context)&&<>{q.sourcePage==='start'&&<a className="question-guide-link" href="/start">Getting started</a>}{q.context&&<a className="question-guide-link" href={`${routeHref('article',q.context.articleId)}#section-${encodeURIComponent(q.context.sectionId)}`} onClick={e=>{if(onOpenContext&&q.context&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();onOpenContext(q.context);}}}>Return to {q.context.articleTitle}</a>}</>;return <li key={q.id} className={`panel question-card ${q.priority?'priority-question':''}`}><div className="question-fields"><div className="simple-question-heading">{readonly?<h3>{q.text}</h3>:editing===q.id?<><label className="sr-only" htmlFor={`question-${q.id}`}>Edit question</label><input id={`question-${q.id}`} value={editText} maxLength={3000} aria-invalid={editError} aria-describedby={editError?`edit-error-${q.id}`:undefined} onChange={e=>{setEditText(e.target.value);setEditError(false);}} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(e.nativeEvent.isComposing||e.keyCode===229)return;finishEdit(q.id);}if(e.key==='Escape'){setEditing('');setEditError(false);requestAnimationFrame(()=>document.getElementById(`edit-question-${q.id}`)?.focus());}}}/><button type="button" className="text-button" onClick={()=>finishEdit(q.id)}>Done</button><button type="button" className="text-button" onClick={()=>{setEditing('');setEditError(false);requestAnimationFrame(()=>document.getElementById(`edit-question-${q.id}`)?.focus());}}>Cancel</button>{editError&&<p role="alert" id={`edit-error-${q.id}`}>Write a question before saving.</p>}</>:<><h3>{q.text}</h3><button type="button" className="text-button" id={`edit-question-${q.id}`} aria-label={`Edit question: ${q.text}`} onClick={()=>editQuestion(q.id,q.text)}>Edit</button></>}</div>{readonly?<><div className="journal-record-answer"><span className="eyebrow">Answer</span><p className="journal-answer">{q.note||'No answer recorded.'}</p></div>{guideLinks&&<div className="simple-question-actions is-readonly">{guideLinks}</div>}</>:<><label htmlFor={`note-${q.id}`}>Answer or notes</label><textarea id={`note-${q.id}`} rows={2} maxLength={10000} value={q.note} onChange={e=>update(q.id,{note:e.target.value,status:e.target.value.trim()?'answered':'open'})} placeholder="Add what the team explained"/><div className="simple-question-actions"><button type="button" className="priority-toggle" aria-pressed={!!q.priority} onClick={()=>{if(!q.priority&&questions.filter(item=>item.priority).length>=3){setFeedback('You can mark three questions important. Unmark one first.');return;}update(q.id,{priority:!q.priority});}}>{q.priority?'★ Important':'☆ Important'}</button>{guideLinks}<button type="button" className="text-button question-remove" aria-label={`Remove question: ${q.text}`} onClick={()=>removeQuestion(q)}>Remove</button></div></>}</div></li>;})}</ol></section>}
  {readonly?!questions.length&&<p className="muted">No questions were recorded for this visit.</p>:null}
  {(!readonly||notebookNotes(workspace))&&<section className="simple-notes simple-notes-card"><h2>Other notes</h2>{readonly?<p className="journal-answer">{notebookNotes(workspace)}</p>:<><label className="sr-only" htmlFor="notebook-notes">Other notes</label><textarea id="notebook-notes" value={notebookNotes(workspace)} onChange={e=>onChange(updateNotebookNotes(workspace,e.target.value))} rows={4} maxLength={40000} placeholder="What was said and what happens next"/></>}</section>}
  {!readonly&&!past&&<div className="journal-complete"><button type="button" className="button secondary" onClick={()=>{onChange({...state,appointments:appointments.map(a=>a.id===active.id?{...a,completed:true}:a)});setEditRecord(false);setFeedback('');}}>Mark appointment as complete</button>{!editVisit&&<button type="button" className="text-button danger" onClick={deleteVisit}>Delete appointment</button>}</div>}
  {journalOptions}
  </>}
  {printVisit?<section className="family-print-sheet appointment-print-sheet" aria-label="Appointment sheet">
   <header><h1>{printVisit.label}</h1><p>{formatDate(printVisit.date)}{printVisit.time?` at ${printVisit.time}`:''}</p>{printVisit.location&&<p>{printVisit.location}</p>}</header>
   <h2>Questions to ask</h2>
   {sheetQuestions.length?<ol>{sheetQuestions.map(q=><li key={q.id}><p>{q.text}</p><div className="appointment-answer-line"/>{sheetQuestions.length<=5&&<div className="appointment-answer-line"/>}</li>)}</ol>:<div className="appointment-answer-space" aria-hidden="true">{Array.from({length:8},(_,i)=><div className="appointment-answer-line" key={i}/>)}</div>}
  </section>:active?<div className="family-print-sheet"><pre>{plainText()}</pre></div>:null}
  <ConfirmDialog request={confirmRequest} onDismiss={()=>setConfirmRequest(null)}/>
 </section>;
}
