import type {ReactNode} from 'react';
import type {Article} from '../../content/schema';
import {glossaryRelatedGuides,primaryGlossaryGuides} from '../../content/glossary-discovery';
import './glossary-discovery.css';

const hubLabels={
 heart:'How the heart works',conditions:'Heart conditions',children:'Explore with a child',
 start:'Getting started',hospital:'Hospital & Care',help:'When to get help',life:'Everyday life',
};

export default function GlossaryDiscovery({slug,articles,link,relatedGuides}:{
 slug:string;
 relatedGuides?:string[];
 articles:Article[];
 link:(view:string,label:ReactNode,id?:string)=>ReactNode;
}){
 const primary=articles.find(article=>article.id===primaryGlossaryGuides[slug]);
 const authored=[...new Set(relatedGuides)].filter(id=>id!==primary?.id&&articles.some(a=>a.id===id)).slice(0,3);
 const related=authored.length?authored.map(id=>({view:'article' as const,id})):glossaryRelatedGuides[slug]??[];
 const items=related.map(({view,id})=>({view,id,label:view==='article'?articles.find(article=>article.id===id)?.title:hubLabels[view]})).filter((item):item is {view:typeof item.view;id:string|undefined;label:string}=>Boolean(item.label));
 if(!primary&&!items.length)return null;
 return <section className="glossary-discovery glossary-discovery-card">
  <h2>Explore related Heart Up Close guides</h2>
  {primary&&<p className="glossary-primary-link"><strong>Full guide:</strong> {link('article',primary.title,primary.id)}</p>}
  {items.length>0&&<ul>{items.map(({view,id,label})=><li key={id??view}>{link(view,label,id)}</li>)}</ul>}
 </section>;
}
