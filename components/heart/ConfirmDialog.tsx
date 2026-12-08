'use client';

import {useEffect,useId,useRef,useState} from 'react';
import './confirm-dialog.css';

export interface ConfirmRequest {
 title:string;
 message:string;
 confirmLabel:string;
 cancelLabel:string;
 danger?:boolean;
 onConfirm:()=>void;
 onCancel?:()=>void;
}

export default function ConfirmDialog({request,onDismiss}:{
 request:ConfirmRequest|null;
 onDismiss:()=>void;
}){
 const id=useId();
 const dialogRef=useRef<HTMLDialogElement>(null);
 const cancelRef=useRef<HTMLButtonElement>(null);
 const triggerRef=useRef<HTMLElement|null>(null);
 const activeRef=useRef<ConfirmRequest|null>(null);
 const [lastRequest,setLastRequest]=useState<ConfirmRequest|null>(request);
 if(request&&request!==lastRequest)setLastRequest(request);
 const display=request??lastRequest;

 useEffect(()=>{
  const dialog=dialogRef.current;
  if(!dialog)return;
  dialog.setAttribute('closedby','any');
 },[]);

 useEffect(()=>{
  const dialog=dialogRef.current;
  if(!dialog)return;
  if(request){
   activeRef.current=request;
   triggerRef.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
   if(!dialog.open){
    dialog.returnValue='cancel';
    dialog.showModal();
    requestAnimationFrame(()=>cancelRef.current?.focus({preventScroll:true}));
   }
  }else if(dialog.open){
   dialog.close('cancel');
  }
 },[request]);

 const handleClose=()=>{
  const dialog=dialogRef.current;
  const current=activeRef.current;
  activeRef.current=null;
  const confirmed=dialog?.returnValue==='confirm';
  onDismiss();
  if(confirmed)current?.onConfirm();
  else current?.onCancel?.();
  if(!confirmed&&triggerRef.current?.isConnected){
   const target=triggerRef.current;
   requestAnimationFrame(()=>target.focus({preventScroll:true}));
  }
  triggerRef.current=null;
 };

 return <dialog
  ref={dialogRef}
  className="confirm-dialog"
  aria-labelledby={display?`${id}-title`:undefined}
  aria-describedby={display?`${id}-desc`:undefined}
  onClose={handleClose}
  onClick={event=>{
   const dialog=dialogRef.current;
   if(!dialog||event.target!==dialog)return;
   if(event.clientX===0&&event.clientY===0)return;
   const rect=dialog.getBoundingClientRect();
   const outside=event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom;
   if(outside)dialog.close('cancel');
  }}
 >
  {display&&<form method="dialog" className="confirm-dialog-form">
   <h2 id={`${id}-title`}>{display.title}</h2>
   <p id={`${id}-desc`}>{display.message}</p>
   <div className="confirm-dialog-actions">
    <button ref={cancelRef} type="submit" value="cancel" className="button secondary" autoFocus>{display.cancelLabel}</button>
    <button type="submit" value="confirm" className={display.danger?'button confirm-dialog-danger':'button'}>{display.confirmLabel}</button>
   </div>
  </form>}
 </dialog>;
}
