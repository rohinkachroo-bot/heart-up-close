// Frozen ranking oracle from b72c5388, retained for differential regression checks.
const normalise = (text) => text.toLocaleLowerCase('en-GB').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const distance = (a,b) => {
 let row=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next;}
 return row[b.length];
};
export function baselineSearch(articles,query){
 const phrase=normalise(query);if(!phrase)return [];
 const terms=phrase.split(' ').filter(t=>!['a','an','the','in','of','my','child','childs','with','for','to','and'].includes(t));
 if(!terms.length)return [];
 const hole=terms.includes('hole')&&terms.includes('heart');
 return articles.map(article=>{
  const names=[article.title,...article.synonyms].map(normalise);
  const words=names.join(' ').split(' ');
  const full=normalise([article.summary,...article.sections.flatMap(s=>[s.title,...s.paragraphs,...(s.bullets||[])])].join(' ')).split(' ');
  const exact=names.some(name=>name===phrase)||words.includes(phrase);
  const nameMatches=terms.every(t=>words.some(w=>w===t||(t.length>=4&&w.startsWith(t))));
  const fuzzy=terms.every(t=>words.some(w=>w===t||(t.length>=5&&Math.abs(t.length-w.length)<=2&&distance(t,w)<=(t.length>=8?2:1))));
  const body=terms.every(t=>full.some(w=>w===t||(t.length>=4&&w.startsWith(t))));
  const alias=hole&&['vsd','asd','avsd'].includes(article.id);
  return {article,rank:alias?120:exact?100:nameMatches?80:fuzzy?60:body?10:0};
 }).filter(x=>x.rank>0&&(!hole||['vsd','asd','avsd'].includes(x.article.id))).sort((a,b)=>b.rank-a.rank).map(x=>x.article);
}
