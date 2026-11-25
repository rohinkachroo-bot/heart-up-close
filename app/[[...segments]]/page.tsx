import {allowPublicIndexing,pageRobots} from '../../content/indexing';
import type {Metadata} from 'next';
import {permanentRedirect,notFound} from 'next/navigation';
import Site from '../../components/heart/Site';
import {conditions} from '../../content/conditions';
import {guides} from '../../content/guides';
import {routeFromLocation,routeHref} from '../../content/navigation';
import {pageDetails,siteName,siteOrigin} from '../../content/page-details';
const socialImage=siteOrigin+'/heart-up-close-social.png';
type Props={params:Promise<{segments?:string[]}>;searchParams:Promise<Record<string,string|string[]|undefined>>};
async function resolve({params,searchParams}:Props){
 const [{segments},search]=await Promise.all([params,searchParams]);
 const pathname='/'+(segments??[]).map(encodeURIComponent).join('/');
 const query=new URLSearchParams();
 for(const key of Object.keys(search)){const value=search[key];if(typeof value==='string')query.set(key,value);}
 if(pathname==='/pathway'||pathname==='/'&&query.get('view')==='pathway'){query.delete('view');permanentRedirect('/start'+(query.size?'?'+query:'')+'#reading-list');}
 const route=routeFromLocation(pathname,query.toString());
 const article=route.view==='article'?[...conditions,...guides].find(item=>item.id===route.id):undefined;
 if(route.view==='not-found'||route.view==='article'&&!article)notFound();
 if((pathname==='/'&&query.has('view'))||(article&&(article.id==='normal-circulation'||/^\/(?:life|hospital|start)\//.test(pathname)))){
  const segment=segments?.[0];
  if(article&&segment&&segment!=='conditions'&&segment!==article.category)notFound();
  const destination=routeHref(route.view,route.id,route.audience)+(route.view==='search'&&route.q?'?'+new URLSearchParams({q:route.q}):'');
  if(destination==='/not-found')notFound();
  permanentRedirect(destination);
 }
 return {route,article};
}
export async function generateMetadata(props:Props):Promise<Metadata>{
 const {route,article}=await resolve(props);
 const {title,description,url,publicPage}=pageDetails(route,article);
 return {
  // These URLs are absolute: resolving against metadataBase in Vinext strips the root slash.
  title,description,alternates:{canonical:url},
  openGraph:{title,description,url,siteName,locale:'en_GB',type:article?'article':'website',images:[{url:socialImage,width:1200,height:630,alt:'Heart Up Close — support for families living with congenital heart conditions'}]},
  twitter:{card:'summary_large_image',title,description,images:[socialImage]},
  robots:pageRobots(route,publicPage,allowPublicIndexing()),
 };
}
export default async function Page(props:Props){
 const {route}=await resolve(props);
 return <Site initialRoute={route} allowIndexing={allowPublicIndexing()}/>;
}
