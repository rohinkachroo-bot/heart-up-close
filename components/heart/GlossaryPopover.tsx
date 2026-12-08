'use client';

import {useCallback,useEffect,useId,useLayoutEffect,useRef,useState,type MouseEvent} from 'react';

const hoverDelay=175;
const openEvent='heart-glossary-open';

export default function GlossaryPopover({href,term,summary,children,onFollow}:{
 href:string;term:string;summary:string;children:string;onFollow:(event:MouseEvent<HTMLAnchorElement>)=>void;
}){
 const id=useId(),wrapper=useRef<HTMLSpanElement>(null),trigger=useRef<HTMLAnchorElement>(null);
 const panel=useRef<HTMLSpanElement>(null),fullLink=useRef<HTMLAnchorElement>(null);
 const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 const focusEntry=useRef(false),pinned=useRef(false);
 const [open,setOpen]=useState(false);
 const stopTimer=useCallback(()=>clearTimeout(timer.current),[]);
 const close=useCallback((restore=false)=>{
  stopTimer();pinned.current=false;focusEntry.current=false;
  if(restore)trigger.current?.focus({preventScroll:true});
  setOpen(false);
 },[stopTimer]);
 const show=(focus=false)=>{
  stopTimer();
  document.dispatchEvent(new CustomEvent(openEvent,{detail:id}));
  if(focus){
   pinned.current=true;
   if(open)fullLink.current?.focus({preventScroll:true});
   else focusEntry.current=true;
  }
  setOpen(true);
 };
 useEffect(()=>stopTimer,[stopTimer]);
 useLayoutEffect(()=>{
  if(!open)return;
  const anchor=trigger.current,box=panel.current;
  if(!anchor||!box)return;
  const supportsAnchor=typeof CSS!=='undefined'&&typeof CSS.supports==='function'
   &&CSS.supports('position-area','block-end')&&CSS.supports('anchor-name','--a');
  if(supportsAnchor){
   anchor.dataset.glossaryAnchor='open';
   box.style.left='';box.style.top='';box.style.maxHeight='';
  }
  box.showPopover?.();
  let observer:IntersectionObserver|null=null;
  const position=()=>{
   const rect=anchor.getBoundingClientRect(),viewport=document.documentElement;
   const headerBottom=document.querySelector('.site-header')?.getBoundingClientRect().bottom??0;
   const margin=16,gap=6,topLimit=Math.max(margin,headerBottom+gap);
   if(rect.bottom<topLimit||rect.top>=viewport.clientHeight-margin){close();return;}
   const below=viewport.clientHeight-margin-rect.bottom-gap,above=rect.top-gap-topLimit;
   box.style.maxHeight=`${Math.max(0,viewport.clientHeight-topLimit-margin)}px`;
   const rightLimit=viewport.clientWidth-margin-box.offsetWidth;
   const height=box.offsetHeight;
   const controls=anchor.closest('.condition-journey-caption')?.querySelector('.condition-journey-controls')?.getBoundingClientRect();
   const roomBelow=controls&&controls.top>=rect.bottom?Math.min(below,controls.top-rect.bottom-2*gap):below;
   const top=roomBelow>=height||roomBelow>=above?rect.bottom+gap:rect.top-gap-height;
   box.style.left=`${Math.max(margin,Math.min(rect.left,rightLimit))}px`;
   box.style.top=`${Math.max(topLimit,Math.min(top,viewport.clientHeight-margin-height))}px`;
  };
  if(supportsAnchor){
   if(typeof IntersectionObserver==='function'){
    observer=new IntersectionObserver(entries=>{
     if(entries.some(entry=>!entry.isIntersecting))close();
    },{threshold:0});
    observer.observe(anchor);
   }
  }else{
   position();
   window.addEventListener('resize',position);
   window.addEventListener('scroll',position,true);
  }
  if(focusEntry.current){focusEntry.current=false;fullLink.current?.focus({preventScroll:true});}
  const outside=(event:PointerEvent)=>{if(!wrapper.current?.contains(event.target as Node))close();};
  const escape=(event:KeyboardEvent)=>{
   if(event.key==='Escape'&&!event.defaultPrevented){event.preventDefault();close(!!wrapper.current?.contains(document.activeElement));}
  };
  const another=(event:Event)=>{if((event as CustomEvent).detail!==id)close();};
  document.addEventListener('pointerdown',outside,true);
  document.addEventListener('keydown',escape);
  document.addEventListener(openEvent,another);
  return ()=>{
   box.hidePopover?.();
   if(supportsAnchor)delete anchor.dataset.glossaryAnchor;
   observer?.disconnect();
   document.removeEventListener('pointerdown',outside,true);
   document.removeEventListener('keydown',escape);
   document.removeEventListener(openEvent,another);
   if(!supportsAnchor){
    window.removeEventListener('resize',position);
    window.removeEventListener('scroll',position,true);
   }
  };
 },[close,id,open]);
 return <span ref={wrapper} className="editorial-glossary" onBlur={event=>{
  if(!event.currentTarget.contains(event.relatedTarget as Node|null))close();
 }} onPointerEnter={event=>{
  if(event.pointerType!=='mouse')return;
  stopTimer();
  if(!open)timer.current=setTimeout(()=>show(),hoverDelay);
 }} onPointerLeave={event=>{
  if(event.pointerType!=='mouse')return;
  stopTimer();
  if(!pinned.current&&!wrapper.current?.contains(document.activeElement))timer.current=setTimeout(()=>close(),hoverDelay);
 }}>
  <a ref={trigger} className="editorial-link" href={href} aria-haspopup="dialog" aria-expanded={open} aria-controls={id}
   onKeyDown={event=>{if(event.key===' '&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();show(true);}}}
   onClick={event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;event.preventDefault();show(true);}}>{children}</a>
  <span ref={panel} id={id} role="dialog" aria-labelledby={id+'-title'} aria-describedby={id+'-summary'} data-nosnippet="" popover="manual" hidden={!open} className="editorial-glossary-panel"
   onPointerEnter={stopTimer}>
   <strong id={id+'-title'}>{term}</strong>
   <span id={id+'-summary'} className="editorial-glossary-summary">{summary}</span>
   <a ref={fullLink} href={href} onClick={onFollow}>Read full entry in glossary <span aria-hidden="true">→</span></a>
   <button type="button" aria-label="Close glossary definition" onClick={()=>close(true)}>×</button>
  </span>
 </span>;
}
