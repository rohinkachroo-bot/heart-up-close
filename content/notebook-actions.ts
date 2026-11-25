import type {FamilyState} from './learning-state';
export const questionKey=(text:string)=>text.trim().replace(/\s+/g,' ').toLocaleLowerCase('en-GB');
export function hasQuestion(questions:FamilyState['questions'],text:string){const key=questionKey(text);return !!key&&questions.some(q=>questionKey(q.text)===key);}
export function appendQuestion(state:FamilyState,question:FamilyState['questions'][number]):FamilyState{
 const appointmentId=question.appointmentId??state.activeAppointmentId??'';
 if(!question.text.trim()||hasQuestion(state.questions.filter(q=>(q.appointmentId??'')===appointmentId),question.text))return state;
 return {...state,questions:[...state.questions,{...question,text:question.text.trim(),...(appointmentId?{appointmentId}:{})}]};
}
export function restoreQuestion(state:FamilyState,question:FamilyState['questions'][number],index:number):FamilyState{
 if(state.questions.some(q=>q.id===question.id))return state;
 const questions=[...state.questions];questions.splice(Math.max(0,Math.min(index,questions.length)),0,question);return {...state,questions};
}

/** Commit one answer without changing any other visit or note. */
export function saveAnswer(state:FamilyState,id:string,note:string):FamilyState{
 return {...state,questions:state.questions.map(q=>q.id===id?{...q,note,status:note.trim()?'answered':'open'}:q)};
}
