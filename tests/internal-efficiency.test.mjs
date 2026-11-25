import test from 'node:test';
import assert from 'node:assert/strict';
import {conditions,conditionSources} from '../content/conditions.ts';
import {guides,guideSources} from '../content/guides.ts';
import {diagramSources,childSources} from '../content/extra-sources.ts';
import {visualStorySources} from '../content/condition-stories.ts';
import {searchArticles} from '../content/rules.ts';
import {indexSources,uniqueSourceIds} from '../content/source-index.ts';
import {baselineSearch} from './fixtures/search-baseline.mjs';
const articles=[...conditions,...guides];
export const queries=[...new Set(['',' ','the child','a an the in of my child childs with for to and','hole in the heart','heart hole','tetrallogy','echocardiagrom','zzzznomatchzzzz','café','💜','VSD & ASD',...articles.flatMap(a=>[a.title,a.id,...a.synonyms,...a.sections.map(s=>s.title),...`${a.title} ${a.summary} ${a.synonyms.join(' ')}`.split(/\s+/).flatMap(w=>[w,w.toUpperCase(),w.slice(0,4),w.length>=5?w.slice(0,-1)+'x':w])])])];
test('search returns the baseline article objects in exactly the same ranked order',()=>{
 for(const input of [articles,[...articles].reverse(),[articles[0],articles[0],...articles]])for(const query of queries)assert.deepEqual(searchArticles(input,query),baselineSearch(input,query),query);
 // No stale cached results if an article is edited or the list changes.
 const edited=structuredClone(articles);edited[0].title='Unique renamed guide';edited[0].sections[0].paragraphs=['Unique body word'];
 for(const query of ['Unique renamed guide','Unique body word','VSD'])assert.deepEqual(searchArticles(edited,query),baselineSearch(edited,query));
});
const originalSources=input=>input.filter((s,i,a)=>a.findIndex(x=>x.id===s.id)===i);
const originalRecords=sources=>sources.filter((s,i)=>sources.findIndex(other=>other.url===s.url)===i).map(s=>({...s,topics:[...new Set(sources.filter(other=>other.url===s.url).flatMap(other=>other.topics))]}));
const originalIds=(ids,sources)=>ids.filter((id,index)=>ids.findIndex(other=>sources.find(s=>s.id===other)?.url===sources.find(s=>s.id===id)?.url)===index);
test('source indexing preserves first records, topic ordering and missing-ID behaviour',()=>{
 const real=[...conditionSources,...guideSources,...diagramSources,...childSources,...visualStorySources];
 const synthetic=[{...real[0],id:'a',url:'https://one',topics:['first','shared']},{...real[1],id:'a',url:'https://ignored',topics:['ignored']},{...real[2],id:'b',url:'https://one',topics:['shared','second']},{...real[3],id:'c',url:'https://two',topics:[]}];
 for(const input of [[],real,synthetic,[...real].reverse()]){
  const before=structuredClone(input),sources=originalSources(input),{byId,records}=indexSources(input);
  assert.deepEqual([...byId.values()],sources);assert.deepEqual(records,originalRecords(sources));assert.deepEqual(input,before);
  for(const ids of [[],input.map(s=>s.id),['missing','other-missing','missing'],...articles.map(a=>a.sourceIds),['a','b','c','missing','a','other-missing']])assert.deepEqual(uniqueSourceIds(ids,byId),originalIds(ids,sources));
 }
});
