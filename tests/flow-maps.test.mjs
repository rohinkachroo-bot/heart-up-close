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
const {allFlowDefinitions,conditionFlows,teachingMap}=req(resolve(root,'content/flow-maps.ts'));
const FlowMap=req(resolve(root,'components/heart/FlowMap.tsx')).default;
const render=(id,step=0,mapOverride)=>renderToStaticMarkup(createElement(FlowMap,{articleId:id,step,mapOverride,startPaused:true}));
const escape=s=>renderToStaticMarkup(createElement('span',null,s)).slice(6,-7);

test('every canonical parent stage renders its own accessible route or structural focus',()=>{
 for(const d of allFlowDefinitions)for(let i=0;i<d.steps.length;i++){
  const html=render(d.id,i),map=d.map,active=new Set(map.frames[i]);
  assert.match(html,/role="img" aria-labelledby=/);assert.match(html,/<title/);assert.match(html,/<desc/);
  assert.ok(html.includes(`data-flow-step="${i}"`));assert.ok(!html.includes('undefined'));
  for(const e of map.edges){
   if(e.conditional&&!active.has(e.id))assert.ok(!html.includes(`data-route="${e.id}"`));
   else assert.ok(html.includes(`data-route="${e.id}" data-oxygen="${e.oxygen}"`),`${d.id}: ${e.id}`);
  }
  for(const n of map.nodes.filter(n=>!n.hidden))assert.ok(html.includes(escape(n.fullLabel??n.label)),`${d.id}: accessible full name ${n.id}`);
  if(!active.size){assert.match(html,/Structural focus:/);assert.ok(!html.includes('<animateMotion'));}
  assert.match(html,/Blood oxygen colour key/);assert.match(html,/does not measure blood flow, oxygen levels or severity/);
 }
});

test('structural steps focus neutral anatomy without inventing an active blood path',()=>{
 for(const [id,index,feature] of [['avsd',1,'common-valve'],['coarctation',1,'aortic-wall'],['ebsteins-anomaly',0,'tricuspid']]){
  const html=render(id,index);
  assert.deepEqual(conditionFlows[id].map.frames[index],[]);
  assert.ok(html.includes(`is-focused" data-feature="${feature}"`),id);
  assert.ok(!/class="flow-route active"/.test(html),id);
  assert.ok(!html.includes('class="flow-motion-toggle"'),id);
 }
 for(const id of ['pulmonary-stenosis','aortic-stenosis']){
  const html=render(id,1);assert.match(html,/flow-valve-symbol/);assert.match(html,/valve-name/);
  assert.ok(!/class="flow-route active"/.test(html));
 }
});

test('all adult comparisons render matching stage counts and retain the same camera',()=>{
 for(const d of allFlowDefinitions)for(let i=0;i<d.steps.length;i++){
  const usual=teachingMap(d.id,true),html=render(d.id,i,usual);
  assert.ok(html.includes(`viewBox="${d.map.viewBox.join(' ')}"`),d.id);
  assert.ok(html.includes(escape(usual.title)));
  assert.ok(!html.includes('undefined'));
 }
});

test('the 15 diagrams render in both reading modes, including usual comparisons',()=>{
 for(const id of ['usual',...allFlowDefinitions.map(d=>d.id)])for(const usual of [false,true])for(const childFriendly of [false,true]){
  const map=teachingMap(id,usual,childFriendly);
  for(let step=0;step<map.frames.length;step++){
   const html=renderToStaticMarkup(createElement(FlowMap,{articleId:id,step,mapOverride:map,childFriendly}));
   assert.match(html,/<svg[^>]*role="img"/,id);
   assert.doesNotMatch(html,/undefined|NaN/,id);
   assert.equal(html.includes('Blood oxygen colour key'),!childFriendly,id);
   if(childFriendly&&map.nodes.some(n=>n.childLabel==='Top left'))
    assert.match(html,/<tspan[^>]*>Top<\/tspan><tspan[^>]*>left<\/tspan>/,id);
  }
 }
});

test('TGA uses four purposeful stages and reaches body supply through visible exchange',()=>{
 const d=conditionFlows.transposition;assert.equal(d.steps.length,4);
 const final=new Set(d.map.frames[3]);
 const routes=d.map.edges.filter(e=>final.has(e.id));
 assert.ok(routes.some(e=>e.from==='la'&&e.to==='ra'));
 assert.ok(routes.some(e=>e.from==='rv'&&e.to==='body'));
 assert.match(render('transposition',3),/Right ventricle to Body \(Mixed blood\)/);
});

test('HLHS names the pulmonary artery, duct and aorta in the explicit body-supply stage',()=>{
 const html=render('hlhs',3);
 assert.match(html,/Pulmonary artery to Arterial duct/);
 assert.match(html,/Arterial duct to Aorta/);
 assert.match(html,/Aorta to Body/);
 assert.ok(!conditionFlows.hlhs.map.edges.some(e=>e.from==='lv'));
});

// Exercise runtime motion gates with controlled hook state, rather than relying
// on SSR (which deliberately starts with reduced motion enabled).
function motionHtml({paused=false,reduced=false,visible=true,onScreen=true,step=0,id='vsd'}={}){
 const filename=resolve(root,'components/heart/FlowMap.tsx'),m=new Module(filename),local=createRequire(filename);
 const states=[paused,reduced,visible,onScreen];let cursor=0;
 const fakeReact={useState:()=>[states[cursor++],()=>{}],useEffect(){},useRef:()=>({current:null}),useId:()=>':motion-test:'};
 m.filename=filename;m.require=name=>name==='react'?fakeReact:local(name);
 m._compile(ts.transpileModule(readFileSync(filename,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
 return renderToStaticMarkup(m.exports.default({articleId:id,step}));
}
test('arrows move along active routes only when play, motion preference and visibility allow',()=>{
 const playing=motionHtml({step:1});assert.match(playing,/<animateMotion/);assert.match(playing,/rotate="auto"/);assert.match(playing,/repeatCount="indefinite"/);assert.match(playing,/class="flow-motion-toggle"/);
 for(const gate of [{paused:true},{reduced:true},{visible:false},{onScreen:false}])assert.ok(!motionHtml({...gate,step:1}).includes('<animateMotion'));
 const structure=motionHtml();assert.match(structure,/Structural focus:/);assert.ok(!structure.includes('<animateMotion'));assert.ok(!structure.includes('class="flow-motion-toggle"'));
});

test('possible leakage is separate from forward flow and appears only when selected',()=>{
 const d=conditionFlows['ebsteins-anomaly'];
 const leakage=d.map.edges.filter(e=>e.conditional);assert.ok(leakage.length);
 assert.ok(leakage.some(e=>e.from==='rv'&&e.to==='ra'));
 for(const e of leakage){assert.ok(!render(d.id,1).includes(`data-route="${e.id}"`));assert.ok(render(d.id,2).includes(`data-route="${e.id}"`));}
});
