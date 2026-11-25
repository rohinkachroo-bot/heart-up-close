import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {createRequire} from 'node:module';
import ts from 'typescript';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const runtimeRoot=resolve(import.meta.dirname,'..'),req=createRequire(resolve(runtimeRoot,'package.json'));
for(const ext of ['.ts','.tsx'])req.extensions[ext]=(m,file)=>m._compile(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
req.extensions['.css']=()=>{};
const {conditions,conditionSources}=req(resolve(runtimeRoot,'content/conditions.ts'));
const {conditionJourneys,allConditionJourneys,journeyStep}=req(resolve(runtimeRoot,'content/condition-journeys.ts'));
const {allFlowDefinitions}=req(resolve(runtimeRoot,'content/flow-maps.ts'));
const View=req(resolve(runtimeRoot,'components/heart/ConditionJourneyView.tsx')).default;
const htmlText=text=>renderToStaticMarkup(createElement('span',null,text)).slice(6,-7);

const expected = conditions.filter(condition => condition.id !== 'transposition').map(condition => condition.id);
const root = resolve(import.meta.dirname, '..');

test('all thirteen other condition guides have a unique anatomical journey', () => {
  assert.equal(expected.length, 13);
  assert.equal(allConditionJourneys.length, 13);
  assert.equal(new Set(allConditionJourneys.map(journey => journey.id)).size, 13);
  assert.deepEqual(Object.keys(conditionJourneys).sort(), [...expected].sort());
  for (const journey of allConditionJourneys) {
    assert.equal(conditionJourneys[journey.id], journey);
    assert.notEqual(journey.image, '/heart-art/usual-heart.svg');
    assert.notEqual(journey.image, '/heart-art/tga-servier.png');
  }
});

test('every story has local artwork and inspectable licensing, sources and pending review', () => {
  for (const journey of allConditionJourneys) {
    assert.match(journey.image, /^\/heart-art\/(?:[\w-]+\/)?[\w.-]+\.(?:png|svg)$/);
    assert.ok(existsSync(resolve(root, `public${journey.image}`)), journey.image);
    assert.ok(journey.imageAlt.length > 35, journey.id);
    assert.ok(journey.credit.length > 5 && journey.licence.length > 5 && journey.adaptation.length > 20, journey.id);
    if (journey.artworkUrl.startsWith('/heart-art/')) assert.ok(existsSync(resolve(root, `public${journey.artworkUrl}`)));
    else assert.equal(new URL(journey.artworkUrl).protocol, 'https:');
    assert.equal(new URL(journey.licenceUrl).protocol, 'https:');
    assert.equal(journey.review, 'Independent clinical review pending');
    assert.match(journey.checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(journey.checked)));
    assert.ok(journey.sources.length >= 1);
    for (const source of journey.sources) {
      assert.ok(source.title.length > 5 && source.publisher.length > 2);
      assert.equal(new URL(source.url).protocol, 'https:');
    }
    assert.ok(journey.caveat.length > 80, journey.id);
    assert.ok(journey.intro.length > 30, journey.id);
  }
});

test('captions are useful, focus coordinates stay on the illustration, and navigation bounds are safe', () => {
  for (const journey of allConditionJourneys) {
    const [x, y, width, height] = journey.viewBox;
    assert.ok(journey.viewBox.every(Number.isFinite));
    assert.ok(width > 100 && height > 100, journey.id);
    assert.ok(journey.steps.length >= 3 && journey.steps.length <= 8, journey.id);
    for (const step of journey.steps) {
      assert.ok(step.title.length > 5 && step.text.length > 30, journey.id);
      assert.ok(step.focus.length === 4 && step.focus.every(Number.isFinite));
      const [cx, cy, rx, ry] = step.focus;
      assert.ok(cx >= x && cx <= x + width && cy >= y && cy <= y + height, `${journey.id}: ${step.title}`);
      assert.ok(rx > 0 && ry > 0 && rx <= width && ry <= height);
      if (step.path) {
        assert.match(step.path, /^M[\d .,-]+/);
        assert.ok(step.point, `${journey.id}: animated path needs a resting endpoint`);
      }
      if (step.point) {
        assert.ok(step.point.every(Number.isFinite));
        assert.ok(step.point[0] >= x && step.point[0] <= x + width && step.point[1] >= y && step.point[1] <= y + height);
      }
    }
    assert.equal(journeyStep(journey, -1), journey.steps[0]);
    assert.equal(journeyStep(journey, 999), journey.steps.at(-1));
    assert.equal(journeyStep(journey, NaN), journey.steps[0]);
  }
});


test('the displayed story and complete print narrative use canonical definitions for all fourteen diagnoses',()=>{
 for(const d of allFlowDefinitions){
  const html=renderToStaticMarkup(createElement(View,{articleId:d.id}));
  assert.ok(html.includes(`data-condition-story="${d.id}"`));
  assert.ok(html.includes(`Step 1 of ${d.steps.length}`));
  assert.match(html,/role="group" aria-label="Compare the same region"/);
  assert.ok(html.includes('With this condition')&&html.includes('Usual route'));
  assert.ok(html.includes('comparison, not a treatment result'));
  assert.ok(!html.includes('<img'),d.id+': screen uses canonical connection map');
  assert.ok(!html.includes('undefined'));
  assert.ok(html.includes('aria-live="polite" aria-atomic="true"'));
  assert.match(html,/flow-map-story/);assert.match(html,/flow-map-explanation/);
  assert.ok(html.indexOf('flow-map-story')<html.indexOf('flow-map-explanation'));
  const print=html.slice(html.indexOf('<div class="condition-journey-print"'));
  assert.ok(print.includes('<ol>'),d.id);
  for(const s of d.steps){assert.ok(print.includes(htmlText(s.title)+'.'),d.id+': print title');assert.ok(print.includes(htmlText(s.text)),d.id+': print narrative');}
  assert.ok(print.includes(htmlText(d.map.scope)),d.id+': print scope');
  assert.doesNotMatch(html,/Diagram sources and scope/,d.id);
 }
 assert.equal(renderToStaticMarkup(createElement(View,{articleId:'not-a-condition'})),'');
 const usual=renderToStaticMarkup(createElement(View,{articleId:'usual'}));assert.ok(usual.includes('Step 1 of 4'));
});

test('single-ventricle article source keys resolve to the registered resources',()=>{
 const article=conditions.find(c=>c.id==='single-ventricle');
 const registered=new Map(conditionSources.map(s=>[s.id,s]));
 for(const key of [...article.sourceIds,...article.sections.flatMap(s=>s.sourceIds)]){
  assert.ok(registered.has(key),'unresolved single-ventricle source '+key);
  assert.equal(new URL(registered.get(key).url).protocol,'https:');
 }
 assert.ok(article.sourceIds.includes('gosh-sv'));
});

test('print CSS exposes complete narratives while screen controls remain accessible',()=>{
 const css=readFileSync(resolve(root,'components/heart/condition-journey.css'),'utf8');assert.match(css,/@media print/);assert.match(css,/condition-journey-print/);
 const html=renderToStaticMarkup(createElement(View,{articleId:'transposition'}));
 assert.match(html,/aria-label="Story steps"/);assert.match(html,/aria-current="step"/);
 assert.match(html,/<button type="button" aria-disabled="true">← Back<\/button>/);
 assert.ok(html.includes('Next →')&&html.includes('Start again'));
});
