import type {Source} from './schema';

/** Retain the first record for each ID and URL, in input order. */
export function indexSources(input:Source[]){
 const byId=new Map<string,Source>();
 for(const source of input)if(!byId.has(source.id))byId.set(source.id,source);
 const byUrl=new Map<string,{source:Source;topics:Set<string>}>();
 for(const source of byId.values()){
  let group=byUrl.get(source.url);
  if(!group){group={source,topics:new Set()};byUrl.set(source.url,group);}
  for(const topic of source.topics)group.topics.add(topic);
 }
 const records=Array.from(byUrl.values(),({source,topics})=>({...source,topics:[...topics]}));
 return {byId,records};
}

/** Missing IDs share the undefined URL, just as in the original source list. */
export function uniqueSourceIds(ids:string[],byId:ReadonlyMap<string,Source>):string[]{
 const seen=new Set<string|undefined>();
 return ids.filter(id=>{const url=byId.get(id)?.url;if(seen.has(url))return false;seen.add(url);return true;});
}
