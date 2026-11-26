import test from 'node:test';
import assert from 'node:assert/strict';
import {conditions} from '../content/conditions.ts';
import {guides} from '../content/guides.ts';
import {defaultChoice} from '../content/rules.ts';
import {captureQuestion,initialFamilyState,initialLearningState,parseSaved,toggleCompleted} from '../content/learning-state.ts';
import {consultationBlocks,wrapPdfText,pdfFromJpegs} from '../components/heart/consultation-pdf.ts';
const articles=[...conditions,...guides];
const saved=()=>({enabled:true,family:structuredClone(initialFamilyState),choice:{...defaultChoice},learning:structuredClone(initialLearningState)});
test('memory defaults and explicit device save validation',()=>{assert.equal(initialLearningState.trackReading,false);assert.equal(parseSaved({...saved(),enabled:false},articles),null);assert.ok(parseSaved(saved(),articles));const legacy=saved();delete legacy.learning;assert.deepEqual(parseSaved(legacy,articles).learning,initialLearningState);});
test('invalid saved shapes and stale context are rejected',()=>{for(const change of [s=>s.family.questions=[{id:'x',text:'?',note:'',context:{articleId:'absent',articleTitle:'a',sectionId:'b',sectionTitle:'b'}}],s=>s.learning.completed=['absent'],s=>s.learning.lastSection='orphan',s=>s.learning.reviewerComments=[{id:'a',text:4}],s=>s.choice.diagnosis='invented',s=>s.family.bookmarks=['absent'],s=>s.family.questions=[{id:'a',text:'a',note:''},{id:'a',text:'b',note:''}]]){const s=saved();change(s);assert.equal(parseSaved(s,articles),null);}});
test('capture keeps article and section context while allowing question edits',()=>{const a=conditions[0],section=a.sections[0];const q=captureQuestion(a,section.id);assert.deepEqual(q.context,{articleId:a.id,articleTitle:a.title,sectionId:section.id,sectionTitle:section.title});q.text='My edited question';const s=saved();s.family.questions=[q];assert.equal(parseSaved(s,articles).family.questions[0].context.sectionId,section.id);assert.throws(()=>captureQuestion(a,'absent'));const grouped=captureQuestion(a,'discovery','Diagnosis and tests');assert.equal(grouped.context.sectionTitle,'Diagnosis and tests');assert.match(grouped.text,/^What do the tests tell us/);});
test('completion toggles without duplication',()=>{assert.deepEqual(toggleCompleted(['vsd'],'vsd'),[]);assert.deepEqual(toggleCompleted([],'vsd'),['vsd']);});
test('PDF priorities, worksheet, overflow notes and unicode are retained',()=>{const state={...initialFamilyState,understand:'我们懂了 — القلب',ask:'What next? 🫀',questions:Array.from({length:5},(_,i)=>({id:String(i),text:`Question ${i+1}`,note:`Answer ${i+1}`}))};const blocks=consultationBlocks(state);assert.equal(blocks.find(b=>b.title==='More questions and notes').newPage,true);assert.ok(blocks.findIndex(b=>b.title==='What we understand')>blocks.findIndex(b=>b.title==='Question 3'));assert.ok(blocks.findIndex(b=>b.title==='Question 4')>blocks.findIndex(b=>b.title==='More questions and notes'));const text=blocks.map(b=>b.text).join('\n');assert.ok(text.includes(state.understand)&&text.includes(state.ask));assert.ok(text.includes('Answer 5'));for(const paragraph of ['a long question with spaces '.repeat(50),'🫀'.repeat(300),'字'.repeat(1000)])assert.equal(wrapPdfText(paragraph,s=>Array.from(s).length,30).join(''),paragraph);});
test('PDF structure and embedded UTF-8 note bytes have exact offsets',()=>{const notes='Question — 心脏 🫀\nNotes: القلب';const bytes=pdfFromJpegs([new Uint8Array([255,216,255,217]),new Uint8Array([255,216,255,217])],notes);const text=new TextDecoder().decode(bytes);assert.ok(text.startsWith('%PDF-1.4'));assert.match(text,/\/Count 2/);assert.ok(text.includes(notes));const xref=Number(text.match(/startxref\n(\d+)/)[1]);assert.equal(new TextDecoder().decode(bytes.slice(xref,xref+4)),'xref');const entries=text.slice(text.indexOf('xref\n')).split('\n').slice(3,13);for(const [i,line] of entries.entries()){const offset=Number(line.slice(0,10));assert.equal(new TextDecoder().decode(bytes.slice(offset,offset+String(i+1).length+6)),`${i+1} 0 obj`);}});

test('cross-tab edits preserve bookmarks, appointments and unrelated question fields',async()=>{
 const {mergeNotebook}=await import('../content/merge-notebook.ts');
 const before={...initialFamilyState,questions:[{id:'q',text:'What happens next?',note:'',appointmentId:'visit'}],appointments:[{id:'visit',label:'Clinic',date:'2027-06-15',summary:'',nextSteps:'',clarify:''}],activeAppointmentId:'visit'};
 const latest={...before,bookmarks:['vsd'],appointments:[{...before.appointments[0],location:'Room B'}],questions:[{...before.questions[0],priority:true},{id:'q2',text:'Who should we contact?',note:'',appointmentId:'visit'}]};
 const edited={...before,questions:[{...before.questions[0],note:'Discussed follow-up'}]};
 const merged=mergeNotebook(latest,before,edited);
 assert.deepEqual(merged.bookmarks,['vsd']);
 assert.equal(merged.appointments[0].location,'Room B');
 assert.equal(merged.questions[0].note,'Discussed follow-up');
 assert.ok(merged.questions[0].priority);
 assert.equal(merged.questions[1].id,'q2');
 const afterDelete=mergeNotebook(latest,before,{...before,appointments:[],activeAppointmentId:''});
 assert.ok(afterDelete.questions.every(q=>!q.appointmentId));
 assert.ok(parseSaved({enabled:true,family:merged,choice:defaultChoice},articles));
});

import {applyFamilyEdit,setChildContext,clearChildContext,withoutChildContext,saveGuideSlugs,readingChoice,readingQuery,conditionShortNames,conditionShortName} from '../content/child-context.ts';
import {conditionHelp} from '../content/condition-help.ts';
import {mergeNotebook} from '../content/merge-notebook.ts';
import {parseBackup} from '../content/notebook-model.ts';

test('context stays within the visit until opt-in; device saving, turn-off and reset keep their boundaries',()=>{
 const journal={...initialFamilyState,bookmarks:['vsd']};
 const edit=setChildContext(journal,'vsd','hospital');
 let memory=journal,raw=null;
 const apply=(next,on)=>applyFamilyEdit(next,on,s=>memory=s,s=>raw=JSON.stringify({...saved(),family:s}));
 apply(edit,false);assert.equal(raw,null);assert.equal(memory.childContext.stage,'hospital');
 apply(memory,true);assert.deepEqual(parseSaved(JSON.parse(raw),articles).family.childContext,edit.childContext);
 const disabled=withoutChildContext(memory);assert.equal(disabled.childContext,undefined);assert.deepEqual(disabled.bookmarks,['vsd']);
 assert.equal(initialFamilyState.childContext,undefined);
});

test('context and bookmark lists survive backup restore, including pre-context v1 and v2 notebooks',()=>{
 const notebook=saveGuideSlugs(setChildContext(initialFamilyState,'unknown','pregnancy'),['echo','vsd','echo']);
 assert.deepEqual(saveGuideSlugs(notebook,['vsd','echo']).bookmarks,['echo','vsd']);
 for(const version of [1,2]){
  const restore=n=>parseBackup(JSON.parse(JSON.stringify({format:'heart-by-heart-notebook',version,notebook:n})),articles);
  assert.deepEqual(restore(notebook).childContext,notebook.childContext);
  assert.deepEqual(restore(notebook).bookmarks,['echo','vsd']);
  assert.equal(restore(withoutChildContext(notebook)).childContext,undefined);
  for(const bad of [{conditionSlug:'echo',stage:'home'},{conditionSlug:'vsd',stage:'invalid'},{conditionSlug:'vsd',stage:'home',updatedAt:'never'}])assert.equal(restore({...notebook,childContext:bad}),null);
 }
});
test('latest context edit wins across tabs and old edits cannot resurrect a cleared condition',()=>{
 const a=setChildContext(initialFamilyState,'asd','home',100),b=setChildContext(a,'vsd','hospital',200),c=setChildContext(a,'pda','pregnancy',300);
 assert.deepEqual(mergeNotebook(b,a,c).childContext,c.childContext);
 assert.deepEqual(mergeNotebook(c,a,b).childContext,c.childContext);
 const cleared=clearChildContext(c);
 const merged=mergeNotebook(cleared,a,saveGuideSlugs(b,['echo']));
 assert.deepEqual(merged.childContext,cleared.childContext);assert.deepEqual(merged.bookmarks,['echo']);
});
test('sharing round-trips the reading list without overwriting local context or including Journal fields',()=>{
 const context=setChildContext(initialFamilyState,'coarctation','home').childContext;
 const shared={diagnosis:'transposition',stage:'hospital',audience:'children'};
 assert.deepEqual(readingChoice(readingQuery(shared),context,defaultChoice,articles),shared);
 assert.equal(readingChoice('',context,defaultChoice,articles).diagnosis,'coarctation');
 assert.deepEqual(readingChoice('condition=echo&stage=bad&audience=bad',context,defaultChoice,articles),{diagnosis:'coarctation',stage:'home',audience:'parents'});
 assert.equal(readingQuery({...shared,notes:'private'}),'condition=transposition&stage=hospital&audience=children');
});
test('starter questions fill only missing entries and merge across visits and tabs',async()=>{
 const {addStarterQuestions,starterQuestions}=await import('../content/learning-state.ts');
 const {mergeNotebook}=await import('../content/merge-notebook.ts');
 for(let count=0;count<=3;count++){
 const before={...initialFamilyState,questions:starterQuestions.slice(0,count).map((text,i)=>({id:'q'+i,text:' '+text.toUpperCase(),note:'Existing answer'}))},after=addStarterQuestions(before);
 assert.equal(after.questions.length,3);assert.equal(addStarterQuestions(after),after);
 assert.equal(mergeNotebook(after,before,addStarterQuestions(before)).questions.length,3);
 assert.equal(parseSaved({...saved(),family:after,enabled:false},articles),null);
 assert.deepEqual(parseSaved({...saved(),family:after},articles).family.questions.map(q=>q.sourcePage),after.questions.map(q=>q.sourcePage));
 }
});

test('condition short names cover all 14 conditions concisely and every condition has urgent-help guidance',()=>{
 const ids=conditions.map(c=>c.id).sort();
 assert.equal(ids.length,14);
 assert.deepEqual(Object.keys(conditionShortNames).sort(),ids);
 assert.deepEqual(Object.keys(conditionHelp).sort(),ids);
 for(const condition of conditions){
  const short=conditionShortNames[condition.id];
  assert.equal(typeof short,'string',condition.id);
  assert.ok(short.trim().length>0&&short.length<=18,`${condition.id}: "${short}" (${short.length} chars)`);
  assert.equal(conditionShortName(condition.id,condition.title),short,condition.id);
  const help=conditionHelp[condition.id];
  assert.ok(Array.isArray(help?.paragraphs)&&help.paragraphs.length>0,`${condition.id}: missing conditionHelp paragraphs`);
  assert.ok(help.paragraphs.every(p=>typeof p==='string'&&p.trim().length>20),`${condition.id}: empty conditionHelp copy`);
  for(const source of help.sources??[]){
   assert.equal(new URL(source.url).protocol,'https:',`${condition.id}: ${source.url}`);
   assert.ok(source.label.trim().length>0,condition.id);
  }
 }
 assert.equal(conditionShortName('unknown','Fallback title'),'Fallback title');
 assert.equal(conditionShortName('','Getting started'),'Getting started');
 assert.equal(conditionShortName('__proto__','Safe fallback'),'Safe fallback');
 assert.equal(conditionShortName('toString','Safe fallback'),'Safe fallback');
});

