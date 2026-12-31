import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import Module, {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {conditions} from '../content/conditions.ts';
import {guides} from '../content/guides.ts';
import {essentials,checklists,nextGuides} from '../content/parent-experience.ts';
import {conditionDetails,conditionPageGroups} from '../content/condition-page.ts';
import {searchArticles} from '../content/rules.ts';

const articles=[...conditions,...guides];
const filename=resolve(import.meta.dirname,'../components/heart/ParentGuide.tsx');
const localRequire=createRequire(filename);
for(const extension of ['.ts','.tsx'])localRequire.extensions[extension]=(module,file)=>module._compile(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
localRequire.extensions['.css']=()=>{};
const compiledModule=new Module(filename);compiledModule.filename=filename;compiledModule.require=localRequire;
compiledModule._compile(ts.transpileModule(readFileSync(filename,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
const Guide=compiledModule.exports.default;
const escape=text=>renderToStaticMarkup(createElement('span',null,text)).slice(6,-7);

const guideMarkup=(article,childMode=false)=>renderToStaticMarkup(createElement(Guide,{
 article,articles,childMode,link:(view,label,id)=>createElement('a',{href:`/?view=${view}${id?`&id=${id}`:''}`},label),
 card:a=>createElement('p',{key:a.id},a.title),sources:ids=>createElement('ul',null,ids.map(id=>createElement('li',{key:id},id))),
 bookmarked:false,onBookmark:()=>{},onQuestion:()=>{},onSectionQuestion:()=>{},onTrack:()=>{},
}));

test('parent search puts exact diagnoses first, understands common wording and tolerates misspellings',()=>{
 assert.equal(searchArticles(articles,'VSD')[0].id,'vsd');
 assert.equal(searchArticles(articles,'ASD')[0].id,'asd');
 assert.equal(searchArticles(articles,'tetrallogy')[0].id,'tetralogy-of-fallot');
 assert.equal(searchArticles(articles,'echocardiagrom')[0].id,'echo');
 assert.deepEqual(searchArticles(articles,'hole in the heart').map(a=>a.id).sort(),['asd','avsd','vsd']);
 assert.equal(searchArticles(articles,'zzzznomatchzzzz').length,0);
 assert.equal(searchArticles(articles,' ').length,0);
});
test('every condition has essentials and practical next guides without redirecting to another diagnosis',()=>{
 assert.deepEqual(Object.keys(essentials).sort(),conditions.map(a=>a.id).sort());
 for(const a of conditions){assert.equal(essentials[a.id].length,3);for(const text of essentials[a.id])assert.ok(text.length>25);assert.ok(a.sourceIds.length);const next=nextGuides(a,articles);assert.ok(next.length>0);assert.ok(next.every(g=>g.id!==a.id&&g.category!=='condition'));}
 for(const guide of guides){const next=nextGuides(guide,articles);assert.equal(next.length,3,guide.id);assert.ok(next.every(a=>a.id!==guide.id));}
 for(const id of ['echo','ecg','cardiac-mri','cardiac-ct','cardiac-catheterisation','pregnancy-diagnosis'])assert.ok(!nextGuides(articles.find(a=>a.id===id),articles).some(a=>a.id==='heart-surgery'||a.id==='surgery-preparation'),id);
 for(const [id,list] of Object.entries(checklists)){assert.ok(articles.some(a=>a.id===id),id);assert.ok(list.length>=2);}
});
test('all 38 guides render concise sections, stable anchors and source access',()=>{
 assert.equal(articles.length,38);
 for(const article of articles){const html=guideMarkup(article);
  assert.ok(html.includes(escape(article.title)),article.id);
  for(const id of ['guide-understand','guide-next','guide-questions'])assert.ok(html.includes(`id="${id}"`),article.id);
  for(const section of article.sections){assert.ok(html.includes(`id="section-${section.id}"`),`${article.id}: ${section.id}`);if(article.category!=='condition'&&!(article.id==='normal-circulation'&&section===article.sections[0]))assert.ok(html.includes(escape(section.title)));}
  assert.ok(html.includes('Sources and review'));assert.ok(html.includes(article.clinicalReview?.status==='reviewed'?'Clinically reviewed':'Independent clinical review pending'));
  assert.ok(!html.includes('Review this guide'));assert.ok(!html.includes('Remember my place while'));
  assert.ok(!html.includes('The essentials'));assert.ok(!html.includes('Your preparation checklist'));
  if(article.category==='condition'){for(const group of conditionPageGroups(article))assert.ok(html.includes(group.title));assert.ok(!html.includes('References for each section'));assert.ok(!html.includes('class="child-reading"'));}
  if(article.id==='transposition')assert.ok(html.includes('One loop returns to the body'));
 }
});


test('condition pages have one flow explanation and four distinct UK clinical care sections',()=>{
 assert.deepEqual(Object.keys(conditionDetails).sort(),conditions.map(a=>a.id).sort());
 for(const article of conditions){const groups=conditionPageGroups(article);assert.deepEqual(groups.map(g=>g.title),['How it is diagnosed in the UK','Symptoms and UK red flags','UK treatment and management','Long-term outlook and everyday life']);assert.ok(groups.every(g=>g.sourceIds.length&&g.blocks?.length));assert.deepEqual(groups[3].paragraphs,article.sections.find(s=>s.id==='everyday').paragraphs);assert.equal(article.questions.length,6,article.id);assert.ok(!guideMarkup(article).includes('**'),article.id+' raw markdown leaked');}
 assert.ok(conditionDetails.vsd.some(t=>t.includes('perimembranous')));assert.ok(conditionDetails.transposition.some(t=>t.includes('corrected TGA')));assert.ok(conditionDetails.tapvc.some(t=>t.includes('Partial connection')));
});

test('shorter reading paragraphs retain every authored fact and sentence in order',async()=>{
 const {readingParagraphs}=await import('../content/reading-layout.ts');
 for(const article of articles)for(const section of article.sections){const clean=s=>s.replace(/\s+/g,' ').trim();assert.equal(clean(readingParagraphs(section.paragraphs).join(' ')),clean(section.paragraphs.join(' ')),`${article.id}: ${section.id}`);}
});

test('clinical review badge and machine-readable credit only claim a completed review',()=>{
 const {pageStructuredData}=localRequire('../../content/structured-data.ts');
 const base=conditions.find(a=>a.id==='vsd');
 const route={view:'article',id:base.id,q:''};
 const fields={reviewerName:'Example Reviewer',reviewerRole:'Example clinician',reviewedDate:'2026-10-19',nextReviewDate:'2027-10-19'};
 for(const childMode of [false,true]){
  const pending={...base,clinicalReview:{status:'pending',...fields}};
  const pendingHtml=guideMarkup(pending,childMode);
  assert.match(pendingHtml,/Independent clinical review pending/);
  assert.doesNotMatch(pendingHtml,/Example Reviewer|Clinically reviewed/);
  assert.match(pendingHtml,/mailto:[^"]*subject=Heart%20Up%20Close%20feedback%3A%20Ventricular/);
  const draft=pageStructuredData(route,pending,new Map())['@graph'][0];
  assert.ok(!Object.hasOwn(draft,'lastReviewed')&&!Object.hasOwn(draft,'reviewedBy'));

  const reviewed={...base,clinicalReview:{status:'reviewed',...fields}};
  const reviewedHtml=guideMarkup(reviewed,childMode);
  assert.match(reviewedHtml,/Clinically reviewed<\/strong> by Example Reviewer, Example clinician/);
  assert.match(reviewedHtml,/<time dateTime="2026-10-19">October 2026<\/time>/i);
  assert.match(reviewedHtml,/Next review <time dateTime="2027-10-19">October 2027<\/time>/i);
  assert.doesNotMatch(reviewedHtml,/Independent clinical review pending/);
  const page=pageStructuredData(route,reviewed,new Map())['@graph'][0];
  assert.equal(page.lastReviewed,'2026-10-19');
  assert.deepEqual(page.reviewedBy,{'@type':'Person',name:'Example Reviewer',jobTitle:'Example clinician'});
 }
 const incomplete={...base,clinicalReview:{status:'reviewed',reviewerName:' ',reviewedDate:'2026-02-30'}};
 const page=pageStructuredData(route,incomplete,new Map())['@graph'][0];
 assert.ok(!Object.hasOwn(page,'lastReviewed')&&!Object.hasOwn(page,'reviewedBy'));
});
