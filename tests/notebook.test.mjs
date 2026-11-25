import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {initialFamilyState,parseSaved,initialLearningState} from '../content/learning-state.ts';
import {createAppointment,appointmentQuestions,carryQuestions,appointmentExport,parseNotebook,parseBackup,notebookNotes,updateNotebookNotes,appointmentJournal,isPastAppointment,assignPendingQuestions,localDate} from '../content/notebook-model.ts';
import {appendQuestion,saveAnswer} from '../content/notebook-actions.ts';
import {conditions} from '../content/conditions.ts';
import {guides} from '../content/guides.ts';
import {defaultChoice} from '../content/rules.ts';
import {consultationBlocks} from '../components/heart/consultation-pdf.ts';
const articles=[...conditions,...guides],empty=()=>structuredClone(initialFamilyState);
test('legacy device notebooks survive the upgrade with notes, context and bookmarks',()=>{
 const old={questions:[{id:'q',text:'What next?',note:'Keep this answer'}],understand:'My notes',ask:'A concern',bookmarks:['vsd']};
 const parsed=parseSaved({enabled:true,family:old,choice:defaultChoice,learning:initialLearningState},articles);assert.ok(parsed);assert.equal(parsed.family.questions[0].note,'Keep this answer');assert.deepEqual(parsed.family.appointments,[]);assert.equal(parsed.family.activeAppointmentId,'');assert.equal(parsed.family.understand,old.understand);
});
test('questions belong to appointments and duplicates are scoped to the current appointment',()=>{
 let state=createAppointment(empty(),'Clinic one','2026-11-01');const first=state.activeAppointmentId;state=appendQuestion(state,{id:'q1',text:'What next?',note:'First answer'});assert.equal(state.questions[0].appointmentId,first);
 assert.equal(appendQuestion(state,{id:'duplicate',text:' What next? ',note:''}),state);
 state=createAppointment(state,'Clinic two','2026-12-01');state=appendQuestion(state,{id:'q2',text:'What next?',note:''});assert.equal(state.questions.length,2);assert.equal(appointmentQuestions(state).length,1);assert.equal(appointmentQuestions(state,first)[0].note,'First answer');
});
test('carrying unanswered questions preserves the earlier record and does not copy stale answers',()=>{
 let state=createAppointment(empty(),'First','');const from=state.activeAppointmentId;state=appendQuestion(state,{id:'a',text:'A',note:'Earlier answer',status:'again',priority:true});state=appendQuestion(state,{id:'b',text:'B',note:'Resolved',status:'answered'});
 state=createAppointment(state,'Second','');const next=carryQuestions(state,from);assert.equal(appointmentQuestions(next).length,1);assert.equal(appointmentQuestions(next)[0].text,'A');assert.equal(appointmentQuestions(next)[0].note,'');assert.equal(appointmentQuestions(next)[0].priority,false);assert.equal(appointmentQuestions(next,from)[0].note,'Earlier answer');assert.equal(carryQuestions(next,from).questions.length,next.questions.length);
});
test('appointment exports prioritise the chosen questions and exclude other appointments',()=>{
 let state=createAppointment(empty(),'First','');state=appendQuestion(state,{id:'old',text:'Old appointment',note:'Old notes'});state=createAppointment(state,'Next visit','2026-11-10');state=appendQuestion(state,{id:'a',text:'Regular question',note:'A'});state=appendQuestion(state,{id:'b',text:'Priority question',note:'B',priority:true});state.appointments.at(-1).summary='What we heard';state.appointments.at(-1).nextSteps='Call the clinic';state.appointments.at(-1).clarify='Timing';
 const exported=appointmentExport(state);assert.deepEqual(exported.questions.map(q=>q.id),['b','a']);const text=consultationBlocks(exported).map(b=>[b.title,b.text].join(' ')).join('\n');assert.ok(text.includes('Next visit'));assert.ok(text.includes('What we heard'));assert.ok(text.includes('Call the clinic'));assert.ok(!text.includes('Old appointment'));
});
test('backup validation rejects broken references, dates, oversized notes and more than three priorities',()=>{
 let state=createAppointment(empty(),'Clinic','2026-11-01');state=appendQuestion(state,{id:'q',text:'A',note:''});const backup={format:'heart-by-heart-notebook',version:2,notebook:state};assert.ok(parseBackup(backup,articles));
 for(const change of [s=>s.activeAppointmentId='missing',s=>s.questions[0].appointmentId='missing',s=>s.appointments[0].date='2026-02-30',s=>s.questions[0].note='x'.repeat(10001),s=>s.questions=Array.from({length:4},(_,i)=>({id:String(i),text:'A',note:'',priority:true,appointmentId:s.activeAppointmentId})),s=>s.questions[0].status='fake',s=>s.questions[0].context={articleId:'missing',articleTitle:'x',sectionId:'x',sectionTitle:'x'}]){const broken=structuredClone(state);change(broken);assert.equal(parseNotebook(broken,articles),null);}
 assert.equal(parseBackup({format:'other',version:2,notebook:state},articles),null);
});
test('the notebook has no network upload or account integration',()=>{
 const page=readFileSync(new URL('../components/heart/Site.tsx',import.meta.url),'utf8');
 const notebook=readFileSync(new URL('../components/heart/FamilyTools.tsx',import.meta.url),'utf8');
 assert.ok(page.includes('localStorage.setItem(STORAGE'));assert.ok(page.includes('parseSaved(JSON.parse(raw)'));
 assert.ok(!page.includes('useNotebookAccount'));assert.ok(!page.includes('supabase'));assert.ok(!notebook.includes('fetch('));
 assert.ok(page.includes('Nothing you write is shared with us'));assert.ok(notebook.includes('Download backup'));assert.ok(notebook.includes('Restore backup'));
});

test('one notes field preserves older diagnosis and appointment summaries when edited',()=>{
 let state={...empty(),understand:'Diagnosis notes',ask:'A concern'};
 assert.ok(notebookNotes(state).includes('Diagnosis notes'));assert.ok(notebookNotes(state).includes('A concern'));
 state=updateNotebookNotes(state,notebookNotes(state)+'\nNew note');assert.equal(state.ask,'');assert.ok(state.understand.includes('A concern'));
 state=createAppointment(state,'Older visit','');state.appointments[0].summary='Explanation';state.appointments[0].nextSteps='A next step';state.appointments[0].clarify='A question';
 const combined=notebookNotes(state);assert.ok(combined.includes('Explanation')&&combined.includes('A next step')&&combined.includes('A question'));
 const updated=updateNotebookNotes(state,combined+'\nMore');assert.equal(updated.appointments[0].nextSteps,'');assert.ok(updated.appointments[0].summary.includes('A next step'));assert.ok(parseNotebook(updated,articles));
});

test('journal groups visits by the local calendar day and preserves explicit completion in backups',()=>{
 let state=createAppointment(empty(),'Later','2026-11-01');state=createAppointment(state,'Earlier','2026-10-01');state=createAppointment(state,'Today','2026-10-12');state=createAppointment(state,'Sooner','2026-10-15');
 let journal=appointmentJournal(state,'2026-10-12');assert.deepEqual(journal.upcoming.map(a=>a.label),['Today','Sooner','Later']);assert.deepEqual(journal.past.map(a=>a.label),['Earlier']);
 state.appointments.find(a=>a.label==='Today').completed=true;const restored=parseBackup({format:'heart-by-heart-notebook',version:2,notebook:state},articles);assert.ok(restored);assert.deepEqual(appointmentJournal(restored,'2026-10-12').past.map(a=>a.label),['Today','Earlier']);assert.equal(localDate(new Date(2026,0,2,23)), '2026-01-02');assert.ok(isPastAppointment(state.appointments[1],'2026-10-12'));
});
test('assigning saved questions preserves existing visit answers and moves older general notes once',()=>{
 let state=createAppointment(empty(),'Clinic','2026-11-01');const id=state.activeAppointmentId;state=appendQuestion(state,{id:'existing',text:'Existing question',note:'Existing answer',priority:true});
 state={...state,activeAppointmentId:'',understand:'Older note',ask:'Older concern'};state=appendQuestion(state,{id:'pending',text:'Saved question',note:'Saved answer',priority:true});
 const assigned=assignPendingQuestions(state,id);assert.equal(appointmentQuestions(assigned,'').length,0);assert.equal(appointmentQuestions(assigned,id).length,2);assert.equal(assigned.questions[0].note,'Existing answer');assert.equal(assigned.questions[1].note,'Saved answer');assert.ok(notebookNotes(assigned).includes('Older concern'));assert.equal(assigned.understand,'');assert.equal(assignPendingQuestions(assigned,id).appointments[0].summary,assigned.appointments[0].summary);assert.ok(parseNotebook(assigned,articles));
});
test('appointment PDF includes only that visit and excludes unrelated general notes',()=>{
 let state=createAppointment({...empty(),understand:'Unrelated private general note'},'Scan appointment','2026-11-01');state=appendQuestion(state,{id:'q',text:'What did the scan show?',note:'Recorded answer'});
 const text=consultationBlocks(appointmentExport(state)).map(b=>b.text).join('\n');assert.ok(text.includes('Recorded answer'));assert.ok(!text.includes('Unrelated private general note'));assert.ok(!text.includes('Question left blank'));
});

test('saving one answer changes only its question and preserves other appointments and general notes',()=>{
 let state=createAppointment(empty(),'First','2026-11-01');state=appendQuestion(state,{id:'first',text:'First question',note:'Original'});state=createAppointment(state,'Second','2026-12-01');state=appendQuestion(state,{id:'second',text:'Second question',note:'Other answer'});state.appointments[1].summary='Other notes';
 const saved=saveAnswer(state,'first','Updated answer');assert.equal(saved.questions[0].note,'Updated answer');assert.equal(saved.questions[0].status,'answered');assert.equal(saved.questions[1].note,'Other answer');assert.equal(saved.appointments[1].summary,'Other notes');assert.equal(state.questions[0].note,'Original');assert.equal(saveAnswer(saved,'first','').questions[0].status,'open');assert.ok(parseNotebook(saved,articles));
});

test('optional appointment time and location survive saving and legacy backups still load',()=>{
 const state=createAppointment(empty(),'Clinic','2026-11-01');state.appointments[0].time='09:30';state.appointments[0].location='Hospital clinic';const parsed=parseNotebook(state,articles);assert.equal(parsed.appointments[0].time,'09:30');assert.equal(parsed.appointments[0].location,'Hospital clinic');const invalid=structuredClone(state);invalid.appointments[0].time='25:00';assert.equal(parseNotebook(invalid,articles),null);
});
