import test from 'node:test';
import assert from 'node:assert/strict';
import {startSiteMotion} from '../components/heart/site-motion.ts';

// Capability doubles validate lifecycle logic; these are not browser/layout tests.
function environment({reduced=false,hidden=false,noAnimation=false,noObserver=false}={}){
 const callbacks={intersection:null,mutation:null},animations=[],frames=new Map();let next=0;
 const media=new EventTarget(),print=new EventTarget();media.matches=reduced;print.matches=false;
 const view=new EventTarget();view.innerHeight=800;
 view.matchMedia=query=>query==='print'?print:media;
 view.requestAnimationFrame=fn=>{frames.set(++next,fn);return next;};view.cancelAnimationFrame=id=>frames.delete(id);
 const document=new EventTarget();document.defaultView=view;document.hidden=hidden;document.activeElement=null;
 class ElementDouble extends EventTarget{
  constructor(selector,top=100,parent=null){super();this.selector=selector;this.top=top;this.parentElement=parent;this.ownerDocument=document;this.isConnected=true;this.nodeType=1;this.textContent='Some content';}
  matches(selectors){return selectors.split(',').some(s=>s.trim()===this.selector);}
  closest(selectors){return this.matches(selectors)?this:this.parentElement?.closest(selectors)??null;}
  contains(other){return other===this||!!other&&this.contains(other.parentElement);}
  querySelector(selector){return root.elements.find(e=>e!==this&&this.contains(e)&&e.matches(selector))??null;}
  getBoundingClientRect(){return {top:this.top,bottom:this.top+100,width:300,height:100};}
  animate(keyframes,options){const a={element:this,keyframes,options,cancelled:false,cancel(){this.cancelled=true;this.oncancel?.();}};animations.push(a);return a;}
 }
 const root=new ElementDouble('main');root.elements=[];root.querySelectorAll=selector=>root.elements.filter(e=>e.matches(selector));
 if(noAnimation)root.animate=undefined;
 const observed=new Set();let intersectionDisconnected=false,mutationDisconnected=false;
 if(!noObserver)view.IntersectionObserver=class{
  constructor(fn){callbacks.intersection=fn;}
  observe(node){observed.add(node);}
  unobserve(node){observed.delete(node);}
  disconnect(){intersectionDisconnected=true;observed.clear();}
 };
 view.MutationObserver=class{constructor(fn){callbacks.mutation=fn;}observe(){}disconnect(){mutationDisconnected=true;}};
 const add=(selector,top=100,parent=root)=>{const e=new ElementDouble(selector,top,parent);root.elements.push(e);return e;};
 const flush=()=>{for(const [id,fn] of [...frames]){frames.delete(id);fn();}};
 const focus=node=>{document.activeElement=node;const e=new Event('focusin');Object.defineProperty(e,'target',{value:node});root.dispatchEvent(e);};
 return {root,view,document,media,animations,frames,observed,callbacks,add,flush,focus,get disconnected(){return intersectionDisconnected&&mutationDisconnected;}};
}

test('above-the-fold content stays visible; below-fold entrances run once with a capped stagger',()=>{
 const e=environment();
 const visible=e.add('.article-grid>.article-card');
 const cards=Array.from({length:5},()=>e.add('.article-grid>.article-card',1200));
 const skipped=e.add('.article-grid>.article-card',1500);
 const stop=startSiteMotion(e.root);e.flush();
 assert.equal(e.animations.length,0);assert.ok(!e.observed.has(visible));
 assert.ok(cards.every(card=>e.observed.has(card)));
 for(const card of cards)card.top=805;
 skipped.top=100;
 const entries=[...cards,skipped].map(target=>({target,isIntersecting:true}));
 e.callbacks.intersection(entries);
 assert.deepEqual(e.animations.map(a=>a.options.delay),[0,40,80,120,120]);
 assert.ok(e.animations.every(a=>a.options.duration===360&&a.options.fill==='backwards'&&a.keyframes[0].translate==='0 9px'));
 assert.ok(cards.every(card=>!e.observed.has(card)));
 e.callbacks.intersection(entries);e.flush();assert.equal(e.animations.length,5);
 stop();assert.ok(e.animations.every(a=>a.cancelled));assert.ok(e.disconnected);
});
test('reduced motion and missing capabilities leave content alone',()=>{
 for(const options of [{reduced:true},{hidden:true},{noAnimation:true},{noObserver:true}]){const e=environment(options);e.add('.page-heading');e.add('.article-grid>.article-card',1200);const stop=startSiteMotion(e.root);e.flush();assert.equal(e.animations.length,0);stop();}
});
test('keyboard focus, reduced motion, hidden pages and printing cancel running decoration',()=>{
 const e=environment(),card=e.add('.article-grid>.article-card',805),button=e.add('button',805,card);
 const stop=startSiteMotion(e.root);e.flush();
 const reveal=()=>{const el=e.add('.article-grid>.article-card',805);e.callbacks.mutation([{type:'childList',target:e.root,addedNodes:[el],removedNodes:[]}]);e.flush();e.callbacks.intersection([{target:el,isIntersecting:true}]);};
 e.callbacks.intersection([{target:card,isIntersecting:true}]);
 e.focus(button);assert.ok(e.animations.at(-1).cancelled);
 e.document.activeElement=null;reveal();
 e.media.matches=true;e.media.dispatchEvent(new Event('change'));assert.ok(e.animations.at(-1).cancelled);
 e.media.matches=false;e.media.dispatchEvent(new Event('change'));reveal();
 e.document.hidden=true;e.document.dispatchEvent(new Event('visibilitychange'));assert.ok(e.animations.at(-1).cancelled);
 e.document.hidden=false;e.document.dispatchEvent(new Event('visibilitychange'));reveal();
 e.view.dispatchEvent(new Event('beforeprint'));assert.ok(e.animations.at(-1).cancelled);
 const count=e.animations.length;reveal();assert.equal(e.animations.length,count);
 e.view.dispatchEvent(new Event('afterprint'));reveal();assert.ok(e.animations.length>count);stop();
});
test('route, audience and diagram fades do not animate the logo or replay entrances',()=>{
 const e=environment(),body=e.add('.guide-header-body'),svg=e.add('svg',120,body),control=e.add('button');
 const stop=startSiteMotion(e.root);e.flush();assert.equal(e.animations.length,0);
 e.document.activeElement=control;
 e.callbacks.mutation([{type:'attributes',target:e.root},{type:'attributes',target:svg}]);
 assert.deepEqual(e.animations.map(a=>a.element),[body]);
 assert.deepEqual(e.animations[0].keyframes,[{opacity:.65},{opacity:1}]);
 e.callbacks.mutation([{type:'attributes',target:svg}]);
 assert.equal(e.animations.at(-1).element,body);
 const logo=e.add('.heart-mark',120,body);
 e.callbacks.mutation([{type:'attributes',target:e.root}]);
 assert.equal(e.animations.length,1);assert.ok(logo.isConnected);stop();
});
test('step captions fade once per mutation batch without remounting live regions',()=>{
 const e=environment(),caption=e.add('.condition-journey-caption [aria-live]');const stop=startSiteMotion(e.root);e.flush();
 const text={nodeType:3,parentElement:caption};e.callbacks.mutation([{type:'characterData',target:text},{type:'characterData',target:text}]);
 assert.equal(e.animations.length,1);assert.equal(e.animations[0].element,caption);assert.equal(e.animations[0].options.duration,180);assert.ok(!('translate' in e.animations[0].keyframes[0]));stop();
});
test('a focused form and nested panels are not given competing entrances',()=>{
 const e=environment(),form=e.add('.journal-create'),input=e.add('input',100,form);e.document.activeElement=input;e.add('.question-card',100,form);
 const stop=startSiteMotion(e.root);e.flush();assert.equal(e.animations.length,0);stop();
});
test('teardown cancels scheduled work and unsupported animation errors are harmless',()=>{
 const e=environment(),card=e.add('.article-grid>.article-card',805);card.animate=()=>{throw Error('unsupported');};const stop=startSiteMotion(e.root);e.flush();e.callbacks.intersection([{target:card,isIntersecting:true}]);assert.equal(e.animations.length,0);stop();
 const pending=environment();pending.add('.page-heading');const cleanup=startSiteMotion(pending.root);assert.equal(pending.frames.size,1);cleanup();assert.equal(pending.frames.size,0);pending.flush();assert.equal(pending.animations.length,0);
});

test('removed off-screen and animated nodes release observer and animation references',()=>{
 const e=environment(),card=e.add('.article-grid>.article-card',805),later=e.add('.article-grid>.article-card',1200);
 const stop=startSiteMotion(e.root);e.flush();assert.ok(e.observed.has(later));
 e.callbacks.intersection([{target:card,isIntersecting:true}]);
 e.callbacks.mutation([{type:'childList',target:e.root,addedNodes:[],removedNodes:[card,later]}]);
 assert.ok(!e.observed.has(later));assert.ok(e.animations[0].cancelled);stop();
});
