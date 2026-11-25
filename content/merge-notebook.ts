import {questionKey} from './notebook-actions.ts';
import type {FamilyState} from './learning-state';

function applyEdits<T extends {id:string}>(current:T[],before:T[],after:T[]):T[]{
 const original=new Map(before.map(item=>[item.id,item]));
 const edits=new Map(after.map(item=>[item.id,item]));
 const merged=current.flatMap(item=>{
  const old=original.get(item.id),next=edits.get(item.id);
  if(!old)return [item];
  if(!next)return [];
  const change=Object.fromEntries(Object.entries(next).filter(([key,value])=>value!==old[key as keyof T]));
  return [{...item,...change}];
 });
 const ids=new Set(merged.map(item=>item.id));
 return [...merged,...after.filter(item=>!original.has(item.id)&&!ids.has(item.id))];
}

/** Replay only the edits made in this tab against the latest device copy. */
export function mergeNotebook(current:FamilyState,before:FamilyState,after:FamilyState):FamilyState{
 const removed=new Set(before.bookmarks.filter(id=>!after.bookmarks.includes(id)));
 const appointments=applyEdits(current.appointments??[],before.appointments??[],after.appointments??[]);
 const appointmentIds=new Set(appointments.map(item=>item.id));
 const existingQuestionIds=new Set(current.questions.map(item=>item.id));
 const seen=new Set<string>();
 const priorities=new Map<string,number>();
 const questions=applyEdits(current.questions,before.questions,after.questions).flatMap(item=>{
  const appointmentId=item.appointmentId&&appointmentIds.has(item.appointmentId)?item.appointmentId:'';
  const key=appointmentId+'|'+questionKey(item.text);
  // Ignore simultaneous duplicate adds while retaining separately recorded answers.
  if(!existingQuestionIds.has(item.id)&&seen.has(key)&&!item.note)return [];
  seen.add(key);
  const used=priorities.get(appointmentId)??0;
  const priority=!!item.priority&&used<3;
  if(priority)priorities.set(appointmentId,used+1);
  return [{...item,appointmentId,priority}];
 });
 const active=before.activeAppointmentId!==after.activeAppointmentId?after.activeAppointmentId:current.activeAppointmentId;
 return {
  ...current,
  ...(after.childContext && JSON.stringify(before.childContext)!==JSON.stringify(after.childContext)
   && (Date.parse(after.childContext.updatedAt??'')||0)>=(Date.parse(current.childContext?.updatedAt??'')||0)
   ?{childContext:after.childContext}:{}),
  questions,
  appointments,
  bookmarks:[...new Set([...current.bookmarks.filter(id=>!removed.has(id)),...after.bookmarks.filter(id=>!before.bookmarks.includes(id))])],
  ...(before.understand!==after.understand?{understand:after.understand}:{}),
  ...(before.ask!==after.ask?{ask:after.ask}:{}),
  activeAppointmentId:active&&appointmentIds.has(active)?active:'',
 };
}
