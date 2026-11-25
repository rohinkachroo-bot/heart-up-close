'use client';
import {createContext,useContext,type ReactNode,type MouseEvent} from 'react';
import {editorialHref,matchesEditorialCopy,type EditorialDestination} from '../../content/editorial-links';
import type {SiteRoute} from '../../content/navigation';
import './editorial-copy.css';
import GlossaryPopover from './GlossaryPopover';
import {findGlossaryTerm} from '../../content/page-details';
import {glossaryPreview} from '../../content/glossary-discovery';
type CopyRoute=Pick<SiteRoute,'view'|'id'>;
const CopyContext=createContext<{route?:CopyRoute;child?:boolean;onFollow?:(to:EditorialDestination,audience?:SiteRoute['audience'])=>void}>({});
export function EditorialCopyProvider({children,route,child,onFollow}:{children:ReactNode;route:CopyRoute;child:boolean;onFollow:(to:EditorialDestination,audience?:SiteRoute['audience'])=>void}){
 return <CopyContext.Provider value={{route,child,onFollow}}>{children}</CopyContext.Provider>;
}
export default function EditorialCopy({text,route,limit,links}:{text:string;route?:CopyRoute;limit?:number;links?:ReturnType<typeof matchesEditorialCopy>}){
 const context=useContext(CopyContext);
 const matches=links??matchesEditorialCopy(text,{route:context.child?{...route??context.route??{view:'children',id:''},audience:'children'}:route??context.route,limit:limit??(context.child?1:2)});
 if(!matches.length)return text;
 const pieces:ReactNode[]=[];
 let offset=0;
 for(const {start,end,to} of matches){
  const href=editorialHref(to,context.child);
  if(!href||href==='/not-found')continue;
  const follow=(event:MouseEvent<HTMLAnchorElement>)=>{

   if(!context.onFollow||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
   event.preventDefault();context.onFollow(to,to.childVersion?(context.child?'children':undefined):undefined);
  };
  const phrase=text.slice(start,end);
  const view=(route??context.route)?.view;
  const term=(view==='article'||view==='heart')&&to.view==='glossary'&&to.id?findGlossaryTerm(to.id):undefined;
  pieces.push(text.slice(offset,start),term
   ?<GlossaryPopover key={start} href={href} term={term.term} summary={glossaryPreview(term)} onFollow={follow}>{phrase}</GlossaryPopover>
   :<a key={start} className="editorial-link" href={href} onClick={follow}>{phrase}</a>);
  offset=end;
 }
 return <>{pieces}{text.slice(offset)}</>;
}
