import {permanentRedirect,notFound} from 'next/navigation';
import {conditions} from '../../content/conditions';
import {guides} from '../../content/guides';
import {routeFromLocation,routeHref} from '../../content/navigation';

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};

export default async function LegacyViewRedirect({searchParams}:Props){
 const search=await searchParams;
 const query=new URLSearchParams();
 for(const key of Object.keys(search)){
  const value=search[key];
  if(typeof value==='string')query.set(key,value);
 }
 if(!query.has('view'))notFound();
 if(query.get('view')==='pathway'){
  query.delete('view');
  permanentRedirect('/start'+(query.size?'?'+query:'')+'#reading-list');
 }
 const route=routeFromLocation('/',query.toString());
 const article=route.view==='article'?[...conditions,...guides].find(item=>item.id===route.id):undefined;
 if(route.view==='not-found'||route.view==='article'&&!article)notFound();
 const destination=routeHref(route.view,route.id,route.audience)+(route.view==='search'&&route.q?'?'+new URLSearchParams({q:route.q}):'');
 if(destination==='/not-found')notFound();
 permanentRedirect(destination);
}
