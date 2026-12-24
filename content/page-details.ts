import {guideSearchMetadata} from './guide-search-metadata';
import {primaryGlossaryGuides} from './glossary-discovery';
import type {Article} from './schema';
import {glossary} from './guides';
import {glossaryId} from './guide-search';
import {routeHref,type SiteRoute} from './navigation';
export const siteOrigin='https://heartupclose.co.uk';
export const siteName='Heart Up Close';
const pages:Record<string,[string,string]>={
 home:['Congenital Heart Guide for Families','Plain English UK guides to children’s congenital heart conditions, interactive blood-flow diagrams, an ages 6–10 child explorer and private clinic Journal.'],
 start:['Getting started','UK guidance on referrals after the 20-week scan or diagnosis after birth or in childhood. Save three first clinic questions and build a tailored reading list.'],
 heart:['How the heart works','Step-by-step plain English guide to how blood flows through the heart’s chambers, valves, lungs and body, with interactive diagrams for UK families.'],
 conditions:['Heart conditions','Explore plain English guides to congenital heart conditions, with diagrams and questions for your child’s cardiac team.'],
 pathway:['Your learning pathway','Build a reading list for your child’s condition, your stage of care and who is reading.'],
 hospital:['Hospital & Care','Explore UK paediatric heart tests including ECG and echocardiogram, plus guides to preparing for surgery, paediatric intensive care (PICU) and going home.'],
 children:['Explaining heart conditions to children (ages 6–10)','A calm, interactive UK guide to help parents explain congenital heart conditions, heart scans, hospital kit and feelings to children aged 6–10.'],
 life:['Everyday life','Plain English UK guides to everyday life with a congenital heart condition: feeding, medicines, dental care, school, play, family support and growing up.'],
 prepare:['Your Journal','Keep your appointments, questions and answers together in this browser.'],
 support:['Family support','Find someone to talk to, meet other families, or find practical and specialist support.'],
 glossary:['Heart glossary','Find plain English explanations of heart terms.'],
 bookmarks:['Saved guides','Return to the heart guides saved in this browser.'],
 sources:['Sources & review','See the original sources behind the guides and how the information was checked.'],
 about:['About & privacy','Learn about this UK educational resource for congenital heart families, its sources and how it keeps your Journal private.'],
 help:['When to get help','Find out where to turn with concerns about your child’s heart health and how to use their care and contact plan.'],
 review:['Review workspace','Read a guide and record your own comments in this browser.'],
 search:['Search guides','Find guides and glossary terms.'],
};
const glossarySearchTitles:Readonly<Partial<Record<string,string>>>={
 'heart-failure':'Heart failure in babies & children: what it means — Heart glossary',
 'nasogastric-tube':'Nasogastric (NG) feeding tube in children — Heart glossary',
 murmur:'Heart murmur in babies & children — Heart glossary',
 cyanosis:'Cyanosis (low oxygen colour changes) in children — Heart glossary',
};
export const publicViews=Object.keys(pages).filter(view=>!['prepare','bookmarks','pathway','review','search'].includes(view));
const glossaryTerms=new Map(glossary.map(term=>[glossaryId(term.term),term]));
export const findGlossaryTerm=(slug:string)=>glossaryTerms.get(slug);

function glossaryDescription(definition:string){
 const excerpt=(definition.trim().match(/[^.!?]+(?:[.!?]+|$)/g)??[]).slice(0,2).join('').replace(/\s+/g,' ').trim();
 // Keep short definitions intact. For longer ones, keep a complete first
 // sentence when it fits the target, otherwise stop at a whole word.
 if(excerpt.length<=155)return excerpt;
 const first=excerpt.match(/^[^.!?]+[.!?]+/)?.[0];
 if(first&&first.length>=130&&first.length<=155)return first;
 return excerpt.slice(0,155).replace(/\s+\S*$/,'').replace(/[,;:—–-]+$/,'')+'…';
}

export function guideHub(category:Article['category']){
 const view=category==='condition'?'conditions':category;
 return {view,name:pages[view][0],path:routeHref(view)};
}

export function pageDetails(route:SiteRoute,article?:Article){
 const term=route.view==='glossary'?findGlossaryTerm(route.id):undefined;
 const [heading,description]=term?[term.term+' — Heart glossary',glossaryDescription(term.definition)]:article?[article.title,article.summary]:(Object.hasOwn(pages,route.view)?pages[route.view]:undefined)??['Page not found','Find your way back to the heart guides.'];
 const defaultSearchHeading=route.view==='start'?'Getting started after a child’s heart diagnosis: UK parent guide':route.view==='heart'?'How blood flows through the heart step by step: UK family guide':term&&glossarySearchTitles[route.id]?glossarySearchTitles[route.id]:heading;
 const [searchHeading,searchDescription]=(article&&guideSearchMetadata[article.id])??[defaultSearchHeading,description];
 const path=route.view==='article'&&article?routeHref('article',article.id):routeHref(route.view,route.view==='help'?undefined:route.id);
 const url=new URL(path,siteOrigin).href;
 const primaryGuideId=route.view==='glossary'?primaryGlossaryGuides[route.id]:undefined;
 const canonicalUrl=primaryGuideId?new URL(routeHref('article',primaryGuideId),siteOrigin).href:url;
 return {name:heading,title:route.view==='home'?`${siteName} - ${searchHeading}`:`${searchHeading} | ${siteName}`,description:searchDescription,url,canonicalUrl,publicPage:route.view==='article'?!!article:publicViews.includes(route.view)};
}

export function glossaryStructuredData(slug:string){
 const hubUrl=new URL(routeHref('glossary'),siteOrigin).href;
 if(!slug)return {'@context':'https://schema.org','@type':'DefinedTermSet',name:pages.glossary[0],description:pages.glossary[1],url:hubUrl};
 const term=findGlossaryTerm(slug);
 if(!term)return null;
 const url=new URL(routeHref('glossary',slug),siteOrigin).href;
 return {'@context':'https://schema.org','@graph':[
  {'@type':'DefinedTerm',name:term.term,description:term.definition,url,inDefinedTermSet:hubUrl},
  {'@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:'Home',item:new URL('/',siteOrigin).href},
   {'@type':'ListItem',position:2,name:pages.glossary[0],item:hubUrl},
   {'@type':'ListItem',position:3,name:term.term,item:url},
  ]},
 ]};
}
