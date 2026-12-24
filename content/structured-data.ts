import {reviewDetails} from './clinical-review';
import {brandHeartAsset} from './brand';
import {guideFeedbackEmail} from './feedback';
import {guideReferenceIds} from './flow-source-records';
import {hospitalPhotos} from './hospital-photos';
import {glossaryStructuredData,guideHub,pageDetails,siteName,siteOrigin} from './page-details';
import {uniqueSourceIds} from './source-index';
import type {SiteRoute} from './navigation';
import type {Article,Source} from './schema';

const context='https://schema.org';
const homeUrl=new URL('/',siteOrigin).href;
const inLanguage='en-GB';
const defaultSocialImage=new URL('/heart-up-close-social.png',siteOrigin).href;
const organization={
 '@type':'Organization',
 '@id':homeUrl+'#organization',
 name:siteName,
 url:homeUrl,
 logo:new URL(brandHeartAsset,siteOrigin).href,
 description:'Plain English UK educational resource for families living with congenital heart conditions.',
 sameAs:['https://www.linkedin.com/in/rohin-kachroo-35a6089b/'],
 email:'mailto:'+guideFeedbackEmail,
};
const author={
 '@type':'Person',
 name:'Rohin Kachroo',
 description:'Final-year medical student at Imperial College London',
 sameAs:'https://www.linkedin.com/in/rohin-kachroo-35a6089b/',
};
const collections=new Set(['start','conditions','hospital','children','life','support','sources']);
const medicalTests=new Set(['ecg','echo','cardiac-mri','cardiac-ct']);
const medicalProcedures=new Set(['cardiac-catheterisation','anaesthesia','heart-surgery']);

function breadcrumbs(...pages:{name:string;url:string}[]){
 return {'@type':'BreadcrumbList',itemListElement:[
  {name:'Home',url:homeUrl},...pages,
 ].map(({name,url},i)=>({'@type':'ListItem',position:i+1,name,item:url}))};
}

export function pageStructuredData(route:SiteRoute,article:Article|undefined,sources:ReadonlyMap<string,Source>){
 if(route.view==='glossary')return glossaryStructuredData(route.id);
 const {name,description,url,publicPage}=pageDetails(route,route.view==='article'?article:undefined);
 const review=reviewDetails(article?.clinicalReview);
 if(!publicPage)return null;

 if(route.view==='home')return {'@context':context,'@graph':[
  {'@type':'WebSite','@id':homeUrl+'#website',name:siteName,alternateName:['Heart Up Close UK','heartupclose.co.uk'],url:homeUrl,inLanguage,description,publisher:{'@id':organization['@id']},potentialAction:{'@type':'SearchAction',target:new URL('/search?q={search_term_string}',siteOrigin).href,'query-input':'required name=search_term_string'}},
  organization,
 ]};

 if(article&&(route.view==='article'||review&&route.view==='heart')){
  const hub=guideHub(article.category);
  const citation=uniqueSourceIds(guideReferenceIds(article),sources).flatMap(id=>{
   const source=sources.get(id);
   return source?[source.url]:[];
  });
  const topic=article.category==='condition'?'MedicalCondition':medicalTests.has(article.id)?'MedicalTest':medicalProcedures.has(article.id)?'MedicalProcedure':undefined;
  const photo=hospitalPhotos[article.id];
  const image=photo?new URL('/hospital-photos/'+photo.asset+'.webp',siteOrigin).href:defaultSocialImage;
  return {'@context':context,'@graph':[
   {'@type':'MedicalWebPage',name,description,url,inLanguage,
    mainEntityOfPage:{'@type':'WebPage','@id':url},
    image,
    author,
    dateModified:article.checked,
    audience:{'@type':'PeopleAudience',audienceType:'Parents and families of children with congenital heart conditions'},
    publisher:{'@id':organization['@id']},
    ...(review?.reviewedDate?{lastReviewed:review.reviewedDate}:{}),
    ...(review?.reviewerName?{reviewedBy:{'@type':'Person',name:review.reviewerName,...(review.reviewerRole?{jobTitle:review.reviewerRole}:{})}}:{}),
    ...(citation.length?{citation}:{}),
    ...(topic?{about:{'@type':topic,name:article.title}}:{}),
   },
   route.view==='heart'?breadcrumbs({name,url}):breadcrumbs({name:hub.name,url:new URL(hub.path,siteOrigin).href},{name,url}),
  ]};
 }

 return {'@context':context,'@graph':[
  {'@type':collections.has(route.view)?'CollectionPage':'WebPage',name,description,url,inLanguage},
  breadcrumbs({name,url}),
 ]};
}

/** Keep even a literal closing script tag in authored text inside the JSON. */
export function serializeStructuredData(data:NonNullable<ReturnType<typeof pageStructuredData>>){
 return JSON.stringify(data).replace(/</g,'\\u003c');
}
