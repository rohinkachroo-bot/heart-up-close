'use client';
import {useEffect,useRef,useState} from 'react';
import {searchArticles} from '../../content/rules';
import type {Article} from '../../content/schema';
import {glossary} from '../../content/guides';
import {helpSearch,searchGlossary,searchText,glossaryId} from '../../content/guide-search';
import {routeHref} from '../../content/navigation';
export default function NavSearch({articles,onArticle,onTerm,onHelp,onClose,initialQuery='',open=true}:{articles:Article[];onArticle:(id:string)=>void;onTerm:(term:string)=>void;onHelp?:()=>void;onClose:()=>void;initialQuery?:string;open?:boolean}){
 const [query,setQuery]=useState(initialQuery),input=useRef<HTMLInputElement>(null),panel=useRef<HTMLDivElement>(null);
 // Synchronise query state with navigation history.
 // eslint-disable-next-line react-hooks/set-state-in-effect
 useEffect(()=>setQuery(initialQuery),[initialQuery]);
 const closeRef=useRef(onClose);useEffect(()=>{closeRef.current=onClose;},[onClose]);
 useEffect(()=>{if(!open)return;const frame=requestAnimationFrame(()=>input.current?.focus());const dismiss=(event:PointerEvent)=>{if(event.target instanceof Node&&!panel.current?.contains(event.target)&&!(event.target instanceof Element&&event.target.closest('.search-trigger')))closeRef.current();};document.addEventListener('pointerdown',dismiss);return()=>{cancelAnimationFrame(frame);document.removeEventListener('pointerdown',dismiss);};},[open]);

 const closeSearch=()=>{onClose();requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>('.search-trigger')?.focus());};
 const phrase=searchText(query),guides=phrase?searchArticles(articles,query):[],words=phrase?searchGlossary(glossary,query):[];
 const urgent=helpSearch(query);
 const exactWords=words.filter(term=>[term.term,...(term.synonyms??[])].some(name=>searchText(name)===phrase));
 const termLinks=(list:typeof words)=>list.slice(0,4).map(term=><a key={term.term} href={routeHref('glossary',glossaryId(term.term))} onClick={event=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();onTerm(term.term);}}}>{term.term}<span aria-hidden="true">→</span></a>);

 return <div ref={panel} className={`nav-search ${open?'is-open':''}`} id="nav-search" inert={!open} onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();closeSearch();}}}>
  <search><form onSubmit={event=>event.preventDefault()}><svg className="nav-search-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.9"/><path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/></svg><label className="sr-only" htmlFor="nav-search-input">Search guides and words</label><input ref={input} id="nav-search-input" type="search" enterKeyHint="search" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={300} value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search a condition, test or word…"/><button type="button" className="nav-search-close" aria-label="Close search" onClick={()=>{closeSearch();}}><svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 5.5 14.5 14.5M14.5 5.5 5.5 14.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/></svg></button></form></search>
  {phrase&&<div className="nav-search-results"><p className="sr-only" role="status">{guides.length+Number(urgent)} {guides.length+Number(urgent)===1?'guide':'guides'} and {words.length} {words.length===1?'term':'terms'} found</p>{urgent&&<a href={routeHref('help')} onClick={event=>{if(onHelp&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();onHelp();}}}>When to get help<span aria-hidden="true">→</span></a>}{exactWords.length>0&&termLinks(exactWords)}{guides.length>0&&<><p className="eyebrow">Guides</p>{guides.slice(0,8).map(article=><a key={article.id} href={routeHref('article',article.id)} onClick={event=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();onArticle(article.id);}}}>{article.title}<span aria-hidden="true">→</span></a>)}</>}{words.some(word=>!exactWords.includes(word))&&<><p className="eyebrow">Words, explained</p>{termLinks(words.filter(word=>!exactWords.includes(word)))}</>}{!urgent&&!guides.length&&!words.length&&<p className="nav-search-empty">No matches. Try a shorter word or an abbreviation such as VSD.</p>}{guides.length>8&&<p className="nav-search-hint">Showing the first eight guides. Add another word to narrow your search.</p>}</div>}
 </div>;
}
