import type {GlossaryTerm} from './schema';

export const searchText=(text:string)=>text.toLocaleLowerCase('en-GB').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
export const glossaryId=(term:string)=>searchText(term).replaceAll(' ','-');
export function searchGlossary(terms:GlossaryTerm[],query:string){
 const q=searchText(query);
 if(!q)return terms;
 return terms.map(term=>{
  const names=[term.term,...(term.synonyms??[]),...(term.aliases??[])].map(searchText);
  return {term,rank:names.includes(q)?3:names.some(n=>n.includes(q))?2:[term.definition,term.shortSummary].some(text=>text&&searchText(text).includes(q))?1:0};
 }).filter(result=>result.rank>0).sort((a,b)=>b.rank-a.rank).map(result=>result.term);
}
export const helpSearch=(query:string)=>/\b(?:when (?:to|should .*?) (?:get|seek) (?:medical )?help|urgent (?:medical )?(?:help|care|advice)|emergency|999|111|warning signs|red flags|blue lips|difficulty breathing|cyanosis|floppy|limp|unresponsive|chest pain|grey|racing heart|irregular heartbeat|ambulance)\b/.test(searchText(query));
