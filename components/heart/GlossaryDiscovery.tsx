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
 return <div className="glossary-discovery">
  {primary&&<section className="glossary-discovery-card glossary-primary-guide" aria-label="Read the full family guide">
   <h2>Read the full family guide</h2>
   {link('article',primary.title,primary.id)}
  </section>}
  {related.length>0&&<section className="glossary-discovery-card glossary-related-guides" aria-label="Explore related Heart Up Close guides">
   <h2>Explore related Heart Up Close guides</h2>
   <ul>{related.map(({view,id})=>{
    const label=view==='article'?articles.find(article=>article.id===id)?.title:hubLabels[view];
    return label?<li key={id??view}>{link(view,label,id)}</li>:null;
   })}</ul>
  </section>}
 </div>;
}
