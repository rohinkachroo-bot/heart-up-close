import test from 'node:test';
import assert from 'node:assert/strict';
import {diagramSources, childSources} from '../content/extra-sources.ts';
import {conditions, conditionSources} from '../content/conditions.ts';
import {guides, guideSources, glossary, support} from '../content/guides.ts';
import {buildPathway,searchArticles} from '../content/rules.ts';
const articles=[...conditions,...guides];
const sources=[...conditionSources,...guideSources,...diagramSources,...childSources];
const sourceIds=new Set(sources.map(s=>s.id));
const required=['vsd','asd','pda','avsd','pulmonary-stenosis','aortic-stenosis','coarctation','tetralogy-of-fallot','transposition','hlhs','single-ventricle','tapvc','truncus-arteriosus','ebsteins-anomaly'];
test('all 14 condition journeys exist and contain meaningful sections',()=>{assert.deepEqual(conditions.map(a=>a.id).sort(),required.sort());for(const a of conditions){assert.ok(a.sections.length>=6,a.id); assert.ok(a.questions.length>=3,a.id);assert.ok(a.sections.flatMap(s=>s.paragraphs).join(' ').split(/\s+/).length>=250,a.id);}});
test('article identifiers, references, dates and clinical status are valid',()=>{assert.equal(new Set(articles.map(a=>a.id)).size,articles.length);assert.equal(sourceIds.size,sources.length,'source IDs must be unique');for(const a of articles){assert.ok(['pending','reviewed'].includes(a.clinicalReview.status),a.id);assert.match(a.checked,/^(2026-11-16|2026-10-09)$/,a.id);if(a.category==='condition')assert.equal(a.checked,'2026-11-16');assert.ok(a.sourceIds.length>0,a.id);assert.ok(a.summary.length>30,a.id);assert.equal(new Set(a.sections.map(s=>s.id)).size,a.sections.length,a.id);for(const id of a.sourceIds)assert.ok(sourceIds.has(id),a.id+': '+id);for(const s of a.sections){assert.ok(s.paragraphs.length,s.id);assert.ok(s.sourceIds.length,a.id+': '+s.id); for(const id of s.sourceIds) assert.ok(a.sourceIds.includes(id),a.id+' section source absent from article: '+id);}for(const id of a.related||[])assert.ok(articles.some(x=>x.id===id),a.id+' related: '+id);}});
test('source register uses HTTPS and actual check date',()=>{for(const s of sources){assert.equal(new URL(s.url).protocol,'https:');assert.equal(s.accessed,s.id.startsWith('clinical-')||s.id.startsWith('g-support-')?'2026-11-24':['gosh-pda','sussex-pda','cdc-avsd'].includes(s.id)?'2026-10-13':['cdc-story-tof','leeds-story-coa','cincinnati-story-tga'].includes(s.id)?'2026-10-10':'2026-10-09');assert.ok(s.title&&s.publisher&&s.topics.length,s.id);}});
test('non-condition scope, glossary and support are populated',()=>{for(const c of ['start','heart','hospital','life'])assert.ok(guides.some(a=>a.category===c));assert.ok(guides.length>=20);assert.ok(glossary.length>=30);assert.ok(support.length>=7);for(const t of glossary)for(const id of t.sourceIds)assert.ok(sourceIds.has(id),t.term);for(const s of support)assert.ok(sourceIds.has(s.sourceId),s.name);});
test('unknown diagnosis pathway never infers a condition',()=>{for(const stage of ['pregnancy','new-diagnosis','hospital','home','growing-up']){const p=buildPathway(articles,{diagnosis:'unknown',stage,audience:'parents'});assert.ok(p.length>0);assert.ok(p.every(x=>x.article.category!=='condition'));assert.equal(new Set(p.map(x=>x.article.id)).size,p.length);}});
test('each selected diagnosis appears once in its learning pathway',()=>{for(const diagnosis of required){const p=buildPathway(articles,{diagnosis,stage:'new-diagnosis',audience:'parents'});assert.equal(p.filter(x=>x.article.id===diagnosis).length,1);assert.ok(p.filter(x=>x.article.category==='condition').every(x=>x.article.id===diagnosis));}});
test('search supports diagnosis names, acronyms and case-insensitive terms',()=>{assert.ok(searchArticles(articles,'VSD').some(a=>a.id==='vsd'));assert.ok(searchArticles(articles,'tetralogy').some(a=>a.id==='tetralogy-of-fallot'));assert.ok(searchArticles(articles,'echocardiogram').length);assert.equal(searchArticles(articles,'zzzznomatchzzzz').length,0);});
test('no placeholder copy or invented clinical-review status',()=>{const text=JSON.stringify({articles,glossary,support});assert.doesNotMatch(text,/lorem ipsum|coming soon|clinically approved|NHS approved|100% safe/i);});
test('pregnancy pathway does not suggest a postnatal echo appointment',()=>{const p=buildPathway(articles,{diagnosis:'unknown',stage:'pregnancy',audience:'parents'});assert.ok(p.some(x=>x.article.id==='pregnancy-diagnosis'));assert.ok(!p.some(x=>x.article.id==='echo'));});
test('child audience changes reading selection to shared-reading material',()=>{for(const stage of ['pregnancy','new-diagnosis','hospital','home','growing-up']){const p=buildPathway(articles,{diagnosis:'vsd',stage,audience:'children'});assert.ok(p.length);assert.equal(p[0].article.id,'vsd');assert.ok(p.length>=3&&p.length<=4);assert.ok(p.slice(1).every(x=>x.article.category!=='condition'));}});

import {glossaryId} from '../content/guide-search.ts';
import {glossaryEnrichment,glossaryPreview} from '../content/glossary-discovery.ts';

test('all 59 glossary terms have distinct two-tier copy and dated source-register references',()=>{
 const slugs=glossary.map(t=>glossaryId(t.term)).sort();
 assert.equal(slugs.length,59);
 assert.deepEqual(Object.keys(glossaryEnrichment).sort(),slugs);
 assert.equal(new Set(glossary.map(t=>t.whyItMattersAndWhatToAsk?.explanation)).size,59);
 const sentences=new Intl.Segmenter('en-GB',{granularity:'sentence'});
 for(const term of glossary){
  const {shortSummary:summary,whereYouMightHearIt:context,whyItMattersAndWhatToAsk:detail,isClinicLetterAbbreviation:tag}=term;
  assert.equal(typeof tag,'boolean',term.term);
  assert.ok(summary&&summary.length<=230&&glossaryPreview(term)===summary,term.term);
  assert.ok(context&&context.trim().split(/\s+/).length>=8,term.term);
  assert.ok(detail&&Array.from(sentences.segment(detail.explanation)).length>=2&&Array.from(sentences.segment(detail.explanation)).length<=4,term.term);
  if(detail.suggestedQuestion!==undefined)assert.match(detail.suggestedQuestion,/\?$/,term.term);
  assert.ok(term.sourceIds.length>0,term.term);
  for(const id of term.sourceIds){
   const source=sources.find(s=>s.id===id);
   assert.ok(source?.title&&source.publisher&&source.topics.length,id);
   assert.equal(new URL(source.url).protocol,'https:',id);
   assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(source.accessed)&&new Date(source.accessed).toISOString().startsWith(source.accessed),id);
  }
 }
 for(const slug of ['atrium','ventricle','pulmonary-artery','tapvc','echo','ecg','picu','nasogastric-tube','oxygen-saturation']){
  assert.equal(glossaryEnrichment[slug].isClinicLetterAbbreviation,true,slug);
 }
 assert.ok(glossary.some(t=>!t.isClinicLetterAbbreviation),'filter preserves an untagged subset');
});

import {regionalSupport,specialistSupport} from '../content/regional-support.ts';
test('regional matcher covers all ten areas and uses unique HTTPS destinations with eligibility notes',()=>{
 assert.deepEqual(regionalSupport.map(r=>r.id),['london','wessex','south-west','west-midlands','east-midlands','yorkshire','north-west','north-east','scotland','northern-ireland']);
 const urls=new Set();
 for(const region of regionalSupport){
  assert.ok(region.coverage.length>45&&region.services.length&&region.support.length,region.id);
  for(const resource of [...region.services,...region.support]){
   const url=new URL(resource.url);
   assert.equal(url.protocol,'https:');
   assert.ok(url.hostname.includes('.')&&!url.username&&!url.password);
   assert.ok(!urls.has(url.href)&&resource.note.length>25,resource.label);
   urls.add(url.href);
  }
 }
 assert.equal(specialistSupport.length,3);
 for(const s of specialistSupport){
  assert.equal(new URL(s.url).protocol,'https:');
  assert.equal(sources.find(source=>source.id===s.sourceId)?.url,s.url);
 }
});
