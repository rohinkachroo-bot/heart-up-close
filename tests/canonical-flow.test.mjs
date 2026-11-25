import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createRequire} from 'node:module';
import ts from 'typescript';

// Match the existing child-story tests: compile TS imports in memory, without
// changing production modules or depending on Node's extension resolution.
const root=resolve(import.meta.dirname,'..');
const req=createRequire(resolve(root,'package.json'));
req.extensions['.ts']=(module,file)=>module._compile(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {allFlowDefinitions,conditionFlows,teachingMap,flowFrame}=req(resolve(root,'content/flow-maps.ts'));
const {comparisonMap,explorationMap,routeStops}=req(resolve(root,'content/child-heart-exploration.ts'));
const expectedCounts={vsd:3,asd:3,pda:3,'pulmonary-stenosis':3,'aortic-stenosis':3,coarctation:3,avsd:4,transposition:4,hlhs:4,'ebsteins-anomaly':3,'tetralogy-of-fallot':4,'truncus-arteriosus':3,'single-ventricle':3,tapvc:4};
const oxygenStates=new Set(['lower','mixed','higher']);

function validateMap(map,context){
 const nodes=new Set(map.nodes.map(n=>n.id));
 const edges=new Set(map.edges.map(e=>e.id));
 const features=new Set((map.features??[]).map(f=>f.id));
 assert.equal(nodes.size,map.nodes.length,`${context}: duplicate node`);
 assert.equal(edges.size,map.edges.length,`${context}: duplicate edge`);
 assert.equal(features.size,(map.features??[]).length,`${context}: duplicate feature`);
 assert.equal(map.viewBox?.length,4,`${context}: explicit bounds`);
 assert.ok(map.viewBox.every(Number.isFinite),context);
 assert.ok(map.viewBox[2]>0&&map.viewBox[3]>0,context);
 for(const n of map.nodes){assert.ok(n.label,`${context}: ${n.id} label`);assert.ok(Number.isFinite(n.x)&&Number.isFinite(n.y),context);}
 for(const e of map.edges){
  assert.ok(nodes.has(e.from)&&nodes.has(e.to),`${context}: ${e.id} endpoints`);
  assert.notEqual(e.from,e.to,`${context}: ${e.id} self edge`);
  assert.ok(oxygenStates.has(e.oxygen),`${context}: ${e.id} oxygen`);
  assert.match(e.path,/^M/,`${context}: ${e.id} SVG path`);
 }
 for(const [i,frame] of map.frames.entries()){
  assert.equal(new Set(frame).size,frame.length,`${context}: duplicate active route ${i}`);
  for(const id of frame)assert.ok(edges.has(id),`${context}: frame ${i} route ${id}`);
  for(const id of map.focusNodes?.[i]??[])assert.ok(nodes.has(id),`${context}: frame ${i} node ${id}`);
  for(const id of map.focusFeatures?.[i]??[])assert.ok(features.has(id),`${context}: frame ${i} feature ${id}`);
 }
 for(const key of ['focusNodes','focusFeatures'])if(map[key])assert.equal(map[key].length,map.frames.length,`${context}: ${key} frame count`);
}

test('canonical definitions cover exactly fourteen diagnoses once',()=>{
 assert.equal(allFlowDefinitions.length,14);
 assert.equal(new Set(allFlowDefinitions.map(d=>d.id)).size,14);
 assert.deepEqual(allFlowDefinitions.map(d=>d.id).sort(),Object.keys(expectedCounts).sort());
});

for(const [id,count] of Object.entries(expectedCounts))test(`${id}: canonical steps, comparisons and every exploration state stay valid`,()=>{
 const d=conditionFlows[id];
 assert.ok(d,`${id}: missing canonical definition`);
 const original=JSON.stringify(d);
 assert.equal(d.steps.length,count);
 assert.equal(d.map.frames.length,count);
 assert.equal(d.usual.frames.length,count);
 assert.equal(d.childSteps.length,3);
 assert.equal(d.exploration.usual.length,3);
 for(const text of [...d.exploration.usual,d.exploration.prompt,d.exploration.takeaway,d.exploration.teachBack])assert.ok(text?.trim(),id);
 assert.ok(d.sources.length,id);
 for(const s of d.sources)assert.match(s.url,/^https:\/\//);
 for(const [usual,map] of [[false,d.map],[true,d.usual]]){
  validateMap(map,`${id} ${usual?'usual':'condition'}`);
  assert.ok(map.scope.length>30,id);
  for(let i=0;i<count;i++)assert.deepEqual(flowFrame(map,i),map.frames[i]);
 }
 assert.throws(()=>flowFrame(d.map,-1),RangeError);
 assert.throws(()=>flowFrame(d.map,count),RangeError);
 assert.deepEqual(d.usual.viewBox,d.map.viewBox,`${id}: comparison changes the camera`);
 for(const n of d.map.nodes){const retained=d.usual.nodes.find(p=>p.id===n.id);if(retained)assert.deepEqual([retained.x,retained.y],[n.x,n.y],`${id}: comparison moves ${n.id}`);}
 for(const [i,s] of d.steps.entries()){
  assert.deepEqual(s.routes,d.map.frames[i],`${id}: parent stage ${i} disagrees with artwork`);
  assert.ok(s.routes.length||(s.focusNodes?.length??0)||(s.focusFeatures?.length??0),`${id}: empty parent stage ${i}`);
 }
 for(const [i,s] of d.childSteps.entries()){
  assert.ok(s.text.trim().split(/\s+/).length<=45,`${id}: child stage ${i} needs shorter wording`);
  assert.ok(s.routes.length||(s.focusNodes?.length??0)||(s.focusFeatures?.length??0),`${id}: empty child stage ${i}`);
 }
 for(const usual of [false,true]){
  const child=comparisonMap(id,usual);validateMap(child,`${id}: child comparison ${usual}`);
  assert.equal(child.frames.length,3);
 }
 assert.deepEqual(teachingMap(id,false,true).frames,d.childSteps.map(s=>s.routes));
 validateMap(explorationMap(id,null),`${id}: unselected exploration`);
 assert.deepEqual(explorationMap(id,null).frames,[[]]);
 assert.ok(d.exploration.choices.length,id);
 for(const [choiceIndex,choice] of d.exploration.choices.entries()){
  assert.ok(choice.label&&choice.explanation&&choice.routes.length,id);
  const whole=explorationMap(id,choiceIndex);validateMap(whole,`${id}: choice ${choiceIndex}`);
  assert.deepEqual(whole.frames,[choice.routes]);
  const stops=routeStops(id,choiceIndex);
  assert.ok(stops.length,id);
  // A common downstream connection can occur in two separately traced inputs.
  assert.deepEqual([...new Set(stops.flatMap(s=>s.routes))].sort(),[...new Set(choice.routes)].sort(),`${id}: trace loses or invents a selected connection`);
  for(const [part,stop] of stops.entries()){
   assert.ok(stop.routes.length&&stop.description&&!stop.description.includes('undefined'),id);
   const map=explorationMap(id,choiceIndex,part);validateMap(map,`${id}: choice ${choiceIndex} stop ${part}`);
   assert.deepEqual(map.frames,[stop.routes]);
  }
  assert.throws(()=>explorationMap(id,choiceIndex,stops.length),RangeError);
 }
 const captions=[d.map.title,d.map.scope,...(d.map.notes??[]),...d.steps.flatMap(s=>[s.title,s.text,s.more??'']),...d.childSteps.flatMap(s=>[s.title,s.text,s.more??''])].join(' ');
 assert.doesNotMatch(captions,/undefined|ventricleing|(?:shared|common) (?:AV )?valve (?:is )?not drawn|(?:fifth|extra) (?:mixing )?chamber receives/i,`${id}: stale artwork caption`);
 assert.equal(JSON.stringify(d),original,`${id}: deriving views mutates canonical data`);
});

const map=id=>conditionFlows[id].map;
const hasEdge=(m,from,to)=>m.edges.some(e=>e.from===from&&e.to===to);
function reachable(m,from,to,allowed=m.edges){
 const seen=new Set([from]);
 for(let changed=true;changed;){changed=false;for(const e of allowed)if(seen.has(e.from)&&!seen.has(e.to)){seen.add(e.to);changed=true;}}
 return seen.has(to);
}
test('TGA visibly connects its separate loops and teaches oxygen reaching body supply',()=>{
 const m=map('transposition');
 assert.ok(hasEdge(m,'rv','body')&&hasEdge(m,'lv','lungs'));
 const links=m.edges.filter(e=>['ra','la'].includes(e.from)&&['ra','la'].includes(e.to));
 assert.ok(links.length&&links.some(e=>m.frames.some(f=>f.includes(e.id))),'atrial exchange must be visible in a stage');
 assert.ok(reachable(m,'lungs','body'),'a complete path must carry lung blood to the body');
 assert.ok(m.edges.some(e=>e.to==='body'&&e.oxygen==='mixed'));
 const child=teachingMap('transposition',false,true);
 assert.ok(child.frames.some(f=>reachable(m,'lungs','body',m.edges.filter(e=>f.includes(e.id)))),'child stage traces mixing through to body');
});
test('HLHS explicitly shows PA → duct → aorta → body without invented left-pump output',()=>{
 const m=map('hlhs');
 for(const [a,b] of [['rv','pa'],['pa','duct'],['duct','aorta'],['aorta','body']])assert.ok(hasEdge(m,a,b),`${a} → ${b}`);
 assert.ok(!m.edges.some(e=>e.from==='lv'));
 assert.ok(m.nodes.find(n=>n.id==='lv')?.small);
});
test('AVSD and truncus use openings and a common valve without inventing a mixing chamber',()=>{
 for(const id of ['avsd','truncus-arteriosus']){
  const m=map(id);
  assert.ok(m.features?.some(f=>f.kind==='valve'&&/common|shared/i.test(f.id+' '+f.label)),`${id}: common valve`);
  assert.ok(m.features?.some(f=>f.kind==='opening'),`${id}: opening belongs to chamber anatomy`);
  assert.ok(!m.nodes.some(n=>/^(?:mix|mixing|opening|vsd|central-gap)$/i.test(n.id)),`${id}: pseudochamber`);
 }
 assert.deepEqual(map('avsd').nodes.filter(n=>['ra','la','rv','lv'].includes(n.id)).map(n=>n.id).sort(),['la','lv','ra','rv']);
});
test('TAPVC retains body return as context for mixed right-atrial inflow',()=>{
 const m=map('tapvc');
 assert.ok(reachable(m,'lungs','ra')&&reachable(m,'body','ra'));
 assert.ok(m.edges.some(e=>e.to==='ra'&&e.oxygen==='mixed'));
 assert.ok(reachable(m,'ra','la')&&reachable(m,'la','body'));
 assert.ok(reachable(m,'rv','lungs'));
});
test('coarctation branches to the upper body before a vessel narrowing, with lower-body supply beyond it',()=>{
 const m=map('coarctation');
 const upper=m.nodes.find(n=>/upper body|head and arms/i.test(n.label+' '+n.fullLabel));
 const lower=m.nodes.find(n=>/lower body|legs/i.test(n.label+' '+n.fullLabel));
 assert.ok(upper&&lower);
 assert.ok(hasEdge(m,'lv','aorta'));
 assert.ok(hasEdge(m,'aorta',upper.id)&&hasEdge(m,'aorta',lower.id));
 assert.ok(m.features?.some(f=>f.kind==='wall'&&f.path),'narrowing is a vessel-wall feature');
 assert.ok(!m.nodes.some(n=>n.valve),'coarctation must not become a valve');
 assert.ok(m.frames.some(f=>m.edges.some(e=>f.includes(e.id)&&e.to===upper.id)));
 assert.ok(m.frames.some(f=>m.edges.some(e=>f.includes(e.id)&&e.to===lower.id)));
});

// Sample absolute SVG segments, including their curves rather than just their
// control points. This catches a route entering a destination through its text
// card before reaching the declared endpoint (the former lower-body elbow).
function pathSamples(path){
 const commands=[...path.matchAll(/([MLHQVC])([^MLHQVCZ]*)/g)];
 let previous=[0,0];const points=[];
 for(const [,command,coordinates] of commands){
  const v=coordinates.match(/-?\d+(?:\.\d+)?/g).map(Number);
  if(command==='M'){previous=v;points.push(v);continue;}
  const start=previous,end=command==='H'?[v[0],start[1]]:command==='V'?[start[0],v[0]]:v.slice(-2);
  for(let i=1;i<=80;i++){
   const t=i/80,u=1-t;
   points.push([0,1].map(axis=>'LHV'.includes(command)?u*start[axis]+t*end[axis]:command==='Q'?u*u*start[axis]+2*u*t*v[axis]+t*t*end[axis]:u*u*u*start[axis]+3*u*u*t*v[axis]+3*u*t*t*v[axis+2]+t*t*t*end[axis]));
  }
  previous=end;
 }
 return points;
}
test('Fallot traces across the actual VSD gap in both audiences, with no shunt in the usual view',()=>{
 const d=conditionFlows['tetralogy-of-fallot'];
 const shunt=d.map.edges.find(e=>e.id==='rv-aorta');
 const opening=d.map.features.find(f=>f.id==='vsd');
 const [x,,,gapTop,,gapBottom]=opening.path.match(/\d+/g).map(Number);
 const points=pathSamples(shunt.path);
 assert.ok(points.some(([px,y])=>px===x&&y>gapTop&&y<gapBottom));
 for(const steps of [d.steps,d.childSteps])assert.ok(steps.some(s=>s.focusFeatures?.includes('vsd')&&s.routes.includes(shunt.id)));
 assert.ok(!d.usual.edges.some(e=>e.id===shunt.id));
});

test('every condition route stays outside text cards',()=>{
 const collisions=new Set();
 for(const {id,map,usual} of allFlowDefinitions)for(const [view,m] of [['condition',map],['usual',usual]]){
  for(const e of m.edges)for(const [x,y] of pathSamples(e.path))for(const n of m.nodes.filter(n=>!n.hidden&&!n.valve)){
   const halfWidth=(n.width??120)/2,halfHeight=(n.height??64)/2;
   if(x>n.x-halfWidth+3&&x<n.x+halfWidth-3&&y>n.y-halfHeight+3&&y<n.y+halfHeight-3)collisions.add(`${id} ${view}: ${e.id} crosses ${n.id}`);
  }
 }
 assert.deepEqual([...collisions],[]);
});
test('obstruction label words fit their node widths',()=>{
 for(const id of ['pulmonary-stenosis','aortic-stenosis','coarctation'])for(const m of [conditionFlows[id].map,conditionFlows[id].usual]){
  for(const n of m.nodes)for(const label of [n.label,n.childLabel??n.label]){
   // Long labels are wrapped at word boundaries. A word itself must fit at
   // the mobile multiline size (25px), allowing generous 0.65em glyph width.
   for(const word of label.split(/\s+/))assert.ok(word.length*25*.65<=(n.width??120)-16,`${id}: ${label} cannot fit in ${n.id}`);
  }
 }
});

// Labels occupy authored clear space; a halo is not a substitute for routing
// around text. Use a conservative 21px-mobile font envelope in SVG units.
test('all authored diagram labels are clear of blood paths and text cards',()=>{
 const collisions=new Set();
 for(const d of allFlowDefinitions)for(const [view,m] of [['condition',d.map],['usual',d.usual]]){
  const labels=[...(m.features??[]),...m.edges].filter(f=>f.label&&f.labelAt);
  for(const label of labels){
   const [cx,baseline]=label.labelAt,half=label.label.length*10.5/2;
   const box={left:cx-half,right:cx+half,top:baseline-21,bottom:baseline+5};
   for(const e of m.edges)for(const [x,y] of pathSamples(e.path))if(x>box.left&&x<box.right&&y>box.top&&y<box.bottom)collisions.add(d.id+' '+view+': '+e.id+' overlaps label '+label.label);
   for(const n of m.nodes.filter(n=>!n.hidden)){const w=n.width??120,h=n.height??(n.valve?120:64);if(box.left<n.x+w/2&&box.right>n.x-w/2&&box.top<n.y+h/2&&box.bottom>n.y-h/2)collisions.add(d.id+' '+view+': label '+label.label+' overlaps card '+n.id);}
  }
 }
 assert.deepEqual([...collisions],[]);
});

test('four-step usual comparisons and three-step child comparisons have authored captions and aligned frames',()=>{
 for(const id of ['tetralogy-of-fallot','avsd','tapvc','transposition','hlhs']){
  const d=conditionFlows[id],child=teachingMap(id,true,true);
  assert.equal(d.usualSteps.length,4,id);
  assert.equal(d.childUsualSteps.length,3,id);
  assert.deepEqual(child.frames,[d.usual.frames[0],d.usual.frames[1],d.usual.frames[3]],id);
  for(const value of [...d.usualSteps,...d.childUsualSteps])assert.ok(value.length>35,id);
 }
 for(const d of allFlowDefinitions)for(const s of d.childSteps)assert.ok(s.more?.trim(),d.id+' '+s.title);
});
