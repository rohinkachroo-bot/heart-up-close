/** Typed searches stay local; explicit incoming search URLs are supported. */
export type SiteRoute={view:string;id:string;q:string;pathwayQuery?:string;audience?:'parents'|'children'};
export const viewPaths={
 home:'/',start:'/start',heart:'/heart',conditions:'/conditions',pathway:'/pathway',
 hospital:'/hospital',children:'/children',life:'/life',prepare:'/journal',support:'/support',
 glossary:'/glossary',bookmarks:'/bookmarks',sources:'/sources',about:'/about',
 help:'/when-to-get-help',review:'/review',search:'/search',
} as const;
const fromPath=new Map<string,string>(Object.entries(viewPaths).map(([view,path])=>[path,view]));
function makeRoute(view:string,id:string,p:URLSearchParams,state?:unknown):SiteRoute{
 const q=view==='search'&&state&&typeof state==='object'&&'searchQuery' in state&&typeof state.searchQuery==='string'?state.searchQuery.slice(0,300):view==='search'?(p.get('q')??'').slice(0,300):'';
 if(view==='pathway')view='start';
 const audience=p.get('audience');
 return {view,...(view==='start'&&p.size?{pathwayQuery:p.toString()}:{}),id:view==='help'?(p.has('condition')?p.get('condition')||'all':'').slice(0,100):id,q,...((view==='article'||view==='heart')&&(audience==='parents'||audience==='children')?{audience}:{})};
}
export function routeFromSearch(search:string,state?:unknown):SiteRoute{
 const p=new URLSearchParams(search),view=p.get('view')||'home';
 return makeRoute(view==='article'||Object.hasOwn(viewPaths,view)?view:'not-found',p.get('id')||'',p,state);
}
export function routeFromLocation(pathname:string,search='',state?:unknown):SiteRoute{
 const p=new URLSearchParams(search);
 const path=pathname.replace(/\/$/,'')||'/';
 if(path==='/'&&p.has('view'))return routeFromSearch(search,state);
 const parts=path.split('/');
 if(parts.length===3&&['conditions','hospital','life','start','glossary','review'].includes(parts[1])){
  try{return makeRoute(['glossary','review'].includes(parts[1])?parts[1]:'article',decodeURIComponent(parts[2]),p,state);}
  catch{return makeRoute('not-found','',p);}
 }
 return makeRoute(fromPath.get(path)??'not-found','',p,state);
}
export function routeHref(view:string,id?:string,audience?:SiteRoute['audience']){
 if(view==='pathway')return '/start#reading-list';
 if(view==='article'&&id==='normal-circulation')return routeHref('heart',undefined,audience);
 if(view==='article')return id?'/conditions/'+encodeURIComponent(id)+(audience?'?audience='+audience:''):'/conditions';
 if(view==='help'&&id)return '/when-to-get-help?condition='+encodeURIComponent(id);
 if(view==='heart'&&audience)return '/heart?audience='+audience;
 const base=Object.hasOwn(viewPaths,view)?viewPaths[view as keyof typeof viewPaths]:'/not-found';
 return id&&(view==='glossary'||view==='review')?base+'/'+encodeURIComponent(id):base;
}
export function routeHistoryState(view:string,query=''){return view==='search'?{searchQuery:query.slice(0,300)}:{};}
