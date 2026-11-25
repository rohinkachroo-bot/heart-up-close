import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import Module,{createRequire} from 'node:module';
import ts from 'typescript';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {routeFromLocation,routeFromSearch,routeHref,routeHistoryState} from '../content/navigation.ts';
import {appendQuestion,hasQuestion,restoreQuestion} from '../content/notebook-actions.ts';
import {initialFamilyState,captureQuestion} from '../content/learning-state.ts';
import {conditions} from '../content/conditions.ts';
import {guides} from '../content/guides.ts';
const articles=[...conditions,...guides];
test('search back/forward restores results without putting the query into a shareable URL',()=>{
 const url=routeHref('search');assert.equal(url,'/search');
 const history=routeHistoryState('search','VSD');assert.equal(routeFromSearch('?view=search',history).q,'VSD');
 assert.equal(routeFromSearch('?view=article&id=vsd',history).q,'');
 assert.deepEqual(routeFromSearch('?view=article&id=vsd'),{view:'article',id:'vsd',q:''});
 assert.equal(routeFromSearch('?view=search&q=private%20question').q,'private question');
 assert.equal(routeFromLocation('/search','?q=private%20question',history).q,'VSD');
 assert.deepEqual(routeFromLocation('/conditions/vsd','?audience=children'),{view:'article',id:'vsd',q:'',audience:'children'});
 assert.equal(routeHref('prepare'),'/journal');
 assert.equal(routeHref('article','vsd','children'),'/conditions/vsd?audience=children');
 assert.equal(routeFromLocation('/unrecognised').view,'not-found');
 assert.equal(routeFromSearch('?view=search',{searchQuery:7}).q,'');
 assert.equal(routeHistoryState('search','x'.repeat(400)).searchQuery.length,300);
});
test('repeated question additions preserve the original notes and section context',()=>{
 const question=captureQuestion(conditions[0],conditions[0].sections[0].id);question.note='Answer from our team';
 const state=appendQuestion(structuredClone(initialFamilyState),question);
 assert.equal(appendQuestion(state,{id:'duplicate',text:'  '+question.text.toUpperCase()+'  ',note:''}),state);
 assert.ok(hasQuestion(state.questions,question.text.replaceAll(' ','  ')));
 assert.equal(state.questions[0].note,'Answer from our team');assert.ok(state.questions[0].context);
 assert.equal(appendQuestion(state,{id:'blank',text:'  ',note:''}),state);
});
test('undo removal restores order and notes without overwriting subsequent notebook edits',()=>{
 const removed={id:'b',text:'Second question',note:'Keep this answer'};
 const state={...structuredClone(initialFamilyState),understand:'A new note',questions:[{id:'a',text:'First',note:'Updated'},{id:'c',text:'Third',note:''}]};
 const restored=restoreQuestion(state,removed,1);assert.deepEqual(restored.questions.map(q=>q.id),['a','b','c']);assert.equal(restored.questions[1].note,removed.note);assert.equal(restored.questions[0].note,'Updated');assert.equal(restored.understand,'A new note');assert.equal(restoreQuestion(restored,removed,1),restored);
});
const filename=resolve(import.meta.dirname,'../components/heart/Site.tsx');const req=createRequire(filename);
for(const extension of ['.ts','.tsx'])req.extensions[extension]=(m,file)=>m._compile(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
req.extensions['.css']=()=>{};
const m=new Module(filename);m.filename=filename;m.require=req;m._compile(ts.transpileModule(readFileSync(filename,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);const Site=m.exports.default;
const render=(view,id='',q='')=>renderToStaticMarkup(createElement(Site,{initialRoute:{view,id,q}}));
test('every main destination and all 38 direct guide links render their own page before hydration',()=>{
 const views=['home','start','conditions','hospital','life','heart','children','prepare','bookmarks','search','glossary','support','about','sources','review'];
 for(const view of views){const html=render(view);assert.match(html,/<h1[ >]/,view);assert.ok(!html.includes('We could not find that page'),view);if(view!=='home'&&view!=='search')assert.ok(!html.includes('class="home-hero"'),view);}
 for(const article of articles){const html=render('article',article.id);assert.ok(!html.includes('class="home-hero"'),article.id);assert.ok(html.includes('id="guide-understand"'),article.id);}
 assert.ok(render('article','missing').includes('Browse heart conditions'));
});
test('internal navigation links all resolve to real pages or guides',()=>{
 const allowed=new Set(['home','start','conditions','hospital','life','heart','children','prepare','bookmarks','search','glossary','support','about','sources','review','help','article']);const ids=new Set(articles.map(a=>a.id));
 for(const view of ['home','conditions','hospital','life','heart','prepare','bookmarks','support','about','sources','children',...articles.map(a=>'article:'+a.id)]){
  const [page,id]=view.split(':');const html=render(page,id);
  for(const match of html.matchAll(/<a\b[^>]*?\shref="(\/(?!\/)[^" ]*)"/g)){
   const url=new URL(match[1].replaceAll('&amp;','&'),'https://example.test'),route=routeFromLocation(url.pathname,url.search);
   if(url.pathname.startsWith('/hospital-photos/'))continue;
   assert.ok(!url.searchParams.has('view')&&allowed.has(route.view),`${view}: ${url.pathname}`);
   if(route.view==='article')assert.ok(ids.has(route.id),route.id);
  }
 }
});
test('parent pages provide filtering, active navigation and a quieter notebook',()=>{
 assert.ok(render('conditions').includes('Find a condition by name or abbreviation'));
 assert.ok(render('hospital').includes('id="directory-filter"'));
 assert.ok(!render('start').includes('id="directory-filter"'));
 const notebook=render('prepare');assert.ok(!notebook.includes('class="bookmark-section"'));assert.ok(notebook.includes('Opening your Journal'));assert.ok(!notebook.includes('Only on this device'));assert.ok(!notebook.includes('Add an appointment'));assert.ok(!notebook.includes('custom-question'));assert.ok(!notebook.includes('class="save-prompt"'));
 assert.match(render('support'),/aria-current="page"/);
 assert.ok(render('search','','VSD').includes('value="VSD"'));
});

test('main pages avoid repeated guide introductions and stacks of core dropdowns',()=>{
 for(const article of articles){const html=render('article',article.id);assert.ok(!html.includes('<details class="article-section"'),article.id);assert.ok(!html.includes('<details class="guide-options"'),article.id);assert.match(html,/>Print<\/button>/,article.id);}
 const glossaryHtml=render('glossary');assert.ok(!glossaryHtml.includes('<details'), 'glossary references are direct links');
 const supportHtml=render('support');assert.ok(!supportHtml.includes('<details'), 'support organisations have one direct link');
 const notebook=render('prepare');assert.equal((notebook.match(/<details/g)??[]).length,0);assert.ok(notebook.includes('Opening your Journal'));assert.ok(!notebook.includes('Turn on device saving and open Journal'));assert.ok(!notebook.includes('Download text'));assert.ok(!notebook.includes('Print notes'));assert.ok(!notebook.includes('Download JSON'));
 const heart=render('heart');assert.equal((heart.match(/data-condition-story="usual"/g)??[]).length,1);assert.ok(!heart.includes('class="model-extra-detail"'));
 const home=render('home');assert.ok(!home.includes('choice-form'));assert.ok(home.includes('Build a reading list'));
 const review=render('review');assert.ok(!review.includes('<details'));assert.ok(review.includes('Download all review comments'));
});

const Notebook=req('./FamilyTools.tsx').default;
test('appointment journal keeps older questions visible until assigned to a visit',()=>{
 const state={...structuredClone(initialFamilyState),understand:'Keep this note',ask:'Keep this concern',questions:[{id:'q',text:'What next?',note:'Keep this answer'}]};
 const html=renderToStaticMarkup(createElement(Notebook,{state,articles,suggestions:[],onChange:()=>{}}));
 assert.ok(html.includes('What next?'));assert.ok(html.includes('Keep this answer'));assert.ok(html.includes('Keep this note'));assert.ok(html.includes('Keep this concern'));
 assert.ok(html.includes('Your Journal'));assert.ok(html.includes('Add an appointment'));assert.ok(html.includes('Upcoming appointments'));assert.ok(html.includes('Past appointments'));assert.ok(html.includes('Questions to organise'));assert.ok(!html.includes('custom-question'));assert.ok(!html.includes('Answer or notes'));assert.ok(!html.includes('Download appointment (PDF)'));assert.ok(!html.includes('Appointment mode'));assert.ok(!html.includes('Unassigned questions'));assert.ok(!html.includes('New appointment'));assert.ok(!html.includes('Status<select'));
 assert.equal((html.match(/<details/g)??[]).length,1);assert.ok(html.includes('Download backup'));assert.ok(html.includes('Restore backup'));
});

test('journal overview displays visit names and keeps upcoming and past appointments in separate sections',()=>{
 const state={...structuredClone(initialFamilyState),appointments:[{id:'later',label:'Future cardiology visit',date:'2099-11-01',summary:'',nextSteps:'',clarify:''},{id:'past',label:'Earlier clinic visit',date:'2020-01-01',summary:'Private past notes',nextSteps:'',clarify:''}],questions:[{id:'q',text:'Private question',note:'Private answer',appointmentId:'past'}]};
 const html=renderToStaticMarkup(createElement(Notebook,{state,articles,suggestions:[],onChange:()=>{}}));
 assert.ok(html.indexOf('Upcoming appointments')<html.indexOf('Future cardiology visit'));
 assert.ok(html.indexOf('Past appointments')<html.indexOf('Earlier clinic visit'));
 assert.ok(html.includes('1 answer'));assert.ok(!html.includes('Private answer'));assert.equal((html.match(/<details/g)??[]).length,1);
});

test('public pages use Journal consistently and do not show a saving banner below the content',()=>{
 for(const view of ['home','start','conditions','hospital','life','heart','children','prepare','bookmarks','glossary','support','about','sources']){
  const html=render(view);assert.ok(!html.includes('class="notebook-save-status"'),view);
  const visible=html.replace(/<[^>]+>/g,' ');assert.ok(!/notebook/i.test(visible),view);assert.ok(visible.includes('Your Journal'),view);
 }
});

const NavSearch=req('./NavSearch.tsx').default;
test('navigation search exposes matching guides and glossary terms without a separate search page',()=>{
 const html=renderToStaticMarkup(createElement(NavSearch,{articles,initialQuery:'VSD',onArticle:()=>{},onTerm:()=>{},onClose:()=>{}}));assert.ok(html.includes('Search guides and words'));assert.ok(html.includes('Ventricular septal defect'));assert.ok(html.includes('href="/conditions/vsd"'));assert.ok(!html.includes('/?view=search'));
 const missing=renderToStaticMarkup(createElement(NavSearch,{articles,initialQuery:'nonesuchxyz',onArticle:()=>{},onTerm:()=>{},onClose:()=>{}}));assert.ok(missing.includes('No matches.'));
 assert.ok(render('search').includes('id="nav-search"'));assert.ok(!render('search').includes('class="page-search"'));
});

test('Heart Up Close appears throughout public pages while existing Journal storage stays compatible',()=>{
 for(const view of ['home','about','prepare','conditions','sources']){const html=render(view);const visible=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');assert.ok(visible.includes('Heart Up Close'));assert.ok(!visible.includes('Heart Chapters'));assert.ok(!visible.includes('Heart by Heart'));assert.ok(!visible.includes('Heart Together'));}
 const page=readFileSync(filename,'utf8');assert.ok(page.includes("const STORAGE='heart-by-heart-family-v1'"));const icon=readFileSync(resolve(import.meta.dirname,'../public/favicon.svg'),'utf8');assert.ok(icon.includes('data:image/png;base64,'));const brand=readFileSync(resolve(import.meta.dirname,'../components/heart/BrandHeart.tsx'),'utf8');assert.ok(brand.includes('src={brandHeartAsset}'));assert.ok(!brand.includes('<path'));const asset=readFileSync(resolve(import.meta.dirname,'../public/heart-up-close-approved.png'));assert.ok(asset.length>1000);assert.ok(icon.startsWith('<svg'));
});

test('every hospital guide shows exactly one sourced, credited local photograph',()=>{
 const photos=req(resolve('content/hospital-photos.ts')).hospitalPhotos;
 for(const article of guides.filter(a=>a.category==='hospital')){
  const photo=photos[article.id],html=render('article',article.id);assert.ok(photo,article.id);
  assert.equal((html.match(/class="hospital-guide-photo"/g)??[]).length,1,article.id);
  assert.ok(html.includes(`/hospital-photos/${photo.asset}.webp`));assert.ok(html.includes('Rooms and equipment vary'));
  assert.ok(html.includes(photo.source.replaceAll('&','&amp;')));assert.ok(html.includes(photo.licenceUrl));
  const data=readFileSync(resolve(`public/hospital-photos/${photo.asset}.webp`));assert.equal(data.toString('ascii',0,4),'RIFF');assert.ok(data.length>5000);
 }
 assert.ok(!render('article','avsd').includes('class="hospital-guide-photo"'));
 assert.ok(render('hospital').includes('Hospital &amp; Care'));
});

test('every condition guide deep-links to help while the selector remains on one page',()=>{
 for(const condition of conditions){
  const url=routeHref('help',condition.id);
  assert.equal(routeFromLocation('/when-to-get-help',new URL(url,'https://heartupclose.co.uk').search).id,condition.id);
  assert.ok(render('article',condition.id).includes('href="'+url+'"'));
 }
});

test('shared controls keep a single chevron, shell width and grouped appointment actions',()=>{
 const css=readFileSync('app/globals.css','utf8');
 assert.match(css,/^\.text-button\s*\{[^}]*appearance:none/m);
 assert.match(css,/\.page-main\{max-width:1280px/);
 assert.match(css,/select\.guide-select-control\s*\{[^}]*appearance:none[^}]*background-image:none/);
 const select=readFileSync('components/heart/GuideSelect.tsx','utf8');
 assert.equal((select.match(/className="guide-select-chevron"/g)??[]).length,1);
 assert.doesNotMatch(select,/▼|▾/);
 const journal=readFileSync('components/heart/FamilyTools.tsx','utf8');
 assert.match(journal,/<div className="button-row"><button[^>]*>\{rescheduling\?'Move to upcoming':'Save details'\}.*?Cancel<\/button>.*?Delete appointment<\/button><\/div><\/form>/);
});
