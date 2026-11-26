import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createRequire} from 'node:module';
import ts from 'typescript';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const root=resolve(import.meta.dirname,'..'),req=createRequire(resolve(root,'package.json'));
for(const extension of ['.ts','.tsx'])req.extensions[extension]=(module,file)=>module._compile(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
req.extensions['.css']=()=>{};
const Site=req(resolve(root,'components/heart/Site.tsx')).default;
const {conditions}=req(resolve(root,'content/conditions.ts'));
const {guides}=req(resolve(root,'content/guides.ts'));
const render=(route)=>renderToStaticMarkup(createElement(Site,{initialRoute:{id:'',q:'',...route}}));
test('all main views and articles share a single header without an edition banner or legacy action rows',()=>{
 const routes=[...['home','start','heart','conditions','hospital','life','support','glossary','sources','prepare','about','children','bookmarks','help','review','search'].map(view=>({view})),
  ...[...conditions,...guides].map(article=>({view:'article',id:article.id}))];
 for(const route of routes){
  const html=render(route),header=html.match(/<header class="page-heading page-header[^"]*">([\s\S]*?)<\/header>/g)??[];
  assert.equal(header.length,1,JSON.stringify(route));
  assert.match(header[0],/<h1[ >]/,JSON.stringify(route));
  assert.doesNotMatch(html,/class="edition-banner"|class="article-actions"|class="condition-audience"|class="guide-jump"/);
  assert.ok((header[0].match(/class="page-header-controls"/g)??[]).length<=1);
 }
});
test('directory searches and live counts stay in the same header slot',()=>{
 for(const view of ['conditions','hospital','life','glossary','sources']){
  const header=render({view}).match(/<header class="page-heading page-header">([\s\S]*?)<\/header>/)?.[1]??'';
  assert.match(header,/class="header-filter"[\s\S]*type="search"[\s\S]*role="status"/,view);
 }
});
test('the usual heart can open directly in child mode',()=>{
 const html=render({view:'heart',audience:'children'});
 assert.match(html,/aria-pressed="true">With a child/);
 assert.match(html,/aria-label="Choose a step"/);
});
test('the conditions directory exposes named save controls and clean condition links',()=>{
 const html=renderToStaticMarkup(createElement(Site,{initialRoute:{view:'conditions',id:'',q:''}}));
 assert.match(html,/aria-label="Save Ventricular septal defect \(VSD\) to Journal" aria-pressed="false"/);
 assert.match(html,/href="\/conditions\/vsd"/);
});

const {matchesEditorialCopy,editorialHref}=req(resolve(root,'content/editorial-links.ts'));
const {routeFromLocation}=req(resolve(root,'content/navigation.ts'));
const {glossary}=req(resolve(root,'content/guides.ts'));
const {glossaryId}=req(resolve(root,'content/guide-search.ts'));
test('editorial links pick precise terms, avoid self links, and do not mistake ECHO for a scan',()=>{
 const text='The pulmonary veins return blood to the left atrium. An echocardiogram shows this.';
 const matches=matchesEditorialCopy(text,{limit:3});
 assert.deepEqual(matches.map(m=>[text.slice(m.start,m.end),editorialHref(m.to)]),[
  ['pulmonary veins','/glossary/pulmonary-vein'],['left atrium','/glossary/atrium'],['echocardiogram','/conditions/echo'],
 ]);
 assert.equal(matchesEditorialCopy('An echo',{route:{view:'article',id:'echo'}}).map(m=>editorialHref(m.to))[0],'/glossary/echo');
 assert.deepEqual(matchesEditorialCopy('ECHO offers information for families.'),[]);
 const seen=new Set();
 assert.equal(matchesEditorialCopy('Echo and ECG',{seen}).length,2);
 assert.equal(matchesEditorialCopy('An echocardiogram and an ECG',{seen}).length,0);
});
test('editorial links leave ambiguous initials unlinked and require exact case for other initialisms',()=>{
 assert.deepEqual(matchesEditorialCopy('As a family, do as you normally would. AS and PS are ambiguous. A PS or ps can end a note.'),[]);
 assert.deepEqual(matchesEditorialCopy('ct scans, mri, Ecg, pe and vsd are not correctly written initials.',{limit:10}),[]);
 const text='Ask about aortic stenosis, pulmonary stenosis, VSD, ECGs, a CT scan, MRI and PE.';
 assert.deepEqual(matchesEditorialCopy(text,{limit:10}).map(({start,end,to})=>[text.slice(start,end),editorialHref(to)]),[
  ['aortic stenosis','/conditions/aortic-stenosis'],
  ['pulmonary stenosis','/conditions/pulmonary-stenosis'],
  ['VSD','/conditions/vsd'],
  ['ECGs','/conditions/ecg'],
  ['CT scan','/conditions/cardiac-ct'],
  ['MRI','/conditions/cardiac-mri'],
  ['PE','/conditions/activity-play'],
 ]);
});
test('editorial links on every guide resolve to an authored page, glossary term or support section',()=>{
 const articles=[...conditions,...guides],ids=new Set(articles.map(a=>a.id));
 const terms=new Set(glossary.map(t=>glossaryId(t.term)));
 for(const {id} of articles){
  const html=render({view:'article',id,audience:'parents'});
  const links=[...html.matchAll(/class="editorial-link" href="([^"]+)"/g)];
  assert.ok(links.length>0,id);
  assert.doesNotMatch(html,/<a class="editorial-link"[^>]*>(?:as|ps)<\/a>/i,id);
  for(const [,href] of links){
   const url=new URL(href,'https://heartupclose.co.uk'),route=routeFromLocation(url.pathname,url.search);
   assert.notEqual(route.view,'not-found',href);
   if(route.view==='article')assert.ok(ids.has(route.id)&&route.id!==id,href);
   if(route.view==='glossary')assert.ok(terms.has(route.id),href);
   if(url.hash)assert.ok(render(route).includes(`id="${url.hash.slice(1)}"`),href);
  }
 }
});

test('conditions show a filter group and Everyday life lists all ten guides once by topic',()=>{
 const conditionsHtml=render({view:'conditions'});
 assert.match(conditionsHtml,/role="group" aria-label="Filter conditions by type"/);
 assert.match(conditionsHtml,/aria-pressed="true">All \(14\)</);
 const life=render({view:'life'});
 for(const label of ['Feeding, growing and medicines','Nursery, school and play','Family wellbeing and practical support','Growing up'])assert.ok(life.includes(label),label);
 for(const guide of guides.filter(g=>g.category==='life')){
  assert.equal((life.match(/<article class="article-card">[\s\S]*?<\/article>/g)??[]).filter(card=>card.includes(`href="/conditions/${guide.id}"`)).length,1,guide.id);
 }
 assert.doesNotMatch(life,/Find a starting point/);
});
test('conditions offer a collapsed written summary and one combined sources drawer in either mode',()=>{
 for(const {id} of conditions){
  const parent=render({view:'article',id,audience:'parents'});
  assert.match(parent,/<details class="condition-written-summary"><summary>Prefer to read a written summary\?<\/summary>/);
  assert.match(parent,/id="section-explanation"/);
  assert.match(parent,/id="section-difference"/);
  assert.doesNotMatch(parent,/Diagram sources and scope/);
  const child=render({view:'article',id,audience:'children'});
  assert.doesNotMatch(child,/condition-written-summary/);
  for(const [html,drawer] of [[parent,'article-reference'],[child,'child-story-sources']]){
   const entry=html.split(`<details class="${drawer}">`);
   assert.equal(entry.length,2,id);
   const sources=entry[1].split('</details>')[0];
   for(const {url} of req(resolve(root,'content/flow-maps.ts')).conditionFlows[id].sources)
    assert.ok(sources.includes(url.replaceAll('&','&amp;')),id+' '+url);
  }
 }
});
test('clipboard text keeps the active appointment private and puts important questions first without reordering answered questions',()=>{
 const {appointmentQuestionsText}=req(resolve(root,'content/notebook-model.ts'));
 const questions=[
  {text:'Answered question',note:'Saved answer',status:'answered',appointmentId:'active'},
  {text:'Open question',note:'',status:'open',appointmentId:'active'},
  {text:'Priority question',note:'',status:'open',appointmentId:'active',priority:true},
  {text:'Another visit',note:'Private',status:'open',appointmentId:'other'},
 ];
 assert.equal(appointmentQuestionsText({questions,activeAppointmentId:'active'}),'1. ★ Important: Priority question\n\n2. Answered question\nAnswer: Saved answer\n\n3. Open question');
});

test('inline fallback identifies the arterial duct and never redirects a child to an adult test guide',()=>{
 const urls=(text,route)=>matchesEditorialCopy(text,{route,limit:4}).map(m=>editorialHref(m.to));
 assert.deepEqual(urls('arterial duct',{view:'article',id:'hlhs'}),['/glossary/arterial-duct']);
 assert.deepEqual(urls('discharge plan',{view:'article',id:'going-home'}),['/glossary/discharge']);
 assert.deepEqual(urls('cardiac MRI',{view:'article',id:'cardiac-mri'}),['/glossary/mri']);
 assert.deepEqual(urls('congenital-heart resources',{view:'support',id:''}),[]);
 assert.ok(!urls('echocardiogram',{view:'article',id:'vsd',audience:'children'}).includes('/conditions/echo'));
 assert.doesNotMatch(render({view:'article',id:'vsd'}),/audience=[^"' ]*Object/);
});

test('legacy storage preserves other data when a blank question existed, while backup import rejects it',()=>{
 const {parseNotebook,parseBackup,assignPendingQuestions}=req(resolve(root,'content/notebook-model.ts'));
 const appointment={id:'visit',label:'Example clinic',date:'',summary:'x'.repeat(40000),nextSteps:'',clarify:''};
 const state={understand:'Unassigned note',ask:'',bookmarks:[],appointments:[appointment],questions:[{id:'empty',text:'  ',note:''},{id:'kept',text:'What happens next?',note:''}]};
 assert.equal(parseBackup({format:'heart-by-heart-notebook',version:2,notebook:state},[]),null);
 assert.deepEqual(parseNotebook(state,[],true).questions.map(q=>q.id),['kept']);
 assert.equal(assignPendingQuestions(state,'visit'),state);
});

test('rendered guide links have no empty destinations',()=>{
 for(const article of [...conditions,...guides]){
  const html=render({view:'article',id:article.id});
  assert.doesNotMatch(html,/<a\b[^>]*\bhref=""[^>]*>/,article.id);
 }
});

test('Pillar 1 keeps the first homepage quiet and shares direct child reading links',()=>{
 const home=render({view:'home'});
 assert.match(home,/Build a reading list for your child/);assert.doesNotMatch(home,/class="child-shortcuts"/);
 const route=routeFromLocation('/pathway','?condition=transposition&stage=hospital&audience=children');
 const html=render(route);
 for(const label of ['In hospital','With a child','Copy reading list link','Save reading list to Journal','Use this condition and stage across the site'])assert.ok(html.includes(label),label);
 assert.match(html,/href="\/conditions\/transposition\?audience=children"/);
 const help=render(routeFromLocation('/when-to-get-help','?condition=coarctation'));
 assert.match(help,/<option value="coarctation" selected/);
 assert.doesNotMatch(help,/Showing signs for your saved condition/);
 assert.equal(routeFromLocation('/when-to-get-help','?condition=all').id,'all');
});

test('glossary hub exposes a pressed-state filter and links every preview to its full term',()=>{
 const html=render({view:'glossary'});
 assert.match(html,/aria-pressed="false">Clinic-letter words &amp; abbreviations/);
 for(const term of glossary)assert.ok(html.includes(`href="/glossary/${glossaryId(term.term)}"`),term.term);
});
test('all glossary pages render the new sections, Journal question and sources in order',()=>{
 for(const term of glossary){
  const html=render({view:'glossary',id:glossaryId(term.term)});
  assert.ok(html.includes(`tabindex="-1">${term.term}</h1>`),term.term);
  const parts=['Where you might hear it','Why it matters &amp; what to ask',...(term.whyItMattersAndWhatToAsk?.suggestedQuestion?['Add to questions']:[]),'Explore related Heart Up Close guides','class="term-sources"'];
  for(let i=0;i<parts.length;i++)assert.ok(html.indexOf(parts[i])>(i?html.indexOf(parts[i-1]):-1),term.term+': '+parts[i]);
 }
});
test('unmigrated terms still render their existing definition without empty sections',()=>{
 const Entry=req(resolve(root,'components/heart/GlossaryEntry.tsx')).default;
 const html=renderToStaticMarkup(createElement(Entry,{slug:'atrium',term:{term:'Atrium',definition:'An upper chamber of the heart.',sourceIds:['g-circulation']},related:'Related links',sources:'Source links'}));
 assert.match(html,/An upper chamber of the heart/);
 assert.doesNotMatch(html,/Where you might hear it|Why it matters &amp; what to ask/);
 assert.ok(html.indexOf('Related links')<html.indexOf('Source links'));
});
test('inline glossary preview keeps a functional fallback link and a labelled, initially hidden dialog',()=>{
 const guide=render({view:'article',id:'vsd'});
 const pattern=/<a class="editorial-link" href="(\/glossary\/[^"]+)" aria-haspopup="dialog" aria-expanded="false" aria-controls="([^"]+)"[^>]*>[^<]+<\/a><span ([^>]+)>/;
 const match=guide.match(pattern);
 assert.ok(match);
 const [,href,id,panel]=match;
 assert.ok(panel.includes(`id="${id}"`)&&panel.includes('role="dialog"')&&panel.includes('hidden=""'));
 assert.ok(guide.includes(`href="${href}">Read full entry in glossary`));
 assert.doesNotMatch(render({view:'glossary',id:'atrium'}),/aria-haspopup="dialog"/);
});
test('clinic letter classification and previews support overrides and legacy terms',()=>{
 const {glossaryPreview,isClinicLetterTerm}=req(resolve(root,'content/glossary-discovery.ts'));
 const term=glossary.find(t=>t.term==='Atrium');
 assert.equal(isClinicLetterTerm(term,'atrium'),true);
 assert.equal(isClinicLetterTerm({...term,isClinicLetterAbbreviation:false},'atrium'),false);
 assert.equal(isClinicLetterTerm(glossary.find(t=>t.term==='Gastrostomy'),'gastrostomy'),false);
 assert.equal(glossaryPreview({...term,shortSummary:undefined}),'An upper chamber of the heart. It receives blood.');
 assert.equal(glossaryPreview({...term,shortSummary:'New first sentence. New second sentence.'}),'New first sentence. New second sentence.');
});

test('support matcher has one labelled chevron and renders secure resource links for each choice',()=>{
 const {regionalSupport,specialistSupport}=req(resolve(root,'content/regional-support.ts'));
 const {RegionalSupportResults}=req(resolve(root,'components/heart/RegionalSupport.tsx'));
 const html=render({view:'support'});
 assert.match(html,/<label for="regional-support-region">Choose a region<\/label>/);
 assert.equal((html.match(/class="guide-select-chevron"/g)??[]).length,1);
 for(const region of regionalSupport){
  assert.ok(html.includes(`<option value="${region.id}">`),region.id);
  const results=renderToStaticMarkup(createElement(RegionalSupportResults,{id:region.id}));
  for(const resource of [...region.services,...region.support]){
   assert.ok(results.includes(`href="${resource.url}" target="_blank" rel="noopener noreferrer"`),resource.label);
  }
 }
 assert.equal(renderToStaticMarkup(createElement(RegionalSupportResults,{id:'invalid'})),'');
 const specialist=html.slice(html.indexOf('id="support-specific"'),html.indexOf('id="support-reading-title"'));
 for(const s of specialistSupport)assert.ok(specialist.includes(`href="${s.url}" target="_blank" rel="noopener noreferrer"`),s.name);
});
test('Getting started puts both diagnosis guides before a canonical-clean reading list',()=>{
 const html=render({view:'start'}),builder=html.indexOf('id="reading-list"');
 for(const slug of ['pregnancy-diagnosis','after-birth-diagnosis'])assert.ok(html.indexOf('href="/conditions/'+slug+'"')>=0&&html.indexOf('href="/conditions/'+slug+'"')<builder);
 for(const [,ids] of html.matchAll(/aria-labelledby="([^"]+)"/g))for(const id of ids.split(' '))assert.ok(html.includes('id="'+id+'"'),id);
 assert.doesNotMatch(html,/href=""|href="[^"]*(?:[?&]stage=|audience=parents|\/pathway)/);
 for(const view of ['hospital','life'])assert.match(render({view}),/class="directory-group-intro"[\s\S]*class="hub-overview-sources"/);
 assert.match(html,/www\.gov\.uk\/government\/publications\/congenital-heart-disease/);
 assert.match(html,/www\.nhs\.uk\/conditions\/congenital-heart-disease/);
});
