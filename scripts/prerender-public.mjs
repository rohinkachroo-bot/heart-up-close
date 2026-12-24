import {mkdir,rm,writeFile,readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {unstable_dev} from 'wrangler';
import {findGlossaryTerm,publicPaths,sitemapRoutes,sitemapLastChecked,routeHref,primaryGlossaryGuides,glossaryRelatedGuides,guideSearchMetadata} from './public-route-data.mjs';
const directory='dist/client/__public-pages';
const origin='https://heartupclose.co.uk';
let termCount=0;
const entities={'&amp;':'&','&quot;':'"','&#x27;':"'",'&lt;':'<','&gt;':'>'};
const decode=text=>text.replace(/&amp;|&quot;|&#x27;|&lt;|&gt;/g,e=>entities[e]);
const medicalTopics={
 vsd:'MedicalCondition',asd:'MedicalCondition',pda:'MedicalCondition',avsd:'MedicalCondition',
 'pulmonary-stenosis':'MedicalCondition','aortic-stenosis':'MedicalCondition',coarctation:'MedicalCondition',
 'tetralogy-of-fallot':'MedicalCondition',transposition:'MedicalCondition',hlhs:'MedicalCondition',
 'single-ventricle':'MedicalCondition',tapvc:'MedicalCondition','truncus-arteriosus':'MedicalCondition','ebsteins-anomaly':'MedicalCondition',
 ecg:'MedicalTest',echo:'MedicalTest','cardiac-mri':'MedicalTest','cardiac-ct':'MedicalTest',
 'cardiac-catheterisation':'MedicalProcedure',anaesthesia:'MedicalProcedure','heart-surgery':'MedicalProcedure',
};
function readStructuredData(path,html){
 const schemaBlocks=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
 assert.equal(schemaBlocks.length,1,path+' one structured data block');
 assert.ok(!schemaBlocks[0][1].includes('<'),path+' safely escaped script text');
 const schema=JSON.parse(schemaBlocks[0][1]);
 assert.equal(schema['@context'],'https://schema.org',path);
 return schema;
}
function verifyPageSchema(path,html,description,schema){
 const [page,second]=schema['@graph'];
 assert.equal(page.description,decode(description),path+' description matches metadata');
 assert.equal(page.inLanguage,'en-GB',path);
 assert.equal(page.url,origin+path,path);
 const organizationId=origin+'/#organization';
 if(path==='/'){
  assert.equal(page['@type'],'WebSite');
  assert.equal(page.name,'Heart Up Close');
  assert.deepEqual(page.alternateName,['Heart Up Close UK','heartupclose.co.uk']);
  assert.deepEqual(second,{
   '@type':'Organization','@id':organizationId,name:'Heart Up Close',url:origin+'/',
   logo:origin+'/heart-up-close-approved.webp',
   description:'Plain English UK educational resource for families living with congenital heart conditions.',
   sameAs:['https://www.linkedin.com/in/rohin-kachroo-35a6089b/'],
   email:'mailto:feedback@heartupclose.co.uk',
  });
  return;
 }
 assert.equal(second['@type'],'BreadcrumbList',path);
 const reviewBadge=html.match(/<p class="guide-review-badge">([\s\S]*?)<\/p>/)?.[1];
  if(!reviewBadge){
   for(const key of ['lastReviewed','reviewedBy','review'])assert.ok(!Object.hasOwn(page,key),path+' no review claim');
  }else{
   assert.match(reviewBadge,/Clinically reviewed/,path);
   if(page.lastReviewed)assert.ok(reviewBadge.includes(page.lastReviewed),path+' review date is visible');
   if(page.reviewedBy)assert.equal(page.reviewedBy['@type'],'Person',path);
  }

 const expected=[['Home','/']];
 if(path.startsWith('/conditions/')){
  assert.equal(page['@type'],'MedicalWebPage',path);
  assert.deepEqual(page.audience,{'@type':'PeopleAudience',audienceType:'Parents and families of children with congenital heart conditions'});
  assert.deepEqual(page.publisher,{'@id':organizationId});
  const header=html.match(/<nav class="page-breadcrumb"[^>]*>(.*?)<\/nav>/s)?.[1];
  const [,hubPath,hubName]=[...header.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)][1];
  expected.push([decode(hubName),hubPath]);
  assert.equal(page.name,decode(html.match(/<h1[^>]*>([^<]+)<\/h1>/)[1]),path);
  const referenceList=html.match(/<details class="article-reference"[^>]*>(.*?)<\/details>/s)?.[1];
  assert.ok(referenceList,path+' visible references');
  const citation=[...referenceList.matchAll(/<a href="([^"]+)"/g)].map(([,url])=>decode(url));
  assert.deepEqual(page.citation??[],citation,path+' citations match linked sources');
  const topic=medicalTopics[path.slice('/conditions/'.length)];
  assert.deepEqual(page.about,topic?{'@type':topic,name:page.name}:undefined,path+' correct topic type');
 }else assert.match(page['@type'],path==='/heart'&&reviewBadge?/^MedicalWebPage$/:/^(WebPage|CollectionPage)$/,path);
 expected.push([page.name,path]);
 assert.deepEqual(second.itemListElement,expected.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:origin+path})),path+' breadcrumb trail');
}
function verifyGlossary(path,html,head,description,schema){
 if(path==='/glossary'){
  assert.deepEqual(schema,{'@context':'https://schema.org','@type':'DefinedTermSet',name:'Heart glossary',description:'Find plain English explanations of heart terms.',url:origin+path});
  return;
 }
 const {term,definition}=findGlossaryTerm(path.slice('/glossary/'.length));
 const headings=[...html.matchAll(/<h1(?:\s[^>]*)?>([^<]*)<\/h1>/g)].map(match=>match[1]);
 assert.deepEqual(headings,[term],path+' one matching h1');
 assert.match(html,/<nav[^>]*aria-label="Breadcrumb"[^>]*>[\s\S]*?<a href="\/glossary">Heart glossary<\/a>[\s\S]*?<\/nav>[\s\S]*?<h1[ >]/,path+' glossary breadcrumb');
 const decoded=decode(description);
 const prefix=decoded.replace(/…$/,'');
 assert.ok(definition.startsWith(prefix)&&decoded.length<=155,path+' excerpt from actual definition');
 if(decoded.endsWith('…')){
  assert.ok(decoded.length>=130,path+' trimmed description length');
  assert.match(definition.slice(prefix.length),/^[\s.,;:—–-]/,path+' whole word ending');
 }
 assert.equal(head.match(/<meta property="og:description" content="([^"]+)"/)?.[1],description,path+' Open Graph description');
 assert.equal(head.match(/<meta name="twitter:description" content="([^"]+)"/)?.[1],description,path+' Twitter description');
 const [definedTerm,breadcrumbs]=schema['@graph'];
 assert.deepEqual(definedTerm,{'@type':'DefinedTerm',name:term,description:definition,url:origin+path,inDefinedTermSet:origin+'/glossary'});
 assert.deepEqual(breadcrumbs,{'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Heart glossary','/glossary'],[term,path]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:origin+path}))});
 const slug=path.slice('/glossary/'.length);
 const related=html.match(/<section class="glossary-discovery-card glossary-related-guides"[^>]*>(.*?)<\/section>/s);
 assert.ok(related&&related.index<html.indexOf('class="term-sources"'),path+' related guides precede references');
 const expected=glossaryRelatedGuides[slug].map(({view,id})=>routeHref(view,id));
 assert.ok(expected.length>=1&&expected.length<=3,path+' has one to three related guides');
 assert.deepEqual([...related[1].matchAll(/href="([^"]+)"/g)].map(([,href])=>href),expected,path);
 for(const href of expected)assert.ok(publicPaths.includes(href),path+' links to a real guide');
 if(Object.hasOwn(primaryGlossaryGuides,slug)){
  const target=routeHref('article',primaryGlossaryGuides[slug]);
  const primary=html.match(/<section class="glossary-discovery-card glossary-primary-guide"[^>]*>(.*?)<\/section>/s);
  assert.ok(primary&&primary.index<related.index,path+' primary guide precedes related guides');
  assert.ok(primary[1].includes('href="'+target+'"')&&publicPaths.includes(target),path+' full family guide');
 }
 termCount++;
}
await rm(directory,{recursive:true,force:true});
await mkdir(directory,{recursive:true});
const worker=await unstable_dev('dist/server/index.js',{
 config:'dist/server/wrangler.json',local:true,port:0,inspectorPort:0,persist:false,logLevel:'error',
 experimental:{disableExperimentalWarning:true,watch:false,disableDevRegistry:true},
});
try{
 const titles=new Set(),descriptions=new Set();
 for(const path of publicPaths){
  const response=await worker.fetch('http://localhost'+path);
  assert.equal(response.status,200,path);
  const html=await response.text();
  assert.match(html,/<h1[ >]/,path+' must contain real semantic content');
  const head=html.split('</head>')[0];
  const title=head.match(/<title>(.*?)<\/title>/s)?.[1];
  const description=head.match(/<meta name="description" content="([^"]+)"/s)?.[1];
  assert.doesNotMatch(html,/<a[^>]+href="\/pathway(?:[?#"])/,path+' legacy link');
  if(path==='/start'){assert.equal(decode(title),'Getting started after a child’s heart diagnosis: UK parent guide | Heart Up Close');assert.ok(head.includes('rel="canonical" href="'+origin+'/start"'));}
  assert.ok(title&&!titles.has(title),path+' unique title: '+title);titles.add(title);
  assert.ok(description&&!descriptions.has(description),path+' unique description');descriptions.add(description);
  const duplicate=path.startsWith('/glossary/')&&Object.hasOwn(primaryGlossaryGuides,path.slice('/glossary/'.length));
  const canonical=head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const expectedCanonical=duplicate?origin+routeHref('article',primaryGlossaryGuides[path.slice('/glossary/'.length)]):origin+path;
  assert.equal(canonical,expectedCanonical,path+' exact canonical URL');
  assert.ok(html.includes('Independent clinical review pending')||html.includes('class="guide-review-badge"'),path+' review notice');
  assert.match(head,/<meta property="og:site_name" content="Heart Up Close"/,path);
  assert.match(html,/<div class="footer-bottom" data-nosnippet="">[\s\S]*?call 999\.<\/p><\/div>/,path);
  const indexing=process.env.NEXT_PUBLIC_ALLOW_INDEXING!=='false';
  const expectedRobots=!indexing?'noindex, nofollow':'index, follow';
  assert.ok(head.includes(`<meta name="robots" content="${expectedRobots}"`),path+' indexing policy');
  const guideSeo=path.startsWith('/conditions/')&&guideSearchMetadata[path.slice('/conditions/'.length)];
  if(path==='/'||guideSeo){
   const [expectedTitle,expectedDescription]=guideSeo
    ?[guideSeo[0]+' | Heart Up Close',guideSeo[1]]
    :['Heart Up Close - Congenital Heart Guide for Families','Plain English UK guides to children’s congenital heart conditions, interactive blood-flow diagrams, an ages 6–10 child explorer and private clinic Journal.'];
   assert.equal(decode(title),expectedTitle,path);
   assert.equal(decode(description),expectedDescription,path);
   for(const [key,value] of [['property="og:title"',title],['name="twitter:title"',title],['property="og:description"',description],['name="twitter:description"',description]])assert.ok(head.includes(`<meta ${key} content="${value}"`),path+' matching social metadata');
  }
  const schema=readStructuredData(path,html);
  if(path==='/glossary'||path.startsWith('/glossary/'))verifyGlossary(path,html,head,description,schema);
  else verifyPageSchema(path,html,description,schema);
  // Keep the framework bootstrap/RSC payload: the saved HTML hydrates normally.
  await writeFile(directory+'/'+encodeURIComponent(path).replaceAll('%','_')+'.html',html);
 }
 // Full build-time check of dynamic routes which must bypass static HTML.
 for(const [path,status] of [['/?view=article&id=vsd',308],['/?view=prepare',308],['/conditions/not-a-condition',404],['/not-a-page',404],['/heart?audience=children',200],['/when-to-get-help?condition=coarctation',200],['/journal',200],['/bookmarks',200],['/pathway',308],['/pathway?condition=tetralogy-of-fallot&stage=hospital&audience=parents',308]]){
  const response=await worker.fetch('http://localhost'+path,{redirect:'manual'});
  assert.equal(response.status,status,path);
  if(path.startsWith('/pathway')){assert.equal(new URL(response.headers.get('location'),'http://localhost').href,'http://localhost'+path.replace('/pathway','/start')+'#reading-list');continue;}
  if(status===404){
   const html=await response.text();
   const head=html.match(/<head(?:\s[^>]*)?>([\s\S]*?)<\/head>/i)?.[1]??'';
   const tags=[...head.matchAll(/<meta\b[^>]*\bname="robots"[^>]*>/gi)].map(([tag])=>tag.match(/\bcontent="([^"]*)"/i)?.[1]);
   assert.equal(tags.length,1,path+' has exactly one robots tag');
   assert.match(tags[0]??'',/^noindex(?:,\s*nofollow)?$/,path+' is not indexed');
  }
  if(path.includes('condition=')){
   const html=await response.text();
   assert.match(html,/cold feet or legs/);
   assert.ok(html.includes(`<link rel="canonical" href="${origin}/when-to-get-help"`),path+' canonical omits query');
  }
  if(['/journal','/bookmarks'].includes(path)){
   const html=await response.text();
   assert.equal((html.match(/<meta name="robots" content="noindex, nofollow"\s*\/?>/g)??[]).length,1,path+' private robots metadata');
   assert.equal((html.match(/<meta name="robots"/g)??[]).length,1,path+' no competing robots metadata');
  }
  if(path.includes('audience'))assert.match(await response.text(),/aria-pressed="true">With a child/);
 }
 const robotsResponse=await worker.fetch('http://localhost/robots.txt');
 assert.equal(robotsResponse.status,200);
 const robots=await robotsResponse.text();
 assert.match(robots,/User-agent: \*\nAllow: \//);
 assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
 assert.match(robots,/User-agent: Google-Extended\nAllow: \//);
 assert.doesNotMatch(robots,/Disallow: \/\s*\n/);
 const sitemapResponse=await worker.fetch('http://localhost/sitemap.xml');
 assert.equal(sitemapResponse.status,200);
 const sitemap=await sitemapResponse.text();
 assert.equal(sitemap,await readFile('public/sitemap.xml','utf8'));
 const entries=[...sitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod><\/url>/g)];
 assert.equal(Object.keys(primaryGlossaryGuides).length,16);
 assert.equal(entries.length,92);
 assert.deepEqual(entries.map(([,loc])=>loc),sitemapRoutes.map(route=>origin+routeHref(route.view,route.id)));
 assert.equal(entries.filter(([,loc])=>loc.startsWith(origin+'/glossary/')).length,43);
 assert.equal(entries.filter(([,loc])=>loc.startsWith(origin+'/conditions/')).length,37);
 const fallback=entries[0][2];
 for(const [index,[,loc,date]] of entries.entries()){
  assert.equal(new Date(date).toISOString().slice(0,10),date,loc+' valid lastmod');
  assert.equal(date,sitemapLastChecked(sitemapRoutes[index])??fallback,loc+' lastmod source');
 }
 const llmsResponse=await worker.fetch('http://localhost/llms.txt');
 assert.equal(llmsResponse.status,200);
 assert.equal(llmsResponse.headers.get('content-type'),'text/plain; charset=utf-8');
 const llms=await llmsResponse.text();
 assert.match(llms,/^# Heart Up Close\n\n> .*independent clinical review is pending, and the site is not medical advice\./);
 const llmsPaths=[...llms.matchAll(/^- \[.+?\]\((https:\/\/heartupclose\.co\.uk[^)]+)\)/gm)].map(([,url])=>new URL(url).pathname);
 const hubPaths=['/start','/heart','/conditions','/hospital','/children','/life','/support','/when-to-get-help','/glossary','/sources','/about'];
 const articlePaths=sitemapRoutes.filter(r=>r.view==='article').map(r=>routeHref(r.view,r.id));
 assert.deepEqual(llmsPaths.toSorted(),[...hubPaths,...articlePaths].sort(),'all 48 hub and guide llms.txt links');
 console.log(`Verified headings, descriptions and structured data for ${termCount} glossary terms and the hub.`);
 console.log(`Pre-rendered and verified ${publicPaths.length} public routes; redirects, child mode, private routes and unknown paths passed.`);
}finally{await worker.stop();}
// Restart so the assets service sees the completed HTML files, then verify
// the same Worker + ASSETS path used in production (not just the files).
const staticWorker=await unstable_dev('dist/server/index.js',{
 config:'dist/server/wrangler.json',local:true,port:0,inspectorPort:0,persist:false,logLevel:'error',
 experimental:{disableExperimentalWarning:true,watch:false,disableDevRegistry:true},
});
try{
 for(const path of publicPaths){
  const response=await fetch('http://127.0.0.1:'+staticWorker.port+path,{redirect:'manual'});
  assert.equal(response.status,200,path+' '+response.headers.get('location'));
  assert.equal(response.headers.get('x-heart-render'),'prerendered',path+' static delivery');
  const html=await response.text();
  assert.match(html,/<h1[ >]/);
  readStructuredData(path,html);
 }
 for(const path of ['/heart?audience=children','/?view=article&id=vsd','/journal','/bookmarks','/pathway','/does-not-exist']){
  const response=await fetch('http://127.0.0.1:'+staticWorker.port+path,{redirect:'manual'});
  assert.equal(response.headers.get('x-heart-render'),null,path+' must use the router');
 }
 const rsc=await fetch('http://127.0.0.1:'+staticWorker.port+'/conditions/vsd',{headers:{RSC:'1'}});
 assert.equal(rsc.headers.get('x-heart-render'),null,'RSC requests bypass saved HTML');
 assert.match(rsc.headers.get('content-type'),/text\/x-component/);
 const head=await fetch('http://127.0.0.1:'+staticWorker.port+'/conditions/vsd',{method:'HEAD'});
 assert.equal(head.status,200);assert.equal(head.headers.get('x-heart-render'),'prerendered');
 console.log('Verified static Worker delivery on every public route; query/RSC/privacy bypasses and HEAD passed.');
}finally{await staticWorker.stop();}
// Wrangler may retain registry handles after both local Workers are stopped.
process.exit(0);
