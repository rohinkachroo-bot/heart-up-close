/** Progressive decoration only: no hidden classes, routing, focus or state writes. */
const entranceSelector = [
 '.hero-copy', '.parent-start-card', '.page-heading', '.tools-intro', '.children-intro',
 '.home-main>.heart-feature>div:last-child', '.home-pair>div', '.article-grid>.article-card',
 '.pathway-list .article-card', '.journal-cards>.journal-appointment-card', '.equipment-grid>.equipment-card',
 '.article-questions', '.condition-extra-details', '.life-practical-section',
 '.hospital-guide-photo', '.journal-companion',
 '.glossary-term', '.source-record', '.about-prose>section', '.child-heart', '.learning-checks', '.feelings-panel',
 '.journal-create', '.journal-pending', '.question-card', '.backup-preview', '.empty-state',
].join(',');
const updateSelector = [
 '.condition-journey-caption [aria-live]',
 '.tools-intro>h1', '.tools-feedback>span',
 '.check-explanation', '.feeling-prompt', '.child-step-copy', '.child-route-result',
].join(',');
const calm = 'cubic-bezier(.22,1,.36,1)';

export function startSiteMotion(root:HTMLElement):()=>void {
 const view=root.ownerDocument.defaultView;
 if(!view||!view.matchMedia||typeof root.animate!=='function')return ()=>{};
 const preference=view.matchMedia('(prefers-reduced-motion: reduce)');
 const printMedia=view.matchMedia('print');
 const document=root.ownerDocument;
 const seen=new WeakSet<Element>();
 const pending=new Set<Element>();
 const active=new Map<Element,Animation>();
 let stopped=false,printing=false,frame=0;
 const allowed=()=>!stopped&&!printing&&!printMedia.matches&&!preference.matches&&!document.hidden;
 const cancelAll=()=>{for(const animation of active.values())animation.cancel();active.clear();};
 const play=(element:Element,enter=false,delay=0)=>{
  if(!allowed()||!element.isConnected||typeof element.animate!=='function'||element.querySelector('.heart-mark'))return;
  // Keyboard interaction is immediate; entering decorations never mask focus.
  const focused=document.activeElement;
  if(focused?.matches('button,a,input,textarea,select,summary')&&element.contains(focused))return;
  active.get(element)?.cancel();
  const frames:Keyframe[]=enter
   ?[{opacity:.35,translate:'0 9px'},{opacity:1,translate:'0 0'}]
   :[{opacity:.65},{opacity:1}];
  // Independent translate leaves card hover transforms and sticky positioning intact.
  try{
   const animation=element.animate(frames,{duration:enter?360:180,delay,easing:calm,fill:'backwards'});
   active.set(element,animation);
   const finish=()=>{if(active.get(element)===animation)active.delete(element);};
   animation.onfinish=finish;animation.oncancel=finish;
  }catch{/* Unsupported decoration must never affect content. */}
 };
 // Observe a small band below the viewport so entrances can start before paint.
 // An anchor jump or fast scroll may bypass the band; keep already-visible
 // content steady. Nothing is hidden in markup or while waiting for observation.
 const observer=typeof view.IntersectionObserver==='function'?new view.IntersectionObserver(entries=>{
  let index=0;
  for(const entry of entries)if(entry.isIntersecting&&pending.delete(entry.target)){
   observer?.unobserve(entry.target);
   seen.add(entry.target);
   const rect=entry.target.getBoundingClientRect();
   if(rect.bottom>0&&rect.top>=view.innerHeight-Math.min(rect.height*.42,180))play(entry.target,true,Math.min(index++*40,120));
  }
 },{rootMargin:'0px 0px -6% 0px'}):null;
 const discover=()=>{
  frame=0;
  if(!allowed())return;
  for(const element of root.querySelectorAll<HTMLElement>(entranceSelector)){
   if(seen.has(element)||pending.has(element))continue;
   const parent=element.parentElement?.closest(entranceSelector);
   if(parent&&root.contains(parent)){seen.add(element);continue;}
   const rect=element.getBoundingClientRect();
   if(rect.width===0||rect.height===0)continue;
   if(rect.top<view.innerHeight||!observer)seen.add(element);
   else{pending.add(element);observer.observe(element);}
  }
 };
 const schedule=()=>{if(!frame&&allowed())frame=view.requestAnimationFrame(discover);};
 const updates=typeof view.MutationObserver==='function'?new view.MutationObserver(records=>{
  const changed=new Set<Element>();
  let added=false,surfaceChanged=false;
  const releasePending=()=>{observer?.disconnect();pending.clear();};
  for(const record of records){
   if(record.type==='attributes'){
    const element=record.target as Element;
    if(element===root)surfaceChanged=true;
    else if(root.contains(element)&&!element.matches('svg'))changed.add(element);
    continue;
   }
   if(record.type==='childList'){
    if(Array.from(record.addedNodes).some(node=>node.nodeType===1))added=true;
    for(const removed of record.removedNodes){
     for(const target of pending)if(removed.contains(target)){observer?.unobserve(target);pending.delete(target);}
     for(const [target,animation] of active)if(removed.contains(target))animation.cancel();
    }
   }
   const element=record.target.nodeType===1?record.target as Element:record.target.parentElement;
   const target=element?.closest<HTMLElement>(updateSelector);
   if(target&&root.contains(target)&&target.textContent?.trim())changed.add(target);
  }
  if(surfaceChanged){
   cancelAll();releasePending();
   const hasNativeTransitions=typeof (document as Document&{startViewTransition?:unknown}).startViewTransition==='function';
   if(!hasNativeTransitions){
    const surface=root.matches('.home-main')?root.querySelector('.home-hero'):root.querySelector('.guide-header-body')??root;
    if(surface)play(surface);
   }
  }else for(const target of changed)play(target);
  if(added||surfaceChanged)schedule();
 }):null;
 const toggle=(event:Event)=>{if((event.target as Element)?.matches?.('details[open]'))schedule();};
 const focus=(event:Event)=>{
  const target=event.target as Node|null;
  if(!target||!(target as Element).matches?.('button,a,input,textarea,select,summary'))return;
  for(const [element,animation] of active)if(element.contains(target))animation.cancel();
 };
 const preferenceChanged=()=>{if(preference.matches){cancelAll();observer?.disconnect();pending.clear();}else schedule();};
 const visibilityChanged=()=>{if(document.hidden)cancelAll();else schedule();};
 const beforePrint=()=>{printing=true;cancelAll();};
 const afterPrint=()=>{printing=false;schedule();};
 const printChanged=()=>{if(printMedia.matches)cancelAll();else schedule();};
 preference.addEventListener('change',preferenceChanged);
 printMedia.addEventListener('change',printChanged);
 document.addEventListener('visibilitychange',visibilityChanged);
 root.addEventListener('focusin',focus);
 root.addEventListener('toggle',toggle,true);
 view.addEventListener('beforeprint',beforePrint);
 view.addEventListener('afterprint',afterPrint);
 updates?.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['data-surface-key']});
 schedule();
 return ()=>{
  stopped=true;
  if(frame)view.cancelAnimationFrame(frame);
  observer?.disconnect();pending.clear();updates?.disconnect();cancelAll();
  preference.removeEventListener('change',preferenceChanged);
  printMedia.removeEventListener('change',printChanged);
  document.removeEventListener('visibilitychange',visibilityChanged);
  root.removeEventListener('focusin',focus);
  root.removeEventListener('toggle',toggle,true);
  view.removeEventListener('beforeprint',beforePrint);
  view.removeEventListener('afterprint',afterPrint);
 };
}
