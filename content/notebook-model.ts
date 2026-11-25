import {validContext} from './child-context.ts';
import type {Article} from './schema';
import type {FamilyState,Appointment,NotebookQuestion} from './learning-state';
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const text=(v:unknown,max=10000):v is string=>typeof v==='string'&&v.length<=max;
export const makeId=()=>globalThis.crypto?.randomUUID?.()??`note-${Date.now()}-${Math.random().toString(36).slice(2)}`;
export function appointmentQuestions(state:FamilyState,id=state.activeAppointmentId??''){return state.questions.filter(q=>(q.appointmentId??'')===id);}
export function parseNotebook(value:unknown,articles:Article[],recoverLegacy=false):FamilyState|null{
 if(!object(value)||!Array.isArray(value.questions)||value.questions.length>1000||!text(value.understand,40000)||!text(value.ask)||!Array.isArray(value.bookmarks)||value.bookmarks.length>200)return null;
 if(value.childContext!==undefined&&!validContext(value.childContext,articles))return null;
 const storedQuestions=recoverLegacy?value.questions.filter(q=>!object(q)||typeof q.text!=='string'||!!q.text.trim()):value.questions;
 const appointments=value.appointments??[];
 if(!Array.isArray(appointments)||appointments.length>250)return null;
 for(const a of appointments){if(!object(a)||!text(a.id,120)||!a.id||!text(a.label,120)||!a.label.trim()||a.date!==undefined&&(!text(a.date,10)||!(a.date===''||/^\d{4}-\d{2}-\d{2}$/.test(a.date)&&!Number.isNaN(Date.parse(a.date))&&new Date(a.date).toISOString().slice(0,10)===a.date))||!text(a.summary,40000)||!text(a.nextSteps)||!text(a.clarify))return null;}
 if(appointments.some(a=>a.time!==undefined&&(!text(a.time,5)||!(a.time===''||/^([01]\d|2[0-3]):[0-5]\d$/.test(a.time)))||a.location!==undefined&&!text(a.location,500)))return null;
 if(appointments.some(a=>a.completed!==undefined&&typeof a.completed!=='boolean'))return null;
 const appointmentIds=new Set(appointments.map(a=>a.id));if(appointmentIds.size!==appointments.length)return null;
 const active=value.activeAppointmentId??'';if(!text(active,120)||(active!==''&&!appointmentIds.has(active)))return null;
 const ids=new Set<string>();const priorities=new Map<string,number>();
 for(const q of storedQuestions){
  if(!object(q)||!text(q.id,120)||!q.id||ids.has(q.id)||!text(q.text,3000)||!q.text.trim()||!text(q.note)||q.priority!==undefined&&typeof q.priority!=='boolean'||q.status!==undefined&&!['open','answered','again'].includes(String(q.status)))return null;
  ids.add(q.id);const id=q.appointmentId??'';if(!text(id,120)||(id!==''&&!appointmentIds.has(id)))return null;
  if(q.priority){const count=(priorities.get(id)??0)+1;if(count>3)return null;priorities.set(id,count);}
  if(q.context!==undefined){const c=q.context;if(!object(c)||!['articleId','articleTitle','sectionId','sectionTitle'].every(k=>text(c[k],300))||!articles.some(a=>a.id===c.articleId&&a.sections.some(s=>s.id===c.sectionId)))return null;}
 }
 if(!value.bookmarks.every(id=>text(id,120)&&articles.some(a=>a.id===id)))return null;
 return {...(value.childContext?{childContext:value.childContext}:{}),questions:storedQuestions.map(q=>({id:q.id,text:q.text,note:q.note,...(q.sourcePage==="start"?{sourcePage:"start"}:{}),...(q.context?{context:q.context}:{}),...(q.appointmentId?{appointmentId:q.appointmentId}:{}),priority:q.priority??false,status:q.status??'open'})) as NotebookQuestion[],understand:value.understand,ask:value.ask,bookmarks:[...new Set(value.bookmarks)] as string[],appointments:appointments.map(a=>({id:a.id,label:a.label,date:a.date??'',summary:a.summary,nextSteps:a.nextSteps,clarify:a.clarify,...(a.completed!==undefined?{completed:a.completed}:{}),...(a.time!==undefined?{time:a.time}:{}),...(a.location!==undefined?{location:a.location}:{})})) as Appointment[],activeAppointmentId:active};
}
export function createAppointment(state:FamilyState,label:string,date:string):FamilyState{
 const appointment:Appointment={id:makeId(),label:label.trim()||'My appointment',date,summary:'',nextSteps:'',clarify:''};
 return {...state,appointments:[...(state.appointments??[]),appointment],activeAppointmentId:appointment.id};
}
export function carryQuestions(state:FamilyState,from:string,to=state.activeAppointmentId??''):FamilyState{
 const keys=new Set(appointmentQuestions(state,to).map(q=>q.text.trim().replace(/\s+/g,' ').toLowerCase()));
 const questions=appointmentQuestions(state,from).filter(q=>q.status!=='answered'&&q.text.trim()).filter(q=>{const key=q.text.trim().replace(/\s+/g,' ').toLowerCase();if(keys.has(key))return false;keys.add(key);return true;}).map(q=>({...q,id:makeId(),appointmentId:to,priority:false,status:'open' as const,note:''}));
 return {...state,questions:[...state.questions,...questions]};
}
export function appointmentExport(state:FamilyState):FamilyState{
 const current=(state.appointments??[]).find(a=>a.id===state.activeAppointmentId);const questions=appointmentQuestions(state);
 return {...state,understand:current?'':state.understand,ask:current?'':state.ask,questions:[...questions.filter(q=>q.priority),...questions.filter(q=>!q.priority)],appointments:current?[current]:[]};
}

export function localDate(date=new Date()):string{return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
export function isPastAppointment(appointment:Appointment,today=localDate()):boolean{return !!appointment.completed||!!appointment.date&&appointment.date<today;}
export function appointmentJournal(state:FamilyState,today=localDate()){
 const appointments=state.appointments??[];
 return {upcoming:appointments.filter(a=>!isPastAppointment(a,today)).sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')),past:appointments.filter(a=>isPastAppointment(a,today)).sort((a,b)=>b.date.localeCompare(a.date))};
}
/** Move saved questions into a visit without discarding answers or guide links. */
export function assignPendingQuestions(state:FamilyState,id:string):FamilyState{
 if(!state.appointments?.some(a=>a.id===id))return state;
 const priorities=appointmentQuestions(state,id).filter(q=>q.priority).length;let count=priorities;
 const questions=state.questions.map(q=>q.appointmentId?q:{...q,appointmentId:id,priority:q.priority?++count<=3:false});
 const notes=notebookNotes({...state,activeAppointmentId:''});
 const visit=state.appointments.find(a=>a.id===id)!;
 const summary=[visit.summary,notes].filter(Boolean).join('\n\n');
 if(summary.length>40000)return state;
 return {...state,activeAppointmentId:id,questions,understand:'',ask:'',appointments:state.appointments.map(a=>a.id===id?{...a,summary}:a)};
}
export function parseBackup(value:unknown,articles:Article[]){return object(value)&&value.format==='heart-by-heart-notebook'&&(value.version===1||value.version===2)?parseNotebook(value.notebook,articles):null;}

/** Present older multi-field notes as one lossless note in the simpler workspace. */
export function notebookNotes(state:FamilyState):string{
 const current=state.appointments?.find(a=>a.id===state.activeAppointmentId);
 return current?[current.summary,current.nextSteps?`Next steps:\n${current.nextSteps}`:'',current.clarify?`Still to clarify:\n${current.clarify}`:''].filter(Boolean).join('\n\n'):[state.understand,state.ask?`Other things to discuss:\n${state.ask}`:''].filter(Boolean).join('\n\n');
}
export function updateNotebookNotes(state:FamilyState,text:string):FamilyState{
 text=text.slice(0,40000);
 const id=state.activeAppointmentId??'';
 return id?{...state,appointments:state.appointments?.map(a=>a.id===id?{...a,summary:text,nextSteps:'',clarify:''}:a)}:{...state,understand:text,ask:''};
}


/** Clipboard export is scoped to the selected visit and includes only saved answers. */
export function appointmentQuestionsText(state:FamilyState):string{
 const exported=appointmentExport(state),visit=exported.appointments?.[0];
 const header=visit?[visit.label,formatAppointmentDate(visit.date),visit.time?`Time: ${visit.time} (UK time)`:'',visit.location?`Location: ${visit.location}`:''].filter(Boolean).join('\n'):'';
 const notes=visit?notebookNotes(state):'';
 const questions=exported.questions.map((q,i)=>`${i+1}. ${q.priority?'★ Important: ':''}${q.text.trim()}${q.note.trim()?'\nAnswer: '+q.note.trim():''}`).join('\n\n');
 return [header,questions,notes?'Other notes\n'+notes:''].filter(Boolean).join('\n\n');
}
export function formatAppointmentDate(value:string){return value?new Date(value+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'Date not set';}
