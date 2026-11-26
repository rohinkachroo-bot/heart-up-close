'use client';
import {useEffect,useRef} from 'react';

export default function DeviceSaveChoice({onChoose,onCancel,error}:{onChoose:(persist:boolean)=>void;onCancel:()=>void;error:string}){
 const first=useRef<HTMLButtonElement>(null);
 useEffect(()=>{first.current?.focus({preventScroll:true});first.current?.closest('.device-save-choice')?.scrollIntoView({block:'nearest'});},[]);
 return <div className="device-save-choice" role="group" aria-label="Choose how to keep this item" onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();onCancel();}}}>
  <p>Save this on your device so it isn&apos;t lost if you refresh?</p>
  <div className="button-row"><button ref={first} type="button" className="button" onClick={()=>onChoose(true)}>Turn on device saving</button><button type="button" className="button secondary" onClick={()=>onChoose(false)}>Keep for this visit only</button><button type="button" className="text-button" onClick={onCancel}>Cancel</button></div>
  {error&&<p role="alert">{error}</p>}
 </div>;
}
