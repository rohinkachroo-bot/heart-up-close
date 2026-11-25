import {parseNotebook} from './notebook-model.ts';
import type { LearningChoice } from './rules';
import type { Article } from './schema';
export type QuestionContext = { articleId: string; articleTitle: string; sectionId: string; sectionTitle: string };
export type Appointment={id:string;label:string;date:string;summary:string;nextSteps:string;clarify:string;completed?:boolean;time?:string;location?:string};
export type NotebookQuestion={id:string;text:string;note:string;sourcePage?:"start";context?:QuestionContext;appointmentId?:string;priority?:boolean;status?:'open'|'answered'|'again'};
export type FamilyState={childContext?:import('./child-context').ChildContext;questions:NotebookQuestion[];understand:string;ask:string;bookmarks:string[];appointments?:Appointment[];activeAppointmentId?:string};
export type ReviewerComment = QuestionContext & { id: string; text: string };
export type LearningState = { trackReading: boolean; lastArticle: string; lastSection: string; completed: string[]; reviewerComments: ReviewerComment[]; feedback: string };
export const initialFamilyState: FamilyState = { questions: [], understand: '', ask: '', bookmarks: [],appointments:[],activeAppointmentId:'' };
export const initialLearningState: LearningState = { trackReading: false, lastArticle: '', lastSection: '', completed: [], reviewerComments: [], feedback: '' };
const record = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const strings = (v: unknown): v is string[] => Array.isArray(v) && v.every(x => typeof x === 'string');
const context = (v: unknown): v is QuestionContext => record(v) && ['articleId','articleTitle','sectionId','sectionTitle'].every(k => typeof v[k] === 'string');
export function parseSaved(value: unknown, articles: Article[]): { family: FamilyState; choice: LearningChoice; learning: LearningState } | null {
 if (!record(value) || value.enabled !== true || !record(value.family) || !record(value.choice)) return null;
 const f=value.family,c=value.choice,l=value.learning;
 if (!Array.isArray(f.questions) || f.questions.length>1000 || !f.questions.every(q=>record(q)&&typeof q.id==='string'&&typeof q.text==='string'&&typeof q.note==='string'&&(q.context===undefined||context(q.context))) || new Set(f.questions.map(q=>q.id)).size!==f.questions.length || typeof f.understand!=='string'||typeof f.ask!=='string'||!strings(f.bookmarks)) return null;
 if(typeof c.diagnosis!=='string'||(c.diagnosis!=='unknown'&&!articles.some(a=>a.category==='condition'&&a.id===c.diagnosis))||!['pregnancy','new-diagnosis','hospital','home','growing-up'].includes(String(c.stage))||!['parents','children'].includes(String(c.audience)))return null;
 if(l!==undefined&&(!record(l)||typeof l.trackReading!=='boolean'||typeof l.lastArticle!=='string'||typeof l.lastSection!=='string'||!strings(l.completed)||typeof l.feedback!=='string'||!Array.isArray(l.reviewerComments)||!l.reviewerComments.every(r=>record(r)&&typeof r.id==='string'&&typeof r.text==='string'&&context(r))))return null;
 const articleIds=new Set(articles.map(a=>a.id));
 const validContext=(v:QuestionContext)=>articles.some(a=>a.id===v.articleId&&a.sections.some(s=>s.id===v.sectionId));
 if(!(f.bookmarks as string[]).every(id=>articleIds.has(id))||!f.questions.every(q=>record(q)&&(q.context===undefined||validContext(q.context as QuestionContext))))return null;
 if(record(l)&&(!(l.completed as string[]).every(id=>articleIds.has(id))||(l.lastArticle!==''&&!articles.some(a=>a.id===l.lastArticle&&(l.lastSection===''||a.sections.some(s=>s.id===l.lastSection))))||(l.lastArticle===''&&l.lastSection!=='')||!(l.reviewerComments as ReviewerComment[]).every(validContext)))return null;
 const notebook=parseNotebook(f,articles,true);if(!notebook)return null;
 return {family:notebook,choice:c as LearningChoice,learning:l===undefined?{...initialLearningState,completed:[],reviewerComments:[]}:{...l,reviewerComments:(l as LearningState).reviewerComments.slice(0,500).map(r=>({...r,text:r.text.slice(0,3000)}))} as LearningState};
}
export function sectionQuestionText(article:Article,sectionId:string):string{
 if(article.id==='pulmonary-stenosis'&&sectionId==='everyday')return 'Which sports, PE activities or football games are safe for our child, and are there any limits?';
 if(article.id==='transposition'&&sectionId==='management')return 'If our baby is diagnosed before birth, should we plan delivery at a specialist cardiac centre, and what happens after birth?';
 if(article.category==='condition'){
  if(['discovery','tests'].includes(sectionId))return 'What do the tests tell us about our child’s heart, and are any more tests needed?';
  if(['management','variation'].includes(sectionId))return 'What choices do we have for our child’s care, and what would make the plan change?';
  if(sectionId==='everyday')return 'What can our child do as usual at home, nursery or school, and is there anything we should watch for?';
 }
 const index=article.sections.findIndex(s=>s.id===sectionId);
 return article.questions[index]??[
  'What should we know or prepare before this next step?',
  'What can we do to make this easier for our child?',
  'What should we look out for afterwards, and who should we contact?',
 ][index%3]??'What happens next, and who should we contact if we have questions?';
}

export function captureQuestion(article: Article, sectionId: string, displayTitle?:string): FamilyState['questions'][number] {
 const section=article.sections.find(s=>s.id===sectionId);
 if(!section)throw new Error('Unknown article section');
 const title=displayTitle||section.title;
 return {id:globalThis.crypto?.randomUUID?.()??`q-${Date.now()}-${Math.random().toString(36).slice(2)}`,text:sectionQuestionText(article,sectionId),note:'',context:{articleId:article.id,articleTitle:article.title,sectionId:section.id,sectionTitle:title}};
}
export function toggleCompleted(completed: string[], id: string): string[] { return completed.includes(id)?completed.filter(x=>x!==id):[...completed,id]; }

export const starterQuestions=["What do we know right now, and what is still uncertain?", "What happens next, which team is coordinating care, and when is our next appointment?", "Who should we contact between visits, and what signs mean we need urgent help?"];
export function addStarterQuestions(state:FamilyState):FamilyState{
 const norm=(s:string)=>s.trim().replace(/\s+/g," ").toLowerCase();
 const seen=new Set(state.questions.map(q=>norm(q.text)));
 const additions=starterQuestions.flatMap((text,i)=>seen.has(norm(text))?[]:[{id:state.questions.some(q=>q.id==="start-question-"+i)?crypto.randomUUID():"start-question-"+i,text,note:"",sourcePage:"start" as const}]);
 return additions.length?{...state,questions:[...state.questions,...additions]}:state;
}
