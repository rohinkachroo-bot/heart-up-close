import type {Article, Audience, Stage} from './schema';
export type LearningChoice={diagnosis:string;stage:Stage;audience:Audience};
export const defaultChoice:LearningChoice={diagnosis:'unknown',stage:'new-diagnosis',audience:'parents'};
export function buildPathway(articles:Article[],choice:LearningChoice):{article:Article;reason:string}[]{
 const result:{article:Article;reason:string}[]=[];
 const add=(id:string,reason:string)=>{const article=articles.find(a=>a.id===id);if(article&&!result.some(x=>x.article.id===id))result.push({article,reason});};
 const selected:Record<Stage,string[]>={
  pregnancy:['pregnancy-diagnosis','normal-circulation','emotional-wellbeing','practical-financial-help'],
  'new-diagnosis':['after-birth-diagnosis','normal-circulation','echo','feeding-growth','emotional-wellbeing'],
  hospital:['echo','anaesthesia','moving-to-ward','going-home'],
  home:['feeding-growth','medicines','activity-play','emotional-wellbeing'],
  'growing-up':['school','activity-play','adult-transition','emotional-wellbeing']
 };
 if(choice.diagnosis!=='unknown')add(choice.diagnosis,'Your selected condition');
 const stageGuides=selected[choice.stage];
 const candidates=choice.audience==='children'?[...stageGuides.filter(id=>articles.find(a=>a.id===id)?.audience.includes('children')),...stageGuides]:stageGuides;
 for(const id of [...new Set(candidates)].slice(0,3))add(id,choice.audience==='children'&&articles.find(a=>a.id===id)?.audience.includes('children')?'For reading together':'For this stage');
 return result;
}
const normalise = (text:string) => text.toLocaleLowerCase('en-GB').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const distance = (a:string,b:string):number => {
 let row=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next;}
 return row[b.length];
};
export function searchArticles(articles:Article[],query:string){
 const phrase=normalise(query);if(!phrase)return [];
 const terms=phrase.split(' ').filter(t=>!['a','an','the','in','of','my','child','childs','with','for','to','and'].includes(t));
 if(!terms.length)return [];
 const hole=terms.includes('hole')&&terms.includes('heart');
 return articles.map(article=>{
  // Ranking is ordered: lower-priority work cannot change a stronger match.
  const alias=hole&&['vsd','asd','avsd'].includes(article.id);
  if(alias)return {article,rank:120};
  const names=[article.title,...article.synonyms].map(normalise);
  const words=names.join(' ').split(' ');
  const exact=names.some(name=>name===phrase)||words.includes(phrase);
  if(exact)return {article,rank:100};
  const nameMatches=terms.every(t=>words.some(w=>w===t||(t.length>=4&&w.startsWith(t))));
  if(nameMatches)return {article,rank:80};
  const fuzzy=terms.every(t=>words.some(w=>w===t||(t.length>=5&&Math.abs(t.length-w.length)<=2&&distance(t,w)<=(t.length>=8?2:1))));
  if(fuzzy)return {article,rank:60};
  const full=normalise([article.summary,...article.sections.flatMap(s=>[s.title,...s.paragraphs,...(s.bullets||[])])].join(' ')).split(' ');
  const body=terms.every(t=>full.some(w=>w===t||(t.length>=4&&w.startsWith(t))));
  return {article,rank:body?10:0};
 }).filter(x=>x.rank>0&&(!hole||['vsd','asd','avsd'].includes(x.article.id))).sort((a,b)=>b.rank-a.rank).map(x=>x.article);
}
