/* The shell owns its router and provides its own links. */
/* eslint-disable @next/next/no-html-link-for-pages */
import type {ReactNode} from 'react';

export default function PageHeader({title,lead,home,section,actions,controls,id,landing=false}:{
 title:ReactNode;lead?:ReactNode;home?:ReactNode;section?:ReactNode;actions?:ReactNode;controls?:ReactNode;id?:string;landing?:boolean;
}){
 return <header className={`page-heading page-header${landing?' page-header-landing':''}`}>
  {!landing&&<div className="page-header-context"><nav className="page-breadcrumb" aria-label="Breadcrumb">{home??<a href="/">Home</a>}{section&&<><span aria-hidden="true">/</span>{section}</>}</nav>{actions&&<div className="page-header-actions">{actions}</div>}</div>}
  <div className="page-header-title"><h1 id={id} tabIndex={-1}>{title}</h1>{lead&&<p>{lead}</p>}</div>
  {controls&&<div className="page-header-controls">{controls}</div>}
 </header>;
}
