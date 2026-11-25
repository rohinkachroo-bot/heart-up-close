import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import Module,{createRequire} from 'node:module';
import ts from 'typescript';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const root=resolve(import.meta.dirname,'..'),req=createRequire(resolve(root,'package.json'));
for(const ext of ['.ts','.tsx'])req.extensions[ext]=(m,file)=>m._compile(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
req.extensions['.css']=()=>{};
const {conditions}=req(resolve(root,'content/conditions.ts'));
const {flowMaps,allFlowDefinitions}=req(resolve(root,'content/flow-maps.ts'));
const {childHeartStories,childStoryMap,meetHeartSteps}=req(resolve(root,'content/child-heart-stories.ts'));
const {comparisonMap,explorationMap,heartExplorations,routeStops}=req(resolve(root,'content/child-heart-exploration.ts'));
const FlowMap=req(resolve(root,'components/heart/FlowMap.tsx')).default;
const Guide=req(resolve(root,'components/heart/ParentGuide.tsx')).default;
const renderGuide=(article,childMode)=>renderToStaticMarkup(createElement(Guide,{article,articles:conditions,childMode,onChildModeChange:()=>{},link:(v,label)=>createElement('a',{href:'/?view='+v},label),card:()=>null,sources:()=>createElement('p',null,'Source links'),bookmarked:false,onBookmark:()=>{},onQuestion:()=>{},onSectionQuestion:()=>{},onTrack:()=>{}}));

test('all 14 diagnoses have short child stories, supported map routes and visible scope',()=>{
 assert.deepEqual(Object.keys(childHeartStories).sort(),conditions.map(a=>a.id).sort());
 const original=JSON.stringify(flowMaps);
 for(const article of conditions){
  const story=childHeartStories[article.id],map=childStoryMap(article.id);
  assert.equal(story.steps.length,3,article.id);assert.ok(story.scope.length>40,article.id+' needs explanatory scope');assert.equal(story.scope,allFlowDefinitions.find(d=>d.id===article.id).map.scope);
  const edges=new Set(map.edges.map(e=>e.id)),nodes=new Set(map.nodes.map(n=>n.id));
  story.steps.forEach((step,i)=>{assert.ok(step.text.split(/\s+/).length<=45,`${article.id}: ${i}`);for(const edge of step.routes)assert.ok(edges.has(edge),`${article.id}: ${edge}`);assert.ok(step.routes.length||map.focusNodes?.[i]?.length||map.focusFeatures?.[i]?.length,article.id);});
  for(const e of map.edges){assert.ok(nodes.has(e.from));assert.ok(nodes.has(e.to));assert.ok(e.oxygen);}
  assert.equal(story.question,heartExplorations[article.id].teachBack);assert.ok(story.question.length>20);assert.ok(story.idea.length>25);
 }
 assert.equal(JSON.stringify(flowMaps),original,'child maps must not mutate adult maps');
});
test('the usual introduction forms a continuous body, right heart, lungs, left heart, body route',()=>{
 assert.deepEqual(meetHeartSteps.flatMap(s=>s.routes),['body-ra','ra-rv','rv-lungs','lungs-la','la-lv','lv-body']);
 assert.deepEqual(childStoryMap('vsd',true).frames,meetHeartSteps.map(s=>s.routes));
});
test('TGA mixes between loops and HLHS never invents a left-pump forward route',()=>{
 const tga=childStoryMap('transposition');
 assert.deepEqual(tga.frames[2],['lungs-la','mix-right','ra-rv','rv-body']);
 const crossing=tga.edges.find(e=>e.id==='mix-right');assert.deepEqual([crossing.from,crossing.to],['la','ra']);
 assert.equal(crossing.oxygen,'higher');assert.equal(tga.edges.find(e=>e.id==='rv-body').oxygen,'mixed');
 const hlhs=childStoryMap('hlhs');assert.ok(!hlhs.edges.some(e=>e.from==='lv'));assert.ok(hlhs.focusNodes[0].includes('lv'));
 const avsd=childStoryMap('avsd');assert.ok(avsd.features.some(f=>f.id==='common-valve'&&f.kind==='valve'));assert.match(childHeartStories.avsd.steps[1].text,/shared valve/i);
 assert.match(childHeartStories['tetralogy-of-fallot'].steps[0].text,/lungs.*narrow/i);assert.match(childHeartStories['tetralogy-of-fallot'].steps[2].text,/both pumps/i);
});
test('each condition offers both explanations; child mode replaces adult care text and retains the correct diagnosis',()=>{
 for(const article of conditions){
  const adult=renderGuide(article,false),child=renderGuide(article,true);
  for(const html of [adult,child]){assert.match(html,/Choose who is reading/);assert.match(html,/With a child/);assert.equal((html.match(/<h1[ >]/g)||[]).length,1);}
  assert.match(adult,/id="guide-next"/);assert.match(adult,/Questions to ask/);
  assert.match(child,/Choose a part of the story/);assert.ok(child.includes(`data-flow-map="${article.id}"`));assert.ok(!child.includes('id="guide-next"'));assert.ok(!child.includes('guide-journal-rail'));
  assert.match(child,/aria-pressed="true">With a child/);assert.match(child,/Independent clinical review pending/);
  const ids=[...child.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,article.id);
 }
});

// Exercise actual component event handlers without requiring a browser or changing its implementation.
function harness(article){
 const states=[],refs=[];let cursor=0,refCursor=0;
 const fakeReact={useState(initial){const i=cursor++;if(!(i in states))states[i]=typeof initial==='function'?initial():initial;return [states[i],v=>{states[i]=typeof v==='function'?v(states[i]):v;}];},useRef(initial){const i=refCursor++;refs[i]??={current:initial};return refs[i];},useEffect(){},useMemo(fn){return fn();},useId(){return 'test-story';}};
 const filename=resolve(root,'components/heart/ChildHeartStory.tsx'),m=new Module(filename);m.filename=filename;const childReq=createRequire(filename);m.require=name=>name==='react'?fakeReact:childReq(name);
 m._compile(ts.transpileModule(readFileSync(filename,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
 const saved=[];let tree;
 const render=()=>{cursor=0;refCursor=0;tree=m.exports.default({article,sources:()=>null,onQuestion:q=>saved.push(q)});return tree;};
 const all=(node)=>{if(!node||typeof node!=='object')return [];if(Array.isArray(node))return node.flatMap(all);return [node,...all(node.props?.children)];};
 const label=n=>typeof n==='string'?n:Array.isArray(n)?n.map(label).join(''):n?.type?.name==='EditorialCopy'?n.props.text:label(n?.props?.children??'');
 const click=text=>{const button=all(tree).find(n=>n.type==='button'&&label(n)===text);assert.ok(button,text);assert.ok(!button.props.disabled,text+' should be enabled');button.props.onClick();render();};
 render();return {click,saved,render,nodes:()=>all(tree),text:()=>label(tree),picture:()=>all(tree).find(n=>n.type===FlowMap)?.props};
}
test('every child can compare, explore every route, explain to a grown-up and keep their own question',()=>{
 for(const article of conditions){const h=harness(article);
  h.click('Usual route');assert.deepEqual(h.picture().mapOverride,comparisonMap(article.id,true));
  h.click('With this condition');assert.deepEqual(h.picture().mapOverride,comparisonMap(article.id,false));
  h.click('Next idea →');h.click('Next idea →');h.click('Follow the blood →');
  assert.deepEqual(h.picture().mapOverride.frames,[[]]);
  for(const [i,choice] of heartExplorations[article.id].choices.entries()){
   h.click(choice.label);assert.ok(h.text().includes(choice.explanation));assert.deepEqual(h.picture().mapOverride.frames,[choice.routes]);
   const stops=routeStops(article.id,i);if(stops.length>1){h.click('Trace it one step at a time →');for(let part=0;part<stops.length;part++){assert.deepEqual(h.picture().mapOverride.frames,[stops[part].routes]);h.click(part<stops.length-1?'Next connection →':'See the whole route →');}assert.deepEqual(h.picture().mapOverride.frames,[choice.routes]);}
  }
  h.click('Your turn →');assert.ok(h.text().includes(heartExplorations[article.id].teachBack));
  h.click('Show a reminder');assert.ok(h.nodes().some(n=>n.props?.id==='test-story-reminder'&&n.props.hidden===false));
  h.click('Take my question to the Journal');assert.equal(h.saved[0],'Can you show me how blood travels through my heart now?');
  h.nodes().find(n=>n.type==='textarea').props.onChange({target:{value:'Why does my picture look different after my operation?'}});h.render();
  h.click('Take my question to the Journal');assert.equal(h.saved[1],'Why does my picture look different after my operation?');
  h.click('Explore again ↺');assert.deepEqual(h.picture().mapOverride,comparisonMap(article.id,false));
 }
});
test('every comparison and route choice renders accessible SVG, valid highlighted paths and no narration',()=>{
 const original=JSON.stringify(flowMaps);
 for(const article of conditions){
  for(const usual of [false,true])for(let i=0;i<3;i++){
   const map=comparisonMap(article.id,usual),edges=new Set(map.edges.map(e=>e.id)),nodes=new Set(map.nodes.map(n=>n.id));
   for(const id of map.frames[i])assert.ok(edges.has(id),`${article.id} ${usual}: ${id}`);
   for(const e of map.edges){assert.ok(nodes.has(e.from),`${article.id}: ${e.from}`);assert.ok(nodes.has(e.to));assert.ok(e.oxygen);}
   const html=renderToStaticMarkup(createElement(FlowMap,{articleId:article.id,mapOverride:map,step:i,childFriendly:true,startPaused:true,usualPda:usual&&article.id==='pda',usualAvsd:usual&&article.id==='avsd'}));
   assert.match(html,/role="img"/);assert.match(html,/<title/);assert.match(html,/aria-labelledby/);assert.ok(!html.includes('undefined'),article.id);
  }
  for(const [i,option] of heartExplorations[article.id].choices.entries()){
   const map=explorationMap(article.id,i);assert.deepEqual(map.frames,[option.routes]);for(const route of option.routes)assert.ok(map.edges.some(e=>e.id===route),`${article.id}: ${route}`);
   assert.ok(option.explanation.split(/\s+/).length<=45);
  }
 }
 assert.equal(JSON.stringify(flowMaps),original);
 const src=readFileSync(resolve(root,'components/heart/ChildHeartStory.tsx'),'utf8');assert.ok(!/speechSynthesis|SpeechSynthesisUtterance|readAloud|Read this aloud/.test(src));
});
test('comparison geometry keeps surrounding landmarks fixed, with distinct usual connections',()=>{
 for(const article of conditions){
  const altered=comparisonMap(article.id,false),usual=comparisonMap(article.id,true);
  for(const n of altered.nodes){const peer=usual.nodes.find(other=>other.id===n.id);if(peer)assert.deepEqual([peer.x,peer.y],[n.x,n.y],`${article.id}: ${n.id}`);}
 }
 for(const [id,opening] of [['vsd','vsd'],['asd','asd'],['pda','pda']]){assert.ok(comparisonMap(id).edges.some(e=>e.id===opening));assert.ok(!comparisonMap(id,true).edges.some(e=>e.id===opening));}
 for(const id of ['pulmonary-stenosis','aortic-stenosis'])assert.equal(comparisonMap(id,true).nodes.find(n=>n.valve).valveState,'usual');
 assert.match(comparisonMap('ebsteins-anomaly',true).features.find(f=>f.id==='tricuspid').label,/usual/i);
 const tga=comparisonMap('transposition',true);assert.ok(tga.edges.some(e=>e.from==='rv'&&e.to==='lungs'));assert.ok(tga.edges.some(e=>e.from==='lv'&&e.to==='body'));assert.ok(!tga.edges.some(e=>e.id==='mix-left'));
 const tapvc=comparisonMap('tapvc',true);assert.ok(tapvc.edges.some(e=>e.from==='vein'&&e.to==='la'));assert.ok(!tapvc.edges.some(e=>e.id==='vein-right'));
 const hlhs=comparisonMap('hlhs',true);assert.equal(hlhs.nodes.find(n=>n.id==='lv').small,false);assert.ok(!hlhs.edges.some(e=>e.id==='duct-body'));
 const single=comparisonMap('single-ventricle');assert.equal(single.nodes.find(n=>n.id==='pump').label,'Main pump');assert.equal(comparisonMap('single-ventricle',true).nodes.filter(n=>['rv','lv'].includes(n.id)&&!n.hidden).length,2);assert.ok(comparisonMap('single-ventricle',true).nodes.find(n=>n.id==='pump').hidden);
 const truncus=comparisonMap('truncus-arteriosus',true);assert.ok(truncus.edges.some(e=>e.from==='rv'&&e.to==='pa'));assert.ok(truncus.edges.some(e=>e.from==='lv'&&e.to==='aorta'));assert.ok(!truncus.nodes.some(n=>n.id==='shared'));
});

test('stepwise routes cover every selected connection, including explicit alternative branches',()=>{
 for(const article of conditions)for(const [i,choice] of heartExplorations[article.id].choices.entries()){
  const stops=routeStops(article.id,i);const traced=stops.flatMap(s=>s.routes);assert.deepEqual([...new Set(traced)].sort(),[...new Set(choice.routes)].sort(),article.id);if(!choice.stops)assert.equal(traced.length,new Set(traced).size,article.id+' repeats an implicit trace edge');else assert.deepEqual(stops.map(s=>s.routes),choice.stops,article.id+' respects explicit branches');
  for(const [part,stop] of stops.entries()){assert.ok(stop.routes.length);assert.ok(stop.description.length);assert.ok(!stop.description.includes('undefined'));assert.deepEqual(explorationMap(article.id,i,part).frames,[stop.routes]);}
 }
 assert.deepEqual(routeStops('vsd',0).map(s=>s.routes),[['vsd'],['rv-lungs']]);
 assert.deepEqual(routeStops('transposition',0).map(s=>s.routes),[['body-ra'],['ra-rv'],['rv-body']]);
 assert.deepEqual(routeStops('transposition',2).map(s=>s.routes),[['lungs-la'],['mix-right'],['ra-rv'],['rv-body']]);
 assert.deepEqual(routeStops('truncus-arteriosus',0).map(s=>s.routes),[['trunk-pa','pa-lungs'],['trunk-body']]);
});
